"use client";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./page.css";

const siteMapLinks = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Investors", href: "/investors" },
    { label: "Services", href: "/services" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
];

export default function SitemapPage() {
    return (
        <>
            {/* Header Adding */}
            <Header />

            <div className="sitemap-page-wrap">
                <h1 className="sitemap-page-title">Sitemap</h1>
                <p className="sitemap-page-sub">Explore all pages of Naxent</p>
                <div className="sitemap-page-box">
                    <ul className="sitemap-list">
                        {siteMapLinks.map((item) => (
                            <li key={item.href} className="sitemap-li">
                                <Link href={item.href} className="sitemap-link">
                                    <svg width="10" height="10" viewBox="0 0 10 10" className="sitemap-dot">
                                        <circle cx="5" cy="5" r="5" fill="#1A73E8" />
                                    </svg>
                                    <span className="sitemap-label">{item.label}</span>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A73E8" strokeWidth="2" className="sitemap-arrow">
                                        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Footer Adding */}
            <Footer />
        </>
    );
}