import React from 'react';
import { Link } from 'react-router-dom';
import {
  IconUsers,
  IconUserDollar,
  IconClipboardList,
  IconReceipt2,
  IconCash,
  IconReportMoney,
  IconLogout,
  IconMenu2
} from '@tabler/icons-react';
import { useAuth } from '../contexts/AuthContext';

const menuItems = [
  { title: 'Müştərilər', icon: IconUsers, path: '/customers', color: 'text-blue-600', bg: 'bg-blue-50' },
  { title: 'Satıcılar', icon: IconUserDollar, path: '/salespeople', color: 'text-violet-600', bg: 'bg-violet-50' },
  { title: 'Sifarişlər', icon: IconClipboardList, path: '/orders', color: 'text-amber-600', bg: 'bg-amber-50' },
  { title: 'Satışlar', icon: IconReceipt2, path: '/sales', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { title: 'Ödənişlər', icon: IconCash, path: '/payments', color: 'text-rose-600', bg: 'bg-rose-50' },
  { title: 'Borclar', icon: IconReportMoney, path: '/debts', color: 'text-cyan-600', bg: 'bg-cyan-50' },
];

const HomePage = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    if (window.confirm('Çıxış etmək istədiyinizə əminsiniz?')) {
      logout();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header Section */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {user?.username?.charAt(0).toUpperCase() || 'C'}
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Xoş gəldin,</p>
              <h1 className="text-gray-900 font-bold text-lg leading-tight">{user?.username || 'İstifadəçi'}</h1>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors active:scale-95"
          >
            <IconLogout size={24} stroke={1.5} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 pt-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Panel</h2>
          <p className="text-gray-500 text-sm mt-1">İdarəetmə panelinə xoş gəldiniz</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item, index) => (
            <Link
              key={item.title}
              to={item.path}
              className="group relative bg-white p-5 rounded-2xl border border-gray-100 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-blue-100 hover:bg-blue-50/30 active:scale-[0.98]"
            >
              <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 duration-300`}>
                <item.icon size={28} stroke={1.5} />
              </div>
              <span className="font-semibold text-gray-800 text-sm tracking-wide">{item.title}</span>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gray-50 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none" />
            </Link>
          ))}
        </div>
      </main>

      {/* Branding / Info Card */}
      <div className="px-6 mt-8">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-md shadow-gray-200 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-24 h-24 bg-blue-500/20 rounded-full blur-xl"></div>

          <div className="relative z-10">
            <h3 className="text-xl font-bold tracking-wide">CariPanel</h3>
            <p className="text-gray-300 text-sm mt-2 leading-relaxed">
              Biznesinizi hər yerdən idarə edin. Rahat, sürətli və təhlükəsiz.
            </p>
            <div className="mt-4 inline-flex items-center text-xs font-medium text-blue-300 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              v1.0.0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
