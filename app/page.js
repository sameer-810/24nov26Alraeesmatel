import About from '@/components/About';
import Contact from '@/components/Contact';
import FAQ from '@/components/FAQ';
import Gallery from '@/components/Gallery';
import Hero3D from '@/components/Hero3D';
import Machinery from '@/components/Machinery';
import Marquee from '@/components/Marquee';
import Process from '@/components/Process';
import Products from '@/components/Products';
import Testimonials from '@/components/Testimonials';
import WhyUs from '@/components/WhyUs';
import { testimonialsAreSamples } from '@/data/content';

// Sample testimonials are shown in development only, so invented reviews never go live.
const showTestimonials = !testimonialsAreSamples || process.env.NODE_ENV !== 'production';

export default function HomePage() {
  return (
    <>
      <Hero3D />
      <Marquee />
      <About />
      <Process />
      <Products />
      <WhyUs />
      <Machinery />
      <Gallery />
      {showTestimonials && <Testimonials />}
      <FAQ />
      <Contact />
    </>
  );
}
