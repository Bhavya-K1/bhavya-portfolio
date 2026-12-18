// Render the site's own greeting sequence for the downloadable preview.
// The atlas uses an 8-bit palette and filter 0, written by indexedPng.
import {readFileSync} from 'node:fs'
import {inflateSync} from 'node:zlib'
import {runInNewContext} from 'node:vm'
import {readTexture} from './rgba.mjs'

function readAtlas() {
  const data=readFileSync('docs/welcome.png')
  const width=data.readUInt32BE(16),height=data.readUInt32BE(20)
  if(data[25]!==3 || width!==2688 || height!==3584) throw Error('Invalid greeting atlas')
  const chunk=type=>{
    const i=data.indexOf(type)
    return data.subarray(i+4,i+4+data.readUInt32BE(i-4))
  }
  const rgb=chunk('PLTE'),alpha=chunk('tRNS'),codes=inflateSync(chunk('IDAT'))
  const pixels=Buffer.alloc(width*height*4)
  for(let i=0;i<width*height;i++){
    const c=codes[i+1+Math.floor(i/width)]
    pixels[i*4]=rgb[c*3];pixels[i*4+1]=rgb[c*3+1];pixels[i*4+2]=rgb[c*3+2];pixels[i*4+3]=alpha[c]
  }
  return {pixels,width,height}
}
const atlas=readAtlas()
const hi={pixels:readTexture('docs/hi.png',360,280),width:360,height:280}
const poster=readTexture('docs/portrait.png',672,672)
const animation=runInNewContext(readFileSync('docs/welcome.js','utf8')+'\nwelcome')
export const duration=animation.duration

export function renderGreeting(ms) {
  const result=Buffer.from(poster)
  const overlay=new Float32Array(672*672*4)
  const ctx={
    clearRect(){},
    drawImage(img,...args){
      const [x0,y0,w,h,dx,dy,dw,dh]=args.length===4?[0,0,img.width,img.height,...args]:args
      for(let y=Math.ceil(dy);y<dy+dh;y++)for(let x=Math.ceil(dx);x<dx+dw;x++){
        const u=x0+Math.floor((x-dx)*w/dw),v=y0+Math.floor((y-dy)*h/dh)
        const k=4*(u+v*img.width), p=4*(x+y*672)
        const a=img.pixels[k+3]/255*this.globalAlpha
        if(!a)continue
        // Both poses sharing the same area are blended against the poster.
        if(this.globalCompositeOperation==='lighter'){
          for(let ch=0;ch<3;ch++)result[p+ch]=Math.min(255,Math.max(0,Math.round(result[p+ch]+a*(img.pixels[k+ch]-poster[p+ch]))))
          result[p+3]=Math.min(255,Math.round(result[p+3]+a*(255-poster[p+3])))
        } else {
          const b=(1-a)*result[p+3]/255
          for(let ch=0;ch<3;ch++)result[p+ch]=Math.round((img.pixels[k+ch]*a+result[p+ch]*b)/(a+b))
          result[p+3]=Math.round(255*(a+b))
        }
      }
    }
  }
  animation.draw(ctx,atlas,hi,ms)
  for(let p=0;p<result.length;p+=4) {
    const a=overlay[p+3]
    if(!a)continue
    const b=(1-a)*poster[p+3]/255
    for(let ch=0;ch<3;ch++)result[p+ch]=Math.min(255,Math.round((overlay[p+ch]+poster[p+ch]*b)/(a+b)))
    result[p+3]=Math.round(255*(a+b))
  }
  return result
}
