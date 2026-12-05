"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "../../lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) return toast.error(error.message || "Invalid email or password");

    toast.success("Login successful!");
    router.push("/");
    router.refresh();
  };

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <form onSubmit={handleLogin} className="card bg-base-100 shadow-xl w-full max-w-md">
        <div className="card-body gap-3">
          <h1 className="text-3xl font-bold text-primary text-center">Welcome Back</h1>

          <input name="email" type="email" required placeholder="Email" className="input input-bordered w-full" />
          <input name="password" type="password" required placeholder="Password" className="input input-bordered w-full" />

          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-sm">
            New here?{" "}
            <Link href="/register" className="link link-primary">Register</Link>
          </p>
        </div>
      </form>
    </section>
  );
}