import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { LoginForm } from "@/components/LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await currentUser()) redirect("/");
  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-serif text-[2.2rem] font-semibold text-forest-deep">Sign in</h1>
      <p className="mt-2 text-muted">For the President and Ashram staff who look after the website.</p>
      <LoginForm />
    </div>
  );
}
