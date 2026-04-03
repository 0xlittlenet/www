import { supabase } from "@/integrations/supabase/client";

export const uploadImage = async (file: File, folder: string): Promise<string> => {
  const ext = file.name.split(".").pop();
  const name = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from("site-images").upload(name, file);
  if (error) throw error;
  const { data } = supabase.storage.from("site-images").getPublicUrl(name);
  return data.publicUrl;
};

export const deleteImage = async (url: string) => {
  const path = url.split("/site-images/")[1];
  if (path) {
    await supabase.storage.from("site-images").remove([path]);
  }
};
