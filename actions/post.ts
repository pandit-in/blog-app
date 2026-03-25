"use server"

import { auth } from "@/lib/auth"
import { db } from "@/db"
import { post } from "@/db/schema"
import { headers } from "next/headers"
import { desc, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function createPost(title: string, content: string) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })
    if (!session) {
      throw new Error("Unauthorized")
    }
    const userId = session.user.id
    await db.insert(post).values({
      id: crypto.randomUUID(),
      title,
      content,
      userId,
    })
    revalidatePath("/")
    return { success: true, message: "Post created successfully" }
  } catch (error) {
    console.log(error)
    return { success: false, message: "Failed to create post" }
  }
}

export async function getPosts() {
  try {
    const posts = await db.select().from(post).orderBy(desc(post.createdAt))
    return posts
  } catch (error) {
    console.log(error)
  }
}

export async function getPost(id: string) {
  try {
    const singlePost = await db.select().from(post).where(eq(post.id, id))
    return singlePost
  } catch (error) {
    console.log(error)
  }
}
