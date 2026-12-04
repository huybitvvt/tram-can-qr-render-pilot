# Trạm Cân QR rc95 — chặn số cân âm và chống kẹt ô `-- kg`

rc95 giữ nguyên toàn bộ bộ đọc PP-OCRv6 Small + hậu kiểm LED `led-glyph-v2`
của rc94 (xử lý `7 → 2` và `7 → 1`, chạy offline trên CPU), đồng thời vá triệt
để sự cố thực tế tại xưởng khi đầu cân đang bị số âm (ví dụ `-6.30 kg` do bấm
nhầm `TARE`/lệch điểm 0):

1. **Chặn số cân âm (`< 0`) ngay từ luồng đọc live & chụp thủ công:**
   - `LocalLiveReader.preview()` không bao giờ đánh dấu `ỔN ĐỊNH` cho số cân âm
     và hủy ngay trạng thái ổn định trước đó nếu cân chuyển sang âm.
   - `LocalLiveReader.claim()` từ chối số cân âm trước khi ghi bất kỳ bản nháp
     ảnh (`photo_drafts`) hay bản ghi nào (áp dụng cho cả cân sản xuất, chụp giữ
     ảnh thủ công và cân hàng lỗi hỏng).
   - Giao diện vẫn hiển thị rõ giá trị cân âm bằng màu đỏ kèm hướng dẫn trực tiếp:
     **`CÂN ĐANG ÂM (-6.30 kg) · bấm ZERO/TARE trên đầu cân về 0.00`**, và khóa
     không cho `Space` lấy số âm.
2. **Tự dọn ô chụp khi gặp lỗi dữ liệu vĩnh viễn (HTTP 4xx):**
   - Nếu `/api/local/capture` trả mã lỗi xác thực/dữ liệu 4xx (như số không hợp
     lệ hoặc token hết hạn), giao diện tự dọn ảnh/job lỗi chưa lưu của ô đó để
     công nhân kiểm tra cân và nhấn `Space` chụp lại ngay, không còn bị kẹt trạng
     thái `Đã chụp · -- kg` lặp lỗi khi nhấn `Space`.
   - Các lỗi tạm thời (timeout, mất kết nối hoặc lỗi ổ đĩa HTTP 5xx) vẫn giữ
     nguyên đúng ảnh và `event_id` để thử lại an toàn như các bản trước.

## Cài đặt và cập nhật

Đóng ứng dụng, bấm **Cập nhật Trạm Cân QR** trên màn hình Desktop hoặc tải một
trong hai bộ cài:

- [TramCanQR-Setup.exe](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc95/TramCanQR-Setup.exe)
- [TramCanQR-Setup-0.2.0-rc95.exe](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc95/TramCanQR-Setup-0.2.0-rc95.exe)
- [CAP-NHAT-BAN-MOI.cmd](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc95/CAP-NHAT-BAN-MOI.cmd)
- [SHA256SUMS.txt](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc95/SHA256SUMS.txt)

Hai bộ cài có cùng nội dung; chỉ cần tải một. Cài đè (không gỡ bản cũ), mở lại
ứng dụng và nhấn **Ctrl+F5** trên trang đang mở. Phiên bản phải là
**0.2.0-rc95**. Dữ liệu, ảnh, cấu hình (`config.env`) và mã trạm được giữ nguyên.

Xem [kiểm chứng rc95](validation-rc95.md),
[ghi chú rc94](release-notes-0.2.0-rc94.md) và
[nguồn gốc model](LED-GLYPH-MODEL.md).
