import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import '../assets/Footer.css';
 function Footer() {

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="footer">
            <div className="footer-container">
                <span className="footer-text">
                    © 2025 Mariam. All rights reserved.
                </span>
                <div className="footer-social">
                    <a href="https://www.linkedin.com/in/mariam-ashraf-40309b247/" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin />
                    </a>
                    <a href="https://github.com/mariammhassann" target="_blank" rel="noopener noreferrer">
                        <FaGithub />
                    </a>
                </div>
            </div>
            <button onClick={scrollToTop} className="back-to-top" title="Back to top">↑</button>
        </footer>
    );
} export default Footer;
