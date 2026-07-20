import React from "react";

function Cart({ cart, setCart }) {
    const removeFromCart = (id) => {
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
    };

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="container mt-4">
            <h3>Cart Items</h3>
            {cart.length === 0 ? (
                <p>No Items in cart</p>
            ) : (
                <>
                {cart.map(item => (
                    <div key={item.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
                        <span>{item.title} - ${item.price}</span>
                        <button className="btn btn-sm btn-danger"  onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                ))}
                <h5 className="mt-3">Total: ${totalPrice.toFixed(2)}</h5>
                </>
            )}
        </div>
    );
}

export default Cart;