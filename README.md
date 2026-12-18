# Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-copy-hook-angle-generator` | **Giấy phép:** MIT

Xây dựng ma trận 12 góc tiếp cận (Ad Angles & Hooks) dựa trên 5 tầng nhận thức khách hàng của Eugene Schwartz (Unaware -> Most Aware), giúp đa dạng hóa thông điệp quảng cáo và mở rộng tệp khách hàng mới.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Đội ngũ viết bài/làm video quảng cáo bị cạn ý tưởng, quanh đi quẩn lại chỉ viết các bài giảm giá hoặc liệt kê tính năng sản phẩm.
- Quảng cáo chỉ đánh được vào nhóm khách đã biết rõ sản phẩm (Most Aware) nên tệp nhanh chóng bị bão hòa và khó scale ngân sách lớn.
- Cần bộ khung sáng tạo nội dung bài bản để sản xuất hàng loạt biến thể test cho Meta, TikTok, Google và Landing Page.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-copy-hook-angle-generator` để thực hiện: Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Mô hình 5 tầng nhận thức khách hàng (5 Stages of Awareness - Eugene Schwartz): Unaware, Problem-Aware, Solution-Aware, Product-Aware, Most Aware.
- Nguyên lý Mass Desire & Market Sophistication: khi thị trường đã bão hòa lời hứa thông thường, cần đánh vào cơ chế mới (New Mechanism) hoặc trải nghiệm cá nhân hóa.
- Tuân thủ quy định quảng cáo nền tảng và Luật Quảng cáo (không phóng đại công dụng, không cam kết 100%, không miệt thị ngoại hình).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin sản phẩm & USP** | Sản phẩm là gì, cơ chế hoạt động khác biệt so với đối thủ, giá bán và ưu đãi hiện có. |
| **Nỗi đau & Mong muốn khách hàng** | Top 3-5 vấn đề khách hàng gặp phải và kết quả thực tế họ mong muốn đạt được. |
| **Rào cản mua hàng (Objections)** | Những lý do phổ biến khiến khách chần chừ (sợ đắt, sợ không hợp, sợ khó dùng, mất thời gian). |
| **Kênh triển khai chính** | Meta Ads (Text + Visual), TikTok Video (3s Hook) hay Google/YouTube. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin sản phẩm & USP": "<Sản phẩm là gì, cơ chế hoạt động khác biệt so vớ>",
  "Nỗi đau & Mong muốn khách hàng": "<Top 3-5 vấn đề khách hàng gặp phải và kết quả th>",
  "Rào cản mua hàng (Objections)": "<Những lý do phổ biến khiến khách chần chừ (sợ đắ>",
  "Kênh triển khai chính": "<Meta Ads (Text + Visual), TikTok Video (3s Hook)>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Ánh xạ sản phẩm vào 5 tầng nhận thức khách hàng
  - Xác định tỷ trọng tệp khách: Tầng Most Aware/Product Aware là tệp nhỏ (Retargeting/Search); Tầng Problem/Solution/Unaware là đại dương xanh để Scale ngân sách.
  - Liệt kê thông điệp cốt lõi tương ứng: Tầng cao nói về Offer/Giá; Tầng giữa nói về Cơ chế/So sánh; Tầng thấp nói về Câu chuyện/Nỗi đau ẩn giấu.

### Bước 2: Triển khai 4 góc Hook cho tầng Unaware & Problem-Aware (Mở rộng tệp lạnh)
  - Góc 1 (Sai lầm phổ biến): '3 sai lầm khiến bạn [làm mãi không đạt kết quả X]'; Góc 2 (Dấu hiệu cảnh báo): 'Nếu bạn đang thấy [triệu chứng Y], đừng bỏ qua...'.
  - Góc 3 (Câu chuyện đồng cảm/POV): Kể lại tình huống đời thường gây ức chế mà khách hàng thấy mình trong đó; Góc 4 (Sự thật gây bất ngờ): Số liệu/nghiên cứu phá vỡ lầm tưởng cũ.

### Bước 3: Triển khai 4 góc Hook cho tầng Solution-Aware & Product-Aware (Thuyết phục)
  - Góc 5 (Cơ chế độc quyền - New Mechanism): Giải thích TẠI SAO cách cũ thất bại và cơ chế mới giải quyết được; Góc 6 (So sánh đối đầu - Us vs Them): Bảng so sánh trực quan ưu thế vượt trội.
  - Góc 7 (Demo chứng minh thực tế): Thử nghiệm trực tiếp độ bền/hiệu quả trước ống kính; Góc 8 (Social Proof / Case Study): Kết quả thật từ khách hàng tương đồng.

### Bước 4: Triển khai 4 góc Hook cho tầng Most Aware & Xử lý từ chối (Chốt đơn)
  - Góc 9 (Xử lý rào cản giá/độ khó): Chia nhỏ chi phí theo ngày hoặc chứng minh chỉ mất 2 phút sử dụng; Góc 10 (Đảm bảo không rủi ro): Bảo hành/Dùng thử/Hoàn tiền.
  - Góc 11 (Khan hiếm/Cấp bách thật): Giới hạn số lượng quà tặng hoặc hạn chót chương trình; Góc 12 (Offer Stack): Tổng hợp giá trị combo nhận được so với giá trả.

### Bước 5: Đóng gói thành Ad Copy + Visual Hook và phân bổ Test
  - Viết mỗi góc thành 1 mẫu hoàn chỉnh gồm: Headline/3s Hook + Body ngắn gọn (chuẩn 3 dòng đầu trên Meta) + CTA rõ ràng.
  - Gom 3-4 góc khác nhau vào chiến dịch ABO Testing để tìm ra góc tiếp cận có CPA thấp nhất cho từng phân khúc tệp.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy tắc 3 dòng đầu (Above the Fold trên Meta Feed): 125 ký tự đầu tiên phải chứa trọn vẹn Hook để người dùng bấm 'Xem thêm'.
- Tỷ lệ thử nghiệm góc tiếp cận: Luôn test ít nhất 3 tầng nhận thức khác nhau (1 góc Pain/Story, 1 góc Mechanism/Demo, 1 góc Offer/Proof) thay vì chỉ test biến thể câu chữ cùng 1 góc.
- Cấu trúc 1 mẫu Ad Copy chuẩn: Hook (Thu hút) -> Agitate/Story (Đồng cảm) -> Mechanism/Proof (Chứng minh) -> Offer & CTA (Hành động).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Viết toàn bộ bài quảng cáo ở tầng Most Aware ('Giảm 30% mua ngay') để chạy cho tệp khách lạnh chưa từng biết mình có vấn đề đó.
- [!] Lạm dụng ngôn từ tiêu cực hoặc khẳng định tuyệt đối ('Cam kết khỏi 100%', 'Bạn đang bị...') làm giảm chất lượng tài khoản và bị khóa quảng cáo.
- [!] Thử nghiệm 10 mẫu quảng cáo nhưng thực chất cả 10 mẫu đều chung 1 góc tiếp cận, chỉ đổi vài chữ đồng nghĩa.

### Checklist đầu ra bắt buộc
- [ ] Ma trận hoàn chỉnh 12 góc Hook & Ad Angles chia theo 5 tầng nhận thức cho sản phẩm cụ thể.
- [ ] 12 bản nháp Headline / 3-Second Hook + Nội dung thân bài + Gợi ý hình ảnh/video đi kèm.
- [ ] Bảng đối chiếu ngôn từ an toàn chính sách (thay thế từ nhạy cảm nếu có).
- [ ] Kế hoạch đưa 12 góc vào lộ trình A/B Testing 4 tuần.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-copy-hook-angle-generator.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-copy-hook-angle-generator` (Windows) hoặc `~/.gemini/config/plugins/ads-copy-hook-angle-generator` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-copy-hook-angle-generator/` vào `.agents/skills/ads-copy-hook-angle-generator` hoặc `.claude/skills/ads-copy-hook-angle-generator`.

### Cấu trúc tệp trong Repository
```text
ads-copy-hook-angle-generator/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-copy-hook-angle-generator/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
