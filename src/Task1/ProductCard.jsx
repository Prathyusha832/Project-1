import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.title}
          style={{ height: "250px", objectFit: "contain" }}
        />

        <div className="card-body">
          <h2 className="card-title">{product.title}</h2>

          <p className="text-success">₹{product.price}</p>

          <p><strong>RAM:</strong> {product.ram}</p>
          <p><strong>Storage:</strong> {product.storage}</p>
          <p><strong>Processor:</strong> {product.processor}</p>
          <p><strong>Display:</strong> {product.display}</p>
          <p><strong>Battery:</strong> {product.battery}</p>
          <p><strong>Camera:</strong> {product.camera}</p>
          <p><strong>Front Camera:</strong> {product.frontCamera}</p>
          <p><strong>OS:</strong> {product.os}</p>
          <p><strong>Color:</strong> {product.color}</p>
          <p><strong>Rating:</strong> {product.rating}</p>

          <button
            className="btn btn-primary w-100 mt-2"
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;