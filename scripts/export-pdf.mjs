import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

import { chromium } from 'playwright'
import waitOn from 'wait-on'

const cwd = process.cwd()
const port = process.env.PAPER_RESUME_PORT ?? '4173'
const previewUrl = `http://127.0.0.1:${port}`
const outputPath = path.resolve(
  cwd,
  process.env.PAPER_RESUME_PDF_PATH ?? 'exports/paper-resume.pdf',
)

mkdirSync(path.dirname(outputPath), { recursive: true })

const previewServer = spawn(
  'pnpm',
  ['vite', 'preview', '--host', '127.0.0.1', '--port', port, '--strictPort'],
  {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  },
)

const waitForPreviewExit = () =>
  new Promise((resolve) => {
    if (previewServer.exitCode !== null || previewServer.signalCode !== null) {
      resolve(undefined)
      return
    }

    previewServer.once('exit', () => resolve(undefined))
  })

const stopPreview = () => {
  if (previewServer.exitCode === null && previewServer.signalCode === null) {
    previewServer.kill('SIGTERM')
  }
}

try {
  await waitOn({
    resources: [`http-get://${previewUrl}`],
    timeout: 30_000,
    interval: 250,
  })

  const browser = await chromium.launch()
  const page = await browser.newPage()

  await page.goto(previewUrl, { waitUntil: 'networkidle' })
  await page.emulateMedia({ media: 'print' })
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  })

  await browser.close()

  console.log('PDF exported successfully:')
  console.log(`- ${outputPath}`)
} catch (error) {
  console.error('Failed to export PDF.')

  if (error instanceof Error) {
    console.error(error.message)
  }

  console.error('If Chromium is missing, run: pnpm pdf:setup')
  process.exitCode = 1
} finally {
  stopPreview()
  await waitForPreviewExit()
}
