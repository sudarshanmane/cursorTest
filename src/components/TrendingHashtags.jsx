import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Hash, TrendingUp } from 'lucide-react';
const TrendingHashtags = ()=>{
    const hashtags = [
        {
            id: '1',
            tag: 'SummerVibes',
            count: 1234,
            trending: true
        },
        {
            id: '2',
            tag: 'StreetStyle',
            count: 987,
            trending: true
        },
        {
            id: '3',
            tag: 'Minimalist',
            count: 756,
            trending: false
        },
        {
            id: '4',
            tag: 'Vintage',
            count: 654,
            trending: true
        },
        {
            id: '5',
            tag: 'Sustainable',
            count: 543,
            trending: false
        },
        {
            id: '6',
            tag: 'Boho',
            count: 432,
            trending: false
        },
        {
            id: '7',
            tag: 'Athleisure',
            count: 398,
            trending: true
        },
        {
            id: '8',
            tag: 'Formal',
            count: 321,
            trending: false
        }
    ];
    const handleHashtagClick = (tag)=>{
        // Handle hashtag click - filter products by hashtag
        console.log(`Filtering by hashtag: ${tag}`);
    };
    return /*#__PURE__*/ _jsxs("div", {
        className: "px-6 py-6 bg-secondary/30 rounded-2xl mx-6 mb-6",
        children: [
            /*#__PURE__*/ _jsxs("div", {
                className: "flex items-center gap-2 mb-4",
                children: [
                    /*#__PURE__*/ _jsx(Hash, {
                        className: "text-fashion-primary",
                        size: 20
                    }),
                    /*#__PURE__*/ _jsx("h3", {
                        className: "text-lg font-semibold text-foreground",
                        children: "Trending Tags"
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "flex flex-wrap gap-3",
                children: hashtags.map((hashtag)=>/*#__PURE__*/ _jsxs("button", {
                        onClick: ()=>handleHashtagClick(hashtag.tag),
                        className: `group flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${hashtag.trending ? 'bg-fashion-primary text-white shadow-md hover:shadow-lg' : 'bg-background text-foreground hover:bg-accent border border-border'}`,
                        children: [
                            /*#__PURE__*/ _jsxs("span", {
                                children: [
                                    "#",
                                    hashtag.tag
                                ]
                            }),
                            hashtag.trending && /*#__PURE__*/ _jsx(TrendingUp, {
                                size: 14,
                                className: "group-hover:animate-pulse"
                            }),
                            /*#__PURE__*/ _jsx("span", {
                                className: "text-xs opacity-75",
                                children: hashtag.count > 999 ? `${(hashtag.count / 1000).toFixed(1)}k` : hashtag.count
                            })
                        ]
                    }, hashtag.id))
            })
        ]
    });
};
export default TrendingHashtags;
