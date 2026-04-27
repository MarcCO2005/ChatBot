import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Solution from "@/components/Solution";
import UseCases from "@/components/UseCases";
import ChatDemo from "@/components/ChatDemo";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import CTAFinal from "@/components/CTAFinal";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <UseCases />
        <ChatDemo />
        <Pricing />
        <Testimonials />
        <CTAFinal />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
