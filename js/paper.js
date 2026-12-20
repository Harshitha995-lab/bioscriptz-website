(function(){
function rng(s){return function(){s=(s*9301+49297)%233280;return s/233280}}
function tear(el,i){
  var amp=parseFloat(el.dataset.amp||5),r=rng(i*37+11),p=[],j=function(a){var v=r()*a;return(r()<.07?v*2.1:v).toFixed(1)};
  var x,y;
  for(x=0;x<=100;x+=3.2)p.push(x.toFixed(1)+'% '+j(amp)+'px');
  for(y=6;y<=94;y+=9)p.push('calc(100% - '+j(amp)+'px) '+y+'%');
  for(x=100;x>=0;x-=3.2)p.push(x.toFixed(1)+'% calc(100% - '+j(amp)+'px)');
  for(y=94;y>=6;y-=9)p.push(j(amp)+'px '+y+'%');
  el.style.clipPath='polygon('+p.join(',')+')';
}
function strips(el,k){
  var cols=el.dataset.layers.split(','),from=el.dataset.from;
  el.style.background=from;el.innerHTML='';
  var h=el.offsetHeight||70;
  cols.forEach(function(c,n){
    var r=rng(k*91+n*17+5),w=document.createElement('div'),b=document.createElement('i');
    var base=n*(h/ (cols.length+1))+4,pts=[];
    w.style.cssText='position:absolute;left:-2%;width:104%;top:0;bottom:0;filter:drop-shadow(0 -3px 3px rgba(40,48,48,.18))';
    for(var x=0;x<=100;x+=2){var y=base+Math.sin(x/9+n*2)*6+r()*6;pts.push(x+'% '+y.toFixed(1)+'px')}
    pts.push('100% 100%','0 100%');
    b.style.cssText='top:0;height:100%;background:'+c+';clip-path:polygon('+pts.join(',')+')';
    w.appendChild(b);el.appendChild(w);
  });
}
function curtain(){
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var c=document.createElement('div');c.className='curtain';
  [['#A9CFA6','0s'],['#3A8844','.14s'],['#F7F4E8','.28s']].forEach(function(p){var i=document.createElement('i');i.style.background=p[0];i.style.setProperty('--d',p[1]);c.appendChild(i)});
  document.body.appendChild(c);setTimeout(function(){c.remove()},2200);
}
function init(){
  curtain();
  document.querySelectorAll('.paper-in,.cut>span').forEach(function(e,i){if(e.classList.contains('paper-in'))tear(e,i)});
  document.querySelectorAll('.strips').forEach(strips);
  document.querySelectorAll('.dots').forEach(function(d){var n=+d.dataset.n,f=document.createDocumentFragment();for(var i=0;i<n;i++)f.appendChild(document.createElement('i'));d.appendChild(f)});
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
  document.querySelectorAll('.reveal').forEach(function(e,n){var k=Array.prototype.indexOf.call(e.parentNode.children,e);e.style.setProperty('--d',Math.min(k,4)*110+'ms');io?io.observe(e):e.classList.add('in')});
  var mb=document.querySelector('.menu-btn'),ln=document.querySelector('.links');
  if(mb)mb.addEventListener('click',function(){ln.classList.toggle('open')});
  var f=document.getElementById('contact-form');
  if(f)f.addEventListener('submit',function(ev){ev.preventDefault();var d=new FormData(f);
    var body='Name: '+d.get('name')+'\nCompany: '+d.get('company')+'\nLinkedIn / Instagram: '+d.get('link')+'\nWhat I need help with: '+d.get('need')+'\n\n'+d.get('msg');
    location.href='mailto:harshithav.workk@gmail.com?subject='+encodeURIComponent('Call request from '+d.get('name'))+'&body='+encodeURIComponent(body)});
}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){});
document.addEventListener('DOMContentLoaded',init);
window.addEventListener('load',function(){document.querySelectorAll('.strips').forEach(strips)});
})();

(function(){try{var els=document.querySelectorAll('.cbr .col,.ribbon .track');if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('paused',!e.isIntersecting)})});els.forEach(function(e){io.observe(e)})}catch(e){}})();
