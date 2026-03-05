import { NextResponse } from "next/server";

import { getServiceSupabase } from "@/lib/supabase/server";

export async function GET() {
  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase not configured." }, { status: 503 });
  }
  const { data, error } = await supabase
    .from("reviews")
    .select("id, rating, comment, display_name, is_featured")
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Reviews fetch error", error);
    return NextResponse.json({ message: "Unable to load reviews." }, { status: 500 });
  }

  return NextResponse.json({ reviews: data ?? [] });
}
