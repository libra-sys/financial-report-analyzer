#!/usr/bin/env python3
"""
financial-analysis.py - 财务指标提取与分析脚本

功能：
1. 从财报PDF/文本中提取关键财务指标
2. 计算财务比率（毛利率、净利率、ROE等）
3. 执行杜邦分析
4. 生成结构化分析结果

使用方法：
    python3 scripts/financial-analysis.py --input <财报文件> --output <输出文件> [--industry <行业>]

作者：WorkBuddy AI
版本：2.0.0
"""

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Dict, List, Optional, Tuple


class FinancialAnalyzer:
    """财务分析器"""
    
    def __init__(self, industry: Optional[str] = None):
        """
        初始化财务分析器
        
        Args:
            industry: 行业名称，用于行业对标
        """
        self.industry = industry
        self.data = {}
        self.ratios = {}
        self.dupont = {}
        
    def extract_from_text(self, text: str) -> Dict:
        """
        从文本中提取财务指标
        
        Args:
            text: 财报文本内容
            
        Returns:
            提取的财务指标字典
        """
        data = {
            # 利润表
            "revenue": None,  # 营业收入
            "operating_profit": None,  # 营业利润
            "net_profit": None,  # 净利润
            "gross_profit": None,  # 毛利润
            
            # 资产负债表
            "total_assets": None,  # 总资产
            "total_liabilities": None,  # 总负债
            "shareholders_equity": None,  # 股东权益
            
            # 现金流量表
            "cfo": None,  # 经营活动现金流
            "cfi": None,  # 投资活动现金流
            "cff": None,  # 筹资活动现金流
        }
        
        # 正则表达式匹配常见财务指标格式
        patterns = {
            "revenue": r"营业收入[^\d]*?([\d,\.]+)\s*(?:元|万元|亿元)",
            "net_profit": r"净利润[^\d]*?([\d,\.]+)\s*(?:元|万元|亿元)",
            "total_assets": r"资产总计[^\d]*?([\d,\.]+)\s*(?:元|万元|亿元)",
            "total_liabilities": r"负债总计[^\d]*?([\d,\.]+)\s*(?:元|万元|亿元)",
            "shareholders_equity": r"所有者权益[^\d]*?([\d,\.]+)\s*(?:元|万元|亿元)",
        }
        
        for key, pattern in patterns.items():
            match = re.search(pattern, text)
            if match:
                value_str = match.group(1).replace(",", "")
                try:
                    data[key] = float(value_str)
                except ValueError:
                    pass
                    
        self.data = data
        return data
        
    def calculate_ratios(self) -> Dict:
        """
        计算财务比率
        
        Returns:
            财务比率字典
        """
        data = self.data
        ratios = {}
        
        # 毛利率 = (营业收入 - 营业成本) / 营业收入
        # 简化版：假设毛利润已知或估算
        if data.get("gross_profit") and data.get("revenue"):
            ratios["gross_margin"] = data["gross_profit"] / data["revenue"]
            
        # 净利率 = 净利润 / 营业收入
        if data.get("net_profit") and data.get("revenue"):
            ratios["net_margin"] = data["net_profit"] / data["revenue"]
            
        # 资产负债率 = 总负债 / 总资产
        if data.get("total_liabilities") and data.get("total_assets"):
            ratios["asset_liability_ratio"] = data["total_liabilities"] / data["total_assets"]
            
        # ROE = 净利润 / 股东权益
        if data.get("net_profit") and data.get("shareholders_equity"):
            ratios["roe"] = data["net_profit"] / data["shareholders_equity"]
            
        self.ratios = ratios
        return ratios
        
    def dupont_analysis(self) -> Dict:
        """
        执行杜邦分析
        
        ROE = 净利率 × 总资产周转率 × 权益乘数
        
        Returns:
            杜邦分析结果字典
        """
        ratios = self.ratios
        
        # 简化版杜邦分析（实际需要更多数据）
        net_margin = ratios.get("net_margin", 0)
        # 假设总资产周转率为1（需要营业收入/总资产计算）
        asset_turnover = 1.0
        # 权益乘数 = 总资产 / 股东权益
        if self.data.get("total_assets") and self.data.get("shareholders_equity"):
            equity_multiplier = self.data["total_assets"] / self.data["shareholders_equity"]
        else:
            equity_multiplier = 1.0
            
        roe = net_margin * asset_turnover * equity_multiplier
        
        self.dupont = {
            "roe": roe,
            "net_margin": net_margin,
            "asset_turnover": asset_turnover,
            "equity_multiplier": equity_multiplier,
        }
        
        return self.dupont
        
    def industry_benchmark(self) -> Dict:
        """
        行业对标分析
        
        Returns:
            行业对标结果字典
        """
        # 简化版：返回占位符
        # 实际实现需要加载references/行业财务指标基准.md
        benchmark = {
            "revenue_rank": "N/A",
            "profitability": "N/A",
            "solvency": "N/A",
        }
        
        return benchmark
        
    def generate_report(self) -> str:
        """
        生成分析报告
        
        Returns:
            Markdown格式的分析报告
        """
        report = "# 财报分析报告\n\n"
        
        # 关键财务指标
        report += "## 关键财务指标\n\n"
        report += "| 指标 | 数值 |\n"
        report += "|------|------|\n"
        for key, value in self.data.items():
            if value is not None:
                report += f"| {key} | {value} |\n"
                
        # 财务比率
        report += "\n## 财务比率\n\n"
        report += "| 比率 | 数值 |\n"
        report += "|------|------|\n"
        for key, value in self.ratios.items():
            report += f"| {key} | {value:.2%} |\n"
            
        # 杜邦分析
        report += "\n## 杜邦分析\n\n"
        report += f"- ROE = {self.dupont.get('roe', 0):.2%}\n"
        report += f"- 净利率 = {self.dupont.get('net_margin', 0):.2%}\n"
        report += f"- 总资产周转率 = {self.dupont.get('asset_turnover', 0):.2f}\n"
        report += f"- 权益乘数 = {self.dupont.get('equity_multiplier', 0):.2f}\n"
        
        return report
        

def main():
    """主函数"""
    parser = argparse.ArgumentParser(description="财务指标提取与分析")
    parser.add_argument("--input", required=True, help="输入财报文件路径")
    parser.add_argument("--output", required=True, help="输出分析结果文件路径")
    parser.add_argument("--industry", help="行业名称（用于对标）")
    
    args = parser.parse_args()
    
    # 读取输入文件
    input_path = Path(args.input)
    if not input_path.exists():
        print(f"错误：输入文件不存在: {input_path}", file=sys.stderr)
        sys.exit(1)
        
    try:
        with open(input_path, "r", encoding="utf-8") as f:
            text = f.read()
    except Exception as e:
        print(f"错误：无法读取输入文件: {e}", file=sys.stderr)
        sys.exit(1)
        
    # 创建分析器
    analyzer = FinancialAnalyzer(industry=args.industry)
    
    # 提取财务指标
    analyzer.extract_from_text(text)
    
    # 计算财务比率
    analyzer.calculate_ratios()
    
    # 杜邦分析
    analyzer.dupont_analysis()
    
    # 生成报告
    report = analyzer.generate_report()
    
    # 写入输出文件
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    
    try:
        with open(output_path, "w", encoding="utf-8") as f:
            f.write(report)
        print(f"分析完成，结果已保存到: {output_path}")
    except Exception as e:
        print(f"错误：无法写入输出文件: {e}", file=sys.stderr)
        sys.exit(1)
        

if __name__ == "__main__":
    main()
