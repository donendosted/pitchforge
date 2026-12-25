import { auth } from "@clerk/nextjs/server";
export async function currentUserId() { if (!process.env.CLERK_SECRET_KEY) return "development-user"; const { userId } = await auth(); if (!userId) throw new Error("UNAUTHORIZED"); return userId; }
