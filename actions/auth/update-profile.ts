"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function updateProfile(values:{
    name: string
    phone?: string
    country_code: string
    id: string
}) {
    const supabase = await createClient()

    
    const { error } = await supabase.from("profiles").upsert({
        id: values.id,
        name: values.name,
        phone: values.phone,
        country_code: values.country_code,
        updated_at: new Date().toISOString(),
    })

    if (error) {
        return {
            success: false,
            message: error.message,
        }
    }

    revalidatePath("/profile")

    return {
        success: true,
        message: "Profile updated successfully",
    }
}