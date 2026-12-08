import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/+esm";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./supabase-config.js";

export const client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const accountPage = new URL("login.html", location.href);
const isMember = user => Boolean(user?.email && !user.is_anonymous);

export async function openGame(modulePath) {
  accountPage.searchParams.set("game", modulePath === "./quiz.js" ? "arcade" : "board");
  const room = new URL(location.href).searchParams.get("room");
  if (room && /^[a-z0-9]{6}$/i.test(room)) accountPage.searchParams.set("room", room);
  const { data, error } = await client.auth.getUser();
  if (error || !isMember(data.user)) {
    location.replace(accountPage);
    return;
  }
  client.auth.onAuthStateChange((_event, session) => {
    if (!isMember(session?.user) || session.user.id !== data.user.id) location.replace(accountPage);
  });
  document.querySelector("#signOut").onclick = async () => {
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) alert(error.message);
  };
  await import(modulePath);
  document.querySelector("main").hidden = false;
}

export function gameDestination() {
  const params = new URL(location.href).searchParams;
  const target = new URL(params.get("game") === "arcade" ? "quiz.html" : "index.html", location.href);
  if (params.has("room")) target.searchParams.set("room", params.get("room"));
  return target;
}
