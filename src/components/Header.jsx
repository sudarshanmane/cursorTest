import { Search, ShoppingBag, User, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/70 supports-[backdrop-filter]:bg-background/30 border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-fashion-primary to-fashion-accent bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform duration-200">
                FashionTrends
              </h1>
            </Link>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full pl-10 pr-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-fashion-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search */}
            <button className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors">
              <Search className="h-5 w-5" />
            </button>

            {/* User Account */}
            <button className="p-2 hover:bg-accent rounded-lg transition-colors">
              <User className="h-5 w-5" />
            </button>

            {/* Wishlist */}
            <Link to="/liked-trends">
              <button className="p-2 hover:bg-accent rounded-lg transition-colors relative group">
                <Heart className="h-5 w-5 group-hover:text-red-500 group-hover:scale-110 transition-all duration-200" />
                <span className="absolute -top-1 -right-1 bg-fashion-danger text-white text-xs rounded-full h-5 w-5 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  3
                </span>
              </button>
            </Link>

            {/* Shopping Cart */}
            <button className="p-2 hover:bg-accent rounded-lg transition-colors relative group">
              <ShoppingBag className="h-5 w-5 group-hover:scale-110 transition-all duration-200" />
              <span className="absolute -top-1 -right-1 bg-fashion-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                2
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
