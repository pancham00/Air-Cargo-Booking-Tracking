import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>
      <Link to="/">Home</Link>
      <Link to="/search" style={{ marginLeft: "15px" }}>
        Search
      </Link>
      <Link to="/track" style={{ marginLeft: "15px" }}>
        Track
      </Link>
      <Link to="/login" style={{ marginLeft: "15px" }}>
        Login
      </Link>
    </nav>
  );
};

export default Navbar;
