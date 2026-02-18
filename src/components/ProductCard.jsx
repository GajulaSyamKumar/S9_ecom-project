import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleBuyNow = (e) => {
        e.stopPropagation();
        addToCart(product);
        navigate('/checkout');
    };

    return (
        <div className="glass-morphism fade-in" style={{
            borderRadius: '4px',
            overflow: 'hidden',
            transition: 'var(--transition)',
            cursor: 'pointer',
            position: 'relative',
            border: product.isPremium ? '1px solid var(--accent-gold-dark)' : '1px solid var(--glass-border)'
        }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-12px)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.8)';
                if (product.isPremium) e.currentTarget.style.borderColor = 'var(--accent-gold)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--royal-shadow)';
                if (product.isPremium) e.currentTarget.style.borderColor = 'var(--accent-gold-dark)';
            }}
        >
            {product.isPremium && (
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'var(--accent-gold)',
                    color: 'var(--primary-bg)',
                    padding: '0.3rem 0.8rem',
                    fontSize: '0.65rem',
                    fontWeight: '800',
                    letterSpacing: '1px',
                    borderRadius: '2px',
                    zIndex: 1,
                    textTransform: 'uppercase'
                }}>
                    Signature
                </div>
            )}
            <div style={{ height: '350px', overflow: 'hidden', position: 'relative' }}>
                <img
                    src={product.image || product.thumbnail}
                    alt={product.name || product.title}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 1s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    onError={(e) => {
                        // Fallback to local images from public folder
                        const fallbackImages = ['/blackdog.webp', '/mansionhouse.jpg', '/signature1.webp', '/siganture2.jpg', '/Whiskey.jpg', '/premium-1.webp'];
                        const randomFallback = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
                        e.target.src = randomFallback;
                    }}
                />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '50%',
                    background: 'linear-gradient(to top, var(--primary-bg), transparent)',
                    opacity: 0.8
                }}></div>
            </div>
            <div style={{ padding: '2rem' }}>
                <p style={{
                    color: product.isPremium ? 'var(--accent-gold)' : 'var(--text-muted)',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    marginBottom: '0.7rem',
                    letterSpacing: '2px',
                    fontWeight: '600'
                }}>
                    {product.category}
                </p>
                <h3 style={{
                    marginBottom: '1rem',
                    fontSize: '1.4rem',
                    color: 'var(--text-main)',
                    lineHeight: '1.2'
                }}>{product.name || product.title}</h3>
                <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                    marginBottom: '2rem',
                    height: '3.5rem',
                    overflow: 'hidden',
                    fontStyle: 'italic'
                }}>
                    {product.description}
                </p>
                <div style={{ marginBottom: '1rem' }}>
                    <span style={{
                        color: 'var(--accent-gold)',
                        fontSize: '1.5rem',
                        fontWeight: '300',
                        fontFamily: 'Playfair Display, serif'
                    }}>
                        ₹{product.price ? product.price.toLocaleString('en-IN') : 'N/A'}
                    </span>
                </div>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                        }}
                        className="premium-button"
                        style={{
                            padding: '0.6rem 1rem',
                            fontSize: '0.65rem',
                            flex: 1,
                            background: 'transparent',
                            border: '1px solid var(--accent-gold)',
                            color: 'var(--accent-gold)'
                        }}
                    >
                        ADD TO CRAFT
                    </button>
                    <button
                        onClick={handleBuyNow}
                        className="premium-button"
                        style={{
                            padding: '0.6rem 1rem',
                            fontSize: '0.65rem',
                            flex: 1
                        }}
                    >
                        BUY NOW
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
