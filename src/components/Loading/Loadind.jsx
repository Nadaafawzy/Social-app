import { faShareNodes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Loading() {
    return (
        <div className="fixed inset-0 bg-linear-to-br from-blue-50 via-white to-blue-100 flex flex-col items-center justify-center z-50">
            {/* Animated Logo Container */}
            <div className="relative">
                {/* Pulsing ring animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border-4 border-blue-200 animate-ping opacity-20"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-4 border-blue-300 animate-ping opacity-30 animation-delay-200"></div>
                </div>

                {/* Main logo */}
                <div className="relative w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center animate-pulse">
                    <FontAwesomeIcon
                        icon={faShareNodes}
                        className="text-4xl text-blue-500 animate-spin-slow"
                    />
                </div>
            </div>

            {/* Brand name */}
            <div className="mt-8 text-center">
                <h1 className="text-2xl font-bold text-gray-800">
                    <span className="text-blue-500">Social</span> Hub
                </h1>
                <p className="text-gray-500 mt-2 text-sm">Connecting people everywhere</p>
            </div>

            {/* Loading dots */}
            <div className="flex gap-2 mt-8">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-3 h-3 bg-blue-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>

            {/* Custom styles for animations */}
            <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
        </div>
    );
}
