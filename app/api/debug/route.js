export async function GET() {
  try {
    const { auth } = await import("../../../lib/auth");
    const email = `test${Date.now()}@example.com`;
    await auth.api.signUpEmail({
      body: { name: "Test User", email, password: "Abc12345" },
    });
    return Response.json({ ok: true, email });
  } catch (e) {
    return Response.json({
      ok: false,
      error: e?.message,
      body: e?.body,
      stack: String(e?.stack).split("\n").slice(0, 8),
    });
  }
}