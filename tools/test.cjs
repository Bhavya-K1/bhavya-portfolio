// Deterministic DOM and timer doubles exercise the shipping scripts offline.
const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict')
const script = name => fs.readFileSync('docs/'+name+'.js','utf8')
const dom={}, events={}, timers=new Map(), rendered=[]
let blends=0,frame, now=0, counter=0
function element(tag){
  return {
    tag, children:[], attrs:{}, style:{},
    classList:{toggle(name,active){this[name]=active}},
    removeAttribute(key){delete this.attrs[key]},
    append(node){this.children.push(node);this.lastChild=node},
    replaceChildren(){this.children=[]},
    setAttribute(key,value){this.attrs[key]=value},
    addEventListener(name,fn){events[name]=fn},
    querySelector:key=>get(key),
    cloneNode:()=>element(tag),
    getBoundingClientRect(){return {left:400,width:400}},
    contains(node){return this===node},
    getContext(){
      return {
        globalAlpha:1,
        clearRect(x,y,w,h){assert.deepEqual([x,y,w,h],[136,32,400,400])},
        drawImage(img,...args) {
          if(args.length!==8)return
          const [x,y,w,h,dx,dy,dw,dh]=args
          assert.deepEqual([w,h,dx,dy,dw,dh],[400,400,136,32,400,400])
          const index=(x/400)+(y/400)*8
          assert(Number.isInteger(index) && index>=0 && index<44)
          if(this.globalAlpha>0&&this.globalAlpha<1)blends++
          rendered.push(index)
        }
      }
    },
    showModal(){this.open=true},close(){this.open=false}
  }
}
function get(key){return dom[key]??=element(key)}
const poster=get('img')
poster.src='portrait.png'
poster.decode=async()=>{}
const navLinks=['#about','#work','#career'].map((hash,i)=>{
  get(hash).getBoundingClientRect=()=>({top:800+i*800-document.scrollY})
  return Object.assign(element('a'),{hash})
})
const document={
  scrollY:0,innerHeight:700,
  querySelector:get,querySelectorAll:key=>key==='nav a'?navLinks:[get(key)],createElement:element,
  documentElement:element('html'),addEventListener:(event,fn)=>events[event]=fn
}
document.documentElement.dataset={}
document.documentElement.scrollHeight=3200
const context=vm.createContext({
  document,window:document,innerWidth:1200,
  Image:class{ async decode(){assert(fs.existsSync('docs/'+this.src))} },
  matchMedia:()=>({matches:false,addEventListener(){}}),
  requestAnimationFrame:fn=>{frame=fn;return 1},cancelAnimationFrame:()=>frame=null,
  setTimeout(fn,ms){timers.set(++counter,{fn,ms});return counter},
  clearTimeout:id=>timers.delete(id)
})
function settle(){
  for(let i=0;frame&&i<150;i++){
    const f=frame
    frame=null
    f(now+=1000/60)
  }
  assert(!frame)
  return rendered.at(-1)
}
function timeout(){
  const [key,item]=[...timers][0]
  timers.delete(key)
  item.fn()
  return settle()
}
function aim(clientX){
  events.pointermove({clientX,pointerType:'mouse'})
  return settle()
}
async function verify(){
  const html=fs.readFileSync('docs/index.html','utf8')
  const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size)
  for(const [,path] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    if(path.startsWith('#')) assert(ids.includes(path.slice(1)),path)
    else if (path.startsWith('https:')) assert(['www.linkedin.com','github.com','bhavya-k1.github.io'].includes(new URL(path).hostname),path)
    else assert(fs.existsSync('docs/'+path),path)
  }
  const og=[...html.matchAll(/<meta property="og:image" content="https:\/\/bhavya-k1\.github\.io\/bhavya-portfolio\/([^"]+)"/g)]
  assert.equal(og.length,1)
  assert(fs.existsSync('docs/'+og[0][1]))
  assert(html.includes('name="twitter:card" content="summary_large_image"'))
  assert(!html.includes('caption') && !script('motion').includes('Move your cursor'))
  assert(html.includes('https://github.com/Bhavya-K1') && html.includes('https://www.linkedin.com/in/bhavya-ke/'))
  const resumeLinks = markup => [...markup.matchAll(/<a [^>]*href="Bhavya-Resume.pdf"[^>]*>.*?<\/a>/g)]
  const standalone=fs.existsSync('Motion-portfolio.html') ? fs.readFileSync('Motion-portfolio.html','utf8') : null
  for (const markup of [html,standalone].filter(Boolean)) {
    assert.match(markup, />Oracle projects<\/h3>\s*<div id="company-projects"[^>]*><\/div>\s*<h3[^>]*>Capstone &amp; product concepts<\/h3>\s*<div id="projects">/)
    assert(!markup.includes('id="motion"'))
    assert.equal(resumeLinks(markup.split('id="about"')[0]).length,0)
    for(const block of [markup.split('id="about"')[1].split('</section>')[0], markup.split('<footer>')[1].split('</footer>')[0]]){
      assert.equal(resumeLinks(block).length,1)
      assert.match(block,/LinkedIn[^]*?GitHub[^]*?Résumé/)
    }
    const links=resumeLinks(markup)
    assert.equal(links.length,2)
    for (const [link] of links) {
      assert(link.includes('target="_blank" rel="noopener noreferrer"'))
      assert(!link.includes('download='))
      assert(link.includes('>Résumé <svg') && link.includes('<use href="#arrow"'))
    }
  }
  const pdf=fs.readFileSync('docs/Bhavya-Resume.pdf')
  assert.equal(pdf.subarray(0,5).toString(),'%PDF-')
  if (standalone) {
    const embed=[...standalone.matchAll(/<script>([^]*?)<\/script>/g)].find(m=>m[1].includes('URL.createObjectURL'))[1]
    const anchors=[{},{}]
    vm.runInNewContext(embed,{File:require('node:buffer').File,atob,URL,document:{
      querySelectorAll(selector){assert.equal(selector,'a[href="Bhavya-Resume.pdf"]');return anchors}
    }})
    assert.equal(anchors[0].href,anchors[1].href)
    const blob=require('node:buffer').resolveObjectURL(anchors[0].href)
    assert.equal(blob.type,'application/pdf')
    assert(pdf.equals(Buffer.from(await blob.arrayBuffer())))
    URL.revokeObjectURL(anchors[0].href)
  }
  console.log('Passed résumé links, new-tab targets and exact offline PDF contents.')
  const order=['about','work','career']
  assert.deepEqual([...html.matchAll(/<section[^>]* id="([^"]+)"/g)].map(m=>m[1]),order)
  const nav=html.match(/<nav[^>]*>(.+?)<\/nav>/)[1]
  assert.deepEqual([...nav.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]),order)
  const alpha=fs.readFileSync('docs/alpha.png')
  assert.equal(alpha.readUInt32BE(16),3200)
  assert.equal(alpha.readUInt32BE(20),2400)
  const jpg=fs.readFileSync('docs/turns.jpg')
  assert.equal(jpg.readUInt16BE(0),0xffd8)
  const header=jpg.indexOf(Buffer.from([255,192]))
  assert(header>0)
  assert.equal(jpg.readUInt16BE(header+5),2400)
  assert.equal(jpg.readUInt16BE(header+7),3200)
  const {portrait}=await import('./portrait.mjs')
  const desk=portrait().subarray(480*672*4)
  const hashes=new Set()
  for(let i=0;i<44;i++){
    const pixels=i<=40?portrait((i-20)/20):portrait(0,i===41?.51:i===42?1:0,i===43)
    assert(Buffer.from(pixels.subarray(480*672*4)).equals(Buffer.from(desk)),'Laptop moved at '+i)
    hashes.add(require('node:crypto').createHash('sha256').update(pixels).digest('hex'))
  }
  assert.equal(hashes.size,44)
  const initialTheme=html.match(/<html[^>]*data-theme="([^"]+)"/)[1]
  const initScript=html.match(/<script>([^]*?)<\/script>/)[1]
  const storage=new Map()
  context.localStorage={getItem:key=>storage.get(key)??null,setItem:(k,v)=>storage.set(k,v)}
  function loadTheme(){
    document.documentElement.dataset.theme=initialTheme
    vm.runInContext(initScript,context)
    return document.documentElement.dataset.theme
  }
  assert.equal(loadTheme(),'dark')
  storage.set('bhavya-theme','light')
  assert.equal(loadTheme(),'light')
  storage.clear()
  const available=context.localStorage
  context.localStorage={getItem(){throw Error('Storage blocked')}}
  assert.equal(loadTheme(),'dark')
  context.localStorage=available
  for(const name of ['content','app','motion'])vm.runInContext(script(name),context)
  await new Promise(resolve=>setImmediate(resolve))
  const roles=vm.runInContext('profile.career',context)
  assert.equal(get('.impact').children.length,4)
  assert.equal(get('#bio').children.length,5)
  assert(get('#intro').textContent.includes('5+ years in healthcare technology'))
  assert.match(get('#intro').textContent,/Since October 2025.*Product Owner/)
  assert.equal(get('#seeking').textContent,vm.runInContext('profile.seeking',context))
  assert.equal(get('#credentials').children.length,2)
  const [certificate,degree]=get('#credentials').children
  assert.match(certificate.children[0].children[0].textContent,/BITSoM/)
  assert.match(certificate.children[1].textContent,/Generative & Agentic AI/)
  assert.match(degree.children[0].children[0].textContent,/Christ/)
  assert.match(degree.children[1].textContent,/Computer Science and Engineering/)
  assert.match(html,/<details id="early-career">/)
  assert.equal(get('#early-career').hidden,false)
  assert.equal(get('#timeline').children.length,3)
  assert.equal(get('#internships').children.length,4)
  const entries=[...get('#timeline').children,...get('#internships').children]
  assert.equal(entries.length,roles.length)
  for (const [i,job] of roles.entries()) {
    const [meta,role,body]=entries[i].children
    assert.equal(meta.children[0].textContent,job.company)
    assert.equal(meta.children[1].textContent,job.period)
    assert.equal(role.textContent,job.role)
    assert.equal(body.textContent,job.summary)
  }
  assert.equal(aim(0),0)
  assert.equal(aim(600),20)
  assert.equal(aim(1200),40)
  assert(rendered.some(i=>i>20 && i<40));assert(blends>0)
  assert.equal(timeout(),20)
  assert.equal(timeout(),41);assert.equal(timeout(),42)
  assert.equal(timeout(),41);assert.equal(timeout(),20)
  events.click({detail:0})
  assert.equal(settle(),43);assert.equal(timeout(),20)
  events.keydown({key:'ArrowRight',preventDefault(){}})
  assert.equal(settle(),40)
  events.pointermove({pointerType:'touch',target:get('#avatar'),clientX:400})
  assert.equal(settle(),0)
  events.pointerdown({pointerType:'touch',clientX:799})
  events.click({detail:1})
  assert.equal(settle(),40)
  events.pointerleave()
  assert.equal(settle(),20)
  console.log('Passed 44 poses, cursor tracking, idle return, blink, wink, keyboard and touch.')
  const ideas=vm.runInContext('profile.thinking',context)
  assert(html.includes('How I think') && !html.includes('What I’m exploring'))
  assert(!html.includes('</span>.</em>')&&!html.includes('<i>.</i>'))
  assert.equal(get('#shortcuts').children.length,3)
  for(const [i,button] of get('#shortcuts').children.entries()){
    button.onclick()
    assert(get('dialog').open)
    const nodes=get('article').children
    assert.equal(nodes.find(el=>el.tag==='h2').textContent,ideas[i].question)
    assert.equal(nodes.find(el=>el.tag==='p').textContent,ideas[i].example)
    get('#close').onclick()
  }
  for(const [y,index] of [[0,-1],[80,-1],[724,0],[1524,1],[2324,2],[0,-1]]){
    document.scrollY=y
    events.scroll()
    assert.equal(get('header').classList.floating,y>24)
    navLinks.forEach((link,i)=>assert.equal(link.attrs['aria-current'],i===index?'location':undefined))
  }
  console.log('Passed floating navigation, section highlighting and How I think dialogs.')
  function checkSkills(section,skills){
    const [heading,list,toggle]=section.children
    assert.equal(heading.textContent,'Key skills')
    const visible=()=>list.children.filter(item=>!item.hidden).map(item=>item.textContent)
    const all=Array.from(skills)
    assert.deepEqual(visible(),all.slice(0,5))
    if(all.length<=5) return assert(!toggle)
    assert.equal(toggle.attrs['aria-expanded'],'false')
    toggle.onclick()
    assert.equal(toggle.attrs['aria-expanded'],'true')
    assert.deepEqual(visible(),all)
    toggle.onclick()
    assert.deepEqual(visible(),all.slice(0,5))
  }
  const companyProjects=vm.runInContext('profile.companyProjects',context)
  const rows=get('#company-projects').children
  assert.equal(rows.length,5)
  assert(companyProjects[0].ownership && rows[0].open && rows.slice(1).every(el=>!el.open))
  for(const [index,project] of companyProjects.entries()){
    const row=rows[index]
    assert.equal(row.tag,'details')
    const [summary,body]=row.children
    assert.equal(summary.tag,'summary')
    assert.deepEqual(summary.children.map(el=>el.textContent),[project.name,project.summary,project.period])
    assert.equal(body.children[0].textContent,project.detail)
    assert.deepEqual(body.children[2].children.map(el=>el.textContent),Array.from(project.contributions))
    if (project.ownership) {
      assert.equal(body.children[3].textContent,'How I led release planning')
      assert.equal(body.children[4].textContent,project.leadership)
      assert.equal(body.children[5].textContent,'How I’d measure success')
      assert.equal(body.children[6].textContent,project.measure)
    }
    checkSkills(body.lastChild,project.skills)
    assert(row.children.every(node=>!node.innerHTML))
  }
  console.log('Passed featured Product Owner case, proposed measures, four engineering projects and skills.')
  assert.equal(get('#projects').children.length,3)
  const projects=vm.runInContext('profile.projects',context)
  for(const [i,card] of get('#projects').children.entries()){
      card.onclick()
      assert(get('dialog').open)
      const children=get('article').children
      const project=projects[i]
      checkSkills(children.at(-1),project.skills)
      if(project.name==='Sehat AI'){
        assert(project.discovery && project.sections.length>=2)
        for(const text of [project.discovery,...project.sections.flat(),project.measure]){
          assert(children.some(item=>item.textContent===text))
        }
      }
      const choices=children.find(e=>e.tag==='div')
      assert.equal(choices.children.length,2)
      for(const choice of choices.children){
        choice.onclick()
        assert(children.find(e=>e.id==='response').textContent)
        assert.equal(choice.attrs['aria-pressed'],'true')
      }
      get('#close').onclick()
      assert(!get('dialog').open)
  }
  get('.contact').onclick()
  assert(get('article').lastChild.href.startsWith('mailto:'))
  for (const next of ['light','dark']) {
    assert.equal(get('#theme').attrs['aria-label'],'Switch to '+next+' theme')
    assert.equal(get('#theme use').attrs.href,next==='light'?'#sun':'#moon')
    get('#theme').onclick()
    assert.equal(document.documentElement.dataset.theme,next)
    assert.equal(storage.get('bhavya-theme'),next)
    assert.equal(loadTheme(),next)
  }
  console.log('Passed portfolio navigation targets, project dialogs, choices, contact link and theme.')
  await testEditor()
  await require('./test-intro.cjs')()
}
verify().catch(error=>{console.error(error);process.exitCode=1})
async function testEditor(){
 const nodes={};
 function make(){return {children:[],append(n){this.children.push(n);this.lastChild=n},replaceChildren(){this.children=[]},addEventListener(){}}}
 let saved;
 const editor={document:{querySelector:s=>nodes[s]??=make(),createElement:make},window:{showSaveFilePicker:async()=>({name:'content.js',createWritable:async()=>({write:s=>saved=s,close:()=>{}})})}};
 vm.runInNewContext(fs.readFileSync('docs/content.js','utf8')+'\n'+fs.readFileSync('editor.html','utf8').split('<script>')[1].split('</script>')[0],editor);
 const thinking=nodes.main.children.findIndex(el=>el.textContent==='How I think')
 const question=nodes.main.children[thinking+1].children[2].lastChild
 question.value='Updated question';question.oninput()
 const oracle=nodes.main.children.findIndex(el=>el.textContent==='Oracle projects')
 assert(oracle>0)
 const contribution=nodes.main.children[oracle+1].children[4].lastChild
 contribution.value='Edited project';contribution.oninput()
 const skills=nodes.main.children[oracle+1].children[6].lastChild
 skills.value='TypeScript\n\n React.js ';skills.oninput()
 const career=nodes.main.children.findIndex(el=>el.textContent==='Career · most recent first')
 assert(career>0)
 const role=nodes.main.children[career+1].children[1].lastChild
 role.value='Edited role';role.oninput()
 const education=nodes.main.children.findIndex(el=>el.textContent==='Education')
 assert(education>career)
 const certificate=nodes.main.children[education+1].children[2].lastChild
 certificate.value='Edited course';certificate.oninput()
 const name=nodes.main.children[0].lastChild;
 name.value='Sample';name.oninput();await nodes['#save'].onclick();
 assert.equal(vm.runInNewContext(saved+'profile.name'),'Sample');
 assert.equal(vm.runInNewContext(saved+'profile.education[0].qualification'),'Edited course')
 assert.equal(vm.runInNewContext(saved+'profile.career.filter(job=>job.internship).length'),4)
 assert.equal(vm.runInNewContext(saved+'profile.companyProjects[0].detail'),'Edited project')
 assert.equal(vm.runInNewContext(saved+'profile.companyProjects[0].skills.join(",")'),'TypeScript,React.js')
 assert.equal(vm.runInNewContext(saved+'profile.projects[0].period'),'Jan 2026 – Jun 2026')
 assert.equal(vm.runInNewContext(saved+'profile.projects.length'),3);
 assert.equal(vm.runInNewContext(saved+'profile.thinking[0].question'),'Updated question')
 assert.equal(vm.runInNewContext(saved+'profile.career[0].role'),'Edited role')
 console.log('Career, section order and editor save and reload passed.');
}
