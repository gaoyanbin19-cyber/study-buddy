/**
 * Study Buddy website — independent Canvas illustration.
 * Set ORIGINAL_SKETCH_URL to the standalone p5.js sketch URL to embed it.
 * Add your own photos at images/hardware.jpg and images/screen.jpg.
 */
const ORIGINAL_SKETCH_URL = "";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const state = {intensity:35,focus:false};
const range = document.getElementById("intensity");
const modeButton = document.getElementById("modeButton");
function update(){
  document.getElementById("level").value = state.intensity + "%";
  document.getElementById("displayLevel").textContent = state.intensity + "% INTENSITY";
  document.getElementById("modeStatus").textContent = state.focus ? "FOCUS MODE" : "NORMAL MODE";
  document.getElementById("modeLabel").textContent = state.focus ? "Return to normal mode" : "Activate focus mode";
  document.getElementById("modeDot").style.background = state.focus ? "#62f2b4" : "#7797ff";
  modeButton.setAttribute("aria-pressed",String(state.focus));
  document.querySelector(".demo-shell").style.setProperty("--accent",state.focus ? "#62f2b4" : "#7797ff");
  range.value = state.intensity;
}
range.addEventListener("input",()=>{state.intensity=Number(range.value);update();});
modeButton.addEventListener("click",()=>{state.focus=!state.focus;update();});
document.getElementById("resetButton").addEventListener("click",()=>{state.intensity=35;state.focus=false;update();});
update();

const scenes = [
  {canvas:document.getElementById("heroCanvas"),read:()=>({intensity:57,focus:false})},
  {canvas:document.getElementById("demoCanvas"),read:()=>state}
];
const stars=Array.from({length:85},(_,i)=>({x:((i*79+17)%317)/317,y:((i*113+29)%269)/269,s:0.45+(i%5)*.23,v:.4+(i%7)*.13}));
function textModel(ctx, text, cx, cy, size, amount, t, focus){
  const main=focus?"#5df4b2":"#8da6ff";
  ctx.save();
  ctx.font="900 "+size+"px ui-monospace, SFMono-Regular, Consolas, monospace";
  ctx.textAlign="center";ctx.textBaseline="middle";
  const widths=Array.from(text,c=>ctx.measureText(c).width);
  let x=cx-widths.reduce((a,b)=>a+b,0)/2;
  Array.from(text).forEach((c,i)=>{
    const tx=x+widths[i]/2, y=cy+Math.sin(t*1.5+i*.77)*amount;
    x+=widths[i];if(c===" ")return;
    for(let z=10;z>0;z--){ctx.fillStyle=focus?"#155b50":"#353b82";ctx.fillText(c,tx+z*.45,y+z*.55);}
    const g=ctx.createLinearGradient(tx-size*.28,y-size*.52,tx+size*.28,y+size*.45);
    g.addColorStop(0,"#f1f6ff");g.addColorStop(.24,focus?"#aaffd9":"#c6d7ff");g.addColorStop(.45,main);g.addColorStop(.68,focus?"#188f79":"#6a58ce");g.addColorStop(.86,main);g.addColorStop(1,"#eef7ff");
    ctx.shadowColor=main;ctx.shadowBlur=8+amount*1.2;ctx.fillStyle=g;ctx.fillText(c,tx,y);
    ctx.shadowBlur=0;ctx.strokeStyle="rgba(232,245,255,.55)";ctx.lineWidth=.55;ctx.strokeText(c,tx,y);
  });
  ctx.restore();
}
function render(scene,time){
  const c=scene.canvas, b=c.getBoundingClientRect();
  if(!b.width||!b.height)return;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  if(c.width!==Math.round(b.width*dpr)||c.height!==Math.round(b.height*dpr)){c.width=Math.round(b.width*dpr);c.height=Math.round(b.height*dpr);}
  const ctx=c.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);
  const w=b.width,h=b.height,t=reducedMotion?0:time/1000;
  const {intensity,focus}=scene.read(),v=intensity/100;
  const col=focus?"#65f7b7":"#7c9dff", rgb=focus?"71,235,168":"108,139,255";
  ctx.fillStyle="#060b15";ctx.fillRect(0,0,w,h);
  const bg=ctx.createRadialGradient(w/2,h*.45,0,w/2,h*.45,w*.67);
  bg.addColorStop(0,focus?"#143b36":"#182d62");bg.addColorStop(.5,"#0d1527");bg.addColorStop(1,"#060b15");
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  ctx.strokeStyle="rgba("+rgb+",.09)";ctx.lineWidth=.7;
  for(let x=0;x<w;x+=27){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
  for(let y=0;y<h;y+=27){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
  stars.forEach(p=>{let y=((p.y*h-t*(4+v*22)*p.v)%h+h)%h;ctx.fillStyle="rgba("+rgb+","+(0.32+p.s*.22)+")";ctx.beginPath();ctx.arc(p.x*w,y,p.s,0,Math.PI*2);ctx.fill();});
  const centerX=w*.5,centerY=h*.38,r=Math.min(w*.21,h*.22);
  ctx.save();ctx.translate(centerX,centerY);
  for(let i=0;i<3;i++){
    ctx.save();ctx.rotate(i*Math.PI/3+t*.11);
    ctx.strokeStyle="rgba("+rgb+",.57)";ctx.lineWidth=1.15;ctx.shadowColor=col;ctx.shadowBlur=3+v*9;
    ctx.beginPath();ctx.ellipse(0,0,r*1.30,r*.45,0,0,Math.PI*2);ctx.stroke();
    const a=t*(.4+v*.4)+i*2.09;
    ctx.beginPath();ctx.arc(Math.cos(a)*r*1.30,Math.sin(a)*r*.45,2.5,0,Math.PI*2);ctx.fillStyle="#efffff";ctx.fill();ctx.restore();
  }
  ctx.shadowBlur=0;ctx.strokeStyle="rgba("+rgb+",.18)";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r*.8,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle=col;ctx.shadowColor=col;ctx.shadowBlur=9+10*v;ctx.beginPath();ctx.arc(0,0,r*.8,-Math.PI/2,-Math.PI/2+Math.PI*2*v);ctx.stroke();ctx.restore();
  textModel(ctx,"SB",centerX,centerY,Math.min(r*1.14,110),v*3,t,focus);
  textModel(ctx,"Study Buddy",centerX,h*.70,Math.min(w*.105,h*.13),1+v*8,t,focus);
}
function frame(t){scenes.forEach(s=>render(s,t));requestAnimationFrame(frame);}
requestAnimationFrame(frame);

// Optional real project assets: a missing photo stays a clearly labeled placeholder.
document.querySelectorAll("[data-photo]").forEach(slot=>{
  const img=new Image();
  img.alt=slot.querySelector("strong").textContent;
  img.onload=()=>slot.replaceChildren(img);
  img.src=slot.dataset.photo;
});
if(ORIGINAL_SKETCH_URL){
  const toggle=document.getElementById("sketchToggle");
  const mount=document.getElementById("sketchMount");
  toggle.hidden=false;
  document.getElementById("sketchNote").textContent="Open the original project. For hardware control, use a Web Serial compatible browser and your Arduino.";
  toggle.addEventListener("click",()=>{
    if(!mount.firstChild){const iframe=document.createElement("iframe");iframe.title="Original Study Buddy sketch";iframe.src=ORIGINAL_SKETCH_URL;iframe.allow="serial; fullscreen";mount.append(iframe);}
    mount.hidden=!mount.hidden;toggle.textContent=mount.hidden?"Open original sketch":"Hide original sketch";
  });
}

// Jump to an actual moment in the recorded demonstration.
const prototypeVideo = document.getElementById("prototypeVideo");
document.querySelectorAll("[data-video-time]").forEach(button=>{
  button.addEventListener("click",()=>{
    const seek = () => {
      prototypeVideo.currentTime = Number(button.dataset.videoTime);
      prototypeVideo.play().catch(()=>{ /* Native controls remain available. */ });
    };
    if(prototypeVideo.readyState > 0) seek();
    else prototypeVideo.addEventListener("loadedmetadata",seek,{once:true});
  });
});
