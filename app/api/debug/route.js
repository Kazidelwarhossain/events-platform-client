export async function GET() {
  try {
    const { auth } = await import("../../../lib/auth");
    const origin = process.env.BETTER_AUTH_URL;
    const res = await auth.handler(
      new Request(`${origin}/api/auth/sign-up/email`, {
        method: "POST",
        headers: { "content-type": "application/json", origin },
        body: JSON.stringify({
          name: "Test User",
          email: `t${Date.now()}@example.com`,
          password: "Abc12345",
          image: "https://i.pravatar.cc/150?img=3",
        }),
      })
    );
    return Response.json({ status: res.status, body: await res.text() });
  } catch (e) {
    return Response.json({ ok: false, error: e?.message, stack: String(e?.stack).split("\n").slice(0, 8) });
  }
}