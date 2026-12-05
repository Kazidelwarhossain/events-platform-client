"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "../lib/auth-client";

export default function JoinButton({ eventId }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const handleJoin = async () => {
    if (!user) {
      toast.error("Please login to join this event");
      router.push("/login");
      return;
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventId, userEmail: user.email }),
    });
    const data = await res.json();

    if (res.ok) toast.success("You joined this event!");
    else toast.error(data.message || "Could not join");
  };

  return (
    <button onClick={handleJoin} className="btn btn-primary">
      Join Event
    </button>
  );
}