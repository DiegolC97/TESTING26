"use server";

import { revalidatePath } from "next/cache";
import { taskController } from "../controllers/TaskController";

/**
 * Next.js Server Actions.
 * These are interface-layer adapters — they unpack form data
 * and delegate to the controller, which delegates to use cases.
 */

export async function createTaskAction(formData: FormData): Promise<void> {
  const title = formData.get("title");
  await taskController.create({ title });
  revalidatePath("/");
}

export async function toggleTaskAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  await taskController.toggle(id);
  revalidatePath("/");
}

export async function deleteTaskAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  await taskController.delete(id);
  revalidatePath("/");
}
