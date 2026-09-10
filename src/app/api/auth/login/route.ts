import { NextResponse } from "next/server";
import { dataService } from "@/lib/store";
import { verifyPassword, createSession } from "@/lib/auth-session";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(1, "Password tidak boleh kosong")
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Format input tidak valid" },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const user = dataService.findUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Email atau password yang Anda masukkan salah" },
        { status: 401 }
      );
    }

    const token = await createSession(user);

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    });
  } catch (err: any) {
    console.error("[Login Error]", err);
    return NextResponse.json({ error: "Terjadi kesalahan internal server" }, { status: 500 });
  }
}
