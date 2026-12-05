"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "../../lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const image = form.photoURL.value.trim();
    const password = form.password.value;

    if (!/[A-Z]/.test(password)) return toast.error("Password must have an uppercase letter");
    if (!/[a-z]/.test(password)) return toast.error("Password must have a lowercase letter");
    if (password.length < 6) return toast.error("Password must be at least 6 characters");

    setLoading(true);
    const { error } = await authClient.signUp.email({ name, email, password, image });
    setLoading(false);

    if (error) return toast.error(error.message || "Registration failed");

    toast.success("Registration successful!");
    router.push("/");
    router.refresh();
  };

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <form onSubmit={handleRegister} className="card bg-base-100 shadow-xl w-full max-w-md">
        <div className="card-body gap-3">
          <h1 className="text-3xl font-bold text-primary text-center">Create Account</h1>

          <input name="name" type="text" required placeholder="Full name" className="input input-bordered w-full" />
          <input name="email" type="email" required placeholder="Email" className="input input-bordered w-full" />
          <input name="photoURL" type="url" required placeholder="Photo URL" className="input input-bordered w-full" />
          <input name="password" type="password" required placeholder="Password" className="input input-bordered w-full" />
          <p className="text-xs opacity-70">
            At least 6 characters, with one uppercase and one lowercase letter.
          </p>

          <button type="submit" disabled={loading} className="btn btn-primary w-full">
            {loading ? "Creating..." : "Register"}
          </button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="link link-primary">Login</Link>
          </p>
        </div>
      </form>
    </section>
  );
}