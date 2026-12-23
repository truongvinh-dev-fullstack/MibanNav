# BandNav Mini (Xiaomi Smart Band 9 - Vela Quick App)

Ứng dụng dẫn đường turn-by-turn **BandNav Mini** viết theo chuẩn **Xiaomi Vela JS Quick App** (`.rpk`), tối ưu riêng cho màn hình AMOLED hẹp **192 x 490 px** của **Xiaomi Smart Band 9**.

## 1. Cấu trúc dự án

```text
MibanNav/
├── package.json
├── README.md
└── src/
    ├── manifest.json
    ├── app.ux
    ├── common/
    │   ├── logo.png                      # Icon 192x192
    │   └── icons/
    │       ├── arrow_straight.png        # 128x128
    │       ├── arrow_left.png
    │       ├── arrow_right.png
    │       ├── arrow_slight_left.png
    │       ├── arrow_slight_right.png
    │       ├── arrow_u_turn.png
    │       ├── arrow_roundabout.png
    │       └── arrow_arrive.png
    ├── pages/
    │   └── index/
    │       └── index.ux                  # UI dẫn đường 192x490 + keepScreenOn
    └── services/
        └── bandReceiver.js               # @system.interconnect + chunk ghép ảnh + rung + mock
```

## 2. Giao thức dữ liệu JSON (`BandNavIOS` -> Mi Band 9)

### a. Gói Metadata điều hướng (`nav`)
```json
{
  "type": "nav",
  "arrow": "right",
  "dist": "150 m",
  "street": "Xuan Thuy",
  "eta": "13:45",
  "vibrate": 2,
  "mode": "map"
}
```
- `arrow`: `straight` | `left` | `right` | `slight_left` | `slight_right` | `u_turn` | `roundabout` | `arrive`
- `vibrate`: `0` (không rung), `1` / `2` / `3` nhịp ngắn (`@system.vibrator`).
- `mode`: `"map"` (hiện bản đồ mini + mũi tên nhỏ) hoặc `"arrow"` (ẩn bản đồ, hiện mũi tên lớn ở giữa).

### b. Gói Ảnh bản đồ mini (`map_img`)
```json
{
  "type": "map_img",
  "id": "frame_001",
  "seq": 0,
  "total": 4,
  "size": 3046,
  "payload": "<base64_chunk>"
}
```
- `seq`: đánh số từ `0` đến `total - 1` (tối đa `32` chunk).
- `size` *(tùy chọn)*: tổng kích thước byte ảnh (giới hạn tối đa `48 KB`, quá ngưỡng sẽ bị hủy ngay để tránh tràn RAM Mi Band 9).
- `payload`: chuỗi Base64 của chunk ảnh (vẫn hỗ trợ `data` làm fallback).
- Hỗ trợ JPEG (khuyến nghị trên Mi Band 9) và PNG. Kiểm tra magic bytes trước khi ghi đè vào duy nhất 1 file `internal://files/map_latest.jpg` (`192 x 240 px`) qua `@system.file` (`writeArrayBuffer`), tự động thêm `?t=<timestamp>` để `<image>` vẽ lại ảnh mới và tự hủy chunk lỗi/quá hạn 4 giây để tránh tràn RAM.

## 3. Cài đặt Vela Quick App CLI & Build `.rpk` (không cần AIoT-IDE)

```powershell
# Cài đặt aiot-toolkit vào dự án (tương thích Node.js v24 trên Windows)
npm install --save-dev aiot-toolkit

# Build debug (tự dùng chứng chỉ debug mặc định của aiot-toolkit)
npm run build
# -> D:\Vinh\MibanNav\dist\com.bandnav.mini.debug.1.0.0.rpk

# Build release (cần chứng chỉ tự ký/release tại sign\release\private.pem & certificate.pem)
npm run release
```

## 4. Chạy thử trên AIoT-IDE Simulator (tùy chọn)

1. Mở **AIoT-IDE** -> **File -> Open Folder** -> chọn thư mục `d:\Vinh\MibanNav`.
2. Đảm bảo đã cài Emulator target **Xiaomi Smart Band 9 (192x490)**.
3. Nhấn **Start / Debug** để chạy app trên Simulator.
4. **Nhấn giữ (long-press)** vào vùng dưới cùng (tên đường / ETA) để bật/tắt **DEMO mode** (tự giả lập dữ liệu `nav`, rung, ghép 4 chunk ảnh bản đồ mini và chuyển đổi `mode: "map"` / `"arrow"` mỗi 4 giây).
   - *Mẹo*: có thể đổi tạm `useMock: true` trong `src/pages/index/index.ux` (`onInit`) nếu muốn Simulator tự chạy Demo ngay khi mở app.

## 5. Nạp vào Mi Band 9 qua POCO C40

1. Trong **AIoT-IDE**, mở Terminal hoặc thanh công cụ Build:
   - Build thử nghiệm: `npm run build` (xuất file `.rpk` debug trong thư mục `dist/`).
   - Build bản Release: tạo chứng chỉ ký số (Private Key & Certificate `sign/release/`) trong AIoT-IDE -> chạy `npm run release`.
2. Chuyển file `.rpk` sang điện thoại **POCO C40** (USB, Google Drive hoặc Bluetooth/Nearby Share).
3. Trên **POCO C40**, dùng công cụ cài Quick App cho Mi Band 9 (ví dụ **Notify for Xiaomi**, **Mi Fitness Mod**, hoặc trình cài Vela `.rpk` tương thích với firmware của vòng tay) để nạp file `.rpk` vào Mi Band 9.

> **Lưu ý quan trọng về `@system.interconnect`:**
> Giao thức gốc `@system.interconnect` của Xiaomi Vela yêu cầu `package` trong `src/manifest.json` (`com.bandnav.mini`) và **chứng chỉ ký số** phải khớp với app Android đi kèm trên điện thoại ghép nối (hoặc đi qua app bridge trên POCO C40). Khi truyền từ **iPhone (`BandNavIOS`)**, bạn cần giữ POCO C40 hoặc app bridge tương thích chuyển tiếp đúng payload JSON trên cùng kênh Interconnect/BLE.
