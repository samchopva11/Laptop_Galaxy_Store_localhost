import { Loader2 } from 'lucide-react';
import { useLoading } from '../context/LoadingContext';

const LoadingOverlay = () => {
  const { isProcessing } = useLoading();

  if (!isProcessing) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Backdrop */}
      <div className="absolute inset-0 bg-[#020111]/80 backdrop-blur-md animate-in fade-in duration-300">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      {/* Content Container */}
      <div className="relative flex flex-col items-center gap-6 animate-in zoom-in-95 duration-300">
        <div className="relative">
          {/* Main Spinner */}
          <Loader2 className="w-20 h-20 text-[var(--color-neon-blue)] animate-spin" strokeWidth={1.5} />
          
          {/* Outer Ring Animation */}
          <div className="absolute inset-0 rounded-full border-2 border-[var(--color-neon-purple)]/20 scale-150 animate-ping opacity-20"></div>
          
          {/* Glowing Aura */}
          <div className="absolute inset-0 bg-[var(--color-neon-blue)] blur-3xl opacity-20"></div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h2 className="text-2xl font-black tracking-tighter uppercase text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            Đang Xử Lý Dữ Liệu
          </h2>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[var(--color-neon-blue)] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-1.5 h-1.5 bg-[var(--color-neon-purple)] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce"></span>
          </div>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mt-2">
            Hệ thống đang đồng bộ với cơ sở dữ liệu Galaxy
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
