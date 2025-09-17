import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove the data:mime/type;base64, prefix
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};

export async function generateStudioPortrait(
  imageFile: File,
  settings: any // Accept dynamic settings object
): Promise<{ image: string | null; text: string | null }> {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const base64ImageData = await fileToBase64(imageFile);
    // Use the dynamic settings object to create the prompt
    const textPrompt = JSON.stringify(settings, null, 2);

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: imageFile.type,
            },
          },
          {
            text: `Dựa trên các hướng dẫn chi tiết trong JSON sau đây, hãy chỉnh sửa ảnh được cung cấp:\n\n${textPrompt}`,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let editedImage: string | null = null;
    let editedText: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          editedImage = `data:${mimeType};base64,${base64ImageBytes}`;
        } else if (part.text) {
          editedText = part.text;
        }
      }
    }

    return { image: editedImage, text: editedText };

  } catch (error) {
    console.error("Lỗi khi gọi Gemini API:", error);
    if (error instanceof Error) {
      // Truyền thông báo lỗi thực tế từ API để giúp chẩn đoán các vấn đề triển khai.
      throw new Error(`Lỗi từ AI: ${error.message}`);
    }
    throw new Error("Không thể xử lý ảnh. Đã xảy ra lỗi không xác định từ API.");
  }
}