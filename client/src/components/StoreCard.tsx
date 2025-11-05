import { ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import watchesImage from '@assets/generated_images/Watches_store_thumbnail_e72f9414.png';
import abayaImage from '@assets/generated_images/Abaya_fashion_store_thumbnail_7761b0dc.png';
import shoesImage from '@assets/generated_images/Shoes_store_thumbnail_06ddf194.png';
import menswearImage from '@assets/generated_images/Menswear_store_thumbnail_bd0f3c6c.png';
import bridalImage from '@assets/generated_images/Bridal_store_thumbnail_c0cebbfb.png';
import fashionImage from '@assets/generated_images/Fashion_store_thumbnail_0e39267c.png';
import electronicsImage from '@assets/generated_images/Electronics_store_thumbnail_45847afd.png';
import giftsImage from '@assets/generated_images/Gifts_store_thumbnail_d02c6e93.png';
import handmadeImage from '@assets/generated_images/Handmade_clothing_store_thumbnail_9a2ec2d4.png';

interface StoreCardProps {
  name: string;
  url: string;
  category: string;
  imageType: 'watches' | 'abaya' | 'shoes' | 'menswear' | 'bridal' | 'fashion' | 'electronics' | 'gifts' | 'handmade' | 'lingerie';
  delay?: number;
}

const imageMap = {
  watches: watchesImage,
  abaya: abayaImage,
  shoes: shoesImage,
  menswear: menswearImage,
  bridal: bridalImage,
  fashion: fashionImage,
  electronics: electronicsImage,
  gifts: giftsImage,
  handmade: handmadeImage,
  lingerie: fashionImage,
};

export default function StoreCard({ name, url, category, imageType, delay = 0 }: StoreCardProps) {
  const image = imageMap[imageType];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-card border border-card-border rounded-xl overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      style={{ animationDelay: `${delay}ms` }}
      data-testid={`card-store-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ExternalLink className="w-4 h-4 text-foreground" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-store-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {name}
        </h3>
        <Badge variant="secondary" className="text-sm" data-testid={`badge-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
          {category}
        </Badge>
      </div>
    </a>
  );
}
