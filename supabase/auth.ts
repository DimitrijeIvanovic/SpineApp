// Functies voor inloggen en registreren met Supabase Auth.
// Hoe je de sessie bijhoudt in state/context en het loginscherm zelf schrijf je zelf.
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./client";

/** Maakt een nieuw account aan. */
export async function signUp(
  email: string,
  password: string,
): Promise<Session | null> {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  // Staat e-mailbevestiging aan in Supabase, dan is session hier null
  // tot de gebruiker de link in zijn mail heeft aangeklikt.
  return data.session;
}

/** Logt in met e-mail en wachtwoord. */
export async function signIn(
  email: string,
  password: string,
): Promise<Session> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data.session;
}

/** Logt uit. */
export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

/** De huidige sessie (bv. bij het opstarten van de app), of null als niemand ingelogd is. */
export async function getSession(): Promise<Session | null> {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

/**
 * Roept `callback` op telkens iemand in- of uitlogt.
 * Geeft een functie terug om te stoppen met luisteren.
 */
export function onAuthChange(
  callback: (session: Session | null) => void,
): () => void {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
  return () => data.subscription.unsubscribe();
}
