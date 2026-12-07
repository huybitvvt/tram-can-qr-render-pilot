# Trạm Cân QR — rc98

Ở mục **Phiếu cân**, nhập hoặc chọn **Lệnh sản xuất** và **Mã SP** trước khi cân.
Khối **Thông tin chung** được ghim dưới thanh đầu trang khi cuộn, và **Lệnh sản
xuất** cùng **Mã SP** luôn được giữ nguyên sau khi nhấn **Enter** / lưu phiếu,
bấm **Đẩy kho**, **Đẩy Supabase**, **Làm mới** hoặc tải lại trang (`F5`).
Hai ô này chỉ tự làm mới khi người vận hành chủ động đổi **Ngày**, **Ca** hoặc
**Máy** ở dòng phía trên.

rc95 giữ nguyên bộ hậu kiểm chữ số LED `led-glyph-v2` của rc94 (xử lý `7 → 2` và
`7 → 1` chạy offline trên CPU cùng PP-OCRv6 Small), đồng thời bổ sung:
- Khi đầu cân hiển thị số âm (ví dụ `-6.30 kg` do lệch điểm 0 / bấm nhầm TARE),
  ứng dụng cảnh báo đỏ **`CÂN ĐANG ÂM · bấm ZERO/TARE trên đầu cân về 0.00`** và
  không cho đánh dấu `ỔN ĐỊNH` hay nhấn `Space` chụp số âm.
- Nếu thao tác chụp bị từ chối do lỗi dữ liệu (HTTP 4xx), ô cân tự được dọn sạch
  để nhấn `Space` chụp lại ngay thay vì kẹt ở trạng thái `Đã chụp · -- kg`.
Luôn đối chiếu số cân thật trước khi lưu.

Mở camera là ứng dụng tự đọc **live liên tục**. Khi hiện **ỔN ĐỊNH**, nhấn
**Space** để lấy đúng số và ảnh đã đọc vào ô cân đang chọn. Không cần bấm nút
để bắt đầu nhận diện. **Chụp ảnh / Giữ ảnh** là chế độ thủ công khi cần.

Đóng ứng dụng, bấm **Cập nhật Trạm Cân QR** hoặc tải bộ cài từ GitHub Release
và cài đè. Mở lại ứng dụng và nhấn **Ctrl+F5** trên trang đang mở. Phiên bản
hiển thị với bộ cài này là **0.2.0-rc98**. Dữ liệu, ảnh, cấu hình và mã trạm được giữ nguyên.
Nếu nhận sai hoặc không ra số, bấm **Xuất ảnh + OCR** rồi gửi tệp JSON cho
người hỗ trợ. Tệp chứa đúng ảnh camera và kết quả, không tự ghi phiếu cân.

## Đếm cuộn ra máy — bản thử

1. Mở mục **Đếm cuộn (thử)**. Chọn **Dùng camera hiện tại** hoặc chọn video
   MP4/WebM để thử. Video được xử lý lần lượt theo thời gian nguồn, không tua vòng.
2. Chọn **Chuyển động · camera cố định** để thử cửa ra máy; giữ camera cố định
   và để vùng ra máy trống khoảng 2 giây đầu cho học nền.
3. Bấm **Kéo chọn vùng ra máy** trên hình; chỉ bao vùng cuộn đi qua. Có thể
   chỉnh bốn tọa độ bằng số phần trăm. Chọn hướng ra và vị trí vạch nằm trong vùng.
4. Bấm **Bắt đầu lượt mới**. Chỉ tăng số khi một vật đã theo dõi đi qua vạch
   đúng hướng; cùng ID không được cộng lại khi đi lui rồi đi ra.
5. **Tạm dừng / Tiếp tục** giữ số đã ghi. **Dừng và lưu kết quả** kết thúc lượt;
   vào lịch sử bên dưới để **Tải CSV**. Kết quả và ảnh nhỏ bằng chứng lưu riêng
   trên máy, không tạo phiếu cân hoặc tự đẩy kho.

**RF-DETR Nano · thử nghiệm** được đóng gói sẵn, chạy CPU/offline, không cần
API key hoặc tải model tại xưởng. Đây là model COCO tổng quát, chưa huấn luyện
riêng cho cuộn của xưởng: có thể bắt nhầm cân/đồ vật hoặc bỏ sót cuộn.
**Thử ảnh nhận diện** chỉ vẽ vùng vật thể tìm được; số qua vạch của ảnh tĩnh là 0.

Camera chuyển động, người che khuất, cuộn dính nhau hoặc tốc độ quá nhanh đều
có thể gây đếm sai. Chọn vùng chỉ có cuộn đi ra, đối chiếu số tay/video thực tế.
Nguồn gián đoạn không được tự bù số. Đếm ngược hướng không trừ tổng đã ghi.
Sau khi dừng, một lượt mới có bộ theo dõi mới. Chưa dùng số thử để tự chốt kho.

Camera/video đổi nguồn, tua lùi hoặc đổi độ phân giải phải mở lượt mới.
Không mở hai ứng dụng cùng chiếm một camera USB.
Kết quả nằm trong thư mục dữ liệu ứng dụng `data\roll-counter`, tách khỏi DB cân.

## Cân hàng lỗi hỏng

Chọn mục **Cân hàng lỗi hỏng**, chọn **NKM**, **NC** hoặc **RM** tại ô
**Mã QR / Loại hàng hỏng**, kiểm tra ngày/ca/máy rồi bấm **Chụp và lưu hàng hỏng**.
Hệ thống đọc đúng một ảnh và lưu phiếu local; không chụp lõi, không trừ lõi hoặc bì.
Kiểm tra ảnh và số cân đã lưu trước khi đẩy kho. OCR chưa đọc được số thì chưa lưu phiếu.

Đẩy Supabase, chọn các dòng cùng loại rồi **Nhập kho** như bình thường.
Loại kho tự chọn **Kho hàng hỏng**. Đẩy riêng hàng hỏng và thành phẩm.
Mỗi lần cân có mã riêng, nên có thể cân NKM/NC/RM nhiều lần.

Nếu chưa nhận xác nhận lưu, bấm **Thử lưu lại đúng ảnh** để dùng lại đúng lần cân.
Muốn đổi ảnh thì bấm **Bỏ ảnh chưa lưu**. Không đổi loại khi ảnh đang chờ lưu.
Luồng này lấy số từ một ảnh chụp thủ công; không xác nhận cân đã ổn định.

## Nâng cấp máy đang dùng rc80/rc82

1. Hoàn tất/lưu lượt cân đang làm và đóng bản OCR thử nếu đang mở cùng camera.
2. Bấm shortcut **Cập nhật Trạm Cân QR**. File cập nhật tự tải bản mới, kiểm tra
   SHA-256, đóng ứng dụng, cài đè rồi mở lại.
3. Hoặc tải **TramCanQR-Setup.exe** về cài đè đúng thư mục hiện tại.
4. Nếu trình duyệt còn hiện giao diện cũ, nhấn **Ctrl+F5**.

Không cần cài Python, GPU, API key, sao chép `.env` hoặc xóa dữ liệu.

## Cân khi mất Internet

- Mở ứng dụng tại `http://127.0.0.1:8080`, chọn đúng camera và vùng số cân.
- Chờ số ổn định, chọn ô và nhấn **Space**. Khi hiện **ĐÃ LƯU LOCAL**, số và
  ảnh đã được ghi trên máy; ứng dụng tự chọn ô còn thiếu tiếp theo.
- Đọc QR chạy sau bước lưu local. Nếu chưa có mã, dùng máy quét hoặc nhập mã
  rồi bấm **Lưu phiếu cân**. Phiếu được ghi local; Supabase đồng bộ sau khi có mạng.
- Nếu báo chưa xác nhận lưu local, Space thử lại đúng ảnh/ID. Bấm **Bỏ** để lấy
  ảnh mới. Không coi ảnh đang hiển thị là đã lưu khi chưa có xác nhận thành công.
- Camera DirectShow/Media Foundation mất hình sẽ thử mở lại đúng camera tối đa
  hai lần. Nếu vẫn lỗi, kiểm tra USB rồi bấm **Mở camera**. Các ô đã lấy được giữ.
- Lệnh sản xuất cần được chọn sẵn hoặc nhập tay nếu không tải được danh mục lúc
  mất mạng. Việc nhập kho và xác minh QR trên các máy khác cần mạng/đồng bộ sau.

## Giữ ảnh khi cân dao động

1. Bấm **Chụp ảnh / Giữ ảnh** ngay cạnh nút camera. Khung hình được giữ lại,
   OCR đọc một lần trên chính ảnh đó; các ô cân chưa thay đổi.
2. Kiểm tra số trên ảnh. Chọn ô cân lõi/SP cần lấy rồi nhấn **Space** hoặc
   nút **Chụp cân lõi / Chụp cân SP**. Chỉ khi hiện **ĐÃ LƯU LOCAL** thì ảnh
   và số đã ghi trên máy. Đây là lấy số thủ công, không xác nhận cân ổn định.
3. Bấm **Chụp lại** để lấy ảnh mới cho ô tiếp theo, hoặc **Tiếp tục live**.
   Mỗi ảnh chỉ dùng cho một ô cân; ảnh giữ quá 10 phút phải chụp lại.

## Phiếu đẩy kho

Bản in có tên **Phiếu đẩy kho từ trạm cân AI**, chữ ký **Công nhân SX** và
cột **Giờ đẩy** (giờ Việt Nam), lấy từ thời điểm đẩy kho đã lưu. Dòng cũ thiếu
thời điểm hiện `--`. Tên công nhân để ký/ghi tay; chưa tự điền trưởng máy.

Cài cho tài khoản Windows hiện tại. Bộ cài chưa ký số; chỉ dùng file từ repo
phát hành và checksum đi kèm, không tắt Defender.

## Dữ liệu cũ

DB, ảnh, bản nháp, metadata phiên, cấu hình trạm/cloud/kho vẫn ở
`%LOCALAPPDATA%\TramCanQR`. Tên EXE/thư mục cài/AppId/kênh cập nhật giữ như rc80.
Lần đầu rc82 sao lưu DB hiện tại (gồm WAL), config và metadata phiên chờ tại
`backups\before-rapidocr-rc82-*`; ảnh được giữ nguyên đường dẫn gốc.

Không lấy DB của bản cũ ghi đè lên dữ liệu hiện tại. Không đổi/xóa file
`config.env` khi nâng cấp. Dù config cũ còn ghi Gemini/YOLO, rc82 tự chọn OCR local
ở lúc khởi động; không dùng key Gemini để đọc cân.

## Camera và lấy số

1. Mở **Tram Can QR**. Giao diện ở `http://127.0.0.1:8080` trên chính máy xưởng.
2. Chọn **Camera 0**, **DirectShow**, bấm **Mở camera**. Thiếu hình: thử Camera 1/2
   hoặc đổi sang **Media Foundation** rồi mở lại. **Dừng** nhả camera.
3. Chọn **Trình duyệt** nếu muốn dùng danh sách camera/nguồn ảo của rc80.
   Có thể tiếp tục sử dụng cách gán camera và camera ảo đã có.
4. Bấm **Chọn vùng số cân**, kéo bao trọn đúng một dòng số, gồm chữ số đầu/cuối
   và dấu thập phân. Tránh lấy lẫn Tare/Net. **Esc** hủy thao tác chọn.
5. Hoặc bấm **Tự tìm LED đỏ** để phần mềm tự tìm vùng. Vùng chọn bằng tay
   được nhớ theo trạm/camera/driver trên trình duyệt hiện tại.
6. **Cân luôn có 2 số thập phân** mặc định bật, như bản Small đã thử tại xưởng:
   chuỗi `633` được diễn giải là `6,33 kg`. Tắt nếu muốn bắt buộc OCR thấy dấu
   thập phân và đủ hai số sau dấu. Đơn vị OCR hiện là **kg**.
7. Chờ hiện **ỔN ĐỊNH** sau ba lần đọc cùng số. Chọn ô **Cân lõi/Cân SP** của
   cuộn cần lấy, nhấn **Space** hoặc nút đọc ô cân. Số hiện tại được điền ngay;
   ảnh bằng chứng và số đến từ cùng khung hình, không OCR lại sau khi chụp.
8. Đối chiếu ảnh, số và QR. Lưu từng cuộn hoặc Enter/Lưu tất cả theo luồng rc80.

Đổi camera, dừng camera, đổi vùng hoặc đổi cách đọc thập phân sẽ bỏ kết quả live
cũ và chờ số mới. Kết quả quá 2,3 giây trên giao diện không được dùng cho Space.
Camera đổi vị trí thì chọn lại vùng LED.

**Xem chuỗi OCR** hiển thị kết quả đọc thô. **Mở ảnh thử…** chỉ đọc ảnh có sẵn,
không tự lưu phiếu; ảnh thử không được coi là kết quả live ổn định.
Ảnh backup có panel zoom phía dưới dễ hơn ảnh camera gốc; nên thử cảnh gốc.

## Các chức năng cũ

Giữ QR/máy quét QR, nhiều cuộn và cặp lõi–sản phẩm, trạng thái/lý do lỗi,
ghi chú, kiểm kho, danh sách, sửa/đọc lại, lọc bản ghi, đồng bộ Supabase,
đẩy kho, xử lý trùng và bản nháp. Luồng ghi/sync dữ liệu giữ như rc80.
Live preview không tự tạo phiếu hay ảnh chụp. Space/nút lấy số mới lưu ảnh
tạm; nút Lưu/Enter xác nhận phiếu theo luồng cũ.

Nhận diện chạy offline bằng **RapidOCR + PP-OCRv6 Small, CPU**. Internet cần
khi đồng bộ cloud hoặc tải cập nhật. Không cần trả phí API để đọc cân.

Model vẫn có thể nhầm chữ số dù ba khung hình cùng kết quả. Luôn đối chiếu số
trước khi lưu; nếu sai, chỉnh vùng/ánh sáng/góc camera hoặc nhập số đã đối chiếu.

## Cài máy mới

Windows 10/11 x64 → chạy **TramCanQR-Setup.exe** → chọn đúng trạm 01–10.
Mỗi máy tính chọn một số trạm khác nhau. Ví dụ máy thứ 10 chọn **Trạm 10**,
ứng dụng tạo `gateway-10`, `station-10`, `camera-10`; mỗi máy vẫn chạy một trạm.
Lần cài đầu tạo cấu hình riêng. Điền bộ Supabase/kho của trạm nếu cần đồng bộ;
không sao chép cấu hình nhận dạng trạm khác. Máy chỉ đọc cân local không cần key.

## Khi không có hình

- Đóng ứng dụng khác đang chiếm camera rồi mở lại; thử đúng số camera/driver.
- Kiểm tra Windows Settings → Privacy → Camera → cho phép desktop apps.
- Camera trình duyệt cần cho phép quyền camera ở Edge/Chrome.
- Nếu nguồn camera thay đổi, bấm Làm mới/gán lại nguồn hoặc dùng camera USB theo số.
- Đóng tab trình duyệt không đồng nghĩa thoát backend; camera native tự nhả
  khi không còn được trang giao diện hỏi hình trong khoảng 8 giây.

Log ứng dụng: `%LOCALAPPDATA%\TramCanQR\logs\app.log`.
Không gửi nội dung `config.env` hoặc API/token cho người không có quyền.
