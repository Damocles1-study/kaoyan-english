/* 原创短文。只加载本篇词卡，复用新版的分区与阅读错因组件。 */
(() => {
  'use strict'
  const words = {
    spot: {
      pos:'n.', meaning:'斑点，污点', note:'a small mark on a surface',
      example:'A dark spot appeared near the top of the image.',
      context:'dark 指颜色。后面的 the spot 回指第一张照片上的黑点。',
      contrast:'作动词时可以是「发现」。I spotted a dark spot. 我发现了一个黑点。',
      family:'a blind spot 盲区 · a bright spot 亮点'
    },
    shot: {
      pos:'n.', meaning:'一次拍摄，一张照片', note:'a photograph taken with a camera',
      example:'She decided to try one more shot.',
      context:'前一句的 took a picture 提醒我们，她拿着的是相机。one more shot 就是再拍一张。',
      contrast:'give it a shot 常指试一试。这里说的是具体的拍摄动作。',
      family:'take a shot 拍一张 · a close-up shot 特写'
    },
    frame: {
      pos:'n.', meaning:'画面，取景范围', note:'the area captured in a single picture',
      example:'The spot stayed in exactly the same place in the frame.',
      context:'卡片向左移了，黑点在照片里的位置却没变。这里的参照物是相机拍到的整幅画面。',
      contrast:'a picture frame 是装照片的相框。这里没有实体相框。',
      family:'in the frame 在画面里 · out of frame 在画面外'
    },
    disappear: {
      pos:'v.', meaning:'消失，看不见', note:'to go out of sight',
      example:'Only after she cleaned the lens did it disappear.',
      context:'only after 引出的时间状语放在句首，主句用部分倒装。it 回指那个黑点。',
      contrast:'did 用来构成倒装，后面保留动词原形。别把 it 读成 the lens。',
      family:'appear 出现 · disappearance 消失'
    }
  }
  const panel=document.getElementById('panel')
  const mobile=window.matchMedia('(max-width: 900px)')
  const tokens=[...document.querySelectorAll('.tk')]
  let activeWord=null
  function element(tag,cls,text) {
    const e=document.createElement(tag)
    e.className=cls
    if(text!=null)e.textContent=text
    return e
  }
  function closeCard(){
    panel.classList.remove('open')
    if(activeWord)activeWord.focus({preventScroll:true})
  }
  function showCard(token) {
    activeWord=token
    const key=token.dataset.w, data=words[key]
    tokens.forEach(t=>t.classList.toggle('active',t===token))
    const close=element('button','close','收起')
    close.addEventListener('click',closeCard)
    const card=element('div','wcard'), title=element('div','head')
    title.append(element('span','w',key),element('span','pos',data.pos))
    card.append(title,element('div','cn',data.meaning),element('div','en-def',data.note))
    for(const [label,field] of [['原句','example'],['语境','context'],['搭配','family'],['易混','contrast']]) {
      const row=element('div','row')
      row.append(element('b','',label),data[field])
      card.append(row)
    }
    const jump=element('div','jump')
    for(const t of tokens) {
      if(t===token) continue
      const a=element('a','',t.dataset.w)
      a.href='#'+t.id
      jump.append(a)
    }
    card.append(jump)
    panel.replaceChildren(close,card)
    panel.classList.add('open')
    panel.scrollTop=0
  }
  tokens.forEach(t=>t.addEventListener('click',()=>showCard(t)))
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && panel.classList.contains('open'))closeCard()})
  document.addEventListener('click',e=>{
    if(mobile.matches && !e.target.closest('#panel,.tk,a[href^="#"]'))panel.classList.remove('open')
  })

  const paragraphs=[...document.querySelectorAll('.para')]
  const translate=document.getElementById('translate')
  function setTranslation(p,on){
    p.classList.toggle('showzh',on)
    p.querySelector('.zbtn').setAttribute('aria-expanded',String(on))
    const all=paragraphs.every(item=>item.classList.contains('showzh'))
    translate.setAttribute('aria-pressed',String(all))
    translate.textContent=all?'收起全部译文':'展开全部译文'
  }
  paragraphs.forEach(p=>p.querySelector('.zbtn').onclick=()=>setTranslation(p,!p.classList.contains('showzh')))
  translate.onclick=()=>{
    const expand=translate.getAttribute('aria-pressed')!=='true'
    paragraphs.forEach(p=>setTranslation(p,expand))
  }

  // 读写独立会话键。禁止存储时，仍可在当前页面内作答。
  const key='eng_demo_choices_v1'
  let choices={}
  try {
    const stored=JSON.parse(sessionStorage.getItem(key))
    if(stored && typeof stored==='object' && !Array.isArray(stored))choices=stored
  } catch {}
  function save(){
    try {sessionStorage.setItem(key,JSON.stringify(choices))} catch {}
  }
  const questions=[...document.querySelectorAll('.q')]
  const letter=n=>'ABCD'[n]
  const statements=['The spot stayed in exactly the same place in the frame.','Change one thing at a time.']
  function render() {
    const list=document.getElementById('review-list')
    const counts=new Map()
    let n=0, correct=0
    list.replaceChildren()
    questions.forEach((q,i)=>{
      const answer=Number(q.dataset.ans), choice=choices[q.id]
      const done=Number.isInteger(choice) && choice>=0 && choice<4
      q.classList.toggle('done',done)
      if(done)n++
      if(done && choice===answer)correct++
      q.querySelectorAll('.opt').forEach((btn,j)=>{
        btn.classList.toggle('right',done && j===answer)
        btn.classList.toggle('wrong',done && j===choice && choice!==answer)
        btn.disabled=done
        btn.setAttribute('aria-pressed',String(done && j===choice))
      })
      const tags=[...q.querySelectorAll('.fa-tag.on')].map(b=>b.dataset.t)
      tags.forEach(t=>counts.set(t,(counts.get(t)||0)+1))
      const row=element('li','')
      const link=element('a','','第 '+(i+1)+' 题')
      link.href='#'+q.id
      const result=!done?'未作答':choice===answer?'选了 '+letter(choice)+'，答对了':'选了 '+letter(choice)+'，答案是 '+letter(answer)
      row.append(link,'　'+result)
      if(done){
        const ref=element('a','','重读第 '+(i+1)+' 段')
        ref.href='#p'+(i+1)
        row.append(element('small','sentence',statements[i]),ref)
      }
      if(tags.length)row.append(element('em','','　'+tags.join(' · ')))
      list.append(row)
    })
    document.getElementById('summary').textContent='已答 '+n+' / '+questions.length+'　答对 '+correct+' 题　·　重做时保留已标记的错因'
    const reasons=document.getElementById('reasons')
    reasons.replaceChildren()
    if(!counts.size)reasons.textContent='答完题后，可以在解析下方标记自己犹豫的地方。'
    counts.forEach((count,t)=>reasons.append(element('span','',t+' × '+count)))
  }
  questions.forEach(q=>{
    q.querySelectorAll('.opt').forEach((btn,j)=>btn.addEventListener('click',()=>{
      if(q.classList.contains('done'))return
      choices[q.id]=j
      save()
      render()
    }))
    q.addEventListener('click',e=>{if(e.target.matches('.fa-tag'))render()})
  })
  document.querySelector('.reset').onclick=()=>{
    choices={}
    save()
    render()
    location.hash='q1'
  }
  render()
})()
