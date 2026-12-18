// Orthographic portrait rig. Measurements below are in source-image pixels.
// The face, ear cups and hair have independent surface depths. The neck
// blends into a completely fixed sweater, desk and MacBook.
import {readTexture} from './rgba.mjs'
const {sin,cos,sqrt,exp,abs,max,min,pow}=Math
const clamp=v=>min(1,max(0,v))
const smooth=(lo,hi,x)=>{const u=clamp((x-lo)/(hi-lo));return u*u*(3-2*u)}
const sq=x=>x*x
const g=(x,y,w,h)=>exp(-sq(x/w)-sq(y/h))
// Landmarks on the selected Honey Watercolor texture, before projection.
const W=724
const cx0=313, cx1=414, cy0=235.5, cy1=234
const lidH=13.45, lidW=29.5
const center=(cx0+cx1)/2
const tex=readTexture(new URL('./bhavya.png',import.meta.url),W,W)
const pivot=[center,240]
function vertex(u,v){
  const dx=u-pivot[0],dy=v-pivot[1],x=abs(dx)
  const dome=sqrt(max(.04,1-sq(dx/150)-sq((v-218)/221)))
  const cranium=115*dome
  const skull=cranium + 12*g(x-61,v-281,42,29)-8*g(x-50,v-242,26,18)
      + 16*g(dx-2,v-267,21,39)+18*g(dx-3,v-286,23,16)
      + 12*g(dx-2,v-320,45,29)+16*g(dx,v-363,54,39)
  const temple=smooth(93,156,x)
  const cup=42*sqrt(max(0,1-sq((x-135)/45)-sq((v-250)/82)))
  const depth=(1-temple)*skull+temple*(7+cup*.64)
  // Fade motion into the fixed hair before the edges of the 400px animation tile.
  const weight=(1-smooth(362,454,v))*(1-smooth(164,210,x))*smooth(1,100,v)
  return {dx,dy,u,v,z:depth,w:weight}
}
const step=4,cols=Math.ceil(W/step)+1
const mesh=Array.from({length:cols*cols},(_,i)=>vertex(i%cols*step,Math.floor(i/cols)*step))
function project(p,turn,roll,S){
  const {dx,dy,z,w,v}=p
  const a=.257*turn*w,b=roll*w
  const X=dx*cos(a)+z*sin(a),Z=z*cos(a)-dx*sin(a)
  const tilt=.021*turn*w
  const Y=dy*cos(tilt)-Z*sin(tilt)
  const scale=.905+.095*smooth(395,500,v)
  const px=pivot[0]+X*cos(b)-Y*sin(b)
  const py=pivot[1]+Y*cos(b)+X*sin(b)
  const sizeX=scale-(.055*smooth(221,349,abs(dx))*smooth(400,588,v))
  p.x=(362+(px-362)*sizeX)*S-.5
  p.y=(py*.913+43.76+max(0,py-503)*.087)*S-.5
  p.depth=Z*cos(tilt)+dy*sin(tilt)
}

// The irises rotate on the two eyeballs within fixed lid contours.
// Upper eyelids descend to the lower lash line for the blink.
function sampleEye(u,v,turn,blink,wink){
  const right=u>center,cx=right?cx1:cx0,cy=right?cy1:cy0
  const x=(u-cx)/lidW,y=v-cy+(right?1:-1)*x*3.8
  if(abs(x)>1||abs(y)>34)return [u,v]
  const bulge=1-sq(x)
  const top=1.6-lidH*bulge,bottom=1.6+(lidH-.9)*bulge
  const close=wink?(right?1:0):blink
  if(close>0 && y<bottom){
    const end=top+(bottom-top)*close
    if(y<end){
      const upper=top-16
      if(y<=upper)return [u,v]
      const k=clamp((y-upper)/(end-upper))
      const edge=top-5.1*close
      return [u,v+upper+(edge-upper)*pow(k,1.26)-y]
    }
    return [u,v+top+(y-end)*(bottom-top)/max(1,bottom-end)-y]
  }
  if(y<=top||y>=bottom)return [u,v]
  const mask=smooth(top,top+1.35,y)*(1-smooth(bottom-1.4,bottom,y))
  const radius=38
  const arc=Math.asin(clamp((u-cx)/radius*.5+.5)*2-1)
  const angle=.2*Math.sin(turn*1.42)*mask*(1-smooth(.60,.99,abs(x)))
  return [cx+radius*sin(arc-angle),v]
}

// Silk-soft eyelid highlight and a tapered lash at the lower lid.
function lash(u,v,blink,wink) {
  const right=u>center, close=wink ? Number(right) : blink
  const x=(u-(right?cx1:cx0))/(lidW+.35)
  const y=v-(right?cy1:cy0)+(right?1:-1)*x*3.8
  if(abs(x)>=1 || !close)return 0
  const line=1.6+(-lidH+(2*lidH-1.05)*close)*(1-x*x)
  const weight=(1-smooth(.69,1,abs(x)))*close
  return weight*(.96*exp(-sq((y-line)/1.78))+.135*exp(-sq((y-line)/3.5)))
}
export function portrait(turn=0,blink=0,wink=false,N=672){
  const S=N/W, pixels=new Uint8ClampedArray(4*N*N)
  const depth=new Float32Array(N*N).fill(-Infinity)
  for(const p of mesh)project(p,turn,turn*.048+(wink ? .023 : 0),S)
  function triangle(a,b,c){
    const x0=max(0,Math.ceil(min(a.x,b.x,c.x))),x1=min(N-1,Math.floor(max(a.x,b.x,c.x)))
    const y0=max(0,Math.ceil(min(a.y,b.y,c.y))),y1=min(N-1,Math.floor(max(a.y,b.y,c.y)))
    const bx=b.x-a.x,by=b.y-a.y,cx=c.x-a.x,cy=c.y-a.y,det=bx*cy-by*cx
    if(abs(det)<1e-9)return
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const h=((x-a.x)*cy-(y-a.y)*cx)/det,j=(bx*(y-a.y)-by*(x-a.x))/det,k=1-h-j
      if(h<-.00001||j<-.00001||k<-.00001)continue
      const index=y*N+x,d=k*a.depth+h*b.depth+j*c.depth
      if(d<depth[index])continue
      depth[index]=d
      let u=k*a.u+h*b.u+j*c.u,v=k*a.v+h*b.v+j*c.v
      let line=0
      if(v>200 && v<285 && u>268 && u<459){
        line=lash(u,v,blink,wink)
        ;[u,v]=sampleEye(u,v,turn,blink,wink)
      }
      u=min(W-1.001,max(0,u-.5));v=min(W-1.001,max(0,v-.5))
      const i=u|0,t=v|0,dx=u-i,dy=v-t,P=(t*W+i)*4,Q=P+W*4
      for(let ch=0;ch<4;ch++){
        pixels[index*4+ch]=(1-dy)*((1-dx)*tex[P+ch]+dx*tex[P+4+ch])+dy*((1-dx)*tex[Q+ch]+dx*tex[Q+4+ch])
      }
      if(line>0){
        for(let ch=0;ch<3;ch++){
          const k=index*4+ch
          pixels[k]=pixels[k]*(1-line)+[49,24,20][ch]*line
        }
      }
    }
  }
  for(let j=0;j<cols-1;j++)for(let i=0;i<cols-1;i++){
    const k=j*cols+i
    triangle(mesh[k],mesh[k+1],mesh[k+cols])
    triangle(mesh[k+1],mesh[k+cols],mesh[k+cols+1])
  }
  return pixels
}
