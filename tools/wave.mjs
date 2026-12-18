// Project an articulated sleeve, wrist and palm onto the same 672px stage as
// the portrait. The elbow stays on the table while the hand moves from behind
// the lid to face the viewer. Positive angles lean towards the face.
import {readTexture} from './rgba.mjs'
import {indexedPng} from './render.mjs'
import {portrait} from './portrait.mjs'
const {abs, sqrt, min, max, sin, cos, exp, PI} = Math
const W=887, H=1774, N=672
const tex=readTexture(new URL('./greeting-arm.png',import.meta.url),W,H)
const still=portrait()
const clamp=t=>max(0,min(1,t))
const smooth=(a,b,t)=> {const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
const mix=(a,b,t)=>a+(b-a)*t
const radians=a=>a*PI/180

// Weight a small band of the wrist to both joints so it stays connected.
// The knuckles curve away from the palm as the fingers unfurl.
function vertex(u,v){
  const along=(1533-v)/866, f=clamp(along)
  const wrist=smooth(735,605,v)
  const width=.307+.026*smooth(1200,1580,v)
  const dx=(u-(397+30*f))*width
  const round=sqrt(max(0,1-(dx/(45+27*(1-f)))**2))
  return {u,v,along,wrist,dx,round,hx:(u-427)*.24,hy:(667-v)*.248}
}
const rows=176, cols=57
const points=Array.from({length:(cols+1)*(rows+1)},(_,i)=>vertex(142+10*(i%(cols+1)),6+10*Math.floor(i/(cols+1))))
function pose(id) {
  const up=min(id/25,1), sway=max(0,(id-25)/19)
  const arm=radians(mix(89,2,up)+sway*5)
  const hand=radians(82*(1-smooth(-.1,.83,up))-13*up+32*sway)
  const lean=radians(-42*(1-up))
  const bend=radians(-62*(1-smooth(.12,1,up)))
  const yaw=radians(32*(1-up)+10-18*sway)
  const ex=88,ey=591+16*smooth(.68,1,up), reach=232*cos(lean)
  const wx=ex+reach*sin(arm),wy=ey-reach*cos(arm)
  for(const p of points) {
    const {dx,round,along,wrist,hx,hy}=p
    const dist=reach*along+sin(lean)*round*22
    const sx=ex+dist*sin(arm)+dx*cos(arm),sy=ey-dist*cos(arm)+dx*sin(arm)
    const knuckle=max(0,hy-65)
    const flex=bend*(1+.28*knuckle/90)
    const length=(hy-knuckle)*cos(bend)+knuckle*cos(flex)
    const tx=hx*cos(yaw)+sin(yaw)*(hy*sin(bend)*.45-hx*hx/235)
    const px=wx+tx*cos(hand)+length*sin(hand), py=wy+tx*sin(hand)-length*cos(hand)
    p.x=mix(sx,px,wrist)
    p.y=mix(sy,py,wrist)
    p.light=1-.12*(1-up)+wrist*.07*sin(yaw)*hx/45
  }
  return smooth(0,5,id)
}
function behindLid(x,y) {
  if(y<474)return false
  if(y<487)return x>=151-sqrt(max(0,13*13-(487-y)**2))
  return x>=138+(y-487)*.079
}
function renderArm(id) {
  const fade=pose(id)
  const out=new Uint8ClampedArray(N*N*4)
  function triangle(a,b,c) {
    const x0=max(0,Math.ceil(min(a.x,b.x,c.x))), x1=min(N-1,Math.floor(max(a.x,b.x,c.x)))
    const y0=max(0,Math.ceil(min(a.y,b.y,c.y))), y1=min(N-1,Math.floor(max(a.y,b.y,c.y)))
    const ax=b.x-a.x,ay=b.y-a.y,bx=c.x-a.x,by=c.y-a.y
    const det=ax*by-bx*ay
    if(det<1e-7)return
    for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) {
      if(behindLid(x,y)) continue
      const s=((x-a.x)*by-(y-a.y)*bx)/det,t=(ax*(y-a.y)-ay*(x-a.x))/det,r=1-s-t
      if(min(s,t,r)<-1e-6)continue
      const u=a.u*r+b.u*s+c.u*t,v=a.v*r+b.v*s+c.v*t
      const iu=u|0,iv=v|0,du=u-iu,dv=v-iv,k=4*(iv*W+iu),q=k+4*W
      const l=a.light*r+b.light*s+c.light*t
      const j=4*(y*N+x)
      for(let ch=0;ch<4;ch++){
        const value=mix(mix(tex[k+ch],tex[k+ch+4],du),mix(tex[q+ch],tex[q+ch+4],du),dv)
        out[j+ch]=value*(ch===3?fade:l)
      }
      if(out[j+3]<14)out.fill(0,j,j+4)
    }
  }
  for(let y=0;y<rows;y++) for(let x=0;x<cols;x++) {
    const k=y*(cols+1)+x
    triangle(points[k],points[k+1],points[k+cols+1])
    triangle(points[k+1],points[k+cols+2],points[k+cols+1])
  }
  return out
}

// The upper lip lifts slightly before the jaw drops on the vowel. Taper the
// opening at the corners of the existing smile, preserving the original lips.
function smile(amount) {
  const out=new Uint8ClampedArray(N*N*4)
  const seam=[307,309,310,311,312,312,313,313,314,314,313,313,312,311,310,310,308,307,305]
  for(let x=305;x<=377;x++) {
    const i=(x-305)/4,k=Math.min(seam.length-2,i|0)
    const mid=mix(seam[k],seam[k+1],i-k)
    const d=(x-341)/36, w=amount*(1-d*d)**1.45
    const top=mid-2.5*w, base=mid+8.8*w
    for(let y=294;y<=352;y++) {
      const p=4*(y*N+x)
      const delta=y<mid?2.5*w*smooth(294,top,y):-8.8*w*(1-smooth(base,352,y))
      const sy=y+delta,q=4*((sy|0)*N+x)
      const opening=clamp(min(y-top,base-y)+.4)
      const tooth=smooth(.2,1.6,y-top)*(1-smooth(2.8*w,4.6*w,y-top))
      const tongue=exp(-((y-base+1.5)**2)/6-d*d*8)
      const tint=[105+88*tongue,38+52*tongue,36+55*tongue]
      for(let c=0;c<3;c++){
        const lip=mix(still[q+c],still[q+N*4+c],sy%1)
        out[p+c]=mix(lip,mix(tint[c],[255,231,214][c],tooth),opening)
      }
      out[p+3]=255
    }
  }
  return out
}

const A=384,B=512,Y0=160,columns=7
const atlas=new Uint8ClampedArray(A*columns*B*7*4)
function setTile(id,pixels) {
  const x0=(id%columns)*A,y0=Math.floor(id/columns)*B
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const p=(y*N+x)*4
    if(!pixels[p+3])continue
    if(x>=A||y<Y0) throw Error('Outside wave tile '+id+' at '+x+','+y)
    const q=((y0+y-Y0)*A*columns+x0+x)*4
    for(let c=0;c<4;c++)atlas[q+c]=pixels[p+c]
  }
}
for(let id=0;id<=44;id++){
  const arm=renderArm(id)
  setTile(id,arm)
}
for(let n=1;n<=4;n++)setTile(44+n,smile(n/4))
indexedPng('docs/welcome.png',atlas,columns*A,7*B)
console.log('Baked the arm lift, wrist wave and four mouth poses.')
