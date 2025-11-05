import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import StoreCard from './StoreCard';
import { stores } from '@/lib/stores';

export default function StoresSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="stores" className="py-24 md:py-32 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-stores-title">
            Our Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            23+ successful e-commerce stores across fashion, technology, and lifestyle
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {stores.map((store, index) => (
            <StoreCard
              key={store.id}
              name={store.name}
              url={store.url}
              category={store.category}
              imageType={store.imageType}
              delay={index * 50}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
