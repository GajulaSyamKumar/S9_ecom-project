import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Wine, Package, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
    const { cartCount } = useCart();
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="glass-morphism" style={{
            padding: '1rem 2rem',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Wine size={32} color="#d4af37" />
                <span className="royal-font" style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '2px' }}>
                    ROYAL SPIRITS
                </span>
            </Link>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <Link to="/" style={{ color: '#a0a0a0', fontWeight: '500' }}>Home</Link>
                <Link to="/store" style={{ color: '#a0a0a0', fontWeight: '500' }}>Store</Link>
                <Link to="/orders" style={{ color: '#a0a0a0', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Package size={18} />
                    My Orders
                </Link>
                {isAuthenticated ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ color: '#d4af37', fontSize: '0.9rem' }}>
                            Hi, {user?.name}
                        </span>
                        <button
                            onClick={handleLogout}
                            style={{
                                background: 'transparent',
                                border: '1px solid #d4af37',
                                color: '#d4af37',
                                padding: '0.4rem 0.8rem',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                fontSize: '0.85rem',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#d4af37';
                                e.target.style.color = '#0a0a0a';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'transparent';
                                e.target.style.color = '#d4af37';
                            }}
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/login" style={{ color: '#a0a0a0', fontWeight: '500' }}>
                        <User size={24} />
                    </Link>
                )}
                <Link to="/cart" style={{ color: '#a0a0a0', fontWeight: '500', position: 'relative' }}>
                    <ShoppingCart size={24} />
                    {cartCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: '#d4af37',
                            color: '#0a0a0a',
                            borderRadius: '50%',
                            width: '18px',
                            height: '18px',
                            fontSize: '12px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            fontWeight: 'bold'
                        }}>{cartCount}</span>
                    )}
                </Link>
            </div>
        </nav>
    );
};

export default Header;
