import {readFileSync} from 'node:fs'
import {inflateSync} from 'node:zlib'
const {abs}=Math

export function readTexture(url,W,H){
  const b=readFileSync(url), data=[]
  if(b.readUInt32BE(16)!==W||b.readUInt32BE(20)!==H||b[25]!==6||b[24]!==8)throw Error(`Expected ${W} × ${H} RGBA texture`)
  for(let i=8;i<b.length;){
    const len=b.readUInt32BE(i)
    if(b.toString('ascii',i+4,i+8)==='IDAT')data.push(b.subarray(i+8,i+8+len))
    i+=12+len
  }
  const raw=inflateSync(Buffer.concat(data)), pixels=Buffer.alloc(W*H*4)
  let i=0
  for(let y=0;y<H;y++){
    const f=raw[i++]
    if(f>4)throw Error("Unsupported PNG filter")
    for(let x=0;x<W*4;x++){
      const j=y*W*4+x,a=x>=4?pixels[j-4]:0,c=y&&x>=4?pixels[j-4-W*4]:0,b=y?pixels[j-W*4]:0
      const pa=abs(b-c),pb=abs(a-c),pc=abs(a+b-2*c)
      const paeth=pa<=pb&&pa<=pc?a:pb<=pc?b:c
      pixels[j]=raw[i++]+[0,a,b,(a+b)>>1,paeth][f]
    }
  }
  return pixels
}
