import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Shirt, Watch, Home, Smartphone, Palette, ShoppingBag } from 'lucide-react';
const CategoryTiles = ()=>{
    const categories = [
        {
            id: '1',
            name: 'Fashion',
            icon: /*#__PURE__*/ _jsx(Shirt, {
                size: 32
            }),
            gradient: 'from-fashion-primary to-fashion-accent',
            count: 124
        },
        {
            id: '2',
            name: 'Accessories',
            icon: /*#__PURE__*/ _jsx(Watch, {
                size: 32
            }),
            gradient: 'from-fashion-secondary to-fashion-warning',
            count: 67
        },
        {
            id: '3',
            name: 'Home Decor',
            icon: /*#__PURE__*/ _jsx(Home, {
                size: 32
            }),
            gradient: 'from-fashion-accent to-fashion-success',
            count: 89
        },
        {
            id: '4',
            name: 'Tech',
            icon: /*#__PURE__*/ _jsx(Smartphone, {
                size: 32
            }),
            gradient: 'from-fashion-success to-fashion-primary',
            count: 45
        },
        {
            id: '5',
            name: 'Beauty',
            icon: /*#__PURE__*/ _jsx(Palette, {
                size: 32
            }),
            gradient: 'from-fashion-danger to-fashion-secondary',
            count: 78
        },
        {
            id: '6',
            name: 'Trending',
            icon: /*#__PURE__*/ _jsx(ShoppingBag, {
                size: 32
            }),
            gradient: 'from-fashion-warning to-fashion-danger',
            count: 156
        }
    ];
    return /*#__PURE__*/ _jsxs("div", {
        className: "px-6 py-8",
        children: [
            /*#__PURE__*/ _jsx("h2", {
                className: "text-2xl font-bold text-foreground mb-6",
                children: "Shop by Category"
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4",
                children: categories.map((category, index)=>/*#__PURE__*/ _jsx("div", {
                        className: "group cursor-pointer animate-fade-in",
                        style: {
                            animationDelay: `${index * 100}ms`
                        },
                        children: /*#__PURE__*/ _jsxs("div", {
                            className: `relative p-6 rounded-2xl bg-gradient-to-br ${category.gradient} text-white transition-all duration-300 hover:scale-105 hover:shadow-lg`,
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: "flex justify-center mb-3 transform group-hover:scale-110 transition-transform duration-200",
                                    children: category.icon
                                }),
                                /*#__PURE__*/ _jsx("h3", {
                                    className: "text-sm font-semibold text-center mb-1",
                                    children: category.name
                                }),
                                /*#__PURE__*/ _jsxs("p", {
                                    className: "text-xs text-center opacity-90",
                                    children: [
                                        category.count,
                                        " items"
                                    ]
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                })
                            ]
                        })
                    }, category.id))
            })
        ]
    });
};
export default CategoryTiles;
