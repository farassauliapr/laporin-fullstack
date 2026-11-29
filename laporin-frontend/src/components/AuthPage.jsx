
import { useState } from 'react';

export default function AuthPage({ onLoginSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const endpoint = isRegister
      ? 'http://localhost:3000/auth/register'
      : 'http://localhost:3000/auth/login';

    const payload = isRegister
      ? { nama, email, password }
      : { email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(
            'Terlalu banyak percobaan login! Coba lagi dalam 1 menit (429 Too Many Requests).'
          );
        }

        const msg = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message;

        throw new Error(msg || 'Terjadi kesalahan autentikasi');
      }

      if (isRegister) {
        setSuccessMsg(
          'Registrasi berhasil! Silakan login dengan akun Anda.'
        );
        setIsRegister(false);
        setPassword('');
      } else {
        localStorage.setItem('token', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.user));

        onLoginSuccess(data.accessToken, data.user);
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-red-50 flex items-center justify-center p-5 sm:p-8">

      {/* Main Card */}
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">

        {/* Header Banner */}
        <div className="bg-gradient-to-r from-red-800 to-slate-900 px-8 py-9 sm:py-10 text-center text-white">

          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 mb-4">
            <svg
              className="w-9 h-9 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-wide">
            LaporIn
          </h1>

          <p className="text-base text-slate-200 mt-2">
            {isRegister
              ? 'Buat akun baru untuk melaporkan fasilitas kampus'
              : 'Masuk untuk mengakses dashboard pengaduan'}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-8 sm:p-10">

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-base">
              {error}
            </div>
          )}

          {/* Success Message */}
          {successMsg && (
            <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-base">
              {successMsg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Nama Lengkap */}
            {isRegister && (
              <div>
                <label className="block text-base font-semibold text-slate-700 mb-2">
                  Nama Lengkap
                </label>

                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-600 text-base transition-all"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-base font-semibold text-slate-700 mb-2">
                Email
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-600 text-base transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-base font-semibold text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-5 py-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-600 text-base transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 mt-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Memproses...'
                : isRegister
                  ? 'Daftar Akun'
                  : 'Masuk'}
            </button>
          </form>

          {/* Switch Login / Register */}
          <div className="mt-8 text-center text-base text-slate-600">
            {isRegister
              ? 'Sudah punya akun?'
              : 'Belum punya akun?'}{' '}

            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError('');
                setSuccessMsg('');
              }}
              className="text-red-600 font-semibold hover:text-red-800 hover:underline cursor-pointer transition-colors"
            >
              {isRegister
                ? 'Login di sini'
                : 'Daftar sekarang'}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
