import { useState } from "react";

export default function CommentForm (){
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    setComments([...comments, { name, text }]);
    setName("");
    setText("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="comment-form" style={{flexDirection:"column"}}>
        <input 
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea 
          placeholder="Your Comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn" type="submit">Submit Comment</button>
      </form>

      <div style={{marginTop:"15px"}}>
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((c, i) => (
            <p key={i}><strong>{c.name}</strong>: {c.text}</p>
          ))
        )}
      </div>
    </div>
  );
}
