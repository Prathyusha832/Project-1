import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function ProductList({ cart, setCart }) {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("")
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("/products.json")
        .then(res => res.json())
        .then(data => setProducts(data.products))
        .catch(err => {
            console.error(err);
            setError("Failed to load products, Please try again later");
        });
    },[]);

    const addToCart = (product) => {
        if (!cart.some(item => item.id === product.id)) {
            setCart([...cart, product]);
        }
    };
    
    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <div className="container mt-3">
            <input type="text" placeholder="Search..." className="form-control mb-3"  value={search}  onChange={(e) => setSearch(e.target.value)} />

            {error && <p className="text-danger">{error}</p>}

            <div className="row">
                {filteredProducts.map(product => (
                    <ProductCard key={product.id}  product={product}  addToCart={addToCart} />
                ))}
            </div>
        </div>
    );
}
export default ProductList;