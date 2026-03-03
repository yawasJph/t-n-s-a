"use server";

import { createClient } from "@/lib/supabase/server";

export async function login(formData: { email: string; password: string }) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword(formData);

  if (error) {
    console.log(error)

    let errorMessage = error.message

    if(error.status === 400) errorMessage = "credenciales inválidas"

    return {
      success: false,
      message: errorMessage,
      status : error.status
    };
  }

  return {
    success: true,
    message: "user login successfuly",
    data,
  };
}

export async function signup(formData: {
  email: string;
  password: string;
  name: string;
}) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
    options: {
      data: {
        name: formData.name,
      },
    },
  });

  if (error) {
    console.log(error);

    let erroMesage = error.message

    if(error.status === 429) erroMesage = "Sobre límite de tasa de envío de correo."

    return {
      success: false,
      message: erroMesage,
      status: error.status
    };
  }

  return {
    success: true,
    message: `Hola, ${formData.name}. Te hemos enviado un correo para poder validar tu cuenta.`,
    data,
  };
}

export async function sendRecoveryEmail(formData: { email: string }) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.resetPasswordForEmail(
    formData.email,
  );

  if (error) {
    console.log(error);
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: `Correo de recuperación enviado exitosamente. Revisa tu bandeja de entrada.`,
    data,
  };
}

export async function updatePassword(formData: { password: string }) {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.updateUser({
    password: formData.password,
  });

  if (error) {
    console.log(error);
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: `Contraseña actualizada exitosamente.`,
    data,
  };
}
