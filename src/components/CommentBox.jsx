import { useState } from "react";

export default function CommentBox({ initialComments = [] }) {
  const [comments, setComments] = useState(initialComments);
  const [value, setValue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v) return;
    setComments((c) => [...c, v]);
    setValue("");
  };

  return (
    <div className="comments">
      <h3>Comments</h3>
      <form onSubmit={submit} className="comment-form">
        <input
          placeholder="Add a comment"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn">Submit</button>
      </form>

      <div className="existing">
        <strong>Existing Comments:</strong>
        <ul>
          {comments.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </div>
    </div>
  );
}
