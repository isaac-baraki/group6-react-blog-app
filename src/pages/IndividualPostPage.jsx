import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function IndividualPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); // simple email field to satisfy API shape
  const [body, setBody] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setErr(null);

        // 1) post
        const postRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
        if (!postRes.ok) throw new Error("Post not found");
        const postData = await postRes.json();
        setPost(postData);

        // 2) user (author)
        const userRes = await fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
        const userData = await userRes.json();
        setUser(userData);

        // 3) comments
        const commentsRes = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
        const commentsData = await commentsRes.json();
        setComments(commentsData);
      } catch (e) {
        console.error(e);
        setErr("Failed to load post.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const submitComment = async (e) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const b = body.trim();
    if (!n || !b) return;

    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId: Number(id), name: n, email: em || "anon@example.com", body: b }),
      });
      const created = await res.json();
      // Optimistically add to list
      setComments((prev) => [...prev, created]);
      setName("");
      setEmail("");
      setBody("");
    } catch (e) {
      console.error("Error posting comment:", e);
      // per instructions, no bonus error UI required
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading post...</p>;
  if (err) return <p style={{ textAlign: "center" }}>{err}</p>;
  if (!post) return <p style={{ textAlign: "center" }}>Post not found.</p>;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      {user && (
        <div className="meta" style={{ marginTop: 10 }}>
          <strong>Author:</strong> {user.name} <br />
          <strong>Email:</strong> {user.email}
        </div>
      )}

      <section style={{ marginTop: 28 }}>
        <h3>Comments</h3>
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {comments.map((c) => (
              <li key={c.id} style={{ marginBottom: 16 }}>
                <strong>{c.name}</strong> {c.email ? `(${c.email})` : null}
                <p style={{ margin: "6px 0 0" }}>{c.body}</p>
              </li>
            ))}
          </ul>
        )}

        {/* Comment form (POST) */}
        <form onSubmit={submitComment} className="comment-form" style={{ flexDirection: "column", marginTop: 16 }}>
          <input
            placeholder="Your Name (required)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Your Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <textarea
            placeholder="Your Comment (required)"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button className="btn" type="submit">Submit Comment</button>
        </form>
      </section>
    </div>
  );
}
