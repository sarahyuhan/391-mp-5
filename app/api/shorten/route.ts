import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  const { url, alias } = await req.json();

  try {
    new URL(url);
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  if (!alias || alias.trim() === "") {
    return NextResponse.json({ error: "Field is empty" }, { status: 400 });
  }

  const cleanAlias = alias.trim().toLowerCase();

  const client = await clientPromise;
  const db = client.db("url-shortener");
  const collection = db.collection("urls");

  const existing = await collection.findOne({ alias: cleanAlias });
  if (existing) {
    return NextResponse.json(
      { error: "Please choose another." },
      { status: 409 }
    );
  }

  await collection.insertOne({ alias: cleanAlias, url, createdAt: new Date() });

  return NextResponse.json({ success: true, alias: cleanAlias }, { status: 201 });
}