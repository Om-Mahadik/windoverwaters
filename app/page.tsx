import AmenitiesSection from "@/components/AmenitiesSection";
import Hero from "@/components/Hero";
import ImageShowcase from "@/components/ImageShowcase";
import KineticTestimonials from "@/components/TravelReviewsMarquee";
import MultiLayerParallax from "@/components/MultiLayerParallax";
import ParaSection from "@/components/ParaSection";
import ParallaxGallery from "@/components/ParallaxGallery";
import TravelReviewsMarquee from "@/components/TravelReviewsMarquee";
import LocationShowcase from "@/components/LocationShowcase";
import Gallery from "@/components/Gallery";
import ExperienceCarousel from "@/components/Experience";
import RandomeImg from "@/components/RandomImg";
import Ambience from "@/components/Ambience";
import Cart from "@/components/Cart";


export default function Home() {
  return (
    <>
      <Hero />
      <Cart />
      <ExperienceCarousel />


      <RandomeImg />
      <ParaSection />
      

      <MultiLayerParallax />

      <ImageShowcase />

      <Gallery />

      <TravelReviewsMarquee />
      <LocationShowcase />
      
    </>
  );
}