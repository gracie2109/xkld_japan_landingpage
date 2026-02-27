import Header from "@/components/landing/Header";
import HeroBanner from "@/components/landing/HeroBanner";
import CoreValues from "@/components/landing/CoreValues";
import FeaturedOrders from "@/components/landing/FeaturedOrders";
import ProcessSteps from "@/components/landing/ProcessSteps";
import ConsultForm from "@/components/landing/ConsultForm";
import Footer from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen bg-background pb-14 md:pb-0">
    <Header />
    <HeroBanner />
    <CoreValues />
    <FeaturedOrders />
    <ProcessSteps />
    <ConsultForm />
    <Footer />
  </div>
);

export default Index;
