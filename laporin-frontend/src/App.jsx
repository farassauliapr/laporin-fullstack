import { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import SummaryCards from './components/SummaryCards';
import ReportList from './components/ReportList';
import TechnicianList from './components/TechnicianList';
import { calculateReportSummary } from './utils/reportUtils';

const AuthPage = lazy(() => import('./components/AuthPage'));
const ReportForm = lazy(() => import('./components/ReportForm'));
const ReportDetail = lazy(() => import('./components/ReportDetail'));

const API_URL = 'http://localhost:3000/laporan';

function PageFallback() {
  return (
    <div className="py-12 text-center text-slate-500 font-medium">
      Memuat tampilan...
    </div>
  );
}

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

  const handleLoginSuccess = useCallback((newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setReports([]);
    setActivePage('dashboard');
  }, []);

  const getAuthHeaders = useCallback(
    (includeJson = false) => ({
      ...(includeJson ? { 'Content-Type': 'application/json' } : {}),
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  // Ambil semua data laporan dari PostgreSQL via Backend NestJS
  useEffect(() => {
    if (!token) return;
    let ignore = false;
    const controller = new AbortController();

    async function loadReports() {
      try {
        const response = await fetch(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (response.status === 401) {
          if (!ignore) handleLogout();
          return;
        }
        if (!response.ok) throw new Error('Gagal mengambil data laporan');
        const data = await response.json();
        if (!ignore) setReports(data);
      } catch (error) {
        if (!ignore && error.name !== 'AbortError') {
          console.error('Error fetch reports:', error);
        }
      }
    }

    loadReports();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [token, handleLogout]);

  // Tambah laporan baru ke PostgreSQL (POST)
  const handleAddReport = useCallback(
    async (newReport) => {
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
          return false;
        }

        if (!response.ok) {
          const err = await response.json();
          alert(`Gagal menambah laporan: ${Array.isArray(err.message) ? err.message.join(', ') : err.message}`);
          return false;
        }

        const created = await response.json();
        setReports((prev) => [created, ...prev]);
        setActivePage('dashboard');
        return true;
      } catch (error) {
        console.error('Error adding report:', error);
        alert('Terjadi kesalahan koneksi ke server backend.');
        return false;
      }
    },
    [getAuthHeaders, handleLogout]
  );

  // Ubah status laporan di PostgreSQL (PATCH)
  const handleToggleStatus = useCallback(
    async (id) => {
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
        setReports((prev) => prev.map((r) => (r.id === id ? updated : r)));
      } catch (error) {
        console.error('Error updating status:', error);
        alert('Gagal mengubah status laporan.');
      }
    },
    [reports, getAuthHeaders, handleLogout]
  );

  // Hapus laporan dari PostgreSQL (DELETE)
  const handleDelete = useCallback(
    async (id) => {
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

        setReports((prev) => prev.filter((r) => r.id !== id));
        setActivePage('dashboard');
      } catch (error) {
        console.error('Error deleting report:', error);
        alert('Gagal menghapus laporan.');
      }
    },
    [getAuthHeaders, handleLogout]
  );

  const handleViewDetail = useCallback((id) => {
    setSelectedReportId(id);
    setActivePage('detail');
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setActivePage('dashboard');
  }, []);

  const handleToggleSummary = useCallback(() => {
    setShowSummary((prev) => !prev);
  }, []);

  const summary = useMemo(() => calculateReportSummary(reports), [reports]);

  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedReportId),
    [reports, selectedReportId]
  );

  // Tampilkan halaman Login/Register jika belum memiliki token JWT
  if (!token) {
    return (
      <Suspense fallback={<PageFallback />}>
        <AuthPage onLoginSuccess={handleLoginSuccess} />
      </Suspense>
    );
  }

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
                onClick={handleToggleSummary}
                className="text-sm bg-slate-200 hover:bg-slate-300 text-slate-700 py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer"
              >
                {showSummary ? 'Sembunyikan Ringkasan' : 'Tampilkan Ringkasan'}
              </button>
            </div>

            {/* Ringkasan Kartu Statistik */}
            <SummaryCards
              total={summary.total}
              diproses={summary.diproses}
              selesai={summary.selesai}
              show={showSummary}
            />

            {/* Fitur AJAX / API Teknisi */}
            <TechnicianList />

            {/* Tabel Laporan */}
            <ReportList reports={reports} onViewDetail={handleViewDetail} />
          </div>
        )}

        {activePage === 'form' && (
          <div className="animate-fade-in">
            <Suspense fallback={<PageFallback />}>
              <ReportForm onAddReport={handleAddReport} />
            </Suspense>
          </div>
        )}

        {activePage === 'detail' && (
          <div className="animate-fade-in">
            <Suspense fallback={<PageFallback />}>
              <ReportDetail
                report={selectedReport}
                onBack={handleBackToDashboard}
                onToggleStatus={handleToggleStatus}
                onDelete={handleDelete}
              />
            </Suspense>
          </div>
        )}
      </main>

      <footer className="bg-slate-800 text-slate-400 py-6 text-center mt-auto border-t border-slate-700">
        <p className="text-sm">&copy; 2026 LaporIn - Telkom University</p>
      </footer>
    </div>
  );
}
