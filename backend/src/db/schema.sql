-- 三亚紫金矿业跨境合规文本平台 - MySQL 数据库结构
-- 字符集统一 utf8mb4，支持中文与特殊符号

CREATE DATABASE IF NOT EXISTS zijin_compliance
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE zijin_compliance;

-- 合规文本主表
DROP TABLE IF EXISTS document_keywords;
DROP TABLE IF EXISTS keywords;
DROP TABLE IF EXISTS documents;

CREATE TABLE documents (
  id              INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  title           VARCHAR(255) NOT NULL COMMENT '文本标题',
  source_type     VARCHAR(50)  NOT NULL DEFAULT '' COMMENT '来源类型：政策文件/行业新闻/法律法规等',
  region          VARCHAR(50)  NOT NULL DEFAULT '' COMMENT '地区',
  country         VARCHAR(50)  NOT NULL DEFAULT '' COMMENT '国家',
  business_stage  VARCHAR(50)  NOT NULL DEFAULT '' COMMENT '业务环节',
  category        VARCHAR(80)  NOT NULL DEFAULT '' COMMENT '合规主题分类',
  risk_level      VARCHAR(10)  NOT NULL DEFAULT '中' COMMENT '风险等级：高/中/低',
  summary         TEXT         COMMENT '内容摘要',
  excerpt         TEXT         COMMENT '原文摘录',
  analysis        TEXT         COMMENT '合规分析说明',
  main_topic      VARCHAR(120) NOT NULL DEFAULT '' COMMENT 'analysisResult.mainTopic',
  compliance_points TEXT       COMMENT 'analysisResult.compliancePoints，JSON 数组字符串',
  risk_reason     TEXT         COMMENT 'analysisResult.riskReason',
  suggestion      TEXT         COMMENT 'analysisResult.suggestion',
  source_name     VARCHAR(255) NOT NULL DEFAULT '' COMMENT '来源名称',
  source_url      VARCHAR(500) NOT NULL DEFAULT '' COMMENT '来源链接',
  publish_date    DATE         NULL COMMENT '发布日期',
  collect_date    DATE         NULL COMMENT '采集日期',
  created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_category (category),
  INDEX idx_risk_level (risk_level),
  INDEX idx_business_stage (business_stage),
  INDEX idx_source_type (source_type),
  INDEX idx_publish_date (publish_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='合规文本主表';

-- 关键词词表
CREATE TABLE keywords (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  name       VARCHAR(60)  NOT NULL COMMENT '关键词名称',
  PRIMARY KEY (id),
  UNIQUE KEY uk_keyword_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='关键词词表';

-- 文本-关键词 关联表（多对多）
CREATE TABLE document_keywords (
  document_id INT UNSIGNED NOT NULL COMMENT '文本主键',
  keyword_id  INT UNSIGNED NOT NULL COMMENT '关键词主键',
  PRIMARY KEY (document_id, keyword_id),
  KEY idx_keyword (keyword_id),
  CONSTRAINT fk_doc_key_doc FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE,
  CONSTRAINT fk_doc_key_kw  FOREIGN KEY (keyword_id)  REFERENCES keywords(id)  ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='文本与关键词关联表';
