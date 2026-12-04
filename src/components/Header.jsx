"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Header.css";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [show, setShow] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [homeHover, setHomeHover] = useState(false);
    const [aboutHover, setAboutHover] = useState(false);
    const [productsHover, setProductsHover] = useState(false);
    const [servicesHover, setServicesHover] = useState(false);
    const pathname = usePathname();

    const isActive = (path) => pathname === path;

    useEffect(() => {
        const controlNavbar = () => {
            if (window.scrollY > lastScrollY && window.scrollY > 80) {
                setShow(false);
                setOpen(false);
            } else {
                setShow(true);
            }
            setLastScrollY(window.scrollY);
        };

        window.addEventListener("scroll", controlNavbar);
        return () => window.removeEventListener("scroll", controlNavbar);
    }, [lastScrollY]);

    return (
        <>
            <div className={`header-wrapper ${show ? "header-show" : "header-hide"}`}>
                <header className="header">
                    <Link href="/" className="logo">
                        <img src="/nlogo.png" alt="Naxent" />
                        <span>NAXENT</span>
                    </Link>

                    <nav className={`nav ${open ? "nav-open" : ""}`}>
                        <div className="mobile-top-bar">
                            <span className="mobile-menu-text">Menu</span>
                            <button className="close-btn-mobile" onClick={() => setOpen(false)}>✕</button>
                        </div>

                        <div
                            className="home-hover-wrap"
                            onMouseEnter={() => setHomeHover(true)}
                            onMouseLeave={() => setHomeHover(false)}
                        >
                            <Link href="/" className={isActive("/") ? "active" : ""} onClick={() => setOpen(false)}>Home</Link>

                            {homeHover && (
                                <div className="home-mega-menu">
                                    <div className="mega-left">
                                        <h2>Explore NAXENT</h2>
                                        <p>Technology that helps businesses move forward.</p>
                                    </div>
                                    <div className="mega-col">
                                        <h4>Company</h4>
                                        <Link href="/about">About NAXENT</Link>
                                        <Link href="/about">Our approach</Link>
                                        <Link href="/about">Achievements & certifications</Link>
                                        <Link href="/investors">Investors</Link>
                                    </div>
                                    <div className="mega-col">
                                        <h4>Solutions</h4>
                                        <Link href="/products">GeoCheckIn</Link>
                                        <Link href="/products">Naxent Gold</Link>
                                        <Link href="/products">Secure Pickup</Link>
                                        <Link href="/services">Services</Link>
                                        <div className="mega-bottom-link">
                                            <Link href="/contact">Let's build something great together →</Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div
                            className="about-hover-wrap"
                            onMouseEnter={() => setAboutHover(true)}
                            onMouseLeave={() => setAboutHover(false)}
                        >
                            <Link href="/about" className={isActive("/about") ? "active" : ""} onClick={() => setOpen(false)}>About us</Link>

                            {aboutHover && (
                                <div className="about-mega-menu">
                                    <div className="about-left">
                                        <div className="about-label">ABOUT NAXENT</div>
                                        <h2>Building a smarter financial future through innovative technology.</h2>
                                        <p>Naxent is a forward-thinking fintech company focused on delivering secure, scalable and user-friendly financial solutions for businesses, merchants and individuals.</p>
                                        <Link href="/about" className="about-learn-btn">Learn more</Link>
                                    </div>
                                    <div className="about-col">
                                        <h4>Company</h4>
                                        <Link href="/company-overview">Company Overview</Link>
                                        <Link href="/leadership">Leadership</Link>
                                        <Link href="/mission">Our Mission</Link>
                                        <Link href="/achievements">Achievements</Link>
                                    </div>
                                    <div className="about-col">
                                        <h4>More</h4>
                                        <Link href="/products">Products</Link>
                                        <Link href="/services">Services</Link>
                                        <Link href="/industries">Industries</Link>
                                        <Link href="/partners">Partners</Link>
                                        <Link href="/contact">Contact Us</Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div
                            className="products-hover-wrap"
                            onMouseEnter={() => setProductsHover(true)}
                            onMouseLeave={() => setProductsHover(false)}
                        >
                            <Link href="/products" className={isActive("/products") ? "active" : ""} onClick={() => setOpen(false)}>Products</Link>

                            {productsHover && (
                                <div className="products-mega-menu">
                                    <div className="products-left">
                                        <div className="products-label">OUR PRODUCTS</div>
                                        <h2>Innovative solutions for a smarter financial tomorrow.</h2>
                                        <p>Our products are designed to simplify financial processes, enhance security and create value for businesses, individuals and communities.</p>
                                        <Link href="/products" className="products-explore-btn">Explore all products →</Link>
                                    </div>
                                    <div className="products-col">
                                        <div className="products-icon">⊞</div>
                                        <h4>Our Products</h4>
                                        <Link href="/geocheckin">GeoCheckIn <span>→</span></Link>
                                        <Link href="/naxent-gold">Naxent Gold <span>→</span></Link>
                                        <Link href="/secure-pickup">Secure Pickup <span>→</span></Link>
                                    </div>
                                    <div className="products-col">
                                        <div className="products-icon">◫</div>
                                        <h4>More</h4>
                                        <Link href="/product-updates">Product Updates <span>→</span></Link>
                                        <Link href="/integrations">Integrations <span>→</span></Link>
                                        <Link href="/documentation">Documentation <span>→</span></Link>
                                        <Link href="/support">Support <span>→</span></Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div
                            className="services-hover-wrap"
                            onMouseEnter={() => setServicesHover(true)}
                            onMouseLeave={() => setServicesHover(false)}
                        >
                            <Link href="/services" className={isActive("/services") ? "active" : ""} onClick={() => setOpen(false)}>Services</Link>

                            {servicesHover && (
                                <div className="services-mega-menu">
                                    <div className="services-left">
                                        <div className="services-label">OUR SERVICES</div>
                                        <h2>Smart financial solutions for a <span>brighter tomorrow.</span></h2>
                                        <p>We offer technology-driven financial services that help businesses and individuals grow, manage and achieve their goals with confidence.</p>
                                        <Link href="/services" className="services-explore-btn">Explore all services →</Link>
                                    </div>
                                    <div className="services-col">
                                        <div className="services-icon">🏛️</div>
                                        <h4>Financial Services</h4>
                                        <Link href="/digital-payments">Digital Payments <span>→</span></Link>
                                        <Link href="/merchant-solutions">Merchant Solutions <span>→</span></Link>
                                        <Link href="/payment-gateway">Payment Gateway <span>→</span></Link>
                                        <Link href="/corporate-banking">Corporate Banking <span>→</span></Link>
                                    </div>
                                    <div className="services-col">
                                        <div className="services-icon">🛡️</div>
                                        <h4>Technology Solutions</h4>
                                        <Link href="/geocheckin">GeoCheckin <span>→</span></Link>
                                        <Link href="/naxent-gold">Naxent Gold <span>→</span></Link>
                                        <Link href="/secure-pickup">Secure Pickup <span>→</span></Link>
                                        <Link href="/api-solutions">API Solutions <span>→</span></Link>
                                    </div>
                                    <div className="services-col">
                                        <div className="services-icon">👥</div>
                                        <h4>Consulting & Support</h4>
                                        <Link href="/implementation">Implementation <span>→</span></Link>
                                        <Link href="/advisory">Advisory Services <span>→</span></Link>
                                        <Link href="/customer-support">Customer Support <span>→</span></Link>
                                        <Link href="/training">Training & Enablement <span>→</span></Link>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link href="/investors" className={isActive("/investors") ? "active" : ""} onClick={() => setOpen(false)}>Investors</Link>
                        <Link href="/contact" className={isActive("/contact") ? "active" : ""} onClick={() => setOpen(false)}>Contact Us</Link>

                        <Link href="/talk" className="talk-btn-mobile">Let's talk →</Link>
                    </nav>

                    <Link href="/talk" className="talk-btn">Let's talk →</Link>
                    <button className="menu-btn" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
                </header>
            </div>
            {open && <div className="nav-overlay" onClick={() => setOpen(false)}></div>}
        </>
    );
}