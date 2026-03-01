import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import api from '../api/api';

const AddProduct = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        category_id: '',
        hsn_code: '',
        batch_number: '',
        expiry_date: '',
        purchase_price: '',
        selling_price: '',
        gst_percent: '12',
        quantity: '0',
        barcode: '',
        rack_location: '',
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await api.get('/categories');
            setCategories(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/products', formData);
            navigate('/inventory');
        } catch (err) {
            alert('Error adding product: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Add New Product</h1>
                    <p className="text-slate-500">Enter medicine details to update stock</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 pb-12">
                <div className="card">
                    <h2 className="text-lg font-bold mb-6 text-medical-700 pb-2 border-b border-medical-50">General Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-slate-600 mb-2">Medicine Name *</label>
                            <input
                                required name="name" value={formData.name} onChange={handleChange}
                                type="text" placeholder="e.g. Paracetamol 500mg"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-medical-500 outline-none transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-600 mb-2">Category *</label>
                            <select
                                required name="category_id" value={formData.category_id} onChange={handleChange}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 ring-medical-500 outline-none transition-all"
                            >
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-600 mb-2">Barcode (Scan now)</label>
                            <input
                                name="barcode" value={formData.barcode} onChange={handleChange}
                                type="text" placeholder="Scan barcode with scanner"
                                className="w-full px-4 py-3 bg-medical-50 border-2 border-medical-100 rounded-xl focus:ring-2 ring-medical-500 outline-none transition-all font-mono"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card">
                        <h2 className="text-lg font-bold mb-6 text-medical-700 pb-2 border-b border-medical-50">Batch & Details</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-bold text-slate-600 mb-2">HSN Code</label>
                                <input
                                    name="hsn_code" value={formData.hsn_code} onChange={handleChange}
                                    type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">Batch No *</label>
                                <input
                                    required name="batch_number" value={formData.batch_number} onChange={handleChange}
                                    type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">Expiry Date *</label>
                                <input
                                    required name="expiry_date" value={formData.expiry_date} onChange={handleChange}
                                    type="date" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">Initial Quantity</label>
                                <input
                                    name="quantity" value={formData.quantity} onChange={handleChange}
                                    type="number" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">Rack Location</label>
                                <input
                                    name="rack_location" value={formData.rack_location} onChange={handleChange}
                                    placeholder="e.g. A-12"
                                    type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h2 className="text-lg font-bold mb-6 text-medical-700 pb-2 border-b border-medical-50">Pricing & Tax</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">Purchase Price *</label>
                                <input
                                    required name="purchase_price" value={formData.purchase_price} onChange={handleChange}
                                    type="number" step="0.01" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">Selling Price *</label>
                                <input
                                    required name="selling_price" value={formData.selling_price} onChange={handleChange}
                                    type="number" step="0.01" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none font-bold text-medical-600"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-600 mb-2">GST %</label>
                                <select
                                    name="gst_percent" value={formData.gst_percent} onChange={handleChange}
                                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                                >
                                    <option value="0">0% (Exempted)</option>
                                    <option value="5">5%</option>
                                    <option value="12">12%</option>
                                    <option value="18">18%</option>
                                    <option value="28">28%</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4 mt-8">
                    <button
                        type="button" onClick={() => navigate(-1)}
                        className="px-8 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
                    >
                        Discard
                    </button>
                    <button
                        type="submit" disabled={loading}
                        className="px-12 py-3 bg-medical-600 text-white rounded-xl font-black shadow-lg shadow-medical-200 hover:bg-medical-700 transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? 'Saving...' : 'SAVE PRODUCT'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;
