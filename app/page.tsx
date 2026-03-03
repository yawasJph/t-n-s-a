import AuthForm from "@/components/auth/AuthForm";

export default function Home() {
  return (
    <div className="pt-10 sm:pt-20">
      <AuthForm type="sign-in"/>
    </div>
  );
}
