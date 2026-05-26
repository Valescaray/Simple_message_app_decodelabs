import { useEffect, useState } from "react";

export default function RetrievePage({ onFinish, user }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!user?.username) return;
    fetch(`${process.env.REACT_APP_API_URL}/api/data/${user.username}`)
      .then((res) => res.json())
      .then(setData);
  }, [user]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Stored Data</h2>
      <table border="1" style={{ margin: "0 auto" }}>
        <thead>
          <tr>
            <th>Email</th>
            <th>Username</th>
            <th>Message</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>{row.email}</td>
              <td>{row.username}</td>
              <td>{row.message}</td>
              <td>{new Date(row.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <button onClick={onFinish}>Finish</button>
    </div>
  );
}
