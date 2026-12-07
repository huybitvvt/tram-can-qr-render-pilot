# Trạm Cân QR 0.2.0-rc98 — cố định Lệnh sản xuất và Mã SP khi thao tác

rc98 giữ nguyên toàn bộ bộ đọc PP-OCRv6 Small + hậu kiểm LED `led-glyph-v2`,
chặn số cân âm của rc95 và thanh **Thông tin chung** ghim cố định của rc97,
đồng thời khắc phục lỗi mất **Lệnh sản xuất** và **Mã SP (mặt hàng)** khi thao
tác ở khu vực bên dưới:

- **Giữ nguyên Lệnh sản xuất & Mã SP sau khi nhấn `Enter` / Lưu phiếu:** bỏ tự
  động xóa trắng `order`, `productCode` và danh sách gợi ý Mã SP trong
  `prepareNextCapture()`. Công nhân cân liên tục nhiều cuộn cùng lệnh và mặt
  hàng không phải nhập lại sau mỗi lần lưu.
- **Giữ nguyên khi tải lại trang (`F5`), thao tác Đẩy kho, Đẩy Supabase, Làm
  mới hoặc chuyển tab:** khôi phục lại `order` và `productCode` đã lưu trong
  `localStorage`, đồng thời tránh ghi đè ô đang nhập khi tải lại gợi ý LSX.
- **Chặn phím tắt lọt từ hộp thoại Đẩy kho và các modal khác:** khi `#nhapKhoModal`,
  `#nhapKhoSummaryModal`, `#rollBatchModal`, `#weightAlertModal`, `#recordImageModal`,
  `#cameraSetupModal` hoặc `#listEditModal` đang mở, phím `Enter`/`Space`/`Backspace`
  không kích hoạt ngầm thao tác cân/lưu ở form bên dưới.
- **Giữ nguyên các ràng buộc an toàn:** lần đầu chưa nhập LSX hoặc Mã SP vẫn nhắc
  nhập trước khi cân/lưu; khi người dùng chủ động đổi **Ngày**, **Ca** hoặc **Máy**
  ở dòng phía trên thì mới xóa LSX/Mã SP cũ để chọn theo bộ lọc mới.

## Cài đặt và cập nhật

Đóng ứng dụng, bấm **Cập nhật Trạm Cân QR** trên màn hình Desktop hoặc tải một
trong hai bộ cài:

- [TramCanQR-Setup.exe](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc98/TramCanQR-Setup.exe)
- [TramCanQR-Setup-0.2.0-rc98.exe](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc98/TramCanQR-Setup-0.2.0-rc98.exe)
- [CAP-NHAT-BAN-MOI.cmd](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc98/CAP-NHAT-BAN-MOI.cmd)
- [SHA256SUMS.txt](https://github.com/huybitvvt/tram-can-qr-render-pilot/releases/download/v0.2.0-rc98/SHA256SUMS.txt)

Hai bộ cài có cùng nội dung; chỉ cần tải một. Cài đè (không gỡ bản cũ), mở lại
ứng dụng và nhấn **Ctrl+F5** trên trang đang mở. Phiên bản phải là
**0.2.0-rc98**. Dữ liệu, ảnh, cấu hình (`config.env`) và mã trạm được giữ nguyên.

Xem [kiểm chứng rc98](validation-rc98.md) và [ghi chú rc97](release-notes-0.2.0-rc97.md).
