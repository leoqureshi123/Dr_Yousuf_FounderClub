import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { TrendingUp, ShoppingBag, Palette, Globe, Sparkles, Users } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Digital Brand Development',
    description: 'Building strong online brands that inspire global trust.',
    direction: 'left',
  },
  {
    icon: ShoppingBag,
    title: 'E-Commerce Expertise',
    description: 'Creating and scaling high-performing online stores.',
    direction: 'right',
  },
  {
    icon: Palette,
    title: 'Creative Design Solutions',
    description: 'Modern, impactful visuals that boost your brand image.',
    direction: 'left',
  },
  {
    icon: Globe,
    title: 'Global Business Strategy',
    description: 'Helping founders grow across borders with confidence.',
    direction: 'right',
  },
  {
    icon: Sparkles,
    title: 'Innovation & Technology',
    description: 'Smart tools that drive growth and digital success.',
    direction: 'left',
  },
  {
    icon: Users,
    title: 'Dedicated Team Support',
    description: 'Reliable professionals focused on your brand\'s success.',
    direction: 'right',
  },
];

export default function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="features" className="py-24 md:py-32 bg-card" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-features-title">
            What We Do
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for building and scaling your digital presence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const translateX = feature.direction === 'left' ? '-translate-x-12' : 'translate-x-12';
            
            return (
              <div
                key={index}
                className={`bg-background p-8 rounded-xl border border-border hover-elevate active-elevate-2 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${translateX}`
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-feature-${index}`}
              >
                <div className="mb-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-feature-desc-${index}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
