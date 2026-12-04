import { memo } from 'react';
import { getOptimizedPhotoUrl } from '../utils/imageUtils';

function ReportCard({ item, index, onViewDetail }) {
  const isSelesai = item.status === 'Selesai' || item.status === 'Telah Selesai';
  const optimizedFoto = getOptimizedPhotoUrl(item.foto, 128, 70);

  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-6 py-4 font-medium text-slate-900">{index + 1}</td>
      <td className="px-6 py-4">
        {optimizedFoto ? (
          <img
            src={optimizedFoto}
            alt={`Bukti ${item.lokasi}`}
            width="64"
            height="64"
            loading="lazy"
            decoding="async"
            className="w-16 h-16 object-cover rounded-lg border border-slate-200 shadow-sm bg-slate-100"
          />
        ) : (
          <div
            role="img"
            aria-label="Tidak ada foto"
            className="w-16 h-16 rounded-lg border border-slate-200 bg-slate-100 flex items-center justify-center text-slate-400"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </td>
      <td className="px-6 py-4">
        <div className="font-semibold text-slate-800">{item.lokasi}</div>
        <div className="text-xs text-slate-500 mt-0.5">
          {item.kategori} • <span className="font-medium">{item.nama}</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${
          isSelesai ? 'bg-green-100 text-green-700 border-green-200' : 'bg-yellow-100 text-yellow-700 border-yellow-200'
        }`}>
          {item.status}
        </span>
      </td>
      <td className="px-6 py-4 text-center">
        <button
          onClick={() => onViewDetail(item.id)}
          className="text-sm text-red-600 hover:text-red-800 font-semibold transition-colors cursor-pointer"
        >
          Lihat Detail &rarr;
        </button>
      </td>
    </tr>
  );
}

export default memo(ReportCard);
