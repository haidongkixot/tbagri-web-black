# Spec tương tác (design handoff)

Áp dụng cho mọi trang. Token nằm trong `src/app/globals.css`.

## Trạng thái chung
| Thành phần | Mặc định | Hover (chuột) | Focus (bàn phím) | Nhấn | Ghi chú |
|---|---|---|---|---|---|
| Nút chính `.btn-primary` | nền `#62bb47`, chữ trắng, cao ≥44px, bo 8px | nền `#4c9e35`, nhích lên 1px, 150ms | vòng xanh 2px, cách 2px | lún 1px, scale .985, 90ms | mỗi màn hình chỉ một nút chính |
| Nút phụ `.btn-secondary` | nền navy `#01377b` | nền `#002a5f`, nhích lên 1px | như trên | như trên | header, vòng 12 bước |
| Thẻ có link (`.m-card`) | không bóng | nâng 2px, bóng mềm ≤10% | vòng focus | — | Intro, Mecanización, Digital, cửa hàng |
| Ảnh trong thẻ (`.m-zoom`) | scale 1 | scale 1.03 trong khung, 600ms; ra 400ms | — | — | khung không lớn ra |
| Link menu | navy | gạch xanh 2px vẽ từ trái, 240ms | vòng focus | — | mục đang xem: đậm + gạch (`aria-current`) |
| Link footer (`.m-link`) | trắng | gạch 1px vẽ từ trái | vòng focus | — | |
| Ô vòng 12 bước | xanh nhạt / trắng | nền đậm một nấc | — | — | không xoay, không phát sáng |

## Thành phần bấm
- **Carousel** (Filosofía, Mecanización):
  - Dùng scroll-snap; bấm ‹ › trượt một thẻ. Vuốt được trên mobile.
  - Phím ←/→ dùng được khi track có focus.
  - Nút bị disabled ở hai đầu.
  - Không tự chạy.
- **Stepper** (6 và 5 bước):
  - Dùng pattern `tablist`: ←/→/Home/End để chuyển bước.
  - Ảnh crossfade 200ms trong khung cố định; chữ fade 200ms.
- **Tabs Postcosecha:**
  - Tab dọc; ↑/↓/←/→/Home/End để chuyển.
  - Vạch dưới tab đang chọn trượt 240ms; panel fade 200ms.
- **Accordion Beneficio:**
  - Mặc định mở mục 1, mỗi lần mở một mục.
  - Mở/đóng ngay, không animate chiều cao; mũi tên xoay 180° trong 200ms.

## Vào trang và cuộn
- **Hero:**
  - Dòng tiêu đề nhô lên 700ms (dòng 2 trễ 80ms).
  - Nút hiện sau 400ms.
  - Ảnh thu từ 1.05 về 1 trong 1,1s.
  - Chạy một lần.
- **Không có** hiệu ứng nào khi cuộn, ngoài scroll-spy của menu và thanh CTA mobile.

## Thanh CTA mobile (< 1024px)
- Hiện khi đã cuộn quá 80% chiều cao màn hình đầu.
- Ẩn khi bất kỳ phần tử `[data-cta]` nào đang trong khung nhìn.
- Trượt lên hoặc xuống trong 240ms.

## Giảm chuyển động
`prefers-reduced-motion: reduce` → mọi animation/transition còn 1ms, cuộn không smooth, nút không lún. Không nội dung nào bị ẩn.
