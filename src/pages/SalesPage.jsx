import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconPlus, IconSearch, IconReceipt2, IconArrowRight } from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const SalesPage = () => {
  const navigate = useNavigate();
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      const res = await api.get('/api/v1/sales');
      setSales(res.data.data || []);
    } catch (err) {
      setError('Satışlar gətirilə bilmədi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSales = sales.filter(sale =>
    sale.customer_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalAmount = sales.reduce((sum, sale) => sum + parseFloat(sale.total_amount || 0), 0);

  return (
    <Page title="Satışlar" backButton>
      <div className="space-y-6 pb-24">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-md shadow-emerald-200 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2 opacity-90">
              <IconReceipt2 size={20} />
              <span className="text-sm font-medium">Ümumi Satış</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{totalAmount.toFixed(2)} ₼</h2>
            <p className="text-emerald-100 text-xs mt-2">Toplam satış məbləği</p>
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
              placeholder="Satış axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <button
            onClick={() => navigate('/sales/new')}
            className="flex items-center justify-center w-14 h-14 bg-emerald-600 text-white rounded-xl shadow-md shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-all"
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
            {filteredSales.length > 0 ? (
              filteredSales.map((sale) => (
                <div
                  key={sale.sale_id}
                  onClick={() => navigate(`/sales/edit/${sale.sale_id}`)}
                  className="group bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-all duration-200 hover:border-emerald-100 hover:bg-emerald-50/10 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                      {sale.customer_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{sale.customer_name}</h3>
                      <p className="text-xs text-gray-500">{new Date(sale.sale_date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">{parseFloat(sale.total_amount).toFixed(2)} ₼</p>
                    <div className="flex items-center justify-end text-gray-400 mt-1 group-hover:text-emerald-500 transition-colors">
                      <IconArrowRight size={16} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <IconSearch size={24} className="text-gray-400" />
                </div>
                <p>Satış tapılmadı</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Page>
  );
};

export default SalesPage;
