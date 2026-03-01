import React from 'react';
import { ShoppingBag, Search, Prescription, Heart, Star, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ name, icon: Icon, color }) => (
    <div className="group cursor-pointer">
        <div className={`p-8 rounded-3xl bg-${color}-50 text-${color}-600 mb-4 transition-all group-hover:bg-${color}-100 group-hover:-translate-y-2 flex flex-col items-center gap-4 border border-${color}-100`}>
            <div className={`p-4 rounded-2xl bg-white shadow-sm`}>
                <Icon size={32} />
            </div>
            <p className="font-bold text-center text-slate-800">{name}</p>
        </div>
    </div>
);

const Home = () => {
    const categories = [
        { name: 'OTC & Health Needs', icon: Star, color: 'medical' },
        { name: 'Beauty Care', icon: Heart, color: 'rose' },
        { name: 'Ayurvedic', icon: Star, color: 'emerald' },
        { name: 'Personal Care', icon: Star, color: 'medical' },
        { name: 'Women Care', icon: Heart, color: 'rose' },
        { name: 'Baby Care', icon: Star, color: 'amber' },
        { name: 'Supplements', icon: Star, color: 'medical' },
        { name: 'Diabetic Needs', icon: AlertCircle, color: 'rose' },
    ].map((item, i) => ({ ...item, icon: [Star, Heart, Star, Star, Heart, Star, Star, ShoppingBag][i] }));

    return (
        <div className="bg-white min-h-screen">
            {/* Public Navbar */}
            <nav className="h-20 border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <div className="flex items-center gap-12">
                    <div>
                        <h1 className="text-2xl font-black text-medical-700">SHOBHA</h1>
                        <p className="text-[10px] font-bold tracking-widest text-slate-400 -mt-1 uppercase">Medical Store</p>
                    </div>
                    <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-slate-600">
                        <Link to="/" className="text-medical-600">Home</Link>
                        <Link to="/medicines" className="hover:text-medical-600">Medicines</Link>
                        <Link to="/offers" className="hover:text-medical-600">Offers</Link>
                        <Link to="/doctors" className="hover:text-medical-600">Doctors</Link>
                        <Link to="/contact" className="hover:text-medical-600">Contact</Link>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-full font-bold text-sm">
                        <Phone size={16} /> WhatsApp Order
                    </div>
                    <button className="p-2 text-slate-500 hover:text-medical-600 transition-all">
                        <Search size={22} />
                    </button>
                    <button className="relative p-2 text-slate-500 hover:text-medical-600 transition-all">
                        <ShoppingBag size={22} />
                        <span className="absolute top-1 right-1 w-4 h-4 bg-medical-600 text-white text-[10px] flex items-center justify-center rounded-full font-bold">2</span>
                    </button>
                    <Link to="/admin" className="text-xs font-bold text-slate-400 border border-slate-200 px-3 py-1 rounded hover:bg-slate-50">Staff Login</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="px-8 py-20 bg-gradient-to-br from-medical-50 to-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 animate-fade-in">
                        <span className="bg-medical-100 text-medical-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                            Trusted by 10,000+ Customers
                        </span>
                        <h1 className="text-6xl font-black text-slate-900 leading-[1.1]">
                            Your Health, <br />
                            <span className="text-medical-600">Our Priority.</span>
                        </h1>
                        <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
                            Order authentic medicines, baby care products, surgical supplies and more from Shobha Medical Stores. Get home delivery or pick up in-store.
                        </p>
                        <div className="flex gap-4">
                            <button className="bg-medical-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-medical-200 hover:bg-medical-700 transition-all active:scale-95 flex items-center gap-3">
                                Order Now <ArrowRight size={20} />
                            </button>
                            <button className="bg-white text-slate-700 border-2 border-slate-100 px-8 py-4 rounded-2xl font-black hover:bg-slate-50 transition-all flex items-center gap-3">
                                Upload Prescription <ShoppingBag size={20} />
                            </button>
                        </div>
                    </div>
                    <div className="relative animate-slide-up">
                        <div className="w-[500px] h-[500px] bg-medical-200/30 rounded-full blur-3xl absolute -top-10 -right-10"></div>
                        <div className="relative z-10 grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-12">
                                <div className="card !p-8 h-64 flex flex-col justify-end bg-medical-600 text-white border-none shadow-2xl shadow-medical-200">
                                    <Heart size={40} className="mb-4" />
                                    <p className="font-bold text-xl leading-tight">Authentic <br />Medicines</p>
                                </div>
                                <div className="card !p-8 h-48 flex flex-col justify-end bg-emerald-500 text-white border-none shadow-2xl shadow-emerald-200">
                                    <Star size={32} className="mb-4" />
                                    <p className="font-bold text-lg leading-tight">24/7 <br />Support</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="card !p-8 h-48 flex flex-col justify-end bg-amber-400 text-white border-none shadow-2xl shadow-amber-200">
                                    <ShoppingBag size={32} className="mb-4" />
                                    <p className="font-bold text-lg leading-tight">Fast <br />Delivery</p>
                                </div>
                                <div className="card !p-8 h-64 flex flex-col justify-end bg-rose-500 text-white border-none shadow-2xl shadow-rose-200">
                                    <Plus size={40} className="mb-4" />
                                    <p className="font-bold text-xl leading-tight">Prescription <br />Refills</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-8 py-24">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-slate-800 mb-4">Shop by Categories</h2>
                    <p className="text-slate-500 max-w-xl mx-auto">Browse our extensive range of health products, from daily essentials to specialized care.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
                    {categories.map((cat, i) => (
                        <CategoryCard key={i} {...cat} />
                    ))}
                </div>
            </section>

            {/* Featured Products Intro */}
            <section className="bg-slate-50 py-24 px-8">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6">
                        <h2 className="text-4xl font-black text-slate-800">Quality Assured <br /><span className="text-medical-600">Health Essentials</span></h2>
                        <p className="text-slate-500 leading-relaxed">We source directly from registered pharma distributors to ensure you get 100% genuine products with long expiry dates.</p>
                        <ul className="space-y-3">
                            {['Temperature Controlled Storage', 'Expert Pharmacist Advice', 'Verified Prescription Review', 'Secure Payment Options'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-bold text-slate-700">
                                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                        <CheckCircle size={14} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-4">
                        {/* Product Cards Placeholder */}
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="card !p-4 hover:shadow-lg transition-all group">
                                <div className="h-40 bg-medical-50 rounded-xl mb-4 flex items-center justify-center text-medical-200 transition-all group-hover:bg-medical-100">
                                    <Package size={48} />
                                </div>
                                <p className="text-xs font-bold text-medical-600 uppercase">Brand Name</p>
                                <p className="font-bold text-slate-800 line-clamp-1">Product Name Here</p>
                                <div className="flex items-center justify-between mt-4">
                                    <p className="font-black text-lg">₹499</p>
                                    <button className="p-2 bg-slate-100 rounded-lg hover:bg-medical-600 hover:text-white transition-all">
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Health Tips Footer Banner */}
            <section className="px-8 pb-12">
                <div className="max-w-7xl mx-auto rounded-[3rem] bg-medical-950 p-16 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-medical-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                    <h2 className="text-4xl font-black mb-6 relative z-10">Stay Informed, Stay Healthy</h2>
                    <p className="text-medical-200/80 max-w-lg mx-auto mb-10 text-lg relative z-10">Subscribe to our newsletter for weekly health tips, medicine reminders, and exclusive offers.</p>
                    <div className="max-w-md mx-auto flex gap-3 relative z-10">
                        <input type="email" placeholder="Email Address" className="flex-1 bg-white/10 border border-white/20 px-6 py-4 rounded-2xl outline-none focus:ring-2 ring-medical-500 transition-all" />
                        <button className="bg-white text-medical-950 px-8 py-4 rounded-2xl font-black hover:bg-medical-100">JOIN</button>
                    </div>
                </div>
            </section>

            <footer className="py-12 border-t border-slate-100 text-center text-slate-400 text-sm font-medium">
                <p>&copy; 2026 Shobha Medical Stores. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

const CheckCircle = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const AlertCircle = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);

export default Home;
