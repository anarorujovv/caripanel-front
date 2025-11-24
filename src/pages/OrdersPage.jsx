import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconPlus, IconSearch, IconClipboardList, IconArrowRight } from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const OrdersPage = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/api/v1/orders');
      setOrders(res.data.data || []);
    } catch (err) {
      setError('Sifarişlər gətirilə bilmədi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = orders.filter(order =>
    order.customer_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'confirmed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending': return 'Gözləyir';
      case 'confirmed': return 'Təsdiqləndi';
      case 'cancelled': return 'Ləğv edildi';
      default: return status;
    }
  };

  return (
    <Page title="Sifarişlər" backButton>
      <div className="space-y-6 pb-24">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-md shadow-amber-200 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2 opacity-90">
              <IconClipboardList size={20} />
              <span className="text-sm font-medium">Ümumi Sifariş</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{orders.length}</h2>
            <p className="text-amber-100 text-xs mt-2">Aktiv sifarişlərin sayı</p>
          </div>
        </div>

        {/* Search & Action */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
              <IconSearch size={20} stroke={1.5} />
            </div>
            <input
              type="text"
              placeholder="Sifariş axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
            />
          </div>
          <button
            onClick={() => navigate('/orders/new')}
            className="flex items-center justify-center w-14 h-14 bg-amber-600 text-white rounded-xl shadow-md shadow-amber-200 hover:bg-amber-700 active:scale-95 transition-all"
          >
            <IconPlus size={24} stroke={2} />
          </button>
        </div>

        {/* List */}
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-center">
            {error}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <div
                  key={order.order_id}
                  onClick={() => navigate(`/orders/edit/${order.order_id}`)}
                  className="group bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-all duration-200 hover:border-amber-100 hover:bg-amber-50/10 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">
                      {order.customer_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{order.customer_name}</h3>
                      <div className="flex items-center mt-1 space-x-2">
                        <span className="text-xs text-gray-500">{new Date(order.order_date).toLocaleDateString()}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${getStatusColor(order.status)}`}>
                          {getStatusLabel(order.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-amber-600 transition-colors">
                    <IconArrowRight size={18} />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <IconSearch size={24} className="text-gray-400" />
                </div>
                <p>Sifariş tapılmadı</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Page>
  );
};

export default OrdersPage;
