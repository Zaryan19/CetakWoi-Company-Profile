import React, { useState } from 'react';
import { MapPin, Mail, Clock, MessageCircle, Send, CheckCircle2, AlertCircle, AtSign, Phone, RotateCcw } from 'lucide-react';
import { COMPANY_INFO, SERVICE_CATEGORIES } from '../constants/navigation';
import { generateWaLink } from '../utils/whatsapp';

const INITIAL_FORM = {
  companyName: '',
  productType: 'Packaging & Label',
  quantity: '',
  deadline: '',
  specs: '',
};

export const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | loading | error | success
  const [errors, setErrors] = useState({});
  const [lastWaUrl, setLastWaUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
    }
  };

  const buildFormattedMessage = (data) => {
    const sender = data.companyName.trim() || 'Calon Pelanggan';
    const qty = data.quantity.trim() || 'Belum ditentukan';
    const deadline = data.deadline.trim() || 'Fleksibel';
    const specs = data.specs.trim() || 'Belum ada catatan tambahan';

    return `Halo Admin ${COMPANY_INFO.name}, saya ${sender}.\n\nSaya ingin minta hitungan harga cetak:\n- Produk: ${data.productType}\n- Perkiraan jumlah: ${qty}\n- Target selesai: ${deadline}\n- Catatan / spesifikasi: ${specs}\n\nMohon dibantu cek bahan dan estimasi harganya. Terima kasih.`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    const nextErrors = {};
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Isi nama kamu atau nama usaha terlebih dahulu.';
    }
    if (!form.quantity.trim()) {
      nextErrors.quantity = 'Cantumkan perkiraan jumlah pesanan (contoh: 500 pcs atau 2 m²).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('loading');

    const waUrl = generateWaLink(buildFormattedMessage(form));
    setLastWaUrl(waUrl);

    // Short tactile transition so loading state is clear & prevents double-submit
    window.setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setStatus('success');
    }, 300);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus('idle');
    setLastWaUrl('');
  };

  const directWaUrl = generateWaLink(
    `Halo Admin ${COMPANY_INFO.name}, saya ingin konsultasi kebutuhan cetak.`
  );

  const isFormEmpty =
    !form.companyName.trim() && !form.quantity.trim() && !form.deadline.trim() && !form.specs.trim();

  return (
    <div className="w-full bg-white text-[#334155]">

      {/* 1. Compact Navy Hero */}
      <section className="bg-[#0F172A] text-white border-b border-[#1E293B] py-10 sm:py-12 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
              KONTAK &amp; PERMINTAAN HARGA
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold tracking-[-0.025em] leading-[1.12] text-white">
              Kirim spesifikasi cetakmu, kami bantu hitungkan harganya.
            </h1>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
              Bisa langsung chat admin lewat WhatsApp, isi formulir permintaan harga di bawah, atau datang ke workshop Pulogadung untuk melihat contoh bahan.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Inquiry Form + Fast-Track WhatsApp & Workshop Details */}
      <section className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

            {/* Left 7 Cols: Quote Form (All 4 Async States: empty, error, loading, success) */}
            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-[6px] p-5 sm:p-6">
              {status === 'success' ? (
                <div className="py-6 space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h2 className="text-lg font-bold text-[#0F172A]">
                        Draf permintaan harga siap di WhatsApp
                      </h2>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        Tab WhatsApp dengan detail pesananmu sudah dibuka. Jika belum terbuka otomatis, klik tombol di bawah untuk melanjutkan chat ke admin {COMPANY_INFO.name}.
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-4 text-xs font-mono text-[#0F172A] whitespace-pre-wrap leading-relaxed">
                    {buildFormattedMessage(form)}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={lastWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Buka WhatsApp Lagi</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 h-11 px-4 bg-white text-[#0F172A] text-sm font-medium rounded-[6px] border border-[#E2E8F0] hover:border-[#0F172A] transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Kirim Permintaan Lain</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1 border-b border-[#E2E8F0] pb-4">
                    <h2 className="text-lg font-bold text-[#0F172A]">
                      Form Permintaan Harga
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[#64748B]">
                      Isi detail singkat di bawah, nanti pesan otomatis tersusun rapi untuk dikirim ke WhatsApp admin.
                    </p>
                  </div>

                  {/* Error Banner */}
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-[6px] bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>Mohon lengkapi kolom wajib yang ditandai merah di bawah sebelum mengirim.</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="companyName" className="text-xs font-semibold text-[#0F172A] block">
                      Nama / Nama Usaha <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      name="companyName"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="Nama kamu atau nama usaha"
                      aria-invalid={Boolean(errors.companyName)}
                      className={`w-full h-11 bg-[#F8FAFC] border rounded-[6px] px-3.5 text-base text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:bg-white transition-colors ${
                        errors.companyName
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#E2E8F0] focus:border-[#0F172A]'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="text-xs text-red-600">{errors.companyName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="productType" className="text-xs font-semibold text-[#0F172A] block">
                        Kategori Produk
                      </label>
                      <select
                        id="productType"
                        name="productType"
                        value={form.productType}
                        onChange={handleChange}
                        className="w-full h-11 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] px-3.5 text-base text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#0F172A] transition-colors"
                      >
                        {SERVICE_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                        <option value="Produk Khusus / Lainnya">Produk Khusus / Lainnya</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="quantity" className="text-xs font-semibold text-[#0F172A] block">
                        Perkiraan Jumlah <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="quantity"
                        type="text"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="Contoh: 500 pcs / 2 m²"
                        aria-invalid={Boolean(errors.quantity)}
                        className={`w-full h-11 bg-[#F8FAFC] border rounded-[6px] px-3.5 text-base text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:bg-white transition-colors ${
                          errors.quantity
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#E2E8F0] focus:border-[#0F172A]'
                        }`}
                      />
                      {errors.quantity && (
                        <p className="text-xs text-red-600">{errors.quantity}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="deadline" className="text-xs font-semibold text-[#0F172A] block">
                      Target Tanggal Selesai (Opsional)
                    </label>
                    <input
                      id="deadline"
                      type="text"
                      name="deadline"
                      value={form.deadline}
                      onChange={handleChange}
                      placeholder="Contoh: 15 Mei / minggu depan"
                      className="w-full h-11 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] px-3.5 text-base text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#0F172A] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="specs" className="text-xs font-semibold text-[#0F172A] block">
                      Catatan Spesifikasi (Ukuran, Bahan, Finishing)
                    </label>
                    <textarea
                      id="specs"
                      name="specs"
                      rows={3}
                      value={form.specs}
                      onChange={handleChange}
                      placeholder="Contoh: Ukuran 18x12x6 cm, Ivory 300 gsm laminasi doff, sudah ada file PDF"
                      className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] px-3.5 py-2.5 text-base text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:bg-white focus:border-[#0F172A] transition-colors resize-none"
                    />
                  </div>

                  {/* Empty/Live Helper State */}
                  <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3.5 text-xs text-[#64748B]">
                    {isFormEmpty ? (
                      <span>
                        Belum yakin soal bahan atau ukuran? Isi nama dan perkiraan jumlah dulu, detail lainnya bisa didiskusikan langsung di WhatsApp.
                      </span>
                    ) : (
                      <div className="space-y-1">
                        <span className="font-semibold text-[#0F172A] block">Pratinjau pesan:</span>
                        <p className="font-mono text-[11px] text-[#334155] whitespace-pre-line">
                          {buildFormattedMessage(form)}
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full h-11 bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform,opacity] duration-150 inline-flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {status === 'loading'
                        ? 'Menyiapkan pesan WhatsApp...'
                        : 'Kirim Permintaan Harga via WhatsApp'}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right 5 Cols: Fast-Track WhatsApp Card + Workshop Info */}
            <div className="lg:col-span-5 space-y-5">

              {/* Fast-Track WhatsApp Admin Card */}
              <div className="bg-[#0F172A] text-white rounded-[6px] border border-[#1E293B] p-5 space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    Respon Cepat Admin
                  </span>
                  <h2 className="text-lg font-bold text-white">
                    Mau langsung kirim file lewat WhatsApp?
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#CBD5E1] leading-relaxed">
                    Kalau desainmu sudah siap dalam format PDF, AI, CDR, atau JPG resolusi tinggi, langsung chat admin untuk cek file dan hitungan harga.
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-mono font-semibold text-white">
                    <Phone className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                    <span>{COMPANY_INFO.whatsappDisplay}</span>
                  </div>
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA580C] active:scale-[0.98] text-white text-sm font-semibold rounded-[6px] transition-[background-color,transform] duration-150"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Admin Sekarang</span>
                  </a>
                </div>
              </div>

              {/* Workshop Info Card */}
              <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 space-y-4 text-xs sm:text-[13px]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A] pb-2.5 border-b border-[#E2E8F0]">
                  Workshop &amp; Kontak Lainnya
                </h3>

                <div className="space-y-3.5 text-[#334155]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="block text-[#0F172A] font-semibold">Alamat Workshop</strong>
                      <span>{COMPANY_INFO.address}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="block text-[#0F172A] font-semibold">Jam Operasional</strong>
                      <span>{COMPANY_INFO.workingHours}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="block text-[#0F172A] font-semibold">Email Penawaran</strong>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#0F172A] hover:underline">
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <AtSign className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong className="block text-[#0F172A] font-semibold">Instagram</strong>
                      <span>{COMPANY_INFO.instagram}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. Workshop Location Map */}
      <section aria-labelledby="map-heading" className="bg-white py-10 lg:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 id="map-heading" className="text-lg sm:text-xl font-bold text-[#0F172A]">
                Lokasi Workshop Pulogadung
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Kunjungan cek bahan atau ambil pesanan bisa dilakukan di jam operasional.
              </p>
            </div>
            <span className="text-xs font-mono text-[#64748B]">
              {COMPANY_INFO.city} · {COMPANY_INFO.operatingArea}
            </span>
          </div>

          <div className="border border-[#E2E8F0] rounded-[6px] overflow-hidden bg-[#F8FAFC] h-[340px] sm:h-[380px]">
            <iframe
              title={`Peta Lokasi Workshop ${COMPANY_INFO.name} di Kawasan Industri Pulogadung`}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15865.819326265007!2d106.90226315!3d-6.1969246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4bce22896bb%3A0xa646274b7cb60086!2sPulogadung%20Industrial%20Estate!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
