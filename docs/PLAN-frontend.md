# Kế hoạch: TBAgri website — Bước 1 Frontend

## Bối cảnh
File thiết kế `TBAgri_website_landingpage_view_compressed.pdf` là **một ảnh landing page dài** (2500×14883 pt, 1 trang, tiếng Tây Ban Nha). Có 4 ghi chú đỏ của designer:
- "HÌNH BÔNG HOA + TEXT": hình hoa trang trí và chữ là hai lớp riêng.
- "HÌNH VÒNG TRÒN": vòng chu trình 12 bước.
- "6 HÌNH RIÊNG LẺ": stepper Grupo de productos có 6 ảnh.
- "5 HÌNH RIÊNG LẺ": stepper Semillas e insumos có 5 ảnh.

Mục tiêu: dựng frontend cho `D:\Claude Projects\TBAgri-web-Training` (repo `haidongkixot/tbagri-web-black`, nhánh `develop`).

Quyết định đã chốt với người dùng:
- **Dựng mới hoàn toàn từ PDF.** Không dùng code hay tài nguyên của `D:\Claude Projects\tbagri`.
- **Phạm vi:** landing page + các trang con cơ bản.
- **Ngôn ngữ:** ES (mặc định) + EN.
- **Ảnh:** cắt tạm từ PDF; thay bằng file gốc khi designer gửi.
- **Chạy local**, chưa deploy. Commit/push chỉ khi người dùng đồng ý.

## Công nghệ
- **Next.js 16** (App Router) + **React 19** + **TypeScript strict** + **Tailwind CSS v4**. Khởi tạo bằng `create-next-app` trong thư mục hiện có; giữ `.gitignore` đã tạo.
- **Font** qua `next/font/google`:
  - Tiêu đề: serif đậm, giống **Lora** (DEL CAMPO AL MERCADO, SOLUCIÓN INTEGRAL…).
  - Chữ thường: **Montserrat**.
  - So lại với PDF khi dựng hero; nếu lệch thì báo trước khi đổi.
- **i18n không cần thư viện:**
  - Route `src/app/[locale]/`; `src/proxy.ts` chuyển `/` sang `/es` hoặc `/en`.
  - Chuỗi nội dung đặt trong `src/content/es.ts` và `src/content/en.ts`, cùng kiểu `src/content/types.ts`.
  - Bản EN tạm dịch bằng máy, đánh dấu để người dùng duyệt.
- **Không thêm thư viện** carousel/animation. Carousel, stepper, tabs và accordion tự viết (client component nhỏ, dùng được bằng bàn phím, có ARIA).

## Token thiết kế
Màu lấy mẫu từ PDF bằng script (đặt trong `@theme` ở `src/app/globals.css`):
- navy: tiêu đề, menu.
- green: nút, footer, dải nền.
- green-pale: nền các section Productos và Mecanización.
- mint: thẻ Digital.
- sky: nền xanh nhạt.
- ink: chữ thân bài.

Bo góc: ảnh có 1 góc bo lớn (kiểu "lá"), thẻ bo ~24px, nút ~8px.
Khung nội dung: ~1110px tại thiết kế 1500px (đo chính xác khi cắt).

## Hiệu ứng tương tác: tập trung & CTA
Mục tiêu: người xem tập trung vào phần đang hiển thị, không bị sao nhãng, và dễ bấm call-to-action. Bố cục, màu, chữ và ảnh vẫn theo PDF.

**Skill dùng trong quy trình** (thay cho taste-skill, đã bỏ):
- `design:design-handoff`: spec trạng thái tương tác ở `docs/specs/interactions.md`.
- `design:ux-copy`: chữ CTA ES/EN ở `docs/specs/cta-copy.md`.
- `frontend-design`: thứ bậc thị giác, độ nổi của CTA khi dựng từng section.

**Nguyên tắc "tập trung":**
- Chỉ một thứ chuyển động trong khung nhìn tại một thời điểm.
- Không carousel tự chạy, không parallax, không fade-in hàng loạt khi cuộn.
- Hero vào trang một lần (~1s): tiêu đề nhô lên từng dòng, ảnh thu từ scale 1.05 về 1. Sau đó đứng yên.
- Menu đánh dấu mục ứng với section đang xem (scroll-spy bằng IntersectionObserver, thuộc tính `data-nav`).
- Thẻ và ảnh chỉ phản hồi khi trỏ chuột: thẻ nâng 2px, ảnh zoom 1.03 trong khung.

**Nguyên tắc "CTA dễ bấm":**
- Một kiểu nút chính (xanh lá) và một nút phụ (navy).
- Nút cao ≥44px, nhấn thì lún 1px, có focus ring xanh 2px.
- Header (≥1024px) luôn có nút "Contáctanos".
- Mobile có thanh CTA cố định ở đáy:
  - chỉ hiện khi đã cuộn qua màn hình đầu;
  - ẩn khi có CTA khác (`data-cta`) đang hiện trên màn hình.
- Form `/contacto` báo lỗi ngay dưới từng trường và đưa focus về trường lỗi đầu tiên.

**Token:**
- Thời lượng: `--m-in` 150ms, `--m-out` 120ms, `--m-press` 90ms, `--m-panel` 200ms, `--m-slide` 240ms, `--m-image` 600/400ms.
- Easing: ease-out `cubic-bezier(.2,.8,.2,1)`; lúc vào trang dùng `cubic-bezier(.22,1,.36,1)`. Không bounce.
- Chỉ animate `transform`, `opacity` và màu.

**Thành phần bấm:**
- Carousel (Filosofía, Mecanización): dùng scroll-snap, chỉ chuyển khi bấm, vuốt hoặc phím mũi tên.
- Stepper: crossfade ≤200ms trong khung cố định.
- Tabs Postcosecha: vạch chỉ báo trượt 240ms.
- Accordion: mở/đóng ngay, nội dung fade; không animate chiều cao.

**Giảm chuyển động** (`prefers-reduced-motion`): mọi animation và transition gần như tức thì, không nội dung nào bị ẩn.

**Hai hiệu ứng điểm nhấn** (câu Intro sáng dần từng từ, ảnh nông dân "rửa phim"):
- **Chưa làm**, chờ người dùng quyết định.
- Demo vẫn để ở máy local trong `_demo/`. Không commit vì có ảnh khách hàng.

## Tài nguyên ảnh (cắt từ PDF)
Script `scripts/extract-assets.py` (PyMuPDF, đã có trên máy):
- Render vùng theo toạ độ, ở độ phân giải gốc, ra `public/images/*.webp|png`.
- Bảng toạ độ nằm ngay trong script để cắt lại được.

Danh sách cần cắt:
- logo TBAgri (màu và trắng)
- cờ US/ES
- hero: nền trời + ruộng + máy gặt, và cụm 6 ảnh tròn (cắt riêng phần không có chữ)
- 3 ảnh đối tượng (agricultores, autoridades, empresas) + 3 icon
- logo bông lúa "Un solo socio"
- hoa trang trí (rosette)
- 12 icon chu trình
- 3 ảnh Filosofía
- 6 icon Modelo de servicio + ảnh bao bì sản phẩm trên nền ruộng
- ảnh 1/6 Productos, ảnh 1/5 Semillas
- 3 ảnh máy móc
- 8 hình minh hoạ postcosecha
- ảnh sấy + nền ruộng/drone
- nền cỏ xanh + ảnh nông dân Digital + 4 icon
- nền trời/ruộng Beneficio
- bông lúa footer

**Giới hạn:**
- PDF chỉ có ảnh 1/6 và 1/5 của hai stepper. Các ảnh còn lại dùng lại ảnh 1 làm placeholder, ghi rõ trong `docs/assets-todo.md`.
- Cũng không có ảnh "Seguimiento" đầy đủ, nên chỉ cắt phần đang thấy.
- Chữ không để trong ảnh. Riêng vòng chu trình 12 bước dựng bằng **SVG**: 12 ô, chữ thật (dịch được), icon cắt riêng.

## Cấu trúc
```
src/app/[locale]/layout.tsx      Header + Footer, lang, metadata
src/app/[locale]/page.tsx        landing (13 section)
src/app/[locale]/productos/      trang con
src/app/[locale]/tiendas/
src/app/[locale]/contacto/
src/components/layout/           Header (menu + cờ đổi ngôn ngữ + menu mobile), Footer
src/components/sections/         Hero, Intro, SolucionIntegral (CycleWheel), Filosofia,
                                 ModeloServicio, GrupoProductos, SemillasInsumos,
                                 Mecanizacion, Postcosecha, Digital, Beneficio, Invitacion
src/components/ui/               Carousel, Stepper, Tabs, Accordion, Button, SectionTitle
src/content/                     types.ts, es.ts, en.ts, getContent(locale)
```

**Section landing** (theo thứ tự trong PDF):
1. **Header:** logo, menu Inicio (sửa lỗi "Incio" trong thiết kế), Introducción (#intro), Productos, Nuestras tiendas, Contacto, cờ đổi ngôn ngữ. Sticky; dưới 1024px dùng menu mobile.
2. **Hero:** tiêu đề 2 dòng serif; cụm ảnh tròn quanh bông lúa.
3. **Intro:**
   - Rosette + câu "TBAgri es un socio estratégico…" và 2 đoạn mô tả.
   - 3 thẻ đối tượng.
   - Dải "UN SOLO SOCIO – SOLUCIONES COMPLETAS" trên nền xanh.
4. **Solución integral:** vòng 12 bước SVG và nút "Contáctanos".
5. **Filosofía de implementación:** carousel 3 ảnh có nhãn (Capacitación, Orientación, Seguimiento), nút ‹ ›.
6. **Modelo de servicio:** 6 icon và ảnh bao bì sản phẩm.
7. **Grupo de productos y servicios:** stepper 6 bước (ảnh + tiêu đề + mô tả) và nút CTA.
8. **Semillas e insumos:** stepper 5 bước, ảnh bên phải.
9. **Mecanización agrícola:** carousel 3 thẻ, mũi tên 2 bên, nút CTA. Sửa lỗi chính tả "EQUITTTPOS", "mecá nico".
10. **Procesamiento postcosecha:**
    - Sơ đồ 8 bước hình chữ U với mũi tên đứt nét.
    - Tabs: secado, empaque, molienda, almacenes. Chỉ "Secado" có nội dung trong PDF; 3 tab còn lại dùng nội dung tạm.
11. **Digital:** tiêu đề, 4 thẻ có icon, ảnh nông dân.
12. **Beneficio y contacto:**
    - Accordion 4 mục. PDF lặp "PARA LAS AUTORIDADES" 3 lần, nên tạm đặt: Autoridades, Cooperativas, Empresas — **cần người dùng xác nhận**.
    - Kèm khối **Invitación a colaborar** + nút "Contáctenos ahora".
13. **Footer:** logo trắng, tên công ty, WhatsApp/Facebook, địa chỉ / email / điện thoại, cột "About TBAgri", ©.

**Trang con** dùng lại style và section của landing:
- `/productos`: Grupo de productos, Semillas, Mecanización, Postcosecha.
- `/tiendas`: danh sách cửa hàng dạng thẻ. Dữ liệu tạm 1 địa chỉ La Habana trong footer, **chờ dữ liệu thật**.
- `/contacto`: thông tin liên hệ + form UI (họ tên, email, điện thoại, đơn vị, nội dung).
  - Kiểm tra dữ liệu ở client.
  - Bước 1 **chưa có backend**: nút gửi hiển thị thông báo "sẽ kết nối ở bước 2".
- Các nút "Contáctenos…" trỏ về `/contacto`.

**Responsive:**
- ≥1024px bám thiết kế.
- Dưới 1024px xếp một cột: carousel vuốt được, vòng 12 bước thu nhỏ hoặc thành lưới 2 cột, chữ ≥15px, vùng bấm ≥44px.

## Thứ tự làm
1. Khởi tạo Next.js + Tailwind, token màu, font, layout, i18n, proxy. Chạy `npm run typecheck`.
2. Script cắt ảnh từ PDF + lấy mẫu màu. Xem lại các ảnh đã cắt.
3. Spec tương tác (`docs/specs/interactions.md`, design-handoff) và chữ CTA (`docs/specs/cta-copy.md`, ux-copy). Lớp chuyển động/CTA trong `globals.css`: token, hover/press, focus, reduced-motion, utility `.m-card`, `.m-zoom`, `.m-link`.
4. Header, Footer.
5. Các section 2→12 (dùng skill `frontend-design`): mỗi section xong thì so với ảnh PDF tương ứng và thử hover/bàn phím.
6. Hero entrance, scroll-spy menu, thanh CTA mobile.
7. Trang con productos / tiendas / contacto.
8. Responsive 390px + kiểm tra bàn phím + reduced-motion.
9. `npm run lint`, `npm run typecheck`, `npm run build`. **Phải dừng dev server trước khi build.**

## Kiểm chứng
- `npm run dev` → mở http://localhost:3000 trong trình duyệt tích hợp:
  - Chụp từng section ở bề rộng 1500px, đặt cạnh ảnh cắt tương ứng từ PDF để so bố cục, màu, khoảng cách.
  - Chụp lại ở 390px.
- Thử `/es` ↔ `/en` bằng cờ; thử Tab/Enter/mũi tên trên carousel, stepper, tabs, accordion.
- Hiệu ứng, ở 1440px và 390px:
  - Mỗi màn hình có đúng một CTA chính nổi bật.
  - Thanh CTA mobile hiện/ẩn đúng; menu đánh dấu đúng section.
  - Không có hai thứ chuyển động cùng lúc.
  - Reduced-motion không làm mất nội dung.
- Lighthouse ở bề rộng mobile: không có layout shift do hiệu ứng (CLS ≈ 0).
- `npm run build` thành công (sau khi dừng dev).
- **Lưu ý:** máy còn rất ít RAM trống (~0,5 GB). Nên đóng bớt ứng dụng trước khi chạy dev/build.

## Việc cần người dùng xác nhận sau Bước 1
- Tiêu đề 3 mục accordion bị lặp.
- Ảnh 2–6 và 2–5 của hai stepper, cùng 3 tab postcosecha.
- Danh sách cửa hàng.
- Bản dịch EN.
- Có dùng 2 hiệu ứng điểm nhấn (Intro, Digital) hay không.
