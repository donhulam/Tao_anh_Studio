import React from 'react';
import Accordion from './Accordion';
import { TextInput, NumberInput, CheckboxInput, TextAreaInput } from './formControls';

interface SettingsPanelProps {
  settings: any;
  onSettingsChange: (path: string, value: any) => void;
  onReset: () => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange, onReset }) => {
  return (
    <div className="mt-6 border-t border-gray-700 pt-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-bold text-indigo-400">Cài đặt Nâng cao</h3>
        <button onClick={onReset} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors">
            Khôi phục Mặc định
        </button>
      </div>

      <div className="space-y-4">
        <Accordion title="Mô phỏng Máy ảnh">
            <TextInput label="Kiểu máy ảnh" path="camera_emulation.brand_model" value={settings.camera_emulation.brand_model} onChange={onSettingsChange} />
            <TextInput label="Ống kính" path="camera_emulation.lens" value={settings.camera_emulation.lens} onChange={onSettingsChange} />
            <TextInput label="Phong cách ảnh" path="camera_emulation.look" value={settings.camera_emulation.look} onChange={onSettingsChange} />
        </Accordion>

        <Accordion title="Bố cục">
            <TextInput label="Khung hình" path="composition.framing" value={settings.composition.framing} onChange={onSettingsChange} />
            <CheckboxInput label="Giữ nguyên tư thế" path="composition.keep_pose" checked={settings.composition.keep_pose} onChange={onSettingsChange} />
        </Accordion>
        
        <Accordion title="Chỉnh sửa (Retouching)">
             <NumberInput label="Độ mạnh tách tần số" path="retouching.skin.frequency_separation_strength" value={settings.retouching.skin.frequency_separation_strength} onChange={onSettingsChange} step={0.01}/>
             <NumberInput label="Độ trong của mống mắt" path="retouching.eyes.iris_clarity" value={settings.retouching.eyes.iris_clarity} onChange={onSettingsChange} step={0.01} />
             <CheckboxInput label="Tránh làm trắng quá mức" path="retouching.eyes.avoid_overwhitening" checked={settings.retouching.eyes.avoid_overwhitening} onChange={onSettingsChange} />
        </Accordion>

        <Accordion title="Ánh sáng">
            <TextInput label="Thiết lập ánh sáng" path="lighting.setup" value={settings.lighting.setup} onChange={onSettingsChange} />
            <TextInput label="Ánh sáng chính (Key)" path="lighting.key" value={settings.lighting.key} onChange={onSettingsChange} />
            <TextInput label="Ánh sáng phụ (Fill)" path="lighting.fill" value={settings.lighting.fill} onChange={onSettingsChange} />
        </Accordion>

        <Accordion title="Nền (Background)">
            <TextInput label="Loại nền" path="background.type" value={settings.background.type} onChange={onSettingsChange} />
            <TextInput label="Màu nền" path="background.color" value={settings.background.color} onChange={onSettingsChange} />
            <TextInput label="Môi trường" path="background.environment" value={settings.background.environment} onChange={onSettingsChange} />
        </Accordion>

        <Accordion title="Lời nhắc Phủ định (Negative Prompt)">
            <TextAreaInput label="Các mục cần tránh" path="negative_prompt" value={settings.negative_prompt.join(', ')} onChange={(path, value) => onSettingsChange(path, value.split(',').map(s => s.trim()))} />
        </Accordion>

        <Accordion title="Tham số Khóa">
            <NumberInput label="Khóa nhận dạng khuôn mặt" path="face_identity_lock" value={settings.face_identity_lock} onChange={onSettingsChange} step={0.01} min={0} max={1}/>
            <NumberInput label="Khóa tư thế" path="pose_lock" value={settings.pose_lock} onChange={onSettingsChange} step={0.01} min={0} max={1}/>
            <NumberInput label="Độ mạnh thay thế nền" path="background_replace_strength" value={settings.background_replace_strength} onChange={onSettingsChange} step={0.01} min={0} max={1}/>
            <NumberInput label="Khóa kiểu quần áo" path="clothes_style_lock" value={settings.clothes_style_lock} onChange={onSettingsChange} step={0.01} min={0} max={1}/>
        </Accordion>

        <Accordion title="Siêu dữ liệu (Metadata)">
            <NumberInput label="Hạt giống (Seed)" path="seed" value={settings.seed} onChange={onSettingsChange} step={1} />
        </Accordion>

      </div>
    </div>
  );
};

export default SettingsPanel;