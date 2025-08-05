import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import CategoryTiles from '../components/CategoryTiles';
import TrendingSection from '../components/TrendingSection';
import TrendingHashtags from '../components/TrendingHashtags';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <HeroBanner />
    <CategoryTiles />
    <TrendingSection title="New This Week" />
    <TrendingHashtags />
    <TrendingSection title="Most Liked" />
    <main className="max-w-7xl mx-auto">
      <ProductGrid />
    </main>
    <Footer />
  </div>
);

export default Index;
