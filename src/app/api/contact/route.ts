import { NextResponse } from "next/server";

// Intake is suspended. Reject requests without parsing, persisting, or forwarding the body.
// Historical records are not altered by this endpoint.
export async function POST() {
  return NextResponse.json(
    { error: "Website intake is currently unavailable. See the website for contact information." },
    { status: 503, headers: { "Cache-Control": "no-store" } }
  );
}
