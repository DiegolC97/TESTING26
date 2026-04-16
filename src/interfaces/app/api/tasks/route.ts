import { NextResponse } from "next/server";
import { taskController } from "../../../controllers/TaskController";

export async function GET() {
  const result = await taskController.list();
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  const result = await taskController.create(payload);
  return NextResponse.json(result.body, { status: result.status });
}
