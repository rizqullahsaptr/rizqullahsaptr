import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = new URL('../', import.meta.url)
const query = `query($endCursor: String) {
  user(login: "rizqullahsaptr") {
    contributionsCollection {
      totalCommitContributions
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    repositories(first: 50, after: $endCursor, privacy: PUBLIC, ownerAffiliations: [OWNER]) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes {
        languages(first: 100, orderBy: {field: SIZE, direction: DESC}) {
          totalSize
          edges { size node { name } }
        }
      }
    }
  }
}`

function getProfile() {
  const pages = JSON.parse(execFileSync('gh', [
    'api', 'graphql', '--paginate', '--slurp', '-f', 'query=' + query
  ], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, timeout: 120000 }))
  if (!pages.length || pages.some(page => page.errors?.length || !page.data?.user)) {
    throw new Error('GitHub returned an incomplete profile.')
  }

  const { contributionsCollection, repositories } = pages[0].data.user
  const repos = pages.flatMap(page => page.data.user.repositories.nodes)
  if (repos.length !== repositories.totalCount) throw new Error('Incomplete repository list.')
  return { contributionsCollection, repos }
}

const muted = 'muted'
const dateFormat = new Intl.DateTimeFormat('id-ID', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
})
const shortFormat = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric', month: 'short', timeZone: 'UTC'
})

function escapeXml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function label(x, y, text, size = 18, tone = 'ink', weight = 400, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-weight="${weight}" text-anchor="${anchor}" font-size="${size}" class="${tone}">${escapeXml(text)}</text>`
}

function panel(width, height, title, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Arial,Helvetica,sans-serif">
<title>${escapeXml(title)}</title>
<style>
  .panel { fill:#0d1117; stroke:#30363d }
  .ink { fill:#eef4fc }
  .muted { fill:#aebdd1 }
  .accent, .point { fill:#46ded5 }
  .grid { stroke:#354054 }
  .trace { stroke:#46ded5 }
  .area { fill:#133e40 }
  @media (prefers-color-scheme: light) {
    .panel { fill:#f6f8fb; stroke:#d1d9e4 }
    .ink { fill:#182437 }
    .muted { fill:#43546c }
    .accent, .point { fill:#006c68 }
    .grid { stroke:#cbd6e3 }
    .trace { stroke:#006c68 }
    .area { fill:#c2eae5 }
  }
</style>
<rect class="panel" x="1" y="1" width="${width-2}" height="${height-2}" rx="9"/>
${content.join('\n')}
</svg>\n`
}

function languages(repos, mobile) {
  const sizes = new Map()
  let total = 0
  for (const repo of repos) {
    const { edges, totalSize } = repo.languages
    if (!Number.isSafeInteger(totalSize) || totalSize < 0) throw new Error('Missing language data.')
    total += totalSize
    for (const { node, size } of edges) {
      sizes.set(node.name, (sizes.get(node.name) || 0) + size)
    }
  }
  const top = [...sizes].sort(([a, x], [b, y]) => y - x || a.localeCompare(b)).slice(0, 5)
  const remaining = total - top.reduce((sum, [, bytes]) => sum + bytes, 0)
  if (remaining < 0) throw new Error('Inconsistent language data.')
  if (remaining) top.push(['Lainnya', remaining])

  const colors = ['#00b4ab', '#f1e05a', '#8585bc', '#e34c26', '#4388bc', '#86919f']
  const subtitle = `Ukuran kode di ${repos.length} repositori publik`
  const content = [
    `<style>@media(prefers-reduced-motion:no-preference){
.segment{transform-box:fill-box;transform-origin:center;animation:accent 12s ease-in-out infinite}
@keyframes accent{0%,10%,100%{transform:scaleY(1)}5%{transform:scaleY(1.55)}}}</style>`,
    label(mobile ? 26 : 22, mobile ? 42 : 33, 'Bahasa pemrograman', mobile ? 24 : 18, 'ink', 700),
    label(mobile ? 26 : 810, mobile ? 72 : 33, subtitle, mobile ? 17 : 14, muted, 400, mobile ? 'start' : 'end')
  ]
  const legend = []
  let offset = mobile ? 26 : 22
  if (!total) content.push(label(26, 104, 'Belum ada bahasa yang terdeteksi.', 18, muted))
  top.forEach(([name, size], i) => {
    const width = (mobile ? 440 : 788) * size / total
    const x = mobile ? 32 + i % 2 * 239 : 28 + i % 3 * 276
    const y = mobile ? 147 + Math.floor(i / 2) * 39 : 88 + Math.floor(i / 3) * 31
    const percent = (100 * size / total).toFixed(1).replace('.', ',') + '%'
    legend.push(name + ' ' + percent)
    const display = name.length > 13 ? name.slice(0, 12) + '…' : name
    content.push(
      `<rect class="segment" style="animation-delay:${i * 0.48}s" x="${offset.toFixed(2)}" y="${mobile ? 96 : 51}" width="${width.toFixed(2)}" height="${mobile ? 13 : 10}" fill="${colors[i]}"/>`,
      `<circle cx="${x}" cy="${y}" r="${mobile ? 6 : 5}" fill="${colors[i]}"/>`,
      label(x + (mobile ? 18 : 14), y + 5, display, mobile ? (display.length > 10 ? 16 : 20) : 15),
      label(x + (mobile ? 193 : 228), y + 5, percent, mobile ? 20 : 15, mobile ? 'ink' : muted, 500, 'end')
    )
    offset += width
  })
  const alt = subtitle + '. ' + (legend.join(', ') || 'Belum ada bahasa yang terdeteksi.')
  return { alt, svg: panel(mobile ? 492 : 832, mobile ? 265 : 150, alt, content) }
}

function activity(collection) {
  const { contributionCalendar, totalCommitContributions: commits } = collection
  const { totalContributions: total, weeks } = contributionCalendar
  const days = weeks.flatMap(week => week.contributionDays)
  if (days.length < 60 || !Number.isSafeInteger(commits)) throw new Error('Incomplete calendar.')
  let sum = 0
  for (const [index, day] of days.entries()) {
    const count = day.contributionCount
    const gap = index && Date.parse(day.date) - Date.parse(days[index - 1].date)
    if (!Number.isSafeInteger(count) || count < 0 || (index && gap !== 86400000)) {
      throw new Error('Invalid daily contribution data.')
    }
    sum += count
  }
  if (sum !== total) throw new Error('Contribution totals do not match.')
  // Use the dates in GitHub's calendar, independent of the runner's local timezone.
  const end = dateFormat.format(new Date(days.at(-1).date))
  return { end, recent: days.slice(-60) }
}

function chart(days, title, mobile) {
  const left = mobile ? 45 : 58
  const right = mobile ? 468 : 966
  const bottom = mobile ? 197 : 187
  const height = mobile ? 108 : 120
  const counts = days.map(day => day.contributionCount)
  const step = Math.max(1, Math.ceil(Math.max(...counts) / 3))
  const x = i => Math.round(left + (right - left) * i / (days.length - 1))
  const y = count => Math.round(bottom - count * height / (3 * step))
  const total = counts.reduce((sum, n) => sum + n, 0)
  const caption = total + ' kontribusi dalam 60 hari'
  const content = [
    label(mobile ? 22 : 30, mobile ? 38 : 43, 'Kontribusi harian', 24, undefined, 700),
    mobile ? label(22, 68, caption, 20, muted) : label(969, 43, caption, 18, muted, 400, 'end')
  ]
  for (let i = 0; i <= 3; i++) {
    const n = i * step
    content.push(`<path class="grid" d="M${left} ${y(n)}H${right}" stroke-dasharray="3 5"/>`,
      label(left - 9, y(n) + 6, n, n >= 1000 ? 12 : mobile ? 19 : 16, muted, 400, 'end'))
  }
  const intervals = mobile ? 3 : 5
  for (let i = 0; i <= intervals; i++) {
    const index = Math.round((days.length - 1) * i / intervals)
    const anchor = i === 0 ? 'start' : i === intervals ? 'end' : 'middle'
    const day = shortFormat.format(new Date(days[index].date))
    content.push(label(x(index), bottom + 32, day, mobile ? 20 : 16, muted, 400, anchor))
  }
  const points = counts.map((n, i) => x(i) + ',' + y(n)).join(' ')
  content.push(
    `<polygon class="area" points="${points} ${right},${bottom} ${left},${bottom}" opacity=".65"/>`,
    `<polyline class="trace" points="${points}" stroke-width="3" stroke-linejoin="round" fill="none"/>`
  )
  if (!mobile) counts.forEach((n, i) => {
    if (n) content.push(`<circle class="point" cx="${x(i)}" cy="${y(n)}" r="4"/>`)
  })
  content.push(`<style>
@media(prefers-reduced-motion:no-preference){
.sweep{animation:scan 12s linear infinite;stroke:#adfff5;stroke-width:4;stroke-dasharray:5 110}
@media(prefers-color-scheme:light){.sweep{stroke:#00aaa1}}
@keyframes scan{0%,39%{stroke-dashoffset:6}91%,100%{stroke-dashoffset:-101}}
}</style><polyline class="sweep" pathLength="100" fill="none" stroke-linejoin="round" points="${points}"/>`)
  return panel(mobile ? 492 : 1000, mobile ? 252 : 245, title, content)
}

export function render({ contributionsCollection, repos }, readme) {
  const stats = activity(contributionsCollection)
  const code = languages(repos, false)
  const start = dateFormat.format(new Date(stats.recent[0].date))
  const count = stats.recent.reduce((sum, day) => sum + day.contributionCount, 0)
  const title = `${count} kontribusi dari ${start} sampai ${stats.end}`
  const marker = /<!-- profile-stats:start -->[\s\S]*?<!-- profile-stats:end -->/g
  const blocks = readme.match(marker)
  if (blocks?.length !== 1) throw new Error('Expected one profile-stats block in README.md.')
  let block = blocks[0]
  for (const [file, alt] of [['languages', code.alt], ['kontribusi', title]]) {
    const image = new RegExp('(<img [^>]*src="assets/' + file + '[.]svg"[^>]* alt=")[^"]*"')
    if (!image.test(block)) throw new Error('Missing alt text for ' + file)
    block = block.replace(image, (_, prefix) => prefix + escapeXml(alt) + '"')
  }
  const stamp = /Data GitHub per [^&\n]+ &nbsp;/
  if (!stamp.test(block)) throw new Error('Missing update date in README.md.')
  block = block.replace(stamp, 'Data GitHub per ' + stats.end + ' &nbsp;')
  return {
    'assets/languages.svg': code.svg,
    'assets/bahasa.svg': languages(repos, true).svg,
    'assets/kontribusi.svg': chart(stats.recent, title, false),
    'assets/kontribusi-mobile.svg': chart(stats.recent, title, true),
    'README.md': readme.replace(marker, () => block)
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = render(getProfile(), readFileSync(new URL('README.md', root), 'utf8'))
  for (const [path, text] of Object.entries(files)) writeFileSync(new URL(path, root), text)
  console.log('Updated GitHub statistics, language totals and 60-day charts.')
}
