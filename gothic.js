/* inner internet, the look. made for helleroid: a gothic nave, rose windows and names in chrome, all calculated, nothing photographed. shared by inner internet and the map */
const GOTHIC=(()=>{
/* the digital gothic: a name in pixel blackletter, its strokes grown out into thorns, measured as distance so light can run over it like metal */
const edt=(f,w,h)=>{const n=Math.max(w,h),d=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1),g=new Float32Array(n);const one=(m)=>{let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=1;q<m;q++){let s;do{const r=v[k];s=((g[q]+q*q)-(g[r]+r*r))/(2*q-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=q;z[k]=s;z[k+1]=1e20}k=0;for(let q=0;q<m;q++){while(z[k+1]<q)k++;const r=v[k];d[q]=(q-r)*(q-r)+g[r]}};
 for(let x=0;x<w;x++){for(let y=0;y<h;y++)g[y]=f[y*w+x];one(h);for(let y=0;y<h;y++)f[y*w+x]=d[y]}for(let y=0;y<h;y++){for(let x=0;x<w;x++)g[x]=f[y*w+x];one(w);for(let x=0;x<w;x++)f[y*w+x]=d[x]}return f};
const field=(m,w,h)=>{const a=new Float32Array(w*h),b=new Float32Array(w*h);for(let i=0;i<w*h;i++){const on=m[i]>.5;a[i]=on?0:1e10;b[i]=on?1e10:0}edt(a,w,h);edt(b,w,h);for(let i=0;i<w*h;i++)a[i]=Math.sqrt(a[i])-Math.sqrt(b[i]);return a};
function sigil(text,o={}){const w=o.w||1024,h=o.h||320,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});let fs=o.size||200;x.font=fs+'px jacquard';const tw=x.measureText(text).width,room=w*(o.fill||.80);if(tw>room||o.stretch)fs*=room/tw;x.font=fs+'px jacquard';x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';x.fillText(text,w/2,h*(o.base||.5)+fs*.235);
 const p=x.getImageData(0,0,w,h).data,m=new Float32Array(w*h);for(let i=0;i<w*h;i++)m[i]=p[i*4+3]/255;const d=field(m,w,h),out=new Float32Array(w*h),R=s=>{const v=Math.sin((s+(o.seed||1)*7.13)*127.1)*43758.5453;return v-Math.floor(v)};
 const K=o.thorn==null?1:o.thorn,cw=fs*.115,G=Math.round(fs*.62*K),mt=x.measureText('x'),y0=h*(o.base||.5)+fs*.235,yt=y0-mt.actualBoundingBoxAscent,pad=fs*.05;
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){let b=d[y*w+X];if(b>0&&K&&(y<yt+pad||y>y0-pad)){const mx=X<w/2?X:w-1-X,sd=X<w/2?1:-1,cell=Math.floor(mx/cw);
   for(const up of[1,-1]){const q=R(cell+(up>0?0:91)),len=G*(.12+1.25*q*q*q),bend=(R(cell*3+up)-.35)*.55*sd,sl=.10+.30*(1-q);for(let s=2;s<len;s+=2.5){const Y=y+up*Math.round(s);if(Y<0||Y>=h)break;const xx=Math.round(X+bend*s*s/len);if(xx<0||xx>=w)break;const e=d[Y*w+xx]+s*sl+fs*.012;if(e<b){b=e;if(b<-1)break}}}
   if(b>0){const q=R(Math.floor(y/(cw*.8))+300),len=G*.8*q*q*q;for(let s=2;s<len;s+=2.5){const xx=X+sd*Math.round(s);if(xx<0||xx>=w)break;const Y=Math.round(y+(q-.8)*s*s/len*1.2);if(Y<0||Y>=h)break;const e=d[Y*w+xx]+s*.20+fs*.016;if(e<b)b=e}}}
  out[y*w+X]=b<0?1:0}
 const e=field(out,w,h),a=new Uint8Array(w*h);/* one soft pass, then eight bit */
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){let s=0,n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const Y=y+j,xx=X+i;if(Y<0||Y>=h||xx<0||xx>=w)continue;s+=e[Y*w+xx];n++}a[y*w+X]=Math.max(0,Math.min(255,128+s/n*4))}
 return{w,h,a,fs}}
const SIG=`precision highp float;varying vec2 u;uniform sampler2D T;uniform vec2 Z;uniform float t,k,sc,gl,op;uniform vec3 tint;
float D(vec2 q){return (texture2D(T,q).r*255.-128.)*.25;}
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
vec3 chrome(vec3 n,float s){float y=n.y*.70+n.x*.16+.05*sin(n.x*6.+s);vec3 a=mix(vec3(.12,.08,.22),vec3(.97,.95,1.),smoothstep(.02,.40,y));vec3 b=mix(vec3(.70,.60,.95),vec3(.03,.018,.07),smoothstep(-.02,-.36,y));vec3 c=mix(b,a,smoothstep(-.02,.02,y));c+=pow(max(0.,1.-abs(y-.5)*5.),3.)*tint;return c;}
void main(){vec2 q=u;float beat=floor(t*2.2);float on=step(.80,h1(beat*1.7+3.))*gl;float row=floor(q.y*(14.+20.*h1(beat)));float sl=(h1(row+beat*13.)-.5)*step(.68,h1(row*3.1+beat))*on;q.x+=sl*.075;
 float pz=step(.80,h1(floor(q.x*7.)+beat*5.)*.6+h1(row+beat)*.4)*on;vec2 g=Z/9.;if(pz>.5)q=(floor(q*g)+.5)/g;
 float d=D(q)*sc;float aa=.75;float cov=smoothstep(aa,-aa,d);vec2 e=2.5/Z;vec2 gr=vec2(D(q+vec2(e.x,0.))-D(q-vec2(e.x,0.)),D(q-vec2(0.,e.y))-D(q+vec2(0.,e.y)))/5.;float b=clamp(-D(q)/6.5,0.,1.);float sl2=1.-b;vec3 n=normalize(vec3(gr*(.25+1.5*sl2),.55+.5*b));n.xy+=.13*vec2(sin(q.y*16.+t*.5),sin(q.x*13.-t*.6));n=normalize(n);
 vec3 c=chrome(n,t*.3);float gls=exp(-pow((q.x*1.3+q.y*.35-fract(t*.07)*2.4+.3)*9.,2.));c+=gls*.55;c=mix(c,c*tint*1.15,.22);
 float glow=max(0.,exp(-max(d,0.)*.085/sc)-.085)*.42*(.6+.6*k);float a=max(cov,glow);vec3 col=mix(tint*glow*vec3(.55,.42,.9),c,cov);
 /* a coloured ghost beside the cut slices */
 float d2=D(q+vec2(.009,0.))*sc;float gh=smoothstep(aa,-aa,d2)*(1.-cov)*on;col+=gh*vec3(1.,.42,.70)*.55;a=max(a,gh*.55);gl_FragColor=vec4(col,a)*op;}`;

const ROSE=`#extension GL_OES_standard_derivatives:enable
precision highp float;varying vec2 u;uniform float t,k,n,pr,kd,on;
float arch(vec2 p,float w){p.x=abs(p.x);return p.y>0.?length(p+vec2(w,0.))-2.*w:p.x-w;}
float tracery(vec2 p,float w,float bw){float m=1e3;for(int i=0;i<4;i++){float d=arch(p,w);m=min(m,abs(d)-bw);vec2 c=p-vec2(0.,1.118*w);float r=length(c)-w*.5;if(d<bw){m=min(m,abs(r)-bw*.8);if(i<3){float a=atan(c.x,c.y),q=6.2832/(i==0?6.:4.);a=mod(a+q*.5,q)-q*.5;vec2 z=length(c)*vec2(sin(a),cos(a));m=min(m,abs(length(z-vec2(0.,w*.285))-w*.205)-bw*.55);}}p.x=abs(p.x)-w*.5;w*=.5;bw*=.62;}return m;}
vec2 fold(float r,float a,float n){float q=6.2832/n;a=mod(a+q*.5,q)-q*.5;return r*vec2(sin(a),cos(a));}
void main(){vec2 p=(u*2.-1.)*vec2(1.08,-1.08);float r=length(p),a=atan(p.x,p.y),rt=kd>.5?0.:t*.035*(mod(n,2.)*2.-1.);float m=abs(r-1.)-.016;vec3 lt=vec3(0.);float lit=0.;
 if(kd<.5){float tn=tan(3.14159/n),rs=.86/(1.+1.732*tn),w=rs*tn*.985;vec2 v=fold(r,a+rt,n);float pt=tracery(v-vec2(0.,rs),w,.017);if(r>.07)m=min(m,pt);float in1=step(arch(v-vec2(0.,rs),w),0.);
  float rad=clamp(.36-.03*n,.10,.24),rc=.984-rad;vec2 h=fold(r,a+rt+3.14159/n,n);float c=length(h-vec2(0.,rc));float out1=step(0.,arch(v-vec2(0.,rs),w)-.012);m=min(m,out1>.5?abs(c-rad)-.011:1e3);vec2 f=fold(c,atan(h.x,h.y-rc),5.);m=min(m,out1>.5?abs(length(f-vec2(0.,rad*.52))-rad*.34)-.007:1e3);m=min(m,abs(r-.07)-.010);
  float hue=.5+.5*sin(a*n+r*6.-t*.5);lt=mix(vec3(.50,.36,1.),vec3(1.,.62,.84),hue);lt=mix(lt,vec3(.72,.88,1.),smoothstep(.5,.0,r)*.7);lit=(.13+.50*in1)*(.62+.6*k)*(1.+1.1*on)*(1.2-r*.5);lt*=lit;}
 else{ /* the clock: ten petals for ten minutes, sixty small windows around them */
  vec2 v=fold(r,a-.31416,10.);float tn=.32492,rs=.70/(1.+1.732*tn),w=rs*tn*.985;float pt=tracery(v-vec2(0.,rs),w,.012);if(r>.10)m=min(m,pt);float ca=mod(a,6.2832)/6.2832;
  vec2 h=fold(r,a-.05236,60.);float d6=arch(h-vec2(0.,.835),.0395);if(r>.73){m=min(m,abs(d6)-.0055);m=min(m,abs(h.x)-.0025+step(0.,d6));}m=min(m,abs(r-.735)-.010);m=min(m,abs(r-.10)-.010);
  float i6=step(d6,0.)*step(.735,r),i10=step(arch(v-vec2(0.,rs),w),0.)*step(.10,r)*step(r,.735);float s6=(floor(ca*60.)+.5)/60.,s10=(floor(ca*10.)+1.)/10.;float g6=step(s6,pr),g10=step(s10,pr+.0005);float part=clamp((pr*10.-floor(ca*10.)),0.,1.);
  lt=i6*mix(vec3(.10,.07,.20),vec3(1.,.70,.88)*1.05,g6)+i10*mix(vec3(.07,.05,.15),mix(vec3(.62,.50,1.),vec3(1.,.90,1.),part*.6),part)*(.85+.3*k);lt+=step(r,.10)*vec3(1.,.9,1.)*(.35+.65*k);lit=.8;}
 float aa=fwidth(p.x)*1.1;float b=smoothstep(aa,-aa,m);float disc=smoothstep(1.012,1.0,r);float an=.5+.5*sin(a*2.+t*.25+r*3.);vec3 met=mix(vec3(.46,.38,.68),vec3(1.,.97,1.),pow(an,1.5))*(.72+.28*on+.1*k);
 vec3 col=mix(vec3(.012,.008,.028)*disc+lt*disc,met,b*disc);float al=disc*.94;float gw=exp(-max(r-1.,0.)*30.)*step(1.,r)*.25*(on+.3*k);col+=vec3(.6,.45,1.)*gw*(1.-disc);gl_FragColor=vec4(col,max(al,gw*.6*(1.-disc)));}`;
const NAVE=`#extension GL_OES_standard_derivatives:enable
precision highp float;
uniform vec2 S,C;uniform float t,cam,k,U,vl;
const float A=1.,YS=.42,FL=1.02,L=.70,ZE=5.4,PI=3.14159;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
vec3 pal(float x){x=fract(x)*3.;vec3 a=vec3(.60,.44,1.),b=vec3(1.,.60,.83),c=vec3(.70,.88,1.);return x<1.?mix(a,b,smoothstep(0.,1.,x)):x<2.?mix(b,c,smoothstep(1.,2.,x)):mix(c,a,smoothstep(2.,3.,x));}
/* liquid metal: a sky, a hard horizon, a floor */
vec3 chrome(vec3 n,float s){float y=n.y*.62+n.x*.22+.06*sin(n.x*7.+s);vec3 a=mix(vec3(.10,.07,.19),vec3(.93,.90,1.),smoothstep(.02,.42,y));vec3 b=mix(vec3(.55,.46,.78),vec3(.02,.012,.05),smoothstep(-.02,-.34,y));vec3 c=mix(b,a,smoothstep(-.012,.012,y));c+=pow(max(0.,1.-abs(y-.52)*5.),3.)*vec3(1.,.86,.95);c+=pal(n.x*.7+n.y*.5+s*.1)*vec3(.20,.09,.26)*(1.-n.z);return c;}
/* a pointed arch that carries two smaller arches and an eye, again and again */
float arch(vec2 p,float w){p.x=abs(p.x);return p.y>0.?length(p+vec2(w,0.))-2.*w:p.x-w;}
float foil(vec2 p,float r,float n){float a=atan(p.x,p.y),q=6.2832/n;a=mod(a+q*.5,q)-q*.5;p=length(p)*vec2(sin(a),cos(a));return max(length(p)-r,-(length(p-vec2(0.,r*.60))-r*.36));}
float tracery(vec2 p,float w,float bw){float m=1e3;for(int i=0;i<4;i++){float d=arch(p,w);m=min(m,abs(d)-bw);vec2 c=p-vec2(0.,1.118*w);float r=length(c)-w*.5;if(d<bw){m=min(m,abs(r)-bw*.8);if(i<3){float a=atan(c.x,c.y),n=6.2832/(i==0?6.:4.);a=mod(a+n*.5,n)-n*.5;vec2 q=length(c)*vec2(sin(a),cos(a));m=min(m,abs(length(q-vec2(0.,w*.285))-w*.205)-bw*.55);}}p.x=abs(p.x)-w*.5;w*=.5;bw*=.62;}return m;}
vec2 fold(float r,float a,float n){float q=6.2832/n;a=mod(a+q*.5,q)-q*.5;return r*vec2(sin(a),cos(a));}
float rose(vec2 p,float rot){float r=length(p),a=atan(p.x,p.y)+rot;float m=abs(r-1.)-.026;
 if(r<.60&&r>.10){vec2 v=fold(r,a,12.);m=min(m,tracery(v-vec2(0.,.34),.34*.2679,.0085));}
 if(r>.40&&r<.84){vec2 v=fold(r,a+.1309,24.);float d=arch(v-vec2(0.,.585),.077);if(length(fold(r,a,12.)-vec2(0.,.34))>.0)m=min(m,max(tracery(v-vec2(0.,.585),.077,.0070),.50-r));}
 vec2 v=fold(r,a,24.);float c=length(v-vec2(0.,.865));m=min(m,abs(c-.100)-.008);float q=atan(v.x,v.y-.865);q=mod(q+.785,1.5708)-.785;vec2 f=c*vec2(sin(q),cos(q));m=min(m,abs(length(f-vec2(0.,.045))-.036)-.006);
 m=min(m,abs(r-.12)-.012);m=min(m,abs(r-.055)-.006);if(r<.12){vec2 g=fold(r,a,6.);m=min(m,abs(length(g-vec2(0.,.083))-.026)-.005);}return m;}
/* the cross section of the nave */
float sect(vec2 q){float x=abs(q.x);return q.y>YS?length(vec2(x+A,q.y-YS))-2.*A:x-A;}
void main(){vec2 p=(gl_FragCoord.xy-C)/U;p+=.006*vec2(sin(t*.31),cos(t*.23));float r=length(p);
 float ax=abs(p.x),m=A/max(ax,1e-4),kind=0.;
 if(p.y*m>YS){vec2 c=vec2(-A,YS);vec2 q=vec2(ax,p.y);float pc=dot(q,c),pp=dot(q,q);m=(pc+sqrt(pc*pc+pp*(4.*A*A-dot(c,c))))/pp;kind=1.;}
 if(p.y<0.){float f=FL/-p.y;if(f<m){m=f;kind=2.;}}
 float zw=min(m,ZE);bool end=m>=ZE;vec3 col=vec3(0.);float z=zw,lit;
 vec3 P=vec3(p*zw,zw+cam);
 vec3 light=vec3(.80,.74,1.);
 if(end){vec2 q=p*ZE-vec2(0.,.62);float R=.93;vec2 e=q/R;float s=rose(e,t*.02);float rr=length(e);float aa=fwidth(e.x)*1.2;
  float wd=.5+.5*sin(atan(e.x,e.y)*12.+rr*9.-t*.35);vec3 g=mix(vec3(1.,.98,1.),mix(vec3(.66,.55,1.),vec3(1.,.70,.88),wd),smoothstep(.10,.55,rr)*(.55+.35*smoothstep(.5,1.,rr)));g=mix(g,vec3(.74,.90,1.),smoothstep(.45,.55,rr)*smoothstep(.80,.7,rr)*.5);
  g*=(1.25-.62*rr)*(1.05+.5*k);g+=.5*exp(-pow((rr-mix(.1,1.05,k))*7.,2.));
  float bar=smoothstep(-aa,aa,s);col=mix(vec3(.012,.008,.03)+light*.10*smoothstep(.0,-.02,s),g,bar);
  if(rr>1.){vec2 w=vec2(mod(q.x+.31,.62)-.31,q.y+.62);float s2=tracery(w,.29,.018),ins=step(arch(w,.29),0.)*step(-1.2,w.y)*step(abs(q.x),.93)*step(q.y,-.0);col=mix(vec3(.02,.013,.045),mix(vec3(.02,.013,.05),vec3(.86,.70,1.)*(.55+.4*k)*smoothstep(-1.2,.4,w.y),smoothstep(-aa,aa,s2)),ins);}
 }else if(kind<.5){ /* wall: one window in every bay */
  float zz=P.z/L,id=floor(zz);vec2 w=vec2((fract(zz)-.5)*L,P.y-.02);float W=.235;float s=tracery(w,W,.017);float in1=step(arch(w,W),0.)*step(-.62,w.y);float aa=fwidth(P.y)*1.1+.002;
  vec3 gl=pal(.12+w.y*.42+h1(id+3.)*.35+t*.01)*(.30+.55*h1(id*1.7))*(.75+.5*k)*(.55+.6*smoothstep(-.6,.3,w.y));
  float pan=smoothstep(.0,.02,abs(fract((P.y+.62)*5.)-.5)-.47);vec3 st=vec3(.045,.032,.085)*(1.+.8*pan)+vec3(.05,.03,.09)*smoothstep(.02,.0,abs(P.y-YS)-.02);
  col=mix(st,mix(vec3(.015,.01,.03),gl,smoothstep(-aa*.4,aa,s)),in1);
  float fr=abs(arch(w,W))-.028;if(fr<0.&&w.y>-.64){vec3 n=normalize(vec3(fr*20.,.4,.7));col=chrome(vec3(sign(P.x)*.5+w.x*2.,.2+w.y*.8,.4),t*.1)*.55;}
 }else if(kind<1.5){ /* vault: ribs that split into smaller ribs */
  vec2 q=vec2(abs(p.x)*zw+A,P.y-YS);float ph=atan(q.y,q.x)/1.0472;float zz=P.z/L;vec2 f=vec2(abs(fract(zz)-.5)*2.,ph);float aa=fwidth(ph)*.9+fwidth(P.z)*.6,bw=.040,s=1e3,sc=1.;vec2 v=f;
  for(int i=0;i<3;i++){float d=min(abs(f.x+f.y-1.),i==0?1.:abs(f.x-f.y))*.7071/sc-bw;d=min(d,min(f.x,1.-f.x)/sc-bw*(i==0?0.:1.));s=min(s,d+aa*float(i)*.9);f=abs(fract(f)*2.-1.);sc*=2.;bw*=.42;}
  float rb=smoothstep(aa*.5,-aa*.5,s);float hl=smoothstep(-.012,-.03,s);vec3 stn=vec3(.020,.013,.044)+vec3(.05,.035,.10)*pow(1.-v.x,2.)*(1.-v.y);
  col=mix(stn,mix(vec3(.17,.13,.30),vec3(.86,.80,1.),hl*(.35+.65*smoothstep(1.,.1,v.y))),rb);
 }else{ /* floor: polished, with the oldest fractal of the church floors in it */
  vec2 f=vec2(P.x,P.z)*2.2;vec2 g=fract(f)-.0;float s=0.,on=1.;vec2 q=g;for(int i=0;i<5;i++){q=fract(q)*2.;if(q.x>1.&&q.y>1.)on=0.;}
  float fd=exp(-zw*.35);vec2 rf=vec2(p.x,-p.y);float beam=exp(-pow(abs(P.x)*1.25,2.))*(.35+.65*exp(-(ZE-zw)*.55));
  col=mix(vec3(.020,.014,.042),vec3(.20,.155,.33),on*mix(.75,.35,smoothstep(1.,4.,zw)));col*=.35+1.9*beam*(.8+.4*k);col+=vec3(.80,.66,1.)*beam*.13;
  float ed=smoothstep(.035,.0,abs(abs(P.x)-.86)-.015);col+=ed*vec3(.34,.26,.52)*(.3+beam);}
 /* light from the end wall travels along the stone */
 if(!end){float far=smoothstep(.2,ZE,zw);col*=.42+1.5*far*far*(.8+.4*k);col+=light*vec3(.30,.22,.44)*pow(far,3.)*(.35+.3*k);}
 /* the ribs stand in front of the wall, with thorns that carry thorns */
 float base=floor(cam/L)+1.;float best=1e3;
 for(int i=0;i<9;i++){float zi=(base+float(i))*L-cam;if(zi>zw-.0||zi>ZE-.05)break;if(zi<.16)continue;vec2 q=p*zi;if(q.y<-FL)continue;float s=-sect(q);
  float u;if(q.y>YS)u=atan(q.y-YS,abs(q.x)+A)*2.;else u=0.;float cu=0.;
  if(q.y>YS){float x=u/2.0944;float c1=abs(fract(x*3.)-.5)*2.,c2=abs(fract(x*9.)-.5)*2.,c3=abs(fract(x*27.)-.5)*2.;cu=.30*pow(1.-c1,3.5)+.105*pow(1.-c2,3.)+.038*pow(1.-c3,2.5);cu*=smoothstep(0.,.05,x);}
  float T=.105+cu*(1.+.10*sin(t*.4+zi));
  if(s<T){float e=fwidth(s)*1.2+1e-4;float cov=smoothstep(T,T-e,s);vec2 g=q.y>YS?normalize(vec2(q.x+sign(q.x)*A,q.y-YS)):vec2(sign(q.x),0.);
   float v=s/.105;vec3 n;if(v<1.){float w=fract(v*2.5)*2.-1.;n=normalize(vec3(g*w*1.15,.55));}else{float w=clamp((s-.105)/max(T-.105,.01),0.,1.);n=normalize(vec3(-g*(.2+w*.8)+vec2(-g.y,g.x)*.55*sin(u*14.),.5));}
   n.xy+=.10*vec2(sin(q.y*9.+t*.3),cos(q.x*8.-t*.2));n=normalize(n);vec3 cc=chrome(n,t*.12+zi);float far=smoothstep(.6,ZE,zi);cc*=mix(.50,1.05,far)*(.85+.25*k);cc=mix(cc,light*.80,pow(far,3.)*.45);
   float rim=smoothstep(T-.035,T,s);cc+=rim*light*.32*(1.-far);
   if(zi<.5)cov*=smoothstep(.16,.5,zi);col=mix(col,cc,cov);z=mix(z,zi,cov);if(cov>.99)break;}
 }
 /* breath of light in the air */
 vec2 e=p-vec2(0.,.62/ZE);float re=length(e);float an=atan(e.y,e.x);float ray=.5+.5*sin(an*12.+t*.10)*sin(an*7.-t*.07);col+=vec3(.62,.46,.98)*(.13+.16*k)*exp(-re*4.2)*(.6+.7*ray);col+=vec3(1.,.80,.95)*.10*(.5+k)*exp(-re*11.);
 col=col/(1.+max(col.r,max(col.g,col.b))*.16);col=clamp(col,0.,1.);col=mix(col,col*col*(3.-2.*col),.35);
 vec2 uv=gl_FragCoord.xy/S;col*=1.-.55*pow(abs(uv.x-.5)*1.7,3.);col=max(col,0.);gl_FragColor=vec4(col*vl,1.);}
`;
const VQ='attribute vec2 a;uniform vec4 R;uniform vec2 S;varying vec2 u;void main(){u=a;vec2 p=R.xy+a*R.zw;gl_Position=vec4(p.x/S.x*2.-1.,1.-p.y/S.y*2.,0.,1.);}';
const prog=(gl,v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
/* the nave fills its canvas. it looks at its own speed and lowers its resolution on a slow phone */
function nave(c){const gl=c.getContext('webgl',{alpha:false,antialias:false});if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;const P=prog(gl,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',NAVE),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.useProgram(P.p);let q=1,last=0,slow=0,n=0;
 return{draw(W,H,o){const now=performance.now(),dt=now-last;last=now;if(dt<200){slow+=dt;if(++n==40){if(slow/n>26&&q>.45)q*=.8;slow=n=0}}const D=Math.min(devicePixelRatio||1,W>900?1.1:1.6)*q*(o.dim?.55:1),w=Math.round(W*D),h=Math.round(H*D);if(c.width!=w||c.height!=h){c.width=w;c.height=h}gl.viewport(0,0,w,h);gl.uniform2f(P.u.S,w,h);gl.uniform2f(P.u.C,w*(o.cx||.5),h*(1-o.cy));gl.uniform1f(P.u.U,o.unit*D);gl.uniform1f(P.u.t,o.t);gl.uniform1f(P.u.cam,o.cam);gl.uniform1f(P.u.k,o.k);gl.uniform1f(P.u.vl,o.light);gl.drawArrays(gl.TRIANGLES,0,3)}}}
/* roses and names lie on one clear canvas and follow their places in the page */
function plates(c){const gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;const PR=prog(gl,VQ,ROSE),PS=prog(gl,VQ,SIG),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);let W=1,H=1,D=1;
 return{begin(w,h){W=w;H=h;D=Math.min(devicePixelRatio||1,2);const x=Math.round(w*D),y=Math.round(h*D);if(c.width!=x||c.height!=y){c.width=x;c.height=y}gl.viewport(0,0,x,y);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT)},
  name(s){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,s.w,s.h,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,s.a);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return{x,w:s.w,h:s.h}},
  sigil(r,x,o){gl.useProgram(PS.p);const u=PS.u;gl.bindTexture(gl.TEXTURE_2D,x.x);gl.uniform2f(u.S,W,H);gl.uniform4f(u.R,r.left,r.top,r.width,r.height);gl.uniform2f(u.Z,x.w,x.h);gl.uniform1f(u.t,o.t);gl.uniform1f(u.k,o.k);gl.uniform1f(u.sc,r.width*D/x.w);gl.uniform1f(u.gl,o.glitch==null?1:o.glitch);gl.uniform1f(u.op,o.op==null?1:o.op);gl.uniform3fv(u.tint,o.tint||[1,.82,.96]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)},
  rose(r,o){gl.useProgram(PR.p);const u=PR.u;gl.uniform2f(u.S,W,H);gl.uniform4f(u.R,r.left,r.top,r.width,r.height);gl.uniform1f(u.t,o.t);gl.uniform1f(u.k,o.k);gl.uniform1f(u.n,o.n||6);gl.uniform1f(u.pr,o.pr||0);gl.uniform1f(u.kd,o.clock?1:0);gl.uniform1f(u.on,o.on||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}}}
/* a line of arches that carry smaller arches, as a drawing between two parts */
function arcade(n=6,depth=3,color='#cdbcff'){const w=100;let d='';const A=(x,y,r,l)=>{const h=r*1.732;d+=`M${(x-r).toFixed(2)} ${y}A${2*r} ${2*r} 0 0 1 ${x.toFixed(2)} ${(y-h).toFixed(2)}A${2*r} ${2*r} 0 0 1 ${(x+r).toFixed(2)} ${y}`;const c=r*.5,cy=y-1.118*r;d+=`M${(x-c).toFixed(2)} ${cy.toFixed(2)}a${c} ${c} 0 1 0 ${2*c} 0a${c} ${c} 0 1 0 ${-2*c} 0`;if(l>1){A(x-r/2,y,r/2,l-1);A(x+r/2,y,r/2,l-1)}};for(let i=0;i<n;i++)A(i*w+w/2,96,w/2-1,depth);return`<svg viewBox="0 0 ${n*w} 100" fill="none" stroke="${color}" stroke-width="1.1" vector-effect="non-scaling-stroke" aria-hidden="true"><path d="${d}M0 97H${n*w}"/></svg>`}
return{sigil,nave,plates,arcade}})();
