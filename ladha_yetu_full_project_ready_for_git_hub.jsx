// 📁 PROJECT STRUCTURE
// ladha-yetu/
// ├── package.json
// ├── index.html
// ├── vite.config.js
// ├── src/
// │   ├── main.jsx
// │   └── App.jsx

// ================= package.json =================
{
  "name": "ladha-yetu",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.4"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}

// ================= index.html =================
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ladha Yetu</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

// ================= vite.config.js =================
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})

// ================= src/main.jsx =================
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ================= src/App.jsx =================
import { useState } from "react";

export default function App() {
  const [apps, setApps] = useState([]);
  const [name, setName] = useState("");

  const add = () => {
    if (!name) return;
    setApps([...apps, { name, status: "Pending" }]);
    setName("");
  };

  const approve = (i) => {
    const updated = [...apps];
    updated[i].status = "Approved";
    setApps(updated);
    alert("WhatsApp: Thanks for applying");
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>Ladha Yetu Platform</h1>

      <input
        placeholder="Applicant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={add}>Apply</button>

      <h2>Applications</h2>
      {apps.map((a, i) => (
        <div key={i} style={{ marginTop: 10 }}>
          {a.name} - {a.status}
          {a.status === "Pending" && (
            <button onClick={() => approve(i)}>Approve</button>
          )}
        </div>
      ))}
    </div>
  );
}
