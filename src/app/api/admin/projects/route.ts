import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getMongoCollection } from "@/lib/mongodb";
import { getPortfolioProjects } from "@/lib/portfolio-projects";
import type { projectProps } from "@/types/project";

function validateProject(value: unknown): value is projectProps {
  if (!value || typeof value !== "object") return false;
  const project = value as Record<string, unknown>;
  return (
    Number.isInteger(project.id) &&
    typeof project.title === "string" && project.title.trim().length > 0 &&
    typeof project.deployURL === "string" &&
    typeof project.gitURL === "string" &&
    typeof project.content === "string" && project.content.trim().length > 0 &&
    typeof project.category === "string" && project.category.trim().length > 0 &&
    typeof project.thumbnail === "string" && project.thumbnail.trim().length > 0 &&
    typeof project.year === "string" && project.year.trim().length > 0 &&
    Array.isArray(project.technologies) &&
    project.technologies.every((technology) => typeof technology === "string")
  );
}

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    await getMongoCollection();
    const projects = await getPortfolioProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Could not load admin projects:", error);
    return NextResponse.json({ error: "MongoDB is not available. Check its connection settings." }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const value = await request.json().catch(() => null);
  if (!validateProject(value)) {
    return NextResponse.json({ error: "Project details are incomplete or invalid." }, { status: 400 });
  }

  try {
    const collection = await getMongoCollection();
    const { id, ...fields } = value;
    await collection.updateOne({ id }, { $set: fields, $setOnInsert: { id } }, { upsert: true });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not save project:", error);
    return NextResponse.json({ error: "Could not save to MongoDB. Check its connection settings." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "A valid project id is required." }, { status: 400 });
  }

  try {
    await (await getMongoCollection()).deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not delete project:", error);
    return NextResponse.json({ error: "Could not update MongoDB. Check its connection settings." }, { status: 503 });
  }
}
