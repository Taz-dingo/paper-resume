export type ResumeLocale = 'zh-CN' | 'en-US'
export type ResumePageTarget = 'single-page' | 'double-page'
export type ResumeContactKind =
  | 'email'
  | 'phone'
  | 'website'
  | 'github'
  | 'location'
  | 'custom'

export interface ResumeMeta {
  documentTitle: string
  locale: ResumeLocale
  roleVariant: string
  pageTarget: ResumePageTarget
  theme: string
  updatedAt: string
}

export interface ResumeContact {
  kind: ResumeContactKind
  label: string
  value: string
  href?: string
}

export interface ResumeBasics {
  name: string
  title: string
  subtitle?: string
  location: string
  tagline: string
  contacts: ResumeContact[]
}

export interface ResumeProfile {
  title: string
  summary: string[]
  highlights?: string[]
}

interface ResumeSectionBase {
  id: string
  title: string
  description?: string
  breakBefore?: boolean
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location?: string
  summary?: string
  bullets: string[]
  technologies?: string[]
}

export interface ProjectItem {
  name: string
  role?: string
  period?: string
  summary?: string
  bullets: string[]
  technologies?: string[]
  href?: string
}

export interface EducationItem {
  school: string
  degree: string
  major?: string
  period: string
  location?: string
  bullets?: string[]
}

export interface SkillGroup {
  label: string
  items: string[]
}

export interface ExperienceSection extends ResumeSectionBase {
  type: 'experience'
  items: ExperienceItem[]
}

export interface ProjectSection extends ResumeSectionBase {
  type: 'projects'
  items: ProjectItem[]
}

export interface EducationSection extends ResumeSectionBase {
  type: 'education'
  items: EducationItem[]
}

export interface SkillsSection extends ResumeSectionBase {
  type: 'skills'
  groups: SkillGroup[]
}

export type ResumeSection =
  | ExperienceSection
  | ProjectSection
  | EducationSection
  | SkillsSection

export interface ResumeDocument {
  meta: ResumeMeta
  basics: ResumeBasics
  profile: ResumeProfile
  sections: ResumeSection[]
}
