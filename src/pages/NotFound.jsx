import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
const NotFound = ()=>{
    const location = useLocation();
    useEffect(()=>{
        console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    }, [
        location.pathname
    ]);
    return /*#__PURE__*/ _jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-100",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "text-center",
            children: [
                /*#__PURE__*/ _jsx("h1", {
                    className: "text-4xl font-bold mb-4",
                    children: "404"
                }),
                /*#__PURE__*/ _jsx("p", {
                    className: "text-xl text-gray-600 mb-4",
                    children: "Oops! Page not found"
                }),
                /*#__PURE__*/ _jsx("a", {
                    href: "/",
                    className: "text-blue-500 hover:text-blue-700 underline",
                    children: "Return to Home"
                })
            ]
        })
    });
};
export default NotFound;
