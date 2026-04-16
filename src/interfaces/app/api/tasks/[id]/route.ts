import { NextResponse } from "next/server";
import { taskController } from "../../../../controllers/TaskController";

export async function PATCH(_request: Request, { params }: { params: { id: string } }) {
  const result = await taskController.toggle(params.id);
  return NextResponse.json(result.body, { status: result.status });
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const result = await taskController.delete(params.id);
  return NextResponse.json(result.body, { status: result.status });
}
