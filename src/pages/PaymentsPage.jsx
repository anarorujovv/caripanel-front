import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconPlus, IconSearch, IconCash, IconArrowRight } from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const PaymentsPage = () => {
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const res = await api.get('/api/v1/payments');
      setPayments(res.data.data || []);
    } catch (err) {
      setError('Ödənişlər gətirilə bilmədi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredPayments = payments.filter(payment =>
    payment.customer_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalAmount = payments.reduce((sum, payment) => sum + parseFloat(payment.amount || 0), 0);

  return (
    <Page title="Ödənişlər" backButton>
      <div className="space-y-6 pb-24">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl p-6 text-white shadow-md shadow-rose-200 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2 opacity-90">
              <IconCash size={20} />
              <span className="text-sm font-medium">Ümumi Ödəniş</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{totalAmount.toFixed(2)} ₼</h2>
            <p className="text-rose-100 text-xs mt-2">Qəbul edilən ödənişlər</p>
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
              placeholder="Ödəniş axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all"
            />
          </div>
          <button
            onClick={() => navigate('/payments/new')}
            className="flex items-center justify-center w-14 h-14 bg-rose-600 text-white rounded-xl shadow-md shadow-rose-200 hover:bg-rose-700 active:scale-95 transition-all"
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
            {filteredPayments.length > 0 ? (
              filteredPayments.map((payment) => (
                <div
                  key={payment.payment_id}
                  onClick={() => navigate(`/payments/edit/${payment.payment_id}`)}
                  className="group bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-all duration-200 hover:border-rose-100 hover:bg-rose-50/10 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-sm">
                      {payment.customer_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{payment.customer_name}</h3>
                      <p className="text-xs text-gray-500">{new Date(payment.payment_date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-rose-600">{parseFloat(payment.amount).toFixed(2)} ₼</p>
                    <div className="flex items-center justify-end text-gray-400 mt-1 group-hover:text-rose-500 transition-colors">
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
                <p>Ödəniş tapılmadı</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Page>
  );
};

export default PaymentsPage;
