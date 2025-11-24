import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  IconUser, IconCalendar, IconClipboardList, IconNote,
  IconPlus, IconTrash, IconBox, IconHash, IconCurrencyManat,
  IconPercentage, IconDeviceFloppy, IconCheck
} from '@tabler/icons-react';
import api from '../api/api';
import Page from '../components/ui/Page';
import Spinner from '../components/ui/Spinner';

const OrderFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_id: '',
    order_date: new Date().toISOString().split('T')[0],
    status: 'pending',
    notes: '',
    items: [],
  });
  const [customers, setCustomers] = useState([]);
  const [salespeople, setSalespeople] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const isEditMode = Boolean(id);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setInitialLoading(true);
        const [custRes, salesRes] = await Promise.all([
          api.get('/api/v1/customers'),
          api.get('/api/v1/salespeople'),
        ]);
        setCustomers(custRes.data.data);
        setSalespeople(salesRes.data.data);

        if (isEditMode) {
          const orderRes = await api.get(`/api/v1/orders/${id}`);
          const orderData = orderRes.data.data;
          setFormData({
            ...orderData,
            order_date: new Date(orderData.order_date).toISOString().split('T')[0],
            items: orderData.items || [],
          });
        }
      } catch (err) {
        setError('Məlumatlar gətirilərkən xəta baş verdi.');
        console.error(err);
      } finally {
        setInitialLoading(false);
      }
    };
    fetchData();
  }, [id, isEditMode]);

  const handleConfirm = async () => {
    if (!id) return;
    try {
      setIsConverting(true);
      const res = await api.post(`/api/v1/orders/${id}/convert-to-sale`);
      const msg = res?.data?.message || 'Sifariş uğurla satışa çevrildi.';
      setToastMessage(msg);
      setTimeout(() => setToastMessage(''), 3000);
      const orderRes = await api.get(`/api/v1/orders/${id}`);
      const orderData = orderRes.data.data;
      setFormData(prev => ({
        ...prev,
        ...orderData,
        order_date: new Date(orderData.order_date).toISOString().split('T')[0],
        items: orderData.items || [],
      }));
    } catch (err) {
      setError('Təsdiqləmə zamanı xəta baş verdi.');
      console.error(err);
    } finally {
      setIsConverting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, e) => {
    const { name, value } = e.target;
    const items = [...formData.items];
    items[index] = { ...items[index], [name]: value };
    setFormData(prev => ({ ...prev, items }));
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [
        ...prev.items,
        { product_name: '', quantity: 1, unit_price: '', discount: '', salesperson_id: '' },
      ],
    }));
  };

  const removeItem = (index) => {
    const items = formData.items.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, items }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const dataToSubmit = {
      ...formData,
      items: formData.items.map(item => ({
        ...item,
        quantity: parseFloat(item.quantity) || 0,
        unit_price: parseFloat(item.unit_price) || 0,
        discount: parseFloat(item.discount) || 0,
      }))
    };

    const apiCall = isEditMode
      ? api.put(`/api/v1/orders/${id}`, dataToSubmit)
      : api.post('/api/v1/orders', (({ order_id, ...rest }) => rest)(dataToSubmit));

    try {
      await apiCall;
      navigate('/orders');
    } catch (err) {
      setError('Əməliyyat uğursuz oldu. Daxil edilən məlumatları yoxlayın.');
      console.error(err);
      setSubmitting(false);
    }
  };

  if (initialLoading) {
    return (
      <Page title={isEditMode ? 'Sifarişi Redaktə Et' : 'Yeni Sifariş'} backButton>
        <div className="space-y-8 pb-24 animate-pulse">
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              <div className="h-12 bg-gray-200 rounded-xl"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-12 bg-gray-200 rounded-xl"></div>
                <div className="h-12 bg-gray-200 rounded-xl"></div>
              </div>
              <div className="h-20 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-gray-100">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              <div className="h-32 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <Page
      title={isEditMode ? 'Sifarişi Redaktə Et' : 'Yeni Sifariş'}
      backButton
      headerAction={
        isEditMode && formData.status === 'pending' ? (
          <button
            onClick={handleConfirm}
            disabled={isConverting}
            className="flex items-center justify-center px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-medium shadow-sm shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-all"
          >
            {isConverting ? <Spinner size="sm" color="white" /> : (
              <>
                <IconCheck size={18} className="mr-1.5" />
                Təsdiqlə
              </>
            )}
          </button>
        ) : null
      }
    >
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center animate-fade-in-down">
          <IconCheck size={20} className="mr-2" />
          {toastMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 pb-24">

        {/* General Info Card */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
            <IconClipboardList size={18} className="mr-2 text-amber-500" />
            Əsas Məlumatlar
          </h2>

          <div className="space-y-4">
            {/* Customer Select */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-500 ml-1">Müştəri</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <IconUser size={18} stroke={1.5} />
                </div>
                <select
                  name="customer_id"
                  value={formData.customer_id}
                  onChange={handleChange}
                  required
                  className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                >
                  <option value="">Müştəri seçin...</option>
                  {customers.map(c => <option key={c.customer_id} value={c.customer_id}>{c.full_name}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Date Input */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 ml-1">Tarix</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <IconCalendar size={18} stroke={1.5} />
                  </div>
                  <input
                    type="date"
                    name="order_date"
                    value={formData.order_date}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
              </div>

              {/* Status Select */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 ml-1">Status</label>
                <div className="relative">
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                    className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                  >
                    <option value="pending">Gözləmədə</option>
                    <option value="confirmed">Təsdiqlənib</option>
                    <option value="cancelled">Ləğv edilib</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-500 ml-1">Qeydlər</label>
              <div className="relative">
                <div className="absolute top-3 left-3 pointer-events-none text-gray-400">
                  <IconNote size={18} stroke={1.5} />
                </div>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="2"
                  className="block w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all resize-none"
                  placeholder="Əlavə qeydlər..."
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center">
              <IconBox size={18} className="mr-2 text-amber-500" />
              Məhsullar
            </h2>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
              {formData.items.length} məhsul
            </span>
          </div>

          {formData.items.map((item, index) => (
            <div key={index} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative group transition-all hover:border-amber-200">
              <button
                type="button"
                onClick={() => removeItem(index)}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-50 text-red-500 rounded-full flex items-center justify-center shadow-sm border border-red-100 hover:bg-red-100 transition-colors z-10"
              >
                <IconTrash size={16} />
              </button>

              <div className="space-y-4">
                {/* Product Name */}
                <div>
                  <label className="text-xs font-medium text-gray-500 ml-1 mb-1 block">Məhsul Adı</label>
                  <input
                    type="text"
                    placeholder="Məhsulun adını daxil edin"
                    name="product_name"
                    value={item.product_name}
                    onChange={(e) => handleItemChange(index, e)}
                    required
                    className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium"
                  />
                </div>

                {/* Quantity & Price Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 ml-1 mb-1 block">Miqdar</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <IconHash size={16} stroke={1.5} />
                      </div>
                      <input
                        type="number"
                        placeholder="0"
                        name="quantity"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(index, e)}
                        required
                        className="block w-full pl-9 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 ml-1 mb-1 block">Qiymət</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <IconCurrencyManat size={16} stroke={1.5} />
                      </div>
                      <input
                        type="number"
                        placeholder="0.00"
                        name="unit_price"
                        value={item.unit_price}
                        onChange={(e) => handleItemChange(index, e)}
                        required
                        className="block w-full pl-9 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Discount & Salesperson Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 ml-1 mb-1 block">Endirim (%)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <IconPercentage size={16} stroke={1.5} />
                      </div>
                      <input
                        type="number"
                        placeholder="0"
                        name="discount"
                        value={item.discount}
                        onChange={(e) => handleItemChange(index, e)}
                        className="block w-full pl-9 pr-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 ml-1 mb-1 block">Satıcı</label>
                    <select
                      name="salesperson_id"
                      value={item.salesperson_id}
                      onChange={(e) => handleItemChange(index, e)}
                      required
                      className="block w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none text-sm"
                    >
                      <option value="">Seçin...</option>
                      {salespeople.map(s => <option key={s.salesperson_id} value={s.salesperson_id}>{s.full_name}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addItem}
            className="w-full py-4 border-2 border-dashed border-amber-200 rounded-2xl text-amber-600 font-medium hover:bg-amber-50 hover:border-amber-300 transition-all flex items-center justify-center active:scale-[0.99]"
          >
            <IconPlus size={20} className="mr-2" />
            Yeni Məhsul Əlavə Et
          </button>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
          <div className="max-w-3xl mx-auto">
            <button
              type="submit"
              disabled={submitting || isConverting}
              className="w-full flex items-center justify-center py-3.5 px-4 bg-amber-600 text-white rounded-xl font-semibold shadow-lg shadow-amber-200 hover:bg-amber-700 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-amber-600 disabled:active:scale-100"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Yadda saxlanılır...
                </>
              ) : (
                <>
                  <IconDeviceFloppy size={20} className="mr-2" />
                  {isEditMode ? 'Yadda Saxla' : 'Sifarişi Tamamla'}
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </Page>
  );
};

export default OrderFormPage;
