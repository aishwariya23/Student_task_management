import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/counter">Counter</Link> |{" "}
      <Link to="/tasks">Tasks</Link> |{" "}
      <Link to="/profile">Profile</Link>
    </nav>
  );
}

export default Navbar;