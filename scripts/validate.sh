#!/bin/bash
# validate.sh - 验证financial-report-analyzer输出报告完整性
# 使用方法: bash scripts/validate.sh <report-file>

REPORT_FILE="$1"

if [ -z "$REPORT_FILE" ]; then
    echo "用法: bash scripts/validate.sh <report-file>"
    exit 1
fi

if [ ! -f "$REPORT_FILE" ]; then
    echo "FAIL: 报告文件不存在: $REPORT_FILE"
    exit 1
fi

echo "=== 开始验证报告: $REPORT_FILE ==="
PASS_COUNT=0
FAIL_COUNT=0

# 检查章节完整性
check_section() {
    local section="$1"
    if grep -q "$section" "$REPORT_FILE"; then
        echo "PASS: 找到章节: $section"
        ((PASS_COUNT++))
    else
        echo "FAIL: 缺失章节: $section"
        ((FAIL_COUNT++))
    fi
}

check_section "核心结论"
check_section "关键财务指标"
check_section "杜邦分析"
check_section "行业对标"
check_section "风险预警"
check_section "改进建议"

# 检查表格存在
if grep -q "| --" "$REPORT_FILE"; then
    echo "PASS: 找到Markdown表格"
    ((PASS_COUNT++))
else
    echo "FAIL: 缺失Markdown表格"
    ((FAIL_COUNT++))
fi

# 检查单位标注（财务指标应有单位）
if grep -q "元\|亿\|万\|%" "$REPORT_FILE"; then
    echo "PASS: 找到单位标注"
    ((PASS_COUNT++))
else
    echo "WARN: 可能缺失单位标注"
fi

# 检查风险预警emoji
if grep -q "🔴\|🟡\|🟢" "$REPORT_FILE"; then
    echo "PASS: 找到风险预警标识"
    ((PASS_COUNT++))
else
    echo "FAIL: 缺失风险预警标识"
    ((FAIL_COUNT++))
fi

# 检查是否包含投资建议（不应包含）
if grep -q "买入\|卖出\|推荐\|建议买入\|建议卖出" "$REPORT_FILE"; then
    echo "FAIL: 包含投资建议（不允许）"
    ((FAIL_COUNT++))
else
    echo "PASS: 不包含投资建议"
    ((PASS_COUNT++))
fi

# 总结
echo ""
echo "=== 验证结果 ==="
echo "PASS: $PASS_COUNT"
echo "FAIL: $FAIL_COUNT"

if [ $FAIL_COUNT -eq 0 ]; then
    echo "最终结果: PASS"
    exit 0
else
    echo "最终结果: FAIL"
    exit 1
fi
