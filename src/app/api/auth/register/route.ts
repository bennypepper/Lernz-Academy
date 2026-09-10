import { NextResponse } from "next/server";
import { dataService } from "@/lib/store";
import { hashPassword, createSession } from "@/lib/auth-session";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  role: z.enum(["student", "tutor"]).default("student"),
  phone: z.string().optional().default("")
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const errorMsg = parsed.error.issues[0]?.message || "Data pendaftaran tidak valid";
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { name, email, password, role, phone } = parsed.data;

    const existingUser = dataService.findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Silakan gunakan email lain atau masuk." },
        { status: 409 }
      );
    }

    const passwordHash = hashPassword(password);
    const newUser = dataService.createUser({
      name,
      email,
      passwordHash,
      role,
      phone
    });

    await createSession(newUser);

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        phone: newUser.phone
      }
    });
  } catch (err: any) {
    console.error("[Register Error]", err);
    return NextResponse.json({ error: "Terjadi kesalahan internal server" }, { status: 500 });
  }
}
