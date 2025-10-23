import { NextResponse } from "next/server";
import { addProject } from "@/lib/projects";

export async function POST(request: Request) {
  try {
    const project = await request.json();
    const data = await addProject(project);

    if (!data) {
      throw new Error("Error adding project");
    }

    return NextResponse.json({ message: "Project added successfully", data });
  } catch (error) {
    console.error("Error adding project:", error);
    return NextResponse.json(
      { message: "Error adding project" },
      { status: 500 }
    );
  }
}
