// The water layer spans the shoreline from the left edge to the cliff.
const sprite = [
  "..............xxxx..............",
  ".............xrrrrx.............",
  ".............xwwwwxx............",
  ".............xxdddx.............",
  ".............xoxxx..............",
  "............xooxdd....xx........",
  "...........xooodddddddx.........",
  "...........xdod......xdx........",
  "...........xdddddd...xrrxx......",
  ".....xxxxxxdddddddxxrrrrrrxx....",
  "....xwwwwwwxxxxxddrrrrwwwwwwxxx.",
  "...xrrrrrrrrrrrrddwwwwwwwwwxxx..",
  "..xddddddddddddddddddddddxxx....",
  "....xxwwwwwwwwwwwwwwwwxxx.......",
  "......xxxxxxxxxxxxxxxx..........",
];

const colors:Record<string,string> = {
  x:"#14152d", d:"#333353", o:"#ff922c", r:"#f33347", w:"#f6fdff",
};

export function drawJetSki(ctx:CanvasRenderingContext2D,t:number,mobile:boolean,night:boolean){
  // Start just outside the cropped mobile viewport. Hide behind the cliff at the end.
  const start=mobile?330:-40;
  const progress=(t/(mobile?9:15)+.38)%1;
  const x=Math.round(start+(mobile?246:640)*progress);
  const y=Math.round(22+3*Math.sin(t*1.7)+Math.sin(t*9));
  ctx.save();
  ctx.translate(x,y);
  ctx.globalAlpha=Math.min(1,Math.max(0,(473-x)/14));
  ctx.fillStyle=night?"#97daf9":"#f2ffff";
  for(let i=0;i<55;i++){
    const age=(i*.618+t*1.9)%1;
    const offset=Math.round(age*56);
    const wave=Math.round(age*(i%2?5:-3)+Math.sin(i));
    ctx.fillRect(6-offset,wave,2+i%5,1);
    if(i%3===0) ctx.fillRect(7-Math.round(offset*.48),-Math.round(age*(1-age)*(18+i%17)),2,1);
  }
  ctx.fillStyle="#16284988";
  ctx.fillRect(6,1,19,2);
  sprite.forEach((row,j)=>{
    for(let i=0;i<row.length;i++){
      if(row[i]===".") continue;
      ctx.fillStyle=colors[row[i]];
      ctx.fillRect(i,j-sprite.length,1,1);
    }
  });
  if(night){
    ctx.fillStyle="#fff7ac";
    ctx.fillRect(26,-5,3,2);
    ctx.fillStyle="#fff7ac99";
    ctx.fillRect(26,3,3,1);
  }
  ctx.restore();
}
