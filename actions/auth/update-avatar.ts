"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateAvatar(formData: FormData) {
  const supabase = await createClient();

  const file = formData.get("file") as File;
  const userId = formData.get("userId") as string;

  if (!file) {
    return {
      success: false,
      message: "No file selected",
    };
  }

  if (!userId) {
    return {
      success: false,
      message: "User not found",
    };
  }

  const fileExtension = file.name.split(".").pop() as string;
  const filePath = `${userId}.${fileExtension}`;
  const { data, error } = await supabase.storage
    .from("avatars")
    .upload(filePath, file,{
        contentType: file.type,
        upsert: true,
    });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  const { data: urlData } = supabase.storage
    .from("avatars")
    .getPublicUrl(filePath);

    if(!urlData.publicUrl){
        return {
            success: false,
            message: "Failed to get public URL",
        }
    }

    const {error: updateError} = await supabase.from("profiles").update({
        avatar_url: urlData.publicUrl,
        updated_at: new Date().toISOString(),
    }).eq("id", userId);

    if(updateError){
        return {
            success: false,
            message: updateError.message,
        }
    }

  return {
    success: true,
    message: "Avatar updated successfully",
    data: urlData.publicUrl,
  };
}