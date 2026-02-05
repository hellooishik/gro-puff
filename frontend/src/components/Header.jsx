import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';
import { ShoppingBag, User, LogOut } from 'lucide-react';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);

    const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <header className="bg-blue-600 text-white sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold tracking-tight">
                    GoPuffClone
                </Link>

                {/* Search Bar - Optional for now */}
                <div className="hidden md:flex flex-1 mx-8 max-w-xl">
                    <input
                        type="text"
                        placeholder="Search for snacks, drinks..."
                        className="w-full px-4 py-2 rounded-full text-black focus:outline-none"
                    />
                </div>

                <nav className="flex items-center space-x-6">
                    {user ? (
                        <div className="flex items-center space-x-4">
                            <span className="hidden md:inline">Hi, {user.name}</span>
                            {user.role === 'admin' && (
                                <Link to="/admin/dashboard" className="text-sm font-semibold hover:underline">
                                    Admin
                                </Link>
                            )}
                            <button
                                onClick={logout}
                                className="flex items-center space-x-1 hover:text-gray-200"
                            >
                                <LogOut size={20} />
                                <span className="hidden md:inline">Logout</span>
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="flex items-center space-x-1 hover:text-gray-200">
                            <User size={20} />
                            <span>Login</span>
                        </Link>
                    )}

                    <Link to="/cart" className="relative flex items-center hover:text-gray-200">
                        <ShoppingBag size={24} />
                        {totalQty > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {totalQty}
                            </span>
                        )}
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;
