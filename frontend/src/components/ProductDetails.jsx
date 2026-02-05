// import { useParams } from 'react-router-dom';
// import { useEffect, useState } from 'react';
//
// export default function ProductDetails() {
//     const { id } = useParams();                      // get product ID from URL
//     const [product, setProduct] = useState(null);    // single product object
//     const [error, setError] = useState(null);
//
//     useEffect(() => {
//         fetch(`http://localhost:8000/product/${id}`)
//             .then(res => {
//                 if (!res.ok) {
//                     throw new Error('Product not found');
//                 }
//                 return res.json();
//             })
//             .then(setProduct)
//             .catch(err => setError(err.message));
//     }, [id]);
//
//     if (error) return <div>Error: {error}</div>;
//     if (!product) return <div>Loading...</div>;
//
//     return (
//         <div>
//             <h2>{product.title}</h2> {/* ✅ display product name as header */}
//             <img src={product.image} alt={product.title} style={{maxWidth: '300px'}}/>
//             <p>{product.description}</p>
//             <p>${product.price.toFixed(2)}</p>
//             <button>Add to Cart</button>
//         </div>
//     );
// }



import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext'; // ✅ import auth context

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useAuth(); // ✅ get token (null if not logged in)

    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:8000/product/${id}`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Product not found');
                }
                return res.json();
            })
            .then(setProduct)
            .catch(err => setError(err.message));
    }, [id]);

    const addToCart = () => {
        if (!token) {
            alert("Please log in to add items to your cart.");
            return navigate('/auth');
        }

        fetch("http://localhost:8000/cart/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ product_id: product.id })
        })
            .then(res => {
                if (!res.ok) throw new Error("Failed to add to cart");
                return res.json();
            })
            .then(() => alert("Product added to cart!"))
            .catch(() => alert("There was an error adding the product to your cart."));
    };

    if (error) return <div>Error: {error}</div>;
    if (!product) return <div>Loading...</div>;

    return (
        <div>
            <h2>{product.title}</h2>
            <img src={product.image} alt={product.title} style={{ maxWidth: '300px' }} />
            <p>{product.description}</p>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={addToCart}>Add to Cart</button>
        </div>
    );
}
