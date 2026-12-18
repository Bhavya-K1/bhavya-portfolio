const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')

// Keep separate frame ids for the head and one-shot welcome. Advance the
// clock explicitly so a slow display or a hidden tab cannot replay the wave.
async function visit({reduced=false, missing=false, standalone=false}={}) {
  const raf = new Map(), timers = new Map(), dom = new Map(), frames = [], marks = [], faces = []
  let next = 0, visible, now = 0, starts = 0
  function element() {
    return {
      style:{}, attrs:{}, children:[], decode:async()=>{},
      setAttribute(k,v){this.attrs[k]=v},
      addEventListener(k,v){this[k]=v},
      querySelector:selector,
      getBoundingClientRect(){return {left:400,width:400}},
      contains(child){return child===this},
      append(layer){this.children.push(layer);layer.parent=this;starts++},
      remove(){if(this.parent)this.parent.children=this.parent.children.filter(el=>el!==this)},
      getContext(){
        return {clearRect(){},drawImage(image,...args){
          if(image.key==='welcome.png'){
            const [x,y,w,h,dx,dy,dw,dh]=args
            assert.deepEqual([w,h,dx,dy,dw,dh],[384,512,0,160,384,512])
            const index=(x/384)+(y/512)*7
            assert(Number.isInteger(index) && index>=0 && index<49)
            assert(this.globalAlpha>0&&this.globalAlpha<=1)
            frames.push(index)
          }else if(image.key==='hi.png'){
            const [x,y,w,h]=args
            assert(x>440 && y>=0 && x+w<=672 && y+h<=225)
            marks.push(now)
          }else if(args.length===8)faces.push(args[0]/400+args[1]/400*8)
        }}
      }
    }
  }
  function selector(k){if(!dom.has(k))dom.set(k,element());return dom.get(k)}
  const document=Object.assign(element(),{documentElement:element(),createElement:element,hidden:false})
  const window=element()
  const assets=['welcome.png','hi.png','alpha.png','turns.jpg']
  const motionPreference={matches:reduced,addEventListener(type,listener){this[type]=listener}}
  function setReduced(value){motionPreference.matches=value;motionPreference.change()}
  const context=vm.createContext({
    document,window,innerWidth:1200,matchMedia:()=>motionPreference,
    requestAnimationFrame:fn=>{raf.set(++next,fn);return next},
    cancelAnimationFrame:n=>raf.delete(n),
    setTimeout:fn=>{timers.set(++next,fn);return next},clearTimeout:id=>timers.delete(id),
    IntersectionObserver:window.IntersectionObserver=class{
      constructor(fn){visible=state=>fn([{isIntersecting:state}])} observe(){}
    },
    Image:class{
      async decode(){
        this.key=standalone?assets.find(k=>this.src.split(',')[1]===fs.readFileSync('docs/'+k).toString('base64')):this.src
        assert(assets.includes(this.key))
        if(missing&&this.key==='welcome.png')throw new Error('test missing asset')
      }
    }
  })
  const html=fs.readFileSync(standalone?'Motion-portfolio.html':'docs/index.html','utf8')
  if (!standalone) assert(html.includes('src="welcome.js"') && html.indexOf('src="welcome.js"')<html.indexOf('src="motion.js"'))
  const scripts=standalone?[...html.matchAll(/<script>([^]*?)<\/script>/g)].slice(-2).map(m=>m[1]):['welcome','motion'].map(name=>fs.readFileSync('docs/'+name+'.js','utf8'))
  for (const s of scripts)vm.runInContext(s,context)
  function step(time){
    now=time
    const callbacks=[...raf.values()];raf.clear()
    for(const fn of callbacks)fn(now)
  }
  const ready=()=>new Promise(resolve=>setImmediate(resolve))
  visible(true)
  await ready()
  return {avatar:selector('#avatar'),setReduced,document,window,frames,marks,faces,step,ready,visible,
    get starts(){return starts}, get running(){return raf.size}, get timers(){return timers.size}}
}

module.exports=async function testIntro(){
  for(const standalone of fs.existsSync('Motion-portfolio.html')?[false,true]:[false]){
    const s=await visit({standalone})
    assert.equal(s.starts,1)
    for(let ms=0;ms<2300;ms+=16){
      if(ms===640)s.window.pointermove({clientX:1200,pointerType:'mouse'})
      s.step(ms)
    }
    assert(s.frames.includes(0)&&s.frames.includes(25)&&s.frames.includes(44)&&s.frames.includes(48))
    assert(s.marks.length>60 && s.marks[0]>=320 && s.marks.at(-1)<1750)
    assert.equal(s.avatar.children.length,0)
    for(let t=2304;t<3400;t+=16)s.step(t)
    assert.equal(s.faces.at(-1),40)
    assert.equal(s.running,0)
    s.visible(false);s.visible(true);await s.ready()
    assert.equal(s.starts,1)
    assert.equal(s.timers,1)
  }
  const pause=await visit()
  pause.step(0);pause.step(600);pause.setReduced(true)
  assert.equal(pause.avatar.children.length,0)
  assert.equal(pause.running,0)
  pause.setReduced(false)
  await pause.ready()
  assert.equal(pause.starts,1)
  const tap=await visit()
  tap.step(0);tap.step(880)
  tap.avatar.pointerdown({pointerType:'touch',clientX:600})
  tap.avatar.click({detail:1});tap.step(896)
  assert.equal(tap.avatar.children.length,0)
  assert.equal(tap.faces.at(-1),43)
  for(const opts of [{reduced:true},{missing:true}]){
    const s=await visit(opts)
    if(opts.reduced){
      assert(s.avatar.disabled)
      assert.equal(s.running,0)
      assert.equal(s.timers,0)
      s.setReduced(false)
    }
    await s.ready()
    assert.equal(s.starts,0)
    assert.equal(s.faces.at(-1),20)
    assert.equal(s.timers,1)
  }
  console.log('Passed entrance, smile, one-shot playback, pointer handoff, early tap, reduced motion and fallback.')
}
