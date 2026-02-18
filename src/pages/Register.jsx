import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, Check, Crown } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
            newErrors.phone = 'Please enter a valid 10-digit phone number';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simulate registration
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Store user in localStorage
        localStorage.setItem('royalUser', JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone
        }));

        setIsSubmitting(false);
        navigate('/login');
    };

    const inputStyle = {
        width: '100%',
        padding: '1rem 1rem 1rem 3rem',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        color: 'var(--text-main)',
        borderRadius: '4px',
        fontSize: '0.95rem',
        outline: 'none',
        transition: 'all 0.3s ease'
    };

    const inputErrorStyle = {
        ...inputStyle,
        borderColor: '#ff6b6b'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        color: 'var(--text-muted)',
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '1px'
    };

    const iconStyle = {
        position: 'absolute',
        left: '1rem',
        top: '50%',
        transform: 'translateY(-50%)',
        color: 'var(--text-muted)'
    };

    const getPasswordStrength = () => {
        const password = formData.password;
        if (!password) return { strength: 0, label: '', color: '' };

        let strength = 0;
        if (password.length >= 6) strength++;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        const levels = [
            { label: 'Weak', color: '#ff6b6b' },
            { label: 'Fair', color: '#ffa502' },
            { label: 'Good', color: '#f0ad4e' },
            { label: 'Strong', color: '#5bc0de' },
            { label: 'Excellent', color: '#5cb85c' }
        ];

        return { strength, ...levels[Math.min(strength - 1, 4)] };
    };

    const passwordStrength = getPasswordStrength();

    return (
        <div className="container" style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '90vh',
            paddingTop: '8rem',
            paddingBottom: '4rem'
        }}>
            <div className="glass-morphism fade-in" style={{
                padding: '3rem',
                borderRadius: '4px',
                width: '100%',
                maxWidth: '500px',
                border: '1px solid var(--accent-gold-dark)'
            }}>
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--accent-gold-dark), var(--accent-gold))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem'
                    }}>
                        <Crown size={28} color="var(--primary-bg)" />
                    </div>
                    <h2 style={{ marginBottom: '0.5rem', letterSpacing: '3px' }}>JOIN THE CIRCLE</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Create your account for exclusive access
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Full Name */}
                    <div>
                        <label style={labelStyle}>Full Name</label>
                        <div style={{ position: 'relative' }}>
                            <User size={18} style={iconStyle} />
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                style={errors.name ? inputErrorStyle : inputStyle}
                            />
                        </div>
                        {errors.name && (
                            <p style={{ color: '#ff6b6b', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.name}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label style={labelStyle}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={iconStyle} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                style={errors.email ? inputErrorStyle : inputStyle}
                            />
                        </div>
                        {errors.email && (
                            <p style={{ color: '#ff6b6b', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.email}</p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <label style={labelStyle}>Phone Number</label>
                        <div style={{ position: 'relative' }}>
                            <span style={{ ...iconStyle, fontSize: '0.9rem' }}>📱</span>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 XXXXX XXXXX"
                                style={errors.phone ? inputErrorStyle : inputStyle}
                            />
                        </div>
                        {errors.phone && (
                            <p style={{ color: '#ff6b6b', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.phone}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label style={labelStyle}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={iconStyle} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a strong password"
                                style={errors.password ? inputErrorStyle : inputStyle}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '1rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-muted)',
                                    cursor: 'pointer'
                                }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {formData.password && (
                            <div style={{ marginTop: '0.5rem' }}>
                                <div style={{
                                    display: 'flex',
                                    gap: '4px',
                                    marginBottom: '0.3rem'
                                }}>
                                    {[1, 2, 3, 4, 5].map(level => (
                                        <div
                                            key={level}
                                            style={{
                                                flex: 1,
                                                height: '3px',
                                                borderRadius: '2px',
                                                background: level <= passwordStrength.strength
                                                    ? passwordStrength.color
                                                    : 'var(--glass-border)'
                                            }}
                                        />
                                    ))}
                                </div>
                                <p style={{
                                    fontSize: '0.7rem',
                                    color: passwordStrength.color,
                                    textAlign: 'right'
                                }}>
                                    {passwordStrength.label}
                                </p>
                            </div>
                        )}
                        {errors.password && (
                            <p style={{ color: '#ff6b6b', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.password}</p>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label style={labelStyle}>Confirm Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={iconStyle} />
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                style={errors.confirmPassword ? inputErrorStyle : inputStyle}
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '1rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--text-muted)',
                                    cursor: 'pointer'
                                }}
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                            {formData.confirmPassword && formData.password === formData.confirmPassword && (
                                <Check
                                    size={18}
                                    style={{
                                        position: 'absolute',
                                        right: '3rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: '#5cb85c'
                                    }}
                                />
                            )}
                        </div>
                        {errors.confirmPassword && (
                            <p style={{ color: '#ff6b6b', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.confirmPassword}</p>
                        )}
                    </div>

                    {/* Terms */}
                    <div style={{
                        padding: '1rem',
                        background: 'rgba(197, 160, 89, 0.1)',
                        borderRadius: '4px',
                        border: '1px solid var(--accent-gold-dark)'
                    }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: '1.5' }}>
                            By creating an account, you agree to our{' '}
                            <span style={{ color: 'var(--accent-gold)', cursor: 'pointer' }}>Terms of Service</span>{' '}
                            and{' '}
                            <span style={{ color: 'var(--accent-gold)', cursor: 'pointer' }}>Privacy Policy</span>.
                            You must be of legal drinking age in your jurisdiction.
                        </p>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="premium-button"
                        disabled={isSubmitting}
                        style={{
                            marginTop: '0.5rem',
                            opacity: isSubmitting ? 0.7 : 1,
                            cursor: isSubmitting ? 'not-allowed' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem'
                        }}
                    >
                        {isSubmitting ? (
                            <>
                                <div style={{
                                    width: '16px',
                                    height: '16px',
                                    border: '2px solid transparent',
                                    borderTop: '2px solid var(--primary-bg)',
                                    borderRadius: '50%',
                                    animation: 'spin 1s linear infinite'
                                }}></div>
                                CREATING ACCOUNT...
                            </>
                        ) : (
                            'CREATE ACCOUNT'
                        )}
                    </button>
                    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </form>

                {/* Footer */}
                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        Already a member?{' '}
                        <Link to="/login" style={{
                            color: 'var(--accent-gold)',
                            fontWeight: '600',
                            textDecoration: 'none'
                        }}>
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
