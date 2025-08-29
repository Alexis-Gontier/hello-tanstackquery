"use client"

import {
  useQuery,
  useMutation
} from "@tanstack/react-query"

async function fetchPosts(postId: number) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  if (!res.ok) {
    throw new Error('Network response was not ok');
  }
  return res.json();
}

type PostByIdProps = {
  postId: number;
}

export default function PostById({ postId }: PostByIdProps) {

  const { data, isLoading, error } = useQuery({
    queryKey: ['posts', postId],
    queryFn: () => fetchPosts(postId),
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
      <p>{data?.title}</p>
    </div>
  )
}
