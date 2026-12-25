// Makes Shiori's pictures through OpenRouter, from the prompts in README.md.
//   OPENROUTER_API_KEY=... node make.mjs "<heading>" <reference.png> <out.png> [resolution] [aspect ratio] [model]
// The key only comes from the environment. Never write it in a file here: this repo is public.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const [heading, reference, out, resolution = '1.5K', aspect = '16:9', model = 'bytedance-seed/seedream-5-5'] = process.argv.slice(2)
const key = process.env.OPENROUTER_API_KEY
if (!key || !out) throw new Error('Usage: OPENROUTER_API_KEY=... node make.mjs "<heading>" <reference.png> <out.png>')
if (existsSync(out)) throw new Error(`${out} exists already`)

const readme = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'README.md'), 'utf8')
const section = readme.split(/^### /m).find((part) => part.startsWith(heading))
const prompt = section?.match(/```text\n([\s\S]*?)\n```/)?.[1]
if (!prompt) throw new Error(`No prompt under "${heading}"`)

const response = await fetch('https://openrouter.ai/api/v1/images', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
        model,
        prompt,
        resolution,
        aspect_ratio: aspect,
        input_references: [
            { type: 'image_url', image_url: { url: `data:image/png;base64,${readFileSync(reference).toString('base64')}` } },
        ],
    }),
    signal: AbortSignal.timeout(300_000),
})
const answer = await response.json()
const image = answer.data?.[0]?.b64_json
if (!image) throw new Error(`${response.status} ${JSON.stringify(answer.error ?? answer).slice(0, 500)}`)
writeFileSync(out, Buffer.from(image, 'base64'))
console.log(`${out} ${answer.data[0].media_type} $${answer.usage?.cost}`)
