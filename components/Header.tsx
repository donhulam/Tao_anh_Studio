import React from 'react';

interface HeaderProps {
    onAboutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAboutClick }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm py-5 border-b border-gray-700 shadow-lg">
        <div className="container mx-auto px-4 relative flex justify-center items-center">
             <button
                onClick={onAboutClick}
                className="absolute left-4 bg-gray-700/80 hover:bg-gray-600/80 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors shadow-md border border-gray-600 hidden sm:block"
                aria-label="Mở giới thiệu về ứng dụng"
            >
                Giới thiệu
            </button>
            <div className="text-center">
                 <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                    Trình Nâng Cấp Ảnh Chân Dung AI
                </h1>
                <p className="text-gray-400 mt-2 text-md">Chất lượng Studio trong tầm tay bạn</p>
            </div>
        </div>
    </header>
  );
};

export default Header;
