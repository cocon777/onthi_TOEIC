// Activity IDs from the visible Complete TOEIC unit indexes. Positive = lesson, negative = exercise.
const study4 = (() => {
  const units = [0,188,189,190,191,192,193,194,187,186,200]
  const byTopic = {}
  const add = (key,id,label) => (byTopic[key] ||= []).push({id: Math.abs(id),label})
  const parts = [
    [],
    [6498,[6499,-7313],[6500,-7314],[6501,-7315],-9832],
    [6502,[6503,-7317],[6504,-7316],[6505,-7318],[6506,-7319],[6507,-7321],[6508,-7320],[6509,-7322],[6510,-7324],[6924,-7323],[6511,-7325],[6512,-7326],-9833],
    [6513,[6514,-7327],[6926,-7624],[6925,-7328],[6515,-7329],[6516,-7330],[6517,-7625],[6518,-7332],[6519,-7331],-7626,-9834],
    [6521,[6522,-7333],[6952,-7334],[6523,-7335],[6525,-7627],[6524,-7336],[6526,-7338],[6527,-7337],[6935,-7362],[6936,-7363],[6937,-7364],[6938,-7365],[6939,-7366],[6940,-7367],-9835],
    [6529,[6922,-7339],[6546,-7340],[6923,-7341],-9689,-9690,-9691,-9692,-7368,-7369,-7383,-7372,-7373,-7379,-7380,-7371,-7375,-7628,-7376,-7377,-7378,-7384,-7374,-7370,-9836],
    [6547,[6548,-7342],[6549,-7343],[6550,-7344],[6551,-7345],[],-9837],
    [6552,[6553,-7381],[6555,-7351],[6554,-7352],[6556,-7630],[6559,-7631],[6558,-7382],[6557,-7353],[6944,-7358],[6945,-7360],[6946,-7356],[6948,-7359],[6949,-7357],[6950,-7361],[],-9838],
    [6473,6474,[6475,9618,-7385],[6477,-7386],[6479,-7387],[6480,-7388],[6481,-7389],7400,[6485,-7391],[6486,-7392],[6487,-7393],[6488,-7390],[6489,-7394],[6492,-7395],[6494,-7396],[6495,-7397],-7398,[6497,-7399]]
  ]
  parts.forEach((part,p)=>part.forEach((ids,i)=>{
    const key = p<8 && i===part.length-1 ? p+'.practice' : p+'.'+(i+1)
    for(const id of [ids].flat()) {
      const label = key.endsWith('practice') ? 'Practice Zone' : p<8 && !i ? 'Tổng quan' :
        id<0 ? 'Trắc nghiệm TOEIC' : id===6475 ? 'Bài giảng 1' : id===9618 ? 'Bài giảng 2' : 'Lý thuyết'
      add(key,id,label)
    }
  }))
  const focused = {
    '3.10':'6927 Văn phòng|6928 Nhân sự|6929 Marketing|6930 Sự kiện và dự án|6931 Cơ sở vật chất|6932 Mua sắm và dịch vụ|6933 Đơn hàng và giao nhận|6934 Nhà ở',
    '6.6':'7346 Email / Letter|7347 Article / Review|7348 Advertisement|7349 Notice / Announcement|7350 Memo',
    '7.15':'7354 Đọc đơn|7355 Đọc ghép',
    '8.3':'7557 Danh từ đếm được / không đếm được|7558 Số nhiều|7559 Tổng hợp số nhiều|7710 Mạo từ a / an|7560 Mạo từ the|7563 Few, less, little, much, many|7561 Không dùng mạo từ|20295 Lượng từ|7562 Tổng hợp mạo từ',
    '8.4':'7564 Lượng từ|7565 Đại từ nhân xưng|7566 Đại từ phản thân|7569 Some, any, no, every|7567 Đại từ sở hữu|7570 Both, all, whole, every, each|7568 This, these, that, those|7571 Another, other, either, neither',
    '8.5':'7572 Too và enough',
    '8.6':'7573 Hiện tại đơn|7574 Hiện tại tiếp diễn|7578 Quá khứ đơn|7575 Hỏi và phủ định ở hiện tại|7579 Hỏi và phủ định ở quá khứ|7588 Tương lai đơn|7576 Hiện tại đơn và tiếp diễn|7580 Quá khứ tiếp diễn|7589 Tương lai tiếp diễn và hoàn thành|7591 Used to|7581 Hiện tại hoàn thành|7590 Will và going to|7592 Tổng hợp các thì|9752 Gấp đôi phụ âm khi thêm ing|7577 Tổng hợp thì hiện tại|7582 Quá khứ hoàn thành|7593 Do, have, be ở hiện tại|7583 Quá khứ đơn và tiếp diễn|7594 Do, have, be trong câu hỏi và phủ định|7598 Khuyết thiếu và nguyên mẫu|7584 Quá khứ đơn và hiện tại hoàn thành|7595 Do, have, be ở quá khứ|7599 Khuyết thiếu ở hiện tại|7585 Hiện tại hoàn thành và hoàn thành tiếp diễn|7600 Khuyết thiếu ở quá khứ|9753 Động từ to be|7586 Quá khứ đơn và hoàn thành|7601 Can / could|9754 Was / were|7596 There is / there are|7602 Must / have to / can|7711 Kể chuyện quá khứ qua tranh|7587 Tổng hợp thì quá khứ|7597 Tổng hợp be, have, do|7603 Should|7604 Động từ khuyết thiếu · Modal verbs',
    '8.7':'7605 Thể bị động · Passive voice|7606 Have something done',
    '8.8':'7609 Make / let',
    '8.9':'7610 Động từ + tân ngữ + to V',
    '8.10':'7611 Gerund và infinitive|7612 Tổng hợp dạng động từ',
    '8.12':'7607 Vị trí trạng từ|9755 Tính từ hay trạng từ|7608 Tổng hợp tính từ và trạng từ',
    '8.13':'7613 Giới từ thời gian|7614 Giới từ địa điểm|7615 Giới từ chỉ hướng|7616 Giới từ khác|7617 Tổng hợp giới từ',
    '8.16':'7618 Điều kiện loại 1|7619 Điều kiện loại 2 và 3|7620 Wish, unless, if only, if not|7621 Tổng hợp câu điều kiện',
    '8.18':'7622 So sánh hơn và nhất với tính từ|7623 So sánh hơn và nhất với trạng từ|9756 Than và then'
  }
  for(const [key,items] of Object.entries(focused)) {
    for(const pair of items.split('|')){
      const i = pair.indexOf(' ')
      add(key,Number(pair.slice(0,i)),pair.slice(i+1))
    }
  }
  const lists = Array.from({length:23},(_,i)=>({
    title:'List '+(i+1),
    links:['Flashcards','Trắc nghiệm','Tìm cặp','Nghe từ','Dịch / Điền từ','Nghe chính tả'].map((label,j)=>({id:6784+i*6+j,label}))
  }))
  const tests = []
  function series(name,first,count,id) {
    for(let i=0;i<count;i++) tests.push({
      title:name+' Test '+(first+i),
      links:Array.from({length:4},(_,j)=>({id:id+i*4+j,label:'Part '+(j+1)}))
    })
  }
  ;[22875,22915,23249,23289].forEach((id,i)=>series('TOEIC LR Collection '+(i+1),1,10,id))
  series('Sample TOEIC',1,2,7305)
  series('Sample TOEIC',3,5,9621)
  series('Sample TOEIC',8,3,7293)
  series('Practice Set',1,10,13610)
  series('Practice Set',11,10,9641)
  series('Practice Set',21,25,7193)
  return {units,byTopic,lists,tests}
})()
