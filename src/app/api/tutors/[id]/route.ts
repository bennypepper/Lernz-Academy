import { NextRequest, NextResponse } from "next/server";
import { dataService } from "@/lib/store";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const tutorId = parseInt(id, 10);
  if (isNaN(tutorId)) {
    return NextResponse.json({ error: "ID tutor tidak valid" }, { status: 400 });
  }

  const tutor = dataService.getTutorById(tutorId);
  if (!tutor) {
    return NextResponse.json({ error: "Tutor tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: tutor });
}
