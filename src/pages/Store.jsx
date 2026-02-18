import React, { useState, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

const Store = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [fetchedProducts, setFetchedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStoreProducts = async () => {
            try {
                const data = await getProducts();
                setFetchedProducts(data);
                setLoading(false);
            } catch (err) {
                setError('Failed to load products. Please try again later.');
                setLoading(false);
            }
        };

        fetchStoreProducts();
    }, []);

    const categories = ['All', ...new Set(fetchedProducts.map(p => p.category))];

    const filteredProducts = activeCategory === 'All'
        ? fetchedProducts
        : fetchedProducts.filter(p => p.category === activeCategory);

    const exclusiveBottles = filteredProducts.filter(p => p.isPremium);
    const generalSelection = filteredProducts.filter(p => !p.isPremium);

    return (
        <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
            {/* Header */}
            <div className="section-header fade-in">
                <h2>The Royal Cellar</h2>
                <div className="divider"></div>
                <p style={{ marginTop: '2rem', color: 'var(--text-muted)', fontSize: '1.1rem', letterSpacing: '1px' }}>
                    EXCLUSIVELY CURATED SPIRITS FOR THE CONNOISSEUR
                </p>
            </div>

            {/* Category Filters */}
            {!loading && !error && (
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '1rem',
                    marginBottom: '4rem',
                    marginTop: '2rem'
                }}>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            style={{
                                padding: '0.8rem 1.5rem',
                                background: activeCategory === category
                                    ? 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-dark))'
                                    : 'transparent',
                                color: activeCategory === category ? 'var(--primary-bg)' : 'var(--text-muted)',
                                border: activeCategory === category ? 'none' : '1px solid var(--glass-border)',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                fontWeight: '600',
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                if (activeCategory !== category) {
                                    e.target.style.borderColor = 'var(--accent-gold)';
                                    e.target.style.color = 'var(--accent-gold)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeCategory !== category) {
                                    e.target.style.borderColor = 'var(--glass-border)';
                                    e.target.style.color = 'var(--text-muted)';
                                }
                            }}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            )}

            {loading ? (
                <div style={{ textAlign: 'center', padding: '10rem', color: 'var(--accent-gold)' }}>
                    <p style={{ fontSize: '1.5rem', letterSpacing: '4px' }}>EVALUATING PREMIUM SELECTION...</p>
                </div>
            ) : error ? (
                <div style={{ textAlign: 'center', padding: '6rem', color: '#ff4d4d' }}>
                    <p style={{ fontSize: '1.2rem' }}>{error}</p>
                </div>
            ) : (
                <>
                    {/* Exclusive Section */}
                    {exclusiveBottles.length > 0 && (
                        <div style={{ marginBottom: '8rem' }}>
                            <div style={{ marginBottom: '3rem', borderLeft: '4px solid var(--accent-gold)', paddingLeft: '1.5rem' }}>
                                <h3 style={{ fontSize: '2rem', textTransform: 'uppercase' }}>Signature Bottles</h3>
                                <p style={{ color: 'var(--text-muted)' }}>Rare finds and limited editions</p>
                            </div>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                                gap: '3rem'
                            }}>
                                {exclusiveBottles.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* General Section */}
                    {generalSelection.length > 0 && (
                        <div>
                            <div style={{ marginBottom: '3rem', borderLeft: '4px solid var(--text-muted)', paddingLeft: '1.5rem' }}>
                                <h3 style={{ fontSize: '2rem', textTransform: 'uppercase', color: 'var(--text-main)' }}>Global Selection</h3>
                                <p style={{ color: 'var(--text-muted)' }}>Fine spirits from around the world</p>
                            </div>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                                gap: '2.5rem'
                            }}>
                                {generalSelection.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Store;
