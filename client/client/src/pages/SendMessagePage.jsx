import { useState } from "react";

export default function SendMessagePage({ user, onNext }) {
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    await fetch(`${process.env.REACT_APP_API_URL}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, message }),
    });
    alert("Message saved!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Send a Message</h2>
      <textarea
        rows="4"
        cols="40"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleSend}>Send</button>
      <button onClick={onNext} style={{ marginLeft: "10px" }}>
        Next
      </button>
    </div>
  );
}
