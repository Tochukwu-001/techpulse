"use server"

import { auth } from "@/auth"
import PostClient from "./post"
import { redirect } from "next/navigation"

export default async function MakePost () {
    const session = await auth()
    // if (!session) {
    //     redirect("/auth")
    // }
    return (
        <main>
            <PostClient session={session}/>
        </main>
    )
}