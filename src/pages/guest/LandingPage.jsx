import Navbar from "../../components/Landing/Navbar";
import Hero from "../../components/Landing/Hero";
import Categories from "../../components/Landing/Categories";
import FeaturedFoods from "../../components/Landing/FeaturedFoods";
import Testimonials from "../../components/Landing/Testimonials";
import Footer from "../../components/Landing/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedFoods />
      <Testimonials />
      <Footer />
    </>
  );
}