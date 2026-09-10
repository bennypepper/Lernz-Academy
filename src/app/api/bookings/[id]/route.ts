import { NextRequest, NextResponse } from "next/server";
import { dataService } from "@/lib/store";
import { getCurrentUser } from "@/lib/auth-session";
import { z } from "zod";

const updateBookingSchema = z.object({
  status: z.enum(["Diterima", "Ditolak", "Selesai"])
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu" }, { status: 401 });
  }

  const { id } = await params;
  try {
    const body = await req.json();
    const parsed = updateBookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Status pemesanan tidak valid" }, { status: 400 });
    }

    const updated = dataService.updateBookingStatus(id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Data pemesanan tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    console.error("[Update Booking Error]", err);
    return NextResponse.json({ error: "Gagal memperbarui status pemesanan" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = dataService.cancelBooking(id, user.id);
  if (!deleted) {
    return NextResponse.json({ error: "Pemesanan tidak ditemukan atau tidak dapat dibatalkan" }, { status: 404 });
  }

  return NextResponse.json({ success: true, message: "Pemesanan berhasil dibatalkan" });
}
