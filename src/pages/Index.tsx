import { Helmet } from "react-helmet-async";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import ProblemSection from "@/components/site/ProblemSection";
import WorkSection from "@/components/site/WorkSection";
import ReviewsSection from "@/components/site/ReviewsSection";
import ProcessSection from "@/components/site/ProcessSection";
import OfferSection from "@/components/site/OfferSection";
import WhoForSection from "@/components/site/WhoForSection";
import ContactSection from "@/components/site/ContactSection";
import Footer from "@/components/site/Footer";
import ClientMarquee from "@/components/site/ClientMarquee";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";
import { useReveal } from "@/hooks/use-reveal";

const Index = () => {
  useReveal();
  return (
  <>
    <Helmet><link rel="canonical" href="https://solusitemedia.co.za/" /><meta property="og:type" content="website" /></Helmet>
    <Nav />
    <main>
      <Hero />
      <ClientMarquee />
      <ProblemSection />
      <WorkSection />
      <ReviewsSection />
      <ProcessSection />
      <OfferSection />
      <WhoForSection />
      <ContactSection />
    </main>
    <Footer />
    <WhatsAppFloat />
  </>
  );
};

export default Index;
