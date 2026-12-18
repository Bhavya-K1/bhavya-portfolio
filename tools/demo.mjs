// Make a small looping GIF from the baked poses for README previews.
import {writeFileSync} from 'node:fs'
import {readTexture} from './rgba.mjs'
import {duration,renderGreeting} from './preview.mjs'
const size=336,w=size*2
const poses=new Map()
const histogram=new Map()
const key=(r,g,b)=>((r>>3)<<10)|((g>>3)<<5)|(b>>3)
function sample(id){
  const input=id<44?readTexture('.frames/'+id+'.png',w,w):renderGreeting((id-44)*40)
  const pixels=new Uint16Array(size*size)
  for(let i=0;i<pixels.length;i++){
    const k=Math.floor(i/size)*2*w*4+i%size*8
    let r=0,g=0,b=0
    for(const p of [k,k+4,k+w*4,k+w*4+4]){
      const a=input[p+3]/255
      r+=input[p]*a+255*(1-a)
      g+=input[p+1]*a+250*(1-a)
      b+=input[p+2]*a+245*(1-a)
    }
    // Subtle ordered dithering to avoid banding on skin and metal.
    const cell=(i%4)+4*(Math.floor(i/size)%4)
    const offset=(r===1020 && g===1000 && b===980) ? 0 : ([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][cell]-7.5)*.55
    const biased=v=>Math.max(0,Math.min(255,v/4+offset))
    const idx=key(biased(r),biased(g),biased(b))
    if(!histogram.has(idx))histogram.set(idx,[0,0,0,0,idx])
    const bin=histogram.get(idx)
    bin[0]+=r/4;bin[1]+=g/4;bin[2]+=b/4;bin[3]++
    pixels[i]=idx
  }
  poses.set(id,pixels)
}
const end=44+Math.ceil(duration/40)
for(let i=0;i<end;i++)sample(i)
function box(bins){
  let score=0,axis=0
  const total=bins.reduce((s,c)=>s+c[3],0)
  for(let j=0;j<3;j++){
    const a=bins.map(c=>c[j]), range=Math.max(...a)-Math.min(...a)
    const importance=range*Math.pow(total,.28)
    if(importance>score){score=importance;axis=j}
  }
  return {bins,axis,score,total}
}
const colors=Array.from(histogram.values())
for(const c of colors)for(let j=0;j<3;j++)c[j]/=c[3]
const boxes=[box(colors)]
while(boxes.length<256){
  boxes.sort((a,b)=>a.score-b.score)
  const {bins,axis,total}=boxes.pop()
  bins.sort((a,b)=>a[axis]-b[axis])
  let i=0,sum=0
  while(sum<total/2 && i<bins.length-1)sum+=bins[i++][3]
  boxes.push(box(bins.slice(0,i)),box(bins.slice(i)))
}
const palette=[],mapping=new Uint8Array(32768)
boxes.forEach(({bins,total},i)=>{
  for(const c of bins)mapping[c[4]]=i
  for(let j=0;j<3;j++)palette.push(Math.round(bins.reduce((s,c)=>s+c[j]*c[3],0)/total))
})
function compress(pixels){
  const dict=new Map(), data=[]
  let bits=9,code=258,carry=0,used=0
  function emit(v){
    carry|=v<<used
    used+=bits
    while(used>=8){data.push(carry&255);carry>>>=8;used-=8}
  }
  emit(256)
  let prev=mapping[pixels[0]]
  for(let i=1;i<pixels.length;i++){
    const v=mapping[pixels[i]],pair=prev*256+v
    if(dict.has(pair)){prev=dict.get(pair);continue}
    emit(prev)
    if(code===1<<bits && bits<12)bits++
    if(code<4096)dict.set(pair,code++)
    else {emit(256);dict.clear();bits=9;code=258}
    prev=v
  }
  emit(prev);emit(257)
  if(used)data.push(carry&255)
  const out=[8]
  for(let i=0;i<data.length;i+=255){
    const section=data.slice(i,i+255)
    out.push(section.length,...section)
  }
  return Buffer.from([...out,0])
}
const le=n=>[n&255,n>>8]
const output=[Buffer.from('GIF89a'),Buffer.from([...le(size),...le(size),247,0,0,...palette,33,255,11]),Buffer.from('NETSCAPE2.0'),Buffer.from([3,1,0,0,0])]
// Keep the previous frame wherever the palette indices are identical.
let last
function frame(i,delay){
  const pixels=poses.get(i)
  let x0=size,y0=size,x1=-1,y1=-1
  for(let k=0;k<pixels.length;k++){
    if(last && mapping[pixels[k]]===mapping[last[k]])continue
    const x=k%size,y=Math.floor(k/size)
    x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)
  }
  if(x1<0)x0=y0=x1=y1=0
  const width=x1-x0+1,height=y1-y0+1
  const patch=new Uint16Array(width*height)
  for(let y=0;y<height;y++){
    const offset=(y+y0)*size+x0
    patch.set(pixels.subarray(offset,offset+width),y*width)
  }
  output.push(Buffer.from([33,249,4,4,...le(delay),0,0,44,...le(x0),...le(y0),...le(width),...le(height),0]),compress(patch))
  last=pixels
}
function sweep(from,to,steps){
  for(let n=1;n<steps;n++)frame(Math.round(from+(to-from)*(.5-.5*Math.cos(Math.PI*n/steps))),3)
  frame(to,42)
}
for(let i=44;i<end;i++)frame(i,4)
frame(20,24);frame(41,5);frame(42,8);frame(41,5);frame(20,28)
sweep(20,0,17);sweep(0,40,29);sweep(40,20,22);frame(43,25);frame(20,18)
output.push(Buffer.from([59]))
writeFileSync('portrait.gif',Buffer.concat(output))
