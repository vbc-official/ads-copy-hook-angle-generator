#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="147"
SKILL_SLUG="ads-copy-hook-angle-generator"
REPO_URL="https://github.com/vbc-official/ads-copy-hook-angle-generator.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin sản phẩm & USP" "Sản phẩm là gì, cơ chế hoạt động khác biệt so với đối thủ, giá bán và ưu đãi hiện có."
  printf '  - %s: %s\n' "Nỗi đau & Mong muốn khách hàng" "Top 3-5 vấn đề khách hàng gặp phải và kết quả thực tế họ mong muốn đạt được."
  printf '  - %s: %s\n' "Rào cản mua hàng (Objections)" "Những lý do phổ biến khiến khách chần chừ (sợ đắt, sợ không hợp, sợ khó dùng, mất thời gian)."
  printf '  - %s: %s\n' "Kênh triển khai chính" "Meta Ads (Text + Visual), TikTok Video (3s Hook) hay Google/YouTube."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Ma trận hoàn chỉnh 12 góc Hook & Ad Angles chia theo 5 tầng nhận thức cho sản phẩm cụ thể."
  printf '%s\n' "2. [ ] 12 bản nháp Headline / 3-Second Hook + Nội dung thân bài + Gợi ý hình ảnh/video đi kèm."
  printf '%s\n' "3. [ ] Bảng đối chiếu ngôn từ an toàn chính sách (thay thế từ nhạy cảm nếu có)."
  printf '%s\n' "4. [ ] Kế hoạch đưa 12 góc vào lộ trình A/B Testing 4 tuần."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
