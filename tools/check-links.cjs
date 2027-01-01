const fs = require('node:fs')
const assert = require('node:assert/strict')
const app = fs.readFileSync('app.js','utf8')
const read = n => fs.readFileSync(n+'.js','utf8')
const {study4,rows,results,refs,courseTools} = new Function([
  read('lessons'),read('study4'),
  'const icons={},main={addEventListener(){}}',
  app.slice(app.indexOf('const all ='),app.indexOf('const storage =')),
  app.slice(app.indexOf('const unitUrl'),app.indexOf('function topic(')),
  'return {study4,rows,results:q=>sourceResults(norm(q)),refs,courseTools}'
].join('\n'))()
const links = [...Object.values(study4.byTopic).flat(), ...study4.tests.flatMap(x=>x.links), ...study4.lists.flatMap(x=>x.links)]
assert.equal(links.length,786)
assert.equal(new Set(links.map(x=>x.id)).size,786)
assert.equal(rows.length,96)
for(const x of rows) {
  const html=refs(x)
  for(const l of study4.byTopic[x.id]) assert(html.includes('/activities/'+l.id+'/'),x.id)
}
for(let p=1;p<=10;p++) assert(courseTools(p).includes('/units/'+study4.units[p]+'/'))
for(const [q,id] of Object.entries({'Sample Test 7 Part 3':9639,'Collection 4 Test 10':23325,'Practice Set Test 45 Part 4':7292,'List 20':6898,'List 23 nghe chinh ta':6921,'used to':7591,'mao tu':7710,'who':7317,'Part 7':9838,'Grammar':6473})) {
  assert(results(q).includes('/activities/'+id+'/'),q)
}
console.log('786 unique activities · 96 topics · 10 sections · 10 search checks OK')
const {notes,lectureIds,matchNotes,notesFor}=new Function([
  read('lessons'),read('study4'),read('notes'),
  'const icons={}',
  app.slice(app.indexOf('const all ='),app.indexOf('const storage =')),
  app.slice(app.indexOf('const noteUrl='),app.indexOf('function search(')),
  'return {notes,lectureIds,matchNotes,notesFor}'
].join('\n'))()
assert.equal(notes.length,124)
for (const n of notes) {
  assert(n.title && n.rule && n.example && n.why && n.source,n.key)
  assert(lectureIds[n.p].includes(n.source.id),n.key)
  assert(n.p<=7 && n.key===n.p+'.1'||rows.some(x=>x.id===n.key))
}
assert.deepEqual(new Set(notes.map(n=>n.source.id)),new Set(Object.values(lectureIds).flat()))
assert.equal(new Set(notes.map(n=>n.source.id)).size,88)
for(const x of rows)assert(notesFor(x.id).length,x.id)
for(const [q,word] of Object.entries({'giao hang':'Giao hàng','by until':'By, until','nhan su':'Nhân sự','stop doing':'Stop, remember','mao tu':'Mạo từ','why don t we':'Why don’t we'})) assert(matchNotes(q).includes(word),q)
console.log('124 notes · 88 mapped theory pages · all 96 topics covered · 6 note searches OK')
