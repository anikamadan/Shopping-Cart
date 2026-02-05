import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function ProductList() {
    const { id } = useParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:8000/categories/${id}/products`)
            .then(res => res.json())
            .then(setProducts);
    }, [id]);

    return (
        <div>
            <h2>Products</h2>
            {products.map(prod => (
                <Link key={prod.id} to={`/product/${prod.id}`} state={prod}>
                    <div>{prod.title}</div>
                </Link>
            ))}
        </div>
    );
}
