import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
const ProductCard = ({ id, title, price, originalPrice, image, tag, isNew, discount })=>{
    const [isLiked, setIsLiked] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const handleLikeClick = ()=>{
        setIsLiked(!isLiked);
        if (!isLiked) {
            setIsAnimating(true);
            createSparkleAnimation();
            setTimeout(()=>setIsAnimating(false), 1200);
        }
    };
    
    const createSparkleAnimation = ()=>{
        const button = document.getElementById(`heart-btn-${id}`);
        if (!button) return;
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Create multiple sparkle particles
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
        // Add to cart logic here
        console.log(`Added ${title} to cart`);
    };
    return /*#__PURE__*/ _jsxs("div", {
        className: "product-card group",
        children: [
            /*#__PURE__*/ _jsxs("div", {
                className: "product-image-container relative aspect-[4/5] mb-4",
                children: [
                    /*#__PURE__*/ _jsx(Link, {
                        to: `/product/${id}`,
                        children: /*#__PURE__*/ _jsx("img", {
                            src: image,
                            alt: title,
                            className: "product-image cursor-pointer"
                        })
                    }),
                    (tag || isNew || discount) && /*#__PURE__*/ _jsxs("div", {
                        className: "absolute top-3 left-3 z-10",
                        children: [
                            isNew && /*#__PURE__*/ _jsx("span", {
                                className: "bg-fashion-success text-white text-xs font-bold px-2 py-1 rounded-full",
                                children: "NEW"
                            }),
                            discount && /*#__PURE__*/ _jsxs("span", {
                                className: "bg-fashion-danger text-white text-xs font-bold px-2 py-1 rounded-full",
                                children: [
                                    discount,
                                    "% OFF"
                                ]
                            }),
                            tag && !isNew && !discount && /*#__PURE__*/ _jsx("span", {
                                className: "bg-fashion-primary text-white text-xs font-bold px-2 py-1 rounded-full",
                                children: tag
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("button", {
                        id: `heart-btn-${id}`,
                        onClick: handleLikeClick,
                        "aria-pressed": isLiked,
                        "aria-label": isLiked ? 'Remove from wishlist' : 'Add to wishlist',
                        className: `absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${isLiked ? 'bg-red-500/90 text-white scale-110' : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white/90 hover:scale-105'} ${isAnimating ? 'heart-sparkle' : ''}`,
                        children: /*#__PURE__*/ _jsx(Heart, {
                            size: 18,
                            fill: isLiked ? 'currentColor' : 'none',
                            className: "transition-all duration-200"
                        })
                    })
                ]
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: "px-4 pb-4",
                children: [
                    /*#__PURE__*/ _jsx("h3", {
                        className: "font-bold text-card-foreground text-lg mb-2 line-clamp-2 group-hover:text-fashion-primary transition-colors duration-200",
                        children: title
                    }),
                    /*#__PURE__*/ _jsxs("div", {
                        className: "flex items-center gap-2 mb-3",
                        children: [
                            /*#__PURE__*/ _jsxs("span", {
                                className: "text-2xl font-bold text-card-foreground",
                                children: [
                                    "₹",
                                    price.toLocaleString()
                                ]
                            }),
                            originalPrice && /*#__PURE__*/ _jsxs("span", {
                                className: "text-sm text-muted-foreground line-through",
                                children: [
                                    "₹",
                                    originalPrice.toLocaleString()
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("button", {
                        onClick: handleAddToCart,
                        className: "btn-fashion-gradient w-full",
                        children: "Add to Cart"
                    })
                ]
            })
        ]
    });
};
export default ProductCard;
