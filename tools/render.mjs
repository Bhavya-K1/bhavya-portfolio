import {deflateSync} from "node:zlib"
import {writeFileSync} from "node:fs"

const bytes=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b}
const crcTable=Array.from({length:256},(_,v)=>{
  for(let k=0;k<8;k++)v=v&1?0xedb88320^(v>>>1):v>>>1
  return v
})
function chunk(id,buffer){
  const data=Buffer.concat([Buffer.from(id),buffer])
  let crc=-1
  for(const b of data)crc=crcTable[(crc^b)&255]^(crc>>>8)
  return Buffer.concat([bytes(buffer.length),data,bytes(~crc)])
}
export function png(path,pixels,w,h=w){
  const rows=Buffer.alloc((w*4+1)*h)
  for(let y=0;y<h;y++){
    const start=y*(w*4+1)
    rows[start]=1
    for(let x=0;x<w*4;x++){
      const k=y*w*4+x
      rows[start+x+1]=pixels[k]-(x<4?0:pixels[k-4])
    }
  }
  writeFileSync(path,Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR',Buffer.concat([bytes(w),bytes(h),Buffer.from([8,6,0,0,0])])),
    chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))
  ]))
}

// Median cut in RGBA preserves soft edges on light and dark
// backgrounds. The wave's many empty pixels share one transparent index.
export function indexedPng(path,pixels,w,h){
  const bins=new Map(), index=new Uint32Array(w*h)
  for(let j=0;j<w*h;j++){
    const k=4*j,a=pixels[k+3]
    if(!a)continue
    const id=1+((pixels[k]>>3)<<14 | (pixels[k+1]>>3)<<9 | (pixels[k+2]>>3)<<4 | a>>4)
    let entry=bins.get(id)
    if(!entry)bins.set(id,entry={id,rgba:[0,0,0,0],count:0})
    index[j]=id
    entry.count++
    for(let d=0;d<4;d++)entry.rgba[d]+=pixels[k+d]
  }
  function group(list){
    const weight=list.reduce((n,e)=>n+e.count,0)
    let score=0,axis=0
    for(let d=0;d<4;d++){
      let lo=255,hi=0
      for(const e of list){
        const v=e.rgba[d]/e.count
        lo=Math.min(v,lo);hi=Math.max(v,hi)
      }
      const range=(hi-lo)*Math.pow(weight,.26)
      if(range>score){axis=d;score=range}
    }
    return {list,weight,score,axis}
  }
  const groups=[group([...bins.values()])]
  while(groups.length<255){
    groups.sort((a,b)=>a.score-b.score)
    const {list,axis,weight}=groups.pop()
    list.sort((a,b)=>a.rgba[axis]/a.count-b.rgba[axis]/b.count)
    let mid=0,sum=0
    while(mid<list.length-1 && sum<weight/2)sum+=list[mid++].count
    groups.push(group(list.slice(0,mid)),group(list.slice(mid)))
  }
  const colors=[0,0,0], alpha=[0], ids=new Uint8Array(1+(1<<19))
  for(const {list,weight} of groups){
    for(const e of list)ids[e.id]=alpha.length
    for(let d=0;d<4;d++){
      const v=list.reduce((acc,e)=>acc+e.rgba[d],0)/weight
      if(d===3)alpha.push(Math.round(v))
      else colors.push(Math.round(v))
    }
  }
  const rows=Buffer.alloc((w+1)*h)
  for(let j=0;j<index.length;j++)rows[j+1+Math.floor(j/w)]=ids[index[j]]
  writeFileSync(path,Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR',Buffer.concat([bytes(w),bytes(h),Buffer.from([8,3,0,0,0])])),
    chunk('PLTE',Buffer.from(colors)),chunk('tRNS',Buffer.from(alpha)),
    chunk('IDAT',deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))
  ]))
}
