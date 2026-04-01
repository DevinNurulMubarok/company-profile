import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/index";
import About from "./pages/about";
import Blog from "./pages/blog";
import BlogDetail from "./pages/blog/[id]";
import Booking from "./pages/booking";
import Login from "./pages/login";
import Profile from "./pages/profile";
import Register from "./pages/register";
import Services from "./pages/services";
import Teams from "./pages/teams";
import Trips from "./pages/trips";
import CreateBlog from "./pages/admin/blogs/create";
import EditBlog from "./pages/admin/blogs/[id]/page";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />
        <Route path="/services" element={<Services />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/trips" element={<Trips />} />
        
        {/* Admin Routes */}
        <Route path="/admin/blogs/create" element={<CreateBlog />} />
        <Route path="/admin/blogs/:id" element={<EditBlog />} />
      </Routes>
    </Router>
  );
}
