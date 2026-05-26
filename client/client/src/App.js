import React, { useState } from "react";
import IntroPage from "./pages/IntroPage";
import CreateUserPage from "./pages/CreateUserPage";
import SendMessagePage from "./pages/SendMessagePage";
import RetrievePage from "./pages/RetrievePage";

function App() {
  const [page, setPage] = useState(1);
  const [user, setUser] = useState(null);

  return (
    <div className="App">
      {page === 1 && <IntroPage onNext={() => setPage(2)} />}
      {page === 2 && (
        <CreateUserPage
          onUserCreated={(user) => {
            setUser(user);
            setPage(3);
          }}
        />
      )}
      {page === 3 && <SendMessagePage user={user} onNext={() => setPage(4)} />}
      {page === 4 && <RetrievePage user={user} onFinish={() => setPage(1)} />}
    </div>
  );
}

export default App;

// import "./App.css";
// import React, { useState } from "react";

// function App() {
//   const [message, setMessage] = useState("");
//   const [reply, setReply] = useState("");
//   const [users, setUsers] = useState([]);

//   const sendMessage = async () => {
//     const res = await fetch(`${process.env.REACT_APP_API_URL}/api/message`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ text: message }),
//     });
//     const data = await res.json();
//     setReply(data.reply);
//   };

//   const getUsers = async () => {
//     try {
//       const res = await fetch(`${process.env.REACT_APP_API_URL}/api/users`);
//       const data = await res.json();
//       setUsers(data);
//     } catch (error) {
//       console.error("Error fetching users:", error);
//       setUsers([]);
//     }
//   };

//   return (
//     <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h2>💬 Simple React + Node + PostgreSQL App</h2>

//       {/* Message sender */}
//       <input
//         type="text"
//         placeholder="Enter message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         style={{ padding: "0.5rem", marginRight: "0.5rem" }}
//       />
//       <button onClick={sendMessage}>Send</button>

//       <p style={{ marginTop: "1rem", color: "green" }}>{reply}</p>

//       {/* User section */}
//       <hr style={{ margin: "2rem 0" }} />
//       <button onClick={getUsers}>Get Database Users</button>

//       <ul style={{ marginTop: "1rem" }}>
//         {users.length > 0 ? (
//           users.map((user) => (
//             <li key={user.id}>
//               👤 {user.name} — {user.email}
//             </li>
//           ))
//         ) : (
//           <p>No users loaded yet.</p>
//         )}
//       </ul>
//     </div>
//   );
// }

// export default App;

// import "./App.css";

// import React, { useState } from "react";

// function App() {
//   const [message, setMessage] = useState("");
//   const [reply, setReply] = useState("");

//   const sendMessage = async () => {
//     const res = await fetch(`${process.env.REACT_APP_API_URL}/api/message`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ text: message }),
//     });
//     const data = await res.json();
//     setReply(data.reply);
//   };

//   return (
//     <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
//       <h2>💬 Simple React + Node App</h2>
//       <input
//         type="text"
//         placeholder="Enter message"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         style={{ padding: "0.5rem", marginRight: "0.5rem" }}
//       />
//       <button onClick={sendMessage}>Send</button>
//       <p style={{ marginTop: "1rem", color: "green" }}>{reply}</p>
//     </div>
//   );
// }

// export default App;
