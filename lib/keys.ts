export const keyMap: { group: string; keys: [string[], string][] }[] = [
  { group: "Anywhere", keys: [[["/"], "Ask Sahuji for something"], [["Ctrl", "K"], "The same, from inside a field"], [["J"], "Open your jhola"], [["N"], "Day or night"], [["P"], "Next coat of paint"], [["T"], "Climb to the top"], [["Esc"], "Close whatever is open"], [["?"], "This list"]] },
  { group: "Walk around", keys: [[["G", "H"], "Shop front"], [["G", "S"], "Shelves"], [["G", "K"], "Khata"], [["G", "W"], "Kept aside"], [["G", "P"], "Patro"], [["G", "B"], "Notice board"], [["G", "D"], "The developer"]] },
  { group: "On a product", keys: [[["A"], "Put it in the jhola"], [["W"], "Keep it aside"], [["M"], "Haggle"], [["C"], "Put it on the scale"], [["←", "→"], "Turn the photos"]] },
  { group: "On the shelves", keys: [[["R"], "Let Sahuji pick"], [["V"], "Shelf or price list"]] },
];
export const gestures: [string, string][] = [
  ["Pull the shutter", "On the shop front, drag it up or down. It is a real shutter."],
  ["Hold a product", "Or right-click it. Everything you can do with it comes up."],
  ["Tap the price tag", "Puts the product in your jhola without opening its page."],
  ["Double-tap a photo", "On a product page, keeps it aside."],
  ["Swipe a photo", "Turns to the next one."],
  ["Swipe a line in the jhola", "Left puts it back on the shelf, right keeps it aside."],
  ["Hold plus or minus", "Counts faster the longer you hold."],
  ["Swipe up on the jhola button", "Opens the jhola."],
  ["Hold the jhola button", "Shortcuts to the khata, the patro and more."],
  ["Drag a sheet down", "Or flick it. It closes."],
  ["Flick a notice up", "It goes away sooner."],
];
