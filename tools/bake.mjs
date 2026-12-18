import {portrait} from './portrait.mjs'
import {png} from './render.mjs'
import {mkdirSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'

// Only the moving part needs 44 copies. The foreground is shared.
const N=672, tile=400, left=136, top=32, cols=8, width=tile*cols, height=tile*6
const frames=Array.from({length:41},(_,i)=>[(i-20)/20])
frames.push([0,.51],[0,1],[0,0,true])
const rgb=Buffer.alloc(width*height*4)
const matte=Buffer.alloc(width*height*4)
mkdirSync('.frames',{recursive:true})
const poster=portrait()
png('docs/portrait.png',poster,N)
for(const [id,[turn,blink,wink]] of frames.entries()){
  const rgba=id===20?poster:portrait(turn,blink,wink,N)
  png('.frames/'+id+'.png',rgba,N)
  const ox=id%cols*tile,oy=Math.floor(id/cols)*tile
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const p=(y*N+x)*4
    if(x<left||x>=left+tile||y<top||y>=top+tile){
      for(let k=0;k<4;k++)if(rgba[p+k]!==poster[p+k])throw Error('Motion outside tile at '+x+','+y)
      continue
    }
    const a=rgba[p+3]
    const q=((oy+y-top)*width+ox+x-left)*4
    if(a>0){
      rgb[q]=rgba[p]; rgb[q+1]=rgba[p+1]; rgb[q+2]=rgba[p+2]
    } else {
      // Warm backing suppresses dark fringes from JPEG chroma subsampling.
      rgb[q]=146; rgb[q+1]=95; rgb[q+2]=68
    }
    rgb[q+3]=255
    matte[q+3]=a>248 ? 255 : Math.round(a/4)*4
  }
}
png('docs/alpha.png',matte,width,height)
png('.frames/color.png',rgb,width,height)
if(process.platform==='darwin'){
  execFileSync('/usr/bin/sips',['-s','format','jpeg','-s','formatOptions','93','.frames/color.png','--out','docs/turns.jpg'])
} else {
  execFileSync('magick',['.frames/color.png','-quality','93','docs/turns.jpg'])
}
rmSync('.frames/color.png')
console.log('Baked 44 poses. The laptop and all pixels outside the moving area match.')
