import React, { useState, useEffect } from 'react';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';
import api from '../api/api';
import { IconSearch, IconReportMoney, IconArrowRight } from '@tabler/icons-react';

const DebtsPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [debts, setDebts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDebts();
  }, []);

  const fetchDebts = async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/v1/debts');
      setDebts(res.data.data);
    } catch (err) {
      setError('Borclar gətirilə bilmədi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredDebts = debts.filter(debt =>
    debt.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalDebt = debts.reduce((sum, debt) => sum + parseFloat(debt.amount || 0), 0);

  return (
    <Page title="Borclar" backButton>
      <div className="space-y-6 pb-20">
        {/* Total Debt Summary Card */}
        <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl p-6 text-white shadow-md shadow-red-200 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2 opacity-90">
              <IconReportMoney size={20} />
              <span className="text-sm font-medium">Ümumi Borc</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{totalDebt.toFixed(2)} ₼</h2>
            <p className="text-red-100 text-xs mt-2">Bütün müştərilərin cəmi borcu</p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <IconSearch size={20} stroke={1.5} />
          </div>
          <input
            type="text"
            placeholder="Müştəri axtar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
          />
        </div>

        {/* Debt List */}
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
            {filteredDebts.length > 0 ? (
              filteredDebts.map((debt, index) => (
                <div
                  key={debt.customer_id}
                  className="group bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-all duration-200 hover:border-red-100 hover:bg-red-50/10"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center font-bold text-sm">
                      {debt.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{debt.full_name}</h3>
                      <p className="text-xs text-gray-500">Müştəri ID: #{debt.customer_id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">{parseFloat(debt.amount).toFixed(2)} ₼</p>
                    <div className="flex items-center justify-end text-gray-400 mt-1 group-hover:text-red-500 transition-colors">
                      <span className="text-[10px] mr-1">Ətraflı</span>
                      <IconArrowRight size={14} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <IconSearch size={24} className="text-gray-400" />
                </div>
                <p>Heç bir borc tapılmadı</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Page>
  );
};

export default DebtsPage;
