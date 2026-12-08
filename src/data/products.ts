import { Product, ProductCategory } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_dac_san_xanh_1796694405451.jpg';

const IMG_CHA_LUA = '/src/assets/images/cha_lua_ot_xiem_1796694405219.jpg';
const IMG_CHA_DA_HEO = '/src/assets/images/cha_da_heo_ot_xiem_1796694407463.jpg';
const IMG_CHA_BO = '/src/assets/images/cha_bo_ot_xiem_1796694408190.jpg';
const IMG_BANH_TRANG = '/src/assets/images/banh_trang_phoi_suong_1796694407599.jpg';
const IMG_MUOI_TOM = '/src/assets/images/muoi_tom_tay_ninh_1796694410493.jpg';

export const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'cha', label: 'Chả Ớt Xiêm Xanh' },
  { id: 'banh-trang', label: 'Bánh Tráng & Muối' },
  { id: 'combo', label: 'Combo Lai Rai Tiết Kiệm' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'cha-lua-ot-xiem-500g',
    name: 'Chả Lụa Ớt Xiêm Xanh Đặc Biệt',
    category: 'cha',
    categoryLabel: 'Chả Ớt Xiêm Xanh',
    price: 125000,
    unit: 'Đòn 500g (Hút chân không)',
    highlightTag: 'Bán chạy',
    image: IMG_CHA_LUA,
    tasteNotes:
      'Quết từ thịt nạc nóng mới mổ, dai giòn tự nhiên không pha bột. Cắn trúng trái ớt xiêm xanh thơm the nồng nàn xen lẫn tiêu đen vỡ hột.',
    storageGuide: 'Ngăn mát 5–7 ngày, ngăn đông 30 ngày. Ngon nhất khi ăn lạnh kèm muối tiêu chanh.',
    originNote: 'Lò chả gia truyền Quy Nhơn — mẻ mới lúc 4h sáng',
  },
  {
    id: 'cha-da-heo-ot-xiem-500g',
    name: 'Chả Da Heo Ớt Xiêm Xanh Giòn Sần Sật',
    category: 'cha',
    categoryLabel: 'Chả Ớt Xiêm Xanh',
    price: 135000,
    unit: 'Đòn 500g (Hút chân không)',
    highlightTag: 'Hàng mới hôm nay',
    image: IMG_CHA_DA_HEO,
    tasteNotes:
      'Kết hợp thịt nạc dẻo ngọt cùng da heo xắt sợi sần sật vui miệng, dậy mùi tỏi Lý Sơn và ớt xiêm xanh cay thanh bắt mồi cực cuốn.',
    storageGuide: 'Ngăn mát 5–7 ngày, ngăn đông 30 ngày. Không cần chế biến lại, cắt khoanh dùng ngay.',
    originNote: 'Lò chả gia truyền Quy Nhơn — 100% không hàn the',
  },
  {
    id: 'cha-bo-ot-xiem-500g',
    name: 'Chả Bò Ớt Xiêm Xanh Nguyên Chất',
    category: 'cha',
    categoryLabel: 'Chả Ớt Xiêm Xanh',
    price: 185000,
    unit: 'Đòn 500g (Gói lá chuối)',
    highlightTag: 'Cay nồng',
    image: IMG_CHA_BO,
    tasteNotes:
      '100% thịt bò đùi tươi xay nhuyễn, lát chả hồng tự nhiên, ngọt đậm vị bò hòa quyện vị cay tê đầu lưỡi của ớt xiêm xanh và tiêu sọ.',
    storageGuide: 'Ngăn mát 5–7 ngày, ngăn đông 30 ngày. Ngon tròn vị khi ăn kèm tỏi tươi và dưa chua.',
    originNote: 'Tuyển chọn lò chả bò Đà Nẵng — mẻ tươi mỗi ngày',
  },
  {
    id: 'banh-trang-phoi-suong-500g',
    name: 'Bánh Tráng Phơi Sương Dẻo Mềm Tây Ninh',
    category: 'banh-trang',
    categoryLabel: 'Bánh Tráng & Muối',
    price: 55000,
    unit: 'Xấp 500g (Tặng kèm tắc & hành phi)',
    highlightTag: 'Hàng mới hôm nay',
    image: IMG_BANH_TRANG,
    tasteNotes:
      'Bánh tráng gạo phơi sương sớm Trảng Bàng, dẻo mịn, mặn nhẹ tinh tế, cuốn không bị rách. Chấm kèm muối tôm sa tế tắc cực kỳ đậm đà.',
    storageGuide: 'Buộc kín miệng túi ở nhiệt độ phòng 5 ngày hoặc ngăn mát 14 ngày (tránh gió quạt).',
    originNote: 'Lò bánh thủ công Trảng Bàng, Tây Ninh',
  },
  {
    id: 'muoi-tom-tay-ninh-500g',
    name: 'Muối Tôm Tây Ninh Rang Tay Loại 1',
    category: 'banh-trang',
    categoryLabel: 'Bánh Tráng & Muối',
    price: 95000,
    unit: 'Hũ thủy tinh / PET 500g',
    highlightTag: 'Cay nồng',
    image: IMG_MUOI_TOM,
    tasteNotes:
      'Hạt muối giòn rụm, màu đỏ cam tự nhiên từ tôm khô xay thật và ớt chín, thơm nồng mùi tỏi rang bếp củi. Chấm trái cây hay cuốn bánh tráng đều xuất sắc.',
    storageGuide: 'Đậy kín nắp nơi khô ráo, thoáng mát. Hạn sử dụng 6 tháng kể từ ngày rang.',
    originNote: 'Cơ sở muối tôm đặc sản Gò Dầu, Tây Ninh',
  },
  {
    id: 'combo-lai-rai-cuoi-tuan',
    name: 'Combo Lai Rai Cuối Tuần (2–3 Người)',
    category: 'combo',
    categoryLabel: 'Combo Lai Rai Tiết Kiệm',
    price: 210000,
    originalPrice: 235000,
    unit: 'Combo 1.25kg (Chả + Bánh Tráng + Muối)',
    highlightTag: 'Tiết kiệm 25K',
    image: HERO_IMAGE,
    comboImages: [IMG_CHA_LUA, IMG_BANH_TRANG, IMG_MUOI_TOM],
    tasteNotes:
      'Trọn bộ gồm: 500g Chả Lụa Ớt Xiêm Xanh + 500g Bánh Tráng Phơi Sương + 250g Muối Tôm Loại 1 (tặng kèm sa tế & hành phi). Mở ra là bày tiệc ngay.',
    storageGuide: 'Chả bảo quản ngăn mát; bánh tráng & muối để kín gió nơi thoáng mát.',
    originNote: 'Đóng hộp sạch đẹp, tặng kèm túi giữ nhiệt nội thành',
  },
  {
    id: 'combo-gia-dinh-du-vi',
    name: 'Combo Gia Đình Chuẩn Vị Gốc (4–6 Người)',
    category: 'combo',
    categoryLabel: 'Combo Lai Rai Tiết Kiệm',
    price: 375000,
    originalPrice: 410000,
    unit: 'Combo 2kg (2 Đòn Chả + Bánh Tráng + Muối)',
    highlightTag: 'Bán chạy',
    image: HERO_IMAGE,
    comboImages: [IMG_CHA_DA_HEO, IMG_CHA_BO, IMG_BANH_TRANG, IMG_MUOI_TOM],
    tasteNotes:
      'Đủ mọi hương vị bán chạy nhất: 500g Chả Da Heo + 500g Chả Bò Ớt Xiêm + 500g Bánh Tráng Phơi Sương + 500g Muối Tôm Loại 1. Tiện đãi khách hoặc làm quà biếu.',
    storageGuide: 'Chả hút chân không bảo quản mát 7 ngày; tặng kèm đá gel khi ship đi tỉnh.',
    originNote: 'Miễn phí đóng gói quà biếu & hỗ trợ phí giao hỏa tốc',
  },
];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}
