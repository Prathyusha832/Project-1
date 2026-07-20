import React from "react";

function Navbar ({ cartCount }) {
    return (
        <nav className="navbar navbar-dark bg-dark text-white p-3">
            <h3>E-Commerce</h3>
            <span>Cart: {cartCount}</span>
        </nav>
    );
}

export default Navbar;