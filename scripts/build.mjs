// Draws every image on the profile. Run: npm install && npm run build
// Text is converted to outlines, because GitHub does not load web fonts inside images.
import fs from 'node:fs'
import opentype from 'opentype.js'

const font = p => { const b = fs.readFileSync(`node_modules/@fontsource/${p}.woff`); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)) }
const serif = font('eb-garamond/files/eb-garamond-latin-500-italic')
const roman = font('eb-garamond/files/eb-garamond-latin-500-normal')
const mono = font('jetbrains-mono/files/jetbrains-mono-latin-500-normal')

// Neon Archive palette
const C = { ink: '#0E0B10', leather: '#1C1518', spine: '#2A2024', oxblood: '#6E1F2B', vellum: '#E8DCC4', parchment: '#B8AC96', brass: '#C9A227', cyan: '#2DE2E6', magenta: '#FF2E88', signal: '#FF4655' }

const r = n => Math.round(n * 10) / 10
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647
const range = n => [...Array(n).keys()]
const text = (f, str, size, x, y, fill, extra = '') => `<path fill="${fill}" ${extra} d="${f.getPath(str, x, y, size).toPathData(1)}"/>`
const line = (x1, y1, x2, y2) => `M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}`
const svg = (w, h, title, css, body) => { title = title.replace(/&/g, 'and'); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title><style>${css}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>${body}</svg>` }
const save = (name, s) => { fs.writeFileSync(`assets/${name}.svg`, s); console.log(name, (s.length / 1024).toFixed(0) + ' KB') }

/* ---------- Banner: the Clyde at night, seen from the south bank ---------- */
function banner() {
  const W = 1680, H = 760, Q = 560 // Q is the quayside
  const rnd = seeded(42)

  const windows = (x, y, cols, rows, dx, dy, w, h, colour, chance = .5) => range(cols * rows).map(i => rnd() < chance
    ? `<rect x="${r(x + (i % cols) * dx)}" y="${r(y + Math.floor(i / cols) * dy)}" width="${w}" height="${h}" fill="${colour}" opacity="${r(.35 + rnd() * .6)}"${rnd() < .12 ? ` class="f" style="animation-delay:-${r(rnd() * 9)}s"` : ''}/>` : '').join('')

  // far hillside of tenements
  let far = `M0 ${Q}`, x = 0
  while (x < W) { const w = 46 + rnd() * 60, t = 462 - 34 * Math.sin(x / W * Math.PI) - rnd() * 26; far += `V${r(t)}h${r(w * .2)}v-12h9v12H${r(x + w)}`; x += w }
  far += `V${Q}Z`

  // sandstone tenements along the quay
  const tenement = (x, w, h, lit) => { const t = Q - h, cols = Math.floor((w - 20) / 24)
    return `<path fill="#1a121c" d="M${x} ${Q}V${t}h${w * .15}v-20h22v20h${w * .5}v-20h22v20H${x + w}V${Q}Z"/><path stroke="${lit}" stroke-opacity=".5" stroke-width="2" fill="none" d="M${x} ${t}H${x + w}"/>` + windows(x + 14, t + 18, cols, Math.floor((h - 30) / 34), 24, 34, 11, 19, '#ffcf87', .48) }

  // University of Glasgow tower on Gilmorehill
  const tower = `<g transform="translate(545 ${Q * .2}) scale(.8)"><path fill="#21162a" d="M-120 ${Q}V452h26v-24l10-20 10 20v24h34V${Q}ZM40 ${Q}V452h34v-24l10-20 10 20v24h26V${Q}Z"/>
<path fill="#2a1c33" d="M-34 ${Q}V372h-5v-40l6-18 6 18v16h7L0 262 20 348h7v-16l6-18 6 18v40h-5V${Q}Z"/>
<path fill="none" stroke="${C.cyan}" stroke-width="2.5" stroke-opacity=".75" d="M-34 ${Q}V372h-5v-40l6-18 6 18v16h7L0 262"/>
<path stroke="${C.cyan}" stroke-width="2" d="M0 262v-20"/><path fill="#0e0b10" d="M-9 340l9-44 9 44z" opacity=".7"/>
<circle cy="398" r="13" fill="#ffdf9e"/><path stroke="#3a2415" stroke-width="2.5" fill="none" d="M0 398v-9M0 398l6 4"/>
<path fill="#ffcf87" opacity=".85" d="M-15 470v-34q7-14 11 0v34zM4 470v-34q7-14 11 0v34zM-15 522v-30h11v30zM4 522v-30h11v30z"/></g>`

  // SEC Armadillo
  const shells = [[0, 118], [58, 132], [122, 122], [184, 98], [240, 68]]
  const armadillo = `<g transform="translate(150 0)">` + shells.map(([sx, h], i) => {
    const d = `M${sx} ${Q}C${sx + 4} ${Q - h * .72} ${sx + 46} ${Q - h} ${sx + 96} ${Q - h}C${sx + 118} ${Q - h * .7} ${sx + 124} ${Q - h * .3} ${sx + 122} ${Q}Z`
    return `<path fill="url(#shell)" d="${d}"/><path fill="none" stroke="${C.cyan}" stroke-width="3" stroke-opacity="${.95 - i * .1}" d="M${sx} ${Q}C${sx + 4} ${Q - h * .72} ${sx + 46} ${Q - h} ${sx + 96} ${Q - h}"/><path fill="none" stroke="#8feef0" stroke-opacity=".22" stroke-width="1.5" d="M${sx + 28} ${Q}C${sx + 30} ${Q - h * .6} ${sx + 62} ${Q - h * .86} ${sx + 101} ${Q - h * .9}M${sx + 62} ${Q}C${sx + 62} ${Q - h * .5} ${sx + 84} ${Q - h * .7} ${sx + 110} ${Q - h * .72}"/>` }).join('') + `</g>`

  // OVO Hydro
  const hydro = `<g transform="translate(870 0)"><path fill="url(#hydro)" d="M-136 ${Q}V486Q-136 474-122 470L-70 442Q0 420 70 442L122 470Q136 474 136 486V${Q}Z"/>
<path fill="none" stroke="#ff9cc6" stroke-opacity=".55" stroke-width="2" d="M-136 486Q0 462 136 486M-136 522Q0 502 136 522${range(9).map(i => { const a = -108 + i * 27; return `M${a} ${Q}V${r(478 + Math.abs(a) * .06)}L${r(a * .6)} ${r(434 + Math.abs(a) * .1)}` }).join('')}"/>
<path fill="none" stroke="#ffd0e4" stroke-width="3" d="M-122 470L-70 442Q0 420 70 442L122 470"/></g>`

  // Finnieston Crane
  const legs = range(6).map(i => { const a = 252 + i * 51, b = a + 51, s = v => 27 + (v - 252) * .055; return line(-s(a), a, s(b), b) + line(s(a), a, -s(b), b) + line(-s(b), b, s(b), b) }).join('')
  const jib = range(16).map(i => { const a = -250 + i * 26; return `M${a} 236L${a + 13} ${i < 5 ? 218 - i * 3 : 202}L${a + 26} 236` }).join('')
  const crane = `<g transform="translate(1205 ${Q * .2}) scale(.8)"><path fill="#170f1a" d="M-28 252L-45 ${Q}H45L28 252Z"/><g fill="none" stroke="#d9a3b8" stroke-width="3">
<path stroke-width="5" d="M-27 250L-44 ${Q}M27 250L44 ${Q}"/><path stroke-opacity=".6" stroke-width="2.5" d="${legs}"/>
<path stroke-width="5" d="M-250 236H166M-237 218L-120 202H166V236"/><path stroke-opacity=".7" stroke-width="2" d="${jib}"/><path stroke-width="4" d="M-60 202L0 160 90 202M0 160V236"/></g>
<rect x="96" y="238" width="66" height="32" fill="#2b1826" stroke="#d9a3b8" stroke-width="3"/><rect x="-24" y="238" width="48" height="24" fill="#ffcf87"/>
<path stroke="#d9a3b8" stroke-width="2" d="M-196 236V330"/><path fill="#d9a3b8" d="M-204 330h16v12h-16z"/>
<g fill="${C.signal}"><circle cy="154" r="6" class="b"/><circle cx="-250" cy="230" r="5" class="b"/></g></g>`

  // Clyde Arc
  const arc = t => { const p = [[1330, Q - 14], [1390, 330], [1600, 330], [1720, Q - 14]], u = 1 - t; return [0, 1].map(k => u ** 3 * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t ** 3 * p[3][k]) }
  const bridge = `<path fill="none" stroke="${C.magenta}" stroke-opacity=".25" stroke-width="22" d="M1330 ${Q - 14}C1390 330 1600 330 1720 ${Q - 14}"/><path fill="none" stroke="#ff8dbb" stroke-width="7" d="M1330 ${Q - 14}C1390 330 1600 330 1720 ${Q - 14}"/>
<path stroke="#ff8dbb" stroke-opacity=".6" stroke-width="2" d="${range(13).map(i => { const [a, b] = arc(.08 + i * .068); return line(a, b, a + 7, Q - 14) }).join('')}"/><path fill="#2a1626" d="M1290 ${Q - 18}H1680V${Q - 4}H1290Z"/><path stroke="#ffcf87" stroke-width="3" stroke-dasharray="3 21" d="M1296 ${Q - 20}H1680"/>`

  const city = `<path fill="#1d1430" d="${far}"/>` + windows(10, 482, 92, 2, 18, 26, 5, 8, '#e7a867', .22) + tower + tenement(-10, 150, 118, C.cyan) + tenement(425, 78, 92, C.cyan) + tenement(610, 118, 104, C.magenta) + tenement(1024, 118, 110, C.magenta) + tenement(1250, 64, 86, C.magenta) + armadillo + hydro + bridge + crane

  // the river as an order book: cyan bids on the left, magenta asks on the right
  const book = range(9).map(i => { const y = Q + 26 + i * 19, mid = 800 + Math.sin(i * 1.3) * 22, a = 90 + rnd() * 130 + i * 44, b = 90 + rnd() * 130 + i * 44, h = 3 + i * .45, o = r(.75 - i * .045)
    return `<g opacity="${o}"><rect class="q" style="transform-origin:${r(mid - 16)}px 0;animation-delay:-${r(rnd() * 7)}s" x="${r(mid - 16 - a)}" y="${y}" width="${r(a)}" height="${r(h)}" rx="${r(h / 2)}" fill="${C.cyan}"/><rect class="q" style="transform-origin:${r(mid + 16)}px 0;animation-delay:-${r(rnd() * 7)}s" x="${r(mid + 16)}" y="${y}" width="${r(b)}" height="${r(h)}" rx="${r(h / 2)}" fill="${C.magenta}"/></g>` }).join('')
  const ripples = range(70).map(() => { const y = Q + 12 + rnd() ** 1.3 * 185; return line(rnd() * W, y, 0, y).replace(/L.*/, `h${r(20 + rnd() * 90)}`) }).join('')
  const rain = range(80).map(() => `M${r(rnd() * (W + 100))} ${r(rnd() * H)}l-7 30`).join('')

  const css = `.f{animation:f 9s steps(1) infinite}@keyframes f{0%,82%{opacity:.85}83%,95%{opacity:.08}}.b{animation:b 2.4s ease-in-out infinite}@keyframes b{50%{opacity:.15}}.q{animation:q 7s ease-in-out infinite}@keyframes q{0%,100%{transform:scaleX(1)}30%{transform:scaleX(.72)}65%{transform:scaleX(1.18)}}.rain{animation:rain 1.5s linear infinite}@keyframes rain{to{transform:translate(-177px,${H}px)}}`
  save('clyde-at-night', svg(W, H, 'The details are the fun part. Mannan Handa, Computing Science, University of Glasgow.', css, `<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0E0B10"/><stop offset=".55" stop-color="#23123a"/><stop offset="1" stop-color="#7a2458"/></linearGradient>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#2b1436"/><stop offset="1" stop-color="#0E0B10"/></linearGradient>
<linearGradient id="shell" x2="1"><stop stop-color="#2f6f86"/><stop offset="1" stop-color="#151326"/></linearGradient>
<linearGradient id="hydro" x2="0" y2="1"><stop stop-color="#ff5c9f"/><stop offset="1" stop-color="#8a1f5a"/></linearGradient>
<clipPath id="c"><rect width="${W}" height="${H}" rx="28"/></clipPath><clipPath id="w"><rect y="${Q}" width="${W}" height="${H - Q}"/></clipPath></defs>
<g clip-path="url(#c)"><rect width="${W}" height="${Q}" fill="url(#sky)"/><g id="city">${city}</g>
<rect y="${Q}" width="${W}" height="${H - Q}" fill="url(#water)"/><g clip-path="url(#w)"><use href="#city" transform="translate(0 ${Q * 1.62}) scale(1 -.62)" opacity=".26"/></g>
<path stroke="#0E0B10" stroke-opacity=".55" stroke-width="4" d="${ripples}"/>${book}<path fill="#0E0B10" d="M0 ${Q - 4}h${W}v8H0z"/>
<g class="rain"><path stroke="#cfe9ff" stroke-opacity=".2" stroke-width="2" d="${rain}"/><path transform="translate(177 ${-H})" stroke="#cfe9ff" stroke-opacity=".2" stroke-width="2" d="${rain}"/></g>
${text(serif, 'The details are the fun part.', 138, 80, 166, C.vellum)}${text(roman, 'Mannan Handa, University of Glasgow', 50, 88, 256, C.vellum, 'opacity=".9"')}</g>`))
}

/* ---------- Project cards ---------- */
const pips = {
  spade: 'M0-17C7-7 17-2 17 7A8 8 0 0 1 3 11Q4 17 8 19H-8Q-4 17-3 11A8 8 0 0 1-17 7C-17-2-7-7 0-17Z',
  heart: 'M0 18C-7 8-18 2-18-7A9 9 0 0 1 0-10 9 9 0 0 1 18-7C18 2 7 8 0 18Z',
  diamond: 'M0-20L14 0 0 20-14 0Z',
  club: 'M-8 19Q-4 17-3 9A8.5 8.5 0 1 1-8-4 8.5 8.5 0 1 1 8-4 8.5 8.5 0 1 1 3 9Q4 17 8 19Z',
}
const piece = {
  k: 'M37 8h6v7h7v6h-7v8q17-10 25 3 5 13-11 27H23Q7 45 12 32q8-13 25-3v-8h-7v-6h7zM22 63h36v8H22z',
  r: 'M18 12h11v8h6v-8h10v8h6v-8h11v18l-8 6v18l7 8H19l7-8V36l-8-6zM15 64h50v8H15z',
  b: 'M40 8a5 5 0 0 1 4 8q16 13 12 27-3 8-9 11l3 8H30l3-8q-6-3-9-11-4-14 12-27a5 5 0 0 1 4-8zM18 64h44v8H18z',
  p: 'M40 16a12 12 0 0 1 8 21q9 7 10 24H22q1-17 10-24a12 12 0 0 1 8-21zM18 63h44v8H18z',
}
function card(name, { rank, suit, colour, title, lines, stack, css = '', art, closed }) {
  const W = 840, H = 620
  save(name, svg(W, H, `${title}. ${lines.join(' ')} ${stack}.`, css, `<defs><clipPath id="c"><rect width="${W}" height="${H}" rx="30"/></clipPath></defs><g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="${C.ink}"/>${art(colour)}${closed ? `<rect x="668" y="26" width="146" height="48" rx="24" fill="${C.ink}" fill-opacity=".85"/>${text(roman, 'Private', 32, 696, 60, C.vellum)}` : ''}
<rect y="360" width="${W}" height="260" fill="${C.leather}"/>${text(roman, rank, 62, 34, 70, C.vellum)}<path fill="${colour}" transform="translate(51 104) scale(1.15)" d="${pips[suit]}"/>
${text(serif, title, 66, 40, 436, C.vellum)}${lines.map((l, i) => text(roman, l, 34, 42, 490 + i * 40, C.vellum, 'opacity=".88"')).join('')}${text(mono, stack, 25, 42, 586, colour)}</g><rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="29" fill="none" stroke="${colour}" stroke-opacity=".55" stroke-width="3"/>`))
}

const depth = () => { // cumulative order book, bids and asks
  const rnd = seeded(7), side = dir => { let y = 344, x = 440 + dir * 14, d = `M${x} 360V${y}`; while (dir < 0 ? x > 0 : x < 840) { x += dir * (16 + rnd() * 26); y -= 5 + rnd() * 21; d += `H${r(x)}V${r(Math.max(y, 78))}` } return [d, x] }
  return [-1, 1].map(side)
}

card('clyde-exchange', { rank: 'A', suit: 'spade', colour: C.cyan, title: 'Clyde Exchange', lines: ['A stock exchange simulator, where bots', 'trade against each other all day.'], stack: 'Java 21, Spring Boot, React',
  css: '.l{animation:l 5s ease-in-out infinite}.r{animation:l 5s ease-in-out -2.2s infinite}@keyframes l{50%{transform:scaleY(.88)}}.p{animation:p 5s ease-in-out infinite}@keyframes p{25%{transform:translateX(-7px)}70%{transform:translateX(8px)}}',
  art: () => { const [[a, ax], [b, bx]] = depth(); return `<rect width="840" height="360" fill="#0c1a22"/><path stroke="#fff" stroke-opacity=".07" stroke-width="2" d="${range(5).map(i => `M0 ${60 + i * 66}H840`).join('')}"/>
<g class="l" style="transform-origin:0 360px"><path fill="${C.cyan}" fill-opacity=".28" d="${a}V360Z"/><path fill="none" stroke="${C.cyan}" stroke-width="5" stroke-linejoin="round" d="${a}"/></g><g class="r" style="transform-origin:0 360px"><path fill="${C.magenta}" fill-opacity=".28" d="${b}V360Z"/><path fill="none" stroke="${C.magenta}" stroke-width="5" stroke-linejoin="round" d="${b}"/></g><path class="p" stroke="${C.vellum}" stroke-width="3" stroke-dasharray="4 9" d="M440 40V360"/>` } })

card('dsa-command-center', { rank: '10', suit: 'club', colour: '#E3BC3F', title: 'DSA Command Center', lines: ['Tests whether you can solve problems', 'you haven’t seen, without help.'], stack: 'TypeScript, React, Postgres',
  css: '.n{animation:n 7s ease-in-out infinite}@keyframes n{0%,100%{fill:#3a2c12}8%,55%{fill:#ffd95e}70%{fill:#3a2c12}}',
  art: () => { // binary tree lit in breadth-first order
    const pos = [[455, 58], [265, 146], [645, 146], [165, 234], [365, 234], [545, 234], [745, 234], ...range(8).map(i => [[165, 365, 545, 745][i >> 1] + (i % 2 ? 46 : -46), 318])]
    return `<rect width="840" height="360" fill="#1f170a"/><path stroke="#a5842a" stroke-width="4" d="${pos.slice(1).map((p, i) => line(...pos[i >> 1], ...p)).join('')}"/>` + pos.map(([x, y], i) => `<circle class="n" style="animation-delay:${r(i * .28)}s" cx="${x}" cy="${y}" r="${i < 7 ? 22 : 17}" fill="${i < 9 ? '#ffd95e' : '#3a2c12'}" stroke="#E3BC3F" stroke-width="4"/>`).join('') } })

card('uniwise', { rank: '9', suit: 'heart', colour: '#FF5C9F', title: 'Uniwise', lines: ['Finds the student room and commute', 'that fit your budget. GUTS Hackathon 2026.'], stack: 'Python, FastAPI, Next.js',
  css: '.go{stroke-dasharray:14 14;animation:go 1.6s linear infinite}@keyframes go{to{stroke-dashoffset:-28}}',
  art: c => { const rnd = seeded(23); const route = 'M232 322H330Q352 322 352 300V236Q352 214 374 214H520Q542 214 542 236V300Q542 322 564 322H640'
    return `<rect width="840" height="360" fill="#260f24"/><circle cx="700" cy="120" r="170" fill="#3a1535"/>
<path fill="#5a2440" d="M116 344V120h20V94h24v26h48V94h24v26h20V344Z"/><path fill="#7c3350" d="M116 344V120h34V344Z"/>${range(12).map(i => `<rect x="${134 + (i % 3) * 38}" y="${142 + Math.floor(i / 3) * 46}" width="20" height="30" fill="${i === 7 ? C.vellum : rnd() < .5 ? '#ffb45e' : '#30142a'}"/>`).join('')}
<path fill="#4a2050" d="M600 344V250h48v94zM752 344V250h48v94z"/><path fill="#64306a" d="M656 344V160h-7v-46l9-24 9 24v18h8L700 34l25 98h8v-18l9-24 9 24v46h-7V344Z"/><path fill="#7d4183" d="M656 344V160h-7v-46l9-24 9 24v18h8L700 34V344Z"/><circle cx="700" cy="190" r="17" fill="#ffdf9e"/><path stroke="#3a2415" stroke-width="3" fill="none" d="M700 190v-11M700 190l8 5"/><path fill="#ffb45e" d="M680 270v-40q8-15 15 0v40zM706 270v-40q8-15 15 0v40zM684 344v-34q16-24 32 0v34z"/>
<path stroke="#160812" stroke-width="32" d="M0 360H840"/><path fill="none" stroke="${c}" stroke-opacity=".25" stroke-width="16" d="${route}"/><path class="go" fill="none" stroke="${c}" stroke-width="6" d="${route}"/><circle cx="232" cy="322" r="11" fill="${C.vellum}"/><circle cx="640" cy="322" r="11" fill="${C.vellum}"/>` } })

card('neon-archive', { rank: '8', suit: 'diamond', colour: C.signal, title: 'Neon Archive', lines: ['Windows 11, driven from the keyboard.', 'Every mode is a game with a clock.'], stack: 'PowerShell, AutoHotkey, JavaScript',
  css: '.s{animation:s 6s ease-in-out infinite}@keyframes s{50%{transform:translateY(16px)}}.k{animation:k 4s ease-in-out infinite}@keyframes k{50%{opacity:.7}}',
  art: c => { const rnd = seeded(11); // street in one-point perspective
    const block = (x0, x1, t0, t1, f) => `<path fill="${f}" d="M${x0} ${t0}L${x1} ${t1}V262L${x0} 360Z"/>`
    // windows sit on the walls: both share the vanishing point (420, 262)
    const roof = x => x < 150 ? -40 + x * .467 : x < 260 ? 60 + (x - 150) * .545 : 130 + (x - 260) * .657
    const at = (x, y) => [x, 262 + (y - 262) * (420 - x) / 420]
    const wins = side => [22, 62, 102, 168, 198, 228, 272, 294, 314].map((x, c) => range(12).map(row => {
      const w = c < 3 ? 20 : c < 6 ? 15 : 9, y = -150 + row * 40, q = [at(x, y), at(x + w, y), at(x + w, y + 22), at(x, y + 22)]
      if (q[1][1] < roof(x + w) + 12 || (side < 0 && x < 100 && q[0][1] < 150) || rnd() < .45) return ''
      return `<path fill="${rnd() < .6 ? '#ffb45e' : side < 0 ? C.cyan : C.magenta}" opacity="${r(.45 + rnd() * .5)}" d="M${q.map(([a, b]) => r(side < 0 ? a : 840 - a) + ' ' + r(b)).join('L')}Z"/>`
    }).join('')).join('')
    return `<rect width="840" height="360" fill="#3b1038"/><circle cx="420" cy="262" r="150" fill="#7a1d4a"/>` + block(0, 150, -40, 30, '#1a0d1f') + block(150, 260, 60, 120, '#241129') + block(260, 330, 130, 176, '#33163a') + block(840, 690, -20, 40, '#1a0d1f') + block(690, 580, 40, 110, '#241129') + block(580, 510, 140, 184, '#33163a') + wins(-1) + wins(1) + `<path fill="#120a14" d="M0 360L330 262H510L840 360Z"/><path fill="${c}" opacity=".35" d="M390 360L412 262H428L450 360Z"/>
<g class="k" transform="translate(420 150)"><rect x="-68" y="-100" width="136" height="190" rx="12" fill="#2a0c18" stroke="${c}" stroke-width="5"/><path fill="${c}" d="M0-56L40-5 0 46-40-5Z"/></g>
<g class="s" stroke="${c}" stroke-width="5"><path d="M0 236L840 206M0 300L840 286"/><path stroke-opacity=".22" stroke-width="18" d="M0 236L840 206M0 300L840 286"/></g>` } })

/* ---------- Chess problem ---------- */
{
  const S = 80, B = S * 8

  const setup = ['Kc8', 'Ra1', 'Pb6', 'ka8', 'bb8', 'pa7', 'pb7']
  const squares = range(64).map(i => (i % 8 + (i >> 3)) % 2 ? `<rect x="${i % 8 * S}" y="${(i >> 3) * S}" width="${S}" height="${S}" fill="#6E1F2B"/>` : '').join('')
  const men = setup.map(s => { const white = s[0] === s[0].toUpperCase(), x = (s.charCodeAt(1) - 97) * S, y = (8 - s[2]) * S; return `<path transform="translate(${x} ${y})" fill="${white ? '#FFF8E8' : '#150e14'}" stroke="${white ? '#150e14' : '#FFF8E8'}" stroke-width="2.5" stroke-linejoin="round" d="${piece[s[0].toLowerCase()]}"/>` }).join('')
  save('chess-problem', svg(B, B, 'Chess problem. White: king c8, rook a1, pawn b6. Black: king a8, bishop b8, pawns a7 and b7. White mates in two.', '', `<defs><clipPath id="c"><rect width="${B}" height="${B}" rx="20"/></clipPath></defs><g clip-path="url(#c)"><rect width="${B}" height="${B}" fill="#b08a72"/>${squares}${men}</g>`))
}

/* ---------- Private projects ---------- */
card('papertrader', { rank: 'K', suit: 'club', colour: '#9CCB8D', title: 'PaperTrader', lines: ['A team of bots that research, plan and', 'place trades, using pretend money.'], stack: 'Python, FastAPI, React', closed: true,
  css: '.t{stroke-dasharray:1100;animation:t 8s ease-in-out infinite}@keyframes t{0%{stroke-dashoffset:1100}55%,100%{stroke-dashoffset:0}}',
  art: c => { // candles with a trailing stop underneath that only ever rises
    const rnd = seeded(8); let p = 290, stop = 340, trail = '', out = ''
    range(17).forEach(i => { const o = p, up = rnd() < .74; p = Math.max(96, p + (up ? -1 : .75) * (12 + rnd() * 26)); const x = 158 + i * 40, hi = Math.min(o, p) - 6 - rnd() * 16, lo = Math.max(o, p) + 6 + rnd() * 16
      out += `<path stroke="${p < o ? c : '#E8664F'}" stroke-width="3" d="${line(x, hi, x, lo)}"/><rect x="${x - 11}" y="${r(Math.min(o, p))}" width="22" height="${r(Math.max(5, Math.abs(o - p)))}" rx="2" fill="${p < o ? c : '#E8664F'}"/>`
      stop = Math.min(stop, Math.min(o, p) + 78); trail += (i ? 'V' + r(stop) : 'M138 ' + r(stop)) + 'H' + (x + 20) })
    return `<rect width="840" height="360" fill="#101c14"/><path stroke="#fff" stroke-opacity=".06" stroke-width="2" d="${range(5).map(i => 'M0 ' + (60 + i * 66) + 'H840').join('')}"/>${out}<path class="t" fill="none" stroke="${C.vellum}" stroke-width="4" d="${trail}"/>` } })

card('orbit', { rank: 'Q', suit: 'heart', colour: '#B79CFF', title: 'Orbit', lines: ['Share a post or screenshot from your', 'phone and it becomes a dated plan.'], stack: 'Python, FastAPI, React', closed: true,
  css: '.d{animation:d 5s ease-in-out infinite}@keyframes d{0%,12%{transform:translate(-268px,60px) rotate(-9deg);opacity:0}25%{opacity:1}60%,100%{transform:none;opacity:1}}',
  art: c => { // a phone sends a card into the week
    const tones = [C.cyan, '#E3BC3F', '#FF5C9F', '#8DB580'], rnd = seeded(12), cell = (x, y) => [356 + x * 88, 100 + y * 82]
    const grid = range(15).map(i => { const [x, y] = cell(i % 5, Math.floor(i / 5)); return '<rect x="' + x + '" y="' + y + '" width="78" height="72" rx="9" fill="#2b2148"/>' + (i !== 7 && rnd() < .5 ? '<rect x="' + (x + 10) + '" y="' + (y + 40) + '" width="' + r(26 + rnd() * 32) + '" height="12" rx="6" fill="' + tones[Math.floor(rnd() * 4)] + '"/>' : '') }).join(''), [hx, hy] = cell(2, 1)
    return '<rect width="840" height="360" fill="#171029"/>' + grid + '<g transform="rotate(-9 210 210)"><rect x="140" y="82" width="140" height="262" rx="22" fill="#0c0816" stroke="' + c + '" stroke-width="5"/><rect x="154" y="106" width="112" height="112" rx="8" fill="#6d4fc0"/><path fill="#b79cff" d="M154 218l38-52 26 32 16-18 32 38z"/><circle cx="236" cy="132" r="11" fill="#ffdf9e"/><path stroke="#5b4a8c" stroke-width="8" stroke-linecap="round" d="M160 242h96M160 264h64"/><rect x="160" y="286" width="100" height="30" rx="15" fill="' + c + '"/></g>'
      + '<g class="d" style="transform-origin:' + (hx + 39) + 'px ' + (hy + 36) + 'px"><rect x="' + hx + '" y="' + hy + '" width="78" height="72" rx="9" fill="' + c + '"/><path stroke="#2a1b52" stroke-width="7" stroke-linecap="round" d="M' + (hx + 16) + ' ' + (hy + 26) + 'h46M' + (hx + 16) + ' ' + (hy + 46) + 'h28"/></g>' } })

card('jarvis', { rank: 'J', suit: 'diamond', colour: C.signal, title: 'J.A.R.V.I.S.', lines: ['A sci-fi dashboard with AI agents for', 'study, research and coding.'], stack: 'TypeScript, React, Node', closed: true,
  css: '.a{animation:a 14s linear infinite}.z{animation:a 9s linear infinite reverse}@keyframes a{to{transform:rotate(360deg)}}.e{animation:e 2.6s ease-in-out infinite}@keyframes e{50%{opacity:.45}}',
  art: c => { // reactor
    const ticks = range(60).map(i => { const t = i * Math.PI / 30, q = i % 5 ? 146 : 138; return line(q * Math.cos(t), q * Math.sin(t), 154 * Math.cos(t), 154 * Math.sin(t)) }).join('')
    const bars = side => range(5).map(i => '<rect x="' + (side < 0 ? 128 : 634) + '" y="' + (158 + i * 34) + '" width="' + [92, 58, 78, 40, 66][side < 0 ? i : 4 - i] + '" height="10" rx="5" fill="' + c + '" opacity="' + r(.75 - i * .11) + '"/>').join('')
    return '<rect width="840" height="360" fill="#1d0a10"/>' + bars(-1) + bars(1) + '<g transform="translate(420 182)" fill="none" stroke="' + c + '"><path stroke-width="3" stroke-opacity=".7" d="' + ticks + '"/><circle class="a" r="122" stroke-width="9" stroke-dasharray="150 42 60 131.5"/><circle class="z" r="98" stroke-width="4" stroke-dasharray="92 30 40 43.3"/><circle r="74" stroke-width="16" stroke-opacity=".3"/><circle r="74" stroke-width="16" stroke-dasharray="40 6.5" stroke-opacity=".9"/><circle class="e" r="46" fill="#ff8d96" stroke="none"/><circle r="27" fill="#fff1ee" stroke="none"/></g>' } })

card('glasgow-case-files', { rank: '7', suit: 'spade', colour: '#FF8A5C', title: 'Glasgow Case Files', lines: ['A 3D map of Glasgow that follows public', 'money and empty land, with sources.'], stack: 'TypeScript, MapLibre, Python', closed: true,
  css: '.g{animation:g 4s ease-in-out infinite}@keyframes g{50%{opacity:.35}}',
  art: c => { // isometric blocks around lit, empty plots
    const rnd = seeded(31), iso = (x, y, z = 0) => [420 + (x - y) * 46, 40 + (x + y) * 23 - z], poly = (pts, f, e = '') => `<path fill="${f}" ${e} d="M${pts.map(q => q.map(r).join(' ')).join('L')}Z"/>`
    const plots = ['6,3', '3,7', '8,1']; let out = '', pins = ''
    for (let k = 0; k < 24; k++) for (let x = Math.max(0, k - 11); x <= Math.min(11, k); x++) { const y = k - x, a = .1, b = .9
      if (plots.includes(x + ',' + y)) { const m = iso(x + .5, y + .5); out += poly([iso(x + a, y + a), iso(x + b, y + a), iso(x + b, y + b), iso(x + a, y + b)], c, 'class="g"'); pins += `<path stroke="${c}" stroke-width="4" d="${line(m[0], m[1], m[0], m[1] - 92)}"/><circle cx="${r(m[0])}" cy="${r(m[1] - 98)}" r="13" fill="${C.vellum}" stroke="${c}" stroke-width="5"/>`; continue }
      const near = plots.some(q => { const [u, v] = q.split(',').map(Number); return x >= u && y >= v && x - u < 2 && y - v < 2 }), h = near ? 8 : 12 + rnd() ** 2 * 64
      out += poly([iso(x + a, y + b), iso(x + b, y + b), iso(x + b, y + b, h), iso(x + a, y + b, h)], '#4a2433') + poly([iso(x + b, y + a), iso(x + b, y + b), iso(x + b, y + b, h), iso(x + b, y + a, h)], '#321826') + poly([iso(x + a, y + a, h), iso(x + b, y + a, h), iso(x + b, y + b, h), iso(x + a, y + b, h)], '#75394a') }
    return '<rect width="840" height="360" fill="#1d0f18"/>' + out + pins } })

card('chess-hub-live', { rank: '6', suit: 'club', colour: '#B79CFF', title: 'Chess Hub', lines: ['Ask about your chess and it answers with', 'boards and charts. Maps real clubs too.'], stack: 'TypeScript, React, Node',
  css: '.m{stroke-dasharray:16 14;animation:m 1.6s linear infinite}@keyframes m{to{stroke-dashoffset:-30}}',
  art: c => { const S = 120, man = (k, x, y, w) => `<path transform="translate(${x * S + 4} ${y * S + 2}) scale(1.4)" fill="${w ? '#FFF8E8' : '#120c1c'}" stroke="${w ? '#120c1c' : '#cbb8ff'}" stroke-width="2.2" stroke-linejoin="round" d="${piece[k]}"/>`
    return '<rect width="840" height="360" fill="#3a2b63"/>' + range(21).map(i => (i % 7 + Math.floor(i / 7)) % 2 ? '' : `<rect x="${i % 7 * S}" y="${Math.floor(i / 7) * S}" width="${S}" height="${S}" fill="#241a40"/>`).join('')
      + `<path stroke="${c}" stroke-opacity=".3" stroke-width="22" stroke-linecap="round" d="M300 300L540 60"/><path class="m" stroke="${c}" stroke-width="7" d="M300 300L540 60"/>` + man('b', 2, 2, 1) + man('r', 4, 0, 0) + man('p', 5, 1, 0) + man('p', 3, 0, 0) + man('k', 6, 2, 1) + man('p', 1, 1, 1) } })

card('smart-dj', { rank: '5', suit: 'diamond', colour: '#4FD8F0', title: 'Smart DJ', lines: ['Listens to my music, picks a next song', 'that fits, and mixes into it.'], stack: 'Python, PyTorch, Demucs', closed: true,
  css: '.w{animation:w 1.1s ease-in-out infinite alternate}@keyframes w{to{transform:scaleY(.55)}}',
  art: c => { const rnd = seeded(5), wave = (y, col, gain) => range(52).map(i => { if (i < 6 && y < 200) return ''; const h = Math.max(5, (14 + rnd() * 92) * gain(i / 51)); return `<rect class="w" style="transform-origin:0 ${y}px;animation-delay:-${r(rnd() * 2)}s" x="${8 + i * 16}" y="${r(y - h / 2)}" width="9" height="${r(h)}" rx="4.5" fill="${col}"/>` }).join('')
    const ease = t => Math.min(1, Math.max(0, (t - .3) / .4))
    return `<rect width="840" height="360" fill="#0b1a24"/><rect x="252" width="336" height="360" fill="#14303d"/>` + '<g transform="translate(0 6)">' + wave(150, c, t => 1 - ease(t)) + wave(268, C.magenta, ease) + '</g>' + `<path stroke="${C.vellum}" stroke-width="4" d="M420 34V340"/><circle cx="420" cy="34" r="9" fill="${C.vellum}"/>` } })

card('superr-selector', { rank: '4', suit: 'heart', colour: '#FF8DBB', title: 'SupeRR Selector', lines: ['Which cricketers get better when', 'the match is on the line?'], stack: 'Python, statistics',
  css: '.h{animation:h 3.2s ease-in-out infinite}@keyframes h{50%{opacity:.15}}',
  art: c => { // a chase, ball by ball: the line is the chance of winning, and the balls that swing it most are lit
    const rnd = seeded(17), n = 60, x = i => 130 + i * 11.6, y = v => 320 - v * 270
    let v = .5; const pts = range(n).map(i => { const swing = (rnd() - .48) * (i > 38 ? .3 : .1); v = Math.min(.93, Math.max(.1, v + swing)); return [x(i), y(v), Math.abs(swing)] })
    const lit = [...pts.keys()].slice(1).sort((a, b) => pts[b][2] - pts[a][2]).slice(0, 9)
    return '<rect width="840" height="360" fill="#240f1c"/><path stroke="#fff" stroke-opacity=".07" stroke-width="2" d="' + range(10).map(i => 'M' + r(x(i * 6)) + ' 30V338').join('') + '"/><path stroke="' + C.vellum + '" stroke-opacity=".4" stroke-width="3" stroke-dasharray="4 9" d="M130 ' + y(.5) + 'H826"/><path fill="none" stroke="' + c + '" stroke-width="5" stroke-linejoin="round" d="M' + pts.map(p => r(p[0]) + ' ' + r(p[1])).join('L') + '"/>'
      + lit.map((i, k) => '<circle class="h" style="animation-delay:-' + r(k * .4) + 's" cx="' + r(pts[i][0]) + '" cy="' + r(pts[i][1]) + '" r="18" fill="' + C.signal + '" opacity=".45"/><circle cx="' + r(pts[i][0]) + '" cy="' + r(pts[i][1]) + '" r="9" fill="' + C.vellum + '" stroke="' + C.signal + '" stroke-width="4"/>').join('') } })

/* ---------- The office: every bot in Mothership's org chart, at its own window ---------- */
const staff = JSON.parse(fs.readFileSync('scripts/staff.json', 'utf8'))
const dept = { mothership: C.magenta, papertrader: '#9CCB8D', orbit: '#B79CFF', lefttokens: '#FF8A5C', pocketledger: '#E3BC3F', clyde: C.cyan, jarvis: C.signal }
const appName = { mothership: 'Mothership', papertrader: 'PaperTrader', orbit: 'Orbit', lefttokens: 'LeftTokens', pocketledger: 'Pocket Ledger', clyde: 'Clyde Exchange', jarvis: 'J.A.R.V.I.S.' }
const letters = new Map() // one outline per letter, reused, which keeps the file small
const nameplate = (str, size, cx, y) => { let x = cx - roman.getAdvanceWidth(str, size) / 2, prev
  return '<g fill="' + C.vellum + '">' + [...str].map(ch => { const g = roman.charToGlyph(ch), id = 'l' + g.index; if (prev) x += roman.getKerningValue(prev, g) * size / roman.unitsPerEm; prev = g
    letters.set(id, '<path id="' + id + '" d="' + g.getPath(0, 0, size).toPathData(1) + '"/>'); const out = '<use href="#' + id + '" x="' + r(x) + '" y="' + r(y) + '"/>'; x += g.advanceWidth * size / roman.unitsPerEm; return out }).join('') + '</g>' }

function office(name, { W, floors, winH, label, nameSize, head, sign }) {
  const rnd = seeded(55), pad = 56, gapY = 26, L = pad + 26, R = W - pad - 26
  const rowH = winH + nameSize + 18
  let y = head, body = '', count = 0
  letters.clear()
  const bot = (x, y, w, col) => { // one window, with whoever works there
    count++
    const cx = x + w / 2, base = y + winH, hw = 21 + rnd() * 8, hh = 17 + rnd() * 7, hy = base - 34 - hh, rx = [5, 11, hh][Math.floor(rnd() * 3)], kind = Math.floor(rnd() * 3), d = r(rnd() * 11), eye = r(hw * .42)
    const top = kind === 0 ? '<path stroke="#0E0B10" stroke-width="4" d="M' + r(cx) + ' ' + r(hy - hh) + 'v-12"/><circle cx="' + r(cx) + '" cy="' + r(hy - hh - 14) + '" r="5" fill="' + C.vellum + '"/>'
      : kind === 1 ? '<path fill="#0E0B10" d="M' + r(cx - hw - 7) + ' ' + r(hy - 8) + 'h' + r(hw * 2 + 14) + 'v16h' + r(-hw * 2 - 14) + 'z"/>'
      : '<path stroke="#0E0B10" stroke-width="4" d="M' + r(cx - hw * .5) + ' ' + r(hy - hh + 2) + 'l-6-13M' + r(cx + hw * .5) + ' ' + r(hy - hh + 2) + 'l6-13"/>'
    return '<g><rect x="' + r(x) + '" y="' + y + '" width="' + r(w) + '" height="' + winH + '" rx="5" fill="' + col + '"/><rect x="' + r(x) + '" y="' + y + '" width="' + r(w) + '" height="' + winH + '" rx="5" fill="url(#v)"/><rect class="d" style="animation-delay:-' + d + 's;animation-duration:' + r(9 + rnd() * 9) + 's" x="' + r(x) + '" y="' + y + '" width="' + r(w) + '" height="' + winH + '" rx="5" fill="#0E0B10" opacity=".12"/>'
      + top + '<rect x="' + r(cx - hw) + '" y="' + r(hy - hh) + '" width="' + r(hw * 2) + '" height="' + r(hh * 2) + '" rx="' + r(rx) + '" fill="#0E0B10"/><path fill="#0E0B10" d="M' + r(cx - hw - 8) + ' ' + base + 'v-16q0-13 13-13h' + r(hw * 2 - 10) + 'q13 0 13 13v16z"/>'
      + '<g class="e" style="transform-origin:0 ' + r(hy) + 'px;animation-delay:-' + d + 's" fill="' + C.vellum + '"><circle cx="' + r(cx - eye) + '" cy="' + r(hy) + '" r="4.5"/><circle cx="' + r(cx + eye) + '" cy="' + r(hy) + '" r="4.5"/></g></g>'
  }
  for (const floor of floors) {
    const rows = floor.rows || 1, cells = floor.apps.map(a => staff.find(d => d.app === a)), perRow = Math.ceil(cells.reduce((n, d) => n + d.staff.length, 0) / rows)
    const split = 40 * (cells.length - 1), cw = (R - L - split) / perRow
    let x = L
    for (const d of cells) {
      body += text(serif, d.name, label, x + 5, y + label * .8, C.vellum) + text(roman, appName[d.app], label * .74, x + 5 + serif.getAdvanceWidth(d.name + '  ', label), y + label * .8, dept[d.app])
      const across = Math.min(perRow, d.staff.length)
      d.staff.forEach((who, i) => { const px = x + (i % across) * cw, py = y + label + 12 + Math.floor(i / across) * rowH
        body += bot(px + 5, py, cw - 10, dept[d.app]) + nameplate(who, nameSize, px + cw / 2, py + winH + nameSize * .95) })
      x += across * cw + 40
    }
    y += label + 12 + rows * rowH + gapY
    body += '<path fill="#0E0B10" d="M' + pad + ' ' + (y - gapY + 8) + 'H' + (W - pad) + 'v5H' + pad + 'z"/>'
  }
  if (count !== 55) throw Error(count + ' windows drawn, expected 55')
  const H = Math.round(y + 40), roof = head - 34
  const stars = range(90).map(() => '<circle cx="' + r(rnd() * W) + '" cy="' + r(rnd() * roof) + '" r="' + r(.8 + rnd() * 1.6) + '" fill="#fff" opacity="' + r(.2 + rnd() * .5) + '"/>').join('')
  const signW = serif.getAdvanceWidth('Mothership', sign), sx = W - pad - 60 - signW, sy = roof - 14 - sign * .3
  save(name, svg(W, H, 'Mothership: an office tower at night with 55 lit windows, one for each bot. ' + staff.map(d => d.name + ', ' + d.staff.length).join('. ') + '.',
    '.d{animation:d 12s steps(1) infinite}@keyframes d{0%{opacity:.12}78%{opacity:.6}84%{opacity:.12}88%{opacity:.6}96%{opacity:.12}}.e{animation:e 5s linear infinite}@keyframes e{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}.g{animation:g 7s linear infinite}@keyframes g{0%,90%,94%,100%{opacity:1}92%{opacity:.35}}',
    '<defs>' + [...letters.values()].join('') + '<linearGradient id="s" x2="0" y2="1"><stop stop-color="#0E0B10"/><stop offset="1" stop-color="#4a1a4c"/></linearGradient><linearGradient id="v" x2="0" y2="1"><stop stop-color="#0E0B10" stop-opacity=".78"/><stop offset=".55" stop-color="#0E0B10" stop-opacity=".3"/><stop offset="1" stop-color="#0E0B10" stop-opacity=".05"/></linearGradient><clipPath id="c"><rect width="' + W + '" height="' + H + '" rx="28"/></clipPath></defs><g clip-path="url(#c)"><rect width="' + W + '" height="' + H + '" fill="url(#s)"/>' + stars
    + '<path fill="#1C1518" d="M' + pad + ' ' + H + 'V' + roof + 'H' + (W - pad) + 'V' + H + 'z"/><path fill="#2A2024" d="M' + (pad - 14) + ' ' + (roof - 12) + 'H' + (W - pad + 14) + 'v16H' + (pad - 14) + 'z"/>'
    + '<path stroke="#6b5560" stroke-width="5" d="' + range(6).map(i => 'M' + r(sx + 14 + i * (signW - 28) / 5) + ' ' + (roof - 12) + 'V' + (sy + 8)).join('') + '"/>'
    + '<g class="g">' + text(serif, 'Mothership', sign, sx, sy, 'none', 'stroke="' + C.magenta + '" stroke-width="16" stroke-opacity=".28" stroke-linejoin="round"') + text(serif, 'Mothership', sign, sx, sy, '#FFD3E4') + '</g>'
    + body + '<path fill="#0E0B10" d="M0 ' + (H - 14) + 'h' + W + 'v14H0z"/></g>'))
}
office('office', { W: 1680, head: 262, winH: 122, label: 40, nameSize: 31, sign: 150, floors: [{ apps: ['mothership', 'lefttokens'] }, { apps: ['papertrader'] }, { apps: ['orbit', 'pocketledger'] }, { apps: ['clyde', 'jarvis'] }] })
office('office-phone', { W: 1000, head: 236, winH: 112, label: 44, nameSize: 34, sign: 132, floors: [{ apps: ['mothership'], rows: 2 }, { apps: ['papertrader'], rows: 3 }, { apps: ['orbit'] }, { apps: ['pocketledger'] }, { apps: ['lefttokens'] }, { apps: ['clyde'] }, { apps: ['jarvis'] }] })

/* ---------- Timeline: my commits per day, from each project's git history ---------- */
{
  const projects = JSON.parse(fs.readFileSync('scripts/commits.json', 'utf8'))
  const day = d => Date.parse(d) / 864e5, start = day('2026-10-17'), end = day('2026-12-27')
  const W = 1200, X0 = 404, X1 = 1146, T = 158, step = 54, B = T + projects.length * step, H = B + 74
  const x = d => X0 + (day(d) - start) / (end - start) * (X1 - X0), size = n => 6 + Math.sqrt(n) * 2
  const months = [['2026-11-01', 'November'], ['2026-12-01', 'December']]
  const grid = months.map(([d, n]) => '<path stroke="#fff" stroke-opacity=".16" stroke-width="2" d="M' + r(x(d)) + ' ' + (T - 20) + 'V' + (B + 4) + '"/>' + text(roman, n, 32, x(d) + 8, B + 38, C.parchment)).join('') + text(roman, 'October', 32, X0 - 8, B + 38, C.parchment)
  const rows = projects.map((p, i) => { const y = T + i * step + 14, days = Object.entries(p.days).sort(), xs = days.map(([d]) => x(d))
    return text(roman, p.name, 34, 48, y + 11, C.vellum) + '<path stroke="' + C.cyan + '" stroke-opacity=".35" stroke-width="3" d="M' + r(xs[0]) + ' ' + y + 'H' + r(xs.at(-1)) + '"/>'
      + days.map(([, n], k) => [n, k]).sort((a, b) => b[0] - a[0]).map(([n, k]) => '<circle cx="' + r(xs[k]) + '" cy="' + y + '" r="' + r(size(n)) + '" fill="' + C.cyan + '" stroke="' + C.ink + '" stroke-width="2.5"/>').join('') }).join('')
  const most = Math.max(...projects.flatMap(p => Object.values(p.days)))
  const key = '<g fill="' + C.cyan + '"><circle cx="790" cy="82" r="' + r(size(1)) + '"/><circle cx="958" cy="82" r="' + r(size(most)) + '"/></g>' + text(roman, '1 commit', 30, 808, 92, C.parchment) + text(roman, most + ' in a day', 30, 986, 92, C.parchment)
  save('timeline', svg(W, H, projects.length + ' projects from 17 October to 27 December 2026. Each dot is a day with commits; bigger dots mean more commits. In order of first commit: ' + projects.map(p => p.name).join(', ') + '.', '',
    '<rect width="' + W + '" height="' + H + '" rx="24" fill="' + C.ink + '"/>' + text(serif, 'Thirteen projects, ten weeks', 60, 46, 96, C.vellum) + key + grid + rows))
}
banner()
