import "./App.css";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Outlet />
    </div>
  );
}

export default App;
