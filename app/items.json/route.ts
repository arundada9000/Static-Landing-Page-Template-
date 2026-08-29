import { items } from "@/lib/catalogue";
export const dynamic = "force-static";
export const GET = () => Response.json(items);
