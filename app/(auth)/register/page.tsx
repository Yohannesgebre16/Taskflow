"use client";
import Link from "next/link";
export default function Register() {
  console.log("I am client component");
  return (
    <div>
      <h2>Hello this is register auth page</h2>
      <Link href="login">
        <li>Login if you have an account.</li>
      </Link>
    </div>
  );
}
