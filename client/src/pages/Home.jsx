import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage("Cannot connect to backend");
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>CareerForge AI</h1>

      <h2>{message}</h2>
    </div>
  );
}