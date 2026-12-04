import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";

const SIZES = new Set(["192", "512"]);
const files = new Map();
let db;

function client() {
  if (db !== undefined) return db;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  db = url && key ? createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } }) : null;
  return db;
}

async function newYearOn() {
  const supabase = client();
  if (!supabase) return false;
  try {
    const { data, error } = await supabase.rpc("get_season");
    return !error && data?.newyear === true;
  } catch {
    return false;
  }
}

function icon(name) {
  if (!files.has(name)) files.set(name, readFileSync(join(process.cwd(), "public", "icons", name)));
  return files.get(name);
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end();
  }
  const size = SIZES.has(String(req.query?.size)) ? String(req.query.size) : "192";
  const name = `${(await newYearOn()) ? "newyear" : "k-talim"}-${size}.png`;
  try {
    const body = icon(name);
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300, stale-while-revalidate=600");
    return res.status(200).send(body);
  } catch (error) {
    console.error("App icon error:", error);
    res.setHeader("Cache-Control", "no-store");
    return res.redirect(302, `/icons/k-talim-${size}.png`);
  }
}
