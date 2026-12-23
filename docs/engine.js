/* Mesin langit yang sama dengan aplikasi Weather. Dibuat oleh make.py dari sumber aplikasi, jangan diubah langsung. */
const $=s=>document.querySelector(s),t=k=>k,mmin=tt=>+tt.slice(11,13)*60+ +tt.slice(14,16);
const S={fx:1,drip:true,depth:false,depo:0,perf:'auto'};let HID=false,PAUSE=false,raf=0,openEl=null;const MC={},MD={},AN=new WeakMap(),win={},pager=document.body,calmN=matchMedia('(prefers-reduced-motion:reduce)').matches;
const W=c=>{const o=(cover,rain=0,snow=0,storm=0,fog=0)=>({cover,rain,snow,storm,fog});return{0:o(.04),1:o(.25),2:o(.55),3:o(.95),63:o(.95,.7),65:o(1,1),95:o(1,.9,0,1),73:o(.9,0,.8),45:o(.8,0,0,0,1)}[c]};
let P=null,pool=[],water=()=>{};
/* ---------- langit ikut jam: warna, letak matahari, dan letak bulan dihitung dari matahari terbit dan terbenam kota itu ---------- */
const sst=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
/* m, r, t = menit sekarang, terbit, terbenam */
function sunAt(m,r,t){const a=Math.min(m-r,t-m),f=(m-r)/(t-r),n=1440-(t-r),g=((m-t+1440)%1440)/n,up=x=>1-Math.sin(Math.PI*Math.min(1,Math.max(0,x)));
 return{day:sst(-34,16,a),gold:Math.exp(-Math.pow((a-14)/36,2)),tw:Math.exp(-Math.pow((a+30)/24,2)),dawn:m<(r+t)/2?1:0,
  sx:.10+.80*Math.min(1.04,Math.max(-.04,f)),sy:.135+.36*Math.pow(up(f),3)+Math.max(0,-a)*.004,sv:sst(-18,3,a),mx:.16+.68*Math.min(1,g),my:.175+.05*Math.pow(up(g),3)}}
const DAYQ=()=>sunAt(990,360,1080+240),NIGHTQ=()=>sunAt(60,360,1080);
/* jam di kota itu sekarang, dalam menit */
function cityMin(d){if(d.utc_offset_seconds==null)return mmin(d.current.time);const x=new Date(Date.now()+d.utc_offset_seconds*1000);return x.getUTCHours()*60+x.getUTCMinutes()}
function sunOf(d){try{const r=mmin(d.daily.sunrise[0]),t=mmin(d.daily.sunset[0]);if(t-r>120&&t-r<1380)return sunAt(cityMin(d),r,t)}catch{}return d&&d.current&&!d.current.is_day?NIGHTQ():DAYQ()}
/* pratinjau di Pengaturan: 1 siang, 0 malam, r subuh, s senja */
const pvSun=q=>q==='r'?sunAt(352,360,1080):q==='s'?sunAt(1086,360,1080):q==='1'?DAYQ():NIGHTQ();
/* ---------- mesin langit (WebGL): satu kanvas, awan dari tekstur volumetrik yang sudah dirender ---------- */
const SKY=(()=>{
const cv=$('#sky'),gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});
const LVT=[{fps:60,px:1.25,rn:1},{fps:60,px:1,rn:.65},{fps:30,px:.85,rn:.4}];
const FS=`precision highp float;
uniform vec2 R;uniform float T,Day,Cov,Rain,Fog,Scr,Gold,Ph;uniform vec3 A,B,Cs,Ca;uniform vec4 Fl;uniform vec3 Bo;uniform vec2 Yo;uniform float Tw;uniform vec3 Sn;uniform vec2 Mn,Cz;
uniform sampler2D tS,tB,tC,tM,tL;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}

vec3 lit(vec4 t,float d,vec2 p){vec3 o=(t.r*Cs+t.g*Ca)*d;if(Fl.z<.002)return o;float q=exp(-dot((p-Fl.xy)*vec2(1.,1.25),(p-Fl.xy)*vec2(1.,1.25))*7.);
 return o+vec3(.80,.86,1.)*Fl.z*(q*(.08+.62*t.g*t.g+.22*t.r)+Fl.w*(.03+.26*t.r));}
/* Cz.x = kepadatan awan (0 habis, 1 utuh), Cz.y = jarak. Saat ganti kota bagian tipis habis duluan dan inti awan bertahan paling lama */
float er(vec4 t){if(Cz.x>.999)return 1.;return smoothstep(0.,.38,t.a*.4+t.r*.3+t.g*.3+Cz.x*Cz.x*1.4-1.02);}
vec2 zm(vec2 p,float f,float as){if(Cz.x>.999)return p;vec2 c=vec2(as*.5,.25);return(p-c)/mix(1.,Cz.y,f)+c;}
void main(){float as=R.x/R.y;vec2 p=vec2(gl_FragCoord.x/R.y,1.-gl_FragCoord.y/R.y);float y=p.y,s=Scr;
 vec2 wb=vec2(sin(y*9.+T*.09)+.5*sin(y*21.-T*.13),sin(p.x*8.+T*.11)+.5*sin(p.x*17.-T*.07))*.0045;vec3 c=mix(A,B,pow(y,mix(.85,.58,Gold)));float clr=(1.-smoothstep(.25,.95,Cov))*Cz.x,nt=1.-Day;
 c+=vec3(1.,.55,.22)*Gold*(.26*exp(-pow((y-.50)*2.7,2.))*(.35+.65*exp(-pow((p.x-as*Sn.x)*2.4,2.)))+.02)*clr;
 vec2 mc=vec2(as*Mn.x,Mn.y-s*.06);
 if(nt*clr>.01){
  for(int k=0;k<2;k++){float z=k==0?26.:58.;vec2 g=p*z+float(k)*7.3,i=floor(g);float r=h1(i);if(r>.80){vec2 o=vec2(h1(i+3.1),h1(i+7.7))*.8+.1;float d=length(fract(g)-o)*R.y/z,b=pow(h1(i+1.7),3.);
   c+=mix(vec3(.75,.84,1.),vec3(1.,.9,.78),h1(i+5.5))*(.25+b)*exp(-d*d*(k==0?.55:1.1))*(.78+.22*sin(T*(1.+r*2.)+r*90.))*nt*clr*smoothstep(1.,.35,y)*(k==0?1.:.6);}}
  vec2 q=(p-mc)/.058;float r2=dot(q,q),lp=.5-.5*cos(Ph*6.2832);
  c+=vec3(.42,.52,.74)*exp(-max(sqrt(r2)-1.,0.)*1.35)*.34*nt*clr*lp;
  if(r2<1.1){float z=sqrt(max(1.-r2,0.));float t=texture2D(tM,q*.496+.5).r;float a=Ph*6.2832;float L=clamp((q.x*sin(a)-z*cos(a)+(t-.55)*.10)*3.,0.,1.);
   float e=smoothstep(1.02,.965,sqrt(r2));vec3 m=t*vec3(1.08,1.05,.99)*(L*1.02+.03);c=mix(c,mix(c*.75+m,m,L),e*nt*clr);}}
 vec2 sc=vec2(as*Sn.x,Sn.y-s*.06);float su=Sn.z*(1.-smoothstep(.35,.9,Cov))*Cz.x;
 if(su>.01){vec2 q=p-sc;float d=length(q),ray=0.;if(d<.42){float th=atan(q.y,q.x),k1=abs(cos(th*3.+.35)),k2=abs(cos(th*3.+.9)),k3=abs(cos(th*7.+T*.02));ray=.5*pow(k1,70.)+.32*pow(k2,110.)+.16*pow(k3,40.);}
  vec3 w=mix(vec3(1.,.97,.90),vec3(1.,.80,.55),Gold);
  float core=smoothstep(mix(.030,.040,Gold),mix(.021,.031,Gold),d);
  c+=w*su*(core*1.6+.85*exp(-d*30.)+(.42*exp(-d*9.)+.20*exp(-d*3.2))*(1.-.62*Gold)+ray*exp(-d*17.)*.42);
  /* lingkaran cahaya tipis di sekitar matahari */
  vec3 hd=(vec3(d)-vec3(.268,.280,.293))/vec3(.017,.018,.020);c+=exp(-hd*hd)*vec3(.95,.85,1.)*(.030+.045*smoothstep(-.2,.9,-q.x/d))*su*clr;
  vec2 ax=vec2(as*.5,.5)-sc;for(int k=0;k<3;k++){float f=k==0?.55:k==1?.95:1.5;vec2 g=p-sc-ax*f;float rr=k==0?.018:k==1?.045:.028;float gd=length(g);c+=vec3(.55,.8,.7)*smoothstep(rr,rr*.72,gd)*(.35+.65*gd/rr)*.035*su;}}
 float a1=smoothstep(.08,.25,Cov)*(1.-smoothstep(.72,.93,Cov));
 if(a1>.01){vec2 z=zm(p,.55,as),u=vec2(z.x*.74+Tw*.0016,(z.y-.0+s*.05)*1.36);vec4 t=u.y<1.&&u.y>0.?texture2D(tS,u+wb):vec4(0.);c=mix(c,mix(lit(t,1.,p),B,.18),t.a*a1*.85*er(t));z=zm(p,.9,as);
  u=vec2(z.x*.46+.37+Tw*.0027,(z.y-.12+s*.13)*.92);t=u.y<1.&&u.y>0.?texture2D(tS,u+wb):vec4(0.);c=mix(c,lit(t,1.,p),t.a*a1*smoothstep(.12,.4,Cov)*er(t));}
 float sh=smoothstep(.72,.92,Cov);
 if(sh>.01){vec2 z=zm(p,.6,as),u=vec2(z.x*.62+Tw*.0013,z.y*.62+s*.03+.03);vec4 t=texture2D(tC,u+wb);vec3 k=lit(t,mix(.86,1.05,y),p);c=mix(c,k,sh*mix(1.,t.a,.35)*er(t));}
 float bk=smoothstep(.40,.62,Cov);
 if(bk>.01){float top=mix(.56,.33,sh);vec2 z=zm(p,1.1,as),u=vec2(z.x*.60+.2+Tw*.0031,(z.y-top+s*.16)*1.06);if(u.y>0.){vec4 t=u.y<1.?texture2D(tB,u+wb):vec4(0.);c=mix(c,lit(t,1.04,p),t.a*bk*(1.-smoothstep(.5,.95,u.y))*mix(.95,.8,sh)*er(t));}}
 /* awan depan untuk efek depth: Yo = letak, kekuatan. Rumusnya sama dengan fr di bawah */
 if(Yo.y>.01){vec2 z=zm(p,1.6,as),u=vec2(z.x*.95+.6435+Tw*.009,(z.y-Yo.x+s*.2)*1.9);if(u.y>0.&&u.y<1.){vec4 t=texture2D(tS,u+wb);c=mix(c,lit(t,1.,p),t.a*Yo.y*er(t));}}
 c=mix(c,mix(A,B,.6)*1.02,Rain*.22*smoothstep(.1,.8,y));
 if(Fog>.01){float n=texture2D(tC,vec2(p.x*.32+T*.004,y*.38)).g*.6+texture2D(tC,vec2(p.x*.21-T*.003+.4,y*.3+.3)).r*.5;
  c=mix(c,mix(vec3(.16,.18,.22),vec3(.77,.80,.82),Day),clamp(Fog*(.45+.55*smoothstep(.1,.75,y))*(.62+.5*n),0.,.96));}
 if(Bo.y+Bo.z>.003){vec2 u=vec2((p.x-Fl.x)*3.3+.5,(y-.13)*2.25);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec3 b=texture2D(tL,u).rgb;float rv=smoothstep(0.,.05,Bo.x*1.06-u.y)*smoothstep(0.,.16,u.y)*(1.-.8*smoothstep(.54,.66,y));
   c+=(vec3(.86,.92,1.)*smoothstep(.10,.75,b.g)*Bo.y*1.35+vec3(.36,.50,1.)*b.r*Bo.z*.75)*rv;}}
 c*=1.-.24*smoothstep(.5,1.,y);
 c+=(h1(gl_FragCoord.xy*.37)-.5)*.012;
 gl_FragColor=vec4(c,1.);}`;
/* partikel: posisi dihitung di GPU, CPU hanya mengirim waktu */
const PV2=`attribute vec2 q;attribute vec4 e;uniform vec2 R;uniform float T,M,Sl,Px,Lv;uniform vec4 K,K2;varying vec2 v;varying float al,z,yy,hk,sd;
void put(vec2 p){gl_Position=vec4(p.x*R.y/R.x*2.-1.,1.-p.y*2.,0.,1.);}
void main(){z=e.z;v=q;hk=0.;sd=e.x;al=0.;yy=0.;vec2 c;vec2 o;float u1=Px/R.y;
 /* tiap butir punya urutan: hujan makin deras = makin banyak yang ikut menyala, tanpa muncul mendadak */
 float on=clamp((Lv*1.1-fract(e.x*91.7+e.y*37.3))*9.,0.,1.);
 if(M<4.5&&on<=0.){gl_Position=vec4(2.,2.,0.,1.);return;}
 if(M>4.5){/* garis air di tepi atas kartu */
  v=vec2((q.x*.5+.5)*(K.z-K.y)/u1,q.y);z=q.x;sd=T;al=K.w*min(1.,.35+Lv);put(vec2(mix(K.y,K.z,q.x*.5+.5),K.x+q.y*2.4*u1));return;}
 if(M>3.5){/* air mengalir turun di muka kartu: berkumpul, meluncur tersendat, lalu habis */
  float w=T/(2.8+4.4*e.z)+e.y,f=fract(w),n=floor(w),two=step(.45,fract(e.w*7.7))*step(.001,K2.z),top=mix(K.x,K2.y,two),len=mix(K2.x,K2.z*(.45+.55*e.z),two);
  float r=clamp((f-.10)/.74,0.,1.),g=(r+.05*sin(r*23.+e.x*40.)*(1.-r))*len,hw=(1.35+1.25*e.w)*u1,tl=min(g,.105);
  float y=mix(top+g-tl,top+g+hw*1.3,q.y*.5+.5);v=vec2(q.x*2.,(top+g-y)/hw);z=max(tl/hw,1.);sd=e.x*40.+n;yy=y;
  al=K.w*on*smoothstep(0.,.10,f)*(1.-smoothstep(.84,1.,f));put(vec2(mix(K.y,K.z,fract(e.x+n*.618))+q.x*2.*hw,y));return;}
 if(M<.5||M>2.5){float sp=.75+z*z*1.75,l=.010+z*z*.074,u=e.y+T*sp,f=fract(u),n=floor(u);vec2 d=normalize(vec2(-Sl,1.));
  /* garis hujan yang dekat berhenti di tepi atas kartu (K = atas, kiri, kanan, kekuatan), lalu garis yang sama memercik */
  float y0=K.x-d.y*l*.5,f0=(y0+.1)/(1.2+l),near=step(.40,z)*step(.60,e.w)*step(.005,K.w);float tau=(f-f0)/sp;if(M>2.5&&tau<0.){tau+=1./sp;n-=1.;}
  float x=(fract(e.x+n*.37)*1.35-.2)*R.x/R.y,xh=x-Sl*y0+Sl*.3+d.x*l*.5;if(M>2.5)xh=mix(K.y,K.z,fract(e.x+n*.37));near*=step(K.y,xh)*step(xh,K.z);
  if(M>2.5){float k=tau/(.30+.16*z);if(near<.5||k>1.){gl_Position=vec4(2.,2.,0.,1.);return;}
   float hh=(11.+15.*z)*u1;v=vec2(q.x*1.5,.5-.5*q.y);z=k;al=K.w*on*(.55+.45*e.z);sd=fract(e.x*17.31+n*.619);put(vec2(xh+q.x*hh*1.5,K.x-v.y*hh+.6*u1));return;}
  hk=near*K.w;float y=f*(1.2+l)-.1;c=vec2(x-Sl*y+Sl*.3,y);o=d*q.y*l*.5+vec2(d.y,-d.x)*q.x*(.6+z*.9)*u1;al=on*(.07+z*z*.30);}
 else{float sp=.022+z*z*.11;float y=fract(e.y+T*sp)*1.1-.05;c=vec2((fract(e.x+T*Sl*.03)*1.1-.05)*R.x/R.y+sin(T*(.5+e.w)+e.w*40.)*.02*(.4+z),y);o=q*(1.1+z*z*6.5)*u1;al=on*(.35+z*.55);}
 vec2 p=c+o;yy=p.y;put(p);}`;
const PF=`precision highp float;varying vec2 v;varying float al,z,yy,hk,sd;uniform highp float M;uniform highp vec4 K;uniform float Op;uniform vec3 Tn;
void main(){float a;vec3 c=Tn;
 if(M<.5){a=(1.-v.x*v.x)*smoothstep(-1.,.7,v.y)*smoothstep(1.,.85,v.y)*(1.-hk*step(K.x,yy));}
 else if(M>4.5){float n=.5+.5*sin(v.x*.13+sd*1.1)*sin(v.x*.047-sd*.6);n=.45*n+.55*pow(.5+.5*sin(v.x*.31-sd*.35),2.);a=exp(-v.y*v.y*5.)*(.25+.75*n)*smoothstep(1.,.86,abs(z))*.62;}
 else if(M>3.5){float x=v.x-.55*sin(v.y*.21+sd)*smoothstep(1.,9.,v.y),r=length(vec2(x,v.y)),k=clamp(1.-v.y/z,0.,1.);
  r=length(vec2(x*(1.+.45*smoothstep(-.2,1.6,v.y)),v.y*mix(1.,.55,step(0.,v.y))));float b=smoothstep(1.,.6,r)*(.42+.34*smoothstep(.3,-.8,v.y)+.45*smoothstep(.45,.1,length(vec2(x+.22,v.y-.25))));
  float w=.30+.34*k;a=max(b,step(0.,v.y)*smoothstep(w,w*.25,abs(x))*.40*k);}
 else if(M>2.5){/* mahkota percikan: lima butir melengkung + kilat kecil di titik kena */
  a=exp(-(v.x*v.x*9.+v.y*v.y*90.))*(1.-z)*(1.-z)*.9;for(int i=0;i<5;i++){float r=fract(sd*(7.13+float(i)*3.71)),r2=fract(sd*(11.7+float(i)*5.3));vec2 b=vec2((float(i)-2.+(r-.5)*.9)*.46*z,(.35+1.5*r2*r2)*z*(1.35-1.35*z));float w=.034+.030*r2;a+=smoothstep(w,w*.3,length(v-b))*(1.-z*z)*step(.25,fract(r*9.+r2*5.))*.85;}
  a=min(a,1.);}
 else{float r=dot(v,v);a=mix(smoothstep(1.,.35,r),exp(-r*3.5)*smoothstep(1.,.6,r),smoothstep(.5,1.,z));}
 a*=al*Op;gl_FragColor=vec4(c*a,a);}`;
const BF='precision highp float;uniform vec2 R;uniform float O;uniform sampler2D tF;void main(){gl_FragColor=vec4(texture2D(tF,gl_FragCoord.xy/R).rgb*O,O);}';
const VS='attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}';
const TG=[];let P1,P2,P3,odd=0,fok=false,b1,b2,ok=false,LV=0,AL=0,W0=0,H0=0,px=1,raw={},tx={};
const mk=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 gl.bindAttribLocation(p,0,'q');gl.bindAttribLocation(p,1,'e');gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}};
const UN=['tS','tB','tC','tM','tL'];
function tex(n,w,h,d,rep,mip){const i=UN.indexOf(n);tx[n]=tx[n]||gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx[n]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,d);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,rep>1?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D)}
const img=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;fetch(u).then(r=>r.blob()).then(b=>i.src=URL.createObjectURL(b)).catch(n)});
const pix=async u=>{const i=await img(u),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return{w:i.width,h:i.height,d:x.getImageData(0,0,i.width,i.height).data}};
/* gambar abu bertumpuk (cahaya, ambient, alpha) -> satu tekstur RGBA */
async function layer(n){const g=await pix('art/'+n+'.webp'),h=g.h/3|0,N=g.w*h,o=new Uint8Array(N*4),d=g.d;for(let i=0;i<N;i++){const k=i*4;o[k]=d[k];o[k+1]=d[k+N*4];o[k+3]=o[k+2]=d[k+N*8]<6?0:d[k+N*8]}return{w:g.w,h,d:o}}
function setup(){P1=mk(VS,FS);P2=mk(PV2,PF);P3=mk(VS,BF);TG.length=0;fok=false;b1=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const N=1100,a=new Float32Array(N*36),c=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];let k=0;for(let i=0;i<N;i++){const e=[Math.random(),Math.random(),Math.random(),Math.random()];for(let j=0;j<6;j++){a[k++]=c[j*2];a[k++]=c[j*2+1];for(const q of e)a[k++]=q}}
 b2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);tx={};
 const z=new Uint8Array(4);for(const n of UN)tex(n,1,1,z,0,0);
 for(const[n,k2,r]of[['tS','scat',1],['tB','bank',1],['tC','sheet',2]])if(raw[k2])tex(n,raw[k2].w,raw[k2].h,raw[k2].d,r,1);if(raw.moon)tex('tM',raw.moon.w,raw.moon.h,raw.moon.d,0,0)}
const ready=(async()=>{try{if(gl){setup();ok=true}
  const[m,a,b,c]=await Promise.all([pix('art/moon.webp'),layer('scat'),layer('bank'),layer('sheet')]);raw={moon:m,scat:a,bank:b,sheet:c};if(ok)setup()}catch(e){ok=false;console.error(e)}})();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});cv.addEventListener('webglcontextrestored',()=>{setup();ok=true;size()});
/* layar lebar: jumlah titik dibatasi supaya laptop biasa tetap lancar. Tinggi kanvas = layar terbesar (100lvh), jadi bilah alamat HP yang muncul-hilang tidak membuka celah di bawah */
function size(){const h=cv.clientHeight||innerHeight;if(cv.width>300&&innerWidth===W0&&h===H0&&LV===lvS)return;lvS=LV;W0=innerWidth;H0=h;px=Math.min(devicePixelRatio||1,LVT[LV].px,Math.sqrt(1.7e6/(W0*H0)));cv.width=Math.round(W0*px);cv.height=Math.round(H0*px)}
function level(n){if(n===LV&&W0)return;LV=n;size()}
/* ---- suasana ---- */
const s={cover:0,rain:0,snow:0,storm:0,fog:0,day:1,wind:0,gold:0,tw:0,dawn:0,sx:.7,sy:.135,sv:1,mx:.7,my:.175};let tg={...s},first=true,sky=null,T=Math.random()*400,last=0,ld=0,sumI=0,cntI=0,phase=.5,sc=0,scS=0;
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function colors(t){const D=t.day;let a=mix([5,9,24],[34,102,190],D),b=mix([24,36,72],[142,196,238],D);
 /* subuh: biru muda ke persik. senja: biru tua ke jingga. di antaranya dan malam: ungu */
 const W=t.dawn||0,G=t.gold*(1-t.cover*.62),V=(t.tw||0)*(1-t.cover*.6);
 a=mix(a,mix(mix([30,32,74],[44,60,118],W),mix([54,62,138],[74,106,178],W),D),G*.72);b=mix(b,mix(mix([176,88,86],[186,128,140],W),mix([232,124,72],[226,158,136],W),D),G*.86);
 a=mix(a,mix([32,28,84],[30,48,104],W),V*.85);b=mix(b,mix([186,84,122],[150,128,184],W),V*.80);
 const m=Math.min(1,Math.max(0,(t.cover-.35)/.6));a=mix(a,mix([14,18,27],[84,99,118],D),m);b=mix(b,mix([30,37,50],[128,144,162],D),m);
 a=mix(a,mix([10,13,20],[58,70,88],D),t.rain*m);b=mix(b,mix([22,28,39],[92,107,126],D),t.rain*m);
 a=mix(a,mix([7,9,15],[31,38,51],D),t.storm);b=mix(b,mix([17,22,32],[62,73,90],D),t.storm);
 a=mix(a,mix([34,42,58],[128,146,168],D),t.snow*.7);b=mix(b,mix([58,68,86],[190,202,215],D),t.snow*.7);
 a=mix(a,mix([30,34,42],[150,160,168],D),t.fog*.6);b=mix(b,mix([42,47,56],[186,193,198],D),t.fog*.6);return[a,b]}
function tint(t){const D=t.day,m=Math.min(1,Math.max(0,(t.cover-.45)/.5));let S=mix([.24,.29,.42],[.99,.96,.91],D),A=mix([.055,.075,.14],[.26,.32,.42],D);
 S=mix(S,mix([.30,.24,.28],[.90,.60,.46],D),t.gold*(1-m*.7));A=mix(A,mix([.08,.07,.15],[.31,.23,.36],D),t.gold*(1-m*.7));{const V=(t.tw||0)*(1-m*.55),W=t.dawn||0;S=mix(S,mix([.60,.38,.50],[.56,.50,.68],W),V*.75);A=mix(A,mix([.17,.12,.27],[.17,.18,.32],W),V*.75)}
 S=mix(S,mix([.16,.19,.27],[.60,.65,.72],D),m);A=mix(A,mix([.05,.065,.11],[.22,.27,.35],D),m);
 S=mix(S,mix([.12,.15,.22],[.44,.505,.60],D),t.rain*m);A=mix(A,mix([.04,.055,.095],[.165,.21,.285],D),t.rain*m);
 S=mix(S,mix([.09,.115,.175],[.27,.32,.41],D),t.storm);A=mix(A,mix([.03,.04,.075],[.105,.14,.205],D),t.storm);
 S=mix(S,mix([.26,.30,.38],[.74,.78,.84],D),t.snow*.7);return[S,A]}
/* ---- petir: 1,25 detik. leader merambat turun, sambaran utama, dua sambaran ulang, lalu cahaya sisa memudar ---- */
let lvS=-1,busy=0;const BD=1.25,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let bt=9,bx=.3,near=true,next=1.6,bc=null;
function drawBolt(){if(!bc){bc=document.createElement('canvas');bc.width=384;bc.height=768}const x=bc.getContext('2d',{willReadFrequently:true}),R=Math.random;x.setTransform(1.5,0,0,1.5,0,0);x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,256,512);x.globalCompositeOperation='lighter';x.lineCap=x.lineJoin='round';
 /* satu sambaran ramping yang berbelok tajam dua kali, dengan sedikit cabang pendek */
 const jag=(a,b,d,rough)=>{let p=[a,b];for(let i=0;i<d;i++){const o=[p[0]];for(let j=1;j<p.length;j++){const u=p[j-1],v=p[j],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,m=.36+R()*.28,n=(R()-.5)*l*rough;o.push([u[0]+(v[0]-u[0])*m-(v[1]-u[1])/l*n,u[1]+(v[1]-u[1])*m+(v[0]-u[0])/l*n],v)}p=o}return p};
 const sg=R()<.5?-1:1,x0=128-sg*(18+R()*22),kn=[[x0,0],[x0+sg*(30+R()*26),95+R()*30],[x0+sg*(72+R()*34),205+R()*40],[x0+sg*(4+R()*30),325+R()*36],[x0-sg*(22+R()*40),500]];
 let main=[kn[0]];for(let i=1;i<kn.length;i++)main=main.concat(jag(kn[i-1],kn[i],3,.34).slice(1));
 const st=(p,w0,w1)=>{const n=p.length-1;for(const[lw,c]of[[15,'10,0,0'],[8,'26,0,0'],[4,'62,0,0'],[1,'70,255,0']]){x.strokeStyle=`rgb(${c})`;for(let i=0;i<n;i+=3){const k=i/n,w=w0+(w1-w0)*k;x.lineWidth=lw===1?w:lw*(.35+.4*w);x.beginPath();x.moveTo(p[i][0],p[i][1]);for(let j=i+1;j<=Math.min(n,i+3);j++)x.lineTo(p[j][0],p[j][1]);x.stroke()}}};
 st(main,2.3,.8);
 const nb=2+(R()*3|0);for(let i=0;i<nb;i++){const k=Math.floor(main.length*(.16+R()*.62)),a=main[k],nx=main[Math.min(main.length-1,k+3)],dir=Math.atan2(nx[0]-a[0],nx[1]-a[1])+(R()<.5?-1:1)*(.55+R()*.55),L=30+R()*56,b=[a[0]+Math.sin(dir)*L,a[1]+Math.cos(dir)*L],p=jag(a,b,4,.5);st(p,.8,.2);if(R()<.45){const c=p[p.length>>1],d2=dir+(R()-.5)*1.4;st(jag(c,[c[0]+Math.sin(d2)*L*.45,c[1]+Math.cos(d2)*L*.45],3,.5),.55,.2)}}
 gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,tx.tL);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bc);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)}
const dec=(t,t0,a,k)=>t<t0?0:a*Math.exp(-(t-t0)*k)*Math.min(1,(t-t0)*60+.35);
function strike(force){near=force||Math.random()<.68;if(calm)near=false;bx=(Math.random()<.5?.12:.76)+Math.random()*.12;bt=0;if(near&&ok)drawBolt()}
function frame(now){requestAnimationFrame(frame);if(HID||PAUSE||!ok||!S){last=now;ld=0;return}
 /* awan bergerak lambat: 30 fps cukup kalau tidak ada hujan, salju, petir, atau pergantian cuaca */
 const L=LVT[LV],fp=pr+ps+s.storm<.02&&D>=1&&!pn?30:L.fps;if(now-ld<1000/fp-3)return;const di=now-ld;ld=now;
 if(!busy&&D>=1&&!pn&&S.perf=='auto'&&LV<2&&di<250&&raw.sheet){sumI+=di;if(++cntI>=90){if(sumI/cntI>1000/fp*1.4){AL=LV+1;level(AL)}sumI=cntI=0}}
 const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;if(T>3000)T-=2600;Tw=(Tw+dt*(1+s.wind*2.2))%1e4;draw(dt,fp>40);front(dt,FL);water(dt)}
/* ---- pergantian cuaca: awan lama menipis sambil menjauh, langit bergeser warnanya, lalu awan baru tumbuh mendekat ----
   D = seberapa utuh isi langit (awan, matahari, bulan, bintang). Cuaca ditukar saat D = 0, jadi tidak pernah terlihat meloncat.
   Kota diganti lagi di tengah jalan: D cukup berbalik arah dari nilainya saat itu. */
const TO=.40,TH=.07,TI=.90,ez=x=>x*x*(3-2*x),fs=()=>{const x=Math.min(1,Math.max(0,(s.cover-.18)/.27));return yt[1]*ez(x)*(1-s.fog*.8)};
let had=false,pn=null,D=0,out=false,hold=0,sk0=null,skT=1,gs=0,g0=0,pr=0,ps=0,pw=0;
const zf=()=>1-.26*(1-ez(D));
function target(i,w,h){let o=TG[i];if(o&&o.w===w&&o.h===h)return o;if(o){gl.deleteFramebuffer(o.f);gl.deleteTexture(o.t)}else o=TG[i]={};fok=false;o.w=w;o.h=h;o.t=gl.createTexture();gl.activeTexture(gl.TEXTURE5+i);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 o.f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return o}
const f3=(n,v)=>gl.uniform3f(n,v[0],v[1],v[2]);
function blit(i,a){if(a<1){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}else gl.disable(gl.BLEND);gl.useProgram(P3.p);gl.uniform2f(P3.u.R,cv.width,cv.height);gl.uniform1f(P3.u.O,a);gl.uniform1i(P3.u.tF,5+i);gl.drawArrays(gl.TRIANGLES,0,3)}
function paintSky(fl,gb,rv,co,go){const F=S.fx,w=cv.width,h=cv.height,c1=sky.map(a=>a.map(v=>v/255)),[Cs,Ca]=tint(s),u=P1.u;gl.disable(gl.BLEND);gl.useProgram(P1.p);
 gl.uniform2f(u.R,w,h);gl.uniform2f(u.Yo,yo[0]+by,yo[1]);gl.uniform1f(u.Tw,Tw);gl.uniform3f(u.Sn,s.sx,s.sy,s.sv);gl.uniform2f(u.Mn,s.mx,s.my);gl.uniform2f(u.Cz,ez(D),zf());for(const[n,v]of[['T',T],['Day',s.day],['Cov',s.cover],['Rain',pr],['Fog',s.fog*ez(D)*Math.min(1,.5+F*.5)],['Scr',Math.min(1.2,scS/H0)],['Gold',gs],['Ph',phase]])gl.uniform1f(u[n],v);
 f3(u.A,c1[0]);f3(u.B,c1[1]);f3(u.Cs,Cs);f3(u.Ca,Ca);gl.uniform4f(u.Fl,bx*w/h,near?.24:.26,fl*Math.min(1.2,F),gb);gl.uniform3f(u.Bo,rv,co*Math.min(1.2,F),go*Math.min(1.2,F));for(let i=0;i<5;i++)gl.uniform1i(u[UN[i]],i);gl.drawArrays(gl.TRIANGLES,0,3)}
function draw(dt,half){const L=LVT[LV],fst=first,k=first?1:1-Math.exp(-dt*2.4),w=cv.width,h=cv.height,F=S.fx;first=false;
 gl.viewport(0,0,w,h);gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const N=pn||tg;
 if(pn&&(fst||!sky)){tg=pn;pn=null;out=false;for(const q in s)s[q]=tg[q]}
 if(pn){out=true;D-=dt/TO;if(D<=0){D=0;hold+=dt;if(hold>=TH){hold=0;out=false;tg=pn;pn=null;for(const q in s)s[q]=tg[q];yo[1]=fs()}}}else if(D<1&&raw.sheet)D=Math.min(1,D+dt/TI);
 for(const q in s)s[q]+=(tg[q]-s[q])*k;
 {const t=colors(N);if(skT<1&&sk0&&!fst){skT=Math.min(1,skT+dt/1.05);const e=ez(skT);sky=[mix(sk0[0],t[0],e),mix(sk0[1],t[1],e)];gs=g0+(N.gold-g0)*e}else{skT=1;sky=sky?[mix(sky[0],t[0],k),mix(sky[1],t[1],k)]:t;gs+=(N.gold-gs)*k}}
 const kp=fst?1:1-Math.exp(-dt*(N.rain<pr?5:2.4));pr+=(N.rain-pr)*kp;ps+=(N.snow-ps)*kp;pw+=(N.wind-pw)*kp;
 scS+=(sc-scS)*Math.min(1,dt*14);yo[0]=yt[0];yo[1]+=(fs()-yo[1])*k;by=.042*Math.sin(Tw*.052)+.018*Math.sin(Tw*.021+2.);ht+=((busy||pull?0:1)-ht)*(fst?1:1-Math.exp(-dt*(busy||pull?16:5)));
 let fl=0,gb=0,co=0,go=0,rv=1;
 if(s.storm>.5&&D>.5){bt+=dt;if(bt>BD){next-=dt;if(next<0){next=2.2+Math.random()*4.5;strike()}}
  if(bt<=BD){const e=Math.min(1,(BD-bt)*5)*Math.min(1,(D-.5)*2);if(near){rv=Math.min(1,bt/.12);const m=dec(bt,.12,1,7)+dec(bt,.34,.62,8)+dec(bt,.58,.42,7);fl=(m*.46+dec(bt,.12,.16,2.4))*e;gb=.34;co=((bt<.12?.25+.1*Math.sin(bt*190):0)+Math.min(1.2,m*1.2)+dec(bt,.12,.34,2.8))*e;go=co*1.1}
   else{fl=(dec(bt,.02,.42,4)+dec(bt,.34,.3,4))*e;gb=.18}}}
 const rn=pr*F>.015,sn=ps*F>.015;
 /* hujan 60 fps di atas langit 30 fps (20 fps saat halaman digeser): awan digambar ke kanvas GPU dan dipakai ulang */
 const ca=half&&(rn||sn||busy)&&D>=1&&!pn&&fl<.002;let heavy=true;if(ca){target(0,w,h);odd=(odd+1)%(busy?3:2);heavy=fst||!fok||!odd}else fok=false;FL=fl;
 if(heavy){if(ca)gl.bindFramebuffer(gl.FRAMEBUFFER,TG[0].f);paintSky(fl,gb,rv,co,go);if(ca){gl.bindFramebuffer(gl.FRAMEBUFFER,null);fok=true}}
 if(ca)blit(0,1);
 if(!rn&&!sn)return;
 const v=P2.u;gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(P2.p);gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(0,2,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,24,8);
 gl.uniform2f(v.R,w,h);gl.uniform1f(v.T,T);gl.uniform1f(v.Px,px);const n=s.day*.35+.62+fl*.5;f3(v.Tn,[n*.90,n*.95,n]);
 const go2=(m,cn,op,sl,lv)=>{gl.uniform1f(v.M,m);gl.uniform1f(v.Op,op);gl.uniform1f(v.Sl,sl);gl.uniform1f(v.Lv,lv);gl.drawArrays(gl.TRIANGLES,0,6*Math.max(0,Math.min(1100,cn|0)))};
 const wd=Math.max(1,Math.min(3.2,w/h/.55)),lv=Math.min(1,pr*F),hs=rn&&cd&&S.drip?ht*(cd[6]??1)*Math.min(1,pr*4):0,y1=cd?(cd[0]-sc)/H0:2;gl.uniform4f(v.K,y1,cd?cd[1]/H0:0,cd?cd[2]/H0:0,hs);gl.uniform4f(v.K2,cd?cd[3]/H0:0,cd&&cd[5]?(cd[4]-sc)/H0:0,cd?cd[5]/H0:0,0);
 if(rn){const sl=.05+pw*.22;go2(0,330*L.rn*wd,1,sl,lv);if(hs>.01){go2(3,330*L.rn*Math.min(1,(cd[2]-cd[1])/360),1,sl,lv);go2(4,(LV<2?38:20)*Math.min(1,(cd[2]-cd[1])/320),1,0,Math.max(.12,lv*lv));go2(5,1,1,0,lv)}}
 if(sn)go2(1,240*L.rn*wd,1,.2+pw*2,Math.min(1,ps*F))}
/* waktu awan sendiri, supaya ganti kecepatan angin tidak membuat awan melompat */
let Tw=74+Math.random()*16,yo=[0,0],yt=[0,0],by=0,FL=0,ht=0,pull=0,cd=null;
/* bulan sesuai fase asli, untuk kartu */
function moon(c,p){const g=raw.moon;if(!g)return ready.then(()=>raw.moon&&moon(c,p));const N=228,x=c.getContext('2d');c.width=c.height=N;const im=x.createImageData(N,N),o=im.data,a=p*2*Math.PI,sa=Math.sin(a),ca=Math.cos(a),R=N/2-1;
 for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=4){const X=(i-N/2+.5)/R,Y=(j-N/2+.5)/R,r=Math.sqrt(X*X+Y*Y),e=Math.min(1,Math.max(0,(1-r)*R+.5));if(!e)continue;const z=Math.sqrt(Math.max(0,1-r*r)),q=g.d[(Math.min(g.h-1,(Y*.496+.5)*g.h|0)*g.w+Math.min(g.w-1,(X*.496+.5)*g.w|0))*4]/255,L=Math.min(1,Math.max(0,(X*sa-z*ca+(q-.55)*.1)*3)),v=q*(L+.07)*262;o[k]=v;o[k+1]=v*.985;o[k+2]=v*.94;o[k+3]=e*(110+145*L)}
 x.putImageData(im,0,0)}
addEventListener('resize',size);size();requestAnimationFrame(frame);
return{ready,moon,colors,strike,level:()=>level(S.perf=='high'?0:S.perf=='lite'?2:AL),snap:()=>{first=true;D=1;pr=ps=0},/* aplikasi dibuka: awan berkumpul dari jauh */open:()=>{if(!calm){D=0;ht=0}},busy:v=>{busy=v;sumI=cntI=0},scroll:v=>{sc=v},card:c=>{cd=c},pull:v=>{pull=v},lay:(a,b)=>{yt=[a,b]},
 /* lapisan awan yang melintas di depan angka, dengan rumus yang sama seperti di shader */
 get fr(){const sy=Math.min(1.2,scS/H0),wx=(x,y)=>(Math.sin(y*9+T*.09)+.5*Math.sin(y*21-T*.13))*.0045,wy=(x,y)=>(Math.sin(x*8+T*.11)+.5*Math.sin(x*17-T*.07))*.0045;
  const z=1+(zf()-1)*1.6,X=cv.width/cv.height*.5,Y=yo[0]+by-sy*.2;return{raw,H:H0,sy,tint:tint(s),wx,wy,L:[{n:'scat',a:yo[1]*ez(D)*ez(D),x:.95/z,x0:.6435+Tw*.009+X*.95*(1-1/z),y:1.9/z,y0:.25+z*(Y-.25),d:1}]}},phase:p=>{phase=p},
 live(code,q){const c=W(code);tg={cover:c.cover,rain:c.rain,snow:c.snow,storm:c.storm,fog:c.fog,wind:.2,...q};pn=null;out=false;hold=0;for(const k in s)s[k]=tg[k];sky=colors(tg);gs=tg.gold;skT=1;yo[1]=fs();fok=false},
 scene(code,q,wind){const c=W(code),n={cover:c.cover,rain:c.rain,snow:c.snow,storm:c.storm,fog:c.fog,wind:Math.min(1,wind/40),...q},b=pn||tg,d=k=>Math.abs(n[k]-b[k]);if(c.storm&&b.storm<.5)next=1.3;
  /* perubahan besar (ganti kota) melebur; perubahan kecil (jam berjalan) bergeser pelan */
  if(!had){had=first=true;tg=n;if(calm)D=1}else if(!calm&&(pn||d('cover')+d('rain')+d('snow')+d('storm')+d('fog')>.15||d('day')>.2||d('sx')>.06||d('gold')+d('tw')>.3)){if(!pn||d('cover')+d('day')+d('rain')+d('gold')>.02){sk0=sky&&sky.map(a=>[...a]);g0=gs;skT=0}pn=n}else tg=n;return colors(n)},
 /* basahnya layar untuk air di angka suhu: 0 kering sampai 1 deras */
 get wet(){return S.drip?Math.min(1,pr*S.fx):0},get calmT(){return ht},get melt(){return D<1||!!pn},
 get lv(){return LV},_t:{get cd(){return cd},get D(){return D},get out(){return out},s,get Tw(){return Tw},set Tw(v){Tw=v},dr:draw,bolt(t){bt=t;near=true;bx=.4;drawBolt()},step(){first=true;D=1;draw(.0001);front(1,0)}}}})();
const LIN=window.CSS&&CSS.supports('animation-timing-function','linear(0,.5,1)');
function spring(k,c,v0=0){let x=0,v=v0,t=0,o=[0],d=1/240,i=0;while(t<2){for(let j=0;j<2;j++){v+=(k*(1-x)-c*v)*d/2;x+=v*d/2}t+=d;if(++i%5==0)o.push(+x.toFixed(4));if(Math.abs(1-x)<.0008&&Math.abs(v)<.01)break}o.push(1);return{duration:Math.round(t*1000),easing:LIN?`linear(${o.join()})`:'cubic-bezier(.22,1,.36,1)'}}
const SP={page:spring(210,27),soft:spring(170,22),bounce:spring(320,19),out:spring(300,34)};
{const r=document.documentElement.style;if(LIN){r.setProperty('--sp',SP.soft.easing);r.setProperty('--spd',SP.soft.duration+'ms');r.setProperty('--spb',SP.bounce.easing);r.setProperty('--spbd',SP.bounce.duration+'ms')}}

/* ---------- depth: awan melintas di depan angka suhu ----------
   Angka digambar di kanvas kecil, lalu potongan awan yang sama dengan awan di langit dilukis di atasnya, hanya di dalam bentuk angkanya.
   Saat diam cukup 12 kali per detik karena awan bergerak pelan. Selama halaman di-scroll tidak digambar sama sekali supaya hujan tetap lancar;
   begitu berhenti, awan di dalam angka menyusul ke tempatnya. Awannya lewat di ketinggian berbeda-beda dan tidak pernah menutup penuh supaya angka tetap terbaca. */
let NR=null,fAcc=9,fSc=0,fSt=0;const bk={};
/* opasitas awan dari Pengaturan: 80% = bawaan, 100% = awan padat yang menutup angka sepenuhnya, 0% = tidak menutup */
const full=()=>Math.max(0,(S.depo-.8)/.2),dop=v=>S.depo<=.8?v*S.depo/.8:v+(1-v)*full();
const nc=document.createElement('canvas'),nx=nc.getContext('2d');
/* tekstur awan diwarnai sesuai suasana; hanya baris yang dilewati angka yang dihitung */
function bake(L,F){const g=F.raw[L.n];if(!g||!NR)return null;const o=bk[L.n]||(bk[L.n]={c:document.createElement('canvas'),t:0,q:null}),q=[...F.tint[0],...F.tint[1],full()],v=y=>Math.max(0,Math.min(g.h,Math.round((y/F.H-L.y0)*L.y*g.h))),r0=v(NR[0]-24),r1=v(NR[1]+36),now=performance.now();
 if(r1<=r0)return null;const far=!o.q||q.some((x,i)=>Math.abs(x-o.q[i])>.012),out=!o.q||r0<o.r0||r1>o.r1;if(!out&&(!far||now-o.t<110))return o;
 o.r0=Math.max(0,r0-24);o.r1=Math.min(g.h,r1+24);o.q=q;o.t=now;const h=o.r1-o.r0;if(o.c.width!==g.w||o.c.height!==h){o.c.width=g.w;o.c.height=h}const x=o.c.getContext('2d'),im=x.createImageData(g.w,h),p=im.data,s=g.d,b=o.r0*g.w*4,lu=Math.min(1,Math.max(0,(q[1]-.6)/.35))*(1-q[6]),m=L.d*(1-.64*lu),z=91*lu;/* awan putih: bagian terang diteduhkan, bagian gelap diterangkan, supaya bentuk angkanya tetap terlihat */
 for(let i=0,n=p.length;i<n;i+=4){const A=s[b+i+3];if(!A)continue;const l=s[b+i]*m,e=s[b+i+1]*m;p[i]=l*q[0]+e*q[3]+z;p[i+1]=l*q[1]+e*q[4]+z;p[i+2]=l*q[2]+e*q[5]+z*1.05;p[i+3]=A}
 x.putImageData(im,0,0);return o}
/* letak tiap angka persis seperti yang digambar browser */
function glyph(p,w,h){const e=p.temp,cs=getComputedStyle(e),R=document.createRange(),q=e.getBoundingClientRect(),k=q.width/w||1,n=e.firstChild,x=nx;p.nf=`${cs.fontWeight} ${cs.fontSize} "OPPO Sans",sans-serif`;p.ng=[...e.textContent].map((ch,i)=>{R.setStart(n,i);R.setEnd(n,i+1);return[ch,(R.getBoundingClientRect().left-q.left)/k]});
 x.font=p.nf;const m=x.measureText('0');p.nb=(h-m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2+m.fontBoundingBoxAscent}
function numOff(p){if(p.nk){p.nk='';p.tw.classList.remove('cv')}}
function numDraw(p,F,force){const e=p.temp,tx=e.textContent,w=e.offsetWidth,h=e.offsetHeight;if(!w||!tx)return;const D=Math.min(3,devicePixelRatio||1),key=[tx,w,h,D,document.fonts.status].join();
 const r=p.nc.getBoundingClientRect(),vis=r.right>0&&r.left<innerWidth;if(p.nk===key&&(!vis&&!force))return;
 const c=p.nc,x=c.getContext('2d');
 if(p.nk!==key){c.width=Math.round(w*D);c.height=Math.round(h*D);c.style.cssText=`left:${e.offsetLeft}px;top:${e.offsetTop}px;width:${w}px;height:${h}px`;
  glyph(p,w,h);p.nk=key;p.tw.classList.add('cv')}
 x.setTransform(D,0,0,D,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);const a=168*Math.PI/180,l=(Math.abs(w*Math.sin(a))+Math.abs(h*Math.cos(a)))/2,g=x.createLinearGradient(w/2-Math.sin(a)*l,h/2+Math.cos(a)*l,w/2+Math.sin(a)*l,h/2-Math.cos(a)*l);g.addColorStop(.42,'#fff');g.addColorStop(.88,'rgba(255,255,255,.82)');
 x.font=p.nf;x.fillStyle=g;for(const[ch,X]of p.ng)x.fillText(ch,X,p.nb);
 const b=c.getBoundingClientRect(),k=b.width/w;if(!k)return;if(nc.width<c.width||nc.height<c.height){nc.width=Math.max(nc.width,c.width);nc.height=Math.max(nc.height,c.height)}
 nx.setTransform(1,0,0,1,0,0);nx.globalCompositeOperation='source-over';nx.globalAlpha=1;nx.clearRect(0,0,nc.width,nc.height);nx.setTransform(D/k,0,0,D/k,-b.left*D/k,-b.top*D/k);let any=false;/* selisih letak sejak gambar terakhir, lalu mengecil jadi nol */const at=b.top+F.sy*.2*F.H;if(p.sk&&p.at!=null){p.oy=Math.max(-90,Math.min(90,at-p.at+(p.oy||0)));p.sk=0}else p.oy=Math.abs(p.oy||0)<.4?0:p.oy*.78;p.sk=0;p.at=at;const px=(b.left+b.width/2)/F.H,py=(b.top+b.height/2)/F.H,wx=F.wx(px,py),wy=F.wy(px,py);
 for(const L of F.L){if(L.a<.02)continue;const o=bake(L,F);if(!o)continue;any=true;const g2=F.raw[L.n],W=F.H/L.x,y=(L.y0+((o.r0/g2.h)-wy)/L.y)*F.H,hh=(o.r1-o.r0)/g2.h/L.y*F.H;let X=-(((L.x0+wx)%1+1)%1)*W;nx.globalAlpha=Math.min(1,L.a);for(;X<b.right;X+=W)if(X+W>b.left)nx.drawImage(o.c,X,y+p.oy,W,hh)}
 if(!any)return;nx.setTransform(D,0,0,D,0,0);nx.globalAlpha=1;nx.globalCompositeOperation='destination-in';const m=nx.createLinearGradient(0,h*.08,0,h*.92);/* atas dan tengah tertutup lumayan, bawah sedikit */for(const[q,v]of[[0,.76],[.55,.80],[1,.40]])m.addColorStop(q,`rgba(0,0,0,${dop(v).toFixed(3)})`);nx.fillStyle=m;nx.fillRect(0,0,w+1,h+1);
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.drawImage(nc,0,0)}
/* dipanggil setiap langit digambar */
function front(dt,fl){if(!P)return;if(!S.depth){for(const p of pool)numOff(p);return}if(MC.busy||MD.busy||openEl||AN.get(win))return;const sc=P.scr.scrollTop;if(sc!==fSc){fSc=sc;fSt=.12;P.sk=1;return}if(fSt>0){fSt-=dt;return}if(sc>innerHeight*.8)return;fAcc+=dt;const F0=SKY.melt,due=raf||F0||P.sk||P.oy||fAcc>.08;if(due)fAcc=0;const F=SKY.fr;
 for(const p of pool){if(p.ci<0){numOff(p);continue}if(due||!p.nk||!p.nk.startsWith(p.temp.textContent+','))numDraw(p,F)}
 const b=fl>.01?`brightness(${(1+fl*1.5).toFixed(2)})`:'';if(P.fb!==b)P.nc.style.filter=P.fb=b}
function place(y,h){NR=[y,y+h,y/innerHeight-.45/1.9];SKY.lay(NR[2],1)}
/* satu simulasi air untuk satu bentuk: tulisan besar, tombol, apa pun */
function Water(P){const p0=P;/* ---------- air di angka suhu: rintik jatuh ke tepi angka, memercik, berkumpul, lalu mengalir turun mengikuti bentuk angkanya ----------
   Bentuk angka dibaca sekali jadi peta kecil (1 titik = 1 px), jadi air tahu di mana ada permukaan dan kapan harus menetes. */
const WM=26,WB=54;let WA=null,wAcc=0,wOff=true;
function waterMap(p){const e=p.temp,w=e.offsetWidth,h=e.offsetHeight,tx=e.textContent;if(!w||!h||!tx)return null;if(!p.mask)glyph(p,w,h);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';if(p.mask)p.mask(x,w,h);else{x.font=p.nf;for(const[ch,X]of p.ng)x.fillText(ch,X,p.nb)}
 const d=x.getImageData(0,0,w,h).data,m=new Uint8Array(w*h),E=[];for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>120?1:0;
 /* permukaan yang menghadap ke atas; bagian atas angka lebih sering kena */
 for(let X=2;X<w-2;X++)for(let y=1,first=1;y<h-6;y++)if(m[y*w+X]&&!m[(y-1)*w+X]){const deep=m[(y+5)*w+X];if(deep){E.push([X,y]);if(first){E.push([X,y],[X,y]);first=0}}}
 const D=Math.min(2,devicePixelRatio||1),n=p.nw;n.width=Math.round((w+WM*2)*D);n.height=Math.round((h+WM+WB)*D);n.style.cssText=`left:${e.offsetLeft-WM}px;top:${e.offsetTop-WM}px;width:${w+WM*2}px;height:${h+WM+WB}px`;
 return{p,w,h,m,E,D,k:tx+w,x:n.getContext('2d'),dr:[],sp:[],ru:[],q:0}}
const solid=(a,X,y)=>{X|=0;y|=0;return X>=0&&y>=0&&X<a.w&&y<a.h&&a.m[y*a.w+X]};
function waterOff(){if(wOff)return;wOff=true;if(WA){WA.x.setTransform(1,0,0,1,0,0);WA.x.clearRect(0,0,WA.p.nw.width,WA.p.nw.height);WA.p.nw.style.display='none'}WA=null}
function splash(a,X,y,n){for(let i=0;i<n;i++)a.sp.push({x:X,y:y-1,vx:(Math.random()-.5)*78,vy:-38-Math.random()*62,t:0,l:.20+Math.random()*.16,r:.55+Math.random()*.6})}
function water(dt){if(!P)return;const lv=SKY.wet,sc=P.scr.scrollTop;if(lv<.04||sc>=64||openEl||MC.busy||MD.busy||calmN||(WA&&WA.p!==P&&!raf))return waterOff();
 const vis=SKY.calmT*Math.max(0,1-sc/64);if(raf||vis<.02){if(WA)WA.p.nw.style.opacity=vis.toFixed(2);if(vis<.02)waterOff();return}
 wAcc+=dt;if(wAcc<1/34)return;const h=Math.min(.05,wAcc);wAcc=0;
 const tx=P.temp.textContent;if(!WA||WA.p!==P||WA.k!==tx+P.temp.offsetWidth){if(wK!==tx){wK=tx;wT=0;return}if((wT+=h)<.3)return;waterOff();WA=waterMap(P);if(!WA||!WA.E.length){WA=null;return}WA.p.nw.style.display='block';wOff=false}
 const a=WA,x=a.x,R=Math.random,op=vis.toFixed(2);if(a.op!==op)a.p.nw.style.opacity=a.op=op;
 /* deras = banyak rintik dan aliran; ringan = sesekali saja */
 const rate=lv<.35?4:lv<.6?9:9+lv*17,cap=Math.ceil((lv<.35?2:lv<.6?4:4+lv*6)*(p0.den||Math.min(2.2,a.w/190)));a.q+=h*rate*(p0.den||Math.min(2.2,a.w/190))*(.6+R()*.8);
 while(a.q>1){a.q--;const e=a.E[R()*a.E.length|0];a.dr.push({x:e[0],y:e[1],t:-.085})}
 a.dr=a.dr.filter(d=>{d.t+=h;if(d.t<0)return true;splash(a,d.x,d.y,lv<.35?2:3+(R()*2|0));if(a.ru.length<cap&&R()<(lv<.35?.35:.5))a.ru.push({x:d.x,y:d.y+1,r:1.35+R()*1.25,v:0,s:.05+R()*.25,st:0,h:0,tr:[]});return false});
 for(const s of a.sp){s.t+=h;s.vy+=420*h;s.x+=s.vx*h;s.y+=s.vy*h}a.sp=a.sp.filter(s=>s.t<s.l);
 for(const r of a.ru){for(const q of r.tr)q[2]+=h;while(r.tr.length&&r.tr[0][2]>1.5)r.tr.shift();
  if(r.st===0){if(r.s>0){r.s-=h;continue}/* tersendat seperti air sungguhan */if(R()<h*1.5){r.s=.05+R()*.28;r.v*=.3}r.v+=((34+r.r*26)*(.7+lv*.5)-r.v)*Math.min(1,h*7);let n=r.v*h;
   while(n>0){const st=Math.min(1,n);n-=st;if(solid(a,r.x,r.y+st+1)){r.y+=st;continue}
    let g=0;for(let i=1;i<=6&&!g;i++){if(solid(a,r.x-i,r.y+st+1)&&solid(a,r.x-i,r.y))g=-1;else if(solid(a,r.x+i,r.y+st+1)&&solid(a,r.x+i,r.y))g=1}
    if(g){r.x+=g*.9;r.y+=st*.25;continue}r.st=1;r.h=0;break}
   const l=r.tr[r.tr.length-1];if(!l||Math.hypot(l[0]-r.x,l[1]-r.y)>2.2)r.tr.push([r.x,r.y,0])}
  else if(r.st===1){r.h+=h;if(r.h>.28+r.r*.12){r.st=2;r.v=0}}
  else if(r.st===2){r.v+=760*h;r.y+=r.v*h;if(r.y>a.h+WB-6)r.st=3}}
 a.ru=a.ru.filter(r=>r.st<3||r.tr.length);
 /* gambar */
 x.setTransform(a.D,0,0,a.D,0,0);x.clearRect(0,0,a.w+WM*2,a.h+WM+WB);x.translate(WM,WM);x.lineCap='round';
 for(const r of a.ru){const T=r.tr,n=T.length;if(n>2){/* satu bidang utuh yang meruncing ke atas, bukan potongan garis, supaya tidak terlihat seperti manik */
   const L=[],Q=[];for(let i=0;i<n;i++){const a0=T[Math.max(0,i-2)],a1=T[Math.min(n-1,i+2)],dx=a1[0]-a0[0],dy=a1[1]-a0[1],l=Math.hypot(dx,dy)||1,w=r.r*.72*Math.min(1,.12+i/n)*Math.max(0,1-T[i][2]/1.5);L.push([T[i][0]-dy/l*w,T[i][1]+dx/l*w]);Q.push([T[i][0]+dy/l*w,T[i][1]-dx/l*w])}
   const g=x.createLinearGradient(0,T[0][1],0,T[n-1][1]+.1);g.addColorStop(0,'rgba(74,104,150,.05)');g.addColorStop(1,'rgba(74,104,150,.42)');x.fillStyle=g;x.beginPath();x.moveTo(L[0][0],L[0][1]);for(const q of L)x.lineTo(q[0],q[1]);for(let i=n-1;i>=0;i--)x.lineTo(Q[i][0],Q[i][1]);x.fill();
   x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=.5;x.beginPath();for(let i=n>>1;i<n;i++)x.lineTo(L[i][0],L[i][1]);x.stroke()}
  if(r.st===3)continue;const q=r.st===1?Math.min(1,r.h/.3):0,rr=r.r*(1+q*.25),ry=rr*(r.st===2?1.5:1.18+q*.35),y=r.y+(r.st===1?q*2:0);
  if(r.st===2){x.fillStyle='rgba(226,238,255,.80)';x.beginPath();x.ellipse(r.x,y,rr*.78,ry*1.25,0,0,7);x.fill();continue}
  x.fillStyle='rgba(70,100,148,.50)';x.beginPath();x.ellipse(r.x,y,rr,ry,0,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=.8;x.beginPath();x.ellipse(r.x,y,rr*.72,ry*.72,0,.35,2.7);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(r.x-rr*.3,y-ry*.38,rr*.24,0,7);x.fill()}
 x.fillStyle='#fff';for(const s of a.sp){x.globalAlpha=.9*(1-s.t/s.l);x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()}
 x.globalAlpha=1;x.lineWidth=1;for(const d of a.dr){const y=d.y+d.t*900,g=x.createLinearGradient(0,y-24,0,y);g.addColorStop(0,'rgba(235,243,255,0)');g.addColorStop(1,'rgba(235,243,255,.62)');x.strokeStyle=g;x.beginPath();x.moveTo(d.x+1,y-24);x.lineTo(d.x,y);x.stroke()}}
let wK='',wT=0;

return water}
