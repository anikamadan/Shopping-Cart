import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function CategoryList() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8000/categories")
            .then(res => res.json())
            .then(setCategories);
    }, []);

    return (
        <div>
            <h1>Categories</h1>
            {categories.map(cat => (
                <Link key={cat.id} to={`/category/${cat.id}`}>
                    <div>{cat.name}</div>
                </Link>
            ))}
        </div>
    );
}
