import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeDocument,
  SkillsSection,
} from '@/types/resume'

export interface ResumeRenderBlock {
  key: string
  kind:
    | 'header'
    | 'summary'
    | 'section-heading'
    | 'experience-item'
    | 'project-item'
    | 'skills-group'
    | 'education-item'
  title?: string
  description?: string
  forcePageBreak?: boolean
  keepWithNext?: boolean
  item?: ExperienceItem | ProjectItem | EducationItem
  group?: SkillsSection['groups'][number]
}

export function buildResumeBlocks(resume: ResumeDocument): ResumeRenderBlock[] {
  const blocks: ResumeRenderBlock[] = [
    { key: 'header', kind: 'header' },
    { key: 'summary', kind: 'summary' },
  ]

  for (const section of resume.sections) {
    blocks.push({
      key: `${section.id}-heading`,
      kind: 'section-heading',
      title: section.title,
      keepWithNext: true,
      ...(section.description ? { description: section.description } : {}),
      ...(typeof section.breakBefore === 'boolean'
        ? { forcePageBreak: section.breakBefore }
        : {}),
    })

    switch (section.type) {
      case 'experience':
        blocks.push(
          ...section.items.map((item, index) => ({
            key: `${section.id}-item-${index}`,
            kind: 'experience-item' as const,
            item,
          })),
        )
        break
      case 'projects':
        blocks.push(
          ...section.items.map((item, index) => ({
            key: `${section.id}-item-${index}`,
            kind: 'project-item' as const,
            item,
          })),
        )
        break
      case 'skills':
        blocks.push(
          ...section.groups.map((group, index) => ({
            key: `${section.id}-group-${index}`,
            kind: 'skills-group' as const,
            group,
          })),
        )
        break
      case 'education':
        blocks.push(
          ...section.items.map((item, index) => ({
            key: `${section.id}-item-${index}`,
            kind: 'education-item' as const,
            item,
          })),
        )
        break
      default:
        break
    }
  }

  return blocks
}
