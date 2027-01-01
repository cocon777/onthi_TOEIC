const $ = (s) => document.querySelector(s),
  main = $('main'),
  finder = $('#finder')
const all = rows.concat(decks),
  find = (id) => all.find((x) => x.id === id)
const list = (p) => (p === 10 ? rows.filter((x) => x.part <= 4) : all.filter((x) => x.part === p))
const icon = (n, w = 18) =>
  `<svg width="${w}" height="${w}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${icons[n]}</svg>`
const title = (p) => sections[p - 1][0],
  name = (p) => (p < 8 ? 'Part ' + p : title(p))
const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const aliases = {
  5.15: 'cau bi dong passive',
  8.7: 'chu dong bi dong',
  8.6: 'hien tai don qua khu tuong lai hoan thanh tiep dien present simple past perfect',
  8.16: 'if clause dieu kien loai 1 2 3',
  2.2: 'hoi ai',
  2.3: 'cai gi',
  2.4: 'o dau',
  2.5: 'khi nao',
  2.6: 'tai sao',
  2.7: 'bao lau tan suat nhu the nao',
  3.9: 'bieu do bang bieu graphic',
  4.8: 'bang bieu',
  7.7: 'ngoai tru except',
  7.15: 'triple passage bai doc kep',
}
const storage = 'toeic-lab-v1'
let state = { saved: [], history: [], answers: {}, known: [], dark: false }
try {
  Object.assign(state, JSON.parse(localStorage.getItem(storage) || '{}'))
} catch {}
const persist = () => {
  try {
    localStorage.setItem(storage, JSON.stringify(state))
  } catch {}
}
const saved = (id) => state.saved.includes(id)
const rate = (items) => {
  const attempts = items.filter((x) => state.answers[x.id] != null)
  const count = attempts.filter((x) => state.answers[x.id] === x.correct).length
  return [attempts.length, count, attempts.length ? Math.round((count * 100) / attempts.length) : 0]
}
const bookmark = (id) =>
  `<button class="square" data-save="${id}" aria-label="${saved(id) ? 'Bỏ lưu' : 'Lưu'} ${find(id).title}" aria-pressed="${saved(id)}">${icon(saved(id) ? 'bookmark-check' : 'bookmark', 21)}</button>`
let route,
  arg,
  filter = 0,
  quiz = [],
  index = 0,
  score = 0,
  card = 0,
  wordAudio
function shell() {
  document.documentElement.classList.toggle('dark', state.dark)
  $('.bar').innerHTML =
    `<a class="brand" href="#home"><img alt="" src="assets/logo.svg">TOEIC<span>Lab</span></a>
 <nav>${[
   ['home', 'Khám phá', 'compass'],
   ['practice', 'Luyện tập', 'headphones'],
   ['plan', 'Lộ trình 650+', 'target'],
   ['saved', 'Đã lưu', 'bookmark'],
 ]
   .map(
     ([k, t, i]) =>
       `<a href="#${k}" ${route === k || (k === 'home' && ['part', 'topic', 'dict', 'notes'].includes(route)) ? 'aria-current="page"' : ''}>${icon(i)} ${t}</a>`,
   )
   .join('')}</nav>
 <div class="controls"><button class="square" data-do="theme" aria-label="Đổi giao diện">${icon(state.dark ? 'sun' : 'moon', 21)}</button><button class="mini" data-do="search">${icon('search')} Tra cứu <kbd>/</kbd></button></div>`
  $('footer').innerHTML =
    `<span>TOEIC Lab &nbsp; · &nbsp; Listening & Reading</span><a href="#sources">Tài liệu STUDY4 & nguồn bài tập ${icon('arrow-right', 16)}</a>`
}
const cardHTML = (p) => {
  const [title, vi, , color, , count] = sections[p - 1],
    num = list(p).length
  return `<a class="card ${color}" href="#part/${p}">
 <div class="row"><span class="badge">${p < 8 ? name(p) : p === 10 ? 'Listening' : 'Nền tảng'}</span>${draw(p)}</div>
 <h3>${title}</h3><p>${vi}</p>
 <div class="meta">${icon(p <= 4 || p === 10 ? 'headphones' : 'book-open', 16)} ${num} ${p === 9 ? 'bộ thẻ' : p === 10 ? 'bài nghe' : 'chủ đề'}${count ? ` <i></i> ${count} câu thi` : ''}${icon('arrow-right', 19)}</div></a>`
}
function home() {
  main.innerHTML = `<section class="hero">
 <img class="left" alt="" src="assets/london.svg"><img class="right" alt="" src="assets/books.svg">
 <div class="heroInside"><div class="eyebrow">TOEIC LISTENING & READING</div>
 <h1>Hôm nay bạn muốn <em>ôn gì?</em></h1>
 <button class="bigSearch" data-do="search">${icon('search', 23)}<span>Tìm ngữ pháp, từ vựng, dạng câu hỏi...</span><kbd>/</kbd></button>
 <div class="tags"><span>Gợi ý</span>${['Câu bị động', 'Part 2', 'Giới từ', 'Hóa đơn'].map((v) => '<button data-query="' + v + '">' + v + '</button>').join('')}</div>
 </div></section>
 <a class="quickNotes" href="#notes/1">${icon('layers',21)}<b>Sổ tay TOEIC</b><span>${notes.length} ghi chú và ví dụ · Part 1–7 & ngữ pháp</span>${icon('arrow-right')}</a>
 <div class="sectionHead"><h2>Khám phá kiến thức</h2><div class="tabs">${['Tất cả', 'Listening', 'Reading', 'Ngữ pháp', 'Từ vựng'].map((v, i) => `<button data-filter="${i}" aria-pressed="${i === filter}">${v}</button>`).join('')}</div></div>
 <div class="grid">${[[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [1, 2, 3, 4, 10], [5, 6, 7], [8], [9]][filter].map(cardHTML).join('')}</div>
 ${
   filter >= 3
     ? '<div class="panel">' +
       list(filter + 5)
         .map((x) => entry(x))
         .join('') +
       '</div>'
     : ''
 }`
}
const crumb = (p = 0) =>
  `<a class="back" href="${p ? '#part/' + p : '#home'}">${icon('arrow-left', 16)} ${p ? name(p) + ' · ' + sections[p - 1][1] : 'Khám phá'}</a>`
const href = (x, dict = false) => '#' + (dict ? 'dict' : 'topic') + '/' + x.id
function entry(x, dict = false, hit = -1) {
  const answered = state.answers[x.id] != null
  return `<div class="entry"><a href="${href(x, dict)}${hit < 0 ? '' : '/' + hit}"><span class="tag">${name(x.part)}</span><div><b>${x.title}</b><small>${hit < 0 ? x.signal : x.words[hit].join(' · ')}</small></div>
 ${answered ? `<span class="${state.answers[x.id] === x.correct ? 'ok' : 'wrong'}">${icon(state.answers[x.id] === x.correct ? 'circle-check' : 'rotate-ccw')}</span>` : ''}${icon('chevron-right')}</a>${bookmark(x.id)}</div>`
}
function part(p) {
  const [t, v, , , summary] = sections[p - 1],
    items = list(p)
  main.innerHTML =
    crumb() +
    `<section class="heading">${draw(p)}<div><small>${p <= 7 ? 'PART ' + p + ' · ' : ''}${v}</small><h1>${t}</h1><p>${summary}</p></div>
 <a class="btn" href="${p === 9 ? '#topic/9.1' : p === 10 ? '#dict/1.2' : '#practice/' + p}">${icon('play')}${p === 9 ? 'Ôn thẻ' : p === 10 ? 'Chép chính tả' : 'Luyện ' + name(p)}</a></section>
 ${p<=8?`<a class="quickNotes" href="#notes/${p}">${icon('layers',20)}<b>Sổ tay ${noteName(p)}</b><span>${notes.filter(n=>n.p===p).length} ghi chú và ví dụ</span>${icon('arrow-right')}</a>`:''}
 ${courseTools(p)}
 <div class="sectionHead"><h2>${items.length} ${p === 10 ? 'bài nghe' : p === 9 ? 'bộ thẻ' : 'chủ đề'}</h2><button class="outline" data-do="search">${icon('search')} Tra cứu nhanh</button></div>
 <div class="panel">${items.map((x) => entry(x, p === 10)).join('')}</div>`
}
const noteUrl=n=>'#notes/'+n.p+'/'+n.i
const noteName=p=>p===8?'Ngữ pháp':name(p)
const indexedNotes=notes.map(n=>{
  const heading=norm(n.title)
  const body=norm([n.rule,n.example,n.why,n.source.label,noteName(n.p)].join(' '))
  return {n,heading,body,terms:new Set((heading+' '+body).split(' '))}
})
function matchNotes(key){
  if(!key)return ''
  const words=key.split(' ')
  const matches=indexedNotes.filter(x=>words.every(w=>x.terms.has(w)))
    .map(x=>({...x,score:((' '+x.heading+' ').includes(' '+key+' ')?10:0)+
      words.filter(w=>x.heading.split(' ').includes(w)).length*3+(x.body.includes(key)?2:0)}))
    .sort((a,b)=>b.score-a.score)
  if(!matches.length)return ''
  const row=({n})=>`<a href="${noteUrl(n)}"><span class="tag">${noteName(n.p)}</span><span>${n.title}</span>${icon('chevron-right',15)}</a>`
  return `<div class="noteHits"><small>Sổ tay · ${matches.length} ghi chú</small>
  ${matches.slice(0,3).map(row).join('')}${matches.length>3?'<details><summary>Thêm '+(matches.length-3)+' ghi chú</summary>'+matches.slice(3).map(row).join('')+'</details>':''}</div>`
}
function noteBody(n){
  return `<p>${n.rule}</p><div class="sample"><small>Ví dụ</small><p lang="en">${n.example}</p></div><p>${n.why}</p>`
}
function topicNotes(x){
  const group=notesFor(x.id)
  return `<details class="extraNote"><summary>Sổ tay · ${group.length===1?group[0].title:group.length+' ghi chú'}</summary>
    ${noteBody(group[0])}
    ${group.map(n=>`<a class="ref" href="${noteUrl(n)}">${group.length===1?'Xem trong sổ tay':n.title} ${icon('arrow-right',15)}</a>`).join('')}
    </details>`
}
function notebook(p,id){
  const group=notes.filter(n=>n.p===p)
  const n=group.find(x=>x.i===Number(id))||group[0]
  const i=group.indexOf(n),x=find(n.key)
  const tab=(k)=>`<a href="#notes/${k}" ${p===k?'aria-current="page"':''}>${noteName(k)}</a>`
  const pager=(dir,label)=>`<a href="${noteUrl(notes[(n.i+dir+notes.length)%notes.length])}">${label}</a>`
  main.innerHTML=crumb(p)+`
  <div class="sectionHead compact"><h1>Sổ tay TOEIC</h1><button class="outline" data-do="search">${icon('search')} Tra cứu</button></div>
  <div class="noteTabs">${[1,2,3,4,5,6,7,8].map(tab).join('')}</div>
  <div class="notebook">
    <div class="noteMenu panel"><small>${sections[p-1][1]} · ${group.length} ghi chú</small>
    ${group.map((v,j)=>`<a href="${noteUrl(v)}" ${v===n?'aria-current="page"':''}><span>${String(j+1).padStart(2,'0')}</span>${v.title}</a>`).join('')}</div>
    <div class="noteRead">
      <select aria-label="Chọn ghi chú" id="noteSelect">${group.map((v,j)=>`<option value="${noteUrl(v)}" ${v===n?'selected':''}>${j+1}. ${v.title}</option>`).join('')}</select>
      <article class="panel plan">
        <div class="row"><span class="tag">${noteName(p)} · ${i+1} / ${group.length}</span>${x?bookmark(x.id):''}</div>
        <h2>${n.title}</h2>${noteBody(n)}
        <div class="refs">
          <a class="btn" href="${x?href(x):'#part/'+p}">${icon(x?'play':'layers')}${x?'Luyện câu liên quan':'Chọn dạng bài'}</a>
          ${activityLink({...n.source,label:n.extension?'Lý thuyết liên quan · STUDY4':'Bài gốc · STUDY4'})}
          ${n.extension?activityLink({...study4.byTopic[n.key][0],label:'Bài tập · STUDY4'}):''}
        </div>
        <small class="credit">${n.extension?'Ghi chú bổ sung của TOEIC Lab':'Tóm tắt từ bài học · Ví dụ do TOEIC Lab biên soạn'}</small>
      </article>
      <div class="next">${pager(-1,'← Ghi chú trước')}<span>${n.i+1} / ${notes.length}</span>${pager(1,'Ghi chú sau →')}</div>
    </div>
  </div>`
  $('#noteSelect').onchange=e=>{location.hash=e.target.value}
  const box=$('.noteMenu'),current=box.querySelector('[aria-current]')
  box.scrollTop=current.offsetTop-box.clientHeight/2
}
function search(q = '') {
  finder.innerHTML = `<label>${icon('search', 23)}<input type="search" placeholder="Tìm chủ đề, Part, List 12, Test 7…" aria-label="Từ khóa"><button data-do="close" class="square" aria-label="Đóng">${icon('x')}</button></label><div class="matches"></div>`
  const input = finder.querySelector('input')
  function update() {
    let key = norm(input.value).replace(/part\s*(\d)/g, 'part $1')
    const pool = all
      .map((x) => {
        const where = norm(
          name(x.part) +
            ' ' +
            title(x.part) +
            ' ' +
            sections[x.part - 1][1] +
            ' ' +
            (x.part <= 4 ? 'Listening nghe' : x.part < 8 ? 'Reading doc' : ''),
        )
        const h = norm(x.title),
          sig = norm(x.signal + ' ' + (aliases[x.id] || '')),
          hit = key && x.words ? x.words.findIndex((w) => norm(w.join(' ')).includes(key)) : -1
        const full = [
          h,
          sig,
          where,
          norm([x.q, x.tip, x.context, x.reason, x.transcript, x.opts, x.words].filter(Boolean).join(' ')),
        ].join(' ')
        const phrase = (' ' + full + ' ').includes(' ' + key + ' ')
        const value = /^part [1-7]$/.test(key)
          ? key === 'part ' + x.part
            ? 100
            : 0
          : h === key
            ? 110
            : h.includes(key)
              ? 100
              : hit >= 0
                ? 96
                : where.includes(key)
                  ? 90
                  : sig.includes(key)
                    ? x.part === 8
                      ? 89
                      : 87
                    : phrase
                      ? 65
                      : key.split(' ').length > 1 && key.split(' ').every((s) => full.split(' ').includes(s))
                        ? 20
                        : 0
        return { x, value, hit }
      })
      .filter((r) => r.value)
      .sort((a, b) => b.value - a.value)
    const target = $('.matches')
    const memo = matchNotes(key)
    const external = sourceResults(key)
    target.innerHTML = key
      ? (pool.length ? `<small>${pool.length} chủ đề và bộ thẻ</small>` : '') +
        pool.slice(0,3).map(({ x, hit }) => entry(x, false, hit)).join('') + memo + external +
        pool.slice(3).map(({ x, hit }) => entry(x, false, hit)).join('') +
        (pool.length || memo || external ? '' : '<p>Thử “Part 5”, “thì”, “email” hoặc “who”.</p>')
      : `<small>Đi nhanh</small><div class="tags"><a href="#notes/1">Sổ tay</a>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => `<a href="#part/${i}">${name(i)}</a>`).join('')}</div>
   <small>${state.history.length ? 'Vừa xem' : 'Gợi ý ôn tập'}</small>${(state.history.length ? state.history : ['2.8', '8.7', '7.4', '9.1']).map((k) => entry(find(k))).join('')}`
    const matches = (state.links || []).filter((item) => norm(item.text).includes(key))
    if (key && matches.length) {
      const box = document.createElement('div')
      box.className = 'imported'
      box.innerHTML = '<small>Bài trong mục lục STUDY4 đã nhập</small>'
      for (const item of matches) {
        const anchor = document.createElement('a')
        anchor.target = '_blank'
        anchor.rel = 'noopener noreferrer'
        anchor.href = course + (item.unit ? 'learn/units/' : item.activity ? 'learn/activities/' : 'learn/lessons/') + item.path
        anchor.textContent = item.text
        box.append(anchor)
      }
      target.prepend(box)
    }
    if (!key)
      target.insertAdjacentHTML(
        'beforeend',
        '<a class="ref" href="#sources">Nguồn học & nhập mục lục STUDY4 →</a>',
      )
    target.scrollTop = 0
  }
  input.value = q
  input.oninput = update
  input.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      finder.close()
    }
    if (e.key === 'Enter' && e.target === input) { e.preventDefault(); $('.matches a')?.click() }
  }
  update()
  finder.showModal()
  input.focus()
  input.select()
}
const unitUrl = p => course + 'learn/units/' + study4.units[p] + '/'
const vocabUnit = unitUrl(9)
function link(url, t) {
  return `<a class="ref" target="_blank" rel="noopener noreferrer" href="${url}">${t} ${icon('external-link', 15)}</a>`
}
const activityLink = ({id,label},prefix='') => link(course+'learn/activities/'+id+'/',prefix+label)
const catalog = [
  ...study4.lists.map(g=>({...g, category:'Từ vựng'})),
  ...study4.tests.map(g=>({...g, category:'Dictation · Chép chính tả'})),
  ...Object.entries(study4.byTopic).map(([key,links])=>{
    const p = +key.split('.')[0]
    const topic = find(key)
    return {category:name(p),title:topic?.title || links[0].label,links,
      extra:topic ? sections[p-1][1]+' '+(aliases[key]||'')+' '+topic.signal : ''}
  })
].map(group=>({...group, terms:group.links.map(l=>norm([group.category,group.title,l.label,group.extra].join(' ')).split(' '))}))
function sourceResults(key) {
  if(!key) return ''
  const words=key.replace(/(list|test|collection) *(\d+)/g,'$1 $2').split(' ')
  const found=[]
  for(const g of catalog){
    const links=g.links.filter((l,i)=>words.every(w=>g.terms[i].includes(w)))
    if(links.length) found.push({title:g.category+' · '+g.title,links})
  }
  if(!found.length) return ''
  const item=g=>`<div class="courseRow"><b>${g.title}</b><div>${g.links.map(l=>activityLink(l)).join('')}</div></div>`
  return `<section class="catalog"><small>STUDY4 · ${found.length} nhóm</small>${found.slice(0,2).map(item).join('')}
    ${found.length>2 ? '<details><summary>Xem thêm '+(found.length-2)+' nhóm</summary>'+found.slice(2).map(item).join('')+'</details>':''}</section>`
}
function courseTools(p) {
  let body=''
  if(p<8) body=[p+'.1',p+'.practice'].map(k=>activityLink(study4.byTopic[k][0])).join('')
  if(p===8) body='<button class="outline" data-query="Grammar">Tra bài tập theo dạng</button>'
  if(p>=9) {
    const groups=p===9?study4.lists:study4.tests
    body=`<select aria-label="${p===9?'Danh sách từ':'Đề nghe chép chính tả'}" id="courseSelect">${groups.map((g,i)=>'<option value="'+i+'">'+g.title+'</option>').join('')}</select>
       <div class="courseRow" id="courseLinks" aria-live="polite">${groups[0].links.map(l=>activityLink(l)).join('')}</div>`
  }
  return `<section class="catalog courseTools">${link(unitUrl(p),'STUDY4 · '+name(p))}${body}</section>`
}
main.addEventListener('change',e=>{
  if(e.target.id!=='courseSelect') return
  const groups=+arg===9 ? study4.lists : study4.tests
  $('#courseLinks').innerHTML=groups[+e.target.value].links.map(l=>activityLink(l)).join('')
})
function refs(x) {
  if (x.part === 9) return '<div class="refs"><a class="ref" href="#part/9">Chọn List 1–23 của STUDY4</a>' + link(sources[8], 'Đọc hướng dẫn') + '</div>'
  const links=study4.byTopic[x.id]
  const extra=links.length>3?links.slice(2):[]
  return `<div class="refs"><strong>STUDY4 · ${name(x.part)} · Bài ${x.n}</strong>
  ${links.slice(0,links.length-extra.length).map(l=>activityLink(l)).join('')}
  ${extra.length ? '<details><summary>'+extra.length+' mục theo dạng</summary><div class="courseRow">'+extra.map(l=>activityLink(l)).join('')+'</div></details>':''}
  ${link(sources[['5.20', '5.21', '8.13', '8.14'].includes(x.id) ? 11 : x.part - 1], 'Đọc hướng dẫn')}</div>`
}
function topic(x, dict = false) {
  if (x.words) return flash(x)
  const items = list(dict ? 10 : x.part),
    i = items.indexOf(x)
  const related = {
    5.2: '8.1',
    5.3: '8.2',
    5.9: '8.3',
    '5.10': '8.5',
    5.11: '8.12',
    5.13: '8.4',
    5.14: '8.6',
    5.15: '8.7',
    5.16: '8.11',
    5.17: '8.9',
    5.18: '8.10',
    5.19: '8.8',
    '5.20': '8.14',
    5.21: '8.13',
    5.23: '8.15',
    5.24: '8.18',
  }
  const other = related[x.id] || Object.keys(related).find((k) => related[k] === x.id)
  main.innerHTML =
    crumb(dict ? 10 : x.part) +
    `<div class="sectionHead compact"><h1>${x.title}</h1>${bookmark(x.id)}</div>
 <div class="study"><aside><span class="tag">${dict ? 'Chép chính tả' : x.signal}</span>
 <h2>${icon('lightbulb', 23)} Ghi nhớ</h2><p>${dict ? sections[9][4] + ' Với Part 1 và 2, bỏ qua chữ cái A, B, C, D đánh dấu đáp án.' : x.tip}</p>
 ${x.id === '8.6' ? tenseTable() : ''}
 ${dict?'':topicNotes(x)}
 ${other ? `<a href="#topic/${other}" class="related">${icon('layers')} ${name(find(other).part)} · ${find(other).title}</a>` : ''}
 ${x.part <= 4 ? `<a class="related" href="${href(x, !dict)}">${icon('headphones')} ${dict ? 'Trở về câu luyện' : 'Nghe chép chính tả'}</a>` : ''}
 ${refs(x)}</aside><article class="question"></article></div>
 <div class="next"><a href="${href(items[(i + items.length - 1) % items.length], dict)}">${icon('arrow-left')} Bài trước</a><span>${i + 1} / ${items.length}</span><a href="${href(items[(i + 1) % items.length], dict)}">Bài tiếp ${icon('arrow-right')}</a></div>`
  question(x, dict)
}
function tenseTable() {
  return (
    '<details><summary>Bảng 12 thì · động từ work</summary>' +
    [
      'Hiện tại|work(s)|am/is/are working|have/has worked|have/has been working',
      'Quá khứ|worked|was/were working|had worked|had been working',
      'Tương lai|will work|will be working|will have worked|will have been working',
    ]
      .map((line) => {
        const [t, ...a] = line.split('|')
        return (
          '<b>' +
          t +
          '</b>' +
          a
            .map(
              (v, i) =>
                '<small>' +
                ['Đơn', 'Tiếp diễn', 'Hoàn thành', 'Hoàn thành tiếp diễn'][i] +
                ' · ' +
                v +
                '</small>',
            )
            .join('')
        )
      })
      .join('') +
    '</details>'
  )
}
function visual(s) {
  if (!s) return ''
  if (s.includes(' / '))
    return (
      '<table>' +
      s
        .split(';')
        .map(
          (l) =>
            '<tr>' +
            l
              .split(' / ')
              .map((v) => '<td>' + v + '</td>')
              .join('') +
            '</tr>',
        )
        .join('') +
      '</table>'
    )
  return '<div class="context">' + s.split('~').join('<br>') + '</div>'
}
function transcript(x) {
  return (
    '<details><summary>Xem lời thoại</summary>' +
    x.transcript
      .split('~')
      .map((s, i) => '<p>' + (x.part === 3 ? (i ? 'B · ' : 'A · ') : '') + s + '</p>')
      .join('') +
    '</details>'
  )
}
const audio = (x) =>
  `<div class="sound"><audio controls preload="metadata" src="audio/${x.id}.mp3"></audio><select aria-label="Tốc độ nghe" id="speed">${[0.65, 0.8, 1, 1.2].map((n) => `<option ${n === 1 ? 'selected' : ''} value="${n}">${n}×</option>`).join('')}</select></div>`
function question(x, dict = false, test = false) {
  const block = $('.question'),
    blind = x.part <= 2
  block.innerHTML = `<div class="overline">${test ? 'Câu ' + (index + 1) + ' / ' + quiz.length : dict ? 'NGHE VÀ VIẾT LẠI' : 'LUYỆN NHANH'} · ${name(x.part)}</div>
 ${x.part === 1 ? scene(x.n) : ''}${visual(x.context)}
 ${x.part <= 4 ? audio(x) : ''}
 ${
   dict
     ? `<textarea rows="5" placeholder="Gõ lại những gì bạn nghe được..." aria-label="Bản chép"></textarea><button class="btn" data-do="compare">Đối chiếu</button><div id="comparison"></div>`
     : `<h3 lang="en">${x.part === 2 ? 'Listen and choose the best response.' : x.q}</h3>
 <div class="options ${blind ? 'blind' : ''}">${x.opts.map((s, i) => `<button data-choice="${i}"><b>${'ABCD'[i]}</b>${blind ? '' : s}</button>`).join('')}</div>
 <div class="result" role="status"></div>`
 }
 ${x.part <= 4 ? transcript(x) : ''}`
  if ($('#speed')) $('#speed').onchange = (e) => ($('audio').playbackRate = Number(e.target.value))
  if (dict) {
    $('textarea').maxLength = 2000
    $('[data-do="compare"]').onclick = () => compare(x)
    return
  }
  block.querySelectorAll('[data-choice]').forEach(
    (btn, i) =>
      (btn.onclick = () => {
        const right = i === x.correct
        if (test && right) score++
        state.answers[x.id] = i
        persist()
        block.querySelectorAll('[data-choice]').forEach((b, j) => {
          b.disabled = true
          if (j === x.correct) b.classList.add('yes')
          else if (j === i) b.classList.add('no')
        })
        $('.result').innerHTML =
          `<div class="feedback ${right ? '' : 'miss'}"><b>${right ? 'Chính xác!' : 'Đáp án đúng là ' + 'ABCD'[x.correct] + '.'} ${blind ? x.opts[x.correct] : ''}</b><p>${x.reason}</p></div>
   ${test ? `<button class="btn" data-do="next">${index + 1 === quiz.length ? 'Xem kết quả' : 'Câu tiếp theo'} ${icon('arrow-right')}</button>` : '<button class="outline" data-do="retry">Làm lại</button>'}`
        if (!test) $('[data-do="retry"]').onclick = () => question(x)
        if (blind) block.querySelector('details').open = true
        $('.feedback').scrollIntoView({ block: 'nearest' })
      }),
  )
}
function compare(x) {
  const words = (s) => norm(s.replaceAll("'", '').replaceAll('’', '')).split(' ').filter(Boolean)
  const a = words(x.transcript.replace(/(^|~)[A-D]\. /g, ' ')),
    b = words($('textarea').value)
  const matrix = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0))
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      matrix[i][j] =
        a[i - 1] === b[j - 1] ? matrix[i - 1][j - 1] + 1 : Math.max(matrix[i - 1][j], matrix[i][j - 1])
  let i = a.length,
    j = b.length,
    matched = new Set()
  while (i && j) {
    if (a[i - 1] === b[j - 1]) {
      matched.add(--i)
      j--
    } else if (matrix[i - 1][j] >= matrix[i][j - 1]) i--
    else j--
  }
  $('#comparison').innerHTML =
    `<b>${matched.size}/${a.length} từ khớp đúng thứ tự · ${b.length - matched.size} từ thừa hoặc khác</b><p>${a.map((w, k) => (matched.has(k) ? w : '<mark>' + w + '</mark>')).join(' ')}</p><small>Từ tô vàng cần nghe lại. Dùng chữ cho số và giữ dạng viết tắt như lời thoại.</small>`
}

function flash(x) {
  const id = (x.n - 1) * 6 + card,
    [word, vn] = x.words[card]
  main.innerHTML =
    crumb(9) +
    `<div class="sectionHead compact"><h1>${x.title}</h1>${bookmark(x.id)}</div>
 <article class="deck"><small>THẺ ${card + 1} / 6 · TỪ VỰNG</small>
 <button class="flip" aria-label="Lật thẻ"><b>${word}</b><span>Chạm để xem nghĩa</span></button>
 <button class="outline" data-do="pronounce">${icon('volume-2')} Nghe phát âm</button>
 <button class="outline" data-do="know">${icon('check')} ${state.known.includes(id) ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}</button>
 <div class="next"><a href="#topic/${x.id}/${(card + 5) % 6}">${icon('arrow-left')} Trước</a><span>${x.words.filter((_, i) => state.known.includes(id - card + i)).length}/6 đã thuộc</span><a href="#topic/${x.id}/${(card + 1) % 6}">Tiếp ${icon('arrow-right')}</a></div>
 ${refs(x)}</article>`
  let flipped = false
  $('.flip').onclick = () => {
    flipped = !flipped
    $('.flip span').textContent = flipped ? vn : 'Chạm để xem nghĩa'
    $('.flip').classList.toggle('flipped', flipped)
  }
  $('[data-do="pronounce"]').onclick = () => {
    wordAudio?.pause()
    wordAudio = new Audio('audio/word' + id + '.mp3')
    wordAudio.play()
  }
  $('[data-do="know"]').onclick = () => {
    state.known = state.known.includes(id) ? state.known.filter((i) => i !== id) : [...state.known, id]
    persist()
    flash(x)
  }
}
const mistakes = () => rows.filter((x) => state.answers[x.id] != null && x.correct !== state.answers[x.id])
function practice() {
  main.innerHTML =
    crumb() +
    '<h1>Luyện tập</h1><p>Mỗi lượt tối đa 10 câu. Kết quả gần nhất của từng câu được lưu trên trình duyệt này.</p>' +
    '<div class="modes">' +
    [
      ['all', 'Trộn câu hỏi', rows.length],
      ['errors', 'Luyện lại câu sai', mistakes().length],
      ['dict', 'Chép chính tả', 36],
      ...[1, 2, 3, 4, 5, 6, 7, 8].map((p) => [p, name(p) + ' · ' + sections[p - 1][1], list(p).length]),
    ]
      .map(
        ([id, t, n]) =>
          `<a class="panel" href="${id === 'dict' ? '#part/10' : '#practice/' + id}"><b>${t}</b><small>${n} ${id === 'dict' ? 'bài nghe' : 'câu'}</small>${icon('arrow-right')}</a>`,
      )
      .join('') +
    '</div>'
}
function start() {
  quiz = arg === 'errors' ? mistakes() : arg === 'all' ? [...rows] : list(Number(arg))
  for (let i = quiz.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[quiz[i], quiz[j]] = [quiz[j], quiz[i]]
  }
  quiz = quiz.slice(0, 10)
  score = index = 0
  step()
}
function step() {
  main.innerHTML = `<div class="quiz"><a href="#practice" class="back">${icon('arrow-left')} Luyện tập</a><div class="question"></div></div>`
  if (index < quiz.length) question(quiz[index], false, true)
  else
    $('.question').innerHTML =
      `<h2>${quiz.length ? 'Bạn trả lời đúng ' + score + '/' + quiz.length + ' câu' : 'Chưa có câu sai cần ôn'}</h2>
 <p>Chọn câu để xem lại mẹo và luyện thêm.</p>${quiz.map((x) => entry(x)).join('')}<a class="btn" href="#practice">Chọn lượt mới</a>`
  window.scrollTo(0, 0)
}
function plan() {
  main.innerHTML =
    crumb() +
    `<h1>Lộ trình Complete TOEIC 650+</h1><p>Ôn từng Part trong mỗi kỹ năng. Theo lịch trong khóa học, hãy nhắm khoảng 70–80% đúng trước khi chuyển phần.</p>
 ${[
   [1, 2, 4, 3],
   [5, 6, 7],
 ]
   .map(
     (nums, i) => `<section class="panel plan"><h2>${i ? 'Reading' : 'Listening'}</h2>
 <p>${i ? 'Ưu tiên bài đọc đơn và các cặp văn bản. Luyện tìm người, thời điểm, địa điểm và mục đích trước.' : 'Với Part 3 và 4, tập nhận ra chủ đề, vai trò, địa điểm, mục đích và dữ liệu bảng trước câu suy luận.'}</p>
 ${nums
   .map((p) => {
     const items = list(p),
       [total, right, pct] = rate(items)
     return `<a class="track" href="#part/${p}"><b>${name(p)} · ${title(p)}</b><progress max="${items.length}" value="${total}"></progress><small>${total}/${items.length} đã làm ${total ? '· ' + pct + '% đúng' : ''}</small>${icon('chevron-right')}</a>`
   })
   .join('')}</section>`,
   )
   .join('')}
 <p>Tỷ lệ tính theo lần trả lời gần nhất của các câu đã làm tại đây. Đây là chỉ báo tự ôn, không quy đổi ra điểm thi.</p>
 <div class="refs">${link(course + 'learn/', 'Lịch học gốc trên STUDY4')}</div>`
}
function sourcesPage() {
  main.innerHTML =
    crumb() +
    `<h1>Nguồn học và cách đối chiếu</h1>
 <div class="panel plan"><h2>Complete TOEIC</h2><p>Đã đối chiếu mục lục trong khóa Complete TOEIC và lịch 650+. Có 786 đường dẫn đến các hoạt động, gồm 160 mục thuộc 7 Part, 108 mục ngữ pháp, 138 mục từ vựng và 380 bài chép chính tả. Sổ tay dựa trên phần chữ hiển thị ở 88 trang lý thuyết (70 mục thuộc Part 1–7 và 18 mục ngữ pháp). Các mục chỉ có bài tập được bổ sung bằng ghi chú tự biên soạn. Phạm vi đối chiếu chưa bao gồm toàn bộ video hoặc nội dung từng đề luyện. Các phần kỹ năng ghi số bài theo mục lục STUDY4. Bài tổng quan được tóm tắt ở đầu mỗi Part. Thẻ từ trong TOEIC Lab được nhóm riêng theo tình huống, độc lập với List 1–23 của STUDY4.</p><p>Ví dụ, bài tập, tranh, lời giải và nội dung chép chính tả được biên soạn riêng. Giọng đọc tổng hợp tiếng Anh. Trang không đồng bộ điểm với khóa học. Các bài riêng trên STUDY4 yêu cầu đăng nhập.</p>
 <div class="refs">${link(course, 'Mục lục công khai')}${link(course + 'learn/', 'Vào khóa của bạn')}${link(vocabUnit, 'Từ vựng TOEIC')}</div>
 <h3>Liên kết bài học thử</h3><div class="refs">${Object.entries({
   2865: 'Từ vựng · List 20',
   2654: 'Tính từ',
   2689: 'Part 3 · Mục đích',
   2728: 'Part 7 · Mục đích',
   5654: 'Dictation · Test 1',
   3143: 'Dictation · Sample Test 7',
 })
   .map(([id, t]) => link(course + 'learn/lessons/' + id + '/first/', t))
   .join('')}</div></div>
 <section class="panel plan"><h2>Bổ sung mục lục (tùy chọn)</h2>
 <p>Trong Chrome, mở rộng các mục của khóa học, bấm Ctrl + S và chọn lưu dạng HTML. Chọn file bên dưới để tìm thêm bài bằng phím /. Trang chỉ lưu tên và đường dẫn bài học STUDY4 trên trình duyệt này.</p>
 <div class="refs"><label class="outline filePick">Chọn tệp HTML<input type="file" accept=".html,.htm" id="importFile"></label><button class="outline" id="forget">Xóa mục lục đã nhập</button></div>
 <p id="importNote" role="status"></p></section>
 <div class="panel plan"><h2>Bài hướng dẫn của STUDY4</h2>${sources.map((url, i) => link(url, ['Quan sát tranh', 'Bẫy hỏi đáp', 'Bắt từ khóa trong hội thoại và bài nói', 'Các bẫy Listening', 'Bẫy hoàn thành câu', 'Bẫy điền đoạn văn', 'Bẫy đọc hiểu', 'Hệ thống ngữ pháp', 'Từ vựng Reading', 'Tự chữa bài nghe', 'Từ vựng Listening', 'Liên từ và giới từ', 'Từ vựng văn phòng', 'Phương pháp Part 5', 'Chiến lược 7 Part'][i])).join('')}</div>`
}
function render() {
  wordAudio?.pause()
  if (finder.open) finder.close()
  const parts = location.hash.slice(1).split('/')
  route = parts[0] || 'home'
  arg = parts[1]
  card = Math.min(5, Math.max(0, parseInt(parts[2]) || 0))
  const x = find(arg)
  if (route === 'topic' || route === 'dict') {
    if (!x || (route === 'dict' && x.part > 4)) route = 'home'
    else {
      state.history = [x.id, ...state.history.filter((v) => v !== x.id)].slice(0, 7)
      persist()
    }
  }
  shell()
  if (route === 'part' && sections[+arg - 1]) part(+arg)
  else if (route === 'topic' || route === 'dict') topic(x, route === 'dict')
  else if (route === 'notes' && /^[1-8]$/.test(arg)) notebook(+arg,parts[2])
  else if (route === 'practice') arg ? start() : practice()
  else if (route === 'plan') plan()
  else if (route === 'saved')
    main.innerHTML =
      crumb() +
      '<h1>Đã lưu</h1><div class="panel plan">' +
      (state.saved.length
        ? state.saved.map((k) => entry(find(k))).join('')
        : '<p>Nhấn biểu tượng dấu trang ở cạnh chủ đề để lưu vào đây.</p><a class="btn" href="#home">Khám phá chủ đề</a>') +
      '</div>'
  else if (route === 'sources') {
    sourcesPage()
    enableImport()
  } else home()
  document.title = (main.querySelector('h1')?.textContent || 'Luyện tập') + ' · TOEIC Lab'
  window.scrollTo(0, 0)
}
document.addEventListener('click', (e) => {
  if (e.target.closest('a') && finder.open) finder.close()
  if (e.target === finder) {
    const r = finder.getBoundingClientRect()
    if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) finder.close()
  }
  const b = e.target.closest('button')
  if (!b) return
  const d = b.dataset
  if (d.do === 'search' || d.query) search(d.query)
  if (d.do === 'theme') {
    state.dark = !state.dark
    persist()
    shell()
  }
  if (d.do === 'close') finder.close()
  if (d.filter) {
    filter = +d.filter
    home()
    $('[data-filter="' + filter + '"]').focus({ preventScroll: true })
  }
  if (d.do === 'next') {
    index++
    step()
  }
  if (d.save) {
    const id = d.save
    state.saved = saved(id) ? state.saved.filter((v) => v !== id) : [id, ...state.saved]
    persist()
    document.querySelectorAll('[data-save="' + id + '"]').forEach((el) => (el.outerHTML = bookmark(id)))
    if (route === 'saved')
      main.innerHTML =
        crumb() +
        '<h1>Đã lưu</h1><div class="panel plan">' +
        (state.saved.map((k) => entry(find(k))).join('') || 'Chưa có mục đã lưu.') +
        '</div>'
  }
})
document.addEventListener('keydown', (e) => {
  if (
    e.key === '/' &&
    !finder.open &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.target.matches('textarea,input:not([type=file])')
  ) {
    e.preventDefault()
    search()
  }
})
window.addEventListener('hashchange', render)
render()

function enableImport() {
  const info = $('#importNote')
  function show() {
    info.textContent = 'Đã nhập ' + (state.links || []).length + ' liên kết.'
  }
  show()
  $('#forget').onclick = () => {
    state.links = []
    persist()
    show()
  }
  $('#importFile').onchange = async (e) => {
    const f = e.target.files[0]
    if (!f) return
    try {
      const template = document.createElement('template')
      template.innerHTML = await f.text()
      const links = new Map()
      template.content.querySelectorAll('a[href]').forEach((a) => {
        const raw = a.getAttribute('href')
        const match = raw.match(
          /^(?:https:\/\/study4\.com)?\/courses\/28\/complete-toeic\/learn\/(units|lessons|activities)\/(\d+\/(?:[a-zA-Z0-9_-]+\/)*)$/,
        )
        const text = a.textContent.replace(/\s+/g, ' ').trim().slice(0, 140)
        if (match && text) links.set(match[0], { text, path: match[2], unit: match[1] === 'units', activity: match[1] === 'activities' })
      })
      if (!links.size) {
        info.textContent =
          'Tệp chưa có liên kết bài học phù hợp. Hãy mở rộng danh sách bài trước khi lưu. Mục lục hiện tại vẫn được giữ.'
        return
      }
      const merged = new Map()
      for (const item of [...(state.links || []), ...links.values()]) {
        merged.set((item.unit ? 'unit:' : item.activity ? 'activity:' : 'lesson:') + item.path, item)
      }
      state.links = [...merged.values()]
      persist()
      show()
    } catch {
      info.textContent = 'Không đọc được tệp này. Hãy chọn tệp HTML của mục lục.'
    }
  }
}
