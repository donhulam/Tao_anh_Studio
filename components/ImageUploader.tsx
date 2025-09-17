import React, { useCallback, useRef, useState } from 'react';
import CameraCapture from './CameraCapture';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  currentImagePreviewUrl: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, currentImagePreviewUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'camera'>('upload');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onImageSelect(event.target.files[0]);
    }
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      onImageSelect(event.dataTransfer.files[0]);
    }
  }, [onImageSelect]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleCapture = (file: File) => {
    onImageSelect(file);
    setIsCameraOpen(false);
    setActiveTab('upload'); // Tự động chuyển tab để hiển thị ảnh xem trước
  };
  
  const tabBaseStyle = "px-6 py-3 font-semibold text-sm rounded-t-lg transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500";
  const activeTabStyle = "bg-gray-800 text-indigo-400";
  const inactiveTabStyle = "bg-gray-900/50 text-gray-400 hover:bg-gray-700/50";

  return (
    <div className="mt-4">
      <input
        type="file"
        id="file-upload"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
      />

      {/* Điều hướng Tab */}
      <div className="flex border-b border-gray-700" role="tablist" aria-label="Phương thức nhập ảnh">
        <button
            onClick={() => setActiveTab('upload')}
            className={`${tabBaseStyle} ${activeTab === 'upload' ? activeTabStyle : inactiveTabStyle}`}
            aria-selected={activeTab === 'upload'}
            role="tab"
            id="upload-tab"
            aria-controls="upload-panel"
        >
            Tải ảnh lên
        </button>
        <button
            onClick={() => setActiveTab('camera')}
            className={`${tabBaseStyle} ${activeTab === 'camera' ? activeTabStyle : inactiveTabStyle}`}
            aria-selected={activeTab === 'camera'}
            role="tab"
            id="camera-tab"
            aria-controls="camera-panel"
        >
            Chụp ảnh
        </button>
      </div>

      {/* Nội dung Tab */}
      <div className="bg-gray-800 rounded-b-lg">
        {activeTab === 'upload' && (
            <div id="upload-panel" role="tabpanel" aria-labelledby="upload-tab">
                <label
                    htmlFor="file-upload"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    className="cursor-pointer flex flex-col items-center justify-center w-full h-64 border-2 border-gray-800 border-dashed hover:bg-gray-700/50 transition-colors rounded-b-lg"
                >
                    {currentImagePreviewUrl ? (
                        <img src={currentImagePreviewUrl} alt="Xem trước ảnh tải lên" className="h-full w-full object-contain p-2" />
                    ) : (
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                            <svg className="w-10 h-10 mb-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                            </svg>
                            <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Nhấn để tải lên</span> hoặc kéo và thả</p>
                            <p className="text-xs text-gray-500">PNG, JPG hoặc WEBP</p>
                        </div>
                    )}
                </label>
            </div>
        )}
        {activeTab === 'camera' && (
            <div id="camera-panel" role="tabpanel" aria-labelledby="camera-tab" className="flex flex-col items-center justify-center w-full h-64 p-4">
                <button
                    type="button"
                    onClick={() => setIsCameraOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 inline-flex items-center"
                    aria-label="Mở camera để chụp ảnh"
                >
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <span>Mở Camera</span>
                </button>
            </div>
        )}
      </div>
      
      {isCameraOpen && (
        <CameraCapture 
          onCapture={handleCapture} 
          onClose={() => setIsCameraOpen(false)}
        />
      )}
    </div>
  );
};

export default ImageUploader;