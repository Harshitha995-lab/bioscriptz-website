const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>20),{passive:true});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(e){const n=+e.dataset.n,p=e.dataset.p||'',s=e.dataset.s||'';let t0;
requestAnimationFrame(function f(t){t0??=t;const k=Math.min((t-t0)/1600,1);e.textContent=p+Math.round(n*(1-Math.pow(1-k,3))).toLocaleString('en-US')+s;if(k<1)requestAnimationFrame(f)})}
if(!still&&'IntersectionObserver'in window){
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.remove('wait');if(x.target.dataset.n)count(x.target);io.unobserve(x.target)}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight)e.classList.add('wait');io.observe(e)});
document.querySelectorAll('.stats b').forEach(count);
}

(()=>{
if(!document.getElementById("quiz"))return;
const A=[
 {n:'Visibility',stuck:'Your buyers rarely see you.',need:'A steady presence, before any funnel or hiring.',steps:['Choose one platform where your buyers already are.','Post three times a week for four weeks.','Comment daily on five posts your buyers read.'],skip:'Paid ads and new hires.'},
 {n:'Trust',stuck:'People find you but are not convinced.',need:'Clear positioning and proof.',steps:['Write one line: who you help and what changes for them.','Rewrite your headline and About around it.','Feature one piece of proof: a result, a story or a client quote you may share.'],skip:'Posting more until the message is clear.'},
 {n:'Leads',stuck:'Enquiries are too few or too random.',need:'A funnel that gives every post a next step.',steps:['Pick one offer to point people to.','Make one page or booking link for it.','End two posts a week with that next step.'],skip:'Adding more platforms.'},
 {n:'Outreach and follow-up',stuck:'Interest and cold outreach are not turning into calls.',need:'A simple, repeatable way to reach out and follow up.',steps:['List 30 buyers who fit.','Contact five a day with a message about their problem, not your pitch.','Follow up on day 2, day 7 and day 21.'],skip:'Longer scripts and more automation.'},
 {n:'Team',stuck:'You are the bottleneck.',need:'Hand off repeat work before you chase more demand.',steps:['Track your time for one week.','Write down the three tasks you repeat most.','Give one to a freelancer or new hire with a one-page checklist.'],skip:'A big campaign you cannot deliver on.'}];
const Q=[
 [0,'How often do your buyers see you online?',['Every week, and they respond','Sometimes, when I find time','Almost never']],
 [1,'A buyer opens your profile. What happens?',['They get what I do in seconds','They would have to dig','It reads like a CV, or it is empty']],
 [2,'Where do new leads come from?',['A steady source I can name','Mostly referrals, up and down','I am not getting enough']],
 [3,'You message or call someone cold, or someone shows interest. Then?',['It often becomes a call','I follow up when I remember','I avoid it, or it goes quiet']],
 [4,'If your work doubled next month?',['My team could handle it','It would be a struggle','It all depends on me']],
 [-1,'What would help most to double your business?',['More people knowing me','People trusting me faster','More enquiries','Closing more of them','More hands']]];
const box=document.getElementById('quiz');let i,sc,ans;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function puzzle(gap){const w=el('div','pz');w.setAttribute('aria-hidden','true');A.forEach((a,k)=>{const done=sc[k]!=null,p=el('div','pc'+(done?' on':'')+(k===gap?' gap':''),a.n);w.append(p)});return w}
function start(){i=0;sc=[null,null,null,null,null];ans=[];ask()}
function ask(){const [k,q,o]=Q[i];box.textContent='';box.append(puzzle(),el('p','count','Question '+(i+1)+' of '+Q.length),el('h3','q',q));
 o.forEach((t,n)=>{const b=el('button','opt',t);b.type='button';b.onclick=()=>{ans.push(t);if(k>=0)sc[k]=n;else if(sc[n]>0)sc[n]+=.5;++i<Q.length?ask():result();if(i>0)box.querySelector('h3').focus({preventScroll:true})};box.append(b)});
 box.querySelector('h3').tabIndex=-1}
function result(){const max=Math.max(...sc),k=max>0?sc.indexOf(max):-1,a=A[k];box.textContent='';box.append(puzzle(k));
 const h=el('h3','q',k<0?'No obvious gap.':'Your missing piece: '+a.n);h.tabIndex=-1;box.append(h);
 const stuck=k<0?'Your basics look in place.':a.stuck,need=k<0?'To scale what already works.':a.need,steps=k<0?['Find which posts and channels brought your last ten clients.','Do more of the top one.','Decide what you will hand off next.']:a.steps;
 box.append(el('p','big-line',stuck),el('p','count','What you need now'),el('p',null,need));
 const ol=el('ol','plan');steps.forEach(s=>ol.append(el('li',null,s)));box.append(el('p','count','Your next three steps'),ol);
 if(k>=0)box.append(el('p','skip','Leave for later: '+a.skip));
 const also=A.filter((x,n)=>n!==k&&sc[n]>=1).map(x=>x.n);if(also.length)box.append(el('p','skip','Also worth a look: '+also.join(', ')+'.'));
 const nx=el('div','next');nx.append(el('h3',null,'Want a second opinion?'),el('p',null,'Copy your result, then paste it into your booking so we start from your gap.'));
 const c=el('button','btn ghost','Copy my result'),said=el('p','said');c.type='button';said.setAttribute('role','status');
 const link=el('a','btn','Book a 1:1 call on Topmate →');link.href='https://topmate.io/harshitha_v27/';link.target='_blank';link.rel='noopener';
 const text=['My growth check: '+(k<0?'no obvious gap':'stuck on '+a.n),'',...Q.map((q,n)=>q[1]+' '+ans[n])].join('\n');
 c.onclick=()=>{const fail=()=>{const t=el('textarea');t.value=text;t.rows=8;said.textContent='Copy the text below.';said.append(t);t.select()};navigator.clipboard?navigator.clipboard.writeText(text).then(()=>said.textContent='Copied.',fail):fail()};
 const row=el('div','row2');row.append(link,c);nx.append(row,said);box.append(nx);
 const r=el('button','again','Start again');r.type='button';r.onclick=start;box.append(r)}
start();
})();
