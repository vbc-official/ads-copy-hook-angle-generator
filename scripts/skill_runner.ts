import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
