import { auth } from "@/auth"
import { redirect } from "next/navigation"
import FeedPage from "./feed"

export default async function FeedServer () {
  const session = await auth()
  if (!session) {
    redirect("/auth")
  }
  return (
    <main>
      <FeedPage/>
    </main>
  )
}