import React, { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem('royalSpiritsOrders');
        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    useEffect(() => {
        localStorage.setItem('royalSpiritsOrders', JSON.stringify(orders));
    }, [orders]);

    const addOrder = (cartItems, paymentDetails, shippingAddress) => {
        const newOrder = {
            id: `RS-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            items: cartItems,
            total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            status: 'Processing',
            paymentMethod: paymentDetails.method,
            shippingAddress: shippingAddress,
            date: new Date().toISOString(),
            estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        };
        setOrders(prevOrders => [newOrder, ...prevOrders]);
        return newOrder;
    };

    const getActiveOrders = () => {
        return orders.filter(order =>
            order.status === 'Processing' || order.status === 'Shipped'
        );
    };

    const getOrderHistory = () => {
        return orders.filter(order =>
            order.status === 'Delivered' || order.status === 'Cancelled'
        );
    };

    const updateOrderStatus = (orderId, newStatus) => {
        setOrders(prevOrders =>
            prevOrders.map(order =>
                order.id === orderId ? { ...order, status: newStatus } : order
            )
        );
    };

    return (
        <OrderContext.Provider value={{
            orders,
            addOrder,
            getActiveOrders,
            getOrderHistory,
            updateOrderStatus
        }}>
            {children}
        </OrderContext.Provider>
    );
};
