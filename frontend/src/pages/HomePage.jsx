import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HomePage = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            const { data } = await axios.get('http://localhost:5000/api/products');
            setProducts(data);
        };

        fetchProducts();
    }, []);

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Hero Section */}
            <section className="bg-blue-600 text-white py-12 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Groceries, Alcohol & Essentials delivered fast
                </h1>
                <p className="text-lg mb-8">Order in seconds, delivered in minutes.</p>
                <div className="max-w-md mx-auto relative">
                    <input
                        type="text"
                        placeholder="Enter your address"
                        className="w-full px-6 py-3 rounded-full text-black focus:outline-none shadow-lg"
                    />
                    <button className="absolute right-1 top-1 bg-blue-800 text-white px-6 py-2 rounded-full hover:bg-blue-900 transition">
                        Go
                    </button>
                </div>
            </section>

            {/* Categories Slider (Mock for now) */}
            <section className="container mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
                <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                    {['Snacks', 'Drinks', 'Alcohol', 'Household', 'Health', 'Baby', 'Pets'].map((cat) => (
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            key={cat}
                            className="flex-shrink-0 bg-white p-4 rounded-xl shadow-sm border w-32 text-center cursor-pointer hover:shadow-md"
                        >
                            <div className="h-16 w-16 bg-gray-200 rounded-full mx-auto mb-2"></div>
                            <span className="font-medium text-gray-700">{cat}</span>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="container mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold mb-6">Trending Near You</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {products.map((product) => (
                        <div key={product._id} className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-lg transition flex flex-col">
                            <Link to={`/product/${product._id}`}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-40 object-contain mb-4"
                                />
                            </Link>
                            <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2 h-12">
                                <Link to={`/product/${product._id}`}>{product.name}</Link>
                            </h3>
                            <div className="text-gray-500 text-sm mb-2">{product.brand}</div>
                            <div className="mt-auto flex justify-between items-center">
                                <span className="font-bold text-lg">${product.price}</span>
                                <button className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-700">
                                    Add
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
