import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Heart, Instagram, Twitter, Facebook } from 'lucide-react';
const Footer = ()=>{
    const footerLinks = {
        company: [
            {
                name: 'About Us',
                href: '#'
            },
            {
                name: 'Careers',
                href: '#'
            },
            {
                name: 'Press',
                href: '#'
            },
            {
                name: 'Blog',
                href: '#'
            }
        ],
        support: [
            {
                name: 'Help Center',
                href: '#'
            },
            {
                name: 'Contact',
                href: '#'
            },
            {
                name: 'Size Guide',
                href: '#'
            },
            {
                name: 'Returns',
                href: '#'
            }
        ],
        legal: [
            {
                name: 'Privacy Policy',
                href: '#'
            },
            {
                name: 'Terms of Service',
                href: '#'
            },
            {
                name: 'Cookie Policy',
                href: '#'
            }
        ]
    };
    const socialLinks = [
        {
            icon: Instagram,
            href: '#',
            label: 'Instagram'
        },
        {
            icon: Twitter,
            href: '#',
            label: 'Twitter'
        },
        {
            icon: Facebook,
            href: '#',
            label: 'Facebook'
        }
    ];
    return /*#__PURE__*/ _jsx("footer", {
        className: "bg-secondary/30 mt-16",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "max-w-7xl mx-auto px-6 py-12",
            children: [
                /*#__PURE__*/ _jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-4 gap-8",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "col-span-1 md:col-span-1",
                            children: [
                                /*#__PURE__*/ _jsx("h3", {
                                    className: "text-2xl font-bold bg-gradient-to-r from-fashion-primary to-fashion-accent bg-clip-text text-transparent mb-4",
                                    children: "FashionTrends"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "text-muted-foreground text-sm mb-4",
                                    children: "Discover the latest fashion trends and express your unique style with our curated collection."
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "flex gap-3",
                                    children: socialLinks.map((social)=>/*#__PURE__*/ _jsx("a", {
                                            href: social.href,
                                            className: "w-10 h-10 bg-background rounded-full flex items-center justify-center hover:bg-fashion-primary hover:text-white transition-all duration-200 hover:scale-110",
                                            "aria-label": social.label,
                                            children: /*#__PURE__*/ _jsx(social.icon, {
                                                size: 18
                                            })
                                        }, social.label))
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-foreground mb-4",
                                    children: "Company"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.company.map((link)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx("a", {
                                                href: link.href,
                                                className: "text-muted-foreground hover:text-fashion-primary transition-colors duration-200 text-sm",
                                                children: link.name
                                            })
                                        }, link.name))
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-foreground mb-4",
                                    children: "Support"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.support.map((link)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx("a", {
                                                href: link.href,
                                                className: "text-muted-foreground hover:text-fashion-primary transition-colors duration-200 text-sm",
                                                children: link.name
                                            })
                                        }, link.name))
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            children: [
                                /*#__PURE__*/ _jsx("h4", {
                                    className: "font-semibold text-foreground mb-4",
                                    children: "Legal"
                                }),
                                /*#__PURE__*/ _jsx("ul", {
                                    className: "space-y-2",
                                    children: footerLinks.legal.map((link)=>/*#__PURE__*/ _jsx("li", {
                                            children: /*#__PURE__*/ _jsx("a", {
                                                href: link.href,
                                                className: "text-muted-foreground hover:text-fashion-primary transition-colors duration-200 text-sm",
                                                children: link.name
                                            })
                                        }, link.name))
                                })
                            ]
                        })
                    ]
                }),
                /*#__PURE__*/ _jsxs("div", {
                    className: "border-t border-border pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4",
                    children: [
                        /*#__PURE__*/ _jsx("p", {
                            className: "text-muted-foreground text-sm",
                            children: "© 2024 FashionTrends. All rights reserved."
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "flex items-center gap-2 text-sm text-muted-foreground",
                            children: [
                                /*#__PURE__*/ _jsx("span", {
                                    children: "Made with"
                                }),
                                /*#__PURE__*/ _jsx(Heart, {
                                    size: 16,
                                    className: "text-fashion-danger fill-current"
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    children: "for fashion lovers"
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
};
export default Footer;
