import { useState } from "react";
import "./App.css";

import Home from "./pages/Home";
import UsersList from "./pages/UserList";

function App() {
  const [page, setPage] = useState<"home" | "users">("home");

  return (
    <>
      {page === "home" ? (
        <Home
          name="Developer"
          onNavigate={() => setPage("users")}
        />
      ) : (
        <UsersList
          onNavigate={() => setPage("home")}
        />
      )}
    </>
  );
}

export default App;