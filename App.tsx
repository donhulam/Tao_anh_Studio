import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ImageDisplay from './components/ImageDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import SettingsPanel from './components/SettingsPanel';
import { generateStudioPortrait } from './services/geminiService';
import { EDIT_PROMPT_CONFIG } from './constants';
import AboutModal from './components/AboutModal';

const App: React.FC = () => {
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
  const [editedText, setEditedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [settings, setSettings] = useState<any>(EDIT_PROMPT_CONFIG);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState<boolean>(false);

  const handleImageSelect = (file: File) => {
    setOriginalImageFile(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setEditedImageUrl(null);
    setEditedText(null);
    setError(null);
  };

  const handleSettingsChange = useCallback((path: string, value: any) => {
    setSettings((prevSettings: any) => {
      const keys = path.split('.');
      const newSettings = JSON.parse(JSON.stringify(prevSettings)); // Deep copy
      let current = newSettings;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
        if (current === undefined) return prevSettings; // Path doesn't exist
      }
      current[keys[keys.length - 1]] = value;
      return newSettings;
    });
  }, []);

  const handleResetSettings = () => {
    setSettings(EDIT_PROMPT_CONFIG);
  };

  const handleEditRequest = useCallback(async () => {
    if (!originalImageFile) {
      setError("Vui lòng chọn một ảnh để bắt đầu.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImageUrl(null);
    setEditedText(null);

    try {
      // Pass the current settings state to the API call
      const result = await generateStudioPortrait(originalImageFile, settings);
      if (result.image) {
        setEditedImageUrl(result.image);
      }
      if (result.text) {
        setEditedText(result.text);
      }
      if (!result.image && !result.text) {
        setError("AI không trả về kết quả hợp lệ. Vui lòng thử lại với ảnh khác.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImageFile, settings]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header onAboutClick={() => setIsAboutModalOpen(true)} />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-gray-800/50 rounded-2xl shadow-2xl p-6 md:p-10 border border-gray-700">
          <p className="text-center text-lg text-gray-400 mb-8">
            Biến ảnh chân dung của bạn thành một tác phẩm studio chuyên nghiệp, sắc nét như chụp từ máy ảnh Canon EOS R5.
          </p>

          <ImageUploader onImageSelect={handleImageSelect} currentImagePreviewUrl={originalImageUrl} />

          <div className="text-center mt-6">
            <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="text-indigo-400 hover:text-indigo-300 transition-colors"
            >
                {isSettingsOpen ? 'Ẩn Cài đặt Nâng cao' : 'Hiển thị Cài đặt Nâng cao'}
            </button>
          </div>
          
          {isSettingsOpen && (
            <SettingsPanel 
                settings={settings}
                onSettingsChange={handleSettingsChange}
                onReset={handleResetSettings}
            />
          )}

          {originalImageUrl && (
            <div className="text-center mt-8">
              <button
                onClick={handleEditRequest}
                disabled={isLoading}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg text-xl transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <LoadingSpinner />
                    <span className="ml-3">Đang xử lý...</span>
                  </div>
                ) : (
                  '✨ Nâng cấp thành ảnh Studio'
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
              <p><strong>Lỗi:</strong> {error}</p>
            </div>
          )}

          {isLoading && !editedImageUrl && (
             <div className="mt-8 text-center text-gray-400">
                <p>AI đang làm việc... Quá trình này có thể mất một vài phút.</p>
                <p>Vui lòng không đóng hoặc làm mới trang.</p>
            </div>
          )}

          {editedImageUrl && (
            <div className="mt-12">
              <h2 className="text-3xl font-bold text-center mb-6 text-indigo-400">Kết quả</h2>
              <ImageDisplay
                originalImage={originalImageUrl!}
                editedImage={editedImageUrl}
                originalFilename={originalImageFile?.name}
              />
            </div>
          )}

          {editedText && (
             <div className="mt-6 p-4 bg-gray-700/50 border border-gray-600 rounded-lg">
                <h3 className="font-semibold text-lg mb-2 text-indigo-300">Ghi chú từ AI:</h3>
                <p className="text-gray-300 whitespace-pre-wrap">{editedText}</p>
            </div>
          )}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Phát triển bởi: Đỗ Như Lâm</p>
      </footer>
      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
    </div>
  );
};

export default App;