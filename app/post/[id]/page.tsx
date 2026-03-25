import { getPost } from "@/actions/post"
import Container from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const post = await getPost(id)
  return (
    <Container className={cn("mt-20 max-w-2xl")}>
      {post?.map((post) => (
        <div key={post.id}>
          <Button variant="ghost" className="mb-4 -ml-2">
            <Link className="flex items-center gap-2" href="/">
              <ChevronLeft className="size-4" />
              Back
            </Link>
          </Button>
          <h1 className="mb-4 text-xl font-bold">{post.title}</h1>
          <p>{post.content}</p>
        </div>
      ))}
    </Container>
  )
}
