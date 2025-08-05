import { useQuery } from '@tanstack/react-query';
import ProductCard from './ProductCard';

// Map image filenames (from DB) to imported static assets so <img src={...}> works
import hoodieImage from '@/assets/hoodie-yellow.jpg';
import jacketImage from '@/assets/jacket-denim.jpg';
import jeansImage from '@/assets/jeans-black.jpg';
import sneakersImage from '@/assets/sneakers-white.jpg';
import dressImage from '@/assets/dress-pink.jpg';
import tshirtImage from '@/assets/tshirt-red.jpg';
import { useEffect } from 'react';

const imageMap = {
    'hoodie-yellow.jpg': hoodieImage,
    'jacket-denim.jpg': jacketImage,
    'jeans-black.jpg': jeansImage,
    'sneakers-white.jpg': sneakersImage,
    'dress-pink.jpg': dressImage,
    'tshirt-red.jpg': tshirtImage,
};

const fetchProducts = async () => {
    const res = await fetch('http://localhost:3001/api/products');

    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
};

const ProductGrid = () => {
    const { data: products = [], isLoading, isError } = useQuery({
        queryKey: ['products'],
        queryFn: fetchProducts,
    });

    useEffect(() => {
        console.log('products-----', products);
    }, [products])

    if (isLoading) return <p className="p-6">Loading products...</p>;
    if (isError) return <p className="p-6 text-red-600">Failed to load products.</p>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
            {products.map((product) => {


                return <ProductCard
                    key={product._id}
                    {...product}
                    image={imageMap[product.image] ?? product.image}
                    id={product._id}
                />
            })}
        </div>
    );
};

export default ProductGrid;
