import { useParallax } from '@/hooks/useParallax';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users } from 'lucide-react';
import heroImage from '@assets/generated_images/Hero_background_office_workspace_113c0a0c.png';

export default function HeroSection() {
  const parallaxOffset = useParallax(-0.5);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${parallaxOffset}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 animate-in fade-in slide-in-from-bottom-8 duration-1000"
          data-testid="text-hero-title"
        >
          Empowering Digital Reach
        </h1>
        <p
          className="text-lg sm:text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200"
          data-testid="text-hero-subtitle"
        >
          Building and scaling global e-commerce brands across fashion, tech and lifestyle.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <Button
            size="lg"
            onClick={() => scrollToSection('stores')}
            className="bg-primary/90 backdrop-blur-md hover:bg-primary border border-primary-border text-lg px-8 h-12"
            data-testid="button-view-stores"
          >
            View Stores
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('careers')}
            className="bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 text-lg px-8 h-12"
            data-testid="button-join-team"
          >
            <Users className="mr-2 w-5 h-5" />
            Join Our Team
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
