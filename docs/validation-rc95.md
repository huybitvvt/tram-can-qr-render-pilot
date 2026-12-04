# Kiểm chứng rc95 — 04/12/2026

## Bối cảnh sự cố thực tế tại xưởng và phạm vi vá

Từ video thực tế tại xưởng (`station-01`, màn hình cân hiển thị `-6.30 kg` khi bàn
trống do trừ bì sai / lệch điểm 0):

1. `LocalLiveReader.preview()` ở rc94 cho phép số cân âm (`-6.30 kg`) đạt trạng
   thái `ỔN ĐỊNH`, cho phép công nhân bấm `Space`.
2. Khi `POST /api/local/capture` gọi `store.set_photo_draft_reread_weight()`,
   SQLite/storage từ chối số âm (`weight < 0`) với lỗi 422 (`"Số cân đọc lại
   không hợp lệ"`), nhưng ảnh nháp đã được ghi trước bước kiểm tra cân và UI giữ
   lại job retry chưa lưu trên ô `Cân SP trong` ở trạng thái `Đã chụp · -- kg`.

Thay đổi triển khai trong `0.2.0-rc95` (giữ nguyên hoàn toàn model `led-glyph-v2`,
PP-OCRv6 Small và lõi `rc80`):

- **`backend/src/roll_qr_scale/local_live.py`:**
  - `read()` bổ sung cờ `negative_weight` (`reading.value < 0`).
  - `preview()` coi số âm là không hợp lệ để ổn định: xóa lịch sử ổn định, luôn
    giữ `stable = False` và hủy trạng thái ổn định cũ nếu cân chuyển sang âm.
  - `claim()` chặn số âm/không hữu hạn **trước** khi cấp lease cho cả luồng live,
    chụp giữ ảnh thủ công và cân hàng lỗi hỏng, ngăn ghi ảnh nháp mồ côi vào DB.
- **`frontend/local-ocr.js` & `frontend/index.html`:**
  - `localGetCapture()` và `captureDamaged()` chặn số âm với hướng dẫn trực tiếp
    bấm `ZERO/TARE` trên đầu cân về `0.00`.
  - `localRender()` và `localTakeSnapshot()` hiển thị số cân âm màu đỏ kèm cảnh
    báo rõ `CÂN ĐANG ÂM (-6.30 kg) · bấm ZERO/TARE trên đầu cân về 0.00`.
  - `api()` gắn `error.status` và `error.code`; `localCaptureSlot()` tự dọn ô bị
    lỗi chưa lưu khi gặp HTTP 4xx (lỗi dữ liệu vĩnh viễn) để nhấn `Space` chụp lại
    ngay, trong khi vẫn giữ nguyên cơ chế giữ ảnh/ID thử lại cho lỗi mạng/timeout
    và HTTP 5xx.

## Kiểm tra tự động

- **Python pytest:** **194/194 đạt** (`tests/test_local_live.py` bổ sung ca số âm
  không ổn định, hủy ổn định cũ, chặn ghi nháp/đơn hàng hỏng khi số âm; cùng
  `test_leading_led.py`, `test_rapidocr_regions.py`, `test_damaged_goods.py`,
  `test_windows_app.py`, `test_windows_installer.py`).
- **Node test suite (`node --test tests/*.test.cjs`):** **180 đạt, 0 thất bại, 2
  bỏ qua** (bổ sung ca `Space` chặn số âm live/snapshot, tự dọn ô khi HTTP 422 và
  vẫn giữ retry khi HTTP 500).
- **Updater giả lập (`tools/smoke_windows_updater.py`):** **34/34 đạt** (`rc74..rc94
  → 0.2.0-rc95` và chặn tải sai SHA-256 trước khi đóng app; giữ nguyên DB/config/ảnh).
- `git diff --check` đạt.

## EXE đóng băng và giao diện Edge

- Đã chạy `dist/TramCanQR/TramCanQR.exe` (0.2.0-rc95) qua Microsoft Edge headless
  (`--offline`, thư mục người dùng cô lập) trên cảnh thực tế `7.84 → 13.04`:
  `ok: true`, `live_weight: 7.84`, chuyển sang `13.04` trong `1.750 ms`, xuất JSON
  chẩn đoán khớp byte ảnh, lưu phiếu qua UI, bảo toàn DB/config/photo/draft `rc80`,
  `browser_errors: []`.

## Bộ cài cuối

- Build PyInstaller 6.21.0 + Inno Setup 6 đạt; EXE và installer mang phiên bản
  `0.2.0-rc95`.
- `tools/verify_windows_rapidocr.py` đạt: toàn bộ module nhúng & frontend khớp
  source; SHA-256 model RapidOCR, roll-counter và `led-glyph-v2` khớp; kiểm tra
  AST/verbatim xác nhận lõi `rc80` không đổi; không kèm SDK Gemini, PyTorch, cấu
  hình riêng hay DB.
- Hai tệp installer có cùng nội dung, kích thước **249.316.242 byte**:

```text
9837a0c8bf9faeba1fab846b293b7d5c217c6a835adb150236eefba555527261  TramCanQR-Setup-0.2.0-rc95.exe
9837a0c8bf9faeba1fab846b293b7d5c217c6a835adb150236eefba555527261  TramCanQR-Setup.exe
```

Bộ bàn giao: `dist/handoff-0.2.0-rc95/`, phát hành qua GitHub Release `v0.2.0-rc95`
(`latest`) cho kênh cập nhật máy xưởng.
