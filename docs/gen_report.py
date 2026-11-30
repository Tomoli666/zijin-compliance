# -*- coding: utf-8 -*-
"""生成《动态网站开发技术》期末实验报告（刘旭）"""
import os
from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

BASE = Path(r'D:\动态网站开发技术期末作业')
SHOTS = Path(r'C:\Users\HP\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.sessions\38455848855697410\agents\m_0cweaW4ZPsa\shots')
OUT = BASE / 'docs' / '动态网站开发技术实验报告-刘旭.docx'

doc = Document()

# ---------- 基础样式 ----------
normal = doc.styles['Normal']
normal.font.name = 'Times New Roman'
normal.font.size = Pt(12)
normal.element.rPr.rFonts.set(qn('w:eastAsia'), '宋体')
normal.paragraph_format.line_spacing = 1.5
normal.paragraph_format.space_before = Pt(0)
normal.paragraph_format.space_after = Pt(0)
pPr = normal.element.get_or_add_pPr()
ind = pPr.get_or_add_ind()
ind.set(qn('w:firstLine'), '480')
ind.set(qn('w:firstLineChars'), '200')


def style_heading(name, size, before, after):
    st = doc.styles[name]
    st.font.name = 'Times New Roman'
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor(0, 0, 0)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), '黑体')
    st.paragraph_format.space_before = Pt(before)
    st.paragraph_format.space_after = Pt(after)
    st.paragraph_format.line_spacing = 1.5
    st.paragraph_format.first_line_indent = Pt(0)
    st.paragraph_format.keep_with_next = True


style_heading('Heading 1', 16, 14, 6)
style_heading('Heading 2', 14, 11, 5)
style_heading('Heading 3', 12, 9, 4)

title_style = doc.styles['Title']
title_style.font.name = 'Times New Roman'
title_style.font.size = Pt(18)
title_style.font.bold = True
title_style.font.color.rgb = RGBColor(0, 0, 0)
title_style.element.rPr.rFonts.set(qn('w:eastAsia'), '黑体')
title_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
title_style.paragraph_format.space_before = Pt(0)
title_style.paragraph_format.space_after = Pt(18)
# 去掉默认标题下边框
title_pPr = title_style.element.get_or_add_pPr()
for border in title_pPr.findall(qn('w:pBdr')):
    title_pPr.remove(border)

cap_style = doc.styles['Caption']
cap_style.font.name = 'Times New Roman'
cap_style.font.size = Pt(10.5)
cap_style.font.bold = False
cap_style.font.italic = False
cap_style.font.color.rgb = RGBColor(0, 0, 0)
cap_style.element.rPr.rFonts.set(qn('w:eastAsia'), '宋体')
cap_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
cap_style.paragraph_format.space_before = Pt(4)
cap_style.paragraph_format.space_after = Pt(4)
cap_style.paragraph_format.first_line_indent = Pt(0)


def set_run_font(run, cn='宋体', size=12, bold=False):
    run.font.name = 'Times New Roman'
    run.font.size = Pt(size)
    run.bold = bold
    run._element.rPr.rFonts.set(qn('w:eastAsia'), cn)


def body(text):
    p = doc.add_paragraph(text)
    p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    return p


def h1(text):
    return doc.add_paragraph(text, style='Heading 1')


def h2(text):
    return doc.add_paragraph(text, style='Heading 2')


def caption(text):
    return doc.add_paragraph(text, style='Caption')


def shade(cell, color='F2F2F2'):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), color)
    tcPr.append(shd)


def add_table(headers, rows, aligns, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = 'Table Grid'
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True

    tblPr = table._tbl.tblPr
    borders = OxmlElement('w:tblBorders')
    for edge in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        el = OxmlElement('w:%s' % edge)
        el.set(qn('w:val'), 'single')
        el.set(qn('w:sz'), '4')
        el.set(qn('w:space'), '0')
        el.set(qn('w:color'), '000000')
        borders.append(el)
    tblPr.append(borders)

    def fill_cell(cell, text, align, bold=False):
        cell.text = ''
        p = cell.paragraphs[0]
        p.paragraph_format.first_line_indent = Pt(0)
        p.paragraph_format.line_spacing = 1.0
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(2)
        p.alignment = align
        run = p.add_run(text)
        set_run_font(run, '宋体', 10.5, bold)
        cell.vertical_alignment = 1

    hdr = table.rows[0]
    trPr = hdr._tr.get_or_add_trPr()
    trPr.append(OxmlElement('w:tblHeader'))
    trPr.append(OxmlElement('w:cantSplit'))
    for i, head in enumerate(headers):
        shade(hdr.cells[i])
        fill_cell(hdr.cells[i], head, WD_ALIGN_PARAGRAPH.CENTER)

    for row_data in rows:
        row = table.add_row()
        trPr = row._tr.get_or_add_trPr()
        trPr.append(OxmlElement('w:cantSplit'))
        for i, val in enumerate(row_data):
            fill_cell(row.cells[i], str(val), aligns[i])

    if widths:
        for r in table.rows:
            for i, w in enumerate(widths):
                r.cells[i].width = Cm(w)
    # 表后留白
    doc.add_paragraph().paragraph_format.space_after = Pt(0)
    return table


def add_figure(path, width_cm, cap):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Pt(0)
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.keep_with_next = True
    p.add_run().add_picture(str(path), width=Cm(width_cm))
    caption(cap)


def add_page_field(paragraph):
    run = paragraph.add_run()
    begin = OxmlElement('w:fldChar')
    begin.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText')
    instr.set(qn('xml:space'), 'preserve')
    instr.text = ' PAGE '
    end = OxmlElement('w:fldChar')
    end.set(qn('w:fldCharType'), 'end')
    run._r.append(begin)
    run._r.append(instr)
    run._r.append(end)
    set_run_font(run, '宋体', 10.5)


# ---------- 封面 ----------
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(48)
p.paragraph_format.space_after = Pt(6)
p.paragraph_format.first_line_indent = Pt(0)
r = p.add_run('《动态网站开发技术》课程期末实验报告')
set_run_font(r, '楷体', 16, False)

p = doc.add_paragraph(style='Title')
p.paragraph_format.space_before = Pt(30)
p.add_run('三亚紫金矿业跨境合规文本采集与展示平台')

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.first_line_indent = Pt(0)
p.paragraph_format.space_after = Pt(48)
r = p.add_run('——从 Vue 3 静态前端到 React + Node.js + MySQL 前后端分离重构')
set_run_font(r, '楷体', 12)

info = [
    ('实验名称', '三亚紫金矿业跨境合规文本采集与展示平台'),
    ('课程名称', '动态网站开发技术'),
    ('学院', '商学院'),
    ('专业班级', '区块链2401'),
    ('学号', '2412505019'),
    ('姓名', '刘旭'),
    ('实验地点', '金融创新与多资产智能交易实验室'),
    ('指导教师', '刘天博'),
    ('实验时间', '2026年11月30日'),
]
t = doc.add_table(rows=0, cols=2)
t.style = 'Table Grid'
t.alignment = WD_TABLE_ALIGNMENT.CENTER
t.autofit = False
for k, v in info:
    row = t.add_row()
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement('w:cantSplit'))
    for idx, text in ((0, k), (1, v)):
        cell = row.cells[idx]
        cell.text = ''
        cell.width = Cm(4.2) if idx == 0 else Cm(9.2)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.first_line_indent = Pt(0)
        p.paragraph_format.line_spacing = 1.5
        run = p.add_run(text)
        set_run_font(run, '宋体', 12, idx == 0)

# ---------- 目录 ----------
doc.add_section(WD_SECTION.NEW_PAGE)
p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.first_line_indent = Pt(0)
p.paragraph_format.space_before = Pt(6)
p.paragraph_format.space_after = Pt(18)
r = p.add_run('目  录')
set_run_font(r, '黑体', 16, True)

toc_p = doc.add_paragraph()
toc_p.paragraph_format.first_line_indent = Pt(0)
toc_p.paragraph_format.line_spacing = 1.0
toc_run = toc_p.add_run()
fld_begin = OxmlElement('w:fldChar')
fld_begin.set(qn('w:fldCharType'), 'begin')
instr = OxmlElement('w:instrText')
instr.set(qn('xml:space'), 'preserve')
instr.text = r' TOC \o "1-2" \h \z \u '
fld_sep = OxmlElement('w:fldChar')
fld_sep.set(qn('w:fldCharType'), 'separate')
fld_text = OxmlElement('w:t')
fld_text.text = '打开文档后，如目录未自动刷新，请右键此处选择“更新域”。'
fld_end = OxmlElement('w:fldChar')
fld_end.set(qn('w:fldCharType'), 'end')
toc_run._r.append(fld_begin)
toc_run._r.append(instr)
toc_run._r.append(fld_sep)
toc_run._r.append(fld_text)
toc_run._r.append(fld_end)
set_run_font(toc_run, '宋体', 12)

# 让 Word 打开时更新域
settings = doc.settings.element
update = OxmlElement('w:updateFields')
update.set(qn('w:val'), 'true')
settings.append(update)

# ---------- 正文 ----------
doc.add_section(WD_SECTION.NEW_PAGE)

h1('一、实验目的')
body('本实验是《动态网站开发技术》课程的期末综合实验。实验对象为上学年《Web 前端框架开发》课程完成的三亚紫金矿业跨境合规文本采集与前端展示平台。原项目以 Vue 3 搭建，页面数据来自本地静态 JSON 文件，只能完成展示，不能体现服务端与数据库能力。本次实验按照课程要求，将该项目重构为前后端分离的动态网站，并以此掌握动态网站从数据建模、接口设计到前端渲染的完整链路。')
body('具体目标包括五个方面。第一，掌握 React 组件化开发与路由组织方式，能够把既有页面拆分为可复用组件并完成状态管理。第二，掌握 Node.js 与 Express 的 RESTful 接口设计方法，理解路由分层、中间件、统一响应结构与跨域处理。第三，掌握 MySQL 的库表设计、外键约束与索引使用，能够把静态数据迁移为关系型数据并编写可重复执行的初始化脚本。第四，掌握前后端联调方法，能够定位跨域、代理、数据结构不一致等常见问题。第五，形成可运行、可演示、可提交的完整项目，包括源码、文档与实验报告。')

h1('二、实验环境')
body('实验在本地 Windows 计算机上完成，后端、前端与数据库运行于同一台机器，通过端口区分服务。主要环境配置如表1所示。')
caption('表1  实验环境配置')
add_table(
    ['类别', '配置'],
    [
        ['操作系统', 'Windows 11 家庭版 中文版（10.0.26200）'],
        ['运行时', 'Node.js v22.23.2，npm 10.9.8'],
        ['数据库', 'MySQL 8.0.46（MySQL Community Server）'],
        ['后端依赖', 'Express 4、mysql2、dotenv、cors'],
        ['前端依赖', 'React 18.3、Vite 5.4、React Router 6、Axios 1.7、ECharts 5.5'],
        ['开发工具', 'Trae Code CN、PowerShell 7、MySQL 命令行客户端'],
        ['浏览器', 'Chrome / Edge（Chromium 内核）'],
    ],
    [WD_ALIGN_PARAGRAPH.CENTER, WD_ALIGN_PARAGRAPH.LEFT],
    [4.0, 11.0],
)
body('需要说明的是，Trae Code CN 只是代码编辑器，不参与项目运行，也不影响技术选型的判定；项目最终运行依赖 Node.js 与 MySQL 环境。')

h1('三、实验内容与技术要求')
body('课程对本实验提出了明确的硬性要求：主题必须延续上学期的三亚紫金矿业项目；前端必须使用 React；后端必须使用 Node.js；必须真实接入数据库，未接入后端或数据库的项目视为未完成技术要求；需要提交 GitHub 仓库地址、任意用户可访问的前端线上地址以及后端线上接口地址；每位成员提交一份个人实验报告；演示时需要打开数据库管理工具，展示真实数据。')
body('对照要求，本实验的完成情况为：前端使用 React 18 与 Vite 重构五个页面；后端使用 Node.js 与 Express 提供 8 个接口；数据库使用 MySQL 8.0，建立 3 张表并写入 30 条合规文本、142 个关键词与 152 条关联记录；前端所有列表、统计与图表数据均来自后端接口，后端数据全部来自数据库，不再引用任何本地 JSON 文件。线上部署地址在完成后补充到 README 与本报告中。')

h1('四、系统设计')
h2('（一）总体架构')
body('系统采用三层结构。浏览器加载 React 单页应用，页面通过 Axios 调用后端 RESTful 接口；Express 接收请求，经 mysql2 连接池访问 MySQL，把查询结果转换为前端使用的驼峰命名字段后以 JSON 返回。开发环境下，Vite 将 /api 前缀代理到 3001 端口，避免跨域；生产环境下前端通过 VITE_API_BASE 指定后端地址，后端通过 CORS_ORIGIN 限定允许的前端域名。')
caption('表2  服务地址与端口')
add_table(
    ['角色', '本地地址', '线上地址'],
    [
        ['前端', 'http://127.0.0.1:5173', '部署后填写'],
        ['后端', 'http://127.0.0.1:3001', '部署后填写'],
        ['数据库', '127.0.0.1:3306 / zijin_compliance', '云数据库地址'],
    ],
    [WD_ALIGN_PARAGRAPH.CENTER, WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.LEFT],
    [3.0, 7.0, 5.0],
)

h2('（二）功能模块')
body('前端保留原项目的五个页面，并按 React 组件化方式重新组织。首页展示平台定位与核心指标；文本库提供分类、搜索、排序、分页与详情展开；关键词分析提供词云、关联透视与关联文献列表；数据可视化提供九类图表；项目介绍说明项目背景、数据来源与技术栈。')
caption('表3  页面与主要功能')
add_table(
    ['页面', '路由', '主要功能'],
    [
        ['首页', '/', '轮播视频、平台定位、30 条文献与 142 个关键词等核心指标'],
        ['文本库', '/library', '七类分类计数、关键词搜索、排序、分页、文献详情展开'],
        ['关键词分析', '/keywords', '142 词词云、关联文献数量、风险等级分布、主题类别分布、关联文献列表'],
        ['数据可视化', '/analysis', '风险环形图、风险趋势、阶段分布、阶段风险、主题旭日图、主题网络、区域雷达、区域柱状图与三个仪表盘'],
        ['项目介绍', '/about', '项目背景、数据采集清洗标准、技术栈与团队信息'],
    ],
    [WD_ALIGN_PARAGRAPH.CENTER, WD_ALIGN_PARAGRAPH.CENTER, WD_ALIGN_PARAGRAPH.LEFT],
    [3.0, 2.6, 9.4],
)

h2('（三）数据库设计')
body('数据库命名为 zijin_compliance，采用三张表：documents 保存合规文本主体信息；keywords 保存去重后的关键词；document_keywords 保存文本与关键词的多对多关系。documents 与 document_keywords、keywords 与 document_keywords 之间均建立外键并设置级联删除，避免出现孤立关联。')
caption('表4  数据表结构')
add_table(
    ['表名', '主要字段', '说明', '记录数'],
    [
        ['documents', 'id、title、source_type、region、country、business_stage、category、risk_level、summary、excerpt、analysis、main_topic、compliance_points、risk_reason、suggestion、source_name、source_url、publish_date、collect_date', '合规文本主表，保存文本的元信息与分析结论', '30'],
        ['keywords', 'id、name', '关键词表，name 唯一', '142'],
        ['document_keywords', 'document_id、keyword_id', '多对多关联表，联合主键', '152'],
    ],
    [WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.RIGHT],
    [3.2, 6.6, 4.2, 1.6],
)
body('为提升查询效率，在 source_type、category、risk_level、business_stage、publish_date 上建立普通索引，在 document_keywords 的 document_id 与 keyword_id 上建立索引。初始化脚本 seed.js 会先建库建表，再清空旧数据并重新写入，可以重复执行，保证演示环境随时可恢复。')

h2('（四）接口设计')
body('后端按资源划分为 docs、stats、keywords 三组路由，共 8 个接口，统一返回 code、data、message 三个字段，code 为 0 表示成功。列表接口的分页、搜索与筛选全部在 SQL 层完成，先按条件统计总数，再按同样的条件取当前页数据，保证总数、页数与列表三者一致。')
caption('表5  接口清单')
add_table(
    ['方法', '路径', '说明'],
    [
        ['GET', '/api/health', '健康检查，返回服务与数据库连接状态'],
        ['GET', '/api/docs', '文档列表，支持 search、category、risk、stage、sort、page、pageSize'],
        ['GET', '/api/docs/all', '全部文档，供关键词页与可视化页聚合'],
        ['GET', '/api/docs/:id', '单篇文档详情'],
        ['GET', '/api/stats/overview', '首页统计指标：总数、信源类型、政策数、企业数、关键词数、高风险数'],
        ['GET', '/api/stats/analysis', '可视化聚合数据：风险分布、阶段分布、趋势、网络、雷达、覆盖率与评分'],
        ['GET', '/api/keywords', '关键词及频次'],
        ['GET', '/api/keywords/:name/related', '指定关键词的关联文献与风险、环节、类别分布'],
    ],
    [WD_ALIGN_PARAGRAPH.CENTER, WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.LEFT],
    [2.0, 6.4, 7.2],
)

h1('五、实验过程')
h2('（一）旧项目分析与技术选型')
body('原项目使用 Vue 3、Vite、ECharts 与 Swiper，共五个页面，数据集中在 complianceDocs.json 中，共 30 条文本，每条包含标题、来源类型、地区、业务环节、风险等级、摘要、节选、分析结论等 17 个字段。样式为深色金黑矿业风格，包含三段轮播视频。其问题在于：所有统计都在浏览器端计算，数据写死，无法体现服务端与数据库能力，也无法满足课程要求。')
body('技术选型上，前端使用 React 18 与 Vite 5，路由使用 React Router 6，请求使用 Axios，图表继续使用 ECharts 5。后端使用 Express 4，数据库驱动使用 mysql2 连接池，环境变量使用 dotenv 管理，跨域使用 cors。数据库选择 MySQL 8.0。选型原则是与课程要求一致、生态成熟、便于在报告中说明每一层的职责。')
h2('（二）数据库建立与数据导入')
body('首先编写 schema.sql 完成建库建表，字段类型按数据特征确定：标题、摘要等文本使用 VARCHAR 与 TEXT，发布日期与采集日期使用 DATE，分析结论拆分为主主题、合规要点、风险原因与应对建议四个字段，其中合规要点以 JSON 数组字符串保存。随后编写 seed.js，读取后端的种子 JSON，按“文档—关键词—关联”的顺序写入。脚本先删除旧关联、旧关键词与旧文档，再重新插入，因此可以反复执行。')
body('导入完成后直接在数据库中核对：documents 30 条，keywords 142 条，document_keywords 152 条；信源类型 7 类，主题类别 29 个，风险等级为高 10 条、中 17 条、低 3 条，业务环节 8 类，覆盖地区 5 类。上述数字与后续接口返回、页面展示完全一致。')
h2('（三）后端接口实现')
body('后端入口 server.js 负责加载环境变量、注册中间件、挂载路由并监听端口。数据库连接使用 mysql2 连接池，配置从环境变量读取，避免把账号密码写进代码。docs 路由负责列表、全量与详情；stats 路由负责首页指标与可视化聚合；keywords 路由负责词云与关联透视。由于 MySQL 返回的是下划线命名字段，后端统一在 mapper 中转换为前端使用的驼峰命名，并把 JSON 字段解析为对象。')
body('列表接口最初把分类筛选放在查询之后用 JavaScript 过滤，导致 total 仍然是 30、分页也按全量计算，出现“只显示 4 条却写着 30 条”的问题。修改后把七类分类口径翻译为等价的 SQL 条件，包括来源类型匹配、类别匹配、关键词 EXISTS 子查询与业务环节匹配，与搜索、风险、环节条件一起拼进 WHERE，再统计总数与分页，接口结果与页面展示才完全对齐。')
h2('（四）前端页面重构')
body('前端按职责拆分目录：views 存放五个路由页面，components 按 home、library、keywords、analysis 分组存放子组件，gonggongzujian 存放顶部导航与背景视频等公共组件，api 存放 Axios 实例与接口函数，hooks 存放滚动渐显等自定义 Hook。所有组件使用函数组件与 Hooks，页面状态通过 useState 与 useEffect 管理，分类计数、图表数据等派生数据使用 useMemo 计算。')
body('图表统一封装为 EChart 组件，负责初始化实例、监听容器尺寸变化、在数据更新时调用 setOption，并在卸载时销毁实例，避免内存泄漏。图标没有引入第三方图标库，而是把原项目用到的图标整理成 SVG 路径集合，通过 IconGlyph 组件按名称渲染，既保持视觉一致，也减少依赖体积。')
h2('（五）联调与构建')
body('开发阶段先启动后端，逐个访问接口确认返回结构，再启动前端，通过 Vite 代理访问 /api。验证内容包括：首页指标是否为 30、142、7；文本库首屏是否为 3 条、总页数是否为 10；搜索 ESG 是否返回 6 条；分类筛选的总数是否与侧边栏计数一致；关键词接口与关联接口是否正常。全部通过后执行生产构建，Vite 打包 683 个模块，产物约 1.38 MB，可以正常部署到静态托管平台。')

h1('六、实验结果与分析')
h2('（一）接口测试')
body('后端启动后监听 3001 端口，日志显示数据库连接成功。对 8 个接口及相关筛选条件逐一测试，返回的 code 均为 0，关键字段符合预期，结果如表6所示。')
caption('表6  接口测试结果')
add_table(
    ['接口', '关键返回', '结果'],
    [
        ['/api/health', 'status=ok，db=connected', '通过'],
        ['/api/docs', 'total=30，pageSize=3，totalPages=10', '通过'],
        ['/api/docs?category=esg', 'total=4，首页 3 条', '通过'],
        ['/api/docs?search=ESG', 'total=6', '通过'],
        ['/api/docs/all', '30 条完整文档', '通过'],
        ['/api/docs/1', '单篇文档含关键词与分析结论', '通过'],
        ['/api/stats/overview', '30、7、8、2、2、142、10', '通过'],
        ['/api/stats/analysis', '风险 10/17/3，29 类，8 环节，5 地区', '通过'],
        ['/api/keywords', '142 个关键词及频次', '通过'],
        ['/api/keywords/ESG/related', 'docCount=2，风险与类别分布正常', '通过'],
    ],
    [WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.CENTER],
    [7.4, 6.4, 1.8],
)
h2('（二）页面运行效果')
body('首页加载后展示平台名称、定位说明与三项核心指标，轮播视频作为背景循环播放，向下滚动时各区块渐显，如图1所示。')
add_figure(SHOTS / 'home_top.png', 9.0, '图1  首页运行效果')
body('文本库左侧为分类导航，右侧为工具栏与文献卡片。点击分类后，工具栏显示“4 / 30 篇”，列表只保留该分类的文献，分页随总数变化；搜索框输入关键词后结果实时收窄；点击“查看详情”可以展开节选、分析结论与来源链接，如图2所示。')
add_figure(SHOTS / 'lib_top.png', 9.0, '图2  文本库列表与分类筛选')
body('关键词页展示 142 个关键词的词云，点击任一关键词后，看板显示该词的关联文献数量、风险等级分布、业务环节分布与主题类别分布，下方列出关联文献，如图3所示。')
add_figure(SHOTS / 'kw_bars.png', 9.0, '图3  关键词关联数据看板')
body('数据可视化页按风险、阶段、主题、区域四个维度组织九类图表，数据全部来自聚合接口，切换趋势周期时折线图随之更新，如图4所示。')
add_figure(SHOTS / 'ana1400.png', 9.0, '图4  合规数据可视化驾驶舱')
h2('（三）数据一致性核验')
body('为确认页面、接口与数据库三者一致，分别用 SQL 统计与接口返回做对照：分类计数为政策法规 8、行业动态 2、企业公告 2、矿业合规专题 12、跨境投资布局 13、ESG 与绿色贸易 4，与侧边栏显示一致；风险等级 10、17、3 与环形图一致；主题类别 29 个、业务环节 8 类、地区 5 类与图表一致。说明数据链路真实有效，不存在前端写死数据的情况。')

h1('七、遇到的问题与解决')
body('第一个问题是 React Router 的 API 混用。迁移 Vue 代码时习惯性写成了 useRouter，构建时报 useRouter is not exported by react-router-dom。排查后确认 React Router 6 使用 useNavigate 完成编程式跳转，替换后构建通过。这个问题提示我，框架迁移不能只替换模板语法，路由、状态与生命周期都要按目标框架的模型重写。')
body('第二个问题是 MySQL 的 root 密码遗失。安装日志显示数据库最初以空密码初始化，随后在安装向导中设置过密码，但本机没有任何记录。尝试常见密码均失败后，采用标准恢复流程：停止 MySQL80 服务，以跳过权限表的方式启动临时实例，在同一连接内执行 ALTER USER 重置密码并刷新权限，关闭临时实例后重新启动服务，最终以新密码正常登录。这个过程让我理解了 MySQL 的权限表加载机制，也提醒我在项目中必须把数据库凭据写入 .env 并加入 .gitignore，不能提交到仓库。')
body('第三个问题是分类筛选与分页不一致。原因是最初在查询结果返回之后才做内存过滤，总数与分页仍按全量计算。解决方式是把分类口径下沉到 SQL，用同一套条件同时生成 COUNT 与列表查询，问题随之消失。')
body('第四个问题是接口数据结构与组件预期不一致。关键词关联接口返回的风险、环节、类别分布是以名称为键的对象，而看板组件按数组渲染，页面因此报错白屏。解决方法是在 API 封装层统一把对象转换为按数量降序的数组，同时在组件内增加空值兜底，避免接口结构变化直接导致页面崩溃。')
body('第五个问题是样式细节。页脚的联系图标没有设置尺寸，SVG 按默认尺寸渲染，被放大到数百像素；关键词看板的风险条同时设置了 flex 与百分比宽度，导致所有条形都一样长。前者通过给图标补上 width 与 height 属性并在页脚显式设置 18 像素解决，后者通过增加轨道容器、让填充条只控制宽度解决。')

h1('八、实验总结')
body('本次实验完成了从静态前端到前后端分离动态网站的完整重构。前端由 Vue 3 迁移到 React 18，五个页面全部保留并重新组件化；后端从无到有搭建了 Express 服务，提供 8 个接口；数据库建立了三张表，写入 30 条文本、142 个关键词与 152 条关联记录；页面上的每一个数字都可以追溯到数据库中的一次查询。')
body('技术上最主要的收获是理解了数据口径的重要性。同一个统计如果在前端和后端各写一套，很容易出现总数与列表不一致的问题；只有把筛选、分页、统计放在同一层、用同一套条件完成，页面展示才可信。其次是接口契约意识：字段命名、返回结构与错误码需要在前后端之间约定清楚，并在适配层做归一化，页面组件不应该直接依赖数据库的原始结构。')
body('实验仍存在不足。系统目前没有登录与权限控制，文本只能读不能增删改；线上部署尚未完成，GitHub 仓库与线上地址需要在提交前补齐；图表在窄屏下比较拥挤，主题网络图的标签会被截断；数据库查询没有做缓存，数据量增大后需要优化。后续计划增加管理端与 JWT 鉴权，补充关键词全文索引，完成 Render 与 Vercel 部署，并把部署地址写回 README 与本报告。')

h1('参考文献')
refs = [
    '[1] React 官方文档[EB/OL]. https://react.dev/, 2026-11-30.',
    '[2] Express 官方文档[EB/OL]. https://expressjs.com/, 2026-11-30.',
    '[3] MySQL 8.0 Reference Manual[EB/OL]. https://dev.mysql.com/doc/refman/8.0/en/, 2026-11-30.',
    '[4] Apache ECharts 文档[EB/OL]. https://echarts.apache.org/zh/index.html, 2026-11-30.',
    '[5] Vite 官方文档[EB/OL]. https://cn.vitejs.dev/, 2026-11-30.',
]
for item in refs:
    p = doc.add_paragraph(item)
    p.paragraph_format.first_line_indent = Pt(0)
    p.paragraph_format.left_indent = Pt(24)
    p.paragraph_format.line_spacing = 1.5

# ---------- 页面与页码 ----------
for idx, sec in enumerate(doc.sections):
    sec.page_width = Cm(21)
    sec.page_height = Cm(29.7)
    sec.top_margin = Cm(2.5)
    sec.bottom_margin = Cm(2.5)
    sec.left_margin = Cm(2.5)
    sec.right_margin = Cm(2.5)

    footer = sec.footer
    footer.is_linked_to_previous = False
    fp = footer.paragraphs[0]
    fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    fp.paragraph_format.first_line_indent = Pt(0)
    for run in list(fp.runs):
        run._r.getparent().remove(run._r)
    if idx == 2:
        add_page_field(fp)
        sectPr = sec._sectPr
        pgNumType = OxmlElement('w:pgNumType')
        pgNumType.set(qn('w:start'), '1')
        sectPr.append(pgNumType)

OUT.parent.mkdir(parents=True, exist_ok=True)
doc.save(str(OUT))
print('saved:', OUT, os.path.getsize(OUT))
