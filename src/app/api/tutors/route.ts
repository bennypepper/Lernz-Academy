import { NextRequest, NextResponse } from "next/server";
import { dataService } from "@/lib/store";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const level = searchParams.get("level") || undefined;
  const q = searchParams.get("q") || searchParams.get("search") || undefined;

  const tutors = dataService.getTutors({ level, q });
  return NextResponse.json({
    success: true,
    total: tutors.length,
    data: tutors
  });
}
