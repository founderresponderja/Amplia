import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { afetada, comparar, cruzar, instaladas, lerAudit, lerVistas } from '../scripts/vigia.mjs'

const nossas = (nome, ...versoes) => new Map([[nome.toLowerCase(), [{ produto: 'site', nome, versoes: new Set(versoes) }]]])
const registo = (affected) => ({ containers: { cna: { affected: [affected] } } })

test('compara versões por números, não por letras', () => {
  assert.equal(comparar('8.23.10', '8.23.4'), 1)
  assert.equal(comparar('v8.23', '8.23.0'), 0)
})

test('sabe se a versão instalada está nas afetadas, nas várias formas em que os registos o escrevem', () => {
  const intervalo = [{ version: '8.0.0', lessThan: '8.23.4', status: 'affected' }]
  assert.equal(afetada('8.23.1', intervalo), true)
  assert.equal(afetada('8.23.4', intervalo), false)
  assert.equal(afetada('7.5.16', intervalo), false)
  assert.equal(afetada('11.0.9', [{ version: '>= 11.0.0, < 11.0.25', status: 'affected' }]), true)
  assert.equal(afetada('11.0.25', [{ version: '>= 11.0.0, < 11.0.25', status: 'affected' }]), false)
  assert.equal(afetada('2.0.0', [{ version: '0', lessThanOrEqual: '*', status: 'affected' }]), true)
  assert.equal(afetada('2.0.0', [{ version: '2.0.0', status: 'unaffected' }], 'affected'), false)
  assert.equal(afetada('2.0.0', [{ version: 'ver nota', status: 'affected' }]), null)
})

test('uma falha nova numa biblioteca nossa aparece; corrigida, de outro ecossistema ou desconhecida, não', () => {
  const ws = { packageName: 'ws', collectionURL: 'https://registry.npmjs.org', versions: [{ version: '8.0.0', lessThan: '8.23.4', status: 'affected' }] }
  assert.deepEqual(cruzar(registo(ws), nossas('ws', '8.23.0', '8.23.4')), [{ produto: 'site', biblioteca: 'ws', versoes: ['8.23.0'], certa: true }])
  assert.deepEqual(cruzar(registo(ws), nossas('ws', '8.23.4')), [])
  assert.deepEqual(cruzar(registo({ ...ws, collectionURL: 'https://pkg.go.dev' }), nossas('ws', '8.23.0')), [])
  assert.deepEqual(cruzar(registo(ws), nossas('vite', '8.0.0')), [])
})

test('sem a versão ou sem a origem no registo, pede confirmação em vez de se calar', () => {
  const versions = [{ version: '0', lessThan: '9', status: 'affected' }]
  assert.equal(cruzar(registo({ product: 'Node.js', versions }), nossas('Node.js', '?'))[0].certa, false)
  assert.equal(cruzar(registo({ product: 'ws', versions }), nossas('ws', '8.0.0'))[0].certa, false)
  assert.equal(cruzar(registo({ vendor: 'actions', product: 'checkout', versions }), nossas('actions/checkout', '4.2.0'))[0].certa, true)
})

test('lê os ficheiros de bloqueio do npm e do pnpm e as ações do GitHub', () => {
  const npm = mkdtempSync(join(tmpdir(), 'vigia-')), pnpm = mkdtempSync(join(tmpdir(), 'vigia-'))
  writeFileSync(join(npm, 'package-lock.json'), JSON.stringify({ packages: { '': { name: 'site', version: '1.0.0' }, 'node_modules/ws': { version: '8.23.4' }, 'node_modules/a/node_modules/ws': { version: '7.5.16' }, 'node_modules/@b/c': { version: '1.2.3' } } }))
  mkdirSync(join(npm, '.github/workflows'), { recursive: true })
  writeFileSync(join(npm, '.github/workflows/ci.yml'), 'steps:\n  - uses: actions/checkout@0c366fd6a839edf440554fa01a7085ccba70ac98 # v7.0.1\n')
  writeFileSync(join(pnpm, 'pnpm-lock.yaml'), "packages:\n\n  '@b/c@1.2.3':\n    resolution: {}\n\n  ws@8.23.4:\n    resolution: {}\n\nsnapshots:\n\n  ws@8.23.4(bufferutil@4.0.0):\n    optional: true\n")
  assert.deepEqual([...instaladas(npm)], [['ws', new Set(['8.23.4', '7.5.16'])], ['@b/c', new Set(['1.2.3'])], ['actions/checkout', new Set(['7.0.1'])]])
  assert.deepEqual([...instaladas(pnpm)], [['@b/c', new Set(['1.2.3'])], ['ws', new Set(['8.23.4'])]])
})

test('junta as respostas do npm e do pnpm, e um erro do registo não passa por «sem falhas»', () => {
  const npm = lerAudit({ vulnerabilities: { ws: { via: [{ url: 'https://github.com/advisories/GHSA-aaaa-bbbb-cccc', name: 'ws', severity: 'high', range: '<8', title: 't' }] }, viem: { via: ['ws'] } } })
  const pnpm = lerAudit({ advisories: { 1: { github_advisory_id: 'GHSA-aaaa-bbbb-cccc', module_name: 'ws', severity: 'high', vulnerable_versions: '<8', title: 't', cves: ['CVE-2026-1'] } } })
  assert.deepEqual(npm.map((f) => [f.id, f.biblioteca]), [['GHSA-aaaa-bbbb-cccc', 'ws']])
  assert.deepEqual(pnpm.map((f) => [f.id, f.biblioteca, f.cves]), [['GHSA-aaaa-bbbb-cccc', 'ws', ['CVE-2026-1']]])
  assert.throws(() => lerAudit({ error: { summary: 'registo em baixo' } }), /registo em baixo/)
})

test('uma falha já vista num produto continua a dar aviso nos outros', () => {
  const vistas = lerVistas('## Vistas\nGHSA-aaaa-aaaa-aaaa fora de um produto\n### ThePlayroom\nws: GHSA-bbbb-bbbb-bbbb CVE-2026-1\n## Histórico\nCVE-2026-2\n')
  assert.deepEqual([...vistas], ['theplayroom GHSA-bbbb-bbbb-bbbb', 'theplayroom CVE-2026-1'])
})
