import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/posts";

export const revalidate = 300;

export function GET() {
  return NextResponse.json({ posts: getAllPosts() });
}
