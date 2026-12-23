/* ---------- teks ---------- */
const TX={id:{lead:'Aplikasi cuaca Android dengan langit yang hidup, dari terik siang sampai badai petir.',dl:'Download',lg:'EN',n1:'Cuaca',n2:'Jam',n3:'Widget',n4:'Pasang',
 wx:['Cerah','Berawan','Mendung','Hujan','Petir','Salju','Sore','Malam'],wl:'Pilih cuaca',
 h1:'Tiap cuaca punya langitnya sendiri.',p1:'Data kota di kartu ini hanya contoh.',
 h2:'Geser jamnya, langitnya ikut.',p2:'Di aplikasi, warna langit dihitung dari matahari terbit dan terbenam di tiap kota. Tombol Aktivitas mencari jam terbaik untukmu.',x2:'Contoh untuk hari cerah. Di aplikasi, jamnya dihitung dari prakiraan kotamu.',rg:'Jam',
 ph:['Malam','Subuh','Pagi','Siang','Sore','Senja'],ac:['Lari','Jemur baju','Cuci motor','Motoran','Buka jendela'],yes:'Pas sekarang',from:h=>'Mulai '+h,
 h4:'Widget yang ikut bergerak.',p4:'Tiga ukuran, dan tiap widget bisa menampilkan kota berbeda. Animasinya main sekitar 5 detik, lalu berhenti supaya hemat baterai.',mq:'Contoh widget: badai, cerah berawan, malam, hujan ringan, dan salju',
 h5:'Unduh. Pasang. Lihat langit.',s1:'Unduh APK-nya',t1:'Pilih versi terbaru, ukurannya sekitar 2,4 MB.',s2:'Izinkan pemasangan',t2:'Buka filenya. Kalau diminta, izinkan browser atau pengelola file memasang aplikasi.',s3:'Pilih kota',t3:'Pakai lokasimu atau cari nama kota. Tidak perlu akun.',
 q1:'Kenapa muncul peringatan waktu dipasang?',r1:'APK ini datang dari GitHub, bukan Play Store, jadi Google belum mengenali pembuatnya. Peringatan itu sendiri tidak berarti ada virus. Kode sumbernya terbuka dan bisa kamu periksa.',
 q2:'Apa yang bisa diakses aplikasi ini?',r2:'Internet untuk data cuaca. Lokasi dan notifikasi hanya kalau kamu izinkan. Tidak ada akses ke kontak, file, kamera, atau pesan.',
 q3:'Bagaimana cara memperbaruinya?',r3:'Unduh versi baru lalu buka filenya. Dari 5.0.0 ke atas, kota dan pengaturanmu tetap tersimpan. Dari 4.3.0 atau yang lebih lama, hapus versi lamanya dulu.',
 f0:'Kode sumber',f1:'Dibuat oleh riskigma. Tidak berafiliasi dengan OPPO.',f2:'Data cuaca: Open-Meteo. Peta bulan: NASA. Font: OPPO Sans © OPPO.',
 now:'Kini',aq:'Kualitas udara',aqn:['Baik','Sedang','Tidak sehat'],uv:'Indeks UV',wi:'Angin',su:'Matahari',act:'Lari paling enak',tm:'Besok',
 no:{sun:'Tidak ada hujan hari ini',part:'Tidak ada hujan 24 jam ke depan',cloud:'Mendung sampai malam',rain:'Hujan reda sekitar 19.00',storm:'Petir sampai sekitar 20.00',snow:'Salju turun sampai malam',dusk:'Malam ini cerah berawan',night:'Besok pagi cerah'},
 day:['Hari ini','Besok','Jumat','Sabtu'],alt:'Layar aplikasi Weather',
 vt:'Semua versi',fdl:'Unduh APK',fgo:'Menyiapkan unduhan',fok:'Unduhan dimulai',fwh:'Browser kamu yang mengunduh filenya. Cek notifikasi atau folder Download.',fst:['Buka file APK setelah selesai','Izinkan pemasangan kalau diminta','Buka Weather, lalu pilih kota'],fag:'Unduh lagi',qr:'Lagi di komputer? Pindai pakai kamera HP untuk membuka halaman ini di sana.',qra:'Kode QR ke halaman ini',get:'Unduh',nw:'Terbaru',beta:'Beta',notes:'Yang berubah',close:'Tutup',old:'Ganti dari 4.3.0 atau yang lebih lama? Hapus versi lama dulu. Kota dan pengaturan yang tersimpan ikut terhapus.',meta:(v,s)=>`Versi ${v} · ${s} · Android 8.0+`},
en:{lead:'An Android weather app with a living sky, from bright noon to thunderstorm.',dl:'Download',lg:'ID',n1:'Weather',n2:'Clock',n3:'Widgets',n4:'Install',
 wx:['Sunny','Cloudy','Overcast','Rain','Storm','Snow','Dusk','Night'],wl:'Choose the weather',
 h1:'Every weather gets its own sky.',p1:'City data on these cards is a sample.',
 h2:'Drag the clock. The sky follows.',p2:'In the app, sky colors come from sunrise and sunset in each city. The Activities button finds the best hours for you.',x2:'Sample for a clear day. In the app, hours come from your city’s forecast.',rg:'Time of day',
 ph:['Night','Dawn','Morning','Midday','Afternoon','Dusk'],ac:['Running','Drying laundry','Washing the bike','Riding','Opening windows'],yes:'Good now',from:h=>'From '+h,
 h4:'Widgets that move too.',p4:'Three sizes, and each widget can show a different city. The animation plays for about 5 seconds, then stops to save battery.',mq:'Sample widgets: thunderstorm, partly cloudy, night, light rain, and snow',
 h5:'Download. Install. Look up.',s1:'Download the APK',t1:'Pick the latest version. It’s about 2.4 MB.',s2:'Allow the install',t2:'Open the file. If asked, let your browser or file manager install apps.',s3:'Pick a city',t3:'Use your location or search for a city. No account needed.',
 q1:'Why is there a warning when I install it?',r1:'The APK comes from GitHub instead of the Play Store, so Google doesn’t recognize the developer. The warning alone doesn’t mean a virus was found. The source code is open for you to check.',
 q2:'What can the app access?',r2:'Internet for weather data. Location and notifications only if you allow them. It never asks for your contacts, files, camera, or messages.',
 q3:'How do I update it?',r3:'Download the new version and open the file. From 5.0.0 or later, your cities and settings stay saved. From 4.3.0 or older, uninstall the old version first.',
 f0:'Source code',f1:'Made by riskigma. Not affiliated with OPPO.',f2:'Weather data: Open-Meteo. Moon map: NASA. Font: OPPO Sans © OPPO.',
 now:'Now',aq:'Air quality',aqn:['Good','Moderate','Unhealthy'],uv:'UV index',wi:'Wind',su:'Sun',act:'Best time to run',tm:'Tomorrow',
 no:{sun:'No rain today',part:'No rain in the next 24 hours',cloud:'Overcast until tonight',rain:'Rain easing around 19:00',storm:'Storms until around 20:00',snow:'Snow until tonight',dusk:'Partly cloudy tonight',night:'Clear tomorrow morning'},
 day:['Today','Tomorrow','Friday','Saturday'],alt:'The Weather app screen',
 vt:'All versions',fdl:'Download APK',fgo:'Preparing download',fok:'Download started',fwh:'Your browser is downloading the file. Check your notifications or Downloads folder.',fst:['Open the APK when it finishes','Allow the install if asked','Open Weather, then pick a city'],fag:'Download again',qr:'On a computer? Scan this with your phone camera to open the page there.',qra:'QR code to this page',get:'Download',nw:'Latest',beta:'Beta',notes:'What changed',close:'Close',old:'Updating from 4.3.0 or older? Uninstall the old version first. This also deletes your saved cities and settings.',meta:(v,s)=>`Version ${v} · ${s} · Android 8.0+`}};
let L='id';try{L=localStorage.lang||((navigator.language||'id').startsWith('id')?'id':'en')}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),all=s=>[...document.querySelectorAll(s)],clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),root=document.documentElement;

/* ---------- ikon berwarna ---------- */
const CL='<path d="M9 23h14.5a5.5 5.5 0 0 0 .6-10.9A8 8 0 0 0 8.7 11.5 5.8 5.8 0 0 0 9 23z" fill="',cl=c=>CL+c+'"/>',sunI=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc93f"/>`,moonI='<path d="M25 18.5A10 10 0 0 1 13.5 6 10 10 0 1 0 25 18.5z" fill="#ffe9ae"/>',dr=[10,16,22].map(x=>`<path d="M${x+1} 25l-1.5 4" stroke="#5fb2ff" stroke-width="2.2" stroke-linecap="round"/>`).join('');
const IC={sun:sunI(16,16,7)+'<path d="M16 3v3M16 26v3M3 16h3M26 16h3M6.8 6.8l2.1 2.1M23.1 23.1l2.1 2.1M6.8 25.2l2.1-2.1M23.1 8.9l2.1-2.1" stroke="#ffc93f" stroke-width="2.2" stroke-linecap="round"/>',part:sunI(21.5,10.5,6)+cl('#f3f7ff'),cloud:cl('#c3cfe4'),rain:cl('#dbe6fa')+dr,storm:cl('#b4c1dc')+'<path d="M17.5 19l-4.5 6h4l-2 5 6-7h-4l2-4z" fill="#ffc93f"/>',snow:cl('#e9f0ff')+[10,16,22].map(x=>`<circle cx="${x}" cy="27.5" r="1.5" fill="#fff"/>`).join(''),dusk:'<path d="M7 21a9 9 0 0 1 18 0z" fill="#ff9a56"/><path d="M4 25h24M9 29h14" stroke="#ffb98a" stroke-width="2.2" stroke-linecap="round"/>',night:moonI};
const ico=k=>`<svg viewBox="0 0 32 32" aria-hidden="true">${IC[k].replace(/(\.\d)00/g,'$1')}</svg>`;

/* ---------- cuaca ---------- */
const nowM=new Date().getHours()*60+new Date().getMinutes(),SUN=()=>sunAt(clamp(nowM,480,990),360,1080),DAY1=()=>pvSun('1');
/* kode, letak matahari, kilap tombol [warna, kuat], terang awan potongan, warna cadangan tanpa WebGL */
const WX={sun:[0,SUN,'255,214,120',1,1,1,'#2468c6','#7fb4e6'],part:[2,SUN,'255,222,150',.7,1,1,'#2f6fc4','#86b4dd'],cloud:[3,DAY1,'190,205,228',0,.72,.8,'#4c5b75','#8a98ae'],rain:[65,DAY1,'190,205,228',0,.55,.9,'#2c3a55','#5d6f8d'],storm:[95,DAY1,'170,190,255',0,.45,1,'#1d273f','#46557a'],snow:[73,DAY1,'205,220,245',0,.9,.7,'#6d7f9b','#aab9cd'],
 dusk:[2,()=>({...sunAt(1062,360,1080),sx:.86,sy:innerWidth<innerHeight?.385:.3}),'255,164,92',1,.86,1.5,'#4b4f8c','#e59a93'],night:[1,()=>pvSun('0'),'166,192,255',0,.34,1.3,'#070d26','#1a2752']};
const WK=Object.keys(WX);let pick=nowM>=1050&&nowM<1110?'dusk':nowM<330||nowM>=1110?'night':'part',cur='';
function paint(k){const o=WX[k],s=root.style;s.setProperty('--lb',o[2]);s.setProperty('--gl',o[3]);s.setProperty('--cb',o[4]);s.setProperty('--cs',o[5]);s.setProperty('--g0',o[6]);s.setProperty('--g1',o[7])}
/* di HP, matahari dan bulan disembunyikan di belakang tumpukan kartu supaya tidak menabrak tulisan */
const HP=()=>innerWidth<innerHeight?{sx:.13,sy:.385,mx:.13,my:.385}:{sx:.9,sy:.2,mx:.9,my:.22};
function scene(k,low){const top=!low&&k!=='dusk'?HP():{};low=low&&innerWidth<innerHeight;if(k+low===cur)return;cur=k+low;SKY.scene(WX[k][0],{...WX[k][1](),...top,...(low?{sv:0,sy:-.3,my:-.3}:{})},WX[k][0]>=63?16:9);paint(k)}

/* ---------- HP dan kartu melayang ---------- */
const DT={sun:[32,[32,33,33,31,29],['sun','sun','part','part','sun'],87,9,12,90],part:[31,[31,32,32,30,28],['part','sun','part','cloud','part'],87,8,11,70],cloud:[28,[28,28,27,27,26],['cloud','cloud','part','cloud','cloud'],87,4,9,200],rain:[25,[25,25,24,24,23],['rain','rain','rain','cloud','cloud'],87,1,16,250],storm:[26,[26,25,25,24,24],['storm','storm','rain','rain','cloud'],87,1,27,280],snow:[-3,[-3,-3,-4,-5,-5],['snow','snow','cloud','snow','snow'],87,1,14,330],dusk:[28,[28,27,26,26,25],['dusk','night','night','night','cloud'],87,2,8,120],night:[24,[24,24,23,23,22],['night','night','night','cloud','night'],87,0,6,150]};
function cards(k){const X=TX[L],[t0,h,ic,q,u,w,a]=DT[k],s=k==='night'?21:k==='dusk'?18:13,b=v=>Math.min(100,v);
 $('#c-hr').innerHTML=h.map((v,i)=>`<span>${i?String((s+i)%24).padStart(2,'0'):X.now}${ico(ic[i])}${v}°</span>`).join('');
 $('#c-aq').innerHTML=`<small>${X.aq}</small><b>${q}</b>${X.aqn[q<=50?0:q<=100?1:2]}<svg viewBox="0 0 160 14" style="margin-top:10px"><rect y="4" width="160" height="6" rx="3" fill="#ffffff55"/><circle cx="${8+b(q/1.5)*1.440}" cy="7" r="7" fill="#fff"/></svg>`;
 $('#c-uv').innerHTML=`<small>${X.uv}</small><b>${u}</b><svg viewBox="0 0 180 60" style="margin-top:6px"><path d="M4 56C50 56 58 8 90 8s40 48 86 48" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/><circle cx="${u>5?90:u>2?128:162}" cy="${u>5?8:u>2?38:55}" r="8" fill="#fff"/></svg>`;
 $('#c-wi').innerHTML=`<small>${X.wi}</small><svg viewBox="0 0 120 120" style="margin:8px auto;width:78%"><circle cx="60" cy="60" r="52" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="2 7"/><path d="M60 18l15 62-15-10-15 10z" fill="#fff" style="transform-origin:60px 60px;transform:rotate(${a}deg);transition:transform 1.2s cubic-bezier(.34,1.5,.64,1)"/></svg><b style="font-size:1.4em">${w} km/h</b>`;
 $('#c-su').innerHTML=`<small>${X.su}</small><svg viewBox="0 0 260 96" style="margin-top:4px"><path d="M12 84a118 100 0 0 1 236 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><path d="M4 84h252" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><circle cx="${k==='night'?12:k==='dusk'?238:150}" cy="${k==='night'?84:k==='dusk'?64:-14+4}" r="11" fill="#ffd867"/></svg><span style="display:flex;justify-content:space-between;font-weight:600"><span>05:42</span><span>18:07</span></span>`.replace('cy="-10"','cy="0"').replace('viewBox="0 0 260 96"','viewBox="0 -14 260 110"');
 $('#c-no').innerHTML=ico(k==='dusk'?'night':k)+`<span>${X.no[k]}</span>`;$('#c-ac').innerHTML=`<small>${X.act}</small><div><span>${X.tm}</span><span>05:00–07:00</span></div>`;
 const f=$('#ph div'),o=[...f.children],im=new Image();im.width=520;im.height=1127;im.alt=X.alt;im.style.opacity=o.length?0:1;im.onload=()=>{if(im.dataset.k!==shown)return im.remove();f.append(im);void im.offsetWidth;im.style.opacity=1;setTimeout(()=>{for(const e of o)e.remove()},720)};im.dataset.k=shown=k+L;im.src=`img/s_${k}.webp`}
let shown='';

/* ---------- tumpukan kartu kota ---------- */
const DK=[['sun','Yogyakarta',32,['sun','part','sun','rain'],[24,24,23,24],[33,32,33,31],'#1f6fd6','#74b6f2',0],['rain','Bogor',24,['rain','rain','storm','cloud'],[21,21,22,22],[27,28,28,29],'#33476d','#7389ac','c1',.62],['storm','Pontianak',26,['storm','rain','part','part'],[23,24,24,24],[30,31,32,32],'#1c2747','#566792','c1',.5],['snow','Sapporo',-4,['snow','snow','cloud','sun'],[-8,-9,-7,-6],[-1,-2,1,2],'#7f93b3','#c4d2e4','c3',.95],['dusk','Labuan Bajo',28,['part','sun','sun','part'],[24,24,25,24],[31,32,32,31],'#5a4f9a','#f08f78','c3',.9],['night','Dieng',11,['night','part','rain','cloud'],[7,8,10,9],[18,19,17,18],'#081031','#26397a',0]];
const dkE=$('#dk'),nmE=$('#nm');let di=-1;
function deck(){const X=TX[L];dkE.innerHTML=DK.map(([k,c,t0,ic,lo,hi,a,b,im,br])=>`<div class="dk" style="background:linear-gradient(165deg,${a},${b});--b:${br||1}">${im?`<img src="img/${im}.webp" alt="" loading="lazy">`:`<svg viewBox="0 0 32 32" style="position:absolute;right:6%;top:6%;width:44%">${k==='sun'?sunI(16,16,9):moonI}</svg>`}<h3>${c}</h3><strong>${t0}°</strong><span>${X.wx[WK.indexOf(k)]}</span><ul>${ic.map((q,i)=>`<li><span>${X.day[i]}</span>${ico(q)}<i>${lo[i]}°</i>${hi[i]}°</li>`).join('')}</ul></div>`.replace(/(\.\d)00/g,'$1')).join('');nmE.innerHTML=DK.map(d=>`<span>${X.wx[WK.indexOf(d[0])]}</span>`).join('');di=-1}
/* kartu paling depan diangkat ke atas, lalu turun lagi di belakang tumpukan */
const slot=r=>{const v=Math.min(r,3);return[v*-48,1-v*.055,v*1.5]};
function deckAt(q){const n0=DK.length,f0=Math.floor(q),e=clamp((q-f0-.16)/.68,0,1),p=Math.min(n0-1,f0+e*e*(3-2*e)),i=Math.round(p);[...dkE.children].forEach((c,n)=>{const r=(((n-p)%n0)+n0)%n0,k=r>n0-1?n0-r:0;/* k: 0 diam di depan, 1 sudah di belakang */
  if(k>0&&k<1){const b=slot(3),h=Math.sin(Math.PI*k),t=k*k*(3-2*k);c.style.zIndex=k<.5?40:0;c.style.visibility='visible';c.style.transform=`translate3d(${(h*5).toFixed(2)}%,calc(${(-h*118).toFixed(2)}% + ${(b[0]*t).toFixed(1)}px),0) rotate(${(h*7+b[2]*t).toFixed(2)}deg) scale(${(1+(b[1]-1)*t).toFixed(4)})`;return}
  const[y,sc,ro]=slot(r);c.style.zIndex=30-Math.round(r*2);c.style.visibility=r>3.99?'hidden':'visible';c.style.transform=`translate3d(0,${y.toFixed(1)}px,0) rotate(${ro.toFixed(2)}deg) scale(${sc.toFixed(4)})`});
 if(i!==di){[...nmE.children].forEach((e,n)=>{e.className=n===i?'on':n<i?'up':''});di=i}return DK[i][0]}

/* ---------- penggeser jam ---------- */
const AIC=['<circle cx="14.6" cy="4.6" r="1.9" fill="currentColor" stroke="none"/><path d="M8 10.2l3.4-2.6 3.3 1.5-2.2 4.6 3.1 2.6-.9 4.6M12.5 13.7l-1.9 3.6-4.3.6M14.7 9.1l1.7 2.5 2.9.2"/>','<path d="M3 5.5c5 1.8 13 1.8 18 0M8.3 7v2.2l-3 1.7 1.5 2.7 1.5-.7V20h7.4v-7.1l1.5.7 1.5-2.7-3-1.7V7M8.3 9.2c1.4 1.7 6 1.7 7.4 0"/>','<circle cx="6.2" cy="17.3" r="3"/><circle cx="17.8" cy="17.3" r="3"/><path d="M9.2 17.3h4.2l2.4-5.6h-4L9.6 13.6H5M15.8 11.7l-1-2.7h2.6M17.8 17.3l-2-5.6"/><path d="M5.5 4v2.6M9.5 3v2.6M13.4 4v2.2"/>','<path d="M5 13.5a7 7 0 0 1 14-1.3c.1 1-.6 1.8-1.6 1.8H12l-1 4.5H8.2C6.2 18.5 5 16.5 5 13.5z"/><path d="M12.2 14l.8-3.5h5.6"/>','<rect x="4.5" y="4" width="15" height="16" rx="1.5"/><path d="M12 4v16M4.5 12h15"/>'],
 AW=[[[300,480],[1050,1200]],[[540,900]],[[390,570],[960,1080]],[[360,540],[960,1230]],[[300,510],[1110,1260]]],hm=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),rg=$('#rg');let jm=690,auto=!calmN,jOn=false,avs='';
function clock(m,force){jm=m;const X=TX[L],p=m<300||m>=1140?0:m<360?1:m<660?2:m<870?3:m<1035?4:5;$('#ck').textContent=hm(m);$('#cw').textContent=X.ph[p];rg.value=m;rg.setAttribute('aria-valuetext',hm(m)+', '+X.ph[p]);
 const on=AW.map(w=>w.some(([a,b])=>m>=a&&m<b)),key=on.join()+L+(p&&0);if(key!==avs||force){avs=key;$('#av').innerHTML=X.ac.map((n,i)=>{const nx=AW[i].map(w=>w[0]).find(a=>a>m)??AW[i][0][0];return`<li class="${on[i]?'on':''}"><svg viewBox="0 0 24 24">${AIC[i]}</svg><span>${n}<small>${on[i]?X.yes:X.from(hm(nx))}</small></span></li>`}).join('')}
 if(jOn){SKY.live(1,sunAt(m,345,1080));const k=p===0?'night':p===1||p===5?'dusk':'part';if(k!==clock.k){clock.k=k;paint(k)}}}
rg.oninput=()=>{auto=false;clock(+rg.value)};
let aT=0;function autoClock(n){if(jOn&&auto&&!HID&&!vOn){const d=Math.min(60,n-aT);clock.f=(clock.f??jm)+d*.032;if(clock.f>=1440)clock.f-=1440;clock(Math.floor(clock.f))}aT=n;requestAnimationFrame(autoClock)}

/* ---------- gulir dan gerak ---------- */
const hero=$('#hero'),wet=$('#ph'),sc1=$('#cuaca'),jam=$('#jam'),wid=$('#widget'),fl=all('[data-p]').map(e=>({e,p:+e.dataset.p,m:+(e.dataset.m||0)}));let tick=0,idle=0,mx=0,my=0,tx=0,ty=0;
/* percikan di tepi HP hanya saat halaman diam, jadi tidak pernah tertinggal waktu digulir */
function edge(){const r=wet.getBoundingClientRect();SKY.card(r.bottom<0||r.top>innerHeight?null:[r.top,r.left+44,r.right-44,r.height-70,0,0,1])}
function onScroll(){tick=0;const H=innerHeight,m=H*.5,a=sc1.getBoundingClientRect(),b=jam.getBoundingClientRect(),w=wid.getBoundingClientRect();PAUSE=w.top<=0;const j=b.top<m;
 if(a.top<H&&a.bottom>-H*.2){const k=deckAt(clamp(-a.top/((a.height-H)/(DK.length-.7)),0,DK.length-1));if(a.top<m&&!j&&!fly)scene(k,true)}
 if(a.top>=m&&!fly)scene(pick,false);if(j!==jOn&&!fly){if(j){scene('part',false);cur='jam';clock.k='';clock.f=jm;jOn=true;setTimeout(()=>{if(jOn)clock(jm)},420)}else jOn=false}
 move()}
function move(){const H=innerHeight,y=scrollY;if(y<hero.offsetHeight){const t=clamp(1-(wet.offsetParent.offsetTop-y)/H,-.2,1.2);$('#ph').style.transform=`rotateX(${calmN?0:((1-clamp(t*1.5,0,1))*16-my*5).toFixed(2)}deg) rotateY(${(mx*9).toFixed(2)}deg)`}
 for(const f of fl){const r=f.o??0,d=(y+H/2-r)*f.p;if(Math.abs(y+H/2-r)>H*1.6)continue;f.e.style.transform=calmN?'':`translate3d(${(-mx*f.m).toFixed(1)}px,${(-d-my*f.m).toFixed(1)}px,0)`}}
function measure(){for(const f of fl){f.e.style.transform='';const r=f.e.getBoundingClientRect();f.o=r.top+scrollY+r.height/2}}
/* menu: menggulir halus ke bagiannya. Langit baru berganti setelah sampai, dan sentuhan pengguna selalu menang */
let fly=0;function flyTo(y){cancelAnimationFrame(fly);const y0=scrollY,d=y-y0;if(calmN||Math.abs(d)<4){scrollTo(0,y);return}const T=clamp(520+Math.abs(d)*.16,650,1500),t0=performance.now(),st=n=>{const k=clamp((n-t0)/T,0,1),e=k<.5?8*k**4:1-(-2*k+2)**4/2;scrollTo(0,y0+d*e);if(k<1)fly=requestAnimationFrame(st);else land()};fly=requestAnimationFrame(st)}
function land(){if(!fly)return;cancelAnimationFrame(fly);fly=0;onScroll()}
for(const e of['wheel','touchstart','pointerdown'])addEventListener(e,land,{passive:true});addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End| )/.test(e.key))land()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const g=$(a.getAttribute('href'));if(!g)return;e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));flyTo(g===hero?0:g.getBoundingClientRect().top+scrollY-(g===wid?30:0));g.tabIndex=-1;g.focus({preventScroll:true})});
addEventListener('scroll',()=>{SKY.card(null);clearTimeout(idle);idle=setTimeout(edge,160);if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});
/* penunjuk tetikus menggeser benda sesuai jaraknya */
if(matchMedia('(hover:hover)').matches&&!calmN){let run=0;const go=()=>{mx+=(tx-mx)*.09;my+=(ty-my)*.09;move();run=Math.abs(tx-mx)+Math.abs(ty-my)>.002?requestAnimationFrame(go):0};addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!run&&scrollY<hero.offsetHeight)run=requestAnimationFrame(go)},{passive:true})}

/* ---------- tulisan besar dan tombol yang basah, kilat menerangi tombol ---------- */
const tw=$('.tw');P={temp:$('.temp'),tw,nw:tw.querySelector('.nw'),nk:'',scr:{get scrollTop(){return scrollY}}};pool=[];
const btn=$('#dl'),B={temp:btn,nw:$('.dw .nw'),den:.8,scr:P.scr,mask(x,w,h){x.beginPath();x.roundRect(0,0,w,h,h/2);x.fill()}},w1=Water(P),w2=Water(B);water=dt=>{w1(dt);w2(dt)};
{let was=0;front=(dt,fl)=>{const v=+Math.min(1,fl*1.6).toFixed(2);if(v!==was)root.style.setProperty('--fl',was=v)}}
function lay(){measure();onScroll();edge()}let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lay()}});

/* ---------- pilihan cuaca dan widget ---------- */
function chips(){$('#wx').ariaLabel=TX[L].wl;$('#wx div').innerHTML=WK.map((k,i)=>`<button data-k="${k}" aria-pressed="${k===pick}" title="${TX[L].wx[i]}">${ico(k)}<span>${TX[L].wx[i]}</span></button>`).join('')}
$('#wx').onclick=e=>{const b=e.target.closest('button');if(!b)return;pick=b.dataset.k;for(const x of $('#wx div').children)x.setAttribute('aria-pressed',x===b);cards(pick);onScroll()};
{const S={storm:[674,709],day:[674,325],night:[313,325],rain:[313,325],snow:[674,326],strip:[598,221]},row=a=>{const h=a.map(k=>`<img src="img/w_${k}.webp" alt="" width="${S[k][0]}" height="${S[k][1]}" loading="lazy">`).join('');return`<div>${h+h}</div>`};$('#mq').innerHTML=row(['day','night','snow','strip','rain'])+row(['strip','rain','storm','day','night'])}

/* ---------- daftar versi: langsung dari GitHub Releases, cadangannya releases.json ---------- */
const REPO='riskisigma/Weather-Project-ColorOS-17';let REL=[];
const ver=r=>(r.tag_name.match(/\d+(\.\d+)+/)||[r.tag_name])[0],apk=r=>r.assets.find(a=>a.name.endsWith('.apk')),mb=n=>(n/1e6).toLocaleString(L,{maximumFractionDigits:1})+' MB';
/* catatan rilis ditulis dalam Markdown: judul, daftar, dan huruf tebal saja yang dipakai */
function md(s){let o='',ul=0;for(const l of s.replace(/\r/g,'').split('\n')){const h=l.match(/^#+\s+(.*)/),b=l.match(/^\s*[-*]\s+(.*)/),f=x=>esc(x).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`(.+?)`/g,'$1').replace(/\[(.+?)\]\(.+?\)/g,'$1').replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'');
  if(b){if(!ul)o+='<ul>';ul=1;o+=`<li>${f(b[1])}</li>`;continue}if(ul)o+='</ul>',ul=0;if(h)o+=`<h4>${f(h[1])}</h4>`;else if(l.trim()&&!/^[-*_>|\s]+$/.test(l))o+=`<p>${f(l)}</p>`}return o+(ul?'</ul>':'')}
const DI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>',dt=r=>new Date(r.published_at).toLocaleDateString(L,{day:'numeric',month:'long',year:'numeric'});let file=null,fst='',fT=0;
/* kartu file: diam, lalu "go" (diserahkan ke browser), lalu "ok" dengan langkah berikutnya. Tidak ada persen, karena yang mengunduh browsernya */
function fileCard(){const X=TX[L],r=file,a=apk(r);$('#vf').className=fst;$('#vf').innerHTML=`<img class="cl" src="img/c1.webp" alt=""><img class="cl" src="img/c3.webp" alt=""><div class="fi"><svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="48" stroke-dasharray="90 220"/></svg><img src="icon.svg" alt=""><svg class="ck" viewBox="0 0 24 24"><path d="M7 12.5l3.500 3.500L17.500 9"/></svg></div><h2 id="vt" aria-live="polite">${fst==='ok'?X.fok:fst==='go'?X.fgo:'Weather '+esc(ver(r))}</h2><p>${fst==='ok'?X.fwh:`${esc(a.name)}<br>${mb(a.size)} · ${dt(r)} · Android 8.0+`}</p><ul>${X.fst.map(q=>`<li>${q}</li>`).join('')}</ul><a class="db" data-dl href="${esc(a.browser_download_url)}">${fst==='ok'?X.fag:DI+X.fdl}</a><div class="qr"><img src="img/qr.svg" alt="${X.qra}"><span>${X.qr}</span></div>`}
function started(r){file=r;fst='go';fileCard();$('#vf').scrollIntoView({block:'nearest'});vc.scrollTo({top:0,behavior:calmN?'auto':'smooth'});clearTimeout(fT);fT=setTimeout(()=>{fst='ok';$('#vf').className='ok';fileCard()},1500)}
function list(){const X=TX[L],top=REL.find(r=>!r.prerelease)||REL[0];$('#meta').textContent=$('#meta2').textContent=top?X.meta(ver(top),mb(apk(top).size)):'';if(!top)return;if(!file||!fst)file=top;fileCard();
 $('#vl').innerHTML=`<h3>${X.vt}</h3>`+REL.map((r,i)=>{const a=apk(r),beta=r.prerelease||/beta/i.test(r.tag_name);return`<div class="v"><div><span><b>${esc(ver(r))}</b>${r===top?`<i class="new">${X.nw}</i>`:beta?`<i>${X.beta}</i>`:''}<small>${dt(r)} · ${mb(a.size)}</small></span><a class="get" data-dl="${i}" href="${esc(a.browser_download_url)}" aria-label="${X.get} ${esc(ver(r))}">${DI}</a></div>${r.body?`<details><summary>${X.notes}<svg viewBox="0 0 12 12"><path d="M2 4l4 4 4-4"/></svg></summary>${md(r.body)}</details>`:''}</div>`}).join('')+`<div id="vn">${X.old}</div>`}
$('#vc').addEventListener('click',e=>{const a=e.target.closest('[data-dl]');if(a)setTimeout(()=>started(a.dataset.dl?REL[+a.dataset.dl]:file),0)});
const use=j=>{REL=j.filter(r=>!r.draft&&apk(r));list()};
fetch('releases.json').then(r=>r.json()).then(j=>REL.length||use(j)).catch(()=>{}).finally(()=>fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`).then(r=>r.ok?r.json():Promise.reject()).then(use).catch(()=>{}));

/* tombol membesar jadi daftar versi, dan mengecil kembali ke tombol yang sama */
let vOn=false,vA=[],vFrom=btn;const vm=$('#vm'),vb=$('#vb'),vc=$('#vc');
function versions(on,from){if(on===vOn||on&&!REL.length)return;vOn=on;if(on){land();clearTimeout(fT);fst='';file=null;list()}if(from)vFrom=from;const cut=vA.length>0,g=getComputedStyle(vb),now=cut&&{left:g.left,top:g.top,width:g.width,height:g.height,borderRadius:g.borderTopLeftRadius,backgroundColor:g.backgroundColor},o1=+getComputedStyle(vc).opacity,t1=getComputedStyle(vc).transform,d1=+getComputedStyle($('#vd')).opacity;
 const r=vFrom.getBoundingClientRect(),wide=innerWidth>=860,w=wide?Math.min(900,innerWidth-40):Math.min(460,innerWidth-20),H=Math.min(wide?600:740,innerHeight-32),x=(innerWidth-w)/2,y=(innerHeight-H)/2;
 vm.classList.add('on');vc.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${H}px`;for(const a of vA){a.onfinish=null;a.cancel()}
 const f=(x,y,w,h,c,b)=>({left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:c+'px',backgroundColor:b}),bx=[f(r.left,r.top,r.width,r.height,r.height/2,'#fff'),f(x,y,w,H,34,'#1b2333')],ix=[{transform:`translate(${r.left-x}px,${r.top-y}px) scale(${r.width/w},${r.height/H})`},{transform:'none'}],T=on?1:0,F=1-T,sp={...(calmN?{duration:1,easing:'linear'}:on?spring(230,26):SP.out),fill:'both'},fo=(d,w)=>({duration:calmN?1:d,delay:calmN||cut?0:w,easing:'ease-out',fill:'both'});
 vFrom.style.visibility='hidden';const m=vb.animate([cut?now:bx[F],bx[T]],sp);vA=[m,vc.animate([cut?{transform:t1}:ix[F],ix[T]],sp),vc.animate([{opacity:cut?o1:F},{opacity:T}],on?fo(200,70):fo(110,0)),$('#vd').animate([{opacity:cut?d1:F},{opacity:T}],fo(280,0))];
 m.onfinish=()=>{if(on){Object.assign(vb.style,bx[1]);vc.style.opacity=1;$('#vd').style.opacity=1}else{vm.classList.remove('on');vc.style.opacity='';$('#vd').style.opacity='';vFrom.style.visibility=''}for(const a of vA)a.cancel();vA=[]};
 document.body.style.overflow=on?'hidden':'';if(on)vc.focus({preventScroll:true});else{vFrom.style.visibility='';vFrom.style.opacity=0;vFrom.focus({preventScroll:true});const e=vFrom;setTimeout(()=>e.style.opacity='',calmN?0:230)}}
btn.onclick=()=>versions(true,btn);for(const i of ['#dl0','#dl2'])$(i).onclick=()=>versions(true,$(i));$('#vd').onclick=$('#vx').onclick=()=>versions(false);
addEventListener('keydown',e=>{if(!vOn)return;if(e.key==='Escape')versions(false);if(e.key==='Tab'){const f=[...vc.querySelectorAll('a,button,summary')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* ---------- bahasa ---------- */
function lang(l,save){L=l;if(save)try{localStorage.lang=l}catch{}const X=TX[l];root.lang=l;document.title=l==='id'?'Weather untuk Android':'Weather for Android';for(const e of all('[data-i]'))e.textContent=X[e.dataset.i];$('#lg').textContent=X.lg;$('#lg').ariaLabel=l==='id'?'Switch to English':'Ganti ke bahasa Indonesia';$('#vx').ariaLabel=X.close;rg.ariaLabel=X.rg;$('#mq').ariaLabel=X.mq;chips();cards(pick);deck();clock(jm,true);list()}
$('#lg').onclick=()=>{lang(L==='id'?'en':'id',true);lay()};
document.addEventListener('visibilitychange',()=>{HID=document.hidden});
if(!document.createElement('canvas').getContext('webgl'))root.classList.add('nogl');
lang(L);SKY.phase((((Date.now()/864e5+2440587.5-2451550.1)/29.530588853)%1+1)%1);SKY.level();lay();document.fonts.ready.then(lay);addEventListener('load',lay);requestAnimationFrame(autoClock);
if(location.hash==='#test')window.__s={SKY,scene:k=>{pick=k;onScroll()},pause:v=>{PAUSE=v}};
