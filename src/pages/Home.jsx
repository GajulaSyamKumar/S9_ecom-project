import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="hero-section" style={{
            height: '90vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1569158062127-9b199d01c16a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            padding: '0 2rem'
        }}>
            <h1 style={{ fontSize: '4rem', marginBottom: '1rem', letterSpacing: '4px' }}>EXQUISITE SPIRITS</h1>
            <p style={{ fontSize: '1.2rem', color: '#f5f5f5', maxWidth: '600px', marginBottom: '2rem', fontStyle: 'italic' }}>
                Discover our curated collection of the world's finest and rarest alcoholic beverages.
                A journey of taste for the true connoisseur.
            </p>
            <Link to="/store" className="premium-button">
                Explore Collection
            </Link>
        </div>
    );
};

export default Home;
