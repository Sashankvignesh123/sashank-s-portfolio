import AboutMe from "../AboutMe";
import ContactMe from "../ContactMe";
import Footer from "../Footer";
import HeroSection from "../HeroSection";
import MyPortfolio from "../MyPortfolio";
import MySkills from "../MySkills";
import Testimonial from "../Testimonials";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Testimonial /> {/* This is your Experience section */}
      <MyPortfolio /> {/* This is your Projects section */}
      <MySkills />
      <AboutMe />
      <ContactMe />
      <Footer />
    </>
  );
}