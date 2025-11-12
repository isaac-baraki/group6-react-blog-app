import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 90)); // show first 10
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
        setError("Failed to load posts.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading posts...</p>;
  if (error) return <p style={{ textAlign: "center" }}>{error}</p>;

  return (
    <div className="container">
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>All Blog Posts</h2>

      {posts.map((post) => (
        <article key={post.id} className="card container" style={{ marginBottom: 20 }}>
          <h3>
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </h3>
          <p>{post.body.slice(0, 120)}...</p>
          <Link to={`/post/${post.id}`} style={{ color: "#5b8cff" }}>
            Read More →
          </Link>
        </article>
      ))}
    </div>
  );
}
