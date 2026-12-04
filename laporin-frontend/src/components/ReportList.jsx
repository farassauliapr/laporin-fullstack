import { useState, useMemo, memo } from 'react';
import ReportCard from './ReportCard';
import { useDebounce } from '../hooks/useDebounce';
import { filterReports } from '../utils/reportUtils';

const PAGE_SIZE = 5;

function ReportList({ reports, onViewDetail }) {
  const [searchInput, setSearchInput] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedQuery = useDebounce(searchInput, 300);

  const filteredReports = useMemo(
    () => filterReports(reports, { query: debouncedQuery, status: statusFilter }),
    [reports, debouncedQuery, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filteredReports.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedReports = useMemo(() => {
    const startIndex = (safePage - 1) * PAGE_SIZE;
    return filteredReports.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredReports, safePage]);

  const startItem = filteredReports.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(safePage * PAGE_SIZE, filteredReports.length);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-800">Daftar Laporan Fasilitas Rusak</h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <input
            type="search"
            aria-label="Cari laporan fasilitas"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari lokasi, pelapor, kategori..."
            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-600 w-full sm:w-64"
          />
          <select
            aria-label="Filter status laporan"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-600"
          >
            <option value="Semua">Semua Status</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white border-b border-slate-200 text-sm uppercase tracking-wider text-slate-500">
              <th className="px-6 py-4 font-medium">No</th>
              <th className="px-6 py-4 font-medium">Foto</th>
              <th className="px-6 py-4 font-medium">Ruangan / Lokasi</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="text-slate-700 text-sm divide-y divide-slate-100">
            {paginatedReports.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-slate-400 text-base">
                  {reports.length === 0
                    ? 'Belum ada laporan kerusakan yang terdaftar.'
                    : 'Tidak ada laporan yang sesuai dengan pencarian Anda.'}
                </td>
              </tr>
            ) : (
              paginatedReports.map((item, index) => (
                <ReportCard
                  key={item.id}
                  item={item}
                  index={(safePage - 1) * PAGE_SIZE + index}
                  onViewDetail={onViewDetail}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="px-6 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
        <span>
          Menampilkan <span className="font-semibold text-slate-800">{startItem}&ndash;{endItem}</span> dari{' '}
          <span className="font-semibold text-slate-800">{filteredReports.length}</span> laporan
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-medium cursor-pointer transition-colors"
          >
            &larr; Sebelumnya
          </button>
          <span className="px-2 font-medium text-slate-700">
            Halaman {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-medium cursor-pointer transition-colors"
          >
            Berikutnya &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(ReportList);
