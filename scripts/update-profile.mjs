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

const muted = '#a2b4ca'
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

function label(x, y, text, size = 18, color = '#edf5ff', weight = 400, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-weight="${weight}" text-anchor="${anchor}" font-size="${size}" fill="${color}">${escapeXml(text)}</text>`
}

function panel(width, height, title, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="Arial,Helvetica,sans-serif">
<title>${escapeXml(title)}</title>
<rect x="1" y="1" width="${width-2}" height="${height-2}" rx="13" fill="#0d1522" stroke="#28374b" stroke-width="1.5"/>
${content.join('\n')}
</svg>\n`
}

function languages(repos) {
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

  const colors = ['#53a6ff', '#f9d965', '#a4a4ff', '#fa8468', '#5fcac0', '#7589a8']
  const subtitle = `Ukuran kode di ${repos.length} repo publik`
  const content = [label(26, 42, 'Bahasa pemrograman', 24, undefined, 700), label(26, 72, subtitle, 17, muted)]
  const legend = []
  let offset = 26
  if (!total) content.push(label(26, 150, 'Belum ada bahasa yang terdeteksi.', 18, muted))
  top.forEach(([name, size], i) => {
    const width = 440 * size / total
    const x = i % 2 ? 266 : 27
    const y = 153 + Math.floor(i / 2) * 39
    const percent = (100 * size / total).toFixed(1).replace('.', ',') + '%'
    legend.push(name + ' ' + percent)
    const displayName = name.length > 13 ? name.slice(0, 12) + '…' : name
    content.push(
      `<rect x="${offset.toFixed(2)}" y="96" width="${width.toFixed(2)}" height="13" fill="${colors[i]}"/>`,
      `<circle cx="${x + 5}" cy="${y - 6}" r="6" fill="${colors[i]}"/>`,
      label(x + 23, y, displayName, displayName.length > 10 ? 15 : 18),
      label(x + 198, y, percent, 18, muted, 400, 'end')
    )
    offset += width
  })
  const alt = subtitle + '. ' + (legend.join(', ') || 'Belum ada bahasa yang terdeteksi.')
  return { alt, svg: panel(492, 265, alt, content) }
}

function activity(collection) {
  const { contributionCalendar, totalCommitContributions: commits } = collection
  const { totalContributions: total, weeks } = contributionCalendar
  const days = weeks.flatMap(week => week.contributionDays)
  if (days.length < 60 || !Number.isSafeInteger(commits)) throw new Error('Incomplete calendar.')
  let active = 0, streak = 0, longest = 0, sum = 0
  for (const [index, day] of days.entries()) {
    const count = day.contributionCount
    const gap = index && Date.parse(day.date) - Date.parse(days[index - 1].date)
    if (!Number.isSafeInteger(count) || count < 0 || (index && gap !== 86400000)) {
      throw new Error('Invalid daily contribution data.')
    }
    sum += count
    if (count > 0) active++
    streak = count ? streak + 1 : 0
    longest = Math.max(longest, streak)
  }
  if (sum !== total) throw new Error('Contribution totals do not match.')
  // Use the dates in GitHub's calendar, independent of the runner's local timezone.
  const end = dateFormat.format(new Date(days.at(-1).date))
  const content = [label(26, 42, 'Setahun terakhir', 24, undefined, 700), label(26, 72, 'Hingga ' + end, 17, muted)]
  const rows = [
    ['Kontribusi', total], ['Commit', commits], ['Hari aktif', active], ['Rentetan terpanjang', longest + ' hari']
  ]
  rows.forEach(([name, value], i) => {
    content.push(label(26, 117 + i * 38, name, 19, '#c5d2e5'),
      label(464, 117 + i * 38, value, 21, i === 0 ? '#79baff' : '#edf5ff', 700, 'end'))
  })
  const alt = `Setahun hingga ${end}. ${total} kontribusi, ${commits} commit, ${active} hari aktif, maksimal ${longest} hari berturut-turut.`
  return { end, alt, svg: panel(492, 265, alt, content), recent: days.slice(-60) }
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
    mobile ? label(22, 68, caption, 18, muted) : label(969, 43, caption, 18, muted, 400, 'end')
  ]
  for (let i = 0; i <= 3; i++) {
    const n = i * step
    content.push(`<path d="M${left} ${y(n)}H${right}" stroke="#304158" stroke-dasharray="3 5"/>`,
      label(left - 9, y(n) + 6, n, n >= 1000 ? 12 : 16, muted, 400, 'end'))
  }
  const intervals = mobile ? 3 : 5
  for (let i = 0; i <= intervals; i++) {
    const index = Math.round((days.length - 1) * i / intervals)
    const anchor = i === 0 ? 'start' : i === intervals ? 'end' : 'middle'
    const day = shortFormat.format(new Date(days[index].date))
    content.push(label(x(index), bottom + 32, day, 16, muted, 400, anchor))
  }
  const points = counts.map((n, i) => x(i) + ',' + y(n)).join(' ')
  content.push(
    `<polygon points="${points} ${right},${bottom} ${left},${bottom}" fill="#235ba1" opacity=".62"/>`,
    `<polyline points="${points}" stroke="#6eb6ff" stroke-width="3" stroke-linejoin="round" fill="none"/>`
  )
  if (!mobile) counts.forEach((n, i) => {
    if (n) content.push(`<circle cx="${x(i)}" cy="${y(n)}" r="4.5" fill="#a1d4ff"/>`)
  })
  return panel(mobile ? 492 : 1000, mobile ? 252 : 245, title, content)
}

export function render({ contributionsCollection, repos }, readme) {
  const stats = activity(contributionsCollection)
  const code = languages(repos)
  const start = dateFormat.format(new Date(stats.recent[0].date))
  const count = stats.recent.reduce((sum, day) => sum + day.contributionCount, 0)
  const title = `${count} kontribusi dari ${start} sampai ${stats.end}`
  const marker = /<!-- profile-stats:start -->[\s\S]*?<!-- profile-stats:end -->/g
  const blocks = readme.match(marker)
  if (blocks?.length !== 1) throw new Error('Expected one profile-stats block in README.md.')
  let block = blocks[0]
  for (const [file, alt] of [['github', stats.alt], ['bahasa', code.alt], ['kontribusi', title]]) {
    const image = new RegExp('(<img src="assets/' + file + '[.]svg"[^>]* alt=")[^"]*"')
    if (!image.test(block)) throw new Error('Missing alt text for ' + file)
    block = block.replace(image, (_, prefix) => prefix + escapeXml(alt) + '"')
  }
  const stamp = /Data GitHub per [^&\n]+ &nbsp;/
  if (!stamp.test(block)) throw new Error('Missing update date in README.md.')
  block = block.replace(stamp, 'Data GitHub per ' + stats.end + ' &nbsp;')
  return {
    'assets/github.svg': stats.svg,
    'assets/bahasa.svg': code.svg,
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
