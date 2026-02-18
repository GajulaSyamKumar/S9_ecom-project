import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    if (cart.length === 0) {
        return (
            <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem', textAlign: 'center' }}>
                <div className="section-header fade-in">
                    <h2>Your Selection</h2>
                    <div className="divider"></div>
                </div>
                <div className="glass-morphism fade-in" style={{
                    padding: '4rem',
                    borderRadius: '4px',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    <ShoppingBag size={64} color="var(--accent-gold)" style={{ marginBottom: '2rem', opacity: 0.5 }} />
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Your cart is empty</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Explore our exclusive collection and add some premium spirits to your selection.
                    </p>
                    <Link to="/store" className="premium-button" style={{ display: 'inline-block', textDecoration: 'none' }}>
                        Browse Collection
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
            <div className="section-header fade-in">
                <h2>Your Selection</h2>
                <div className="divider"></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem', alignItems: 'start' }}>
                {/* Cart Items */}
                <div className="fade-in">
                    {cart.map((item, index) => (
                        <div
                            key={item.id}
                            className="glass-morphism"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '120px 1fr auto',
                                gap: '2rem',
                                padding: '1.5rem',
                                marginBottom: '1.5rem',
                                borderRadius: '4px',
                                alignItems: 'center',
                                animation: `fadeIn 0.5s ease ${index * 0.1}s forwards`,
                                opacity: 0
                            }}
                        >
                            <img
                                src={item.image || item.thumbnail}
                                alt={item.name || item.title}
                                style={{
                                    width: '120px',
                                    height: '120px',
                                    objectFit: 'cover',
                                    borderRadius: '4px'
                                }}
                                onError={(e) => {
                                    const fallbackImages = ['/blackdog.webp', '/mansionhouse.jpg', '/signature1.webp', '/siganture2.jpg', '/Whiskey.jpg', '/premium-1.webp'];
                                    const randomFallback = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
                                    e.target.src = randomFallback;
                                }}
                            />
                            <div>
                                <p style={{
                                    color: 'var(--accent-gold)',
                                    fontSize: '0.7rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '2px',
                                    marginBottom: '0.5rem'
                                }}>
                                    {item.category}
                                </p>
                                <h3 style={{
                                    color: 'var(--text-main)',
                                    fontSize: '1.2rem',
                                    marginBottom: '0.5rem'
                                }}>
                                    {item.name || item.title}
                                </h3>
                                <p style={{
                                    color: 'var(--accent-gold)',
                                    fontSize: '1.1rem',
                                    fontFamily: 'Playfair Display, serif'
                                }}>
                                    ₹{item.price?.toLocaleString('en-IN')}
                                </p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    background: 'var(--glass-bg)',
                                    padding: '0.5rem',
                                    borderRadius: '4px',
                                    border: '1px solid var(--glass-border)'
                                }}>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--text-muted)',
                                            cursor: 'pointer',
                                            padding: '0.3rem',
                                            display: 'flex',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span style={{
                                        minWidth: '30px',
                                        textAlign: 'center',
                                        color: 'var(--text-main)',
                                        fontWeight: '600'
                                    }}>
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--text-muted)',
                                            cursor: 'pointer',
                                            padding: '0.3rem',
                                            display: 'flex',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    style={{
                                        background: 'transparent',
                                        border: 'none',
                                        color: '#ff6b6b',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.3rem',
                                        fontSize: '0.75rem'
                                    }}
                                >
                                    <Trash2 size={14} /> Remove
                                </button>
                            </div>
                        </div>
                    ))}
                    <Link
                        to="/store"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: 'var(--text-muted)',
                            marginTop: '1rem',
                            fontSize: '0.9rem'
                        }}
                    >
                        <ArrowLeft size={16} /> Continue Shopping
                    </Link>
                </div>

                {/* Order Summary */}
                <div className="glass-morphism fade-in" style={{
                    padding: '2rem',
                    borderRadius: '4px',
                    position: 'sticky',
                    top: '8rem',
                    border: '1px solid var(--accent-gold-dark)'
                }}>
                    <h3 style={{
                        marginBottom: '2rem',
                        fontSize: '1.5rem',
                        color: 'var(--accent-gold)',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>
                        Order Summary
                    </h3>
                    <div style={{ marginBottom: '2rem' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: '1rem',
                                color: 'var(--text-muted)',
                                fontSize: '0.9rem'
                            }}>
                                <span>{(item.name || item.title).substring(0, 25)}... × {item.quantity}</span>
                                <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{
                        borderTop: '1px solid var(--glass-border)',
                        paddingTop: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem'
                        }}>
                            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                            <span style={{ color: 'var(--text-main)' }}>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem'
                        }}>
                            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                            <span style={{ color: 'var(--accent-gold)' }}>FREE</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '1rem',
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--glass-border)'
                        }}>
                            <span style={{ color: 'var(--text-main)', fontSize: '1.2rem', fontWeight: '600' }}>Total</span>
                            <span style={{
                                color: 'var(--accent-gold)',
                                fontSize: '1.5rem',
                                fontFamily: 'Playfair Display, serif'
                            }}>
                                ₹{cartTotal.toLocaleString('en-IN')}
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/checkout')}
                        className="premium-button"
                        style={{
                            width: '100%',
                            padding: '1.2rem',
                            fontSize: '0.85rem'
                        }}
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
