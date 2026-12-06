/* Mã xử lý của thiệp: lịch, đếm ngược, album, form xác nhận, nhạc.
   Thông tin thiệp nằm ở config.js. */
{
const C=window.WEDDING_CONFIG;
/* Tải lại trang luôn mở từ đầu thiệp, không nhớ vị trí cuộn cũ */
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.scrollTo(0,0);
const GAL=C.gallery.map(g=>typeof g==='string'?g:g.src);
const LAND=new Set(C.gallery.filter(g=>g.wide).map(g=>g.src));

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T='<span class="tbd">Đang cập nhật</span>';
const v=s=>s?esc(s):T;
const WD=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'];
const p2=n=>String(n).padStart(2,'0');
const D=C.date?new Date(C.date):null;
const ok=D&&!isNaN(D);
const fmt=d=>p2(d.getDate())+'.'+p2(d.getMonth()+1)+'.'+d.getFullYear();
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),1800)};
const copy=async(txt,msg)=>{try{await navigator.clipboard.writeText(txt);toast(msg||'Đã sao chép')}catch(e){toast('Không sao chép được, bạn giữ để chọn chữ nhé')}};

if(ok)$('heroDate').textContent=WD[D.getDay()]+' · '+fmt(D);

/* Góc khung kiểu kumiko và ghim bản đồ cho thẻ sự kiện */
const CORNERS=['c-tl','c-tr','c-bl','c-br'].map(c=>`<svg class="cn ${c}" viewBox="0 0 26 26" aria-hidden="true"><path d="M1 25V1h24M6 25V6h19M11 16v-5h5"/></svg>`).join('');
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-7.2 7-12.5a7 7 0 0 0-14 0C5 14.8 12 22 12 22zm0-9.6a2.9 2.9 0 1 0 0-5.8 2.9 2.9 0 0 0 0 5.8z" fill-rule="evenodd"/></svg>';
$('evList').innerHTML=C.events.map(e=>{
  const ed=e.date?new Date(e.date+'T00:00'):null;const has=ed&&!isNaN(ed);
  const time=e.time||'';
  const map=/^https:\/\//.test(e.map)?`<a class="map" href="${esc(e.map)}" target="_blank" rel="noopener">${PIN}Chỉ đường</a>`:'';
  return `<div class="ev rv">${CORNERS}<span class="wm" aria-hidden="true">囍</span><h3>${esc(e.title)}</h3><div class="k">Được tổ chức tại</div><div class="place">${v(e.place)}</div>${e.hall?`<div class="hall">${esc(e.hall)}</div>`:''}<div class="addr">${e.addr?esc(e.addr):''}${e.oldAddr?`<span class="old">(${esc(e.oldAddr)})</span>`:''}</div><div class="k">Vào lúc</div><div class="when">${time?esc(time):'--:--'}</div><div class="dayrow">${has?`<span>${WD[ed.getDay()]}</span><span>${fmt(ed)}</span>`:`<span>${T}</span>`}</div>${map}</div>`}).join('');

if(ok){
  const y=D.getFullYear(),m=D.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();
  $('calTitle').textContent='Tháng '+(m+1)+' · '+y;
  let g=['T2','T3','T4','T5','T6','T7','CN'].map(w=>`<div class="wd">${w}</div>`).join('')+'<div></div>'.repeat(first);
  for(let d=1;d<=n;d++)g+=`<div class="d${d===D.getDate()?' on':''}">${d}</div>`;
  $('calBody').innerHTML=`<div class="grid7">${g}</div><div class="cd" id="cd"><div><b id="cdD">0</b><span>Ngày</span></div><div><b id="cdH">0</b><span>Giờ</span></div><div><b id="cdM">0</b><span>Phút</span></div><div><b id="cdS">0</b><span>Giây</span></div></div><p class="note" id="cdNote"></p>`;
  const tick=()=>{let s=Math.max(0,Math.floor((D-new Date())/1000));
    $('cdD').textContent=Math.floor(s/86400);$('cdH').textContent=p2(Math.floor(s%86400/3600));$('cdM').textContent=p2(Math.floor(s%3600/60));$('cdS').textContent=p2(s%60);
    $('cdNote').textContent=s?'':'Hôm nay là ngày vui của chúng mình!'};
  tick();setInterval(tick,1000);
}else{$('calBody').innerHTML='<p class="note">Ngày cưới sẽ sớm được cập nhật tại đây.</p>'}

/* Biểu tượng nét mảnh cho timeline */
const ICON={
  arch:'<path d="M14 58V26Q14 8 32 8T50 26v32M19 58V27q0-14 13-14t13 14v31M10 58h9M45 58h9"/><path d="M20 14q5 14 1 30M44 14q-5 14-1 30"/><circle cx="14" cy="25" r="3"/><circle cx="19" cy="14" r="3"/><circle cx="32" cy="8" r="3.5"/><circle cx="45" cy="14" r="3"/><circle cx="50" cy="25" r="3"/><path d="M25 9q-3-4-7-2M39 9q3-4 7-2M10 30q-3 3-1 7M54 30q3 3 1 7"/>',
  rings:'<ellipse cx="25" cy="40" rx="13" ry="11"/><ellipse cx="25" cy="40" rx="10" ry="8.5"/><ellipse cx="40" cy="40" rx="13" ry="11"/><ellipse cx="40" cy="40" rx="10" ry="8.5"/><path d="M21 24l4-5 4 5-4 5zM21 24h8M25 19v10"/><path d="M14 16l-3-3M25 13v-4M36 16l3-3"/>',
  glasses:'<g transform="translate(22 16) rotate(-16)"><path d="M-6 0h12M-6 0q0 20 6 22 6-2 6-22M-5.5 7h11M0 22v18M-6 41q6-2 12 0"/></g><g transform="translate(42 16) rotate(16)"><path d="M-6 0h12M-6 0q0 20 6 22 6-2 6-22M-5.5 7h11M0 22v18M-6 41q6-2 12 0"/></g><circle cx="32" cy="8" r="1.2"/><circle cx="35" cy="4" r=".9"/><circle cx="29" cy="3.5" r=".9"/><path d="M16 6l-3-3M48 6l3-3"/>'
};
$('tlList').innerHTML=C.timeline.map(([t,a,b,ic])=>`<li class="rv">${ICON[ic]?`<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">${ICON[ic]}</svg>`:''}<time>${t?esc(t):'--:--'}</time><div class="what">${esc(a)}${b?`<small>${esc(b)}</small>`:''}</div></li>`).join('');

$('banks').innerHTML=C.banks.map((b,i)=>`<div class="bank"><div class="who">${esc(b.who)}</div><div class="qrbox">${b.qr?`<img class="qr" src="${esc(b.qr)}" alt="Mã QR chuyển khoản">`:'<span>Mã QR</span>'}</div><div class="bn">${b.holder?esc(b.holder):''}</div><div class="bn">${b.bank?esc(b.bank):''}</div><div class="acc">${b.acc?esc(b.acc):T}</div>${b.acc?`<button class="cp" data-acc="${i}" type="button">Sao chép</button>`:''}</div>`).join('');
$('banks').addEventListener('click',e=>{const b=e.target.closest('[data-acc]');if(b)copy(C.banks[+b.dataset.acc].acc,'Đã sao chép số tài khoản')});
const gift=$('gift');
/* Mở cửa sổ (xem ảnh, quà mừng) thì khoá cuộn trang phía sau, đóng thì mở lại */
const openDlg=d=>{try{d.showModal()}catch(_){d.setAttribute('open','')}document.documentElement.classList.add('modal')};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>document.documentElement.classList.remove('modal')));
$('giftBtn').onclick=()=>openDlg(gift);
$('giftX').onclick=()=>gift.close();
gift.addEventListener('click',e=>{if(e.target===gift)gift.close()});

/* Gallery */
const strip=$('strip');
strip.innerHTML=GAL.map((s,i)=>`<button type="button" data-i="${i}" class="${LAND.has(s)?'land':''}" aria-label="Xem ảnh ${i+1}"><img src="${s}" alt="Ảnh cưới ${i+1}" loading="lazy"></button>`).join('');
let cur=0;const items=[...strip.children];
const setCount=()=>{$('gCount').textContent=(cur+1)+' / '+GAL.length};
/* Điện thoại: ảnh đang xem nằm giữa; PC: ảnh đang xem nằm sát lề trái nội dung */
const wide=matchMedia('(min-width:900px)');
// Cuộn ngang bằng scrollTo của riêng băng ảnh để không kéo cả trang lên xuống
/* Khi bấm ‹ › hoặc tự chuyển: số hiện ngay ảnh đích, bỏ qua các vị trí trung gian lúc đang trượt để số không nháy */
let progScroll=false,progT=0;
const endProg=()=>{progScroll=false;clearTimeout(progT)};
strip.addEventListener('scrollend',endProg);
['touchstart','pointerdown','wheel'].forEach(e=>strip.addEventListener(e,endProg,{passive:true}));
const go=i=>{cur=(i+GAL.length)%GAL.length;const b=items[cur];
  progScroll=true;clearTimeout(progT);progT=setTimeout(endProg,1200);
  strip.scrollTo({left:wide.matches?b.offsetLeft-parseFloat(getComputedStyle(strip).paddingLeft):b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:'smooth'});setCount()};
$('gPrev').onclick=()=>go(cur-1);$('gNext').onclick=()=>go(cur+1);
/* Vuốt quá ảnh cuối thì quay về ảnh 1, vuốt ngược ở ảnh 1 thì sang ảnh cuối (album chạy vòng tròn) */
const atEnd=()=>strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2,atStart=()=>strip.scrollLeft<=2;
let sx=0,sEnd=false,sStart=false;
strip.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sEnd=atEnd();sStart=atStart()},{passive:true});
strip.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;
  if(sEnd&&atEnd()&&dx<-40)go(0);else if(sStart&&atStart()&&dx>40)go(GAL.length-1)},{passive:true});
let wheelLock=0;
strip.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)||Date.now()<wheelLock)return;
  if(e.deltaX>20&&atEnd()){wheelLock=Date.now()+800;go(0)}else if(e.deltaX<-20&&atStart()){wheelLock=Date.now()+800;go(GAL.length-1)}},{passive:true});
/* Tự chuyển ảnh mỗi 3,5 giây khi album đang hiện trên màn hình; khách chạm vào album hoặc nút ‹ › là dừng hẳn */
let galAuto=!matchMedia('(prefers-reduced-motion: reduce)').matches,galTimer=0;
const galStop=()=>{galAuto=false;clearInterval(galTimer)};
['pointerdown','touchstart','wheel'].forEach(e=>{strip.addEventListener(e,galStop,{passive:true});document.querySelector('.gnav').addEventListener(e,galStop,{passive:true})});
new IntersectionObserver(([en])=>{clearInterval(galTimer);if(galAuto&&en.isIntersecting)galTimer=setInterval(()=>go(cur+1),3500)},{threshold:.5}).observe(strip);
/* Bộ đếm theo vị trí cuộn: ảnh gần điểm mốc nhất là ảnh đang xem; cuộn hết cỡ thì là ảnh cuối */
let raf=0;
strip.addEventListener('scroll',()=>{if(progScroll)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
  const sr=strip.getBoundingClientRect(),ref=wide.matches?sr.left+parseFloat(getComputedStyle(strip).paddingLeft):sr.left+sr.width/2;
  let best=0,d=Infinity;
  items.forEach((b,i)=>{const r=b.getBoundingClientRect(),x=wide.matches?r.left:r.left+r.width/2;if(Math.abs(x-ref)<d){d=Math.abs(x-ref);best=i}});
  if(strip.scrollLeft>0&&strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-2)best=items.length-1;
  if(best!==cur){cur=best;setCount()}})},{passive:true});
setCount();
const lb=$('lb');let li=0;
const show=i=>{li=(i+GAL.length)%GAL.length;$('lbImg').src=GAL[li];$('lbImg').alt='Ảnh cưới '+(li+1)};
strip.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;show(+b.dataset.i);openDlg(lb)});
$('lbX').onclick=()=>lb.close();$('lbL').onclick=()=>show(li-1);$('lbR').onclick=()=>show(li+1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
document.addEventListener('keydown',e=>{if(lb.open){if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)}else if(document.activeElement&&strip.contains(document.activeElement)){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)}});
let tx=0;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(li+(d<0?1:-1))});

/* RSVP */
let summary='';
const showDone=(s,sent)=>{summary=s;$('sum').textContent=s;$('rf').style.display='none';$('done').classList.add('show');
  $('doneMsg').textContent=sent?'Cảm ơn bạn đã dành thời gian xác nhận tham dự.':'Chưa gửi được xác nhận, bạn sao chép lời nhắn dưới đây gửi cho cô dâu chú rể qua Zalo hoặc Messenger nhé.';
  $('fallback').hidden=sent;
  if(/^https:\/\//.test(C.rsvpUrl)){$('formLink').href=C.rsvpUrl;$('formLink').hidden=false}};
/* Chọn buổi tham dự: lấy từ danh sách sự kiện trong config, thêm lựa chọn "Cả hai buổi" */
$('fEv').innerHTML=C.events.map(e=>`<option>${esc(e.title)}${e.place?' · '+esc(e.place):''}</option>`).join('')+(C.events.length>1?'<option>Cả hai buổi</option>':'');
/* Link nhà trai (?family=1) / nhà gái (?family=2): chọn sẵn bên mời và buổi tham dự theo config.sides
   (vẫn nhận ?ben= của các link đã gửi trước đây) */
const qs=new URLSearchParams(location.search);
const pre=(C.sides||{})[qs.get('family')||qs.get('ben')];
if(pre){
  const pick=(sel,t)=>{if(!t)return;const i=[...$(sel).options].findIndex(o=>o.textContent.trim().toLowerCase().startsWith(t.toLowerCase()));if(i>=0)$(sel).selectedIndex=i};
  pick('fSide',pre.side);pick('fEv',pre.event);
}
/* Khách báo không đến được thì ẩn ô buổi tham dự và số người */
const syncNum=()=>{const no=!document.querySelector('input[name=go]:checked').value.startsWith('Chắc');$('numRow').hidden=no;$('evRow').hidden=no};
document.querySelectorAll('input[name=go]').forEach(r=>r.addEventListener('change',syncNum));syncNum();
/* Gửi xác nhận vào Google Sheet qua Apps Script (no-cors: không đọc được phản hồi, chỉ biết đã gửi đi được) */
const sendSheet=async d=>{if(!/^https:\/\/script\.google\.com\//.test(C.rsvpSheet||''))return false;
  await fetch(C.rsvpSheet,{method:'POST',mode:'no-cors',body:new URLSearchParams(d)});return true};
$('rf').addEventListener('submit',async e=>{e.preventDefault();
  const name=$('fName').value.trim();if(!name){$('fErr').textContent='Bạn nhập tên giúp chúng mình nhé.';$('fName').focus();return}
  $('fErr').textContent='';
  const go=document.querySelector('input[name=go]:checked').value,coming=go.startsWith('Chắc'),msg=$('fMsg').value.trim();
  const s=`Gửi Quân & Ly,\nMình là ${name} (khách mời của ${$('fSide').value}).\nXác nhận: ${go}${coming?' — '+$('fNum').value+' — '+$('fEv').value:''}.\n${msg?'Lời chúc: '+msg:''}`.trim();
  const btn=e.submitter||$('rf').querySelector('[type=submit]'),label=btn.textContent;
  btn.disabled=true;btn.textContent='Đang gửi...';
  let sent=false;
  try{sent=await sendSheet({name,go:coming?'Có':'Không',num:coming?$('fNum').value:'0',event:coming?$('fEv').value:'',invite:guest,side:$('fSide').selectedOptions[0].textContent,msg})}catch(_){}
  btn.disabled=false;btn.textContent=label;
  if(sent)addWish(name,msg);
  showDone(s,sent)});
$('copySum').onclick=()=>copy(summary,'Đã sao chép lời nhắn');
$('again').onclick=()=>{$('done').classList.remove('show');$('rf').style.display=''};

/* Music */
if(C.music){const a=new Audio(C.music);a.loop=true;const m=$('music');m.hidden=false;
  m.onclick=()=>{if(a.paused){a.play().then(()=>{m.classList.add('on');m.setAttribute('aria-pressed','true')}).catch(()=>{})}else{a.pause();m.classList.remove('on');m.setAttribute('aria-pressed','false')}}}

/* Màn cửa shoji mở đầu: tên khách lấy từ link ?to=..., chạm để mở (cũng là lúc nhạc được phép phát) */
const intro=$('intro');
const guest=(new URLSearchParams(location.search).get('to')||'').trim().slice(0,80);
/* Tên khách hiện ngay khi mở thiệp:
   - Link ghi thẳng tên (có dấu cách hoặc dấu tiếng Việt) thì hiện đúng tên đó, không cần tra.
   - Link là mã (ví dụ Mai-Duc) thì hiện tạm mã (đổi gạch thành dấu cách, hoặc tên đã nhớ từ lần trước),
     rồi tra họ tên trong Google Sheet và thay vào nếu khác. */
const fillName=n=>{if(!$('fName').value||$('fName').value===$('guest').textContent)$('fName').value=n};
const setGuest=n=>{fillName(n);$('guest').textContent=n};
const swapGuest=n=>{if(n===$('guest').textContent)return;const g=$('guest');g.style.transition='opacity .25s';g.style.opacity=0;
  setTimeout(()=>{setGuest(n);g.style.opacity=1},250)};
const srvName=$('guest').dataset.name; // họ tên máy chủ Cloudflare đã tra sẵn từ sheet (functions/_middleware.js)
if(guest&&srvName)setGuest(srvName);
else if(guest){
  const isCode=!/\s/.test(guest)&&/^[\x21-\x7e]+$/.test(guest);
  const key='qly-name-'+guest.toLowerCase();
  let cached='';try{cached=localStorage.getItem(key)||''}catch(_){}
  setGuest(isCode?(cached||guest.replace(/[-_]+/g,' ')):guest);
  if(isCode&&/^https:\/\/script\.google\.com\//.test(C.rsvpSheet||''))
    fetch(C.rsvpSheet+'?id='+encodeURIComponent(guest)).then(r=>r.json()).then(d=>{
      if(d.name){swapGuest(d.name);try{localStorage.setItem(key,d.name)}catch(_){}}}).catch(()=>{});
}
$('introDate').textContent=ok?fmt(D):'';
document.documentElement.classList.add('locked');
const openInvite=()=>{if(intro.classList.contains('open'))return;intro.classList.add('open');
  if(C.music&&!$('music').classList.contains('on'))$('music').click();
  setTimeout(()=>{intro.classList.add('gone');document.documentElement.classList.remove('locked')},1000);
  setTimeout(()=>{intro.hidden=true},1600);
  setTimeout(autoScroll,2600)};

/* Tự cuộn chậm sau khi mở thiệp; khách chạm, lăn chuột, kéo hay bấm phím lần đầu là dừng hẳn để tự cuộn tay */
function autoScroll(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const SPEED=42; // px mỗi giây
  const evs=['wheel','touchstart','pointerdown','keydown'];
  let y=scrollY,last=0,raf=0;
  const stop=()=>{cancelAnimationFrame(raf);evs.forEach(e=>removeEventListener(e,stop,true))};
  evs.forEach(e=>addEventListener(e,stop,{capture:true,passive:true}));
  const step=t=>{
    if(last){y+=SPEED*(t-last)/1000;window.scrollTo({top:y,behavior:'instant'})}
    last=t;
    if(y>=document.documentElement.scrollHeight-innerHeight-1)return stop();
    raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);
}
intro.addEventListener('click',openInvite);

/* Lời chúc từ Google Sheet: hiện hết trong khung, danh sách dài thì cuộn bên trong khung */
let wishes=[];
const renderWishes=()=>{
  const L=$('wishList');
  L.innerHTML=wishes.length?wishes.map(w=>`<li><b>${esc(w.name)}</b><p>${esc(w.msg)}</p></li>`).join('')
    :`<li class="w-empty">Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc ở phần Xác nhận tham dự nhé.</li>`;
  L.scrollTop=0;L.classList.toggle('long',L.scrollHeight>L.clientHeight+2)};
if(/^https:\/\/script\.google\.com\//.test(C.rsvpSheet||''))
  fetch(C.rsvpSheet+'?action=wishes').then(r=>r.json()).then(d=>{wishes=d.wishes||[];renderWishes()}).catch(()=>renderWishes());
else renderWishes();
/* Khách vừa gửi lời chúc thì hiện ngay ở đầu danh sách */
const addWish=(name,msg)=>{if(msg){wishes.unshift({name,msg});renderWishes()}};

/* Hoa anh đào rơi: mỗi cánh có vị trí, cỡ, tốc độ và độ đung đưa ngẫu nhiên; trễ âm để vừa mở đã có hoa giữa màn hình */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const sk=document.createElement('div');sk.className='sakura';sk.setAttribute('aria-hidden','true');
  const n=innerWidth<600?12:22,rnd=(a,b)=>a+Math.random()*(b-a);
  for(let i=0;i<n;i++){const p=document.createElement('i'),d=rnd(9,17);
    p.style.cssText=`--x:${rnd(-5,100)}%;--s:${rnd(9,16)}px;--o:${rnd(.55,.9).toFixed(2)};--d:${d}s;--delay:${-rnd(0,d)}s;--sw:${rnd(-70,70)}px`;
    sk.append(p)}
  document.body.append(sk);
}

/* Reveal on scroll */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));
}
