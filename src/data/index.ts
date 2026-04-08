import type { ResumeDocument } from '@/types/resume'

import { resume as sampleResume } from './resume.sample'

interface ResumeModuleShape {
  default?: ResumeDocument
  resume?: ResumeDocument
}

const privateModules = import.meta.glob<ResumeModuleShape>('./resume.private.ts', {
  eager: true,
})

const [privateModule] = Object.values(privateModules)
const privateResume = privateModule?.resume ?? privateModule?.default

export const resumeData = privateResume ?? sampleResume
export const usingPrivateResume = Boolean(privateResume)
