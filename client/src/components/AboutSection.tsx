import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-about-title">
              About Founders Club
            </h2>
            <div className="space-y-4 text-base md:text-lg text-muted-foreground">
              <p data-testid="text-about-line1">
                Led by Dr. Yousuf, we create and scale global e-commerce brands.
              </p>
              <p data-testid="text-about-line2">
                With 23+ successful stores, we turn ideas into profitable digital ventures.
              </p>
              <p data-testid="text-about-line3">
                Innovation, design, and growth define everything we do.
              </p>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-card p-6 rounded-xl border border-card-border">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-stores">23+</div>
                <div className="text-sm text-muted-foreground">Active Stores</div>
              </div>
              <div className="bg-card p-6 rounded-xl border border-card-border">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-categories">8</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
              <div className="bg-card p-6 rounded-xl border border-card-border">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-countries">10+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
              <div className="bg-card p-6 rounded-xl border border-card-border">
                <div className="text-4xl font-bold text-primary mb-2" data-testid="text-stat-years">5+</div>
                <div className="text-sm text-muted-foreground">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
