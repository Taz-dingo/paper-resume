import { ResumeShell } from '@/components/resume/resume-shell'
import { resumeData, usingPrivateResume } from '@/data'

function App() {
  return <ResumeShell resume={resumeData} usingPrivateResume={usingPrivateResume} />
}

export default App
