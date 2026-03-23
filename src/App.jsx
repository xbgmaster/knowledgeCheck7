import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./Home";
import Services from "./Services";
import Contact from "./Contact";
import Blog from "./Blog";
import NotFound from "./NotFound";
import "./App.css";

/*
React Router allows navigation without reloading the page.

How it works:
- Uses the browser History API
- Updates the URL (e.g., /services)
- Matches it to a <Route>
- Renders the corresponding component


5. 
If a user visits a route that doesn’t exist, React Router matches the "*" route and displays the 404 (Not Found) page.
*/

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
          Home
        </NavLink>

        <NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>
          Services
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
          Contact
        </NavLink>

        <NavLink to="/blog" className={({ isActive }) => isActive ? "active" : ""}>
          Blog
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;