import { copyFileSync, existsSync } from 'node:fs'
import path from 'node:path'

const cwd = process.cwd()
const samplePath = path.resolve(cwd, 'src/data/resume.sample.ts')
const privatePath = path.resolve(cwd, 'src/data/resume.private.ts')

if (existsSync(privatePath)) {
  console.log('Private resume file already exists:')
  console.log(`- ${privatePath}`)
  process.exit(0)
}

copyFileSync(samplePath, privatePath)

console.log('Created local private resume file:')
console.log(`- ${privatePath}`)
console.log('You can edit it freely. It is ignored by git.')
