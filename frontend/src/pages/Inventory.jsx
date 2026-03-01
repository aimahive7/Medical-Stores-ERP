import React, { useState, useEffect } from 'react';
import { Plus, Edit, Package, AlertCircle, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/api';

const Inventory = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const isExpiringSoon = (date) => {
        const exp = new Date(date);
        const today = new Date();
        const diff = exp - today;
        return diff < 30 * 24 * 60 * 60 * 1000; // < 30 days
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Inventory Management</h1>
                    <p className="text-slate-500">Track and manage your medical stock</p>
                </div>
                <Link to="/inventory/add" className="btn-primary flex items-center gap-2">
                    <Plus size={20} /> Add New Product
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card !py-4 flex items-center gap-4 border-l-4 border-medical-500">
                    <div className="p-2 bg-medical-50 text-medical-600 rounded-lg">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Total Items</p>
                        <p className="text-2xl font-black text-slate-800">{products.length}</p>
                    </div>
                </div>
                <div className="card !py-4 flex items-center gap-4 border-l-4 border-rose-500">
                    <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Low Stock</p>
                        <p className="text-2xl font-black text-slate-800">
                            {products.filter(p => p.quantity < p.low_stock_threshold).length}
                        </p>
                    </div>
                </div>
                <div className="card !py-4 flex items-center gap-4 border-l-4 border-amber-500">
                    <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-slate-400 uppercase">Expiring (30 days)</p>
                        <p className="text-2xl font-black text-slate-800">
                            {products.filter(p => isExpiringSoon(p.expiry_date)).length}
                        </p>
                    </div>
                </div>
            </div>

            <div className="card !p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Medicine Name</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Batch / Expiry</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Stock</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Price</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-center">Location</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-400">Loading inventory...</td>
                                </tr>
                            ) : products.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-400">No products found. Add your first medicine!</td>
                                </tr>
                            ) : (
                                products.map(product => (
                                    <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-800">{product.name}</p>
                                            <p className="text-[10px] text-slate-500 font-mono">{product.barcode || 'NO-BARCODE'}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium text-slate-700">{product.batch_number}</p>
                                            <p className={`text-[10px] font-bold ${isExpiringSoon(product.expiry_date) ? 'text-rose-500' : 'text-slate-400'}`}>
                                                {product.expiry_date}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-black ${product.quantity < product.low_stock_threshold
                                                    ? 'bg-rose-100 text-rose-600'
                                                    : 'bg-emerald-100 text-emerald-600'
                                                }`}>
                                                {product.quantity}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <p className="text-sm font-bold text-slate-800">₹{product.selling_price}</p>
                                            <p className="text-[10px] text-slate-400">GST {product.gst_percent}%</p>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex items-center justify-center gap-1 text-slate-400">
                                                <MapPin size={14} />
                                                <span className="text-xs font-medium">{product.rack_location || 'N/A'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="p-2 text-slate-400 hover:text-medical-600 hover:bg-medical-50 rounded-lg transition-all">
                                                <Edit size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Inventory;
