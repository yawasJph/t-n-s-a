"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { AuthFormProps } from "./AuthForm";
import { login } from "@/actions/auth/auth";
import { toastUI } from "../toast/toastUi3";
import SocialAuthButton from "../social/SocialAuthButton";
import GithubIcon from "../icons/GithubIcon";
import GoogleIcon from "../icons/GoogleIcon";
import { createClient } from "@/lib/supabase/client";

const SignInForm = ({ setTypeSelected }: AuthFormProps) => {
  const [isLoading, setisLoading] = useState<boolean>(false);

  // ============ Form ============
  const formSchema = z.object({
    email: z
      .email("Por favor ingresa un correo válido. Ejemplo: user@mail.com")
      .min(1, {
        message: "Este campo es requerido",
      }),
    password: z.string().min(6, {
      message: "La contraseña debe tener al menos 6 caracteres",
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { handleSubmit, formState, control } = form;
  const { errors } = formState;

  // ============ Sign In ===========
  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setisLoading(true);

    try {
      console.log(data);
      const res = await login(data);

      if (!res.success) return toastUI.error(res.message);
      if (res.success) window.location.reload();
    } catch (error: any) {
      toast.error(error.message, { duration: 2500 });
    } finally {
      setisLoading(false);
    }
  };

  type provider = "google" | "facebook" | "github";

  const handleAouthLogin = async (provider: provider) => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
  };

  const githubSignIn = async () => {};

  const googleSignIn = async () => {};

  return (
    <div className="w-full backdrop-blur-xl py-2 rounded-4xl ">
      <div className="text-center">
        <h1 className="lg:text-5xl md:text-4xl text-3xl font-semibold text-center my-4">
          Iniciar Sesión
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          Ingresa para acceder a todo el contenido
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="mx-4">
          <div className="grid gap-2">
            {/* ========== Email ========= */}
            <FormField
              control={control}
              name="email"
              render={({ field }) => (
                <FormItem className="mb-3">
                  <FormLabel>Correo</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      id="email"
                      placeholder="name@example.com"
                      type="email"
                      autoComplete="email"
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* ========== Password ========= */}
            <FormField
              control={control}
              name="password"
              render={({ field }) => (
                <FormItem className="mb-3">
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      id="password"
                      placeholder="*****"
                      type="password"
                      autoComplete="current-password"
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div
              onClick={() => setTypeSelected("recover-password")}
              className="underline text-white underline-offset-4 hover:text-primary mb-6 text-sm text-end cursor-pointer"
            >
              ¿Olvidaste tu contraseña?
            </div>

            {/* ========== Submit ========= */}
            <Button type="submit" disabled={isLoading}>
              {isLoading && (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              )}
              Ingresar
            </Button>

            {/* ========== Separador ========= */}
            <div className="relative my-3">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="px-2 text-muted-foreground">
                  O continúa con
                </span>
              </div>
            </div>

            {/* ========== Botones OAuth ========= */}
            <div className="grid grid-cols-2 gap-3">
              {/* Botón Google */}
              <Button
                variant="outline"
                type="button"
                onClick={()=> handleAouthLogin("google")}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 cursor-pointer"
              >
                <GoogleIcon className="h-4 w-4" />
                Google
              </Button>

              {/* Botón Github */}
              <Button
                variant="outline"
                type="button"
                onClick={()=>handleAouthLogin("github")}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 cursor-pointer"
              >
                <GithubIcon className="h-4 w-4" />
                Github
              </Button>
            </div>
          </div>
        </form>
      </Form>

      {/* ========== Sign Up ========= */}
      <p className="text-center text-sm text-white mt-4">
        {"¿No tienes cuenta?  "}
        <span
          onClick={() => setTypeSelected("sign-up")}
          className="underline underline-offset-4 hover:text-primary cursor-pointer"
        >
          Regístrate
        </span>
      </p>
    </div>
  );
};

export default SignInForm;
