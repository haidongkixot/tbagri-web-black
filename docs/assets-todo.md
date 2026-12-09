# Ảnh và nội dung còn thiếu

Ảnh trong `public/images/` được **cắt tạm từ PDF thiết kế** bằng `scripts/extract-assets.py`. Khi designer gửi file gốc, chỉ cần thay file cùng tên.

## Cách cắt lại
```
python -I scripts/decode-design.py <design.pdf> <design-full.png>
python -I scripts/extract-assets.py <design-full.png> public/images
python -I scripts/sample-colors.py <design-full.png>
```

## Cần designer / khách hàng gửi
- [ ] Ảnh bước 2–6 của **Grupo de productos y servicios**. Hiện dùng lại ảnh bước 1.
- [ ] Ảnh bước 2–5 của **Semillas e insumos**. Hiện dùng lại ảnh bước 1.
- [ ] Nội dung bước 2–6 và 2–5 của hai stepper. Hiện là nội dung tạm (TEMP trong `src/content/es.ts`).
- [ ] Ảnh và nội dung 3 tab Postcosecha: empaque, molienda, almacenes. Hiện chỉ "Secado" có trong PDF.
- [ ] Tiêu đề 3 mục accordion Beneficio. PDF lặp "Para las autoridades" 3 lần; hiện tạm là Autoridades / Cooperativas / Empresas y socios.
- [ ] Ảnh "Seguimiento" đầy đủ (PDF bị cắt ở mép phải).
- [ ] Danh sách cửa hàng thật cho `/tiendas`.
- [ ] Link WhatsApp, Facebook thật và trang cho các mục "Sobre TBAgri" ở footer.
- [ ] Bản dịch EN đã duyệt (`src/content/en.ts`).
- [ ] Logo bản vector (SVG) và favicon.
- [ ] Ảnh gốc độ phân giải cao: hero, ảnh nông dân Digital, nền Beneficio.
