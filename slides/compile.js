const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";

const T = {
  primary: "003049", secondary: "0077b6", accent: "00b4d8", light: "90e0ef", bg: "FFFFFF"
};

function badge(s,n){s.addShape(pres.shapes.OVAL,{x:9.3,y:5.1,w:0.4,h:0.4,fill:{color:T.secondary}});s.addText(String(n),{x:9.3,y:5.1,w:0.4,h:0.4,fontSize:12,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle"})}
function bar(s,t){s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:1.05,fill:{color:T.primary}});s.addText(t,{x:0.6,y:0.12,w:8.8,h:0.8,fontSize:30,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true})}

// Slide 1 - Cover
(()=>{
const s=pres.addSlide();s.background={color:T.primary};
s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:0.1,h:5.625,fill:{color:T.accent}});
s.addText("智能财报解读助手",{x:0.7,y:1.2,w:8.6,h:1.4,fontSize:42,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true});
s.addText("Financial Report Analyzer",{x:0.7,y:2.5,w:8.6,h:0.5,fontSize:18,fontFace:"Arial",color:T.accent});
s.addShape(pres.shapes.LINE,{x:0.7,y:3.2,w:2.5,h:0,line:{color:T.light,width:3}});
s.addText("杜邦分析 · 行业对标 · 财务造假预警 · 多准则适配",{x:0.7,y:3.5,w:8.6,h:0.5,fontSize:15,fontFace:"Microsoft YaHei",color:T.secondary});
s.addText("v2.0.0 | CAS/IFRS/US GAAP",{x:0.7,y:4.9,w:8.6,h:0.4,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary});
})();

// Slide 2 - TOC
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"目录 CONTENTS");badge(s,2);
[["01","行业痛点","财报分析的核心挑战"],["02","核心功能","杜邦分析+行业对标+风险预警"],["03","六步工作流","数据提取→分析→对标→预警→报告"],["04","杜邦分析体系","ROE=净利率×周转率×权益乘数"],["05","财务造假预警","三大红线指标自动扫描"],["06","应用场景","审计·投资·风控·跨公司对比"]].forEach((it,i)=>{
const y=1.35+i*0.62;
s.addShape(pres.shapes.OVAL,{x:0.6,y,w:0.42,h:0.42,fill:{color:i<3?T.accent:T.secondary}});
s.addText(it[0],{x:0.6,y,w:0.42,h:0.42,fontSize:13,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle"});
s.addText(it[1],{x:1.2,y:y-0.02,w:3.5,h:0.28,fontSize:17,fontFace:"Microsoft YaHei",color:T.primary,bold:true});
s.addText(it[2],{x:1.2,y:y+0.23,w:3.5,h:0.22,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary});
});
s.addShape(pres.shapes.RECTANGLE,{x:5.5,y:1.2,w:4.1,h:4.0,fill:{color:T.primary},rectRadius:0.1});
s.addText("ROE\n三因素\n拆解",{x:5.5,y:1.5,w:4.1,h:3.5,fontSize:40,fontFace:"Microsoft YaHei",color:T.accent,bold:true,align:"center",valign:"middle",lineSpacingMultiple:1.2});
})();

// Slide 3 - Pains
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"行业痛点");badge(s,3);
[{icon:"📄",title:"格式复杂",desc:"PDF/扫描件/不同准则\n人工提取耗时易出错"},{icon:"📊",title:"分析分散",desc:"利润率/周转率/杠杆率\n缺乏系统性关联分析"},{icon:"⚠",title:"造假难识别",desc:"应收账款异常/现金流\n背离等信号容易遗漏"},{icon:"🌍",title:"准则差异",desc:"CAS/IFRS/USGAAP\n科目不一 直接对比误导"}].forEach((p,i)=>{
const x=0.4+i*2.35;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y:1.4,w:2.15,h:3.6,fill:{color:T.primary},rectRadius:0.1});
s.addText(p.icon,{x,y:1.6,w:2.15,h:0.8,fontSize:36,align:"center"});
s.addText(p.title,{x:x+0.15,y:2.5,w:1.85,h:0.5,fontSize:18,fontFace:"Microsoft YaHei",color:T.accent,bold:true,align:"center"});
s.addText(p.desc,{x:x+0.15,y:3.1,w:1.85,h:1.6,fontSize:12,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.4});
});
})();

// Slide 4 - Core
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"核心功能");badge(s,4);
[{num:"1",title:"多格式提取",desc:"PDF/文本/链接自动\n提取三大报表数据"},{num:"2",title:"杜邦分析",desc:"ROE三因素拆解\n净利率×周转率×杠杆"},{num:"3",title:"行业对标",desc:"营收/盈利/偿债\n多维度行业对比"},{num:"4",title:"造假预警",desc:"应收/现金流/存货\n三大红线自动扫描"},{num:"5",title:"准则适配",desc:"CAS/IFRS/USGAAP\n科目自动映射转换"},{num:"6",title:"风险分级",desc:"红/黄/绿三级预警\n含具体数值和解释"}].forEach((f,i)=>{
const col=i%3,row=Math.floor(i/3),x=0.4+col*3.1,y=1.4+row*2.0;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:2.9,h:1.8,fill:{color:i%2===0?T.primary:T.secondary},rectRadius:0.08});
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+0.12,y:y+0.12,w:0.45,h:0.32,fill:{color:T.accent},rectRadius:0.04});
s.addText(f.num,{x:x+0.12,y:y+0.12,w:0.45,h:0.32,fontSize:12,fontFace:"Arial",color:T.primary,bold:true,align:"center",valign:"middle"});
s.addText(f.title,{x:x+0.12,y:y+0.55,w:2.66,h:0.4,fontSize:17,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true,align:"center"});
s.addText(f.desc,{x:x+0.12,y:y+1.0,w:2.66,h:0.7,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.3});
});
})();

// Slide 5 - Workflow
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"六步工作流程");badge(s,5);
[{num:"1",title:"数据提取",desc:"解析PDF/CSV\n三大报表"},{num:"2",title:"数据清洗",desc:"去除非经常性\n统一会计准则"},{num:"3",title:"杜邦分析",desc:"ROE三因素\n驱动拆解"},{num:"4",title:"行业对标",desc:"营收·盈利·偿债\n多维度排名"},{num:"5",title:"风险预警",desc:"三大红线\n自动扫描"},{num:"6",title:"报告输出",desc:"结构化报告\n含改进建议"}].forEach((st,i)=>{
const x=0.3+i*1.58,y=2.2;
s.addShape(pres.shapes.OVAL,{x:x+0.2,y,w:0.9,h:0.9,fill:{color:i===0||i===5?T.accent:T.primary}});
s.addText(st.num,{x:x+0.2,y,w:0.9,h:0.9,fontSize:22,fontFace:"Arial",color:i===0||i===5?T.primary:"FFFFFF",bold:true,align:"center",valign:"middle"});
if(i<5)s.addShape(pres.shapes.LINE,{x:x+1.15,y:y+0.45,w:0.5,h:0,line:{color:T.secondary,width:2}});
s.addText(st.title,{x,y:y+1.05,w:1.4,h:0.35,fontSize:13,fontFace:"Microsoft YaHei",color:T.primary,bold:true,align:"center"});
s.addText(st.desc,{x,y:y+1.4,w:1.4,h:0.7,fontSize:10,fontFace:"Microsoft YaHei",color:T.secondary,align:"center",lineSpacingMultiple:1.3});
});
s.addText("合并报表智能识别 · 季节性同比分析 · 数据缺失友好降级",{x:0.5,y:4.8,w:9,h:0.4,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary,italic:true,align:"center"});
})();

// Slide 6 - DuPont
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"杜邦分析体系");badge(s,6);
s.addText("ROE = 净利率 × 总资产周转率 × 权益乘数",{x:0.5,y:1.4,w:9,h:0.6,fontSize:24,fontFace:"Arial",color:T.primary,bold:true,align:"center"});
// 3 boxes
[{label:"净利率\n46.67%",sub:"盈利能力",color:"003049"},{label:"总资产周转率\n0.56",sub:"营运效率",color:"0077b6"},{label:"权益乘数\n1.34",sub:"财务杠杆",color:"00b4d8"}].forEach((b,i)=>{
const x=0.5+i*3.15,y=2.3;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:2.8,h:1.8,fill:{color:b.color},rectRadius:0.1});
s.addText(b.label,{x,y:y+0.15,w:2.8,h:1.0,fontSize:22,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle",lineSpacingMultiple:1.3});
s.addText(b.sub,{x,y:y+1.25,w:2.8,h:0.4,fontSize:14,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center"});
});
s.addText("=  35.00%  ROE",{x:0.5,y:4.35,w:9,h:0.5,fontSize:24,fontFace:"Arial",color:T.accent,bold:true,align:"center"});
})();

// Slide 7 - Fraud Detection
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"财务造假预警体系");badge(s,7);
[{name:"应收/收入比 > 30%",desc:"应收账款增速远超收入增速\n可能虚增收入",risk:"高",color:"e63946"},{name:"经营现金流/净利润 < 0.5",desc:"利润多但现金流少\n净利润质量存疑",risk:"高",color:"e76f51"},{name:"存货周转天数延长>30%",desc:"存货积压可能虚增资产\n或产品滞销",risk:"中",color:"f4a261"}].forEach((r,i)=>{
const y=1.4+i*1.3;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.4,y,w:9.2,h:1.1,fill:{color:i%2?T.bg:"f8f8f8"},rectRadius:0.08});
s.addShape(pres.shapes.RECTANGLE,{x:0.4,y,w:0.08,h:1.1,fill:{color:r.color}});
s.addText(r.name,{x:0.7,y:y+0.1,w:4,h:0.4,fontSize:17,fontFace:"Microsoft YaHei",color:T.primary,bold:true});
s.addText(r.desc,{x:0.7,y:y+0.5,w:5.5,h:0.5,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary});
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:6.8,y:y+0.7,w:0.8,h:0.3,fill:{color:r.color},rectRadius:0.05});
s.addText(r.risk+"风险",{x:6.8,y:y+0.7,w:0.8,h:0.3,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true,align:"center",valign:"middle"});
s.addText("任一项触发即标注预警",{x:7.8,y:y+0.7,w:1.6,h:0.3,fontSize:10,fontFace:"Microsoft YaHei",color:T.secondary,valign:"middle"});
});
})();

// Slide 8 - Highlights
(()=>{
const s=pres.addSlide();s.background={color:T.bg};bar(s,"技术亮点");badge(s,8);
[{icon:"🧹",title:"扣非净利润",desc:"排除政府补助/资产处置\n聚焦主业盈利能力"},{icon:"📑",title:"合并报表识别",desc:"自动区分合并/母公司\n报表 避免低估分析"},{icon:"🔄",title:"季节校正",desc:"强季节性行业自动\n切换同比分析"},{icon:"🌐",title:"准则适配",desc:"CAS/IFRS/USGAAP\n科目自动映射转换"},{icon:"🛡",title:"红线预警",desc:"三大指标强制扫描\n异常即标预警"},{icon:"📦",title:"数据容错",desc:"文件损坏/缺少报表\n友好提示+降级分析"}].forEach((h,i)=>{
const col=i%3,row=Math.floor(i/3),x=0.4+col*3.1,y=1.4+row*2.0;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:2.9,h:1.8,fill:{color:row%2===0?T.primary:T.secondary},rectRadius:0.08});
s.addText(h.icon,{x,y:y+0.05,w:2.9,h:0.5,fontSize:26,align:"center"});
s.addText(h.title,{x:x+0.12,y:y+0.6,w:2.66,h:0.4,fontSize:15,fontFace:"Microsoft YaHei",color:T.accent,bold:true,align:"center"});
s.addText(h.desc,{x:x+0.12,y:y+1.05,w:2.66,h:0.65,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.3});
});
})();

// Slide 9 - Summary
(()=>{
const s=pres.addSlide();s.background={color:T.primary};badge(s,9);
s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:0.1,h:5.625,fill:{color:T.accent}});
s.addText("智能财报解读助手",{x:0.7,y:0.6,w:8.6,h:0.8,fontSize:34,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true});
s.addShape(pres.shapes.LINE,{x:0.7,y:1.5,w:2.5,h:0,line:{color:T.accent,width:3}});
[["深度分析","杜邦三因素拆解+行业对标\n从数据到洞察"],["风险守护","三大红线自动扫描\n造假信号无处遁形"],["效率提升","PDF秒级解析+结构化报告\n告别手工计算"],["准则覆盖","CAS/IFRS/US GAAP\n跨市场分析无障碍"]].forEach((v,i)=>{
const col=i%2,row=Math.floor(i/2),x=0.7+col*4.8,y=1.9+row*1.6;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:0.5,h:0.5,fill:{color:T.accent},rectRadius:0.05});
s.addText(String(i+1),{x,y,w:0.5,h:0.5,fontSize:16,fontFace:"Arial",color:T.primary,bold:true,align:"center",valign:"middle"});
s.addText(v[0],{x:x+0.65,y,w:3.5,h:0.5,fontSize:18,fontFace:"Microsoft YaHei",color:T.accent,bold:true,valign:"middle"});
s.addText(v[1],{x:x+0.65,y:y+0.5,w:4,h:0.9,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary,lineSpacingMultiple:1.3});
});
s.addText("不提供投资建议，只做客观财务分析 | GitHub: github.com/libra-sys/financial-report-analyzer",{x:0.7,y:5.1,w:8.6,h:0.3,fontSize:10,fontFace:"Microsoft YaHei",color:T.secondary});
})();

pres.writeFile({fileName:"./output/financial-report-analyzer.pptx"}).then(()=>console.log("PPTX done")).catch(e=>console.error(e));
