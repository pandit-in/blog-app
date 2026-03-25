"use client"

import { Button } from "../ui/button"
import Link from "next/link"
import { UserButton } from "../utils/user-button"
import { authClient } from "@/lib/auth-client"

export default function Header() {
  const {
    data: session,
    isPending, //loading state
    error, //error object
  } = authClient.useSession()

  if (isPending) {
    return <div>Loading...</div>
  }
  if (error) {
    return <div>Error: {error.message}</div>
  }
  return (
    <div className="fixed top-0 w-full border-b">
      <header className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href={"/"}>
          <p className="text-xl font-bold">My blog</p>
        </Link>
        <nav className="flex items-center gap-2">
          {session ? (
            <UserButton />
          ) : (
            <>
              <Button variant={"outline"}>
                <Link href={"/login"}>Login</Link>
              </Button>
              <Button>
                <Link href={"/signup"}>Signup</Link>
              </Button>
            </>
          )}
        </nav>
      </header>
    </div>
  )
}
