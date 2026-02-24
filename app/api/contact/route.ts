import { NextResponse } from "next/server";

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = body as ContactPayload;

    // Log payload (wymaganie: zwracać 200 i logować payload)
    console.log("[Contact form]", JSON.stringify(payload, null, 2));

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
