import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SummaryCards from './components/SummaryCards';
import ReportForm from './components/ReportForm';
import ReportList from './components/ReportList';
import ReportDetail from './components/ReportDetail';
import TechnicianList from './components/TechnicianList';
import AuthPage from './components/AuthPage';

const API_URL = 'http://localhost:3000/laporan';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activePage, setActivePage] = useState('dashboard');
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [showSummary, setShowSummary] = useState(true);
  const [reports, setReports] = useState([]);

  const handleLoginSuccess = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setReports([]);
    setActivePage('dashboard');
  };

  // Helper header otorisasi JWT Bearer
  const getAuthHeaders = (includeJson = false) => ({
    ...(includeJson ? { 'Content-Type': 'application/json' } : {}),
    Authorization: `Bearer ${token}`,
  });

  // Ambil semua data laporan dari PostgreSQL via Backend NestJS
  const fetchReports = async () => {
    if (!token) return;
    try {
      const response = await fetch(API_URL, {
        headers: getAuthHeaders(),
      });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (!response.ok) throw new Error('Gagal mengambil data laporan');
      const data = await response.json();
      setReports(data);
    } catch (error) {
      console.error('Error fetch reports:', error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchReports();
    }
  }, [token]);

  // Tambah laporan baru ke PostgreSQL (POST)
  const handleAddReport = async (newReport) => {
    try {
      const payload = {
        nama: newReport.nama,
        lokasi: newReport.lokasi,
        kategori: newReport.kategori,
        deskripsi: newReport.deskripsi,
        ...(newReport.foto ? { foto: newReport.foto } : {}),
        ...(typeof newReport.isUrgent === 'boolean' ? { isUrgent: newReport.isUrgent } : {}),
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: getAuthHeaders(true),
        body: JSON.stringify(payload),
      });

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (!response.ok) {
        const err = await response.json();
        alert(`Gagal menambah laporan: ${Array.isArray(err.message) ? err.message.join(', ') : err.message}`);
        return;
      }

      const created = await response.json();
      setReports([created, ...reports]);
      setActivePage('dashboard');
    } catch (error) {
      console.error('Error adding report:', error);
      alert('Terjadi kesalahan koneksi ke server backend.');
    }
  };

  // Ubah status laporan di PostgreSQL (PATCH)
  const handleToggleStatus = async (id) => {
    const target = reports.find((r) => r.id === id);
    if (!target) return;

    const nextStatus = target.status === 'Diproses' ? 'Selesai' : 'Diproses';

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: getAuthHeaders(true),
        body: JSON.stringify({ status: nextStatus }),
      });

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (!response.ok) throw new Error('Gagal memperbarui status');

      const updated = await response.json();
      setReports(reports.map((r) => (r.id === id ? updated : r)));
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Gagal mengubah status laporan.');
    }
  };

  // Hapus laporan dari PostgreSQL (DELETE)
  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus laporan ini?')) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (!response.ok) throw new Error('Gagal menghapus laporan');

      setReports(reports.filter((r) => r.id !== id));
      setActivePage('dashboard');
    } catch (error) {
      console.error('Error deleting report:', error);
      alert('Gagal menghapus laporan.');
    }
  };

  // Tampilkan halaman Login/Register jika belum memiliki token JWT
  if (!token) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  const handleViewDetail = (id) => {
    setSelectedReportId(id);
    setActivePage('detail');
  };

  const total = reports.length;
  const diproses = reports.filter((r) => r.status === 'Diproses').length;
  const selesai = reports.filter(
    (r) => r.status === 'Selesai' || r.status === 'Telah Selesai'
  ).length;

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col font-sans antialiased overflow-x-hidden">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={handleLogout}
        user={user}
      />

      <main className="flex-grow px-4 sm:px-6 py-8 max-w-7xl mx-auto w-full">
        {activePage === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Dashboard Pengaduan
                </h1>
                <p className="text-slate-500 mt-1">
                  Selamat datang, <span className="font-semibold text-slate-700">{user?.nama || user?.email}</span> — Pantau status laporan fasilitas kampus terkini.
                </p>
              </div>
              <button
                onClick={() => setShowSummary(!showSummary)}
                className="text-sm bg-slate-200 hover:bg-slate-300 text-slate-700 py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer"
              >
                {showSummary ? 'Sembunyikan Ringkasan' : 'Tampilkan Ringkasan'}
              </button>
            </div>

            {/* Ringkasan Kartu Statistik */}
            <SummaryCards total={total} diproses={diproses} selesai={selesai} show={showSummary} />

            {/* Fitur AJAX / API Teknisi */}
            <TechnicianList />

            {/* Tabel Laporan */}
            <ReportList reports={reports} onViewDetail={handleViewDetail} />
          </div>
        )}

        {activePage === 'form' && (
          <div className="animate-fade-in">
            <ReportForm onAddReport={handleAddReport} />
          </div>
        )}

        {activePage === 'detail' && (
          <div className="animate-fade-in">
            <ReportDetail
              report={reports.find((r) => r.id === selectedReportId)}
              onBack={() => setActivePage('dashboard')}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
            />
          </div>
        )}
      </main>

      <footer className="bg-slate-800 text-slate-400 py-6 text-center mt-auto border-t border-slate-700">
        <p className="text-sm">&copy; 2026 LaporIn - Telkom University</p>
      </footer>
    </div>
  );
}