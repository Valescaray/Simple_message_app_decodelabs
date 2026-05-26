import { useState } from "react";

export default function CreateUserPage({ onUserCreated }) {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const handleSave = async () => {
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, username }),
    });
    const data = await res.json();
    onUserCreated(data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Create User</h2>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
