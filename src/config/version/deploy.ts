// @ts-expect-error: Không sao cả tin tao =)))
import {readFileSync, writeFileSync} from 'node:fs'
// @ts-expect-error: Không sao cả tin tao =)))
import {execSync} from "node:child_process"
// @ts-expect-error: Không sao cả tin tao =)))
import { createInterface } from 'node:readline/promises'
// @ts-expect-error: Không sao cả tin tao =)))
import { stdin, stdout } from 'node:process'

import currentVersion from './index.ts'
import colors from "colors"

const rl = createInterface({ input: stdin, output: stdout })
console.log('Nội dung bản cập nhật (Enter để kết thúc): ')
const messages = []
let loop = true

while(loop)
{
    const message = await rl.question('>>> ')
    if (message.length === 0) loop = false
    else messages.push(message)
}
rl.close()

const description = messages.map(message => `✤ ${ message }`).join('\n')

const packagePath = new URL('../../../package.json', import.meta.url)
const dataPath = new URL('./data.json', import.meta.url)
const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'))

const date = new Date()

const baseVersion = [String(date.getFullYear()).slice(-2), date.getMonth() + 1, date.getDate()].join('.')
const version = currentVersion.startsWith(`${ baseVersion }.`) ? Number(currentVersion.split('.').at(-1)) + 1: currentVersion === baseVersion ? 1 : 0

packageJson.version = version ? `${ baseVersion }.${ version }`: baseVersion

writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n')
writeFileSync(dataPath, JSON.stringify({ version: packageJson.version, log: messages }, null, 2) + '\n')

execSync(`git add .`)
execSync(`git commit -m ${ JSON.stringify(`[Version]: ${ packageJson.version }\n\n${ description }`)}`, { stdio: 'inherit' })
execSync('tsc -b', { stdio: 'inherit' })
execSync('vite build', { stdio: 'inherit' })
execSync('firebase deploy', { stdio: 'inherit' })
execSync('git push', { stdio: 'inherit' })

console.log(`\n${ colors.bold.bgYellow.black(' UPDATED ') } ${ colors.bold.cyan('[Version]')}: ${ colors.bold.green(packageJson.version) }`)
