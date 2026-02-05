import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
    const { token } = useAuth();
    const [items, setItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return navigate('/auth');

        fetch("http://localhost:8000/cart", {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(setItems);
    }, [token]);

    const checkout = () => {
        fetch("http://localhost:8000/cart/checkout", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(() => {
                setItems([]);
                alert("Checked out!");
            });
    };

    return (
        <div>
            <h2>Your Cart</h2>
            {items.map((i) => (
                <div key={i.cart_id}>
                    <p><strong>{i.product_title}</strong></p>
                    <p>${i.product_price?.toFixed(2)}</p>
                    <hr />
                </div>
            ))}
            <button onClick={checkout}>Checkout</button>
        </div>
    );
}
