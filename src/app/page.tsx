import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Tutors from "@/components/Tutors";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30 selection:text-primary">
      <Navbar />
      <Hero />
      <Tutors />
      <Features />
      <About />
      <Testimonials />
      <Footer />
    </main>
  );
}
