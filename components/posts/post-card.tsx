import React from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Button } from "../ui/button"
import { getPosts } from "@/actions/post"
import Link from "next/link"

export default async function PostCard() {
  const posts = await getPosts()
  return (
    <>
      {posts?.map((post) => (
        <Card key={post.id}>
          <CardHeader>
            <CardTitle>{post.title}</CardTitle>
          </CardHeader>
          <CardContent className="grow">
            <CardDescription className="line-clamp-3">
              {post.content}
            </CardDescription>
          </CardContent>
          <CardFooter>
            <Button>
              <Link href={`/post/${post.id}`}>Read More</Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </>
  )
}
