# -*- coding: utf-8 -*-
"""按课程模板填写实验报告（刘旭）"""
import copy
import shutil
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm

BASE = Path(r'D:\动态网站开发技术期末作业')
TPL = BASE / '实验报告-动态网站开发技术 .docx'
OUT = BASE / 'docs' / '实验报告-动态网站开发技术-刘旭.docx'
SHOT = Path(r'C:\Users\HP\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.sessions\38455848855697410\agents\m_0cweaW4ZPsa\shots\home_top.png')

FRONT_URL = 'https://zijin-compliance.netlify.app'
API_BASE = 'https://zijin-compliance-api.netlify.app/api'

shutil.copyfile(TPL, OUT)
doc = Document(str(OUT))


def set_cell_text(cell, text):
    p = cell.paragraphs[0]
    runs = p.runs
    if runs:
        runs[0].text = text
        for r in runs[1:]:
            r._r.getparent().remove(r._r)
    else:
        donor = None
        for t in doc.tables:
            for row in t.rows:
                for c in row.cells:
                    if c.paragraphs[0].runs:
                        donor = c.paragraphs[0].runs[0]
                        break
                if donor:
                    break
            if donor:
                break
        run = p.add_run(text)
        if donor is not None and donor._r.rPr is not None:
            run._r.insert(0, copy.deepcopy(donor._r.rPr))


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


# 1) 封面信息
cover = doc.tables[0]
set_cell_text(cover.rows[3].cells[1], '2412505019')
set_cell_text(cover.rows[4].cells[1], '刘旭')

# 2) 段落定位
paras = doc.paragraphs
def find_para(text, exact=True):
    for p in paras:
        t = p.text.strip()
        if (t == text) if exact else (text in t):
            return p
    return None

# 实验内容
p = find_para('进行三亚紫金矿业跨境合规文本采集与前端展示平台的开发')
set_para_text(p, '将上学期基于 Vue 3 的静态展示项目重构为 React + Node.js/Express + MySQL 前后端分离动态网站：完成数据库建库建表与 30 条合规文本、142 个关键词的导入，开发 8 个 RESTful 接口，重构首页、文本库、关键词分析、数据可视化、项目介绍五个页面，并完成前后端联调与生产构建。')

# 项目 url
p = find_para('e.g：https://thesis.example.com/')
set_para_text(p, FRONT_URL + '（线上公网地址，可直接访问）')

# 前端页面：插入截图
p = find_para('要求贴运行成功页面截图即可，截图主页面就可以。')
pic_p = doc.add_paragraph()
pic_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
pic_p.paragraph_format.space_before = Cm(0.2)
pic_p.paragraph_format.space_after = Cm(0.2)
pic_p.add_run().add_picture(str(SHOT), width=Cm(11.5))
p._p.addnext(pic_p._p)

# 后端接口基址
p = find_para('后端接口基址：e.g：https://thesis.example.com/api')
set_para_text(p, '后端接口基址：' + API_BASE + '（线上公网地址，可直接访问）')

# 后端接口列表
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

# 追加第 8 条
extra = copy.deepcopy(last_p._p)
last_p._p.addnext(extra)
from docx.text.paragraph import Paragraph
extra_p = Paragraph(extra, last_p._parent)
set_para_text(extra_p, '关键词关联：' + API_BASE + '/keywords/ESG/related')

# 数据库信息
p = find_para('数据库类型（如 MySQL、MongoDB、PostgreSQL、SQLite 等，根据项目实际使用情况填写。）：SQLite')
set_para_text(p, '数据库类型（如 MySQL、MongoDB、PostgreSQL、SQLite 等，根据项目实际使用情况填写。）：MySQL 8.0')
p = find_para('数据库名称（填写项目实际使用的数据库名称。）：cunzheng.sqlite')
set_para_text(p, '数据库名称（填写项目实际使用的数据库名称。）：zijin_compliance')

# 3) 数据库结构表
db_fields = [
    ['id', 'INT', '主键 ID，自增'],
    ['title', 'VARCHAR(255)', '文本标题'],
    ['source_type', 'VARCHAR(50)', '来源类型（政策文件、行业新闻等）'],
    ['region', 'VARCHAR(50)', '地区'],
    ['business_stage', 'VARCHAR(50)', '业务环节'],
    ['category', 'VARCHAR(80)', '合规主题分类'],
    ['risk_level', 'VARCHAR(10)', '风险等级：高/中/低'],
    ['summary', 'TEXT', '内容摘要'],
    ['excerpt', 'TEXT', '原文摘录'],
    ['analysis', 'TEXT', '合规分析说明'],
    ['main_topic', 'VARCHAR(120)', '分析结论主主题'],
    ['compliance_points', 'TEXT', '合规要点（JSON 数组字符串）'],
    ['risk_reason', 'TEXT', '风险原因'],
    ['suggestion', 'TEXT', '应对建议'],
    ['source_name', 'VARCHAR(255)', '来源名称'],
    ['source_url', 'VARCHAR(500)', '来源链接'],
    ['publish_date', 'DATE', '发布日期'],
    ['collect_date', 'DATE', '采集日期'],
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

# 4) 心得体会（50 字以内）
p = find_para('实验心得体会和建议')
body_para = find_para('将上学期基于 Vue 3 的静态展示项目', exact=False)
new_p = copy.deepcopy(body_para._p)
p._p.addnext(new_p)
from docx.text.paragraph import Paragraph as P2
tip = P2(new_p, p._parent)
set_para_text(tip, '这次重构让我真正走通前端、接口与数据库的链路，也体会到统计口径统一和接口契约的重要性。')

doc.save(str(OUT))
print('saved', OUT)
