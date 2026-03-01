import React, { useState, useEffect, useRef } from 'react';
import { Search, Plus, Trash2, Printer, CheckCircle, X } from 'lucide-react';
import api from '../api/api';

const Billing = () => {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [customer, setCustomer] = useState({ name: '', mobile: '' });
    const [paymentMethod, setPaymentMethod] = useState('Cash');
    const [showInvoice, setShowInvoice] = useState(false);
    const searchInputRef = useRef(null);

    // Focus search on mount and after item add
    useEffect(() => {
        searchInputRef.current?.focus();
    }, []);

    const handleSearch = async (e) => {
        const val = e.target.value;
        setSearch(val);
        if (val.length > 2) {
            try {
                const res = await api.get(`/products?search=${val}`);
                setSearchResults(res.data);
            } catch (err) {
                console.error(err);
            }
        } else {
            setSearchResults([]);
        }
    };

    const addItem = (product) => {
        const existing = items.find(item => item.id === product.id);
        if (existing) {
            setItems(items.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            setItems([...items, { ...product, quantity: 1, unit_price: product.selling_price }]);
        }
        setSearch('');
        setSearchResults([]);
        searchInputRef.current?.focus();
    };

    const removeItem = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    const updateQty = (id, qty) => {
        if (qty < 1) return;
        setItems(items.map(item => item.id === id ? { ...item, quantity: qty } : item));
    };

    const subtotal = items.reduce((acc, item) => acc + (item.unit_price * item.quantity), 0);
    const totalGst = items.reduce((acc, item) => acc + (item.unit_price * item.quantity * (item.gst_percent / 100)), 0);
    const total = subtotal + totalGst;

    const handleCheckout = async () => {
        if (items.length === 0) return;
        try {
            // 1. Handle Customer
            let customerId = null;
            if (customer.mobile) {
                const custRes = await api.post('/customers', customer);
                customerId = custRes.data.id;
            }

            // 2. Create Sale
            await api.post('/sales', {
                customer_id: customerId,
                items: items.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    unit_price: item.unit_price,
                    gst_percent: item.gst_percent
                })),
                payment_method: paymentMethod,
                total_amount: total,
                tax_amount: totalGst,
                discount_amount: 0
            });

            setShowInvoice(true);
            // setItems([]); // Clear after showing invoice
        } catch (err) {
            alert('Checkout failed: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="flex gap-8 h-full animate-fade-in">
            <div className="flex-1 flex flex-col gap-6">
                {/* Search Header */}
                <div className="card !p-4 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Scan Barcode or Type Medicine Name..."
                            className="w-full pl-10 pr-4 py-3 bg-medical-50 border-none rounded-xl focus:ring-2 ring-medical-500 outline-none text-lg"
                            value={search}
                            onChange={handleSearch}
                        />
                        {searchResults.length > 0 && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-medical-100 rounded-xl shadow-xl z-50 overflow-hidden">
                                {searchResults.map(product => (
                                    <button
                                        key={product.id}
                                        className="w-full px-4 py-3 text-left hover:bg-medical-50 flex justify-between items-center transition-colors border-b border-medical-50 last:border-none"
                                        onClick={() => addItem(product)}
                                    >
                                        <div>
                                            <p className="font-bold text-slate-800">{product.name}</p>
                                            <p className="text-xs text-slate-500">Exp: {product.expiry_date} • Batch: {product.batch_number}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-medical-600 font-bold">₹{product.selling_price}</p>
                                            <p className={`text-[10px] font-bold ${product.quantity > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                Stock: {product.quantity}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <button className="bg-medical-100 text-medical-700 font-bold px-6 rounded-xl hover:bg-medical-200 transition-colors">
                        Prescription
                    </button>
                </div>

                {/* Bill Table */}
                <div className="flex-1 card !p-0 overflow-hidden flex flex-col">
                    <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 grid grid-cols-12 gap-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <div className="col-span-1">#</div>
                        <div className="col-span-5">Medicine / Description</div>
                        <div className="col-span-2 text-center">Qty</div>
                        <div className="col-span-2 text-right">Price</div>
                        <div className="col-span-2 text-right">Total</div>
                    </div>
                    <div className="flex-1 overflow-y-auto px-6 py-2">
                        {items.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50">
                                <ShoppingCart size={64} />
                                <p className="text-lg font-medium">Your basket is empty</p>
                            </div>
                        ) : (
                            items.map((item, idx) => (
                                <div key={item.id} className="grid grid-cols-12 gap-4 py-4 border-b border-slate-100 items-center animate-slide-up">
                                    <div className="col-span-1 text-slate-400 font-mono text-xs">{idx + 1}</div>
                                    <div className="col-span-5">
                                        <p className="font-bold text-slate-800">{item.name}</p>
                                        <p className="text-[10px] text-slate-500">GST: {item.gst_percent}% • Batch: {item.batch_number}</p>
                                    </div>
                                    <div className="col-span-2 flex justify-center">
                                        <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                                            <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-slate-600">-</button>
                                            <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                                            <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-slate-600">+</button>
                                        </div>
                                    </div>
                                    <div className="col-span-2 text-right font-medium">₹{item.unit_price}</div>
                                    <div className="col-span-2 text-right flex items-center justify-end gap-3">
                                        <span className="font-bold">₹{(item.unit_price * item.quantity).toFixed(2)}</span>
                                        <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Checkout Sidebar */}
            <div className="w-96 flex flex-col gap-6">
                <div className="card">
                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Users size={20} className="text-medical-600" />
                        Customer Details
                    </h2>
                    <div className="space-y-4">
                        <input
                            type="text" placeholder="Mobile Number"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 ring-medical-500 outline-none transition-all"
                            value={customer.mobile}
                            onChange={(e) => setCustomer({ ...customer, mobile: e.target.value })}
                        />
                        <input
                            type="text" placeholder="Customer Name"
                            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 ring-medical-500 outline-none transition-all"
                            value={customer.name}
                            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        />
                    </div>
                </div>

                <div className="card bg-medical-900 text-white border-none shadow-xl">
                    <h2 className="text-lg font-bold mb-6 opacity-80 uppercase tracking-widest text-xs">Payment Summary</h2>
                    <div className="space-y-4">
                        <div className="flex justify-between opacity-70">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between opacity-70">
                            <span>Total GST</span>
                            <span>₹{totalGst.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between opacity-70">
                            <span>Discount</span>
                            <span>-₹0.00</span>
                        </div>
                        <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                            <div>
                                <p className="text-xs opacity-50 uppercase font-bold">Payable Amount</p>
                                <p className="text-4xl font-black">₹{total.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card flex-1 flex flex-col gap-4">
                    <h2 className="text-sm font-bold text-slate-500 uppercase">Payment Method</h2>
                    <div className="grid grid-cols-3 gap-2">
                        {['Cash', 'UPI', 'Card'].map(method => (
                            <button
                                key={method}
                                onClick={() => setPaymentMethod(method)}
                                className={`py-3 rounded-xl border-2 transition-all font-bold text-sm ${paymentMethod === method
                                        ? 'border-medical-600 bg-medical-50 text-medical-600'
                                        : 'border-slate-100 bg-slate-50 text-slate-400 grayscale'
                                    }`}
                            >
                                {method}
                            </button>
                        ))}
                    </div>

                    <button
                        disabled={items.length === 0}
                        onClick={handleCheckout}
                        className="w-full mt-auto bg-medical-600 py-4 rounded-2xl text-white font-black text-xl shadow-lg shadow-medical-200 hover:bg-medical-700 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
                    >
                        CHECKOUT
                    </button>
                </div>
            </div>

            {/* Invoice Modal Simulation */}
            {showInvoice && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-8 animate-fade-in">
                    <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-slide-up">
                        <div className="bg-medical-600 p-8 text-white text-center">
                            <CheckCircle size={64} className="mx-auto mb-4" />
                            <h2 className="text-3xl font-black">Sale Success!</h2>
                            <p className="opacity-80">Invoice #INV-{Math.floor(Math.random() * 100000)} created</p>
                        </div>
                        <div className="p-8">
                            <div className="flex gap-4">
                                <button
                                    onClick={() => window.print()}
                                    className="flex-1 flex items-center justify-center gap-2 bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-slate-900"
                                >
                                    <Printer size={20} /> Print Invoice
                                </button>
                                <button
                                    onClick={() => { setShowInvoice(false); setItems([]); }}
                                    className="flex-1 flex items-center justify-center gap-2 border-2 border-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-50"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Billing;
