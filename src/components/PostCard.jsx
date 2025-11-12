import { useState } from "react";
import CommentBox from "./CommentBox";
import { Link } from "react-router-dom";


export default function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes ?? 0);

  return (
    <article className="card">
      <h2 className="card-title">
      <Link to={`/post/${post.id}`}>{post.title}</Link>
      </h2>
      <p className="card-content">{post.content}</p>

      <div className="meta">
        <div><strong>Author:</strong> {post.author}</div>
        <div><strong>Date:</strong> {post.date}</div>
      </div>

      <button className="btn like-btn" onClick={() => setLikes(likes + 1)}>
        👍 Like {likes ? `(${likes})` : ""}
      </button>

      <CommentBox initialComments={post.comments} />
    </article>
  );
}
