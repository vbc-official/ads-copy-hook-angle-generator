#!/usr/bin/env python3
"""Python runner and input validator for ads-copy-hook-angle-generator."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "147",
  "slug": "ads-copy-hook-angle-generator",
  "title": "Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng",
  "description": "Xây dựng ma trận 12 góc tiếp cận (Ad Angles & Hooks) dựa trên 5 tầng nhận thức khách hàng của Eugene Schwartz (Unaware -> Most Aware), giúp đa dạng hóa thông điệp quảng cáo và mở rộng tệp khách hàng mới.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông tin sản phẩm & USP",
      "detail": "Sản phẩm là gì, cơ chế hoạt động khác biệt so với đối thủ, giá bán và ưu đãi hiện có."
    },
    {
      "field": "Nỗi đau & Mong muốn khách hàng",
      "detail": "Top 3-5 vấn đề khách hàng gặp phải và kết quả thực tế họ mong muốn đạt được."
    },
    {
      "field": "Rào cản mua hàng (Objections)",
      "detail": "Những lý do phổ biến khiến khách chần chừ (sợ đắt, sợ không hợp, sợ khó dùng, mất thời gian)."
    },
    {
      "field": "Kênh triển khai chính",
      "detail": "Meta Ads (Text + Visual), TikTok Video (3s Hook) hay Google/YouTube."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Ánh xạ sản phẩm vào 5 tầng nhận thức khách hàng",
      "actions": [
        "Xác định tỷ trọng tệp khách: Tầng Most Aware/Product Aware là tệp nhỏ (Retargeting/Search); Tầng Problem/Solution/Unaware là đại dương xanh để Scale ngân sách.",
        "Liệt kê thông điệp cốt lõi tương ứng: Tầng cao nói về Offer/Giá; Tầng giữa nói về Cơ chế/So sánh; Tầng thấp nói về Câu chuyện/Nỗi đau ẩn giấu."
      ]
    },
    {
      "stepTitle": "Triển khai 4 góc Hook cho tầng Unaware & Problem-Aware (Mở rộng tệp lạnh)",
      "actions": [
        "Góc 1 (Sai lầm phổ biến): '3 sai lầm khiến bạn [làm mãi không đạt kết quả X]'; Góc 2 (Dấu hiệu cảnh báo): 'Nếu bạn đang thấy [triệu chứng Y], đừng bỏ qua...'.",
        "Góc 3 (Câu chuyện đồng cảm/POV): Kể lại tình huống đời thường gây ức chế mà khách hàng thấy mình trong đó; Góc 4 (Sự thật gây bất ngờ): Số liệu/nghiên cứu phá vỡ lầm tưởng cũ."
      ]
    },
    {
      "stepTitle": "Triển khai 4 góc Hook cho tầng Solution-Aware & Product-Aware (Thuyết phục)",
      "actions": [
        "Góc 5 (Cơ chế độc quyền - New Mechanism): Giải thích TẠI SAO cách cũ thất bại và cơ chế mới giải quyết được; Góc 6 (So sánh đối đầu - Us vs Them): Bảng so sánh trực quan ưu thế vượt trội.",
        "Góc 7 (Demo chứng minh thực tế): Thử nghiệm trực tiếp độ bền/hiệu quả trước ống kính; Góc 8 (Social Proof / Case Study): Kết quả thật từ khách hàng tương đồng."
      ]
    },
    {
      "stepTitle": "Triển khai 4 góc Hook cho tầng Most Aware & Xử lý từ chối (Chốt đơn)",
      "actions": [
        "Góc 9 (Xử lý rào cản giá/độ khó): Chia nhỏ chi phí theo ngày hoặc chứng minh chỉ mất 2 phút sử dụng; Góc 10 (Đảm bảo không rủi ro): Bảo hành/Dùng thử/Hoàn tiền.",
        "Góc 11 (Khan hiếm/Cấp bách thật): Giới hạn số lượng quà tặng hoặc hạn chót chương trình; Góc 12 (Offer Stack): Tổng hợp giá trị combo nhận được so với giá trả."
      ]
    },
    {
      "stepTitle": "Đóng gói thành Ad Copy + Visual Hook và phân bổ Test",
      "actions": [
        "Viết mỗi góc thành 1 mẫu hoàn chỉnh gồm: Headline/3s Hook + Body ngắn gọn (chuẩn 3 dòng đầu trên Meta) + CTA rõ ràng.",
        "Gom 3-4 góc khác nhau vào chiến dịch ABO Testing để tìm ra góc tiếp cận có CPA thấp nhất cho từng phân khúc tệp."
      ]
    }
  ],
  "rules": [
    "Quy tắc 3 dòng đầu (Above the Fold trên Meta Feed): 125 ký tự đầu tiên phải chứa trọn vẹn Hook để người dùng bấm 'Xem thêm'.",
    "Tỷ lệ thử nghiệm góc tiếp cận: Luôn test ít nhất 3 tầng nhận thức khác nhau (1 góc Pain/Story, 1 góc Mechanism/Demo, 1 góc Offer/Proof) thay vì chỉ test biến thể câu chữ cùng 1 góc.",
    "Cấu trúc 1 mẫu Ad Copy chuẩn: Hook (Thu hút) -> Agitate/Story (Đồng cảm) -> Mechanism/Proof (Chứng minh) -> Offer & CTA (Hành động)."
  ],
  "pitfalls": [
    "Viết toàn bộ bài quảng cáo ở tầng Most Aware ('Giảm 30% mua ngay') để chạy cho tệp khách lạnh chưa từng biết mình có vấn đề đó.",
    "Lạm dụng ngôn từ tiêu cực hoặc khẳng định tuyệt đối ('Cam kết khỏi 100%', 'Bạn đang bị...') làm giảm chất lượng tài khoản và bị khóa quảng cáo.",
    "Thử nghiệm 10 mẫu quảng cáo nhưng thực chất cả 10 mẫu đều chung 1 góc tiếp cận, chỉ đổi vài chữ đồng nghĩa."
  ],
  "checklist": [
    "Ma trận hoàn chỉnh 12 góc Hook & Ad Angles chia theo 5 tầng nhận thức cho sản phẩm cụ thể.",
    "12 bản nháp Headline / 3-Second Hook + Nội dung thân bài + Gợi ý hình ảnh/video đi kèm.",
    "Bảng đối chiếu ngôn từ an toàn chính sách (thay thế từ nhạy cảm nếu có).",
    "Kế hoạch đưa 12 góc vào lộ trình A/B Testing 4 tuần."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
