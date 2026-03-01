import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    PlusCircle,
    LogOut,
    Bell,
    Search,
    Menu
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, path, active }) => (
    <Link
        to={path}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${active
                ? 'bg-medical-600 text-white shadow-md'
                : 'text-slate-600 hover:bg-medical-50 hover:text-medical-600'
            }`}
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </Link>
);

const DashboardLayout = () => {
    const location = useLocation();

    return (
        <div className="flex h-screen bg-medical-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-medical-100 flex flex-col">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-medical-700 tracking-tight">SHOBHA</h1>
                    <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase">Medical ERP</p>
                </div>

                <nav className="flex-1 px-4 space-y-2 py-4">
                    <SidebarItem
                        icon={LayoutDashboard} label="Dashboard" path="/admin" active={location.pathname === '/admin'}
                    />
                    <SidebarItem
                        icon={ShoppingCart} label="POS / Billing" path="/billing" active={location.pathname === '/billing'}
                    />
                    <SidebarItem
                        icon={Package} label="Inventory" path="/inventory" active={location.pathname === '/inventory'}
                    />
                    <SidebarItem
                        icon={PlusCircle} label="Add Product" path="/inventory/add" active={location.pathname === '/inventory/add'}
                    />
                    <SidebarItem
                        icon={Users} label="Customers" path="/customers" active={location.pathname === '/customers'}
                    />
                </nav>

                <div className="p-4 border-t border-medical-50">
                    <button className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full rounded-lg transition-all font-medium">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-medical-100 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4 bg-medical-50 px-4 py-2 rounded-full w-96 border border-medical-100 focus-within:ring-2 ring-medical-500 transition-all">
                        <Search size={18} className="text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search products, invoices, customers..."
                            className="bg-transparent border-none outline-none text-sm w-full"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-500 hover:text-medical-600 hover:bg-medical-50 rounded-full transition-all">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-medical-100">
                            <div className="text-right">
                                <p className="text-sm font-semibold">Admin Staff</p>
                                <p className="text-xs text-slate-500">Store Admin</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-medical-100 border border-medical-200 flex items-center justify-center text-medical-700 font-bold">
                                AS
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dynamic Page Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
