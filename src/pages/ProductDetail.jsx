import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Star, Truck, RotateCcw, ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';
// Import product images
import hoodieImage from '@/assets/hoodie-yellow.jpg';
import jacketImage from '@/assets/jacket-denim.jpg';
import jeansImage from '@/assets/jeans-black.jpg';
import sneakersImage from '@/assets/sneakers-white.jpg';
import dressImage from '@/assets/dress-pink.jpg';
import tshirtImage from '@/assets/tshirt-red.jpg';
const ProductDetail = ()=>{
    const { id } = useParams();
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [selectedImage, setSelectedImage] = useState(0);
    const [isLiked, setIsLiked] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    // Mock product data
    const products = [
        {
            id: '1',
            title: 'Premium Cotton Hoodie',
            price: 2499,
            originalPrice: 3499,
            image: hoodieImage,
            rating: 4.5,
            reviewCount: 128,
            description: 'Experience ultimate comfort with our premium cotton hoodie. Made from 100% organic cotton, this hoodie features a relaxed fit, soft fleece lining, and a modern design that\'s perfect for any casual occasion.',
            sizes: [
                'XS',
                'S',
                'M',
                'L',
                'XL',
                'XXL'
            ],
            colors: [
                'Yellow',
                'Navy',
                'Black',
                'Grey'
            ],
            gallery: [
                hoodieImage,
                jacketImage,
                jeansImage
            ]
        },
        {
            id: '2',
            title: 'Classic Denim Jacket',
            price: 3299,
            image: jacketImage,
            rating: 4.7,
            reviewCount: 89,
            description: 'A timeless classic that never goes out of style. This premium denim jacket features authentic vintage wash, durable construction, and a versatile design that pairs perfectly with any outfit.',
            sizes: [
                'XS',
                'S',
                'M',
                'L',
                'XL'
            ],
            colors: [
                'Blue',
                'Black',
                'White'
            ],
            gallery: [
                jacketImage,
                hoodieImage,
                tshirtImage
            ],
            tag: 'TRENDING'
        },
        {
            id: '3',
            title: 'Slim Fit Black Jeans',
            price: 1899,
            originalPrice: 2499,
            image: jeansImage,
            rating: 4.3,
            reviewCount: 203,
            description: 'Modern slim fit jeans crafted from premium stretch denim. Features a comfortable mid-rise waist, tailored leg, and versatile black wash that works for both casual and smart-casual occasions.',
            sizes: [
                '28',
                '30',
                '32',
                '34',
                '36',
                '38'
            ],
            colors: [
                'Black',
                'Dark Blue',
                'Grey'
            ],
            gallery: [
                jeansImage,
                hoodieImage,
                jacketImage
            ],
            discount: 24
        },
        {
            id: '4',
            title: 'Athletic Running Shoes',
            price: 4299,
            image: sneakersImage,
            rating: 4.8,
            reviewCount: 156,
            description: 'Professional-grade running shoes designed for performance and comfort. Features advanced cushioning technology, breathable mesh upper, and durable rubber outsole for maximum grip.',
            sizes: [
                '6',
                '7',
                '8',
                '9',
                '10',
                '11',
                '12'
            ],
            colors: [
                'White',
                'Black',
                'Blue',
                'Red'
            ],
            gallery: [
                sneakersImage,
                dressImage,
                tshirtImage
            ]
        },
        {
            id: '5',
            title: 'Floral Summer Dress',
            price: 1799,
            originalPrice: 2999,
            image: dressImage,
            rating: 4.6,
            reviewCount: 94,
            description: 'Beautiful floral summer dress perfect for warm weather occasions. Made from lightweight, breathable fabric with a flattering A-line silhouette and vibrant floral print.',
            sizes: [
                'XS',
                'S',
                'M',
                'L',
                'XL'
            ],
            colors: [
                'Pink',
                'Blue',
                'Yellow',
                'White'
            ],
            gallery: [
                dressImage,
                sneakersImage,
                hoodieImage
            ],
            discount: 40
        },
        {
            id: '6',
            title: 'Basic Cotton T-Shirt',
            price: 799,
            image: tshirtImage,
            rating: 4.4,
            reviewCount: 312,
            description: 'Essential wardrobe staple made from 100% premium cotton. Features a classic crew neck, comfortable regular fit, and soft hand feel that gets better with every wash.',
            sizes: [
                'XS',
                'S',
                'M',
                'L',
                'XL',
                'XXL'
            ],
            colors: [
                'Red',
                'White',
                'Black',
                'Navy',
                'Grey'
            ],
            gallery: [
                tshirtImage,
                jacketImage,
                dressImage
            ],
            isNew: true
        }
    ];
    const product = products.find((p)=>p.id === id);
    const relatedProducts = products.filter((p)=>p.id !== id).slice(0, 4);
    if (!product) {
        return /*#__PURE__*/ _jsxs("div", {
            className: "min-h-screen bg-background",
            children: [
                /*#__PURE__*/ _jsx(Header, {}),
                /*#__PURE__*/ _jsxs("div", {
                    className: "max-w-7xl mx-auto px-6 py-12 text-center",
                    children: [
                        /*#__PURE__*/ _jsx("h1", {
                            className: "text-2xl font-bold text-foreground mb-4",
                            children: "Product Not Found"
                        }),
                        /*#__PURE__*/ _jsx(Link, {
                            to: "/",
                            className: "text-fashion-primary hover:underline",
                            children: "Return to Products"
                        })
                    ]
                })
            ]
        });
    }
    const handleLikeClick = ()=>{
        setIsLiked(!isLiked);
        if (!isLiked) {
            setIsAnimating(true);
            createSparkleAnimation();
            setTimeout(()=>setIsAnimating(false), 1200);
        }
    };
    const createSparkleAnimation = ()=>{
        const button = document.getElementById('product-heart-btn');
        if (!button) return;
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        for(let i = 0; i < 8; i++){
            const particle = document.createElement('div');
            particle.className = 'sparkle-particle';
            const angle = i / 8 * 2 * Math.PI;
            const distance = 30 + Math.random() * 20;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            particle.style.cssText = `
        position: fixed;
        left: ${centerX}px;
        top: ${centerY}px;
        --particle-x: ${x}px;
        --particle-y: ${y}px;
        pointer-events: none;
        z-index: 1000;
      `;
            document.body.appendChild(particle);
            setTimeout(()=>{
                if (document.body.contains(particle)) {
                    document.body.removeChild(particle);
                }
            }, 1200);
        }
    };
    const handleAddToCart = ()=>{
        console.log(`Added ${product.title} to cart`, {
            size: selectedSize,
            color: selectedColor
        });
    };
    const renderStars = (rating)=>{
        return Array.from({
            length: 5
        }, (_, i)=>/*#__PURE__*/ _jsx(Star, {
                size: 16,
                className: i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }, i));
    };
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen bg-background",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsxs("div", {
                className: "max-w-7xl mx-auto px-6 py-8",
                children: [
                    /*#__PURE__*/ _jsxs(Link, {
                        to: "/",
                        className: "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors",
                        children: [
                            /*#__PURE__*/ _jsx(ArrowLeft, {
                                size: 20
                            }),
                            "Back to Products"
                        ]
                    }),
                    /*#__PURE__*/ _jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "aspect-square bg-muted rounded-lg overflow-hidden",
                                        children: /*#__PURE__*/ _jsx("img", {
                                            src: product.gallery[selectedImage],
                                            alt: product.title,
                                            className: "w-full h-full object-cover"
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "grid grid-cols-3 gap-3",
                                        children: product.gallery.map((img, index)=>/*#__PURE__*/ _jsx("button", {
                                                onClick: ()=>setSelectedImage(index),
                                                className: `aspect-square rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === index ? 'border-fashion-primary' : 'border-transparent'}`,
                                                children: /*#__PURE__*/ _jsx("img", {
                                                    src: img,
                                                    alt: `${product.title} ${index + 1}`,
                                                    className: "w-full h-full object-cover"
                                                })
                                            }, index))
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h1", {
                                                className: "text-3xl font-bold text-foreground mb-2",
                                                children: product.title
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center gap-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "flex items-center gap-1",
                                                        children: renderStars(product.rating)
                                                    }),
                                                    /*#__PURE__*/ _jsxs("span", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: [
                                                            product.rating,
                                                            " (",
                                                            product.reviewCount,
                                                            " reviews)"
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("span", {
                                                        className: "text-3xl font-bold text-foreground",
                                                        children: [
                                                            "₹",
                                                            product.price.toLocaleString()
                                                        ]
                                                    }),
                                                    product.originalPrice && /*#__PURE__*/ _jsxs("span", {
                                                        className: "text-xl text-muted-foreground line-through",
                                                        children: [
                                                            "₹",
                                                            product.originalPrice.toLocaleString()
                                                        ]
                                                    }),
                                                    product.discount && /*#__PURE__*/ _jsxs("span", {
                                                        className: "bg-fashion-danger text-white text-sm font-bold px-2 py-1 rounded-full",
                                                        children: [
                                                            product.discount,
                                                            "% OFF"
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-foreground mb-2",
                                                children: "Description"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-muted-foreground leading-relaxed",
                                                children: product.description
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-foreground mb-3",
                                                children: "Size"
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "flex flex-wrap gap-2",
                                                children: product.sizes.map((size)=>/*#__PURE__*/ _jsx("button", {
                                                        onClick: ()=>setSelectedSize(size),
                                                        className: `px-4 py-2 border rounded-lg transition-colors ${selectedSize === size ? 'border-fashion-primary bg-fashion-primary text-white' : 'border-border hover:border-fashion-primary'}`,
                                                        children: size
                                                    }, size))
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-foreground mb-3",
                                                children: "Color"
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "flex flex-wrap gap-2",
                                                children: product.colors.map((color)=>/*#__PURE__*/ _jsx("button", {
                                                        onClick: ()=>setSelectedColor(color),
                                                        className: `px-4 py-2 border rounded-lg transition-colors ${selectedColor === color ? 'border-fashion-primary bg-fashion-primary text-white' : 'border-border hover:border-fashion-primary'}`,
                                                        children: color
                                                    }, color))
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsx("button", {
                                                onClick: handleAddToCart,
                                                className: "btn-fashion-gradient flex-1",
                                                children: "Add to Cart"
                                            }),
                                            /*#__PURE__*/ _jsx("button", {
                                                id: "product-heart-btn",
                                                onClick: handleLikeClick,
                                                className: `p-3 rounded-full backdrop-blur-sm transition-all duration-300 ${isLiked ? 'bg-red-500 text-white scale-110' : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white/90 hover:scale-105'} ${isAnimating ? 'heart-sparkle' : ''}`,
                                                children: /*#__PURE__*/ _jsx(Heart, {
                                                    size: 24,
                                                    fill: isLiked ? 'currentColor' : 'none',
                                                    className: "transition-all duration-200"
                                                })
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "border-t pt-6 space-y-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Truck, {
                                                        className: "text-fashion-primary",
                                                        size: 20
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "font-medium text-foreground",
                                                                children: "Free Delivery"
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: "On orders above ₹999"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ _jsx(RotateCcw, {
                                                        className: "text-fashion-primary",
                                                        size: 20
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "font-medium text-foreground",
                                                                children: "Easy Returns"
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: "30-day return policy"
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs("div", {
                        children: [
                            /*#__PURE__*/ _jsx("h2", {
                                className: "text-2xl font-bold text-foreground mb-8",
                                children: "Related Products"
                            }),
                            /*#__PURE__*/ _jsxs(Carousel, {
                                className: "w-full",
                                children: [
                                    /*#__PURE__*/ _jsx(CarouselContent, {
                                        className: "-ml-4",
                                        children: relatedProducts.map((relatedProduct)=>/*#__PURE__*/ _jsx(CarouselItem, {
                                                className: "pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4",
                                                children: /*#__PURE__*/ _jsx(Link, {
                                                    to: `/product/${relatedProduct.id}`,
                                                    children: /*#__PURE__*/ _jsxs("div", {
                                                        className: "product-card group cursor-pointer",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "product-image-container relative aspect-[4/5] mb-4",
                                                                children: /*#__PURE__*/ _jsx("img", {
                                                                    src: relatedProduct.image,
                                                                    alt: relatedProduct.title,
                                                                    className: "product-image"
                                                                })
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "px-4 pb-4",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("h3", {
                                                                        className: "font-bold text-card-foreground text-lg mb-2 line-clamp-2 group-hover:text-fashion-primary transition-colors duration-200",
                                                                        children: relatedProduct.title
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsxs("span", {
                                                                                className: "text-xl font-bold text-card-foreground",
                                                                                children: [
                                                                                    "₹",
                                                                                    relatedProduct.price.toLocaleString()
                                                                                ]
                                                                            }),
                                                                            relatedProduct.originalPrice && /*#__PURE__*/ _jsxs("span", {
                                                                                className: "text-sm text-muted-foreground line-through",
                                                                                children: [
                                                                                    "₹",
                                                                                    relatedProduct.originalPrice.toLocaleString()
                                                                                ]
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    })
                                                })
                                            }, relatedProduct.id))
                                    }),
                                    /*#__PURE__*/ _jsx(CarouselPrevious, {}),
                                    /*#__PURE__*/ _jsx(CarouselNext, {})
                                ]
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
export default ProductDetail;
