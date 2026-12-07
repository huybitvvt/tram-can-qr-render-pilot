# Kiểm chứng rc98 — 07/12/2026

## Phạm vi khắc phục

Khắc phục lỗi mất **Lệnh sản xuất** (`#sourceOrder`) và **Mã SP / mặt hàng**
(`#sourceProductCode`) ở dòng **Thông tin chung** phía trên khi người dùng thao
tác ở khu vực bên dưới (nhấn `Enter` lưu phiếu, mở hộp thoại Đẩy kho, làm mới,
chuyển tab hoặc tải lại trang `F5`):

- **`frontend/index.html`:**
  - `prepareNextCapture()`: bỏ đoạn tự xóa `order: ''`, `productCode: ''` và bỏ
    `setSourceProductCodeOptions([])` sau khi lưu xong phiếu.
  - `loadSourceContext()` và `stationSourceContexts`: khôi phục lại `order` và
    `productCode` đã lưu trong `localStorage` khi tải lại / mở lại trang.
  - `loadProductionOrders()`: lưu ngữ cảnh nguồn với `{updateSourceFields: false}`
    để chỉ cập nhật danh sách gợi ý mà không ghi đè giá trị đang hiển thị.
  - `keydown` toàn cục: chặn `Enter` / `Space` / `Backspace` khi bất kỳ modal nào
    (`#nhapKhoModal`, `#nhapKhoSummaryModal`, `#rollBatchModal`, `#weightAlertModal`,
    `#recordImageModal`, `#cameraSetupModal`, `#listEditModal`) đang mở.
  - Giữ nguyên `requireWeighSource()` khi 2 ô còn trống và giữ nguyên hành vi
    `reloadProductionOrdersForFilters()` xóa LSX/Mã SP cũ khi người dùng chủ động
    đổi **Ngày**, **Ca** hoặc **Máy** ở dòng phía trên.

## Kiểm tra tự động

- **Python pytest:** **194/194 đạt** (`test_local_live.py`, `test_leading_led.py`,
  `test_rapidocr_regions.py`, `test_damaged_goods.py`, `test_windows_app.py`,
  `test_windows_installer.py`).
- **Node test suite (`node --test tests/*.test.cjs`):** **186 đạt, 0 thất bại,
  2 bỏ qua** (PGlite tùy chọn). `tests/source_filters_ui.test.cjs` kiểm chứng giữ
  nguyên LSX/Mã SP khi tải lại trang và sau `prepareNextCapture()`, xóa LSX/Mã SP
  khi đổi Ngày/Ca/Máy, và chặn `Enter` khi mở hộp thoại Đẩy kho.
- **Updater giả lập (`tools/smoke_windows_updater.py`):** **40/40 đạt** (`rc74..rc97
  → 0.2.0-rc98` và chặn tải sai SHA-256 trước khi đóng app; bảo toàn DB/config/ảnh).
- `git diff --check` đạt.

## EXE đóng băng và giao diện Edge

Đã chạy `dist/TramCanQR/TramCanQR.exe` (0.2.0-rc98) qua Microsoft Edge headless
trong thư mục người dùng cô lập:

- **Smoke test chính thức (`tools/smoke_rapidocr_workflow.py`, `--offline`):**
  đọc đúng `7.84`, lưu toàn bộ phiếu qua UI, xác nhận `#sourceOrder == 'TEST-LOCAL'`
  và `#sourceProductCode == 'OFFLINE'` vẫn giữ nguyên sau khi hoàn tất phiếu, bảo
  toàn dữ liệu `rc80`, `browser_errors: []`.
- **Kiểm chứng E2E kịch bản rc98 trên EXE đóng băng:**
  1. Nhấn `Enter` lưu phiếu hoàn chỉnh → `LSX-RC98-PINNED` và `SP-MAT-HANG-98` giữ nguyên.
  2. Mở hộp thoại Đẩy kho (`#nhapKhoModal`) và nhấn `Enter` → không kích hoạt lưu ngầm,
     `LSX-RC98-PINNED` và `SP-MAT-HANG-98` giữ nguyên.
  3. Tải lại trang (`F5` / `reload`) → `LSX-RC98-PINNED` và `SP-MAT-HANG-98` khôi phục đúng.
  4. Chủ động đổi **Ca** (`12C2`) ở dòng trên → LSX & Mã SP cũ được xóa sạch để chọn mới.
  5. 0 lỗi JavaScript (`browser_errors: []`).

## Bộ cài cuối

- Build PyInstaller 6.21.0 + Inno Setup 6 đạt; EXE và installer mang phiên bản
  `0.2.0-rc98`.
- `tools/verify_windows_rapidocr.py` đạt: toàn bộ module nhúng & frontend khớp
  source; SHA-256 model RapidOCR, roll-counter và `led-glyph-v2` khớp; lõi `rc80`
  đạt kiểm tra AST/verbatim; không kèm SDK Gemini, PyTorch, cấu hình riêng hay DB.
- Hai tệp installer có cùng nội dung, kích thước **249.313.942 byte**:

```text
f337eab1e1d528babc2229bb0fffc1de15a4942f8160f584cd416c1a5cdb02d2  TramCanQR-Setup-0.2.0-rc98.exe
f337eab1e1d528babc2229bb0fffc1de15a4942f8160f584cd416c1a5cdb02d2  TramCanQR-Setup.exe
```

Bộ bàn giao: `dist/handoff-0.2.0-rc98/`, phát hành qua GitHub Release `v0.2.0-rc98`
(`latest`) cho kênh cập nhật máy xưởng.
