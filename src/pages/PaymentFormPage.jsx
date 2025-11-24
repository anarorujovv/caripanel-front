import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  IconUser, IconCalendar, IconCurrencyManat, IconNote,
  IconShieldCheck, IconReceipt, IconShare, IconCheck, IconX
} from '@tabler/icons-react';
import html2canvas from 'html2canvas';
import api from '../api/api';
import Page from '../components/ui/Page';

const PaymentFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const receiptRef = useRef(null);

  const [formData, setFormData] = useState({
    customer_id: '',
    sale_id: null,
    payment_date: new Date().toISOString().split('T')[0],
    amount: '',
    notes: '',
  });

  const [customers, setCustomers] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState(null);

  const isEditMode = Boolean(id);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setInitialLoading(true);
        const custRes = await api.get('/api/v1/customers');
        setCustomers(custRes.data.data);

        if (isEditMode) {
          const paymentRes = await api.get(`/api/v1/payments/${id}`);
          const paymentData = paymentRes.data.data;
          setFormData({
            ...paymentData,
            payment_date: new Date(paymentData.payment_date).toISOString().split('T')[0],
          });
        }
      } catch (err) {
        setError('Məlumatlar gətirilə bilmədi.');
        console.error(err);
      } finally {
        setInitialLoading(false);
      }
    };
    fetchData();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const dataToSubmit = {
      ...formData,
      sale_id: formData.sale_id === '' || formData.sale_id === null ? null : Number(formData.sale_id),
      amount: parseFloat(formData.amount)
    };

    const apiCall = isEditMode
      ? api.put(`/api/v1/payments/${id}`, dataToSubmit)
      : api.post('/api/v1/payments', dataToSubmit);

    try {
      const response = await apiCall;
      const selectedCustomer = customers.find(c => c.customer_id === parseInt(formData.customer_id));

      // Prepare receipt data
      setReceiptData({
        payment_id: response.data.data?.payment_id || id,
        customer_name: selectedCustomer?.full_name || 'N/A',
        amount: formData.amount,
        payment_date: formData.payment_date,
        notes: formData.notes,
        created_at: new Date().toISOString(),
      });

      setShowReceipt(true);
    } catch (err) {
      setError('Əməliyyat uğursuz oldu. Məlumatları yoxlayın.');
      console.error(err);
      setSubmitting(false);
    }
  };

  const handleShareReceipt = async () => {
    if (!receiptRef.current) return;

    try {
      // Create a clean clone without SVG elements
      const receiptElement = receiptRef.current;
      const clone = receiptElement.cloneNode(true);

      // Remove all SVG elements from clone
      const svgs = clone.querySelectorAll('svg');
      svgs.forEach(svg => svg.remove());

      // Create a temporary container
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.top = '0';
      tempContainer.style.background = 'white';
      tempContainer.appendChild(clone);
      document.body.appendChild(tempContainer);

      const canvas = await html2canvas(clone, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true,
      });

      // Remove temporary container
      document.body.removeChild(tempContainer);

      canvas.toBlob(async (blob) => {
        const file = new File([blob], 'odeme-qebzi.png', { type: 'image/png' });

        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'Ödəniş Qəbzi',
            text: `${receiptData.customer_name} - ${receiptData.amount} AZN`,
          });
        } else {
          // Fallback: download
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'odeme-qebzi.png';
          link.click();
          URL.revokeObjectURL(url);
        }
      });
    } catch (err) {
      console.error('Paylaşma xətası:', err);
      alert('Paylaşma zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.');
    }
  };

  const closeReceipt = () => {
    setShowReceipt(false);
    navigate('/payments');
  };

  if (initialLoading) {
    return (
      <Page title="Ödəniş" backButton>
        <div className="max-w-2xl mx-auto">
          <div className="mb-6 flex items-center justify-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div className="space-y-6 animate-pulse">
            <div className="bg-white p-6 rounded-2xl border-2 border-gray-200">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                <div className="flex-1">
                  <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
              <div className="space-y-5">
                <div className="h-14 bg-gray-200 rounded-xl"></div>
                <div className="h-24 bg-gray-200 rounded-xl"></div>
                <div className="h-14 bg-gray-200 rounded-xl"></div>
                <div className="h-20 bg-gray-200 rounded-xl"></div>
              </div>
            </div>
            <div className="h-14 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </Page>
    );
  }

  return (
    <>
      <Page title={isEditMode ? 'Ödənişi Redaktə Et' : 'Yeni Ödəniş'} backButton>
        <div className="max-w-2xl mx-auto px-3">
          {/* Security Badge */}
          <div className="mb-4 flex items-center justify-center gap-2 text-xs text-gray-600">
            <IconShieldCheck size={16} className="text-green-600" />
            <span className="font-medium">Təhlükəsiz Ödəniş Sistemi</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 pb-20">
            {/* Payment Form Card */}
            <div className="bg-white p-4 rounded-xl border-2 border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-200">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <IconReceipt size={20} className="text-white" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900">Ödəniş Məlumatları</h2>
                  <p className="text-xs text-gray-500">Sahələri doldurun</p>
                </div>
              </div>

              <div className="space-y-4">
                {/* Customer Select */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Müştəri <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <IconUser size={18} stroke={1.5} />
                    </div>
                    <select
                      name="customer_id"
                      value={formData.customer_id}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      className="block w-full pl-10 pr-3 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <option value="">Müştəri seçin...</option>
                      {customers.map(c => (
                        <option key={c.customer_id} value={c.customer_id}>
                          {c.full_name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Amount Input - Large and Prominent */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-3 rounded-lg border-2 border-green-200">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Ödəniş Məbləği <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-green-600">
                      <IconCurrencyManat size={24} stroke={2} />
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      placeholder="0.00"
                      className="block w-full pl-11 pr-3 py-3 bg-white border-2 border-green-300 rounded-lg text-gray-900 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1.5 ml-0.5">Məbləği AZN olaraq daxil edin</p>
                </div>

                {/* Date Input */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Ödəniş Tarixi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <IconCalendar size={18} stroke={1.5} />
                    </div>
                    <input
                      type="date"
                      name="payment_date"
                      value={formData.payment_date}
                      onChange={handleChange}
                      required
                      disabled={submitting}
                      className="block w-full pl-10 pr-3 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-lg text-gray-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Qeydlər
                  </label>
                  <div className="relative">
                    <div className="absolute top-2.5 left-3 pointer-events-none text-gray-400">
                      <IconNote size={18} stroke={1.5} />
                    </div>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      disabled={submitting}
                      rows="2"
                      placeholder="Əlavə qeydlər..."
                      className="block w-full pl-10 pr-3 py-2.5 bg-gray-50 border-2 border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border-2 border-red-200 text-red-700 text-sm font-medium text-center">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-gray-200 shadow-lg">
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center py-3 px-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-bold text-base shadow-lg shadow-green-200 hover:shadow-xl hover:from-green-700 hover:to-emerald-700 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:from-green-600 disabled:hover:to-emerald-600"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Ödəniş həyata keçirilir...
                  </>
                ) : (
                  <>
                    <IconCheck size={20} className="mr-2" />
                    {isEditMode ? 'Ödənişi Yenilə' : 'Ödənişi Təsdiqlə'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </Page>

      {/* Receipt Modal */}
      {showReceipt && receiptData && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-3 animate-fade-in">
          <div className="bg-white rounded-xl max-w-sm w-full shadow-2xl animate-scale-in">
            {/* Modal Header */}
            <div className="p-3 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-gray-900">Ödəniş Qəbzi</h3>
              <button
                onClick={closeReceipt}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <IconX size={18} />
              </button>
            </div>

            {/* Receipt Content */}
            <div className="p-4">
              <div
                ref={receiptRef}
                style={{
                  backgroundColor: '#ffffff',
                  padding: '16px',
                  borderRadius: '8px',
                  border: '2px dashed #d1d5db',
                }}
              >
                {/* Receipt Header */}
                <div style={{ textAlign: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '2px solid #e5e7eb' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    borderRadius: '50%',
                    margin: '0 auto 8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <div style={{ color: '#ffffff', fontSize: '28px', fontWeight: 'bold' }}>✓</div>
                  </div>
                  <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', marginBottom: '2px' }}>
                    ÖDƏNIŞ QƏBZI
                  </h2>
                  <p style={{ fontSize: '12px', color: '#6b7280' }}>CariPanel</p>
                </div>

                {/* Receipt Details */}
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f3f4f6' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>Qəbz №:</span>
                    <span style={{ fontWeight: 'bold', color: '#111827', fontSize: '13px' }}>#{receiptData.payment_id}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f3f4f6' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>Müştəri:</span>
                    <span style={{ fontWeight: 'bold', color: '#111827', fontSize: '13px' }}>{receiptData.customer_name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f3f4f6' }}>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>Tarix:</span>
                    <span style={{ fontWeight: 'bold', color: '#111827', fontSize: '13px' }}>
                      {new Date(receiptData.payment_date).toLocaleDateString('az-AZ')}
                    </span>
                  </div>
                  {receiptData.notes && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '6px 0', borderBottom: '1px solid #f3f4f6' }}>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>Qeyd:</span>
                      <span style={{ fontWeight: '500', color: '#111827', textAlign: 'right', maxWidth: '60%', fontSize: '12px' }}>
                        {receiptData.notes}
                      </span>
                    </div>
                  )}
                </div>

                {/* Total Amount */}
                <div style={{
                  background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '2px solid #86efac'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>MƏBLƏĞ:</span>
                    <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#047857' }}>
                      {parseFloat(receiptData.amount).toFixed(2)} ₼
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '2px solid #e5e7eb', textAlign: 'center' }}>
                  <p style={{ fontSize: '10px', color: '#6b7280' }}>
                    {new Date(receiptData.created_at).toLocaleString('az-AZ')}
                  </p>
                  <p style={{ fontSize: '10px', color: '#9ca3af', marginTop: '2px' }}>
                    Bu qəbz elektron şəkildə yaradılmışdır
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-3 border-t border-gray-200 flex gap-2">
              <button
                onClick={handleShareReceipt}
                className="flex-1 flex items-center justify-center py-2.5 px-3 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 active:scale-95 transition-all"
              >
                <IconShare size={18} className="mr-1.5" />
                Paylaş
              </button>
              <button
                onClick={closeReceipt}
                className="flex-1 flex items-center justify-center py-2.5 px-3 bg-gray-100 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-200 active:scale-95 transition-all"
              >
                Bağla
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentFormPage;
