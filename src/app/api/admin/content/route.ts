import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getMongoDatabase } from "@/lib/mongodb";
import { contentSections, defaultSiteContent, getSiteContent, isValidContent } from "@/lib/site-content";

export async function GET() {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    await getMongoDatabase();
    return NextResponse.json({ content: await getSiteContent(), schema: defaultSiteContent });
  } catch {
    return NextResponse.json({ error: "MongoDB is not available. Check its connection settings." }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!body || !contentSections.includes(body.section) || !isValidContent(body.section, body.content)) {
    return NextResponse.json({ error: "Choose a valid site section and content object." }, { status: 400 });
  }
  try {
    await (await getMongoDatabase()).collection("siteContent").updateOne(
      { _id: body.section },
      { $set: { content: body.content, updatedAt: new Date() } },
      { upsert: true }
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not save site content to MongoDB." }, { status: 503 });
  }
}
