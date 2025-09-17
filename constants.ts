export const EDIT_PROMPT_CONFIG = {
  "version": "1.0",
  "task": "chinh_sua_anh",
  "notes": "Chỉnh sửa ảnh thành ảnh chân dung studio chuyên nghiệp tương đương Canon EOS R5. Giữ nguyên khuôn mặt & tư thế gốc.",
  "input_image": "REPLACE_WITH_IMAGE_ID_OR_PATH",
  "camera_emulation": {
    "brand_model": "Canon EOS R5",
    "lens": "50mm f/1.8 (ống kính tiêu chuẩn, rộng hơn một chút so với 85mm)",
    "look": "siêu nét, độ tương phản vi mô cao, màu sắc tự nhiên"
  },
  "composition": {
    "framing": "3/4 cơ thể (từ giữa đùi trở lên)",
    "arms": "nhìn thấy đầy đủ cả hai tay",
    "orientation": "chân dung",
    "crop_policy": "không_cắt_mặt_hoặc_tay",
    "keep_pose": true,
    "zoom": "thu nhỏ một chút để có bối cảnh rộng hơn"
  },
  "subject_constraints": {
    "keep_identity": true,
    "lock_features": ["eyes", "nose", "lips", "eyebrows", "jawline", "face_shape"],
    "expression_policy": "giữ_nguyên_biểu_cảm_gốc"
  },
  "retouching": {
    "skin": {
      "tone": "giữ_màu_da_gốc",
      "finish": "mịn màng, khỏe mạnh, rạng rỡ",
      "texture": "giữ lại lỗ chân lông nhỏ; tránh vẻ ngoài như nhựa",
      "blemishes": "chỉ giảm nhẹ các khuyết điểm tạm thời",
      "frequency_separation_strength": 0.4,
      "clarity_microcontrast": 0.15
    },
    "hair": {
      "finish": "sạch sẽ, gọn gàng, bóng mượt",
      "flyaways": "giảm tóc con nhưng vẫn giữ các sợi tự nhiên"
    },
    "eyes": {
      "whites_desaturation": 0.1,
      "iris_clarity": 0.2,
      "avoid_overwhitening": true
    },
    "teeth": {
      "natural_whiten": 0.08,
      "avoid_pure_white": true
    }
  },
  "clothing": {
    "policy": "nâng cấp chất lượng nhưng giữ nguyên hoặc tương tự về kiểu dáng, đường cắt và màu sắc",
    "fabric_look": "vải cao cấp, dệt mịn, các cạnh sắc nét",
    "wrinkle_reduction": "trung bình",
    "texture_enhancement": 0.2
  },
  "lighting": {
    "setup": "ánh sáng phía trước sáng, mềm, đều",
    "key": "beauty dish hoặc đèn vòng trực diện",
    "fill": "ánh sáng phụ rộng, mềm để loại bỏ bóng gắt",
    "shadow_control": "tối thiểu, không có bóng sâu",
    "specular_highlights": "tinh tế, làm nổi bật",
    "white_balance": "ánh sáng ban ngày trung tính",
    "exposure_target": "ETTR không bị cháy sáng"
  },
  "background": {
    "type": "màu trơn",
    "color": "xanh navy (#0f2a4a)",
    "environment": "studio ảnh chuyên nghiệp, sạch sẽ",
    "gradient": "hiệu ứng vignette tinh tế ở trung tâm",
    "separation": "nâng nhẹ viền nếu cần"
  },
  "color_tone": {
    "overall": "tông màu da tự nhiên, chân thực",
    "saturation": "vừa phải",
    "contrast": "trung bình với độ chuyển mềm",
    "vibrance": 0.1
  },
  "detail_sharpness": {
    "method": "làm nét dựa trên các cạnh",
    "amount": 0.35,
    "radius": 0.8,
    "threshold": 0.02,
    "noise_reduction": {
      "luminance": 0.2,
      "chroma": 0.25,
      "preserve_details": 0.8
    }
  },
  "clean_up": {
    "remove_noise": true,
    "remove_artifacts": true,
    "banding_fix_on_background": true
  },
  "output": {
    "resolution": "6000x4000",
    "dpi": 300,
    "format": "PNG",
    "color_space": "sRGB IEC61966-2.1",
    "bit_depth": "16-bit nếu hỗ trợ, nếu không thì 8-bit",
    "background_alpha": "đục"
  },
  "safety_bounds": {
    "do_not": [
      "thay đổi hình dạng khuôn mặt hoặc danh tính",
      "thay đổi tư thế",
      "thay đổi đáng kể kiểu quần áo",
      "trang điểm đậm",
      "làm da quá mịn hoặc như nhựa",
      "làm nét quá mức gây quầng sáng"
    ]
  },
  "negative_prompt": [
    "da nhựa",
    "mắt/răng trắng quá mức",
    "bóng gắt",
    "ám màu",
    "hiện vật quầng sáng",
    "màu đen bị bệt",
    "hiện tượng posterization/banding",
    "da quá bão hòa màu",
    "khử nhiễu bị loang lổ"
  ],
  "face_identity_lock": 0.95,
  "pose_lock": 0.95,
  "background_replace_strength": 0.9,
  "clothes_style_lock": 0.85,
  "seed": 142857,
  "metadata": {
    "locale": "vi-VN",
    "creator": "phong cách biên tập viên ảnh chuyên nghiệp",
    "purpose": "nâng cấp ảnh chân dung studio kiệt tác với khung hình thu nhỏ"
  }
};