export default function ContactPage() {
  return (
    <div className="container">
      <h2>Contact Us</h2>
      <form className="comment-form" style={{flexDirection: "column", maxWidth: "400px"}}>
        <input placeholder="Your Name"
        type ="text"
        />
        <input placeholder="Your Email" 
        type ="email"
        />
        <textarea placeholder="Your Message"></textarea>
        <button className="btn" type="submit">Send</button>
      </form>
    </div>
  );
}
