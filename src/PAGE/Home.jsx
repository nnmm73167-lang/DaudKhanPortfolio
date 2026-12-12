import AdminProject from "../components/AdminProject";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import About from "./About";

import AdminLogin from "./AdminLogin";
import Blogs from "./Blogs";
import Contact from "./Contact";
import Footer from "./Footer";
import Journey from "./Journey";
import Projects from "./Projects";
import Skills from "./Skill";
import Testimonials from "./Testimonials";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <Journey />
      <Blogs />
      <Contact />
      {/* <AdminDashboard /> */}
      
      <Footer />
    </>
  );
}

export default Home;
