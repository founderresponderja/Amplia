#!/usr/bin/env node
/**
 * Vigia de bibliotecas: falhas novas (CVE) no que os produtos da Amplia usam. Só lê, nunca instala nem corre código deles.
 *
 *   node scripts/vigia.mjs [--horas 26] [--conhecidas vistas.md] [--json saida.json] pasta [pasta...]
 *
 * Em vistas.md, os números debaixo de «### produto» não voltam a dar aviso nesse produto, e só nesse: a mesma falha pode
 * estar tratada num e por tratar noutro. O nome do produto é o do repositório («amplia», «responderj-/mobile»).
 *
 * Duas fontes, porque nenhuma chega sozinha:
 *  1. npm audit e pnpm audit (base da GitHub), sobre os ficheiros de bloqueio;
 *  2. a lista oficial de CVE (github.com/CVEProject/cvelistV5), com o que mudou nas últimas horas. Vê também o que não é
 *     biblioteca: Node, Postgres, serviços e ações do GitHub.
 * A lista da CISA diz quais já estão a ser exploradas. Sai com 1 se houver algo que não esteja em --conhecidas.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const CVE = 'https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/deltaLog.json'
const CISA = 'https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json'
/** O que usamos e não está em nenhum ficheiro de bloqueio. */
const FORA = ['node.js', 'node', 'npm', 'pnpm', 'postgresql', 'vercel', 'clerk', 'neon', 'resend', 'stripe', 'github cli', 'chromium']
/** Outros ecossistemas têm pacotes com o mesmo nome (o «mime» do Go não é o do npm). */
const OUTRO = /pkg\.go\.dev|pypi\.org|rubygems|packagist|crates\.io|maven|nuget|wordpress|cpan|hex\.pm|pub\.dev/i
const ORDEM = ['critical', 'high', 'moderate', 'medium', 'low', 'info', '?']

// ---------- versões ----------
const partes = (v) => (/\d+(\.\d+)*/.exec(String(v))?.[0] ?? '0').split('.').map(Number)
export function comparar(a, b) {
  const [x, y] = [partes(a), partes(b)]
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) < (y[i] ?? 0) ? -1 : 1
  return 0
}
const cumpre = (v, regra) => {
  const [, sinal, alvo] = /^\s*(>=|<=|>|<|=)?\s*v?(.+?)\s*$/.exec(regra) ?? []
  const c = comparar(v, alvo)
  return { '>=': c >= 0, '<=': c <= 0, '>': c > 0, '<': c < 0 }[sinal] ?? c === 0
}
/** A versão instalada está nas afetadas? `null` quando o registo não o diz de forma que se leia. */
export function afetada(instalada, versoes = [], porOmissao = 'unknown') {
  let lida = false
  for (const v of versoes) {
    const texto = String(v.version ?? '')
    let dentro
    if (v.lessThan || v.lessThanOrEqual) dentro = comparar(instalada, texto === '*' ? '0' : texto) >= 0 && (v.lessThan ? v.lessThan === '*' || comparar(instalada, v.lessThan) < 0 : v.lessThanOrEqual === '*' || comparar(instalada, v.lessThanOrEqual) <= 0)
    else if (/^\s*[<>=v\d]/.test(texto) && /\d/.test(texto)) dentro = texto.split(',').every((r) => cumpre(instalada, r))
    else continue
    lida = true
    if (dentro) return v.status === 'affected'
  }
  return lida ? porOmissao === 'affected' : null
}

// ---------- o que está instalado ----------
/** nome → versões, a partir do ficheiro de bloqueio. */
export function instaladas(pasta) {
  const m = new Map()
  const junta = (nome, versao) => m.set(nome, (m.get(nome) ?? new Set()).add(versao))
  const npm = join(pasta, 'package-lock.json'), pnpm = join(pasta, 'pnpm-lock.yaml')
  if (existsSync(npm)) {
    for (const [onde, p] of Object.entries(JSON.parse(readFileSync(npm, 'utf8')).packages ?? {})) {
      if (onde && p.version) junta(p.name ?? onde.split('node_modules/').at(-1), p.version)
    }
  } else if (existsSync(pnpm)) {
    for (const [, nome, versao] of readFileSync(pnpm, 'utf8').matchAll(/^ {2}'?\/?((?:@[^/\s']+\/)?[^@/\s']+)@(\d[^:('\s]*)/gm)) junta(nome, versao)
  }
  const fluxos = join(pasta, '.github/workflows')
  if (existsSync(fluxos)) for (const f of readdirSync(fluxos)) {
    for (const [, nome, versao] of readFileSync(join(fluxos, f), 'utf8').matchAll(/uses:\s*([\w.-]+\/[\w.-]+)[^@\s]*@\S+(?:\s*#\s*v?(\S+))?/g)) junta(nome, versao ?? '?')
  }
  return m
}

// ---------- o que já foi visto ----------
const NUMERO = /CVE-\d+-\d+|GHSA(-\w{4}){3}/g
/** «produto número» de cada falha já vista. Um número fora de uma secção «### produto» não cala nada. */
export function lerVistas(texto) {
  const vistas = new Set()
  let produto = null
  for (const linha of texto.split('\n')) {
    if (/^#/.test(linha)) produto = /^###\s+(\S+)/.exec(linha)?.[1].toLowerCase() ?? null
    else if (produto) for (const [n] of linha.matchAll(NUMERO)) vistas.add(`${produto} ${n}`)
  }
  return vistas
}

// ---------- 1. audit ----------
const correr = (cmd, args, cwd) => {
  try { return execFileSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 256e6, stdio: ['ignore', 'pipe', 'pipe'] }) } catch (e) { if (e.stdout) return e.stdout; throw e }
}
/** Junta num só formato o que o npm e o pnpm respondem. */
export function lerAudit(json) {
  if (json.error) throw new Error(json.error.summary || json.error.message || JSON.stringify(json.error))
  if (json.advisories) return Object.values(json.advisories).map((a) => ({ id: a.github_advisory_id || a.url.split('/').at(-1), cves: a.cves ?? [], biblioteca: a.module_name, gravidade: a.severity, afetadas: a.vulnerable_versions, titulo: a.title }))
  return Object.values(json.vulnerabilities ?? {}).flatMap((v) => v.via.filter((x) => typeof x === 'object').map((x) => ({ id: x.url.split('/').at(-1), cves: [], biblioteca: x.name, gravidade: x.severity, afetadas: x.range, titulo: x.title })))
}
/** O nome do repositório, que não muda com a pasta para onde foi copiado. */
function nomeDe(pasta) {
  const git = (...a) => execFileSync('git', ['-C', pasta, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  try {
    const dentro = relative(git('rev-parse', '--show-toplevel'), pasta)
    return [basename(git('remote', 'get-url', 'origin'), '.git'), dentro].filter(Boolean).join('/').toLowerCase()
  } catch { return basename(pasta).toLowerCase() }
}
function audit(pasta) {
  const pnpm = existsSync(join(pasta, 'pnpm-lock.yaml'))
  const pedir = (so) => lerAudit(JSON.parse(pnpm ? correr('pnpm', ['audit', '--json', ...(so ? ['--prod'] : [])], pasta) : correr('npm', ['audit', '--json', '--package-lock-only', ...(so ? ['--omit=dev'] : [])], pasta)))
  const producao = new Set(pedir(true).map((f) => f.id + f.biblioteca))
  return [...new Map(pedir(false).map((f) => [f.id + f.biblioteca, { ...f, producao: producao.has(f.id + f.biblioteca) }])).values()]
}

// ---------- 2. lista oficial ----------
/** Que bibliotecas nossas é que este registo afeta: `certa` quando a versão instalada está mesmo nas afetadas. */
export function cruzar(registo, porNome) {
  const cna = registo.containers?.cna ?? {}
  const saida = []
  for (const a of cna.affected ?? []) {
    if (OUTRO.test(`${a.collectionURL ?? ''} ${a.vendor ?? ''}`)) continue
    const nomes = [a.packageName, a.product, a.vendor && a.product ? `${a.vendor}/${a.product}` : null, ...(/github\.com\/([^/]+\/[^/#?]+)/.exec(a.repo ?? '')?.slice(1) ?? [])]
    for (const nome of new Set(nomes.filter(Boolean).map((n) => n.toLowerCase().replace(/\.git$/, '')))) {
      for (const { produto, nome: nosso, versoes } of porNome.get(nome) ?? []) {
        const estados = [...versoes].map((v) => (v === '?' ? null : afetada(v, a.versions, a.defaultStatus)))
        if (estados.every((e) => e === false)) continue
        // Só o nome igual não chega para afirmar: sem a origem npm no registo, fica «confirmar».
        const npm = /npmjs/i.test(a.collectionURL ?? '') || nome.includes('/')
        saida.push({ produto, biblioteca: nosso, versoes: [...versoes].filter((_, i) => estados[i] !== false), certa: npm && estados.includes(true) })
      }
    }
  }
  return saida
}
const gravidadeDe = (r) => {
  const todas = [r.containers?.cna, ...(r.containers?.adp ?? [])].flatMap((c) => c?.metrics ?? []).flatMap((m) => Object.values(m)).map((m) => m?.baseSeverity).filter(Boolean)
  return (todas[0] ?? '?').toLowerCase()
}
async function obter(url, vezes = 3) {
  for (let i = 1; ; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(60_000) }); if (r.ok) return await r.json(); if (r.status === 404) return null; throw new Error(`${r.status} ${url}`) } catch (e) { if (i >= vezes) throw e; await new Promise((ok) => setTimeout(ok, i * 1000)) }
  }
}
async function listaOficial(horas, porNome) {
  const desde = Date.now() - horas * 36e5
  const ligacoes = new Map()
  for (const e of await obter(CVE)) if (Date.parse(e.fetchTime) > desde) for (const c of [...e.new, ...e.updated]) ligacoes.set(c.cveId, c.githubLink)
  const fila = [...ligacoes.entries()], achados = []
  let falhas = 0
  await Promise.all(Array.from({ length: 40 }, async () => {
    for (let x; (x = fila.pop()); ) {
      const r = await obter(x[1]).catch(() => { falhas++; return null })
      if (!r || r.cveMetadata?.state === 'REJECTED') continue
      for (const c of cruzar(r, porNome)) achados.push({ id: x[0], cves: [x[0]], gravidade: gravidadeDe(r), titulo: r.containers.cna.title ?? r.containers.cna.descriptions?.[0]?.value?.slice(0, 160) ?? '', ghsa: /GHSA(-\w{4}){3}/.exec(JSON.stringify(r.containers.cna.references ?? []))?.[0], ...c })
    }
  }))
  return { achados, vistos: ligacoes.size, falhas }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = process.argv.slice(2)
  const valor = (n) => { const i = arg.indexOf(n); return i < 0 ? null : arg.splice(i, 2)[1] }
  const horas = Number(valor('--horas') ?? 26), conhecidasEm = valor('--conhecidas'), json = valor('--json')
  const vistas = conhecidasEm ? lerVistas(readFileSync(conhecidasEm, 'utf8')) : new Set()
  if (!arg.length) { console.error('Falta indicar as pastas.'); process.exit(2) }

  const avisos = [], tudo = [], porNome = new Map()
  const registar = (produto, nome, versoes) => porNome.set(nome.toLowerCase(), [...(porNome.get(nome.toLowerCase()) ?? []), { produto, nome, versoes }])
  for (const pasta of arg.map((p) => resolve(p))) {
    const produto = nomeDe(pasta)
    const m = instaladas(pasta)
    for (const [nome, versoes] of m) registar(produto, nome, versoes)
    if (!existsSync(join(pasta, 'package-lock.json')) && !existsSync(join(pasta, 'pnpm-lock.yaml'))) { avisos.push(`${produto}: sem ficheiro de bloqueio, não se sabe que versões usa`); continue }
    try { for (const f of audit(pasta)) tudo.push({ produto, versoes: [...(m.get(f.biblioteca) ?? [])].filter((v) => String(f.afetadas).split('||').some((r) => r.trim().split(/\s+(?=[<>=])/).every((x) => cumpre(v, x)))), certa: true, ...f }) } catch (e) { avisos.push(`${produto}: o audit não respondeu (${String(e.message).split('\n')[0].slice(0, 120)})`) }
  }
  for (const n of FORA) registar('(todos)', n, new Set(['?']))

  let vistos = 0
  try {
    const l = await listaOficial(horas, porNome)
    vistos = l.vistos
    if (!vistos) avisos.push('lista de CVE: vazia nestas horas, o que não é normal')
    if (l.falhas) avisos.push(`lista de CVE: ${l.falhas} registos não abriram`)
    // O que o audit já disse não se repete: fica só com o número da CVE.
    for (const a of l.achados) { const j = tudo.find((t) => t.produto === a.produto && t.biblioteca === a.biblioteca && (t.id === a.ghsa || t.cves.includes(a.id))); if (j) j.cves = [...new Set([...j.cves, a.id])]; else tudo.push(a) }
  } catch (e) { avisos.push(`lista de CVE não respondeu (${e.message})`) }
  try { const k = new Set((await obter(CISA)).vulnerabilities.map((v) => v.cveID)); for (const t of tudo) t.explorada = t.cves.some((c) => k.has(c)) } catch (e) { avisos.push(`lista da CISA não respondeu (${e.message})`) }

  const novas = tudo.filter((t) => ![t.id, ...t.cves].some((i) => vistas.has(`${t.produto} ${i}`)))
    .sort((a, b) => Number(b.explorada ?? 0) - Number(a.explorada ?? 0) || Number(b.certa) - Number(a.certa) || Number(b.producao ?? 0) - Number(a.producao ?? 0) || ORDEM.indexOf(a.gravidade) - ORDEM.indexOf(b.gravidade))
  console.log(`${porNome.size} bibliotecas e ferramentas, ${vistos} CVE novas ou mudadas em ${horas} h, ${novas.length} por tratar, ${tudo.length - novas.length} já conhecidas`)
  for (const a of avisos) console.log(`AVISO  ${a}`)
  for (const t of novas) console.log([t.explorada ? 'EXPLORADA' : t.certa ? 'afeta' : 'confirmar', t.gravidade, t.producao === undefined ? '' : t.producao ? 'no ar' : 'só ferramentas', t.produto, `${t.biblioteca} ${t.versoes.join(' e ')}`, [t.id, ...t.cves.filter((c) => c !== t.id)].join(' '), t.afetadas ?? '', t.titulo.replace(/\s+/g, ' ').slice(0, 110)].filter(Boolean).join(' | '))
  if (json) writeFileSync(json, JSON.stringify({ avisos, novas }, null, 1))
  process.exit(novas.length || avisos.length ? 1 : 0)
}
