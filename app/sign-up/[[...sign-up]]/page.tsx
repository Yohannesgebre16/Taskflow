import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 md:px-8">
      <SignUp fallbackRedirectUrl="/" signInUrl="/sign-in" />
    </main>
  );
}
