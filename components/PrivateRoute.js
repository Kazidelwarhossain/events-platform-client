"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

export default function PrivateRoute({ children }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) router.push("/login");
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="skeleton h-10 w-48 mb-6"></div>
        <div className="skeleton h-64 w-full"></div>
      </div>
    );
  }

  return children;
}