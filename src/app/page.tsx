import CreatePost from '@/components/create-post'
import PostById from '@/components/post-by-id'
import Posts from '@/components/posts'

export default function page() {
  return (
    <div>
      <CreatePost />
      <Posts />
      {/* <PostById postId={1} /> */}
    </div>
  )
}
