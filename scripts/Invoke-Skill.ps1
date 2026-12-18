<#
.SYNOPSIS
PowerShell runner for standalone skill repository ads-copy-hook-angle-generator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ads-copy-hook-angle-generator'
)

$ErrorActionPreference = 'Stop'
$SkillId = '147'
$SkillSlug = 'ads-copy-hook-angle-generator'
$RepoUrl = 'https://github.com/vbc-official/ads-copy-hook-angle-generator.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin sản phẩm & USP'; Detail = 'Sản phẩm là gì, cơ chế hoạt động khác biệt so với đối thủ, giá bán và ưu đãi hiện có.' },
    @{ Field = 'Nỗi đau & Mong muốn khách hàng'; Detail = 'Top 3-5 vấn đề khách hàng gặp phải và kết quả thực tế họ mong muốn đạt được.' },
    @{ Field = 'Rào cản mua hàng (Objections)'; Detail = 'Những lý do phổ biến khiến khách chần chừ (sợ đắt, sợ không hợp, sợ khó dùng, mất thời gian).' },
    @{ Field = 'Kênh triển khai chính'; Detail = 'Meta Ads (Text + Visual), TikTok Video (3s Hook) hay Google/YouTube.' }
)
$Checklist = @(
    'Ma trận hoàn chỉnh 12 góc Hook & Ad Angles chia theo 5 tầng nhận thức cho sản phẩm cụ thể.',
    '12 bản nháp Headline / 3-Second Hook + Nội dung thân bài + Gợi ý hình ảnh/video đi kèm.',
    'Bảng đối chiếu ngôn từ an toàn chính sách (thay thế từ nhạy cảm nếu có).',
    'Kế hoạch đưa 12 góc vào lộ trình A/B Testing 4 tuần.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Ma trận 12 góc Hook quảng cáo theo tầng nhận thức khách hàng'
            Category = 'Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
