
(function(){
"use strict";
var SMARTLINK="https://asiafilm.org/4/a94b6b0340372cd20a1033f086a19c17";
var THEMES={
 sunny:{bg:"#fff8ec",head:"#0e7c7b",accent:"#ff7a59",sun:"#ffc53d",ink:"#173a3a",rowA:"#ffffff",rowB:"#fdf1dc",grid:"#e5d5b5"},
 ocean:{bg:"#eef7ff",head:"#1565a6",accent:"#00a6a6",sun:"#ffd166",ink:"#12324a",rowA:"#ffffff",rowB:"#e3f0fb",grid:"#bcd6ec"},
 berry:{bg:"#fdf0f6",head:"#a4136e",accent:"#ff5d8f",sun:"#ffc53d",ink:"#43122e",rowA:"#ffffff",rowB:"#fbe3ef",grid:"#efc3d9"},
 forest:{bg:"#f2f8ec",head:"#2e7d32",accent:"#f2994a",sun:"#ffd54f",ink:"#1d3a1e",rowA:"#ffffff",rowB:"#e6f2da",grid:"#c4ddae"},
 rainbow:{bg:"#ffffff",head:"#6a3df0",accent:"#ff5d5d",sun:"#ffc53d",ink:"#2a2340",rowA:"#ffffff",rowB:"#f1ecff",grid:"#d9cffb"}
};
var PRESETS={
 morning:["Make your bed","Brush your teeth","Get dressed","Eat breakfast","Pack your school bag","Put shoes by the door"],
 afterschool:["Hang up your backpack","Wash your hands","Eat a healthy snack","Do your homework","Read for 15 minutes","Tidy your desk"],
 bedroom:["Make your bed","Put dirty clothes in the hamper","Put toys away","Put books on the shelf","Empty the trash bin","Lay out tomorrow's clothes"],
 toddler:["Put toys in the basket","Put shoes away","Wipe the table","Feed the pet (with help)","Put books back","Throw trash in the bin"],
 age57:["Make your bed","Brush teeth morning and night","Feed the pet","Water the plants","Set the table","Put laundry in the hamper","Tidy your room"],
 age812:["Make your bed","Pack your own lunch","Take out the trash","Vacuum your room","Help cook dinner","Do your laundry","Clean the bathroom sink"]
};
function $(id){return document.getElementById(id);}
function parseChores(t){return t.split(/\n/).map(function(s){return s.trim();}).filter(Boolean).slice(0,12);}
function selectedDays(){var out=[];document.querySelectorAll(".day-check").forEach(function(c){if(c.checked)out.push(c.value);});return out.length?out:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];}
function star(ctx,cx,cy,r,fill,stroke){ctx.beginPath();for(var i=0;i<10;i++){var rad=i%2?r*0.45:r;var a=-Math.PI/2+i*Math.PI/5;var x=cx+rad*Math.cos(a),y=cy+rad*Math.sin(a);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
function heart(ctx,cx,cy,r,stroke){ctx.beginPath();ctx.moveTo(cx,cy+r*0.85);ctx.bezierCurveTo(cx-r*1.4,cy, cx-r*0.7,cy-r*1.1, cx,cy-r*0.35);ctx.bezierCurveTo(cx+r*0.7,cy-r*1.1, cx+r*1.4,cy, cx,cy+r*0.85);ctx.strokeStyle=stroke;ctx.lineWidth=2.5;ctx.stroke();}
function draw(){
 var cv=$("chart");if(!cv)return;var ctx=cv.getContext("2d");
 var W=cv.width,H=cv.height;
 var name=($("childName").value||"My").trim()||"My";
 var week=($("weekLabel").value||"").trim();
 var chores=parseChores($("chores").value);if(!chores.length)chores=["Make your bed"];
 var days=selectedDays();
 var reward=($("reward").value||"").trim();
 var goal=Math.max(1,Math.min(50,parseInt($("goal").value,10)||20));
 var mark=$("markStyle").value;
 var th=THEMES[$("themeSel").value]||THEMES.sunny;
 ctx.fillStyle=th.bg;ctx.fillRect(0,0,W,H);
 /* header band */
 ctx.fillStyle=th.head;ctx.fillRect(0,0,W,118);
 star(ctx,64,58,30,th.sun,null);star(ctx,W-64,58,30,th.sun,null);
 ctx.fillStyle="#ffffff";ctx.textAlign="center";ctx.textBaseline="middle";
 var title=name+"'s Chore Chart";
 var fs=52;ctx.font="900 "+fs+"px 'Trebuchet MS',Verdana,sans-serif";
 while(ctx.measureText(title).width>W-220&&fs>26){fs-=3;ctx.font="900 "+fs+"px 'Trebuchet MS',Verdana,sans-serif";}
 ctx.fillText(title,W/2,week?46:59);
 if(week){ctx.font="700 24px 'Trebuchet MS',Verdana,sans-serif";ctx.fillStyle=th.sun;ctx.fillText(week,W/2,90);}
 /* table */
 var x0=44,y0=142,tw=W-88;
 var rewardH=reward?86:0;
 var th2=H-y0-rewardH-30;
 var labelW=Math.round(tw*0.34),colW=(tw-labelW)/days.length;
 var headH=46,rowH=(th2-headH)/chores.length;
 ctx.textAlign="left";
 /* column headers */
 ctx.fillStyle=th.accent;roundRect(ctx,x0,y0,tw,headH,10);ctx.fill();
 ctx.fillStyle="#fff";ctx.font="900 23px 'Trebuchet MS',Verdana,sans-serif";
 ctx.fillText("Chore",x0+16,y0+headH/2+1);
 ctx.textAlign="center";
 days.forEach(function(d,i){ctx.fillText(d,x0+labelW+colW*i+colW/2,y0+headH/2+1);});
 /* rows */
 chores.forEach(function(chore,r){
   var y=y0+headH+rowH*r;
   ctx.fillStyle=r%2?th.rowB:th.rowA;ctx.fillRect(x0,y,tw,rowH);
   ctx.strokeStyle=th.grid;ctx.lineWidth=1.5;ctx.strokeRect(x0,y,tw,rowH);
   ctx.fillStyle=th.ink;ctx.textAlign="left";
   var cfs=Math.min(25,rowH*0.42);ctx.font="700 "+cfs+"px 'Trebuchet MS',Verdana,sans-serif";
   var label=chore;
   while(ctx.measureText(label).width>labelW-28&&label.length>4){label=label.slice(0,-2);}
   if(label!==chore)label=label.trim()+"…";
   ctx.fillText(label,x0+16,y+rowH/2+1);
   days.forEach(function(d,i){
     var cx=x0+labelW+colW*i+colW/2,cy=y+rowH/2;
     ctx.strokeStyle=th.grid;ctx.beginPath();ctx.moveTo(x0+labelW+colW*i,y);ctx.lineTo(x0+labelW+colW*i,y+rowH);ctx.stroke();
     var r2=Math.min(17,rowH*0.3,colW*0.3);
     if(mark==="star")star(ctx,cx,cy,r2,null,th.accent);
     else if(mark==="heart")heart(ctx,cx,cy,r2,th.accent);
     else{ctx.strokeStyle=th.accent;ctx.lineWidth=2.5;roundRect(ctx,cx-r2*0.8,cy-r2*0.8,r2*1.6,r2*1.6,5);ctx.stroke();}
   });
 });
 /* reward strip */
 if(reward){
   var ry=H-rewardH-16;
   ctx.fillStyle=th.sun;roundRect(ctx,x0,ry,tw,rewardH-8,14);ctx.fill();
   ctx.fillStyle=th.ink;ctx.textAlign="left";ctx.font="900 25px 'Trebuchet MS',Verdana,sans-serif";
   ctx.fillText("Reward: "+reward,x0+18,ry+26);
   ctx.font="700 19px 'Trebuchet MS',Verdana,sans-serif";
   ctx.fillText("Earn "+goal+" stars to win it!",x0+18,ry+56);
   var sx=x0+Math.min(tw*0.52,430),avail=tw-(sx-x0)-18;
   var perRow=Math.min(goal,Math.ceil(avail/34));
   for(var i=0;i<goal;i++){
     var col=i%perRow,row=Math.floor(i/perRow);
     star(ctx,sx+col*34+14,ry+24+row*32,13,"#ffffff",th.accent);
   }
 }
 save();
}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function save(){try{var d={};["childName","weekLabel","chores","reward","goal","markStyle","themeSel"].forEach(function(id){d[id]=$(id).value;});d.days=selectedDays();localStorage.setItem("chorestar_v1",JSON.stringify(d));}catch(e){}}
function load(){try{var d=JSON.parse(localStorage.getItem("chorestar_v1")||"null");if(!d)return;["childName","weekLabel","chores","reward","goal","markStyle","themeSel"].forEach(function(id){if(d[id]!==undefined)$(id).value=d[id];});if(d.days)document.querySelectorAll(".day-check").forEach(function(c){c.checked=d.days.indexOf(c.value)>-1;});}catch(e){}}
/* ad gate */
var pendingDownload=null;
function loadGateAd(){var el=document.getElementById('gateAdSlot');if(!el)return;el.innerHTML='<div class="ad-label">Advertisement</div>';window.atOptions={key:'be7ffe4332e1e87ba5976d1004d75a06',format:'iframe',height:250,width:300,params:{}};var s=document.createElement('script');s.src='https://www.highperformanceformat.com/be7ffe4332e1e87ba5976d1004d75a06/invoke.js';el.appendChild(s);}
function openGate(kind){loadGateAd();pendingDownload=kind;$("gateModal").classList.add("open");$("gateStep2").disabled=true;$("gateStep2").textContent="Step 2: Download "+kind.toUpperCase();}
function closeGate(){$("gateModal").classList.remove("open");pendingDownload=null;}
function doDownload(){
 var cv=$("chart");var name=($("childName").value||"chore").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-")||"chore";
 if(pendingDownload==="png"){
   cv.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name+"-chore-chart.png";a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},4000);},"image/png");
 }else{
   if(window.jspdf&&window.jspdf.jsPDF){
     var doc=new window.jspdf.jsPDF({orientation:"landscape",unit:"mm",format:"letter"});
     doc.addImage(cv.toDataURL("image/png"),"PNG",8,8,263,190);
     doc.save(name+"-chore-chart.pdf");
   }else{printChart();}
 }
 closeGate();
}
function printChart(){
 var cv=$("chart");var w=window.open("","_blank");
 if(!w){window.print();return;}
 w.document.write("<html><head><title>Chore Chart</title><style>@page{size:landscape;margin:8mm}body{margin:0}img{width:100%}</style></head><body><img src='"+cv.toDataURL("image/png")+"' onload='setTimeout(function(){window.print()},200)'></body></html>");
 w.document.close();
}
document.addEventListener("DOMContentLoaded",function(){
 if(!$("chart"))return;
 load();draw();
 ["childName","weekLabel","chores","reward","goal","markStyle","themeSel"].forEach(function(id){$(id).addEventListener("input",draw);$(id).addEventListener("change",draw);});
 document.querySelectorAll(".day-check").forEach(function(c){c.addEventListener("change",draw);});
 document.querySelectorAll("[data-preset]").forEach(function(b){b.addEventListener("click",function(){$("chores").value=(PRESETS[b.dataset.preset]||[]).join("\n");draw();});});
 document.querySelectorAll("[data-days]").forEach(function(b){b.addEventListener("click",function(){
   var mode=b.dataset.days;
   document.querySelectorAll(".day-check").forEach(function(c){
     c.checked=mode==="all"||(mode==="weekdays"&&["Mon","Tue","Wed","Thu","Fri"].indexOf(c.value)>-1)||(mode==="weekend"&&["Sat","Sun"].indexOf(c.value)>-1);
   });draw();});});
 $("btnPrint").addEventListener("click",printChart);
 $("btnPdf").addEventListener("click",function(){openGate("pdf");});
 $("btnPng").addEventListener("click",function(){openGate("png");});
 $("gateStep1").addEventListener("click",function(){window.open(SMARTLINK,"_blank","noopener");$("gateStep2").disabled=false;});
 $("gateStep2").addEventListener("click",doDownload);
 $("gateClose").addEventListener("click",closeGate);
 $("gateModal").addEventListener("click",function(e){if(e.target===this)closeGate();});
});
})();
