import { ExternalLink, FileText, Globe, Mail, MapPin, Phone } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeContact,
  ResumeDocument,
  SkillsSection,
} from '@/types/resume'

import type { ResumeRenderBlock } from './resume-pagination'
import { SectionHeading } from './section-heading'

interface ResumePageProps {
  resume: ResumeDocument
  blocks: ResumeRenderBlock[]
  pageNumber?: number
  pageCount?: number
  className?: string
  showPageLabel?: boolean
}

const contactIconMap = {
  email: Mail,
  phone: Phone,
  website: Globe,
  github: Globe,
  location: MapPin,
  custom: FileText,
} as const

export function ResumePage({
  resume,
  blocks,
  pageNumber,
  pageCount,
  className,
  showPageLabel = false,
}: ResumePageProps) {
  return (
    <article className={cn('resume-page resume-print-page mx-auto', className)}>
      <div className="resume-page-content">
        {blocks.map((block) => (
          <div className={getBlockWrapperClassName(block)} key={block.key}>
            <ResumeBlockRenderer block={block} resume={resume} />
          </div>
        ))}
      </div>

      {showPageLabel && pageNumber && pageCount ? (
        <div className="resume-page-label screen-only">
          第 {pageNumber} / {pageCount} 页
        </div>
      ) : null}
    </article>
  )
}

function ResumeBlockRenderer({
  block,
  resume,
}: {
  block: ResumeRenderBlock
  resume: ResumeDocument
}) {
  switch (block.kind) {
    case 'header':
      return <ResumeHeaderBlock resume={resume} />
    case 'summary':
      return <SummaryBlock resume={resume} />
    case 'section-heading':
      return <SectionHeading {...(block.description ? { description: block.description } : {})} title={block.title ?? ''} />
    case 'experience-item':
      return <ExperienceBlock item={block.item as ExperienceItem} />
    case 'project-item':
      return <ProjectBlock item={block.item as ProjectItem} />
    case 'skills-group':
      return <SkillsGroupBlock group={block.group!} />
    case 'education-item':
      return <EducationBlock item={block.item as EducationItem} />
    default:
      return null
  }
}

function getBlockWrapperClassName(block: ResumeRenderBlock) {
  switch (block.kind) {
    case 'header':
      return 'pb-3'
    case 'summary':
      return 'pb-4'
    case 'section-heading':
      return 'pt-0.5 pb-1'
    default:
      return 'pb-3'
  }
}

function ResumeHeaderBlock({ resume }: { resume: ResumeDocument }) {
  return (
    <header className="border-b border-border pb-3">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-x-2 text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            <span>{resume.meta.documentTitle}</span>
            <span>·</span>
            <span>{resume.meta.roleVariant}</span>
            <span>·</span>
            <span>{resume.meta.locale}</span>
          </div>
          <h1 className="text-[1.85rem] font-semibold leading-none tracking-[0.01em] text-foreground">
            {resume.basics.name}
          </h1>
          <p className="mt-1 text-[15px] font-medium leading-5 text-foreground">
            {resume.basics.title}
          </p>
          {resume.basics.subtitle ? (
            <p className="mt-0.5 text-[12px] leading-5 text-muted-foreground">
              {resume.basics.subtitle}
            </p>
          ) : null}
        </div>

        <div className="shrink-0 text-right text-[11px] leading-5 text-muted-foreground">
          <p>{resume.basics.location}</p>
          <p>{resume.meta.updatedAt}</p>
        </div>
      </div>

      <p className="mt-2 text-[12px] leading-5 text-foreground/90">
        {resume.basics.tagline}
      </p>

      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] leading-5">
        {resume.basics.contacts.map((contact) => (
          <ContactItem key={`${contact.label}-${contact.value}`} contact={contact} />
        ))}
      </div>
    </header>
  )
}

function ContactItem({ contact }: { contact: ResumeContact }) {
  const Icon = contactIconMap[contact.kind]
  const content = (
    <span className="inline-flex min-w-0 items-center gap-1 text-foreground">
      <Icon className="size-3 text-muted-foreground" />
      <span className="text-muted-foreground">{contact.label}:</span>
      <span>{contact.value}</span>
    </span>
  )

  if (!contact.href) {
    return content
  }

  return (
    <a href={contact.href} rel="noreferrer" target="_blank">
      {content}
    </a>
  )
}

function SummaryBlock({ resume }: { resume: ResumeDocument }) {
  return (
    <section className="print-avoid-break">
      <SectionHeading title={resume.profile.title} />
      <div className="space-y-1.5 text-[12px] leading-5 text-foreground/90">
        {resume.profile.summary.map((paragraph, index) => (
          <p key={`${resume.profile.title}-${index}`}>{paragraph}</p>
        ))}
      </div>
      {resume.profile.highlights?.length ? (
        <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
          {resume.profile.highlights.join(' · ')}
        </p>
      ) : null}
    </section>
  )
}

function ExperienceBlock({ item }: { item: ExperienceItem }) {
  return (
    <article className="print-avoid-break border-b border-border/70 pb-3 last:border-b-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[14px] font-semibold leading-5 text-foreground">
            {item.role}
          </h3>
          <p className="text-[12px] leading-5 text-muted-foreground">
            {item.company}
            {item.location ? ` · ${item.location}` : ''}
          </p>
        </div>
        <p className="shrink-0 text-[11px] font-medium leading-5 text-muted-foreground">
          {item.period}
        </p>
      </div>

      {item.summary ? (
        <p className="mt-1 text-[12px] leading-5 text-foreground/90">
          {item.summary}
        </p>
      ) : null}

      <ul className="mt-1 list-disc space-y-1 ps-4 text-[12px] leading-5 text-foreground/90">
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      {item.technologies?.length ? (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {item.technologies.map((tech) => (
            <Badge
              className="px-2 py-0 text-[10px] tracking-[0.06em]"
              key={tech}
              variant="outline"
            >
              {tech}
            </Badge>
          ))}
        </div>
      ) : null}
    </article>
  )
}

function ProjectBlock({ item }: { item: ProjectItem }) {
  return (
    <article className="print-avoid-break border-b border-border/70 pb-3 last:border-b-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <h3 className="text-[14px] font-semibold leading-5 text-foreground">
              {item.name}
            </h3>
            {item.role ? (
              <span className="text-[11px] leading-5 text-muted-foreground">
                · {item.role}
              </span>
            ) : null}
            {item.href ? (
              <a
                className="inline-flex items-center gap-1 text-[11px] leading-5 text-muted-foreground"
                href={item.href}
                rel="noreferrer"
                target="_blank"
              >
                查看
                <ExternalLink className="size-3" />
              </a>
            ) : null}
          </div>
          {item.summary ? (
            <p className="mt-1 text-[12px] leading-5 text-foreground/90">
              {item.summary}
            </p>
          ) : null}
        </div>

        {item.period ? (
          <p className="shrink-0 text-[11px] font-medium leading-5 text-muted-foreground">
            {item.period}
          </p>
        ) : null}
      </div>

      <ul className="mt-1 list-disc space-y-1 ps-4 text-[12px] leading-5 text-foreground/90">
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      {item.technologies?.length ? (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {item.technologies.map((tech) => (
            <Badge
              className="px-2 py-0 text-[10px] tracking-[0.06em]"
              key={tech}
              variant="outline"
            >
              {tech}
            </Badge>
          ))}
        </div>
      ) : null}
    </article>
  )
}

function SkillsGroupBlock({ group }: { group: SkillsSection['groups'][number] }) {
  return (
    <article className="print-avoid-break text-[12px] leading-5 text-foreground/90">
      <span className="font-semibold text-foreground">{group.label}：</span>
      <span>{group.items.join(' / ')}</span>
    </article>
  )
}

function EducationBlock({ item }: { item: EducationItem }) {
  return (
    <article className="print-avoid-break text-[12px] leading-5 text-foreground/90">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[14px] font-semibold leading-5 text-foreground">
            {item.school}
          </h3>
          <p className="text-[12px] leading-5 text-muted-foreground">
            {item.degree}
            {item.major ? ` · ${item.major}` : ''}
            {item.location ? ` · ${item.location}` : ''}
          </p>
        </div>
        <p className="shrink-0 text-[11px] font-medium leading-5 text-muted-foreground">
          {item.period}
        </p>
      </div>

      {item.bullets?.length ? (
        <ul className="mt-1 list-disc space-y-1 ps-4 text-[12px] leading-5 text-foreground/90">
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}
    </article>
  )
}
