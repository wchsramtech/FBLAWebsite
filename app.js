/* Sylvester Community Hub - vanilla JS. All data goes through `store`, so a real API can replace it later. */
const store={get(k,d){try{const v=localStorage.getItem('sch_'+k);return v?JSON.parse(v):d}catch{return d}},
set(k,v){try{localStorage.setItem('sch_'+k,JSON.stringify(v))}catch{}}};
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const CATS={Community:'●',Schools:'■',Sports:'▲',Fundraisers:'♦',Education:'★',Arts:'♪','Government':'⚑',Family:'☺',Churches:'✚',Volunteer:'✋',Business:'$'};
const CATNAMES={Community:'Community',Schools:'Schools',Sports:'Sports',Fundraisers:'Fundraisers',Education:'Education',Arts:'Arts and Entertainment',Government:'Government',Family:'Family Activities',Churches:'Churches and Organizations',Volunteer:'Volunteer Opportunities',Business:'Local Business Events'};
const SCHOOLS=['Worth County High School','Worth County Middle School','Worth County Elementary School'];
const ev=(id,t,n,s,e,loc,cat,org,school)=>({id,title:t,date:iso(n),start:s,end:e,location:loc,category:cat,organizer:org,school:school||'',description:'Sample listing. Details are placeholders and have not been verified.',cost:'Unverified',audience:'All ages',access:'Not yet provided',contact:'Placeholder',link:'',sample:true});
const SEED=[ev('s1','Varsity Football Home Game',3,'19:00','21:30','Worth County High School stadium (placeholder)','Sports','Worth County High School','Worth County High School'),
ev('s2','Middle School Band Concert',5,'18:30','19:30','Worth County Middle School (placeholder)','Arts','Worth County Middle School','Worth County Middle School'),
ev('s3','Elementary PTO Meeting',7,'17:30','18:30','Worth County Elementary School (placeholder)','Schools','PTO','Worth County Elementary School'),
ev('s4','Community Volunteer Day',9,'09:00','12:00','Location to be confirmed','Volunteer','Local volunteers'),
ev('s5','Public Meeting (placeholder)',11,'18:00','19:00','City Hall (placeholder)','Government','City of Sylvester'),
ev('s6','Family Movie Night',13,'19:00','21:00','Location to be confirmed','Family','Community group'),
ev('s7','Church Fellowship Supper',15,'18:00','20:00','Location to be confirmed','Churches','Local congregation'),
ev('s8','Basketball Game',18,'19:00','21:00','Worth County High School gym (placeholder)','Sports','Worth County High School','Worth County High School'),
ev('s9','Fundraiser Bake Sale',21,'10:00','14:00','Location to be confirmed','Fundraisers','Local club')];
const ORGS=[['Worth County High School','Schools','Feature school. Info unverified.'],['Worth County Middle School','Schools','Info unverified.'],['Worth County Elementary School','Schools','Info unverified.'],['Example Nonprofit (placeholder)','Nonprofits','Description not yet provided.'],['Example Civic Club (placeholder)','Clubs','Description not yet provided.'],['Example Community Group (placeholder)','Community groups','Description not yet provided.'],['Best Friends Humane Society in Worth County','Nonprofits','Animal shelter and rescue. Website: bfhsworth.com. Details from public listings, not yet verified.']];
const SEEDSUBS=[{id:'p1',kind:'event',status:'pending',title:'Youth Soccer Sign-Up',date:iso(12),start:'10:00',end:'12:00',location:'Placeholder park',category:'Sports',organizer:'Sample submitter',school:'',description:'Sample pending submission.',cost:'Free',audience:'Youth',access:'',contact:'sample@example.com',link:'',mine:false},
{id:'p2',kind:'event',status:'pending',title:'Senior Center Craft Hour',date:iso(8),start:'14:00',end:'15:30',location:'Placeholder center',category:'Community',organizer:'Sample submitter',school:'',description:'Sample pending submission.',cost:'Free',audience:'Seniors',access:'',contact:'sample@example.com',link:'',mine:false},
{id:'p3',kind:'announcement',status:'pending',title:'Sample school pickup notice',body:'Sample pending announcement.',type:'School announcement',mine:false}];
let subs=store.get('subs',null);if(!subs){subs=SEEDSUBS;store.set('subs',subs)}
const L=k=>store.get(k,[]);let saved=L('saved'),intr=L('interested'),favorg=L('favorg'),sugg=L('sugg');
const allEvents=()=>[...SEED,...subs.filter(s=>s.kind==='event'&&s.status==='approved')].sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start));
const findEv=id=>allEvents().find(e=>e.id===id)||subs.find(s=>s.id===id);
const T=t=>{if(!t)return'';const[h,m]=t.split(':');return(h%12||12)+':'+m+(h<12?' AM':' PM')};
const fmt=d=>new Date(d+'T12:00').toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'});
const PN='<svg class="pn" aria-hidden="true"><use href="#pn"/></svg>';
const SPOT=[{feat:1,type:'Nonprofit • Animal welfare',name:'Best Friends Humane Society in Worth County',blurb:'Local animal shelter and rescue serving Worth County. Adopt, foster, donate, or volunteer. Also provides animal control services for the City of Sylvester and Worth County, and runs a downtown Sylvester thrift store that supports its work.',addr:'787 Ephesus Church Rd, Poulan, GA 31781',mail:'P.O. Box 5894, Sylvester, GA 31791',phone:'229-777-7774',web:'https://bfhsworth.com/',hours:'Listed publicly as Mon-Fri 10-5, Sat 10-2 (confirm before visiting)'},
{type:'Local business',name:'Your business could be here',blurb:'Local businesses are welcome. Tell us about yours below. Listings are reviewed before they appear.'},
{type:'Nonprofit / club',name:'Your organization could be here',blurb:'Churches, clubs and nonprofits can be featured with a short description, contact info and links.'}];
const spotCard=s=>`<article class="card spot ${s.feat?'feat':''}">${s.feat?'<span class="ribbon">Featured nonprofit</span>':''}<span class="mut">${s.type}</span><h3>${PN} ${esc(s.name)}</h3><p>${esc(s.blurb)}</p>${s.web?`<p><strong>Address:</strong> ${esc(s.addr)}<br><strong>Mailing:</strong> ${esc(s.mail)}<br><strong>Phone:</strong> <a href="tel:${s.phone.replace(/\D/g,'')}">${s.phone}</a><br><strong>Hours:</strong> ${esc(s.hours)}</p><div class="row"><a class="btn primary" href="${s.web}" target="_blank" rel="noopener">Visit website<span class="sr"> (opens in new tab)</span></a><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.addr)}">Directions</a></div><p class="mut">Details come from public listings and may change. Not yet verified by the organization.</p>`:`<a class="btn" href="#local-form">Get featured</a>`}</article>`;
const catBadge=c=>`<span class="badge c-${c}"><span aria-hidden="true">${CATS[c]||'●'}</span> ${esc(CATNAMES[c]||c)}</span>`;
const stBadge=s=>`<span class="badge st-${s==='edits'?'edits':s}">${{pending:'Pending review',approved:'Approved',rejected:'Rejected',edits:'Edits requested'}[s]}</span>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';$('#live').textContent=m;setTimeout(()=>t.style.display='none',2500)};
const toggle=(arr,id,key)=>{const i=arr.indexOf(id);i<0?arr.push(id):arr.splice(i,1);store.set(key,arr);return i<0};
const cal={mode:'month',cur:new Date(),q:'',cat:'',school:''};

function card(e){const sv=saved.includes(e.id),it=intr.includes(e.id);
return `<article class="card"><div>${catBadge(e.category)}${e.school?`<span class="badge">School event</span>`:''}${e.sample?'<span class="badge">Sample</span>':'<span class="badge st-approved">Community-submitted, approved</span>'}</div>
<h3>${esc(e.title)}</h3><p class="mut"><time datetime="${e.date}">${fmt(e.date)}</time>, ${T(e.start)}${e.end?' to '+T(e.end):''}<br>${esc(e.location)}</p>
<div class="row"><button class="btn sm" data-a="open" data-id="${e.id}">Details</button>
<button class="btn sm" aria-pressed="${sv}" data-a="save" data-id="${e.id}">${sv?'Saved':'Save'}</button>
<button class="btn sm" aria-pressed="${it}" data-a="int" data-id="${e.id}">I'm Interested</button>
<button class="btn sm" data-a="share" data-id="${e.id}">Share</button></div></article>`}
function filtered(){return allEvents().filter(e=>(!cal.cat||e.category===cal.cat)&&(!cal.school||e.school===cal.school||(cal.school==='any'&&e.school))&&(!cal.q||(e.title+e.description+e.location+e.organizer).toLowerCase().includes(cal.q.toLowerCase())))}
const evUrl=e=>location.href.split('#')[0]+'#event-'+e.id;

function viewHome(){const up=allEvents().filter(e=>e.date>=iso(0)).slice(0,6);
return `<section class="hero"><span class="fp a">${PN}</span><span class="fp b">${PN}</span><span class="fp c">${PN}</span><div class="in"><span class="kicker">Sylvester, Georgia • Peanut Country</span><h1>Shell yeah, it's happening in Sylvester!</h1><p>Find events, cheer on Worth County schools, back local nonprofits and businesses, and add your own happenings. Submissions are reviewed before they appear.</p><a class="btn primary" href="#submit">+ Create an Event</a> <a class="btn" href="#calendar">Browse calendar</a> <a class="btn" href="#local">Local Spotlight</a></div></section>
<h2>Local Spotlight</h2><div class="grid">${spotCard(SPOT[0])}</div><p><a href="#local">More local nonprofits &amp; businesses</a></p>
<h2>Upcoming events</h2><div class="grid">${up.map(card).join('')}</div>
<h2>Latest announcements</h2>${annList(2)}<p><a href="#community">All announcements, organizations &amp; suggestions</a></p>`}

function viewCalendar(){const cats=Object.keys(CATS).map(c=>`<option value="${c}" ${cal.cat===c?'selected':''}>${CATNAMES[c]}</option>`).join('');
const m=['month','week','day','list'].map(x=>`<button class="btn sm" aria-pressed="${cal.mode===x}" data-a="mode" data-id="${x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('');
return `<h1>Community Calendar</h1><div class="tools"><label>Search<input id="q" type="search" value="${esc(cal.q)}"></label>
<label>Category<select id="fc"><option value="">All</option>${cats}</select></label>
<label>School<select id="fs"><option value="">All events</option><option value="any" ${cal.school==='any'?'selected':''}>All school events</option>${SCHOOLS.map(s=>`<option ${cal.school===s?'selected':''}>${s}</option>`).join('')}</select></label>
<div role="group" aria-label="Calendar view">${m}</div></div>
<details><summary>Legend (symbol + label)</summary><p>${Object.keys(CATS).map(catBadge).join(' ')}</p></details>
<div id="calbody">${calBody()}</div>`}
function calBody(){const f=filtered(),c=cal.cur;
const nav=`<div class="row"><button class="btn sm" data-a="prev">Previous</button><button class="btn sm" data-a="today">Today</button><button class="btn sm" data-a="next">Next</button></div>`;
const byDay=d=>f.filter(e=>e.date===d);
const dayList=d=>{const l=byDay(d);return l.length?l.map(card).join(''):'<p class="mut">No events.</p>'};
if(cal.mode==='list')return `<div class="grid">${f.filter(e=>e.date>=iso(0)).map(card).join('')||'<p>No matching upcoming events.</p>'}</div>`;
if(cal.mode==='day'){const d=c.toISOString().slice(0,10);return `${nav}<h2>${fmt(d)}</h2><div class="grid">${dayList(d)}</div>`}
if(cal.mode==='week'){const s=new Date(c);s.setDate(c.getDate()-c.getDay());let h=`${nav}<h2>Week of ${fmt(s.toISOString().slice(0,10))}</h2>`;
for(let i=0;i<7;i++){const d=new Date(s);d.setDate(s.getDate()+i);const k=d.toISOString().slice(0,10);h+=`<h3>${fmt(k)}</h3><div class="grid">${dayList(k)}</div>`}return h}
const y=c.getFullYear(),mo=c.getMonth(),first=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate();
let h=`${nav}<h2>${c.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</h2><table class="cal"><thead><tr>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<th scope="col">${d}</th>`).join('')}</tr></thead><tbody><tr>`;
for(let i=0;i<first;i++)h+='<td></td>';
for(let d=1;d<=n;d++){const k=`${y}-${String(mo+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
if((first+d-1)%7===0&&d>1)h+='</tr><tr>';
h+=`<td class="${k===iso(0)?'today':''}"><span class="n">${d}</span>${byDay(k).map(e=>`<button data-a="open" data-id="${e.id}" aria-label="${esc(e.title)}, ${CATNAMES[e.category]}, ${fmt(k)}"><span aria-hidden="true">${CATS[e.category]}</span> ${esc(e.title)}</button>`).join('')}</td>`}
return h+'</tr></tbody></table>'}

function viewLocal(){return `<h1>Local Spotlight</h1><p>Support the nonprofits and businesses that make Sylvester and Worth County home. Listings are placeholders or public information until each organization confirms its details.</p><div class="grid">${SPOT.map(spotCard).join('')}</div>
<section class="cta" id="local-form"><h2 style="margin-top:0">Feature your organization or business</h2><form class="f" id="sugform"><input type="hidden" name="type" value="Feature a local organization or business"><label>Name, website, contact and a short description<textarea name="text" required rows="4"></textarea></label><p><button class="btn primary">Send for review</button></p><p class="mut">Demo: saved on this device only. No server receives it yet.</p></form></section>`}
function viewSchools(){return `<h1>Worth County Schools</h1><p>School events appear here and in the unified calendar, marked as school events. Anyone can submit; <strong>no one is verified as an authorized school representative yet</strong>, so every submission is reviewed first.</p>
${SCHOOLS.map((s,i)=>`<section class="card" style="margin-bottom:14px"><h2 style="margin-top:0">${s}${i===0?' (featured)':''}</h2><p class="mut">Contact and website: placeholder, not yet verified.</p>
<div class="grid">${allEvents().filter(e=>e.school===s&&e.date>=iso(0)).map(card).join('')||'<p>No upcoming events listed.</p>'}</div>
<p><a class="btn primary" href="#submit-${i}">Submit an event for this school</a></p></section>`).join('')}
<p>Event types schools can submit: games, concerts, plays, graduation, PTO meetings, fundraisers, club meetings, student activities, academic events.</p>`}

function annList(max){const a=subs.filter(s=>s.kind==='announcement'&&s.status==='approved');const seed=[{title:'Welcome to the hub (sample)',body:'Sample announcement. Real notices appear here after review.',type:'Community notice'}];
const l=[...a,...seed].slice(0,max||99);return l.map(x=>`<article class="card" style="margin-bottom:8px"><span class="badge">${esc(x.type)}</span><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></article>`).join('')}
function viewCommunity(){return `<h1>Community</h1><h2>Announcements</h2>${annList()}
<details><summary>Submit an announcement (reviewed before publishing)</summary><form class="f" id="annform"><label>Type<select name="type"><option>Local update</option><option>School announcement</option><option>Community notice</option><option>Public meeting</option><option>Important reminder</option><option>Organization update</option></select></label><label>Title<input name="title" required></label><label>Message<textarea name="body" required rows="3"></textarea></label><p><button class="btn primary">Submit for review</button></p></form></details>
<h2>Organization directory</h2><div class="grid">${ORGS.map((o,i)=>{const f=favorg.includes(o[0]);return `<article class="card"><span class="badge">${o[1]}</span><h3>${o[0]}</h3><p>${o[2]}</p><p class="mut">Contact / links: placeholder (unverified)</p><button class="btn sm" aria-pressed="${f}" data-a="fav" data-id="${i}">${f?'Favorited':'Favorite'}</button></article>`}).join('')}</div>
<h2>Suggestions &amp; corrections</h2><form class="f" id="sugform"><label>Type<select name="type"><option>New event</option><option>New organization</option><option>Local activity</option><option>Community resource</option><option>Correction to event information</option></select></label><label>Details<textarea name="text" required rows="3"></textarea></label><p><button class="btn primary">Send suggestion</button></p><p class="mut">Stored on this device only in this demo; there is no server to receive it yet.</p></form>`}

function viewSubmit(pre){const f=n=>pre&&pre[n]||'';const cats=Object.keys(CATS).map(c=>`<option value="${c}" ${f('category')===c?'selected':''}>${CATNAMES[c]}</option>`).join('');
const eg=pre&&pre.edit?subs.find(s=>s.id===pre.edit):null;
return `<h1>${pre&&pre.school?'Submit a school event':'Create an Event'}</h1><p>Submissions enter a pending queue. An administrator approves, rejects, or requests edits. Pending events are never shown as verified.</p>
<form class="f" id="evform" ${eg?`data-edit="${eg.id}"`:''}><label>Event title<input name="title" required value="${esc(eg?.title)}"></label><label>Description<textarea name="description" required rows="3">${esc(eg?.description)}</textarea></label>
<label>Date<input type="date" name="date" required value="${esc(eg?.date)}"></label><label>Start time<input type="time" name="start" required value="${esc(eg?.start)}"></label><label>End time<input type="time" name="end" value="${esc(eg?.end)}"></label>
<label>Location<input name="location" required value="${esc(eg?.location)}"></label><label>Category<select name="category">${cats}</select></label>
<label>School (if a school event)<select name="school"><option value="">Not a school event</option>${SCHOOLS.map(s=>`<option ${f('school')===s?'selected':''}>${s}</option>`).join('')}</select></label>
<label>Organizer<input name="organizer" required value="${esc(eg?.organizer)}"></label><label>Hosting organization<input name="host" value="${esc(eg?.host)}"></label>
<label>Contact information<input name="contact" required value="${esc(eg?.contact)}"></label><label>Registration link<input type="url" name="link" value="${esc(eg?.link)}"></label>
<label>Cost<select name="cost"><option>Free</option><option>Paid</option></select></label><label>Target audience<input name="audience" value="${esc(eg?.audience)}"></label>
<label>Accessibility accommodations<input name="access" value="${esc(eg?.access)}"></label><label>Flyer or image (small file, optional)<input type="file" name="img" accept="image/*"></label>
<p class="mut">Submitting does not make you a verified school representative.</p><p><button class="btn primary">Submit for review</button></p></form>`}

function viewMine(){const mine=subs.filter(s=>s.mine),ev2=ids=>ids.map(findEv).filter(Boolean);
const list=a=>a.length?`<div class="grid">${a.map(card).join('')}</div>`:'<p class="mut">Nothing yet.</p>';
return `<h1>My Community</h1><p class="mut">Stored only in this browser on this device. This is not an account; clearing browser data removes it.</p>
<h2>Saved events</h2>${list(ev2(saved))}<h2>Events I'm interested in</h2>${list(ev2(intr).filter(e=>e.date>=iso(0)))}
<p class="mut">"Interested" is not a registration.</p>
<h2>My submissions</h2>${mine.length?mine.map(s=>`<article class="card" style="margin-bottom:8px">${stBadge(s.status)} <strong>${esc(s.title)}</strong> ${s.note?`<p>Admin note: ${esc(s.note)}</p>`:''}${s.status==='edits'?`<a class="btn sm" href="#edit-${s.id}">Edit and resubmit</a>`:''}</article>`).join(''):'<p class="mut">None yet.</p>'}
<h2>Favorite organizations</h2>${favorg.length?'<ul>'+favorg.map(i=>`<li>${ORGS[i][0]}</li>`).join('')+'</ul>':'<p class="mut">None yet.</p>'}
<p><button class="btn" data-a="clear">Clear all my data on this device</button></p>`}

function viewAdmin(){const row=s=>`<article class="card" style="margin-bottom:8px">${stBadge(s.status)} <span class="badge">${s.kind}</span><strong>${esc(s.title)}</strong><p>${esc(s.description||s.body)}</p>${s.date?`<p class="mut">${fmt(s.date)} · ${esc(s.location)}</p>`:''}${s.note?`<p>Note: ${esc(s.note)}</p>`:''}
<div class="row"><button class="btn sm" data-a="mod" data-id="${s.id}" data-v="approved">Approve</button><button class="btn sm" data-a="mod" data-id="${s.id}" data-v="rejected">Reject</button><button class="btn sm" data-a="mod" data-id="${s.id}" data-v="edits">Request edits</button></div></article>`;
const g=st=>subs.filter(s=>s.status===st);
return `<h1>Administrator dashboard (demo)</h1><p><strong>Demonstration only.</strong> There is no login. Anyone using this page can moderate, so this is not secure and not a production system.</p>
<h2>Pending (${g('pending').length})</h2>${g('pending').map(row).join('')||'<p>None.</p>'}<h2>Edits requested</h2>${g('edits').map(row).join('')||'<p>None.</p>'}<h2>Approved</h2>${g('approved').map(row).join('')||'<p>None.</p>'}<h2>Rejected (not published)</h2>${g('rejected').map(row).join('')||'<p>None.</p>'}`}

function viewAbout(){return `<h1>About</h1><p>A community-run hub for Sylvester, Georgia. All listings shown are sample placeholders until real, verified information is added.</p>
<h2>What works now (front-end demo)</h2><ul><li>Event submission, moderation queue, approve/reject/request edits</li><li>Calendar (month/week/day/list), search, filters, save, interested, share</li><li>Announcements, directory, suggestions, My Community, all in localStorage</li></ul>
<h2>Not implemented</h2><ul><li>Real accounts or authentication</li><li>Cloud storage, multiple administrators, verified school accounts</li><li>Email notifications, reminders, calendar sync, public API</li></ul>
<p>All data access goes through the <code>store</code> object in <code>js/app.js</code>, the place to swap in a real backend later.</p>`}

const VIEWS={home:viewHome,calendar:viewCalendar,schools:viewSchools,local:viewLocal,community:viewCommunity,submit:()=>viewSubmit(),mine:viewMine,admin:viewAdmin,about:viewAbout};
function route(){let h=location.hash.slice(1)||'home';if(h==='local-form')h='local';const main=$('#main');let html;
if(h.startsWith('event-')){html=viewCalendar();setTimeout(()=>openEv(h.slice(6)),0)}
else if(h.startsWith('submit-')){html=viewSubmit({school:SCHOOLS[+h.slice(7)],category:'Schools'})}
else if(h.startsWith('edit-')){html=viewSubmit({edit:h.slice(5)})}
else html=(VIEWS[h]||viewHome)();
main.innerHTML=html;main.focus();document.title=($('h1',main)?.textContent||'Home')+' | Sylvester Community Hub'}
function refresh(){const y=scrollY;route();scrollTo(0,y)}
function openEv(id){const e=findEv(id);if(!e)return;$('#dbody').innerHTML=`<h2 id="dt">${esc(e.title)}</h2>${catBadge(e.category)}${e.sample?'<span class="badge">Sample, unverified</span>':''}<p><time datetime="${e.date}">${fmt(e.date)}</time>, ${T(e.start)}${e.end?' to '+T(e.end):''}</p><p><strong>Location:</strong> ${esc(e.location)}</p><p>${esc(e.description)}</p><p><strong>Organizer:</strong> ${esc(e.organizer)}${e.host?' / '+esc(e.host):''}<br><strong>Cost:</strong> ${esc(e.cost)}<br><strong>Audience:</strong> ${esc(e.audience)}<br><strong>Accessibility:</strong> ${esc(e.access||'Not provided')}<br><strong>Contact:</strong> ${esc(e.contact)}</p>${e.img?`<img src="${e.img}" alt="Event flyer" style="max-width:100%">`:''}${/^https?:/.test(e.link)?`<p><a class="btn" href="${esc(e.link)}" target="_blank" rel="noopener">Registration link</a></p>`:''}`;$('#dlg').showModal()}
function openShare(id){const e=findEv(id),u=evUrl(e),t=encodeURIComponent(e.title),eu=encodeURIComponent(u);
$('#dbody').innerHTML=`<h2 id="dt">Share: ${esc(e.title)}</h2><div class="row"><button class="btn" data-a="copy" data-u="${esc(u)}">Copy link</button>${navigator.share?`<button class="btn" data-a="native" data-u="${esc(u)}" data-id="${e.id}">Share via device</button>`:''}
<a class="btn" href="mailto:?subject=${t}&body=${eu}">Email</a><a class="btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${eu}">Facebook</a><a class="btn" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${t}&url=${eu}">X</a></div><p class="mut">Link works for you on this device; in this demo, community-submitted events are not stored on a server for others.</p>`;$('#dlg').showModal()}

document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
if(a==='open')openEv(id);
else if(a==='save'){toast(toggle(saved,id,'saved')?'Event saved':'Removed from saved');refresh()}
else if(a==='int'){toast(toggle(intr,id,'interested')?'Marked as interested':'Interest removed');refresh()}
else if(a==='share')openShare(id);
else if(a==='copy'){try{await navigator.clipboard.writeText(b.dataset.u)}catch{prompt('Copy this link:',b.dataset.u)}toast('Link copied');$('#dlg').close()}
else if(a==='native'){try{await navigator.share({title:findEv(id).title,url:b.dataset.u})}catch{}}
else if(a==='fav'){toggle(favorg,+id,'favorg');refresh()}
else if(a==='mode'){cal.mode=id;refresh()}
else if(['prev','next','today'].includes(a)){const d=cal.cur,s=a==='next'?1:-1;if(a==='today')cal.cur=new Date();else if(cal.mode==='month')d.setMonth(d.getMonth()+s);else d.setDate(d.getDate()+s*(cal.mode==='week'?7:1));$('#calbody').innerHTML=calBody();$('#live').textContent='Calendar updated'}
else if(a==='mod'){const s=subs.find(x=>x.id===id);s.status=b.dataset.v;if(s.status==='edits')s.note=prompt('What edits are needed?')||'Please review and update details.';store.set('subs',subs);toast('Marked '+s.status);refresh()}
else if(a==='clear'&&confirm('Clear saved events, interests, favorites and your submissions on this device?')){subs=subs.filter(s=>!s.mine);saved=[];intr=[];favorg=[];['saved','interested','favorg'].forEach(k=>store.set(k,[]));store.set('subs',subs);refresh()}});
document.addEventListener('input',e=>{if(e.target.id==='q'||e.target.id==='fc'||e.target.id==='fs'){cal.q=$('#q').value;cal.cat=$('#fc').value;cal.school=$('#fs').value;$('#calbody').innerHTML=calBody()}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
if(f.id==='evform'){let img='';const file=f.img.files[0];if(file&&file.size<300000)img=await new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(file)});else if(file)toast('Image too large for demo (300 KB max); submitted without it');delete d.img;
const eid=f.dataset.edit;const rec={...d,img,kind:'event',status:'pending',mine:true,id:eid||'u'+Date.now()};
subs=eid?subs.map(s=>s.id===eid?{...rec,note:''}:s):[...subs,rec];store.set('subs',subs);toast('Submitted for review');location.hash='mine'}
else if(f.id==='annform'){subs.push({...d,kind:'announcement',status:'pending',mine:true,id:'a'+Date.now()});store.set('subs',subs);toast('Announcement sent for review');f.reset()}
else if(f.id==='sugform'){sugg.push({...d,at:Date.now()});store.set('sugg',sugg);toast('Suggestion saved on this device');f.reset()}});
$('#dclose').onclick=()=>$('#dlg').close();addEventListener('hashchange',route);route();
