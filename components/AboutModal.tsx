import React from 'react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  // Adding a simple keyframe animation for modal entrance via a style tag
  const animationStyle = `
    @keyframes modal-enter-anim {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-modal-enter {
      animation: modal-enter-anim 0.2s ease-out forwards;
    }
  `;

  return (
    <>
      <style>{animationStyle}</style>
      <div
        className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 transition-opacity duration-300"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
      >
        <div
          className="bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 border border-gray-700 relative transform transition-all duration-300 animate-modal-enter"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            aria-label="Đóng"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>

          <h2 id="about-modal-title" className="text-3xl font-bold text-indigo-400 mb-4">
            Giới thiệu Trình Nâng Cấp Ảnh
          </h2>

          <p className="text-gray-300 mb-4">
            Ứng dụng này sử dụng sức mạnh của mô hình AI tiên tiến từ Google (Gemini) để biến những bức ảnh chân dung thông thường của bạn thành các tác phẩm chất lượng studio chuyên nghiệp.
          </p>

          <h3 className="text-xl font-semibold text-indigo-300 mt-6 mb-3">Tính năng chính:</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li><strong>Mô phỏng Máy ảnh Chuyên nghiệp:</strong> Tái tạo phong cách ảnh siêu nét, màu sắc tự nhiên của máy ảnh Canon EOS R5.</li>
            <li><strong>Chỉnh sửa Tinh vi:</strong> Tự động làm mịn da, chỉnh sửa tóc, và cân bằng ánh sáng mà vẫn giữ được nét tự nhiên.</li>
            <li><strong>Tùy chỉnh Nâng cao:</strong> Cung cấp bảng điều khiển cho phép bạn tinh chỉnh mọi thông số, từ ống kính, ánh sáng đến màu nền.</li>
            <li><strong>Bảo toàn Danh tính:</strong> Thuật toán AI được thiết kế để giữ nguyên vẹn các đặc điểm nhận dạng và biểu cảm trên khuôn mặt của bạn.</li>
            <li><strong>Tải xuống Chất lượng cao:</strong> Dễ dàng lưu lại hình ảnh đã được nâng cấp về máy tính của bạn.</li>
          </ul>

           <p className="text-sm text-gray-500 mt-8 text-center">
              Được phát triển bởi Đỗ Như Lâm.
           </p>
        </div>
      </div>
    </>
  );
};

export default AboutModal;
