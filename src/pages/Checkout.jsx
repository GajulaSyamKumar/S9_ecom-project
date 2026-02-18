import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Wallet, Truck, Lock, Check, LogIn } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const { addOrder } = useOrders();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);
    const [completedOrder, setCompletedOrder] = useState(null);

    const [shippingInfo, setShippingInfo] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: ''
    });

    const [paymentInfo, setPaymentInfo] = useState({
        method: 'card',
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: '',
        upiId: ''
    });

    const paymentMethods = [
        { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
        { id: 'upi', label: 'UPI Payment', icon: Wallet },
        { id: 'cod', label: 'Cash on Delivery', icon: Truck }
    ];

    const handleShippingChange = (e) => {
        setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
    };

    const handlePaymentChange = (e) => {
        let value = e.target.value;

        // Format card number with spaces
        if (e.target.name === 'cardNumber') {
            value = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim().substring(0, 19);
        }
        // Format expiry as MM/YY
        if (e.target.name === 'expiry') {
            value = value.replace(/\D/g, '').substring(0, 4);
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2);
            }
        }
        // Limit CVV
        if (e.target.name === 'cvv') {
            value = value.replace(/\D/g, '').substring(0, 4);
        }

        setPaymentInfo({ ...paymentInfo, [e.target.name]: value });
    };

    const validateShipping = () => {
        return shippingInfo.fullName && shippingInfo.email && shippingInfo.phone &&
            shippingInfo.address && shippingInfo.city && shippingInfo.state && shippingInfo.zipCode;
    };

    const validatePayment = () => {
        if (paymentInfo.method === 'cod') return true;
        if (paymentInfo.method === 'upi') return paymentInfo.upiId.includes('@');
        return paymentInfo.cardNumber.replace(/\s/g, '').length === 16 &&
            paymentInfo.cardName && paymentInfo.expiry.length === 5 && paymentInfo.cvv.length >= 3;
    };

    const handlePlaceOrder = async () => {
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2500));

        const order = addOrder(cart, paymentInfo, shippingInfo);
        setCompletedOrder(order);
        clearCart();
        setIsProcessing(false);
        setOrderComplete(true);
    };

    // Check if user is logged in
    if (!isAuthenticated) {
        return (
            <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem', textAlign: 'center' }}>
                <div className="section-header fade-in">
                    <h2>Checkout</h2>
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
                        Please login to complete your order and checkout.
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

    if (cart.length === 0 && !orderComplete) {
        navigate('/cart');
        return null;
    }

    if (orderComplete && completedOrder) {
        return (
            <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem', textAlign: 'center' }}>
                <div className="glass-morphism fade-in" style={{
                    maxWidth: '600px',
                    margin: '0 auto',
                    padding: '4rem',
                    borderRadius: '4px',
                    border: '1px solid var(--accent-gold-dark)'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--accent-gold-dark), var(--accent-gold))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 2rem'
                    }}>
                        <Check size={40} color="var(--primary-bg)" />
                    </div>
                    <h2 style={{ marginBottom: '1rem' }}>Order Confirmed!</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        Thank you for your order. Your premium spirits are on their way.
                    </p>
                    <div style={{
                        background: 'var(--glass-bg)',
                        padding: '1.5rem',
                        borderRadius: '4px',
                        marginBottom: '2rem',
                        border: '1px solid var(--glass-border)'
                    }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Order ID</p>
                        <p style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', fontWeight: '600' }}>
                            {completedOrder.id}
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                        <button
                            onClick={() => navigate('/orders')}
                            className="premium-button"
                        >
                            View My Orders
                        </button>
                        <button
                            onClick={() => navigate('/store')}
                            style={{
                                background: 'transparent',
                                border: '1px solid var(--glass-border)',
                                color: 'var(--text-main)',
                                padding: '1rem 2rem',
                                borderRadius: '2px',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                letterSpacing: '2px',
                                textTransform: 'uppercase'
                            }}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (isProcessing) {
        return (
            <div className="container" style={{
                paddingTop: '10rem',
                paddingBottom: '6rem',
                textAlign: 'center',
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{
                    width: '60px',
                    height: '60px',
                    border: '3px solid var(--glass-border)',
                    borderTop: '3px solid var(--accent-gold)',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginBottom: '2rem'
                }}></div>
                <h3 style={{ color: 'var(--accent-gold)', letterSpacing: '4px' }}>PROCESSING PAYMENT</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Please wait while we secure your transaction...</p>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    const inputStyle = {
        width: '100%',
        padding: '1rem',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: '4px',
        color: 'var(--text-main)',
        fontSize: '0.95rem',
        outline: 'none',
        transition: 'border-color 0.3s ease'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        color: 'var(--text-muted)',
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '1px'
    };

    return (
        <div className="container" style={{ paddingTop: '10rem', paddingBottom: '6rem' }}>
            <div className="section-header fade-in">
                <h2>Checkout</h2>
                <div className="divider"></div>
            </div>

            {/* Progress Steps */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '2rem',
                marginBottom: '4rem'
            }}>
                {['Shipping', 'Payment', 'Review'].map((label, index) => (
                    <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            background: step > index + 1 ? 'var(--accent-gold)' :
                                step === index + 1 ? 'transparent' : 'transparent',
                            border: step >= index + 1 ? '2px solid var(--accent-gold)' : '2px solid var(--glass-border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: step > index + 1 ? 'var(--primary-bg)' :
                                step === index + 1 ? 'var(--accent-gold)' : 'var(--text-muted)',
                            fontSize: '0.85rem',
                            fontWeight: '600'
                        }}>
                            {step > index + 1 ? <Check size={16} /> : index + 1}
                        </div>
                        <span style={{
                            color: step >= index + 1 ? 'var(--accent-gold)' : 'var(--text-muted)',
                            fontSize: '0.9rem',
                            letterSpacing: '1px'
                        }}>{label}</span>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '3rem', alignItems: 'start' }}>
                {/* Form Section */}
                <div className="glass-morphism fade-in" style={{ padding: '2.5rem', borderRadius: '4px' }}>
                    {step === 1 && (
                        <>
                            <h3 style={{ marginBottom: '2rem', color: 'var(--accent-gold)' }}>Shipping Information</h3>
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div>
                                    <label style={labelStyle}>Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={shippingInfo.fullName}
                                        onChange={handleShippingChange}
                                        style={inputStyle}
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={labelStyle}>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={shippingInfo.email}
                                            onChange={handleShippingChange}
                                            style={inputStyle}
                                            placeholder="email@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>Phone</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={shippingInfo.phone}
                                            onChange={handleShippingChange}
                                            style={inputStyle}
                                            placeholder="+91 XXXXX XXXXX"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label style={labelStyle}>Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={shippingInfo.address}
                                        onChange={handleShippingChange}
                                        style={inputStyle}
                                        placeholder="Street address"
                                    />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={labelStyle}>City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={shippingInfo.city}
                                            onChange={handleShippingChange}
                                            style={inputStyle}
                                            placeholder="City"
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>State</label>
                                        <input
                                            type="text"
                                            name="state"
                                            value={shippingInfo.state}
                                            onChange={handleShippingChange}
                                            style={inputStyle}
                                            placeholder="State"
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>ZIP Code</label>
                                        <input
                                            type="text"
                                            name="zipCode"
                                            value={shippingInfo.zipCode}
                                            onChange={handleShippingChange}
                                            style={inputStyle}
                                            placeholder="XXXXXX"
                                        />
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => setStep(2)}
                                disabled={!validateShipping()}
                                className="premium-button"
                                style={{
                                    marginTop: '2rem',
                                    width: '100%',
                                    opacity: validateShipping() ? 1 : 0.5,
                                    cursor: validateShipping() ? 'pointer' : 'not-allowed'
                                }}
                            >
                                Continue to Payment
                            </button>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h3 style={{ marginBottom: '2rem', color: 'var(--accent-gold)' }}>Payment Method</h3>

                            {/* Payment Method Selection */}
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                                {paymentMethods.map(method => (
                                    <button
                                        key={method.id}
                                        onClick={() => setPaymentInfo({ ...paymentInfo, method: method.id })}
                                        style={{
                                            flex: 1,
                                            padding: '1.2rem',
                                            background: paymentInfo.method === method.id ?
                                                'linear-gradient(135deg, var(--accent-gold-dark), var(--accent-gold))' : 'var(--glass-bg)',
                                            border: paymentInfo.method === method.id ?
                                                'none' : '1px solid var(--glass-border)',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            color: paymentInfo.method === method.id ?
                                                'var(--primary-bg)' : 'var(--text-muted)',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <method.icon size={24} />
                                        <span style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>{method.label}</span>
                                    </button>
                                ))}
                            </div>

                            {/* Card Payment Form */}
                            {paymentInfo.method === 'card' && (
                                <div style={{ display: 'grid', gap: '1.5rem' }}>
                                    <div>
                                        <label style={labelStyle}>Card Number</label>
                                        <input
                                            type="text"
                                            name="cardNumber"
                                            value={paymentInfo.cardNumber}
                                            onChange={handlePaymentChange}
                                            style={inputStyle}
                                            placeholder="XXXX XXXX XXXX XXXX"
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>Cardholder Name</label>
                                        <input
                                            type="text"
                                            name="cardName"
                                            value={paymentInfo.cardName}
                                            onChange={handlePaymentChange}
                                            style={inputStyle}
                                            placeholder="Name on card"
                                        />
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div>
                                            <label style={labelStyle}>Expiry Date</label>
                                            <input
                                                type="text"
                                                name="expiry"
                                                value={paymentInfo.expiry}
                                                onChange={handlePaymentChange}
                                                style={inputStyle}
                                                placeholder="MM/YY"
                                            />
                                        </div>
                                        <div>
                                            <label style={labelStyle}>CVV</label>
                                            <input
                                                type="password"
                                                name="cvv"
                                                value={paymentInfo.cvv}
                                                onChange={handlePaymentChange}
                                                style={inputStyle}
                                                placeholder="***"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* UPI Payment */}
                            {paymentInfo.method === 'upi' && (
                                <div>
                                    <label style={labelStyle}>UPI ID</label>
                                    <input
                                        type="text"
                                        name="upiId"
                                        value={paymentInfo.upiId}
                                        onChange={handlePaymentChange}
                                        style={inputStyle}
                                        placeholder="username@upi"
                                    />
                                </div>
                            )}

                            {/* COD Message */}
                            {paymentInfo.method === 'cod' && (
                                <div style={{
                                    padding: '1.5rem',
                                    background: 'rgba(197, 160, 89, 0.1)',
                                    borderRadius: '4px',
                                    border: '1px solid var(--accent-gold-dark)'
                                }}>
                                    <p style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                                        <Truck size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                                        Cash on Delivery Selected
                                    </p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        Pay with cash when your order is delivered. Additional charges may apply.
                                    </p>
                                </div>
                            )}

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button
                                    onClick={() => setStep(1)}
                                    style={{
                                        flex: 1,
                                        padding: '1rem',
                                        background: 'transparent',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '2px',
                                        color: 'var(--text-main)',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        letterSpacing: '2px',
                                        textTransform: 'uppercase'
                                    }}
                                >
                                    Back
                                </button>
                                <button
                                    onClick={() => setStep(3)}
                                    disabled={!validatePayment()}
                                    className="premium-button"
                                    style={{
                                        flex: 2,
                                        opacity: validatePayment() ? 1 : 0.5,
                                        cursor: validatePayment() ? 'pointer' : 'not-allowed'
                                    }}
                                >
                                    Review Order
                                </button>
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h3 style={{ marginBottom: '2rem', color: 'var(--accent-gold)' }}>Review Your Order</h3>

                            {/* Shipping Summary */}
                            <div style={{ marginBottom: '2rem' }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: '1rem'
                                }}>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1rem' }}>Shipping Address</h4>
                                    <button
                                        onClick={() => setStep(1)}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--accent-gold)',
                                            cursor: 'pointer',
                                            fontSize: '0.8rem'
                                        }}
                                    >
                                        Edit
                                    </button>
                                </div>
                                <div style={{
                                    padding: '1rem',
                                    background: 'var(--glass-bg)',
                                    borderRadius: '4px',
                                    border: '1px solid var(--glass-border)'
                                }}>
                                    <p style={{ color: 'var(--text-main)' }}>{shippingInfo.fullName}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        {shippingInfo.address}<br />
                                        {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
                                    </p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                                        {shippingInfo.email} | {shippingInfo.phone}
                                    </p>
                                </div>
                            </div>

                            {/* Payment Summary */}
                            <div style={{ marginBottom: '2rem' }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: '1rem'
                                }}>
                                    <h4 style={{ color: 'var(--text-main)', fontSize: '1rem' }}>Payment Method</h4>
                                    <button
                                        onClick={() => setStep(2)}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--accent-gold)',
                                            cursor: 'pointer',
                                            fontSize: '0.8rem'
                                        }}
                                    >
                                        Edit
                                    </button>
                                </div>
                                <div style={{
                                    padding: '1rem',
                                    background: 'var(--glass-bg)',
                                    borderRadius: '4px',
                                    border: '1px solid var(--glass-border)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem'
                                }}>
                                    {paymentInfo.method === 'card' && <CreditCard size={24} color="var(--accent-gold)" />}
                                    {paymentInfo.method === 'upi' && <Wallet size={24} color="var(--accent-gold)" />}
                                    {paymentInfo.method === 'cod' && <Truck size={24} color="var(--accent-gold)" />}
                                    <div>
                                        <p style={{ color: 'var(--text-main)' }}>
                                            {paymentInfo.method === 'card' && `Card ending in ${paymentInfo.cardNumber.slice(-4)}`}
                                            {paymentInfo.method === 'upi' && paymentInfo.upiId}
                                            {paymentInfo.method === 'cod' && 'Cash on Delivery'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button
                                    onClick={() => setStep(2)}
                                    style={{
                                        flex: 1,
                                        padding: '1rem',
                                        background: 'transparent',
                                        border: '1px solid var(--glass-border)',
                                        borderRadius: '2px',
                                        color: 'var(--text-main)',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        letterSpacing: '2px',
                                        textTransform: 'uppercase'
                                    }}
                                >
                                    Back
                                </button>
                                <button
                                    onClick={handlePlaceOrder}
                                    className="premium-button"
                                    style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                                >
                                    <Lock size={16} /> Place Order
                                </button>
                            </div>
                        </>
                    )}
                </div>

                {/* Order Summary Sidebar */}
                <div className="glass-morphism fade-in" style={{
                    padding: '2rem',
                    borderRadius: '4px',
                    position: 'sticky',
                    top: '8rem',
                    border: '1px solid var(--accent-gold-dark)'
                }}>
                    <h3 style={{
                        marginBottom: '2rem',
                        fontSize: '1.3rem',
                        color: 'var(--accent-gold)',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>
                        Order Summary
                    </h3>
                    <div style={{ marginBottom: '2rem', maxHeight: '250px', overflowY: 'auto' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{
                                display: 'flex',
                                gap: '1rem',
                                marginBottom: '1rem',
                                paddingBottom: '1rem',
                                borderBottom: '1px solid var(--glass-border)'
                            }}>
                                <img
                                    src={item.image || item.thumbnail}
                                    alt={item.name || item.title}
                                    style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }}
                                />
                                <div style={{ flex: 1 }}>
                                    <p style={{ color: 'var(--text-main)', fontSize: '0.85rem' }}>
                                        {(item.name || item.title).substring(0, 20)}...
                                    </p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                                        Qty: {item.quantity} × ₹{item.price}
                                    </p>
                                </div>
                                <span style={{ color: 'var(--accent-gold)' }}>
                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div style={{
                        borderTop: '1px solid var(--glass-border)',
                        paddingTop: '1.5rem'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                            <span style={{ color: 'var(--text-main)' }}>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                            <span style={{ color: 'var(--accent-gold)' }}>FREE</span>
                        </div>
                        {paymentInfo.method === 'cod' && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>COD Fee</span>
                                <span style={{ color: 'var(--text-main)' }}>₹50</span>
                            </div>
                        )}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '1rem',
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--glass-border)'
                        }}>
                            <span style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: '600' }}>Total</span>
                            <span style={{
                                color: 'var(--accent-gold)',
                                fontSize: '1.4rem',
                                fontFamily: 'Playfair Display, serif'
                            }}>
                                ₹{(cartTotal + (paymentInfo.method === 'cod' ? 50 : 0)).toLocaleString('en-IN')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
