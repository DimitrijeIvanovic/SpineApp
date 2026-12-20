// Upload van eigen covers naar Supabase Storage (bucket `covers`, zie storage.sql).
// Gooit een fout als er iets misloopt (vang die op met try/catch).
import { supabase } from "./client";

const COVERS_BUCKET = "covers";

/**
 * Uploadt een foto van het toestel als cover van een boek
 * en geeft de publieke URL terug (om op te slaan in cover_url).
 * `uri` is het lokale pad dat expo-image-picker teruggeeft.
 */
export async function uploadCover(
  bookId: number,
  uri: string,
): Promise<string> {
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError) throw userError;
  if (!userData.user) throw new Error("You are not logged in.");

  // React Native kan een Blob niet betrouwbaar uploaden, een ArrayBuffer wel.
  const response = await fetch(uri);
  const arrayBuffer = await response.arrayBuffer();

  // De eerste map moet het user-id zijn (vereist door de policies in storage.sql).
  // Het tijdstip in de naam zorgt dat je toestel geen oude, gecachete cover toont.
  const path = `${userData.user.id}/${bookId}-${Date.now()}.jpg`;

  const { error: uploadError } = await supabase.storage
    .from(COVERS_BUCKET)
    .upload(path, arrayBuffer, { contentType: "image/jpeg" });
  if (uploadError) throw uploadError;

  const { data } = supabase.storage.from(COVERS_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
