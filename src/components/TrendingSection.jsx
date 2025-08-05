import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import ProductCard from './ProductCard';

import hoodieImage from '@/assets/hoodie-yellow.jpg';
import jacketImage from '@/assets/jacket-denim.jpg';
import jeansImage from '@/assets/jeans-black.jpg';
import sneakersImage from '@/assets/sneakers-white.jpg';
import dressImage from '@/assets/dress-pink.jpg';
import tshirtImage from '@/assets/tshirt-red.jpg';

const imageMap = {
  'hoodie-yellow.jpg': hoodieImage,
  'jacket-denim.jpg': jacketImage,
  'jeans-black.jpg': jeansImage,
  'sneakers-white.jpg': sneakersImage,
  'dress-pink.jpg': dressImage,
  'tshirt-red.jpg': tshirtImage,
};

const fetchTrending = async () => {
  const res = await fetch('http://localhost:3001/api/products/trending');
  if (!res.ok) throw new Error('Failed to fetch trending');
  return res.json();
};

const TrendingSection = ({ title, products }) => {
  const scrollRef = useRef(null);

  const { data: trending = [], isLoading } = useQuery({
    queryKey: ['trending-products'],
    queryFn: fetchTrending,
    enabled: !products, // only fetch when products prop not provided
  });

  const displayProducts = products || trending;

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      const newScrollLeft =
        scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
    }
  };

  if (!products && isLoading) return null;

  return (
    <div className="px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors duration-200"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors duration-200"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-2"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {displayProducts.map((product) => (
          <div key={product._id || product.id} className="flex-none w-72" style={{ scrollSnapAlign: 'start' }}>
            <ProductCard {...product} image={imageMap[product.image] ?? product.image} id={product._id || product.id} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingSection;
