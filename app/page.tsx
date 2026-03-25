import Container from "@/components/layout/container"
import PostCard from "@/components/posts/post-card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function Page() {
  return (
    <Container className={cn("mt-20")}>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Your feed</h1>
        <Button>
          <Link href="/create">Create post</Link>
        </Button>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <PostCard />
      </div>
    </Container>
  )
}
