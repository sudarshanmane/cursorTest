import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
const HeroBanner = ()=>{
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        {
            id: '1',
            title: 'Summer Fashion Trends',
            subtitle: 'Discover the hottest styles for the season',
            cta: 'Shop Now',
            image: '/placeholder.svg',
            bgGradient: 'from-fashion-secondary/20 to-fashion-accent/20'
        },
        {
            id: '2',
            title: 'New Arrivals',
            subtitle: 'Fresh looks, just dropped',
            cta: 'Explore',
            image: '/placeholder.svg',
            bgGradient: 'from-fashion-primary/20 to-fashion-danger/20'
        },
        {
            id: '3',
            title: 'Sale Up to 50% Off',
            subtitle: 'Limited time offer on selected items',
            cta: 'Shop Sale',
            image: '/placeholder.svg',
            bgGradient: 'from-fashion-accent/20 to-fashion-success/20'
        }
    ];
    useEffect(()=>{
        const interval = setInterval(()=>{
            setCurrentSlide((prev)=>(prev + 1) % slides.length);
        }, 5000);
        return ()=>clearInterval(interval);
    }, [
        slides.length
    ]);
    const nextSlide = ()=>{
        setCurrentSlide((prev)=>(prev + 1) % slides.length);
    };
    const prevSlide = ()=>{
        setCurrentSlide((prev)=>(prev - 1 + slides.length) % slides.length);
    };
    return /*#__PURE__*/ _jsxs("div", {
        className: "relative w-full h-[60vh] min-h-[400px] overflow-hidden rounded-2xl mx-6 mt-6",
        children: [
            /*#__PURE__*/ _jsx("div", {
                className: "relative w-full h-full",
                children: slides.map((slide, index)=>/*#__PURE__*/ _jsx("div", {
                        className: `absolute inset-0 transition-all duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 translate-x-0' : index < currentSlide ? 'opacity-0 -translate-x-full' : 'opacity-0 translate-x-full'}`,
                        children: /*#__PURE__*/ _jsxs("div", {
                            className: `w-full h-full bg-gradient-to-br ${slide.bgGradient} flex items-center justify-center relative backdrop-blur-sm`,
                            children: [
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "text-center z-10 px-6",
                                    children: [
                                        /*#__PURE__*/ _jsx("h1", {
                                            className: "text-4xl md:text-6xl font-bold text-foreground mb-4 animate-fade-in",
                                            children: slide.title
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-lg md:text-xl text-muted-foreground mb-8 animate-fade-in",
                                            children: slide.subtitle
                                        }),
                                        /*#__PURE__*/ _jsx("button", {
                                            className: "btn-fashion-gradient text-lg px-8 py-3 animate-fade-in hover:scale-105",
                                            children: slide.cta
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "absolute inset-0 opacity-10",
                                    children: /*#__PURE__*/ _jsx("div", {
                                        className: "w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform rotate-12 scale-150"
                                    })
                                })
                            ]
                        })
                    }, slide.id))
            }),
            /*#__PURE__*/ _jsx("button", {
                onClick: prevSlide,
                className: "absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-foreground p-2 rounded-full hover:bg-white/30 transition-all duration-200 z-20",
                "aria-label": "Previous slide",
                children: /*#__PURE__*/ _jsx(ChevronLeft, {
                    size: 24
                })
            }),
            /*#__PURE__*/ _jsx("button", {
                onClick: nextSlide,
                className: "absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm text-foreground p-2 rounded-full hover:bg-white/30 transition-all duration-200 z-20",
                "aria-label": "Next slide",
                children: /*#__PURE__*/ _jsx(ChevronRight, {
                    size: 24
                })
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20",
                children: slides.map((_, index)=>/*#__PURE__*/ _jsx("button", {
                        onClick: ()=>setCurrentSlide(index),
                        className: `w-3 h-3 rounded-full transition-all duration-200 ${index === currentSlide ? 'bg-fashion-primary scale-125' : 'bg-white/50 hover:bg-white/70'}`,
                        "aria-label": `Go to slide ${index + 1}`
                    }, index))
            })
        ]
    });
};
export default HeroBanner;
