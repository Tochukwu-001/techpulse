"use server"

import PostClient from "./post"

export default async function MakePost () {
    return (
        <main>
            <PostClient/>
        </main>
    )
}