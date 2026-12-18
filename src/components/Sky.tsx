"use client";

import { createJetSki } from "./jetSki";
import { useEffect, useRef } from "react";

const skies = {
  morning: ["#a1dafa","#d8f3ff","#f8fdff","#ffffff"],
  day: ["#70c5ff","#d9f6ff","#ffffff","#ffffff"],
  evening: ["#ffdb86","#ff9061","#fff899","#ffe6a3"],
  night: ["#03040c","#434474","#fff8d0","#858ac0"],
};
type Phase = keyof typeof skies;

function clock() {
  const hour = (Date.now()/3600000 + 7) % 24;
  const phase:Phase = hour < 5 || hour >= 18 ? "night" :
    hour < 11 ? "morning" : hour < 15 ? "day" : "evening";
  const progress = phase === "night" ? ((hour+6)%24)/11 : (hour-5)/13;
  return {phase, progress};
}

// Keep foreground details and light the terrain separately from the moving sky.
function terrain(ctx:CanvasRenderingContext2D, source:HTMLImageElement, phase:Phase) {
  ctx.drawImage(source,0,0);
  const frame=ctx.getImageData(0,0,1672,941);
  const pixels=frame.data;
  const night=phase==="night";
  for(let i=0;i<pixels.length;i+=4){
    const x=(i/4)%1672, y=Math.floor(i/6688);
    const r=pixels[i], g=pixels[i+1], b=pixels[i+2];
    const sky=y<610 || (y<718 && x<1203 && r>221 && g>113);
    if(y>=610 && y<730 && x<1203 && r>187) pixels[i+3]=Math.max(0,(221-r)*7.5);
    if(sky && (x<1290 || y<420 && x<1330 || r>230)){
      pixels[i+3]=0;
      continue;
    }
    // Follow the edge of the cliff so the reflected light reaches the shore.
    const edge = y<756 ? 1170 : y<811 ? 1170-(y-756)*2.4 : 1038-(y-811)*.75;
    const distant=x<edge && y>=610;
    const light=.35*r+.5*g+.15*b;
    const foreground=!distant && (!sky || x>=1290);
    // The laptop panel is a slanted quadrilateral in the original illustration.
    const u=x-1212-(y-625)*.36;
    const v=y-625-u*.09;
    const screen=u>=0 && u<80 && v>=0 && v<54 && r>150;
    if(night){
      const glow=foreground ? Math.exp(-(((x-1290)/100)**2+((y-636)/90)**2)) : 0;
      const moon=foreground ? .68 : 1;
      pixels[i]=screen ? 150 : light*.34*moon+glow*26;
      pixels[i+1]=screen ? 194 : light*.43*moon+glow*50;
      pixels[i+2]=screen ? 228 : light*.73*moon+12+glow*80;
    } else if(phase!=="evening"){
      if(screen){
        pixels[i]=201;
        pixels[i+1]=236;
        pixels[i+2]=255;
      } else if(foreground && r>g+15 && r>b+15){
        // Replace sunset rim light and golden grass with cool reflected daylight.
        const grass=y>740 && light<175;
        pixels[i]=light*(grass ? .48:.88);
        pixels[i+1]=light*1.1;
        pixels[i+2]=light*(grass ? .84:1.22)+12;
      } else if(foreground){
        const sun=phase==="morning"?12:20;
        pixels[i]=r*.82+sun;
        pixels[i+1]=g*.99+sun;
        pixels[i+2]=b*.87+sun+light*.24;
      } else {
        pixels[i]=light*(phase==="morning" ? .86 : .66);
        pixels[i+1]=light*1.07;
        pixels[i+2]=light*1.23+13;
      }
    }
  }
  ctx.putImageData(frame,0,0);
}

const {sin,cos,round,PI}=Math;
function animate(ctx:CanvasRenderingContext2D, time:number, {phase,progress}:ReturnType<typeof clock>, mobile:boolean){
  const [top, horizon, disk, cloud]=skies[phase];
  const night=phase==="night";
  const gradient=ctx.createLinearGradient(0,0,0,360);
  gradient.addColorStop(0,top);
  gradient.addColorStop(1,horizon);
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,836,470);
  if(night){
    ctx.fillStyle="#fffbe7";
    for(let i=1;i<=135;i++){
      const x=(i*317+time*.8)%836, y=(i*i*93+i*13)%305;
      ctx.globalAlpha=.55+.4*sin(i+time*1.6);
      ctx.fillRect(round(x),y,1,1);
      if(i%11===0){
        ctx.fillRect(round(x)-2,y,5,1);
        ctx.fillRect(round(x),y-2,1,5);
      }
    }
    ctx.globalAlpha=1;
  }
  const x=515+progress*88, y=282-(mobile?85:148)*sin(progress*PI);
  const radius=night?37:53;
  const glow=ctx.createRadialGradient(x,y,0,x,y,radius*2);
  glow.addColorStop(0,disk+"99");
  glow.addColorStop(1,disk+"00");
  ctx.fillStyle=glow;
  ctx.fillRect(x-120,y-120,240,240);
  ctx.fillStyle=disk;
  ctx.beginPath();
  ctx.arc(x,y,radius,0,2*PI);
  ctx.fill();
  if(night){
    ctx.fillStyle="#dfd8b5";
    for(const [dx,dy,r] of [[-16,12,7],[-5,21,4],[15,-15,5],[-21,-5,3]]){
      ctx.beginPath();
      ctx.arc(x+dx,y+dy,r,0,2*PI);
      ctx.fill();
    }
  }

  ctx.fillStyle=cloud;
  for(let i=0;i<18;i++){
    const left=round((i*337+time*(2+i%4))%1050)-180;
    const base= i<10 ? 285+i*5 : 55+(i*79)%205;
    ctx.globalAlpha=(night?.13:.39)*(base<260 && left<400?.44:1);
    for(let j=0;j<13;j++){
      const h=round(3+5*sin(j/4)+3*cos(i+j*1.4));
      ctx.fillRect(left+j*9,base-h,11,h);
    }
    ctx.fillRect(left-18,base+3,80,1);
    ctx.fillRect(left+55,base+6,85,2);
  }
  ctx.globalAlpha=1;
  // Stagger wing beats, climbing and gliding along a continuous flight path.
  ctx.fillStyle=night?"#e8dabe":"#382a45";
  for(let i=0;i<5;i++){
    const bx=round(900-((270+time*31-i*25+980)%490));
    const altitude=mobile?210:48+85*Math.min(1,Math.max(0,(bx-438)/140));
    const by=round(altitude+15*sin(bx/96)+[0,-13,12,-25,19][i]);
    if(!mobile && bx<460) continue;
    ctx.globalAlpha=mobile?1:Math.min(1,(bx-460)/60);
    const wing=sin(time*8+i)*.86;
    for(let j=-9;j<=9;j++){
      const rise=Math.abs(j)*wing+2*sin(Math.abs(j)*.4);
      ctx.fillRect(bx+j,by-round(rise),2,Math.abs(j)<4?3:2);
    }
  }
  ctx.globalAlpha=1;
}

export default function Sky(){
  const scene=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=scene.current!;
    const header=root.parentElement!;
    const [sky,land,water,jet]=Array.from(root.querySelectorAll("canvas"),c=>c.getContext("2d")!);
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const mobile=matchMedia("(max-width:760px)");
    const source=new Image();
    let phase:Phase|undefined;
    let timer:number|undefined;
    const drawJetSki = createJetSki(jet);
    let frame = 0;
    let visible=false;
    function ride(){
      drawJetSki(motion.matches ? 0 : performance.now()/1000, mobile.matches, phase==="night");
      if (!motion.matches) frame = requestAnimationFrame(ride);
    }
    function draw(){
      const now=clock();
      if(phase!==now.phase){
        phase=now.phase;
        header.dataset.phase=phase;
        header.style.setProperty("--sky",skies[phase][0]);
        if(source.naturalWidth) terrain(land,source,phase);
      }
      const t=motion.matches?0:performance.now()/1000;
      animate(sky,t,now,mobile.matches);
      water.clearRect(0,0,500,68);
      water.fillStyle=skies[phase][2];
      for(let i=0;i<95;i++){
        water.globalAlpha=.38+.34*sin(t*2+i);
        water.fillRect(round((i*137+t*4)%485),(i*i*17+i)%64,i%9+2,1);
      }
      if (motion.matches) drawJetSki(0,mobile.matches,phase==="night");
    }
    function refresh(){
      clearInterval(timer);
      cancelAnimationFrame(frame);
      if(!visible) return;
      draw();
      if (!motion.matches) ride();
      timer=window.setInterval(draw,motion.matches?15000:50);
    }
    source.onload=()=>terrain(land,source,clock().phase);
    source.src="/sunset.png";
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      refresh();
    });
    observer.observe(root);
    motion.addEventListener("change",refresh);
    mobile.addEventListener("change",draw);
    draw();
    return ()=>{
      source.onload=null;
      observer.disconnect();
      clearInterval(timer);
      cancelAnimationFrame(frame);
      motion.removeEventListener("change",refresh);
      mobile.removeEventListener("change",draw);
    };
  },[]);
  return <div className="landscape" ref={scene} aria-hidden="true">
    <canvas width={836} height={470}/>
    <canvas width={1672} height={941}/>
    <canvas width={500} height={68} style={{top:"auto",width:"59.81%",height:"14.45%"}}/>
    <canvas width={1500} height={204} style={{top:"auto",width:"59.81%",height:"14.45%"}}/>
  </div>;
}
