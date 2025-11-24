import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconPlus, IconSearch, IconUserDollar, IconArrowRight, IconBuildingStore } from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const SalespeoplePage = () => {
  const navigate = useNavigate();
  const [salespeople, setSalespeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSalespeople();
  }, []);

  const fetchSalespeople = async () => {
    try {
      const res = await api.get('/api/v1/salespeople');
      setSalespeople(res.data.data || []);
    } catch (err) {
      setError('Satıcılar gətirilə bilmədi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSalespeople = salespeople.filter(person =>
    person.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.shop_name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Page title="Satıcılar" backButton>
      <div className="space-y-6 pb-24">
        {/* Summary Card */}
        <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white shadow-md shadow-violet-200 relative overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2 opacity-90">
              <IconUserDollar size={20} />
              <span className="text-sm font-medium">Ümumi Satıcı</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{salespeople.length}</h2>
            <p className="text-violet-100 text-xs mt-2">Aktiv satıcıların sayı</p>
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
              placeholder="Ad və ya mağaza..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-100 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all"
            />
          </div>
          <button
            onClick={() => navigate('/salespeople/new')}
            className="flex items-center justify-center w-14 h-14 bg-violet-600 text-white rounded-xl shadow-md shadow-violet-200 hover:bg-violet-700 active:scale-95 transition-all"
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
            {filteredSalespeople.length > 0 ? (
              filteredSalespeople.map((person) => (
                <div
                  key={person.salesperson_id}
                  onClick={() => navigate(`/salespeople/edit/${person.salesperson_id}`)}
                  className="group bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-all duration-200 hover:border-violet-100 hover:bg-violet-50/10 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center font-bold text-sm">
                      {person.full_name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{person.full_name}</h3>
                      <div className="flex items-center text-xs text-gray-500 mt-0.5">
                        <IconBuildingStore size={12} className="mr-1" />
                        {person.shop_name || 'Mağaza yoxdur'}
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-violet-600 transition-colors">
                    <IconArrowRight size={18} />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  <IconSearch size={24} className="text-gray-400" />
                </div>
                <p>Satıcı tapılmadı</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Page>
  );
};

export default SalespeoplePage;
