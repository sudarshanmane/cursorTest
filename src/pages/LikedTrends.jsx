import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Heart, Grid, List } from 'lucide-react';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
// Import product images
import hoodieImage from '@/assets/hoodie-yellow.jpg';
import jeansImage from '@/assets/jeans-black.jpg';
import dressImage from '@/assets/dress-pink.jpg';
const LikedTrends = ()=>{
    const [sortBy, setSortBy] = useState('recent');
    const [viewMode, setViewMode] = useState('grid');
    // Mock liked products data
    const [likedProducts] = useState([
        {
            id: '1',
            title: 'Premium Cotton Hoodie',
            price: 2499,
            originalPrice: 3499,
            image: hoodieImage,
            isNew: true,
            likedAt: new Date('2024-01-15')
        },
        {
            id: '3',
            title: 'Slim Fit Black Jeans',
            price: 1899,
            originalPrice: 2499,
            image: jeansImage,
            discount: 24,
            likedAt: new Date('2024-01-10')
        },
        {
            id: '5',
            title: 'Floral Summer Dress',
            price: 1799,
            originalPrice: 2999,
            image: dressImage,
            discount: 40,
            likedAt: new Date('2024-01-05')
        }
    ]);
    const sortProducts = (products, sortBy)=>{
        const sorted = [
            ...products
        ];
        switch(sortBy){
            case 'recent':
                return sorted.sort((a, b)=>b.likedAt.getTime() - a.likedAt.getTime());
            case 'popular':
                // Mock popularity sorting - in real app this would be based on actual metrics
                return sorted.sort(()=>Math.random() - 0.5);
            case 'price-low':
                return sorted.sort((a, b)=>a.price - b.price);
            case 'price-high':
                return sorted.sort((a, b)=>b.price - a.price);
            default:
                return sorted;
        }
    };
    const sortedProducts = sortProducts(likedProducts, sortBy);
    const EmptyState = ()=>/*#__PURE__*/ _jsxs("div", {
            className: "flex flex-col items-center justify-center py-16 px-6 text-center",
            children: [
                /*#__PURE__*/ _jsx("div", {
                    className: "w-32 h-32 bg-gradient-to-br from-fashion-primary/20 to-fashion-accent/20 rounded-full flex items-center justify-center mb-6",
                    children: /*#__PURE__*/ _jsx(Heart, {
                        size: 48,
                        className: "text-fashion-primary"
                    })
                }),
                /*#__PURE__*/ _jsx("h3", {
                    className: "text-2xl font-bold text-foreground mb-2",
                    children: "No liked items yet!"
                }),
                /*#__PURE__*/ _jsx("p", {
                    className: "text-muted-foreground mb-8 max-w-md",
                    children: "Start exploring and like the items you love. They'll appear here for easy access later."
                }),
                /*#__PURE__*/ _jsx("button", {
                    onClick: ()=>window.history.back(),
                    className: "btn-fashion-gradient",
                    children: "Start Exploring"
                })
            ]
        });
    if (likedProducts.length === 0) {
        return /*#__PURE__*/ _jsxs("div", {
            className: "min-h-screen bg-background",
            children: [
                /*#__PURE__*/ _jsx(Header, {}),
                /*#__PURE__*/ _jsx("main", {
                    className: "max-w-7xl mx-auto",
                    children: /*#__PURE__*/ _jsx(EmptyState, {})
                })
            ]
        });
    }
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-background",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsxs("main", {
                className: "max-w-7xl mx-auto px-6 py-6",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        className: "flex items-center gap-3 mb-8",
                        children: [
                            /*#__PURE__*/ _jsx("div", {
                                className: "w-12 h-12 bg-gradient-to-br from-fashion-primary to-fashion-accent rounded-full flex items-center justify-center",
                                children: /*#__PURE__*/ _jsx(Heart, {
                                    className: "text-white",
                                    size: 24,
                                    fill: "currentColor"
                                })
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                children: [
                                    /*#__PURE__*/ _jsx("h1", {
                                        className: "text-3xl font-bold text-foreground",
                                        children: "Liked Trends"
                                    }),
                                    /*#__PURE__*/ _jsxs("p", {
                                        className: "text-muted-foreground",
                                        children: [
                                            likedProducts.length,
                                            " item",
                                            likedProducts.length !== 1 ? 's' : '',
                                            " saved"
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs("div", {
                        className: "flex items-center justify-between mb-6 flex-wrap gap-4",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "text-sm font-medium text-foreground",
                                        children: "Sort by:"
                                    }),
                                    /*#__PURE__*/ _jsxs("select", {
                                        value: sortBy,
                                        onChange: (e)=>setSortBy(e.target.value),
                                        className: "px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-fashion-primary",
                                        children: [
                                            /*#__PURE__*/ _jsx("option", {
                                                value: "recent",
                                                children: "Most Recent"
                                            }),
                                            /*#__PURE__*/ _jsx("option", {
                                                value: "popular",
                                                children: "Most Popular"
                                            }),
                                            /*#__PURE__*/ _jsx("option", {
                                                value: "price-low",
                                                children: "Price: Low to High"
                                            }),
                                            /*#__PURE__*/ _jsx("option", {
                                                value: "price-high",
                                                children: "Price: High to Low"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "flex items-center gap-1 bg-secondary rounded-lg p-1",
                                children: [
                                    /*#__PURE__*/ _jsx("button", {
                                        onClick: ()=>setViewMode('grid'),
                                        className: `p-2 rounded transition-colors duration-200 ${viewMode === 'grid' ? 'bg-background shadow-sm text-fashion-primary' : 'text-muted-foreground hover:text-foreground'}`,
                                        "aria-label": "Grid view",
                                        children: /*#__PURE__*/ _jsx(Grid, {
                                            size: 18
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("button", {
                                        onClick: ()=>setViewMode('list'),
                                        className: `p-2 rounded transition-colors duration-200 ${viewMode === 'list' ? 'bg-background shadow-sm text-fashion-primary' : 'text-muted-foreground hover:text-foreground'}`,
                                        "aria-label": "List view",
                                        children: /*#__PURE__*/ _jsx(List, {
                                            size: 18
                                        })
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("div", {
                        className: `${viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}`,
                        children: sortedProducts.map((product)=>/*#__PURE__*/ _jsx("div", {
                                className: viewMode === 'list' ? 'max-w-md' : '',
                                children: /*#__PURE__*/ _jsx(ProductCard, {
                                    ...product
                                })
                            }, product.id))
                    })
                ]
            })
        ]
    });
};
export default LikedTrends;
