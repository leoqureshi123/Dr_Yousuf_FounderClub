export interface Store {
  id: string;
  name: string;
  url: string;
  category: string;
  imageType: 'watches' | 'abaya' | 'shoes' | 'menswear' | 'bridal' | 'fashion' | 'electronics' | 'gifts' | 'handmade' | 'lingerie';
}

export const stores: Store[] = [
  { id: '1', name: 'Aaliya Collections', url: 'https://www.aaliyacollections.com', category: 'Abaya', imageType: 'abaya' },
  { id: '2', name: 'BQ Watches', url: 'https://www.bqwatches.com', category: 'Watches', imageType: 'watches' },
  { id: '3', name: 'Arabesque Elegance', url: 'https://arabesque-elegance.co.uk', category: 'Abaya', imageType: 'abaya' },
  { id: '4', name: 'Wrist Classics', url: 'https://wristclassics.com', category: 'Watches', imageType: 'watches' },
  { id: '5', name: 'Flower Instincts', url: 'https://www.flowerinstincts.com', category: 'Shoes', imageType: 'shoes' },
  { id: '6', name: 'Terraces Menswear', url: 'http://www.terracesmenswear.co.uk', category: 'Menswear', imageType: 'menswear' },
  { id: '7', name: 'Qamaash Bridal', url: 'http://www.qamaash.co.uk', category: 'Bridal', imageType: 'bridal' },
  { id: '8', name: 'Gracie Bleu Bridal', url: 'http://www.graciebleubridal.co.uk', category: 'Bridal', imageType: 'bridal' },
  { id: '9', name: 'Stacees Collection', url: 'http://www.stacees.co.uk', category: 'Fashion', imageType: 'fashion' },
  { id: '10', name: 'Black Camels', url: 'https://blackcamels.com.pk', category: 'Abaya & Co-ords', imageType: 'abaya' },
  { id: '11', name: 'Damart', url: 'https://www.damart.co', category: 'Women Clothing', imageType: 'fashion' },
  { id: '12', name: 'LatexCharms', url: 'https://www.latexcharms.com', category: 'Lingerie', imageType: 'lingerie' },
  { id: '13', name: 'Yours Clothing', url: 'https://www.yoursclothing.co.uk', category: 'Fashion', imageType: 'fashion' },
  { id: '14', name: 'Slate & Stitch', url: 'https://theslateandstitch.com', category: 'Handmade/Clothing', imageType: 'handmade' },
  { id: '15', name: 'Baskets Galore', url: 'https://basketsgalore.co.uk', category: 'Gifts', imageType: 'gifts' },
  { id: '16', name: 'Bonsoir of London', url: 'https://bonsoiroflondon.com', category: 'Nightwear', imageType: 'fashion' },
  { id: '17', name: 'Misi Underwear', url: 'https://www.misiunderwear.com', category: 'Leak Proof UnderGarments', imageType: 'lingerie' },
  { id: '18', name: 'Nighty Night', url: 'https://nightynight.pk/collections/sexy-lingerie', category: 'Lingerie', imageType: 'lingerie' },
  { id: '19', name: 'PinkDressing', url: 'https://pinkdressing.com', category: 'Lingerie & Bras', imageType: 'lingerie' },
  { id: '20', name: 'Laptop Outlet', url: 'https://www.laptopoutlet.co.uk/', category: 'Electronics', imageType: 'electronics' },
  { id: '21', name: 'Dression Store', url: 'https://dressionstore.com', category: 'Lingerie/Nighties', imageType: 'lingerie' },
  { id: '22', name: 'Durole', url: 'https://durole.com', category: 'Lingerie & Panties', imageType: 'lingerie' },
  { id: '23', name: 'Aabirah Boutique', url: 'https://www.aabirah.boutique', category: 'Fashion', imageType: 'fashion' },
];
