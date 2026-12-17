"use client";

import { useEffect, useRef } from "react";

const ink = "#2c2039";
const palette: Record<string,string> = {
  x: ink, w:"#ffebbf", s:"#df9c77", o:"#f48339", p:"#ff867f",
  b:"#288198", t:"#59e1d8", y:"#fff68f"
};

const head = [
  "....xx.........xx.",
  "...xwox.......xox.",
  "...xwpoxxxxxxxoox.",
  "...xwppwwwwooopox.",
  "..xwwwwwwwwooooox.",
  ".xwwwwwwwwwwoooox.",
  ".xwwwwwwwwwwwoooox",
  "xwwwxwwwwxwwwwwwsx",
  "xwwwxwwwwxwwwwwwsx",
  "xwpwwwxwwwwppwwsx.",
  ".xwwwxwxwwwwwwssx.",
  "..xxwwwwwwwssxxx..",
  "....xxxxxxxxx....."
];
const body = [
  "....xxxxxxxx...",
  "...xwwwwwwoox..",
  "..xwwwwwwwooox.",
  "..xwwwwwwwooox.",
  ".xwwwwwwwwwwosx",
  ".xwwwxwwwwwwssx",
  ".xwwwxwwwxxxssx",
  ".xwwwxwwxwwwwsx",
  "xwwwsxwxwwwwwsx",
  "xwwwsxwwwwwsssx",
  ".xxxxxxxxxxxxx."
];
const fish = [
  "....xxx....",
  "...xwwwx...",
  "..xwtttbx..",
  ".xwxwtttbx.",
  ".xwwttttbx.",
  ".xwttbtbbx.",
  "xwwttbbtbbx",
  "xxwtttbbxxx",
  "..xwttbbx..",
  "...xwtbx...",
  "....xbx....",
  "...xttbx...",
  "..xtttbbx..",
  "..xxxxxxxx."
];

function paint(c: CanvasRenderingContext2D, t:number) {
  const phase=c.canvas.closest("header")?.dataset.phase;
  const sparkle=phase==="morning" || phase==="day" ? "#ffffff" : palette.y;
  c.clearRect(0,0,240,200);
  const {sin,cos,round,PI} = Math;
  function dot(x:number,y:number,color:string,w=1,h=w) {
    c.fillStyle=color;
    c.fillRect(round(x),round(y),w,h);
  }
  function sprite(rows:string[],x:number,y:number) {
    rows.forEach((row,j)=>[...row].forEach((pixel,i)=>{
      if(palette[pixel]) dot(x+i*2,y+j*2,palette[pixel],2);
    }));
  }
  function line(x:number,y:number,u:number,v:number,color:string,size=1) {
    const steps=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)));
    for(let i=0;i<=steps;i++) dot(x+(u-x)*i/steps,y+(v-y)*i/steps,color,size);
  }
  const ramp=(start:number,end:number)=>Math.min(1,Math.max(0,(t-start)/(end-start)));
  const lift=1-(1-ramp(2.4,3.2))**3;
  const drop=ramp(5.1,5.95);
  const pull=lift-drop*drop;
  const bite=t>1.65 && t<2.4 ? 5*sin((t-1.65)*25):0;
  const bob=sin(t*PI*2/7*3);
  const lean=round(4*pull);
  const tipX=62+39*pull, tipY=94-58*pull+bob+bite*.6;
  const hookX=tipX+pull*(12+12*sin((t-3.2)*5));
  const hookY=166-103*pull+2*bob+bite;

  // Project the rings onto the sea surface, centered on the float.
  const foaming=(t>=2.4 && t<3.3) || (t>=5.82 && t<6.72);
  const swell=foaming ? 1.6 : 1;
  const surface=166+2*bob;

  for(let i=0;i<3;i++){
    const r=(t+i/3)%1;
    if(pull>.1 && !foaming) continue;
    c.globalAlpha=(1-r)*.9;
    for(let k=0;k<80;k++){
      if(k%20<4) continue;
      const angle=PI*k/40;
      const radius=(5+16*r)*swell;
      dot(62+radius*cos(angle),surface+radius*.19*sin(angle),sparkle,2,1);
    }
  }
  c.globalAlpha=1;
  for(let i=0;i<22;i++){
    const x=192+i*1.45, y=130+4*sin(i*.22)-i*i*.035+sin(t*PI*4/7)*i*.24;
    dot(x,y,ink,9);
    dot(x+2,y+2,i%10<5?"#f48339":"#ffebbf",5);
  }
  sprite(body,166,115);
  sprite(head,155+lean,94-lean+round(bob));
  if(t>2 && t<2.22) dot(161,108+round(bob),palette.w,18,2);

  // Flex the pole between the paws and the line.
  line(tipX,tipY,hookX,hookY,phase==="night"?"#ccc7b7":ink);
  for(let i=0;i<=110;i++){
    const f=i/110;
    const x=172+(tipX-172)*f;
    const y=125+(tipY-125)*f-(12+8*pull)*sin(PI*f);
    dot(x,y,ink,f<.45?4:2);
    if(f<.45) dot(x+1,y+1,"#ffba63",2);
  }
  dot(156,117,ink,12,10);
  dot(158,119,palette.w,8,6);
  dot(hookX-3,hookY-6,ink,7,8);
  dot(hookX-2,hookY-5,"#ff4939",5,3);
  dot(hookX-2,hookY-2,"#fff8db",5,3);

  if(pull>0){
    c.save();
    c.beginPath();
    c.rect(0,0,240,surface+1);
    c.clip();
    c.translate(round(hookX),round(hookY)+1);
    c.rotate(.36*sin(t*16));
    sprite(fish,-11,0);
    c.restore();
  }
  for(const start of [2.4,5.82]){
    const age=(t-start)/.68;
    if(age<0 || age>1) continue;
    for(let i=-4;i<=4;i++){
      dot(62+i*age*12,surface-age*(1-age)*(76+46*cos(i*4)),sparkle,3);
    }
  }
  if(t>2.4 && t<3.35){
    dot(174,73,ink,5,12);
    dot(174,88,ink,5);
    dot(175,73,sparkle,3,10);
  }
  if(t>3.2 && t<5.1){
    for(const side of [-1,1]){
      const x=hookX+side*23,y=hookY+10+side*9;
      const r=round(3+2*sin(t*10+side));
      line(x-r,y,x+r,y,sparkle,2);
      line(x,y-r,x,y+r,sparkle,2);
    }
  }
}

export default function FishingCat(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    const ctx=canvas?.getContext("2d");
    if(!canvas || !ctx) return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let timer:number | undefined;
    let visible=false;
    const update=()=>{
      clearInterval(timer);
      if(!visible) return;
      if(motion.matches) return paint(ctx,4);
      const start=performance.now();
      const draw=()=>paint(ctx,((performance.now()-start)/1000)%7);
      draw();
      timer=window.setInterval(draw,50);
    };
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    motion.addEventListener("change",update);
    return ()=>{
      observer.disconnect();
      motion.removeEventListener("change",update);
      clearInterval(timer);
    };
  },[]);
  return <canvas ref={ref} width={240} height={200} className="fishing" role="img" aria-label="A calico cat catches a fish and lets it go" />;
}
