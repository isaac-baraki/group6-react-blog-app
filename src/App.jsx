import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";
import "./index.css";

export default function App() {
  return (
    <div className="app-wrapper">
      <Header />

      <div className="app-content">
        <Routes>
          <Route path="/" element={<BlogPostsPage />} />
          <Route path="/home" element={<BlogPostsPage />} />
          <Route path="/post/:id" element={<IndividualPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>

      <Footer />  1
    </div>
  );
}
