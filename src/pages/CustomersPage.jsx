import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconPlus, IconSearch, IconUsers, IconArrowRight, IconPhone } from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const CustomersPage = () => {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await api.get('/api/v1/customers');
      setCustomers(res.data.data || []);
    } catch (err) {
      setError('Müştərilər gətirilə bilmədi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone?.includes(searchTerm)
  );

  return (
    <Page title="Müştərilər" backButton>
      <div className="space-y-6 pb-24">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-md shadow-blue-200 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2 opacity-90">
              <IconUsers size={20} />
              <span className="text-sm font-medium">Ümumi Müştəri</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{customers.length}</h2>
            <p className="text-blue-100 text-xs mt-2">Qeydiyyatda olan müştərilər</p>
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
              placeholder="Ad və ya telefon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          <button
            onClick={() => navigate('/customers/new')}
            className="flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-xl shadow-md shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all"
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
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <div
                  key={customer.customer_id}
                  onClick={() => navigate(`/customers/edit/${customer.customer_id}`)}
                  className="group bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-all duration-200 hover:border-blue-100 hover:bg-blue-50/10 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                      {customer.full_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{customer.full_name}</h3>
                      <div className="flex items-center text-xs text-gray-500 mt-0.5">
                        <IconPhone size={12} className="mr-1" />
                        {customer.phone || 'Nömrə yoxdur'}
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-600 transition-colors">
                    <IconArrowRight size={18} />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <IconSearch size={24} className="text-gray-400" />
                </div>
                <p>Müştəri tapılmadı</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Page>
  );
};

export default CustomersPage;
