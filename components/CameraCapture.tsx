import React, { useState, useRef, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    let activeStream: MediaStream | null = null;
    const startCamera = async () => {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          activeStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'user' } 
          });
          setStream(activeStream);
          if (videoRef.current) {
            videoRef.current.srcObject = activeStream;
          }
        } else {
          setError('Trình duyệt của bạn không hỗ trợ API camera.');
        }
      } catch (err) {
        console.error("Lỗi truy cập camera:", err);
        if (err instanceof DOMException && err.name === "NotAllowedError") {
          setError('Bạn đã từ chối quyền truy cập camera. Vui lòng cho phép trong cài đặt trình duyệt.');
        } else {
          setError('Không thể truy cập camera. Vui lòng đảm bảo nó không được sử dụng bởi ứng dụng khác.');
        }
      }
    };

    startCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
        setIsCapturing(true);
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      if (context) {
        // Flip the image horizontally for a mirror effect, which is more intuitive for selfies
        context.translate(canvas.width, 0);
        context.scale(-1, 1);
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const timestamp = new Date().toISOString().replace(/:/g, '-');
            const file = new File([blob], `capture-${timestamp}.png`, { type: 'image/png' });
            onCapture(file);
          } else {
            setError("Không thể tạo ảnh từ camera.");
            setIsCapturing(false);
          }
        }, 'image/png');
      }
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl border border-gray-700 relative flex flex-col items-center p-4">
        <canvas ref={canvasRef} className="hidden"></canvas>

        <div className="w-full relative aspect-video bg-black rounded-lg overflow-hidden">
          {error ? (
             <div className="w-full h-full flex flex-col justify-center items-center text-center text-red-400 p-4">
                <h3 className="text-xl font-bold mb-2">Lỗi Camera</h3>
                <p>{error}</p>
             </div>
          ) : stream ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover transform scale-x-[-1]"
            ></video>
          ) : (
            <div className="w-full h-full flex justify-center items-center">
                <LoadingSpinner />
            </div>
          )}
        </div>
        
        <div className="mt-4 flex items-center justify-center space-x-6 w-full">
            <button
                onClick={onClose}
                disabled={isCapturing}
                className="bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg text-md transition-colors"
                aria-label="Đóng camera"
            >
                Hủy
            </button>
            <button
                onClick={handleCapture}
                disabled={!stream || !!error || isCapturing}
                className="w-20 h-20 bg-white rounded-full border-4 border-gray-400 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-200 ease-in-out hover:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
                aria-label="Chụp ảnh"
            >
                {isCapturing ? <LoadingSpinner /> : <div className="w-16 h-16 bg-white rounded-full border-2 border-gray-900"></div>}
            </button>
            <div className="w-[108px]"></div>
        </div>

      </div>
    </div>
  );
};

export default CameraCapture;
