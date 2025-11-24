import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IconUser, IconPhone, IconBrandWhatsapp, IconBuildingStore, IconTrash, IconDeviceFloppy } from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const SalespersonFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    shop_name: '',
    whatsapp: '',
  });
  const isEditMode = Boolean(id);
  const [initialLoading, setInitialLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    if (isEditMode) {
      setInitialLoading(true);
      api.get(`/api/v1/salespeople/${id}`)
        .then(response => {
          setFormData(response.data.data);
          setInitialLoading(false);
        })
        .catch(err => {
          setError('Satıcı məlumatları gətirilə bilmədi.');
          setInitialLoading(false);
        });
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    const apiCall = isEditMode
      ? api.put(`/api/v1/salespeople/${id}`, formData)
      : api.post('/api/v1/salespeople', formData);

    try {
      await apiCall;
      navigate('/salespeople');
    } catch (err) {
      setError('Əməliyyat uğursuz oldu.');
      console.error(err);
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Bu satıcını silmək istədiyinizə əminsiniz?')) {
      return;
    }
    setDeleting(true);
    try {
      await api.delete(`/api/v1/salespeople/${id}`);
      navigate('/salespeople');
    } catch (err) {
      setError('Silinmə əməliyyatı uğursuz oldu.');
      console.error(err);
      setDeleting(false);
    }
  };

  if (initialLoading) {
    return (
      <Page title={isEditMode ? 'Satıcı Redaktə' : 'Yeni Satıcı'} backButton>
        <div className="space-y-6 animate-pulse">
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              <div className="h-12 bg-gray-200 rounded-xl"></div>
              <div className="h-12 bg-gray-200 rounded-xl"></div>
              <div className="h-12 bg-gray-200 rounded-xl"></div>
              <div className="h-12 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page title={isEditMode ? 'Satıcını Redaktə Et' : 'Yeni Satıcı'} backButton>
      <div className="max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Full Name Input */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 ml-1">Tam Adı</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-violet-600 transition-colors">
                <IconUser size={20} stroke={1.5} />
              </div>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                disabled={submitting || deleting}
                className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Ad və Soyad"
              />
            </div>
          </div>

          {/* Phone Input */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 ml-1">Telefon</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-violet-600 transition-colors">
                <IconPhone size={20} stroke={1.5} />
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={submitting || deleting}
                className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="050 000 00 00"
              />
            </div>
          </div>

          {/* Shop Name Input */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 ml-1">Mağaza Adı</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-violet-600 transition-colors">
                <IconBuildingStore size={20} stroke={1.5} />
              </div>
              <input
                type="text"
                name="shop_name"
                value={formData.shop_name}
                onChange={handleChange}
                disabled={submitting || deleting}
                className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Mağaza adı"
              />
            </div>
          </div>

          {/* WhatsApp Input */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 ml-1">WhatsApp</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-600 transition-colors">
                <IconBrandWhatsapp size={20} stroke={1.5} />
              </div>
              <input
                type="tel"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                disabled={submitting || deleting}
                className="block w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="050 000 00 00"
              />
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-center">
              <span className="mr-2">⚠️</span> {error}
            </div>
          )}

          <div className="pt-4 space-y-3">
            <button
              type="submit"
              disabled={submitting || deleting}
              className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-violet-600 disabled:active:scale-100"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Yadda saxlanılır...
                </>
              ) : (
                <>
                  <IconDeviceFloppy size={20} className="mr-2" />
                  {isEditMode ? 'Yadda Saxla' : 'Satıcı Yarat'}
                </>
              )}
            </button>

            {isEditMode && (
              <button
                type="button"
                onClick={handleDelete}
                disabled={submitting || deleting}
                className="w-full flex items-center justify-center py-3.5 px-4 border border-red-100 rounded-xl text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-50 disabled:active:scale-100"
              >
                {deleting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                    Silinir...
                  </>
                ) : (
                  <>
                    <IconTrash size={20} className="mr-2" />
                    Satıcını Sil
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </Page>
  );
};

export default SalespersonFormPage;
