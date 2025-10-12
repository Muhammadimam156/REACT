import React from 'react'
import logo from '../../assets/logo/logo1.png'

const Navbar = () => {
    return (
        <div className="bg-gray-900 text-white flex flex-col items-center">
            <header className="flex items-center justify-between p-6 border-b border-gray-800 w-full max-w-7xl">
                <div className="flex-shrink-0"><img style={{ width: '75px', height: 'auto' }} src={logo} alt="Logo" /></div>
                <nav className="space-x-8 flex items-center">
                    <a href="/" className="hover:text-gray-300 transition duration-200">Home</a>
                    <a href="/shop" className="hover:text-gray-300 transition duration-200">Shop</a>
                    <a href="/cart" className="hover:text-gray-300 transition duration-200">Cart</a>
                    <a href="/checkout" className="hover:text-gray-300 transition duration-200">Checkout</a>
                    <a href="/account" className="hover:text-gray-300 transition duration-200">My Account</a>
                </nav>
            </header>

            
        </div>
    )
}

export default Navbar;