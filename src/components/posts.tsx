"use client"

import {
  useQuery,
  useMutation
} from "@tanstack/react-query"

async function fetchPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/');
  if (!res.ok) {
    throw new Error('Network response was not ok');
  }
  return res.json();
}

type Post = {
  id: number;
  title: string;
}

export default function Posts() {

  const { data, isLoading, error } = useQuery({
    queryKey: ['posts'],
    queryFn: () => fetchPosts(),
    staleTime: 10000
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      {data?.map((post: Post) => (
        <p key={post.id}>
          {post.title}
        </p>
      ))}
    </div>
  )
}
