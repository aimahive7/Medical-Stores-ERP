import { ShoppingCart, TrendingUp, Package, AlertTriangle } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
    <div className="card hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
                {trend && (
                    <p className={`text-xs mt-2 font-semibold ${trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last month
                    </p>
                )}
            </div>
            <div className={`p-3 rounded-xl bg-${color}-50 text-${color}-600`}>
                <Icon size={24} />
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Welcome back, Admin! 👋</h1>
                <p className="text-slate-500 mt-1">Here is what's happening in your store today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={ShoppingCart} label="Today's Sales" value="₹42,500" trend={12} color="medical"
                />
                <StatCard
                    icon={TrendingUp} label="Net Profit" value="₹18,240" trend={8} color="emerald"
                />
                <StatCard
                    icon={Package} label="Products" value="1,248" trend={2} color="medical"
                />
                <StatCard
                    icon={AlertTriangle} label="Low Stock" value="12" trend={-15} color="rose"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Transactions */}
                <div className="lg:col-span-2 card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-800">Recent Transactions</h2>
                        <button className="text-sm font-semibold text-medical-600 hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-medical-50 flex items-center justify-center text-medical-600">
                                        <ShoppingCart size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">Invoice #INV-2024-00{i}</p>
                                        <p className="text-xs text-slate-500">Cash • 10:45 AM</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-bold text-slate-800">₹450.00</p>
                                    <p className="text-xs text-emerald-500 font-medium whitespace-nowrap">Completed</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Expiry Alerts */}
                <div className="card">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-800">Expiry Board</h2>
                        <span className="bg-rose-100 text-rose-600 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Urgent</span>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'Paracetamol 500mg', date: '15 Mar 2026', batch: 'B123-A' },
                            { name: 'Cough Syrup 100ml', date: '22 Mar 2026', batch: 'B456-B' },
                            { name: 'Vitamin C Chews', date: '05 Apr 2026', batch: 'B789-C' },
                        ].map((med, i) => (
                            <div key={i} className="p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                                <p className="text-sm font-semibold text-slate-800">{med.name}</p>
                                <div className="flex items-center justify-between mt-1">
                                    <p className="text-xs text-slate-500">Batch: {med.batch}</p>
                                    <p className="text-xs font-bold text-rose-500">Exp: {med.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-sm font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all">
                        See All Expiry Alerts
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
