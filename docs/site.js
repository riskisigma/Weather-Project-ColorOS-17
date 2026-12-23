/* ---------- teks ---------- */
const TX={id:{
 lead:'Aplikasi cuaca Android dengan langit yang hidup. Hujannya mengenai angka, awannya lewat di depan suhu.',dl:'Download',lg:'English',
 wx:['Cerah','Berawan','Mendung','Hujan','Petir','Salju','Sore','Malam'],wl:'Pilih cuaca',
 h1:'Hujannya beneran kena',p1:'Rintik memercik di angka suhu dan kartu, berkumpul jadi tetes, lalu mengalir turun. Hujan ringan cuma sedikit, badai petir banyak.',
 h2:'Langitnya ikut jam',p2:'Subuh, siang, senja, dan malam punya warna sendiri, dihitung dari matahari terbit dan terbenam di tiap kota. Bulannya sesuai fase hari ini.',
 h3:'Tahu kapan enaknya keluar',p3:'Satu tombol untuk melihat jam terbaik buat lari, jemur baju, cuci motor, motoran, dan buka jendela dalam 24 jam ke depan.',
 h4:'Widget yang ikut bergerak',p4:'Tiga ukuran, dan tiap widget bisa menampilkan kota berbeda. Animasinya main sekitar 5 detik, lalu berhenti supaya hemat baterai.',
 h5:'Pasang dalam tiga langkah',s1:'Download APK-nya',t1:'Pilih versi terbaru. Ukurannya sekitar 2,4 MB dan jalan di Android 8.0 ke atas.',s2:'Izinkan pemasangan',t2:'Buka filenya. Kalau diminta, izinkan browser atau pengelola file memasang aplikasi.',s3:'Pilih kota',t3:'Pakai lokasimu atau cari nama kota. Tidak perlu akun.',
 q1:'Kenapa muncul peringatan?',r1:'APK ini datang dari GitHub, bukan Play Store, jadi Google belum mengenali pembuatnya. Peringatan itu sendiri tidak berarti ada virus. Kode sumbernya terbuka dan bisa kamu periksa.',
 q2:'Apa yang bisa diakses?',r2:'Internet untuk data cuaca. Lokasi dan notifikasi hanya kalau kamu izinkan. Tidak ada akses ke kontak, file, kamera, atau pesan.',
 f1:'Dibuat oleh riskigma. Tidak berafiliasi dengan OPPO.',f2:'Data cuaca: Open-Meteo. Peta bulan: NASA. Font: OPPO Sans © OPPO.',
 a1:'Layar aplikasi saat hujan deras di Kuala Lumpur',a2:'Layar aplikasi saat senja',a3:'Kartu Aktivitas hari ini di aplikasi',a4:'Contoh widget dalam beberapa ukuran dan cuaca',
 vt:'Pilih versi',get:'Unduh',nw:'Terbaru',beta:'Beta',notes:'Yang berubah',close:'Tutup',old:'Ganti dari 4.3.0 atau yang lebih lama? Hapus versi lama dulu. Kota dan pengaturan yang tersimpan ikut terhapus.',meta:(v,s)=>`Versi ${v} · ${s} · Android 8.0+`},
en:{
 lead:'An Android weather app with a living sky. Rain lands on the numbers, and clouds drift in front of them.',dl:'Download',lg:'Indonesia',
 wx:['Sunny','Cloudy','Overcast','Rain','Storm','Snow','Dusk','Night'],wl:'Choose the weather',
 h1:'Rain that really lands',p1:'Drops splash on the temperature and the cards, gather into beads, then run down. Light rain leaves a little, a thunderstorm leaves a lot.',
 h2:'A sky that follows the clock',p2:'Dawn, day, dusk, and night each have their own colors, based on sunrise and sunset in each city. The moon matches today\u2019s phase.',
 h3:'Know when to head out',p3:'One button shows the best hours for running, drying laundry, washing the bike, riding, and opening windows in the next 24 hours.',
 h4:'Widgets that move too',p4:'Three sizes, and each widget can show a different city. The animation plays for about 5 seconds, then stops to save battery.',
 h5:'Install it in three steps',s1:'Download the APK',t1:'Pick the latest version. It\u2019s about 2.4 MB and runs on Android 8.0 or later.',s2:'Allow the install',t2:'Open the file. If asked, let your browser or file manager install apps.',s3:'Pick a city',t3:'Use your location or search for a city. No account needed.',
 q1:'Why is there a warning?',r1:'The APK comes from GitHub instead of the Play Store, so Google doesn\u2019t recognize the developer. The warning alone doesn\u2019t mean a virus was found. The source code is open for you to check.',
 q2:'What can it access?',r2:'Internet for weather data. Location and notifications only if you allow them. It never asks for your contacts, files, camera, or messages.',
 f1:'Made by riskigma. Not affiliated with OPPO.',f2:'Weather data: Open-Meteo. Moon map: NASA. Font: OPPO Sans © OPPO.',
 a1:'The app during heavy rain in Kuala Lumpur',a2:'The app at dusk',a3:'The Today\u2019s activities card in the app',a4:'Sample widgets in several sizes and weather types',
 vt:'Choose a version',get:'Get',nw:'Latest',beta:'Beta',notes:'What changed',close:'Close',old:'Updating from 4.3.0 or older? Uninstall the old version first. This also deletes your saved cities and settings.',meta:(v,s)=>`Version ${v} · ${s} · Android 8.0+`}};
let L='id';try{L=localStorage.lang||((navigator.language||'id').startsWith('id')?'id':'en')}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),all=s=>[...document.querySelectorAll(s)];

/* ---------- cuaca: kode, letak matahari, lalu warna dan kuat pantulannya di kaca (l) dan di tombol putih (b) ---------- */
const nowM=new Date().getHours()*60+new Date().getMinutes(),SUN=()=>sunAt(Math.min(990,Math.max(480,nowM)),360,1080);
const WX={sun:[0,SUN,{l:'255,250,238',b:'255,214,120',a:.55,g:1}],part:[2,SUN,{l:'255,250,238',b:'255,222,150',a:.38,g:.7}],cloud:[3,()=>pvSun('1'),{l:'220,230,245',b:'190,205,228',a:0,g:0}],
 rain:[65,()=>pvSun('1'),{l:'200,215,240',b:'190,205,228',a:0,g:0}],storm:[95,()=>pvSun('1'),{l:'214,226,255',b:'170,190,255',a:0,g:0}],snow:[73,()=>pvSun('1'),{l:'235,242,255',b:'205,220,245',a:.12,g:0}],
 dusk:[2,()=>({...sunAt(1062,360,1080),sx:.86,sy:innerWidth<innerHeight?.21:.40}),{l:'255,176,110',b:'255,164,92',a:.62,g:1}],night:[1,()=>pvSun('0'),{l:'176,200,255',b:'166,192,255',a:.34,g:0,moon:1}],dawn:[1,()=>sunAt(372,360,1080),{l:'255,190,160',b:'255,178,140',a:.5,g:.8}]};
const IC={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',part:'<path d="M8 5.500a4 4 0 0 1 6.500 1.500M4 9H3M5.500 5.500l-.7-.7M9 3V2"/><path d="M8 19h9a3.500 3.500 0 0 0 .4-7A5.200 5.200 0 0 0 7.400 11.800 3.700 3.700 0 0 0 8 19z"/>',cloud:'<path d="M7 18h10.500a4 4 0 0 0 .4-8A6 6 0 0 0 6.300 9.800 4.200 4.200 0 0 0 7 18z"/>',
 rain:'<path d="M7 14h10.500a3.800 3.800 0 0 0 .4-7.500A6 6 0 0 0 6.300 6.300 4 4 0 0 0 7 14zM8 17.500l-1 3M12.500 17.500l-1 3M17 17.500l-1 3"/>',storm:'<path d="M7 14h10.500a3.800 3.800 0 0 0 .4-7.500A6 6 0 0 0 6.300 6.300 4 4 0 0 0 7 14z"/><path d="M12.800 13l-2.800 4h3.500l-2 4"/>',snow:'<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>',
 dusk:'<path d="M3 18h18M6.500 18a5.500 5.500 0 0 1 11 0M12 5v4M9.500 7L12 9.500 14.500 7M4.500 12l1.200.8M19.500 12l-1.200.8"/>',night:'<path d="M20 14.500A8.300 8.300 0 0 1 9.500 4 8.300 8.300 0 1 0 20 14.500z"/>'};
for(const k in IC)IC[k]=IC[k].replace(/(\.\d*?[1-9])0+(?=\D)/g,'$1');
const WK=Object.keys(IC);let pick=nowM>=1050&&nowM<1110?'dusk':nowM<330||nowM>=1110?'night':'part',cur='';
const root=document.documentElement;
/* di HP, matahari dan bulan disembunyikan di bawah bagian pertama supaya tidak menabrak teks */
function scene(k,low){low=low&&innerWidth<innerHeight;if(k+low===cur)return;cur=k+low;const[c,q,o]=WX[k],s={...q(),...(low?{sv:0,sy:-.3,my:-.3}:{})};SKY.scene(c,s,c>=63?16:9);root.style.setProperty('--lc',o.l);root.style.setProperty('--lb',o.b);root.style.setProperty('--la',o.a);root.style.setProperty('--gl',o.g);sunP=o.moon?[s.mx,s.my]:[s.sx,s.sy];shine()}
let sunP=[.7,.13];
/* tiap benda berkilau di sisi yang menghadap matahari */
const lit=all('.lit');function shine(){const x=sunP[0]*innerWidth,y=sunP[1]*innerHeight;for(const e of lit){const r=e.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)continue;e.style.setProperty('--lx',Math.max(-20,Math.min(r.width+20,x-r.left))+'px');e.style.setProperty('--ly',Math.max(-30,Math.min(r.height+30,y-r.top))+'px')}}

/* ---------- langit mengikuti gulir ---------- */
const secs=all('[data-w]'),hero=$('#hero'),wetE=$('[data-wet]');let tick=0;
function edge(){const r=wetE.getBoundingClientRect();SKY.card(r.bottom<0||r.top>innerHeight?null:[r.top,r.left+40,r.right-40,r.height-60,0,0,1])}
function onScroll(){tick=0;const m=innerHeight*.55;let k=pick,low=false;for(const s of secs)if(s.getBoundingClientRect().top<m){k=s.dataset.w;low=true}scene(k,low);edge();shine()}
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});

/* ---------- tulisan besar dan tombol yang basah ---------- */
const tw=$('.tw'),q=s=>tw.querySelector(s);
P={temp:q('.temp'),tw,nc:q('.nc'),nw:q('.nw'),nk:'',ci:0,scr:{get scrollTop(){return scrollY}}};pool=[P];
const btn=$('#dl'),B={temp:btn,nw:$('.dw .nw'),den:.8,scr:P.scr,mask(x,w,h){x.beginPath();x.roundRect(0,0,w,h,h/2);x.fill()}};
const w1=Water(P),w2=Water(B);water=dt=>{w1(dt);w2(dt)};
function lay(){const r=P.temp.getBoundingClientRect();place(r.top+scrollY,r.height);P.nk='';onScroll()}
addEventListener('resize',lay);

/* kilat ikut menerangi tombol */
{const f0=front;let was=0;front=(dt,fl)=>{f0(dt,fl);const v=+Math.min(1,fl*1.6).toFixed(2);if(v!==was)root.style.setProperty('--fl',was=v)}}

/* ---------- pilihan cuaca ---------- */
function chips(){$('#wx').ariaLabel=TX[L].wl;$('#wx div').innerHTML=WK.map((k,i)=>`<button data-k="${k}" aria-pressed="${k===pick}" title="${TX[L].wx[i]}"><svg viewBox="0 0 24 24">${IC[k]}</svg><span>${TX[L].wx[i]}</span></button>`).join('')}
$('#wx').onclick=e=>{const b=e.target.closest('button');if(!b)return;pick=b.dataset.k;for(const x of $('#wx div').children)x.setAttribute('aria-pressed',x===b);onScroll()};

/* ---------- daftar versi: langsung dari GitHub Releases, cadangannya releases.json ---------- */
const REPO='riskisigma/Weather-Project-ColorOS-17';let REL=[];
const ver=r=>(r.tag_name.match(/\d+(\.\d+)+/)||[r.tag_name])[0],apk=r=>r.assets.find(a=>a.name.endsWith('.apk')),mb=n=>(n/1e6).toLocaleString(L,{maximumFractionDigits:1})+' MB';
/* catatan rilis ditulis dalam Markdown: judul, daftar, dan huruf tebal saja yang dipakai */
function md(s){let o='',ul=0;for(const l of s.replace(/\r/g,'').split('\n')){const h=l.match(/^#+\s+(.*)/),b=l.match(/^\s*[-*]\s+(.*)/),f=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`(.+?)`/g,'$1').replace(/\[(.+?)\]\(.+?\)/g,'$1').replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'');
  if(b){if(!ul)o+='<ul>';ul=1;o+=`<li>${f(b[1])}</li>`;continue}if(ul)o+='</ul>',ul=0;if(h)o+=`<h4>${f(h[1])}</h4>`;else if(l.trim()&&!/^[-*_>|\s]+$/.test(l))o+=`<p>${f(l)}</p>`}return o+(ul?'</ul>':'')}
function list(){const X=TX[L],top=REL.find(r=>!r.prerelease);$('#meta').textContent=top?X.meta(ver(top),mb(apk(top).size)):'';
 $('#vl').innerHTML=REL.map(r=>{const a=apk(r),beta=r.prerelease||/beta/i.test(r.tag_name);return`<div class="v"><div><span><b>${esc(ver(r))}</b>${r===top?`<i class="new">${X.nw}</i>`:beta?`<i>${X.beta}</i>`:''}<small>${new Date(r.published_at).toLocaleDateString(L,{day:'numeric',month:'long',year:'numeric'})} · ${mb(a.size)}</small></span><a class="get" href="${esc(a.browser_download_url)}" aria-label="${X.get} ${esc(ver(r))}">${X.get}</a></div>${r.body?`<details><summary>${X.notes}<svg viewBox="0 0 12 12"><path d="M2 4l4 4 4-4"/></svg></summary>${md(r.body)}</details>`:''}</div>`}).join('')+`<div id="vn">${X.old}</div>`}
const use=j=>{REL=j.filter(r=>!r.draft&&apk(r));list()};
fetch('releases.json').then(r=>r.json()).then(j=>REL.length||use(j)).catch(()=>{}).finally(()=>fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`).then(r=>r.ok?r.json():Promise.reject()).then(use).catch(()=>{}));

/* tombol membesar jadi daftar versi, dan mengecil kembali ke tombol yang sama */
let vOn=false,vA=[],vFrom=btn;const vm=$('#vm'),vb=$('#vb'),vc=$('#vc');
function versions(on,from){if(on===vOn||on&&!REL.length)return;vOn=on;if(from)vFrom=from;const cut=vA.length>0,g=getComputedStyle(vb),now=cut&&{left:g.left,top:g.top,width:g.width,height:g.height,borderRadius:g.borderTopLeftRadius,backgroundColor:g.backgroundColor},o1=+getComputedStyle(vc).opacity,t1=getComputedStyle(vc).transform,d1=+getComputedStyle($('#vd')).opacity;
 const r=vFrom.getBoundingClientRect(),w=Math.min(460,innerWidth-24),H=Math.min(620,innerHeight-40),x=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2)),y=Math.max(20,Math.min(innerHeight-H-20,r.top+r.height/2-H/2));
 vm.classList.add('on');vc.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${H}px`;for(const a of vA){a.onfinish=null;a.cancel()}
 const f=(x,y,w,h,c,b)=>({left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:c+'px',backgroundColor:b}),bx=[f(r.left,r.top,r.width,r.height,r.height/2,'#fff'),f(x,y,w,H,30,'#1b2333')],ix=[{transform:`translate(${r.left-x}px,${r.top-y}px) scale(${r.width/w},${r.height/H})`},{transform:'none'}],T=on?1:0,F=1-T,sp={...(calmN?{duration:1,easing:'linear'}:on?spring(230,26):SP.out),fill:'both'},fo=(d,w)=>({duration:calmN?1:d,delay:calmN||cut?0:w,easing:'ease-out',fill:'both'});
 vFrom.style.visibility='hidden';const m=vb.animate([cut?now:bx[F],bx[T]],sp);vA=[m,vc.animate([cut?{transform:t1}:ix[F],ix[T]],sp),vc.animate([{opacity:cut?o1:F},{opacity:T}],on?fo(200,70):fo(110,0)),$('#vd').animate([{opacity:cut?d1:F},{opacity:T}],fo(280,0))];
 m.onfinish=()=>{if(on){Object.assign(vb.style,bx[1]);vc.style.opacity=1;$('#vd').style.opacity=1}else{vm.classList.remove('on');vc.style.opacity='';$('#vd').style.opacity='';vFrom.style.visibility=''}for(const a of vA)a.cancel();vA=[]};
 document.body.style.overflow=on?'hidden':'';if(on)vc.focus({preventScroll:true});else{vFrom.style.visibility='';vFrom.style.opacity=0;vFrom.focus({preventScroll:true});const e=vFrom;setTimeout(()=>e.style.opacity='',calmN?0:230)}}
btn.onclick=()=>versions(true,btn);$('#dl2').onclick=()=>versions(true,$('#dl2'));$('#vd').onclick=$('#vx').onclick=()=>versions(false);
addEventListener('keydown',e=>{if(!vOn)return;if(e.key==='Escape')versions(false);if(e.key==='Tab'){const f=[...vc.querySelectorAll('a,button,summary')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* ---------- bahasa ---------- */
function lang(l){L=l;try{localStorage.lang=l}catch{}const X=TX[l];root.lang=l;document.title=l==='id'?'Weather untuk Android':'Weather for Android';for(const e of all('[data-i]'))e.textContent=X[e.dataset.i];for(const e of all('[data-a]'))e.alt=X[e.dataset.a];$('#lg').textContent=X.lg;$('#vx').ariaLabel=X.close;chips();list()}
$('#lg').onclick=()=>{lang(L==='id'?'en':'id');lay()};
document.addEventListener('visibilitychange',()=>{HID=document.hidden});
lang(L);SKY.phase((((Date.now()/864e5+2440587.5-2451550.1)/29.530588853)%1+1)%1);SKY.level();lay();document.fonts.ready.then(lay);
if(location.hash==='#test')window.__s={SKY,scene:k=>{pick=k;onScroll()},pause:v=>{PAUSE=v}};
