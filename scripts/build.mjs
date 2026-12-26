import {fileURLToPath} from 'node:url'

// Resolve files relative to the artwork pipeline, even if called from another directory.
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
for (const scene of ['room','frame','cat','layout']) await import('./'+scene+'.mjs')
