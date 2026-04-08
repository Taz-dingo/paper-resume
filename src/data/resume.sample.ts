import type { ResumeDocument } from '@/types/resume'

export const resume: ResumeDocument = {
  meta: {
    documentTitle: 'PaperResume 示例简历',
    locale: 'zh-CN',
    roleVariant: 'AI 产品 / 前端工程方向',
    pageTarget: 'single-page',
    theme: 'paper-default',
    updatedAt: '2026-04-09',
  },
  basics: {
    name: '陈北辰',
    title: 'AI 产品经理 / 前端工程师',
    subtitle: '擅长把模糊需求拆成可交付产品，并用代码把方案快速验证出来',
    location: '上海 · 可远程协作',
    tagline:
      '聚焦 AI 工作流、内容产品与高质量前端交付，习惯把内容、结构、样式与版本策略拆开设计，方便持续迭代。',
    contacts: [
      {
        kind: 'email',
        label: '邮箱',
        value: 'hello@example.com',
        href: 'mailto:hello@example.com',
      },
      {
        kind: 'phone',
        label: '手机',
        value: '+86 138-0000-0000',
        href: 'tel:+8613800000000',
      },
      {
        kind: 'website',
        label: '主页',
        value: 'portfolio.example.com',
        href: 'https://portfolio.example.com',
      },
      {
        kind: 'github',
        label: 'GitHub',
        value: 'github.com/example',
        href: 'https://github.com/example',
      },
      {
        kind: 'location',
        label: '地点',
        value: '上海',
      },
    ],
  },
  profile: {
    title: '个人概述',
    summary: [
      '有产品思维，也能直接落手实现前端页面、交互和可打印模板。擅长在不确定需求下快速搭骨架、做取舍，并把复杂信息整理成易维护的结构。',
      '过去的工作重点包括 AI 应用设计、内容型页面重构、低成本原型验证和多版本交付流程优化，关注可读性、打印稳定性与长期维护效率。',
    ],
    highlights: [
      '擅长中文信息排版与复杂内容结构整理',
      '能独立完成从需求拆解到交付上线',
      '重视可复用模板与自动化导出流程',
    ],
  },
  sections: [
    {
      id: 'experience',
      type: 'experience',
      title: '工作经历',
      items: [
        {
          company: '纸面智能科技',
          role: 'AI 应用负责人',
          period: '2024.03 - 至今',
          location: '上海',
          summary: '负责面向内容团队与业务团队的 AI 工具规划，覆盖需求梳理、原型设计、交互实现与迭代复盘。',
          bullets: [
            '搭建内部 Agent 工作流原型，把简历、方案和内容生产拆成可复用流程，减少重复沟通与手工整理成本。',
            '推动“模板 + 私有数据”交付方式，支持同一套页面快速生成不同岗位版本、语言版本与投递版本。',
            '与设计、研发协作推进多个内容型页面重构，重点提升信息层次、打印稳定性和后续维护效率。',
          ],
          technologies: ['OpenAI API', 'React', 'TypeScript', 'Prompt Design'],
        },
        {
          company: '示例信息技术有限公司',
          role: '前端工程师',
          period: '2021.07 - 2024.02',
          location: '杭州',
          summary: '负责企业官网、内容运营页面与中后台展示页的前端实现，兼顾组件抽象与跨端适配。',
          bullets: [
            '主导组件库和页面模板沉淀，减少重复页面搭建时间，并显著降低后续视觉调整成本。',
            '重构重点业务页面的信息层级和样式体系，使页面在桌面预览、打印输出和 PDF 投递场景下保持一致性。',
            '完善 TypeScript 类型与目录规范，提高团队在多人协作下的可维护性和代码可读性。',
          ],
          technologies: ['Vite', 'Tailwind CSS', 'shadcn/ui', 'Vitest'],
        },
      ],
    },
    {
      id: 'projects',
      type: 'projects',
      title: '代表项目',
      items: [
        {
          name: 'PaperResume 简历模板系统',
          role: '项目发起 / 模板实现',
          period: '2026',
          summary: '使用 React + TypeScript 构建可打印简历模板，支持 public 模板与 private 数据分离。',
          bullets: [
            '设计 `sample/private/index` 数据入口，让真实简历信息不进入 git，同时保持缺失 private 文件时的平滑预览体验。',
            '实现 A4 打印样式和自动导出 PDF 脚本，便于投递前快速生成稳定版本。',
          ],
          technologies: ['React', 'Playwright', 'Tailwind CSS'],
          href: 'https://github.com/example/paper-resume',
        },
        {
          name: '内容型官网排版升级',
          role: '前端 / 信息架构',
          period: '2025',
          summary: '面向中文长文本与案例展示场景，重做整体排版结构和打印输出策略。',
          bullets: [
            '重构内容数据结构，避免文案、布局与样式写死在 JSX 中，便于 agent 持续调整。',
            '优化字体栈、行高、分页控制与链接展示方式，改善正式投递和离线阅读体验。',
          ],
          technologies: ['Information Architecture', 'CSS Print', 'Design Tokens'],
        },
      ],
    },
    {
      id: 'skills',
      type: 'skills',
      title: '技能与方法',
      groups: [
        {
          label: '产品与协作',
          items: ['需求拆解', '信息架构', 'PRD / 原型', '跨职能协作'],
        },
        {
          label: '前端技术',
          items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'shadcn/ui'],
        },
        {
          label: 'AI 应用',
          items: ['Prompt Design', 'Agent Workflow', '内容生成链路', '自动化交付'],
        },
        {
          label: '交付能力',
          items: ['A4 打印适配', 'PDF 导出', '模板抽象', '版本管理'],
        },
      ],
    },
    {
      id: 'education',
      type: 'education',
      title: '教育经历',
      items: [
        {
          school: '示例大学',
          degree: '本科',
          major: '数字媒体技术',
          period: '2017 - 2021',
          location: '南京',
          bullets: ['主修交互设计、前端开发与信息可视化，毕业设计聚焦内容型网页的可读性与结构化呈现。'],
        },
      ],
    },
  ],
}
