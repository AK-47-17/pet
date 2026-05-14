import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowToBook from "@/components/HowToBook";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <HowToBook />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
