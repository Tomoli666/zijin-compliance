# -*- coding: utf-8 -*-
"""按课程模板填写实验报告（刘旭），并扩写为完整长篇实验报告"""
import copy
import shutil
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm, Pt, RGBColor
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

BASE = Path(r'D:\动态网站开发技术期末作业')
TPL = BASE / '实验报告-动态网站开发技术 .docx'
OUT = BASE / 'docs' / '实验报告-动态网站开发技术-刘旭.docx'
SHOTS = Path(r'C:\Users\HP\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.sessions\38455848855697410\agents\m_0cweaW4ZPsa\shots')

FRONT_URL = 'https://zijin-compliance.netlify.app'
API_BASE = 'https://zijin-compliance-api.netlify.app/api'

shutil.copyfile(TPL, OUT)
doc = Document(str(OUT))


def set_cell_text(cell, text, bold=False):
    p = cell.paragraphs[0]
    runs = p.runs
    if runs:
        runs[0].text = text
        runs[0].bold = bold
        for r in runs[1:]:
            r._r.getparent().remove(r._r)
    else:
        run = p.add_run(text)
        run.bold = bold


def set_para_text(p, text):
    runs = p.runs
    rpr = None
    if runs and runs[0]._r.rPr is not None:
        rpr = copy.deepcopy(runs[0]._r.rPr)
    for r in list(runs):
        r._r.getparent().remove(r._r)
    run = p.add_run(text)
    if rpr is not None:
        run._r.insert(0, copy.deepcopy(rpr))
    return run


# ---------- 1. 封面 ----------
cover = doc.tables[0]
set_cell_text(cover.rows[3].cells[1], '2412505019')
set_cell_text(cover.rows[4].cells[1], '刘旭')

paras = doc.paragraphs


def find_para(text, exact=True):
    for p in paras:
        t = p.text.strip()
        if (t == text) if exact else (text in t):
            return p
    return None


# ---------- 2. 实验内容 ----------
p_content = find_para('进行三亚紫金矿业跨境合规文本采集与前端展示平台的开发')
body_style = p_content.style.name if p_content.style else 'Plain Text'
set_para_text(
    p_content,
    '本次实验以上学期「三亚紫金矿业跨境合规文本采集与展示平台」为基础，保持业务主题不变，把原先基于 Vue 3 的静态页面重构为一个前后端分离、数据全部落库的动态网站。'
    '前端使用 React 18 + Vite 5 重写，后端使用 Node.js + Express 4 提供 RESTful 接口，数据库使用 MySQL 8 存储合规文本、关键词以及两者的多对多关系，'
    '并完成本地联调、生产构建与公网部署，最终交付 GitHub 仓库、前端线上地址与后端接口地址。',
)
r = p_content.add_run('')
_p2_el = copy.deepcopy(p_content._p)
p_content._p.addnext(_p2_el)
from docx.text.paragraph import Paragraph as Para

p2 = Para(_p2_el, p_content._parent)
set_para_text(
    p2,
    '具体工作分为四部分：一是数据库设计，建立 documents（合规文本）、keywords（关键词）、document_keywords（文本-关键词关联）三张表，'
    '设置联合主键、外键级联与常用查询索引，并编写可重复执行的建表与种子数据脚本，导入 30 条合规文本、142 个关键词、152 条关联记录；'
    '二是后端开发，实现健康检查、文档列表（搜索/分类/风险/环节/排序/分页）、全部文档、文档详情、首页统计、可视化统计、关键词列表、关键词关联共 8 个接口；'
    '三是前端重构，完成首页、文本库、关键词分析、数据可视化、项目介绍五个页面，接入 ECharts 5 绘制风险分布、主题占比、业务环节与地域分布等图表；'
    '四是工程化与部署，补齐 README、数据库设计说明、接口文档、部署说明，并部署到公网。',
)

_p3_el = copy.deepcopy(p2._p)
p2._p.addnext(_p3_el)
p3 = Para(_p3_el, p2._parent)
set_para_text(
    p3,
    '技术栈：React 18、Vite 5、React Router 6、Axios、ECharts 5；Node.js 22、Express 4、mysql2 连接池、dotenv；'
    '数据库为 MySQL 8（线上使用 MySQL 兼容的 TiDB Cloud Serverless）；部署采用 Netlify 静态站点托管前端、Netlify Functions 承载后端接口。'
    '项目代码结构为 frontend / backend / docs 三个目录，前后端通过 /api 前缀的 HTTP 接口通信。',
)

# ---------- 3. 项目 url ----------
p = find_para('e.g：https://thesis.example.com/')
set_para_text(p, FRONT_URL + '（线上公网地址，可直接访问）')

# ---------- 4. 首页截图 ----------
p = find_para('要求贴运行成功页面截图即可，截图主页面就可以。')
for r in list(p.runs):
    r._r.getparent().remove(r._r)
pic_p = p
pic_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
pic_p.paragraph_format.space_before = Cm(0.2)
pic_p.paragraph_format.space_after = Cm(0.2)
pic_p.add_run().add_picture(str(SHOTS / 'home_top.png'), width=Cm(13.5))

cap = doc.add_paragraph(style=body_style)
cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
set_para_text(cap, '图 1  首页（线上环境，数据来自后端接口）')
run = cap.runs[0]
run.font.size = Pt(9)
pic_p._p.addnext(cap._p)

# 「前端页面：」标题与截图保持同页
for p_ in doc.paragraphs:
    if p_.text.strip().startswith('前端页面'):
        p_.paragraph_format.keep_with_next = True
        break

# ---------- 5. 后端接口基址与接口列表 ----------
p = find_para('后端接口基址：e.g：https://thesis.example.com/api')
set_para_text(p, '后端接口基址：' + API_BASE + '（线上公网地址，可直接访问）')

endpoint_specs = [
    ('注册：https://thesis.example.com/api/auth/register', '健康检查：' + API_BASE + '/health'),
    ('登录：https://thesis.example.com/api/auth/login', '文档列表：' + API_BASE + '/docs?page=1&pageSize=3'),
    ('学生任务列表：https://thesis.example.com/api/student/tasks', '全部文档：' + API_BASE + '/docs/all'),
    ('上传论文版本：https://thesis.example.com/api/student/tasks/:id/versions', '文档详情：' + API_BASE + '/docs/1'),
    ('公开核验：https://thesis.example.com/api/verify', '首页统计：' + API_BASE + '/stats/overview'),
    ('存证记录列表：https://thesis.example.com/api/theses', '可视化统计：' + API_BASE + '/stats/analysis'),
    ('区块链浏览器概览：https://thesis.example.com/api/explorer/overview', '关键词列表：' + API_BASE + '/keywords'),
]
last_p = None
for old, new in endpoint_specs:
    p = find_para(old)
    set_para_text(p, new)
    last_p = p

extra = copy.deepcopy(last_p._p)
last_p._p.addnext(extra)
extra_p = Para(extra, last_p._parent)
set_para_text(extra_p, '关键词关联：' + API_BASE + '/keywords/ESG/related')

# ---------- 6. 数据库类型与名称 ----------
p = find_para('数据库类型（如 MySQL、MongoDB、PostgreSQL、SQLite 等，根据项目实际使用情况填写。）：SQLite')
set_para_text(p, '数据库类型：MySQL 8.0（关系型）')
p = find_para('数据库名称（填写项目实际使用的数据库名称。）：cunzheng.sqlite')
set_para_text(p, '数据库名称：zijin_compliance')

# ---------- 7. documents 字段表 ----------
db_fields = [
    ['id', 'INT UNSIGNED', '主键，自增'],
    ['title', 'VARCHAR(255)', '文本标题'],
    ['source_type', 'VARCHAR(50)', '来源类型：政策文件/行业新闻/政策解读/法律法规/国际规则/企业报告/企业新闻'],
    ['region', 'VARCHAR(50)', '地区：海南自贸港/中国/全球/欧洲/北美'],
    ['country', 'VARCHAR(50)', '国家'],
    ['business_stage', 'VARCHAR(50)', '业务环节：总部布局/投资设立/供应链物流/跨境结算/数据合规/海外采购/海外贸易/海外运营'],
    ['category', 'VARCHAR(80)', '合规主题分类'],
    ['risk_level', 'VARCHAR(10)', '风险等级：高/中/低'],
    ['summary', 'TEXT', '内容摘要'],
    ['excerpt', 'TEXT', '原文摘录'],
    ['analysis', 'TEXT', '合规分析说明'],
    ['main_topic', 'VARCHAR(120)', '分析结论主主题（对应 analysisResult.mainTopic）'],
    ['compliance_points', 'TEXT', '合规要点，JSON 数组字符串'],
    ['risk_reason', 'TEXT', '风险原因'],
    ['suggestion', 'TEXT', '应对建议'],
    ['source_name', 'VARCHAR(255)', '来源名称'],
    ['source_url', 'VARCHAR(500)', '来源链接'],
    ['publish_date', 'DATE', '发布日期'],
    ['collect_date', 'DATE', '采集日期'],
    ['created_at', 'TIMESTAMP', '创建时间，默认当前时间'],
    ['updated_at', 'TIMESTAMP', '更新时间，更新时自动刷新'],
]
tbl = doc.tables[1]
data_rows = tbl.rows[1:]
while len(data_rows) < len(db_fields):
    new_tr = copy.deepcopy(data_rows[-1]._tr)
    tbl._tbl.append(new_tr)
    data_rows = tbl.rows[1:]
for i, row in enumerate(data_rows):
    if i < len(db_fields):
        for j in range(3):
            set_cell_text(row.cells[j], db_fields[i][j])
    else:
        row._tr.getparent().remove(row._tr)

# 字段表列宽固定，避免 VARCHAR(255) 之类的类型串折行
tbl.autofit = False
for row in tbl.rows:
    for j, w in enumerate([3.6, 3.4, 9.0]):
        row.cells[j].width = Cm(w)
    for cell in row.cells:
        for p_ in cell.paragraphs:
            p_.paragraph_format.space_before = Cm(0.05)
            p_.paragraph_format.space_after = Cm(0.05)
            for r_ in p_.runs:
                r_.font.size = Pt(9.5)

# ---------- 8. 扩写正文（插在心得到之前） ----------
anchor = find_para('实验心得体会和建议')
TABLE_STYLE = doc.tables[1].style


def add_heading(text):
    p = doc.add_paragraph(style=body_style)
    set_para_text(p, text)
    p.paragraph_format.space_before = Cm(0.35)
    p.paragraph_format.space_after = Cm(0.15)
    p.runs[0].bold = True
    p.runs[0].font.size = Pt(12)
    anchor._p.addprevious(p._p)
    return p


def add_text(text, indent=True):
    p = doc.add_paragraph(style=body_style)
    set_para_text(p, text)
    p.paragraph_format.line_spacing = 1.35
    p.paragraph_format.space_after = Cm(0.1)
    if indent:
        p.paragraph_format.first_line_indent = Pt(24)
    anchor._p.addprevious(p._p)
    return p


def add_code(text):
    p = doc.add_paragraph(style=body_style)
    set_para_text(p, text)
    p.paragraph_format.line_spacing = 1.0
    p.paragraph_format.space_before = Cm(0.1)
    p.paragraph_format.space_after = Cm(0.2)
    p.paragraph_format.left_indent = Cm(0.6)
    p.runs[0].font.name = 'Consolas'
    p.runs[0].font.size = Pt(9)
    p.runs[0].font.color.rgb = RGBColor(0x33, 0x33, 0x33)
    anchor._p.addprevious(p._p)
    return p


def add_table(rows, widths=None):
    t = doc.add_table(rows=len(rows), cols=len(rows[0]))
    try:
        t.style = TABLE_STYLE
    except Exception:
        pass
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    if widths:
        t.autofit = False
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            cell = t.rows[i].cells[j]
            set_cell_text(cell, val, bold=(i == 0))
            for r in cell.paragraphs[0].runs:
                r.font.size = Pt(8.5)
            if widths:
                cell.width = Cm(widths[j])
    for row in t.rows:
        trPr = row._tr.get_or_add_trPr()
        cant = OxmlElement('w:cantSplit')
        trPr.append(cant)
    # 表头跨页重复
    hdrPr = t.rows[0]._tr.get_or_add_trPr()
    hdrPr.append(OxmlElement('w:tblHeader'))
    anchor._p.addprevious(t._tbl)
    return t


def add_figure(name, caption_text, width=13.5):
    pic = doc.add_paragraph()
    pic.alignment = WD_ALIGN_PARAGRAPH.CENTER
    pic.paragraph_format.space_before = Cm(0.2)
    pic.paragraph_format.space_after = Cm(0.1)
    pic.add_run().add_picture(str(SHOTS / name), width=Cm(width))
    anchor._p.addprevious(pic._p)
    cp = doc.add_paragraph(style=body_style)
    cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    set_para_text(cp, caption_text)
    cp.runs[0].font.size = Pt(9)
    anchor._p.addprevious(cp._p)


# —— 8.1 需求与选型
add_heading('实验过程与设计实现')
add_heading('（一）需求分析与技术选型')
add_text(
    '本项目的业务对象是「三亚紫金矿业跨境合规」这一主题下的公开文本资料。上学期版本把 30 条合规文本直接写在前端数据文件里，'
    '改动一条数据要动代码、要重新打包，无法体现「动态网站」应有的数据驱动特征。因此本次重构的核心诉求是：数据从数据库读取，页面随数据变化，'
    '前后端职责分离，任何人都可以通过公网地址访问。',
)
add_text(
    '功能需求拆为五块：①首页展示平台定位与核心统计指标；②文本库支持关键词搜索、七个分类筛选、风险等级筛选、分页与详情展开；'
    '③关键词分析页提供词云、词条频次排序、单个关键词的关联文献与分布；④数据可视化页用图表呈现风险结构、主题构成、业务环节与地域分布；'
    '⑤项目介绍页说明背景、数据来源与使用说明。非功能需求包括：接口返回统一结构、分页与筛选在数据库层完成、前端可部署为纯静态资源、后端可独立部署在被访问的公网环境。',
)
add_text(
    '技术选型上，前端选 React 18：组件化便于把五个页面拆成可复用模块，生态成熟、与课程要求一致；构建工具选 Vite 5，开发时热更新快，'
    '并能通过 proxy 把 /api 转发到本地后端，规避开发期跨域。后端选 Express 4：路由与中间件模型轻量直观，适合 8 个接口这种规模；'
    '数据库访问用 mysql2 的连接池，避免每请求新建连接。数据库选 MySQL 8：三张表的关系清晰，外键与索引能力完备，也符合课程对关系型数据库的要求。',
)

# —— 8.2 系统架构
add_heading('（二）系统架构与目录结构')
add_text(
    '系统为典型的三层结构：浏览器中的 React 单页应用负责渲染与交互；Axios 以统一的 baseURL 发起 HTTP 请求；Express 接收请求、校验参数、拼装 SQL；'
    'mysql2 连接池访问 MySQL 并把结果集映射成前端需要的驼峰字段；最后以 JSON 形式返回，前端再渲染成列表、详情与图表。'
    '开发环境下前端跑在 5173 端口，Vite 把 /api 代理到 3001 端口的后端；生产环境前端是静态站点，接口基址由构建期注入的环境变量 VITE_API_BASE 指定。',
)
add_code(
    'D:\\动态网站开发技术期末作业\n'
    '├─ frontend/            React 18 + Vite 5 前端\n'
    '│  ├─ src/api/           axios 实例与接口封装（request.js / index.js）\n'
    '│  ├─ src/components/    五个页面组件 + EChart / IconGlyph / useReveal\n'
    '│  ├─ src/pages/         Home / Library / Keywords / Analysis / About\n'
    '│  └─ .env.production    VITE_API_BASE 指向线上后端\n'
    '├─ backend/             Node.js + Express 后端\n'
    '│  ├─ src/app.js         Express 应用（中间件与路由挂载）\n'
    '│  ├─ src/server.js      本地启动入口（监听端口）\n'
    '│  ├─ src/routes/        docs.js / stats.js / keywords.js\n'
    '│  ├─ src/config/db.js   mysql2 连接池（支持云库 TLS）\n'
    '│  ├─ src/db/schema.sql  建库建表语句\n'
    '│  ├─ src/scripts/seed.js 种子数据导入\n'
    '│  └─ netlify/functions/ 云函数入口（serverless-http）\n'
    '└─ docs/                设计说明、接口文档、部署说明、实验报告',
)
add_text(
    '把 Express 应用拆成 app.js 与 server.js 是一次关键调整：app.js 只负责组装应用（中间件、路由、错误处理）并导出 app 实例，'
    'server.js 负责本地监听端口。这样一来，同一份应用既能在本机以常驻进程运行，也能被云函数入口直接引用，'
    '避免了为部署而复制一套业务代码。',
)

# —— 8.3 数据库设计
add_heading('（三）数据库设计')
add_text(
    '数据库 zijin_compliance 由三张表构成：documents 保存合规文本本体，共 21 个字段（见上表）；keywords 保存去重后的关键词词表，'
    'name 上建唯一索引避免重复；document_keywords 是文本与关键词的多对多关联表，以 (document_id, keyword_id) 作为联合主键，'
    '两个外键分别指向 documents 与 keywords，并设置 ON DELETE CASCADE，保证删除文本时其关联自动清理。',
)
add_table([
    ['表名', '字段', '约束与索引', '说明'],
    ['documents', 'id, title, source_type, region, country, business_stage, category, risk_level, summary, excerpt, analysis, main_topic, compliance_points, risk_reason, suggestion, source_name, source_url, publish_date, collect_date, created_at, updated_at', '主键 id；索引 category、risk_level、business_stage、source_type、publish_date', '合规文本主表，30 条'],
    ['keywords', 'id, name', '主键 id；唯一索引 uk_keyword_name(name)', '关键词词表，142 条'],
    ['document_keywords', 'document_id, keyword_id', '联合主键（document_id, keyword_id）；外键 fk_doc_key_doc / fk_doc_key_kw，级联删除', '多对多关联，152 条'],
], widths=[3.2, 6.0, 4.4, 2.8])
add_text(
    '设计上有两点取舍。第一，分析结果（主主题、合规要点、风险原因、建议）没有拆成独立的分析表，而是作为 documents 的四个文本字段存储，'
    '其中 compliance_points 以 JSON 数组字符串保存，由后端解析后返回数组。这样一条文本的完整信息一次查询即可取到，'
    '读取路径最短，也避免了为课程规模的展示平台引入过度设计。第二，分页、搜索、分类筛选都通过索引字段完成，'
    'category、risk_level、business_stage、source_type、publish_date 五个索引正好覆盖文本库页面的全部筛选入口。',
)
add_text(
    '种子数据脚本 seed.js 先执行 schema.sql 完成建库建表（建表前先 DROP，保证脚本可重复执行），再清空三张表并按 JSON 源文件写入，'
    '写入文本后拆分关键词、按 name 去重入库，最后建立关联。整个过程在一次运行内完成，重复执行不会产生重复数据。',
)

# —— 8.4 接口设计
add_heading('（四）后端接口设计与实现')
add_text(
    '后端共 8 个接口，统一返回 { code, data } 结构，异常时返回 { code, message }。接口按资源分三组：docs 组负责文本查询，'
    'stats 组负责聚合统计，keywords 组负责词表与关联分析。',
)
add_table([
    ['方法', '路径', '主要参数', '说明'],
    ['GET', '/api/health', '无', '健康检查，真实执行 SELECT 1 并返回数据库连接状态'],
    ['GET', '/api/docs', 'page, pageSize, keyword, category, risk, stage, sourceType, sort', '分页列表，支持搜索、分类、风险、环节筛选与排序'],
    ['GET', '/api/docs/all', '无', '返回全部文档，供关键词页与分析页在内存中聚合'],
    ['GET', '/api/docs/:id', 'id', '单条文档详情，附带关键词数组'],
    ['GET', '/api/stats/overview', '无', '首页指标：文本总数、信源类型数、政策数、关键词数、高风险数'],
    ['GET', '/api/stats/analysis', '无', '可视化数据：风险分布、主题占比、业务环节、地域分布'],
    ['GET', '/api/keywords', '无', '关键词及出现次数，按次数降序'],
    ['GET', '/api/keywords/:name/related', 'name', '单个关键词的关联文献、风险分布、业务环节与主题分布'],
], widths=[1.4, 4.2, 5.0, 5.4])
add_text(
    '列表接口是后端的核心。它需要同时满足三个条件：关键词模糊搜索命中标题、摘要或原文摘录；分类筛选要在数据库层完成；'
    '分页总数与列表结果必须来自同一套 WHERE 条件，否则会出现「筛出 1 条却显示 30/30」的错位。实现上用参数化查询拼装 WHERE 片段，'
    'count 与 list 复用同一段条件：',
)
add_code(
    "// backend/src/routes/docs.js（节选）\n"
    "const where = []\n"
    "const params = []\n"
    "if (keyword) {\n"
    "  where.push('(d.title LIKE ? OR d.summary LIKE ? OR d.excerpt LIKE ?)')\n"
    "  params.push(`%${keyword}%`, `%${keyword}%`, `%${keyword}%`)\n"
    "}\n"
    "if (category) { const c = buildCategoryWhere(category); where.push(c.sql); params.push(...c.params) }\n"
    "if (risk)    { where.push('d.risk_level = ?'); params.push(risk) }\n"
    "const clause = where.length ? ` WHERE ${where.join(' AND ')}` : ''\n"
    "\n"
    "const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM documents d${clause}`, params)\n"
    "const [rows] = await pool.query(\n"
    "  `SELECT d.* FROM documents d${clause} ORDER BY ${orderBy} LIMIT ? OFFSET ?`,\n"
    "  [...params, pageSize, (page - 1) * pageSize],\n"
    ")",
)
add_text(
    '七类信源在侧边栏里并不是数据库中的原始取值，需要把「政策法规、行业动态、企业公告、矿业合规专题、跨境投资布局、ESG 与绿色贸易」'
    '这些前端口径翻译成 SQL 条件。buildCategoryWhere 的做法是把每一类展开成若干 LIKE 条件或 EXISTS 子查询，'
    '例如「矿业合规专题」匹配 business_stage 与主题关键词，「ESG 与绿色贸易」匹配主题与关键词表中含 ESG、环保、碳排放的记录，'
    '再以 OR 连接后整体参与 WHERE。这样分类筛选既准确又不需要额外维护映射表。',
)
add_text(
    '关键词关联接口返回的是分布统计：先由关联表取出该关键词命中的文档集合，再按风险等级、业务环节、主题分类三个维度做分组计数。'
    '前端渲染时需要的却是「按数量降序的数组」，因此接口返回映射对象、前端做一次归一化，职责划分清晰。',
)

# —— 8.5 前端实现
add_heading('（五）前端页面实现')
add_text(
    '前端五个页面共用一套布局：顶部导航、页面主体、页脚。所有请求都走 src/api/request.js 中的 axios 实例，'
    'baseURL 取 VITE_API_BASE（生产）或 /api（开发，由 Vite 代理转发），响应拦截器统一剥掉外层，组件里直接拿到 data。'
    '这样切换本地与线上环境只需改一处环境变量，不需要动任何业务代码。',
)
add_text(
    '首页承担「第一屏说明白这个网站是什么」的任务：主视觉区放平台定位与两个入口按钮，下方是三个核心指标（合规文献数、核心关键词数、信源维度）'
    '与数据概览区，指标全部来自 /api/stats/overview，配合滚动渐显的自定义 Hook（useReveal）在元素进入视口时触发动画。',
)
add_figure('home_top.png', '图 1  首页主视觉与核心指标')
add_text(
    '文本库页是使用频率最高的页面。左侧导航按七类信源列出条目数与总数，右侧是检索区与文献卡片列表；'
    '卡片展示标题、摘要、来源、地区、风险等级与关键词标签，点击可展开原文摘录与合规分析。'
    '搜索、分类、风险、排序、翻页五个操作都会重新请求后端，列表下方的「当前 30 / 30 篇」直接取自接口返回的 total，'
    '保证与筛选结果一致。',
)
add_figure('lib_top.png', '图 2  文本库页：分类导航与检索结果')
add_text(
    '关键词分析页由三部分组成：顶部是特征词总数、平均每篇关键词数、最高频词三个指标；中部是按频次排序的词条卡片；'
    '点击任一词条后，右侧展示该词的合规风险分布条、业务环节分布与关联文献列表。'
    '这一页曾经出现过白屏，原因是后端返回的是「名称→数量」的映射对象，而组件按数组调用 slice，'
    '修复方式是在 api 层统一把映射转成按数量降序的数组，组件内再加兜底，避免单点数据结构变化导致整页崩溃。',
)
add_figure('kw_dash2.png', '图 3  关键词分析页：词条频次与风险分布')
add_text(
    '数据可视化页用六个图表回答六个问题：风险等级怎么分布（环形图）、主题类别如何构成（条形图）、'
    '业务环节的文本量对比（柱状图）、地域分布（饼图）、风险与环节的交叉关系（堆叠图）、以及关键指标仪表盘。'
    '图表统一封装成 EChart 组件：传入 option 即可渲染，内部处理容器尺寸、窗口 resize 与销毁，避免多个页面重复写初始化逻辑。',
)
add_figure('ana1400.png', '图 4  数据可视化页：风险结构与主题构成')
add_text(
    '项目介绍页说明项目背景、数据来源口径（政策文件、企业报告、国际规则等公开资料）、技术方案与使用方式，'
    '并说明数据的采集日期与统计范围，避免把展示平台误解为实时资讯产品。',
)

# —— 8.6 问题排查
add_heading('（六）联调中发现并修复的问题')
add_text(
    '本次实验最有价值的部分不是把页面跑起来，而是通过浏览器逐页巡检发现的五个真实缺陷。它们都不是语法错误，'
    '而是「代码能跑、结果不对」的隐蔽问题，必须靠对照数据核对才能发现。',
)
add_table([
    ['问题现象', '根本原因', '处理方式'],
    ['关键词页点击词条后整页白屏，控制台报 businessStages.slice is not a function', '后端返回 { 名称: 数量 } 映射对象，前端按数组渲染', '在 api 层新增 rankMap 归一化，转成按数量降序的数组，组件内再用 (x || []) 兜底'],
    ['分类筛选结果正确，但总数仍显示「30 / 30」', '后端先分页、再在内存里做分类过滤，count 与 list 口径不一致', '新增 buildCategoryWhere，把七类口径翻译成 SQL 条件拼进 WHERE，让 count 与 list 同源'],
    ['页脚联系图标被撑到约 300px，版面错乱', '自绘 SVG 图标组件未设置宽高，按父容器默认宽度渲染', '给 svg 补 width="1em" height="1em"，并在页脚样式中显式指定 18px'],
    ['关键词看板的风险条全部是满格', '填充条同时设置了 flex:1 与百分比宽度，flex 覆盖了百分比', '外层加 .bar-track 容器，填充条只控制宽度'],
    ['云端数据库连接报 Connections using insecure transport are prohibited', 'TiDB Cloud 要求 TLS 加密连接，连接池未开启 ssl', '在 db.js 与 seed.js 中按环境变量 DB_SSL 注入 ssl 配置'],
], widths=[4.6, 4.8, 6.6])
add_text(
    '此外在部署环节还遇到两个问题：Netlify 新建站点默认是「私有可见」，匿名访问会被重定向到登录页，需要在项目设置的 Visitor access 中改为 Public；'
    '后端以云函数方式运行时，CommonJS 与 ES Module 混用会导致 Express 拿到的 router 变成模块命名空间对象，'
    '报错 Router.use() requires a middleware function，最终通过把函数入口改为 .mjs 并显式启用 esbuild 打包解决。',
)

# —— 8.7 测试
add_heading('（七）功能测试记录')
add_text(
    '前后端联调后按页面逐项验证，本地与线上各跑一遍，重点关注数据一致性、分页边界与异常输入。代表性用例如下：',
)
add_table([
    ['编号', '测试项', '操作与输入', '预期结果', '实际结果'],
    ['T1', '首页指标', '打开首页', '显示 30 篇文献、142 个关键词、7 类信源', '通过'],
    ['T2', '文本检索', '在文本库输入「ESG」', '仅返回命中标题/摘要/摘录的 6 条，总数同步为 6', '通过'],
    ['T3', '分类筛选', '依次点击七类信源', '条目数与总数一致：8/2/2/12/13/4', '通过'],
    ['T4', '分页边界', '切到最后一页再返回第一页', '列表与页码同步，无重复或漏项', '通过'],
    ['T5', '详情展示', '展开任一文献卡片', '显示原文摘录、合规要点、风险原因与建议', '通过'],
    ['T6', '关键词关联', '在关键词页点击 ESG', '展示 2 篇关联文献与风险、环节、主题分布', '通过'],
    ['T7', '图表渲染', '打开数据可视化页', '六个图表全部渲染，数值与统计接口一致', '通过'],
    ['T8', '健康检查', '访问 /api/health', '返回 code 0 且 db 为 connected', '通过'],
    ['T9', '异常输入', '请求 /api/docs/999999', '返回 404 与提示信息，服务不崩溃', '通过'],
    ['T10', '生产环境', '在线上地址重复 T1—T8', '结果与本地一致，控制台无报错', '通过'],
], widths=[1.1, 2.3, 4.3, 5.6, 2.3])

# —— 8.8 部署
add_heading('（八）部署与运行')
add_text(
    '数据库部署在 TiDB Cloud Serverless（MySQL 兼容，东京节点），通过 TLS 加密连接；建库由 schema.sql 完成，'
    '数据由 seed.js 导入，本地与云端使用同一套脚本，只切换 DB_* 环境变量。后端以 Netlify Functions 形式部署，'
    'netlify.toml 把 /api/* 重写到函数入口，函数内部用 serverless-http 适配 Express，环境变量在站点设置中配置。'
    '前端由 Vite 构建为静态资源后部署到 Netlify，构建时通过 .env.production 注入接口基址，并用 /* → /index.html 的重写保证子路由刷新不 404。',
)
add_text(
    '本地运行只需三步：在 MySQL 中执行 schema.sql 建库、npm run seed 导入数据、分别在后端与前端目录执行 npm run dev；'
    '前端默认 5173、后端默认 3001，Vite 已配置 /api 代理。生产构建执行 npm run build，产物在 frontend/dist。'
    '完整的部署步骤与环境变量清单记录在 docs/部署说明.md，接口参数与返回示例记录在 docs/接口文档.md。',
)

# ---------- 9. 心得体会（50 字以内） ----------
p = find_para('实验心得体会和建议')
body_para = find_para('本次实验以上学期', exact=False)
new_p = copy.deepcopy(body_para._p)
p._p.addnext(new_p)
tip = Para(new_p, p._parent)
set_para_text(tip, '这次重构让我真正走通前端、接口与数据库的链路，也体会到统计口径统一和接口契约的重要性。')

# ---------- 10. 清理模板中的红色提示语 ----------
for p_ in list(doc.paragraphs):
    txt = p_.text.strip()
    if ('必须写实验心得' in txt
            or '主页面的url地址即可' in txt):
        p_._p.getparent().remove(p_._p)

doc.save(str(OUT))
print('saved', OUT)



