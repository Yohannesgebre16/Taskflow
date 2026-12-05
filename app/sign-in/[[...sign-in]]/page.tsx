import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12 md:px-8">
      <SignIn fallbackRedirectUrl="/" signUpUrl="/sign-up" />
    </main>
  );
}
