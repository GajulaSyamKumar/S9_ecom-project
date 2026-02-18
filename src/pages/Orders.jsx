import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle, ChevronDown, ChevronUp, ShoppingBag, LogIn } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
    const { orders, getActiveOrders, getOrderHistory } = useOrders();
    const { isAuthenticated } = useAuth();
    const [expandedOrder, setExpandedOrder] = useState(null);

    // Check if user is logged in
    if (!isAuthenticated) {
        return (
            <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem', textAlign: 'center' }}>
                <div className="section-header fade-in">
                    <h2>My Orders</h2>
                    <div className="divider"></div>
                </div>
                <div className="glass-morphism fade-in" style={{
                    padding: '4rem',
                    borderRadius: '4px',
                    maxWidth: '600px',
                    margin: '0 auto',
                    border: '1px solid var(--accent-gold-dark)'
                }}>
                    <LogIn size={64} color="var(--accent-gold)" style={{ marginBottom: '2rem', opacity: 0.7 }} />
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>Login Required</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Please login to view your orders and order history.
                    </p>
                    <Link to="/login" className="premium-button" style={{ display: 'inline-block', textDecoration: 'none' }}>
                        Login to Continue
                    </Link>
                    <p style={{ color: 'var(--text-muted)', marginTop: '1.5rem', fontSize: '0.9rem' }}>
                        Don't have an account?{' '}
                        <Link to="/register" style={{ color: 'var(--accent-gold)' }}>Register here</Link>
                    </p>
                </div>
            </div>
        );
    }

    const activeOrders = getActiveOrders();
    const orderHistory = getOrderHistory();

    const getStatusColor = (status) => {
        switch (status) {
            case 'Processing': return '#f0ad4e';
            case 'Shipped': return '#5bc0de';
            case 'Delivered': return '#5cb85c';
            case 'Cancelled': return '#d9534f';
            default: return 'var(--text-muted)';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Processing': return <Clock size={16} />;
            case 'Shipped': return <Package size={16} />;
            case 'Delivered': return <CheckCircle size={16} />;
            default: return <Package size={16} />;
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const OrderCard = ({ order }) => {
        const isExpanded = expandedOrder === order.id;

        return (
            <div
                className="glass-morphism"
                style={{
                    marginBottom: '1.5rem',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    border: order.status === 'Processing' || order.status === 'Shipped'
                        ? '1px solid var(--accent-gold-dark)'
                        : '1px solid var(--glass-border)'
                }}
            >
                {/* Order Header */}
                <div
                    onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                    style={{
                        padding: '1.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: isExpanded ? 'rgba(197, 160, 89, 0.05)' : 'transparent',
                        transition: 'background 0.3s ease'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <div>
                            <p style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                marginBottom: '0.3rem'
                            }}>
                                Order ID
                            </p>
                            <p style={{ color: 'var(--accent-gold)', fontWeight: '600' }}>{order.id}</p>
                        </div>
                        <div>
                            <p style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                marginBottom: '0.3rem'
                            }}>
                                Date
                            </p>
                            <p style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>
                                {formatDate(order.date)}
                            </p>
                        </div>
                        <div>
                            <p style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                marginBottom: '0.3rem'
                            }}>
                                Items
                            </p>
                            <p style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>
                                {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                            </p>
                        </div>
                        <div>
                            <p style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                marginBottom: '0.3rem'
                            }}>
                                Total
                            </p>
                            <p style={{
                                color: 'var(--accent-gold)',
                                fontSize: '1.1rem',
                                fontFamily: 'Playfair Display, serif'
                            }}>
                                ₹{order.total.toLocaleString('en-IN')}
                            </p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            borderRadius: '4px',
                            background: `${getStatusColor(order.status)}20`,
                            color: getStatusColor(order.status),
                            fontSize: '0.8rem',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '1px'
                        }}>
                            {getStatusIcon(order.status)}
                            {order.status}
                        </div>
                        {isExpanded ? <ChevronUp size={20} color="var(--text-muted)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
                    </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                    <div style={{
                        padding: '1.5rem',
                        borderTop: '1px solid var(--glass-border)',
                        background: 'var(--glass-bg)'
                    }}>
                        {/* Items */}
                        <div style={{ marginBottom: '2rem' }}>
                            <h4 style={{
                                color: 'var(--text-main)',
                                marginBottom: '1rem',
                                fontSize: '1rem'
                            }}>
                                Items Ordered
                            </h4>
                            {order.items.map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem',
                                        padding: '1rem',
                                        background: 'rgba(0,0,0,0.2)',
                                        borderRadius: '4px',
                                        marginBottom: '0.5rem'
                                    }}
                                >
                                    <img
                                        src={item.image || item.thumbnail}
                                        alt={item.name || item.title}
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            objectFit: 'cover',
                                            borderRadius: '4px'
                                        }}
                                        onError={(e) => {
                                            const fallbackImages = ['/blackdog.webp', '/mansionhouse.jpg', '/signature1.webp', '/siganture2.jpg', '/Whiskey.jpg', '/premium-1.webp'];
                                            const randomFallback = fallbackImages[Math.floor(Math.random() * fallbackImages.length)];
                                            e.target.src = randomFallback;
                                        }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <p style={{ color: 'var(--text-main)', marginBottom: '0.3rem' }}>
                                            {item.name || item.title}
                                        </p>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                            {item.category} • Qty: {item.quantity}
                                        </p>
                                    </div>
                                    <p style={{ color: 'var(--accent-gold)', fontFamily: 'Playfair Display, serif' }}>
                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Shipping & Payment Info */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontSize: '1rem' }}>
                                    Shipping Address
                                </h4>
                                <div style={{
                                    padding: '1rem',
                                    background: 'rgba(0,0,0,0.2)',
                                    borderRadius: '4px'
                                }}>
                                    <p style={{ color: 'var(--text-main)' }}>{order.shippingAddress.fullName}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        {order.shippingAddress.address}<br />
                                        {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontSize: '1rem' }}>
                                    Order Details
                                </h4>
                                <div style={{
                                    padding: '1rem',
                                    background: 'rgba(0,0,0,0.2)',
                                    borderRadius: '4px'
                                }}>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                                        Payment: <span style={{ color: 'var(--text-main)' }}>
                                            {order.paymentMethod === 'card' ? 'Credit/Debit Card' :
                                                order.paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}
                                        </span>
                                    </p>
                                    {order.estimatedDelivery && (
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                            Est. Delivery: <span style={{ color: 'var(--accent-gold)' }}>
                                                {new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
                                                    month: 'long',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    if (orders.length === 0) {
        return (
            <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem', textAlign: 'center' }}>
                <div className="section-header fade-in">
                    <h2>My Orders</h2>
                    <div className="divider"></div>
                </div>
                <div className="glass-morphism fade-in" style={{
                    padding: '4rem',
                    borderRadius: '4px',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    <ShoppingBag size={64} color="var(--accent-gold)" style={{ marginBottom: '2rem', opacity: 0.5 }} />
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>No orders yet</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Explore our premium collection and place your first order.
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
                <h2>My Orders</h2>
                <div className="divider"></div>
            </div>

            {/* Active Orders */}
            {activeOrders.length > 0 && (
                <div className="fade-in" style={{ marginBottom: '4rem' }}>
                    <div style={{
                        marginBottom: '2rem',
                        borderLeft: '4px solid var(--accent-gold)',
                        paddingLeft: '1.5rem'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>Active Orders</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Orders currently being processed or shipped</p>
                    </div>
                    {activeOrders.map(order => (
                        <OrderCard key={order.id} order={order} />
                    ))}
                </div>
            )}

            {/* Order History */}
            {orderHistory.length > 0 && (
                <div className="fade-in">
                    <div style={{
                        marginBottom: '2rem',
                        borderLeft: '4px solid var(--text-muted)',
                        paddingLeft: '1.5rem'
                    }}>
                        <h3 style={{ fontSize: '1.5rem', textTransform: 'uppercase', color: 'var(--text-main)' }}>
                            Order History
                        </h3>
                        <p style={{ color: 'var(--text-muted)' }}>Your past orders</p>
                    </div>
                    {orderHistory.map(order => (
                        <OrderCard key={order.id} order={order} />
                    ))}
                </div>
            )}

            {/* Show all as active if none in history yet */}
            {activeOrders.length === 0 && orderHistory.length === 0 && orders.length > 0 && (
                <div className="fade-in">
                    {orders.map(order => (
                        <OrderCard key={order.id} order={order} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
