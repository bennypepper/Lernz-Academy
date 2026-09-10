import { NextRequest, NextResponse } from "next/server";
import { dataService } from "@/lib/store";
import { getCurrentUser } from "@/lib/auth-session";
import { z } from "zod";

const createBookingSchema = z.object({
  tutorId: z.number(),
  tutorName: z.string(),
  subject: z.string().min(1, "Mata pelajaran wajib dipilih"),
  educationLevel: z.string().default("SMA"),
  sessionDate: z.string().min(1, "Tanggal belajar wajib diisi"),
  sessionTime: z.string().min(1, "Waktu belajar wajib diisi"),
  notes: z.string().optional().default(""),
  tutorPhone: z.string().optional().default("6281333549403")
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu" }, { status: 401 });
  }

  const bookings = dataService.getBookingsForUser(user.id, user.role);
  return NextResponse.json({ success: true, data: bookings });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu untuk memesan kelas" }, { status: 401 });
  }

  if (user.role !== "student") {
    return NextResponse.json({ error: "Hanya akun siswa yang dapat memesan kelas" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = createBookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Format formulir pemesanan tidak valid" },
        { status: 400 }
      );
    }

    const { tutorId, tutorName, subject, educationLevel, sessionDate, sessionTime, notes, tutorPhone } = parsed.data;

    const newBooking = dataService.createBooking({
      studentId: user.id,
      studentName: user.name,
      tutorId,
      tutorName,
      subject,
      educationLevel,
      sessionDate,
      sessionTime,
      notes,
      tutorPhone
    });

    return NextResponse.json({ success: true, data: newBooking }, { status: 201 });
  } catch (err: any) {
    console.error("[Create Booking Error]", err);
    return NextResponse.json({ error: "Gagal membuat pemesanan kelas" }, { status: 500 });
  }
}
