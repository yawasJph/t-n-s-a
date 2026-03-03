import React from "react";
import SocialButton from "./SocialButton";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

type provider = "google" | "facebook" | "github";

type providerType = {
  name: provider;
  label: string;
  icon: string;
  size: number;
};

const providers: providerType[] = [
  {
    name: "google",
    label: "Continuar con Google",
    icon: "/google.svg",
    size: 30,
  },
  {
    name: "facebook",
    label: "Continuar con FaceBook",
    icon: "/facebook.svg",
    size: 30,
  },
  {
    name: "github",
    label: "Continuar con GitHub",
    icon: "/github.svg",
    size: 30,
  },
];

const SocialAuthButton = () => {
  const handleAouthLogin = async (provider: provider) => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
  };
  return (
    <div className="space-y-2">
      {providers.map((provider: providerType) => (
        <SocialButton
          key={provider.name}
          action={() => handleAouthLogin(provider.name)}
        >
          <Image
            src={provider.icon}
            width={provider.size}
            height={provider.size}
            alt={provider.name}
          />
          {provider.label}
        </SocialButton>
      ))}
    </div>
  );
};

export default SocialAuthButton;
