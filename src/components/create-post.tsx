"use client"

import {
  useMutation,
  useQueryClient
} from "@tanstack/react-query"
import { useState } from "react"

type NewPost = {
  title: string
  body: string
}

async function createPost(newPost: NewPost) {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newPost),
  })
  return res.json()
}

export default function CreatePost() {
  const [title, setTitle] = useState("")

  const queryClient = useQueryClient()

  const { mutate } = useMutation({
    mutationFn: createPost,
    // onSuccess: () => {
    //   queryClient.invalidateQueries({ queryKey: ["posts"] })
    // },
    onMutate: async (newPost) => {
      await queryClient.cancelQueries({ queryKey: ["posts"]})
      const previousPosts = queryClient.getQueryData(["posts"])
      queryClient.setQueryData(["posts"], (old: any) => [
        ...old,
        { id: Date.now(), ...newPost }
      ])
      return {
        previousPosts
      }
    },
    onError: (err, newPost, context) => {
      queryClient.setQueryData(["posts"], context?.previousPosts)
    }
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    mutate({
      title,
      body: "This is a new post"
    })
  }

  return (
    <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder='Post Title...'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />
        <button>
          Create
        </button>
    </form>
  )
}
