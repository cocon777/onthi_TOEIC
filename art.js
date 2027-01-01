const drawings = [
  '<path fill="#84bbfc" d="M9 31h19l6-11h29l6 11h18v45H9z"/><rect x="11" y="27" width="15" height="5" rx="2" fill="#435ca8"/><path d="M10 39h76v27H10" fill="#467ef1"/><circle cx="49" cy="53" r="20" fill="white"/><circle cx="49" cy="53" r="14" fill="#4455a6"/><circle cx="44" cy="48" r="5" fill="#fff" stroke="none"/><path d="M73 36h7" stroke="#fff"/>',
  '<path d="M37 39h34q14 0 14 14v6q0 10-9 13l3 11-18-10H40q-13 0-13-13V49z" fill="#ff9062"/><path d="M20 14h32q14 0 14 14v16q0 11-13 11H33L16 67l3-12Q7 52 7 41V26q0-12 13-12Z" fill="#ffc24a"/><path d="M29 28c0-11 19-10 16 1-2 5-8 4-8 10m0 6v1" stroke-width="5" fill="none"/><path d="M46 63h21" stroke="white"/>',
  '<path d="M9 78q0-24 19-24t23 24" fill="#3fbba0"/><circle cx="30" cy="43" r="14" fill="#ffc390"/><path d="M16 43q-7-18 10-18 10-2 14 1l6 8-13-2-8 7Z" fill="#363264"/><path d="M43 79q0-24 21-24t23 24" fill="#ffc65a"/><circle cx="65" cy="46" r="14" fill="#f7ad79"/><path d="M51 39q10-23 26-7l6 21-8-5-5-13-5 7Z" fill="#453575"/><path fill="white" d="M42 7h26v14H53l-8 6 2-6h-5Z"/><path d="M49 14h12"/>',
  '<path d="m26 53 9 28h14l-7-28" fill="#e75875"/><path d="M14 35h23v24H14q-12-12 0-24" fill="#ffb452"/><path d="M34 35 72 16v61L34 59Z" fill="#fe788b"/><ellipse cx="71" cy="46" rx="10" ry="31" fill="#fff1dc"/><path d="M86 44h6m-9-17 6-5m-6 40 7 5M20 37v18"/>',
  '<path d="M15 12h48l13 13v58H15Z" fill="white"/><path d="M62 12v15h14M26 33h26M26 44h18M26 55h12M26 69h22" fill="none"/><path fill="#ffba49" d="m41 57 33-37 11 10-33 37-15 5Z"/><path fill="#a88cf5" d="m74 20 6-7 12 10-7 7Z"/><path d="m41 57 11 10"/>',
  '<path d="m8 37 39-26 39 26v40H8z" fill="#ee9347"/><path d="M20 58V15h53v42" fill="white"/><path d="M30 27h27M30 36h34M30 45h17"/><path d="M8 37l39 23 39-23v41H8Z" fill="#ffcd52"/><path d="m8 78 32-23q7-6 14 0l32 23Z" fill="#ffdf84"/>',
  '<path d="M11 13h60v18h14v40q0 8-10 8H19q-8 0-8-8Z" fill="#fff"/><path d="M71 32v38q0 9 6 9M21 24h39M21 59h38M21 69h29M46 36h13M46 47h13"/><path fill="#82b4ff" d="M21 33h17v17H21Z"/>',
  '<rect x="29" y="9" width="35" height="34" rx="5" fill="#ffce6c"/><rect x="9" y="44" width="36" height="35" rx="5" fill="#70d9af"/><rect x="46" y="44" width="36" height="35" rx="5" fill="#86baff"/><text x="37" y="34">A</text><text x="19" y="70">B</text><text x="55" y="70">C</text>',
  '<rect x="16" y="16" width="55" height="64" rx="5" fill="#ff829f" transform="rotate(-14 44 48)"/><rect x="27" y="16" width="53" height="64" rx="5" fill="white" transform="rotate(9 54 48)"/><text x="37" y="53">Aa</text><path d="m36 63 26 4"/>',
  '<path d="M10 55V44a37 37 0 0 1 74 0v12h-9V44a28 28 0 0 0-56 0v11Z" fill="#9284fb"/><rect x="8" y="45" width="21" height="34" rx="7" fill="#937ef3"/><rect x="65" y="45" width="21" height="34" rx="7" fill="#937ef3"/><path d="M39 49v14m8-25v34m8-25v16"/>',
]
function draw(i) {
  return `<svg class="art" viewBox="0 0 96 92" aria-hidden="true" stroke="#262448" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="#27254c" font-family="Arial" font-size="23" font-weight="bold">${drawings[i - 1]}</svg>`
}
function scene(n) {
  const body =
    '<circle cx="123" cy="46" r="22" fill="#ffbc87"/><path fill="#353057" d="M101 48q-4-38 30-27l17 11q-21-3-26 5l-7 11Z"/><circle cx="134" cy="44" r="1.6"/><path fill="#7470e8" d="M91 142V94q0-31 30-29 26 0 26 34v43Z"/>'
  const pics = [
    body +
      '<path d="M96 49q-20 21-7 42l15-5V42" fill="#353057"/><path d="m111 82 28 7 25-8v42l-25 7-28-7Z" fill="#ffce5d"/><path d="M100 96l17 12m43 3 7-4" stroke="#ffbc87" stroke-width="12"/>',
    '<path fill="#cb804e" d="M25 119h272v19H25z"/><rect x="72" y="38" width="120" height="76" rx="6" fill="#58638b"/><rect x="78" y="45" width="108" height="61" rx="2" fill="#e9f4ff"/><path d="M91 58h70M91 68h43M91 78h61M91 88h47"/><rect x="57" y="112" width="148" height="8" fill="#aaaacd"/><path d="M245 92q27-5 16 12l-17 5" fill="none"/><path d="M219 82h28v28q0 9-14 9t-14-9Z" fill="#fda43f"/>',
    body +
      '<path d="m139 83 40 17m-71-14 57 13" stroke="#ffbd88" stroke-width="13"/><path d="M165 100h18l8 34h92" fill="none" stroke-width="6"/><rect x="198" y="88" width="72" height="42" fill="#f6b957"/><rect x="203" y="56" width="56" height="32" fill="#ffcd80"/><circle cx="204" cy="144" r="8"/><circle cx="262" cy="144" r="8"/>',
  ]
  return (
    '<svg class="scene" role="img" aria-label="Tranh luyện Part 1" viewBox="0 0 320 160" stroke="#252448" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect width="320" height="160" stroke="none" fill="#e7e3ff"/><path d="M10 150h300" stroke="#b0a6da"/>' +
    pics[n - 2] +
    '</svg>'
  )
}
