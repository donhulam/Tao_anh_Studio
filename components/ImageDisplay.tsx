import React from 'react';

interface ImageDisplayProps {
  originalImage: string;
  editedImage: string;
  originalFilename?: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ originalImage, editedImage, originalFilename }) => {

  const getDownloadFilename = () => {
    if (originalFilename) {
      const lastDotIndex = originalFilename.lastIndexOf('.');
      const nameWithoutExtension = lastDotIndex === -1 ? originalFilename : originalFilename.substring(0, lastDotIndex);
      // Giả sử đầu ra luôn là PNG dựa trên cấu hình
      return `${nameWithoutExtension}-nang-cap.png`;
    }
    return 'anh-nang-cap.png';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
      <div className="flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-3 text-gray-400">Ảnh Gốc</h3>
        <div className="w-full aspect-w-3 aspect-h-4 rounded-lg overflow-hidden bg-gray-800 shadow-md">
          <img src={originalImage} alt="Ảnh gốc" className="w-full h-full object-contain" />
        </div>
      </div>
      <div className="flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-3 text-indigo-400">Ảnh Đã Nâng Cấp</h3>
        <div className="w-full aspect-w-3 aspect-h-4 rounded-lg overflow-hidden bg-gray-800 shadow-md border-2 border-indigo-500">
          <img src={editedImage} alt="Ảnh đã chỉnh sửa" className="w-full h-full object-contain" />
        </div>
        <a
          href={editedImage}
          download={getDownloadFilename()}
          className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 inline-flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
          <span>Tải xuống</span>
        </a>
      </div>
    </div>
  );
};

export default ImageDisplay;