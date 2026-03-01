import React from "react";
import React4 from "./React4";

function App() {
  const loginStatus: boolean = true;

  return (
    <div>
      <h1>React TypeScript App</h1>
      <React4 isLoggedIn={loginStatus} />
    </div>
  );
}

export default App;
