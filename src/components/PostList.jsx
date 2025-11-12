import PostCard from "./PostCard";

export default function PostList({ posts }) {
  return (
    <main className="container main">
      {posts.map((p) => <PostCard key={p.id} post={p} />)}
    </main>
  );
}
