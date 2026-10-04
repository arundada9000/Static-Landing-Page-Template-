/** Drives an installed Chrome over its own debugging socket, so no browser package is needed. */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const places = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"];

export async function launch() {
  const exe = places.find((p) => p && existsSync(p)); if (!exe) throw new Error("Chrome was not found. Set CHROME to its path.");
  const dir = mkdtempSync(join(tmpdir(), "sajilo-shots-"));
  const proc = spawn(exe, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${dir}`, "--no-first-run", "--hide-scrollbars", "--mute-audio", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const url = await new Promise((done) => { let text = ""; proc.stderr.on("data", (d) => { text += d; const m = text.match(/ws:\/\/\S+/); if (m) done(m[0]); }); });
  const ws = new WebSocket(url); await new Promise((done) => (ws.onopen = done));
  let n = 0; const waiting = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data), w = waiting.get(m.id); if (!w) return; waiting.delete(m.id); if (m.error) w[1](new Error(m.error.message)); else w[0](m.result); };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => { waiting.set(++n, [ok, no]); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });

  async function page({ w, h, scale = 1, touch = false, seed = {} }) {
    const { browserContextId } = await send("Target.createBrowserContext"), { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true }), s = (m, p) => send(m, p, sessionId);
    await Promise.all([s("Page.enable"), s("Runtime.enable"), s("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: scale, mobile: touch }), s("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] })]);
    if (touch) await s("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    const keep = { sajilo_prefs: { toured: true }, ...seed };
    await s("Page.addScriptToEvaluateOnNewDocument", { source: `sessionStorage.setItem("sajilo_open","1");${Object.entries(keep).map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(JSON.stringify(v))});`).join("")}` });
    const run = async (code) => { const r = await s("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true, userGesture: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "Script failed"); return r.result.value; };
    const until = async (code) => { for (let i = 0; i < 80; i++) { if (await run(code).catch(() => false)) return; await sleep(200); } throw new Error(`Waited too long for ${code}`); };
    const spot = (code) => `(()=>{const e=${code};if(!e)return null;const r=e.getBoundingClientRect();return r.width?[r.x+r.width/2,r.y+r.height/2]:null})()`;
    return {
      run, until,
      open: async (address) => { await s("Page.navigate", { url: address }); await sleep(300); await until("document.readyState==='complete'"); await sleep(1200); },
      press: async (text) => { const code = spot(`[...document.querySelectorAll('button,a')].find((e)=>(e.getAttribute('aria-label')||e.textContent).includes(${JSON.stringify(text)})&&e.getClientRects().length)`); await until(code); const [x, y] = await run(code); for (const type of ["mousePressed", "mouseReleased"]) await s("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await sleep(900); },
      shot: async (...files) => { await until("[...document.images].every((i)=>{const r=i.getBoundingClientRect();return i.complete||r.top>innerHeight||r.bottom<0||r.left>innerWidth||r.right<0||!r.width})"); const r = await s("Page.captureScreenshot", { format: "jpeg", quality: 84 }); for (const f of files) writeFileSync(f, Buffer.from(r.data, "base64")); },
    };
  }
  const close = async () => { ws.close(); proc.kill(); await sleep(500); try { rmSync(dir, { recursive: true, force: true }); } catch { /* Chrome can hold a file for a moment. The system clears its temp folder. */ } };
  return { page, close };
}
