import React from 'react';
import './styles.css'; // Ensure to include a CSS file for styling

const PortfolioPage = () => {
    return (
        <div className="portfolio-container">
            <div className="profile-container">
                <img className="profile-image" src="/path/to/profile-image.jpg" alt="Profile" />  {/* Replace with actual path */}
                <a href="/path/to/CV.pdf" download className="cv-button">Download CV</a>  {/* Replace with actual CV path */}
            </div>
        </div>
    );
};

export default PortfolioPage;