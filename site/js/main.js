(()=>{function Rs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function jm(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var di={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ha={duration:.5,overwrite:!1,delay:0},Ef,Cn,Ht,Fi=1e8,Rt=1/Fi,yf=Math.PI*2,A1=yf/4,E1=0,Qm=Math.sqrt,R1=Math.cos,C1=Math.sin,gn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},Ps=function(e){return typeof e=="number"},wc=function(e){return typeof e>"u"},us=function(e){return typeof e=="object"},fi=function(e){return e!==!1},Rf=function(){return typeof window<"u"},dc=function(e){return Jt(e)||gn(e)},eg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Fn=Array.isArray,P1=/random\([^)]+\)/g,I1=/,\s*/g,Wm=/(?:-?\.?\d|\.)+/gi,Cf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Xr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ff=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Pf=/[+-]=-?[.\d]+/,L1=/[^,'"\[\]\s]+/gi,D1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Wt,ls,vf,If,Ti={},_c={},tg,ng=function(e){return(_c=Ro(e,Ti))&&Bn},Tc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ga=function(e,t){return!t&&console.warn(e)},ig=function(e,t){return e&&(Ti[e]=t)&&_c&&(_c[e]=t)||Ti},Wa=function(){return 0},N1={suppressEvents:!0,isStart:!0,kill:!1},pc={suppressEvents:!0,kill:!1},O1={suppressEvents:!0},Lf={},ur=[],Mf={},sg,ui={},df={},Xm=30,mc=[],Df="",Nf=function(e){var t=e[0],n,i;if(us(t)||Jt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=mc.length;i--&&!mc[i].targetTest(t););n=mc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Bf(e[i],n)))||e.splice(i,1);return e},hr=function(e){return e._gsap||Nf(Bi(e))[0]._gsap},Of=function(e,t,n){return(n=e[t])&&Jt(n)?e[t]():wc(n)&&e.getAttribute&&e.getAttribute(t)||n},Kn=function(e,t){return(e=e.split(",")).forEach(t)||e},jt=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},qr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},U1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},xc=function(){var e=ur.length,t=ur.slice(0),n,i;for(Mf={},ur.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Uf=function(e){return!!(e._initted||e._startAt||e.add)},rg=function(e,t,n,i){ur.length&&!Cn&&xc(),e.render(t,n,i||!!(Cn&&t<0&&Uf(e))),ur.length&&!Cn&&xc()},og=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(L1).length<2?t:gn(e)?e.trim():e},ag=function(e){return e},Ai=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},F1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Ro=function(e,t){for(var n in t)e[n]=t[n];return e},qm=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=us(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},yc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ka=function(e){var t=e.parent||Wt,n=e.keyframes?F1(Fn(e.keyframes)):Ai;if(fi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},B1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},lg=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Ac=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},fr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Hr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},k1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Sf=function(e,t,n,i){return e._startAt&&(Cn?e._startAt.revert(pc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},z1=function s(e){return!e||e._ts&&s(e.parent)},Ym=function(e){return e._repeat?Co(e._tTime,e=e.duration()+e._rDelay)*e:0},Co=function(e,t){var n=Math.floor(e=Gt(e/t));return e&&n===e?n-1:n},vc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Ec=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Rt)||0))},Rc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Gt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Ec(e),n._dirty||Hr(n,e)),e},cg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=vc(e.rawTime(),t),(!t._dur||$a(0,t.totalDuration(),n)-t._tTime>Rt)&&t.render(n,!0)),Hr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Rt}},cs=function(e,t,n,i){return t.parent&&fr(t),t._start=Gt((Ps(n)?n:!n&&Mc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Wt?Ui(e,n,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),lg(e,t,"_first","_last",e._sort?"_start":0),Mc(t)||(e._recent=t),i||cg(e,t),e._ts<0&&Rc(e,e._tTime),e},ug=function(e,t){return(Ti.ScrollTrigger||Tc("scrollTrigger",t))&&Ti.ScrollTrigger.create(t,e)},hg=function(e,t,n,i,r){if(Vf(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Cn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&sg!==hi.frame)return ur.push(e),e._lazy=[r,i],1},V1=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Mc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},H1=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&V1(e)&&!(!e._initted&&Mc(e))||(e._ts<0||e._dp._ts<0)&&!Mc(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=$a(0,e._tDur,t),u=Co(l,a),e._yoyo&&u&1&&(o=1-o),u!==Co(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||Cn||i||e._zTime===Rt||!t&&e._zTime){if(!e._initted&&hg(e,t,i,n,l))return;for(f=e._zTime,e._zTime=t||(n?Rt:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Sf(e,t,n,!0),e._onUpdate&&!n&&wi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&wi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&fr(e,1),!n&&!Cn&&(wi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},G1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Po=function(e,t,n,i){var r=e._repeat,o=Gt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:Gt(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Rc(e,e._tTime=e._tDur*a),e.parent&&Ec(e),n||Hr(e.parent,e),e},$m=function(e){return e instanceof Un?Hr(e):Po(e,e._dur)},W1={_start:0,endTime:Wa,totalDuration:Wa},Ui=function s(e,t,n){var i=e.labels,r=e._recent||W1,o=e.duration()>=Fi?r.endTime(!1):e._dur,a,l,c;return gn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Fn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},za=function(e,t,n){var i=Ps(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=fi(l.vars.inherit)&&l.parent;o.immediateRender=fi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new nn(t[0],o,t[r+1])},dr=function(e,t){return e||e===0?t(e):t},$a=function(e,t,n){return n<e?e:n>t?t:n},Pn=function(e,t){return!gn(e)||!(t=D1.exec(e))?"":t[1]},X1=function(e,t,n){return dr(n,function(i){return $a(e,t,i)})},bf=[].slice,fg=function(e,t){return e&&us(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&us(e[0]))&&!e.nodeType&&e!==ls},q1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return gn(i)&&!t||fg(i,1)?(r=n).push.apply(r,Bi(i)):n.push(i)})||n},Bi=function(e,t,n){return Ht&&!t&&Ht.selector?Ht.selector(e):gn(e)&&!n&&(vf||!Io())?bf.call((t||If).querySelectorAll(e),0):Fn(e)?q1(e,n):fg(e)?bf.call(e,0):e?[e]:[]},wf=function(e){return e=Bi(e)[0]||Ga("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Bi(t,n.querySelectorAll?n:n===e?Ga("Invalid scope")||If.createElement("div"):e)}},dg=function(e){return e.sort(function(){return .5-Math.random()})},pg=function(e){if(Jt(e))return e;var t=us(e)?e:{each:e},n=Gr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,f=i;return gn(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],f=i[1]),function(h,d,p){var _=(p||t).length,m=o[_],x,v,S,M,w,b,g,y,A;if(!m){if(A=t.grid==="auto"?0:(t.grid||[1,Fi])[1],!A){for(g=-Fi;g<(g=p[A++].getBoundingClientRect().left)&&A<_;);A<_&&A--}for(m=o[_]=[],x=l?Math.min(A,_)*u-.5:i%A,v=A===Fi?0:l?_*f/A-.5:i/A|0,g=0,y=Fi,b=0;b<_;b++)S=b%A-x,M=v-(b/A|0),m[b]=w=c?Math.abs(c==="y"?M:S):Qm(S*S+M*M),w>g&&(g=w),w<y&&(y=w);i==="random"&&dg(m),m.max=g-y,m.min=y,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(A>_?_-1:c?c==="y"?_/A:A:Math.max(A,_/A))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Pn(t.amount||t.each)||0,n=n&&_<0?ry(n):n}return _=(m[h]-m.min)/m.max||0,Gt(m.b+(n?n(_):_)*m.v)+m.u}},Tf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Gt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Ps(n)?0:Pn(n))}},mg=function(e,t){var n=Fn(e),i,r;return!n&&us(e)&&(i=n=e.radius||Fi,e.values?(e=Bi(e.values),(r=!Ps(e[0]))&&(i*=i)):e=Tf(e.increment)),dr(t,n?Jt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Fi,u=0,f=e.length,h,d;f--;)r?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!i||c<=i?e[u]:o,r||u===o||Ps(o)?u:u+Pn(o)}:Tf(e))},gg=function(e,t,n,i){return dr(Fn(e)?!t:n===!0?!!(n=0):!i,function(){return Fn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Y1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},$1=function(e,t){return function(n){return e(parseFloat(n))+(t||Pn(n))}},Z1=function(e,t,n){return xg(e,t,0,1,n)},_g=function(e,t,n){return dr(n,function(i){return e[~~t(i)]})},K1=function s(e,t,n){var i=t-e;return Fn(e)?_g(e,s(0,e.length),t):dr(n,function(r){return(i+(r-e)%i)%i+e})},J1=function s(e,t,n){var i=t-e,r=i*2;return Fn(e)?_g(e,s(0,e.length-1),t):dr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},Lo=function(e){return e.replace(P1,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(I1);return gg(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},xg=function(e,t,n,i,r){var o=t-e,a=i-n;return dr(r,function(l){return n+((l-e)/o*a||0)})},j1=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=gn(e),a={},l,c,u,f,h;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Fn(e)&&!Fn(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(s(e[c-1],e[c]));f--,r=function(p){p*=f;var _=Math.min(h,~~p);return u[_](p-_)},n=t}else i||(e=Ro(Fn(e)?[]:{},e));if(!u){for(l in t)kf.call(a,e,l,"get",t[l]);r=function(p){return Wf(p,a)||(o?e.p:e)}}}return dr(n,r)},Zm=function(e,t,n){var i=e.labels,r=Fi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},wi=function(e,t,n){var i=e.vars,r=i[t],o=Ht,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&ur.length&&xc(),a&&(Ht=a),u=l?r.apply(c,l):r.call(c),Ht=o,u},Fa=function(e){return fr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Cn),e.progress()<1&&wi(e,"onInterrupt"),e},Eo,yg=[],vg=function(e){if(e)if(e=!e.name&&e.default||e,Rf()||e.headless){var t=e.name,n=Jt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Wa,render:Wf,add:kf,kill:my,modifier:py,rawVars:0},o={targetTest:0,get:0,getSetter:Cc,aliases:{},register:0};if(Io(),e!==i){if(ui[t])return;Ai(i,Ai(yc(e,r),o)),Ro(i.prototype,Ro(r,yc(e,o))),ui[i.prop=t]=i,e.targetTest&&(mc.push(i),Lf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}ig(t,i),e.register&&e.register(Bn,i,Jn)}else yg.push(e)},Dt=255,Ba={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},pf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Dt+.5|0},Mg=function(e,t,n){var i=e?Ps(e)?[e>>16,e>>8&Dt,e&Dt]:0:Ba.black,r,o,a,l,c,u,f,h,d,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ba[e])i=Ba[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Dt,i&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(Wm),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=pf(l+1/3,r,o),i[1]=pf(l,r,o),i[2]=pf(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(Cf),n&&i.length<4&&(i[3]=1),i}else i=e.match(Wm)||Ba.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Dt,o=i[1]/Dt,a=i[2]/Dt,f=Math.max(r,o,a),h=Math.min(r,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===r?(o-a)/d+(o<a?6:0):f===o?(a-r)/d+2:(r-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Sg=function(e){var t=[],n=[],i=-1;return e.split(Cs).forEach(function(r){var o=r.match(Xr)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Km=function(e,t,n){var i="",r=(e+i).match(Cs),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!r)return e;if(r=r.map(function(h){return(h=Mg(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Sg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Cs,"1").split(Xr),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Cs),f=c.length-1;a<f;a++)i+=c[a]+r[a];return i+c[f]},Cs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ba)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),Q1=/hsl[a]?\(/,Ff=function(e){var t=e.join(" "),n;if(Cs.lastIndex=0,Cs.test(t))return n=Q1.test(t),e[1]=Km(e[1],n),e[0]=Km(e[0],n,Sg(e[1])),!0},Xa,hi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,f,h,d,p=function _(m){var x=s()-i,v=m===!0,S,M,w,b;if((x>e||x<0)&&(n+=x-t),i+=x,w=i-n,S=w-o,(S>0||v)&&(b=++f.frame,h=w-f.time*1e3,f.time=w=w/1e3,o+=S+(S>=r?0:r-S),M=1),v||(l=c(_)),M)for(d=0;d<a.length;d++)a[d](w,h,b,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){tg&&(!vf&&Rf()&&(ls=vf=window,If=ls.document||{},Ti.gsap=Bn,(ls.gsapVersions||(ls.gsapVersions=[])).push(Bn.version),ng(_c||ls.GreenSockGlobals||!ls.gsap&&ls||{}),yg.forEach(vg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},Xa=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Xa=0,c=Wa},lagSmoothing:function(m,x){e=m||1/0,t=Math.min(x||33,e)},fps:function(m){r=1e3/(m||240),o=f.time*1e3+r},add:function(m,x,v){var S=x?function(M,w,b,g){m(M,w,b,g),f.remove(S)}:m;return f.remove(m),a[v?"unshift":"push"](S),Io(),S},remove:function(m,x){~(x=a.indexOf(m))&&a.splice(x,1)&&d>=x&&d--},_listeners:a},f})(),Io=function(){return!Xa&&hi.wake()},yt={},ey=/^[\d.\-M][\d.\-,\s]/,ty=/["']/g,ny=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(ty,"").trim():+c,i=l.substr(a+1).trim();return t},iy=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},sy=function(e){var t=(e+"").split("("),n=yt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[ny(t[1])]:iy(e).split(",").map(og)):yt._CE&&ey.test(e)?yt._CE("",e):n},ry=function(e){return function(t){return 1-e(1-t)}},Gr=function(e,t){return e&&(Jt(e)?e:yt[e]||sy(e))||t},Yr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Kn(e,function(a){yt[a]=Ti[a]=r,yt[o=a.toLowerCase()]=n;for(var l in r)yt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=yt[a+"."+l]=r[l]}),r},bg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},mf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/yf*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*C1((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:bg(a);return r=yf/r,l.config=function(c,u){return s(e,c,u)},l},gf=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:bg(n);return i.config=function(r){return s(e,r)},i};Kn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Yr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});yt.Linear.easeNone=yt.none=yt.Linear.easeIn;Yr("Elastic",mf("in"),mf("out"),mf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Yr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Yr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Yr("Circ",function(s){return-(Qm(1-s*s)-1)});Yr("Sine",function(s){return s===1?1:-R1(s*A1)+1});Yr("Back",gf("in"),gf("out"),gf());yt.SteppedEase=yt.steps=Ti.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Rt;return function(a){return((i*$a(0,o,a)|0)+r)*n}}};Ha.ease=yt["quad.out"];Kn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Df+=s+","+s+"Params,"});var Bf=function(e,t){this.id=E1++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Of,this.set=t?t.getSetter:Cc},qa=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Po(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),Xa||hi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Po(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Io(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Rc(this,n),!r._dp||r.parent||cg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&cs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Rt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),rg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ym(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ym(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Co(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Rt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?vc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Rt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime($a(-Math.abs(this._delay),a,r),i!==!1),Ec(this),k1(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Io(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Rt,o;if(r)for(this._tTime-=Rt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Rt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=Gt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&cs(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(fi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?vc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=O1);var i=Cn;return Cn=n,Uf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Cn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,$m(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,$m(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ui(this,n),fi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,fi(i)),this._dur||(this._zTime=-Rt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Rt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Rt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Rt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Jt(n)?n:ag,l=function(){var u=i.then;i.then=null,r&&r(),Jt(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Fa(this)},s})();Ai(qa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Rt,_prom:0,_ps:!1,_rts:1});var Un=(function(s){jm(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=fi(n.sortChildren),Wt&&cs(n.parent||Wt,Rs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&ug(Rs(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return za(0,arguments,this),this},t.from=function(i,r,o){return za(1,arguments,this),this},t.fromTo=function(i,r,o,a){return za(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,ka(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new nn(i,r,Ui(this,o),1),this},t.call=function(i,r,o){return cs(this,nn.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new nn(i,o,Ui(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,ka(o).immediateRender=fi(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,f){return a.startAt=o,ka(a).immediateRender=fi(a.immediateRender),this.staggerTo(i,r,a,l,c,u,f)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Gt(i),f=this._zTime<0!=i<0&&(this._initted||!c),h,d,p,_,m,x,v,S,M,w,b,g;if(this!==Wt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,M=this._start,S=this._ts,x=!S,f&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(h=Gt(u%m),u===l?(_=this._repeat,h=c):(w=Gt(u/m),_=~~w,_&&_===w&&(h=c,_--),h>c&&(h=c)),w=Co(this._tTime,m),!a&&this._tTime&&w!==_&&this._tTime-w*m-this._dur<=0&&(w=_),b&&_&1&&(h=c-h,g=1),_!==w&&!this._lock){var y=b&&w&1,A=y===(b&&_&1);if(_<w&&(y=!y),a=y?0:u%c?c:u,this._lock=1,this.render(a||(g?0:Gt(_*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&wi(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,w=_),a&&a!==this._time||x!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,a=y?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!x)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=G1(this,Gt(a),Gt(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!w&&(wi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(d=this._first;d;){if(p=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,r,o),h!==this._time||!this._ts&&!x){v=0,p&&(u+=this._zTime=-Rt);break}}d=p}else{d=this._last;for(var T=i<0?i:h;d;){if(p=d._prev,(d._act||T<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(T-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(T-d._start)*d._ts,r,o||Cn&&Uf(d)),h!==this._time||!this._ts&&!x){v=0,p&&(u+=this._zTime=T?-Rt:Rt);break}}d=p}}if(v&&!r&&(this.pause(),v.render(h>=a?0:-Rt)._zTime=h>=a?1:-1,this._ts))return this._start=M,Ec(this),this.render(i,r,o);this._onUpdate&&!r&&wi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&fr(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(wi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(Ps(r)||(r=Ui(this,r,i)),!(i instanceof qa)){if(Fn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(gn(i))return this.addLabel(i,r);if(Jt(i))i=nn.delayedCall(0,i);else return this}return this!==i?cs(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Fi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof nn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return gn(i)?this.removeLabel(i):Jt(i)?this.killTweensOf(i):(i.parent===this&&Ac(this,i),i===this._recent&&(this._recent=this._last),Hr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(hi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Ui(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=nn.delayedCall(0,r||Wa,o);return a.data="isPause",this._hasPause=1,cs(this,a,Ui(this,i))},t.removePause=function(i){var r=this._first;for(i=Ui(this,i);r;)r._start===i&&r.data==="isPause"&&fr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)cr!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Bi(i),l=this._first,c=Ps(r),u;l;)l instanceof nn?U1(l._targets,a)&&(c?(!cr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Ui(o,i),l=r,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,p=nn.to(o,Ai({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Rt,onStart:function(){if(o.pause(),!d){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Po(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,f||[])}},r));return h?p.render(0):p},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Ai({startAt:{time:Ui(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Zm(this,Ui(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Zm(this,Ui(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Rt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Gt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return Hr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Hr(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=Fi,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,cs(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Gt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Po(o,o===Wt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Wt._ts&&(rg(Wt,vc(i,Wt)),sg=hi.frame),hi.frame>=Xm){Xm+=di.autoSleep||120;var r=Wt._first;if((!r||!r._ts)&&di.autoSleep&&hi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||hi.sleep()}}},e})(qa);Ai(Un.prototype,{_lock:0,_hasPause:0,_forcing:0});var oy=function(e,t,n,i,r,o,a){var l=new Jn(this._pt,e,t,0,1,Gf,null,r),c=0,u=0,f,h,d,p,_,m,x,v;for(l.b=n,l.e=i,n+="",i+="",(x=~i.indexOf("random("))&&(i=Lo(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),h=n.match(ff)||[];f=ff.exec(i);)p=f[0],_=i.substring(c,f.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?qr(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=ff.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Pf.test(i)||x)&&(l.e=0),this._pt=l,l},kf=function(e,t,n,i,r,o,a,l,c,u){Jt(i)&&(i=i(r||0,e,o));var f=e[t],h=n!=="get"?n:Jt(f)?c?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=Jt(f)?c?hy:Tg:Hf,p;if(gn(i)&&(~i.indexOf("random(")&&(i=Lo(i)),i.charAt(1)==="="&&(p=qr(h,i)+(Pn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Af)return!isNaN(h*i)&&i!==""?(p=new Jn(this._pt,e,t,+h||0,i-(h||0),typeof f=="boolean"?dy:Ag,0,d),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!f&&!(t in e)&&Tc(t,i),oy.call(this,e,t,h,i,d,l||di.stringFilter,c))},ay=function(e,t,n,i,r){if(Jt(e)&&(e=Va(e,r,t,n,i)),!us(e)||e.style&&e.nodeType||Fn(e)||eg(e))return gn(e)?Va(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=Va(e[a],r,t,n,i);return o},zf=function(e,t,n,i,r,o){var a,l,c,u;if(ui[e]&&(a=new ui[e]).init(r,a.rawVars?t[e]:ay(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Jn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==Eo))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},cr,Af,Vf=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,h=i.keyframes,d=i.autoRevert,p=e._dur,_=e._startAt,m=e._targets,x=e.parent,v=x&&x.data==="nested"?x.vars.targets:m,S=e._overwrite==="auto"&&!Ef,M=e.timeline,w=i.easeReverse||f,b,g,y,A,T,L,D,N,I,B,V,k,O;if(M&&(!h||!r)&&(r="none"),e._ease=Gr(r,Ha.ease),e._rEase=w&&(Gr(w)||e._ease),e._from=!M&&!!i.runBackwards,e._from&&(e.ratio=1),!M||h&&!i.stagger){if(N=m[0]?hr(m[0]).harness:0,k=N&&i[N.prop],b=yc(i,Lf),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&p?pc:N1),_._lazy=0),o){if(fr(e._startAt=nn.set(m,Ai({data:"isStart",overwrite:!1,parent:x,immediateRender:!0,lazy:!_&&fi(l),startAt:null,delay:0,onUpdate:c&&function(){return wi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn||!a&&!d)&&e._startAt.revert(pc),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(a=!1),y=Ai({overwrite:!1,data:"isFromStart",lazy:a&&!_&&fi(l),immediateRender:a,stagger:0,parent:x},b),k&&(y[N.prop]=k),fr(e._startAt=nn.set(m,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn?e._startAt.revert(pc):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Rt,Rt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&fi(l)||l&&!p,g=0;g<m.length;g++){if(T=m[g],D=T._gsap||Nf(m)[g]._gsap,e._ptLookup[g]=B={},Mf[D.id]&&ur.length&&xc(),V=v===m?g:v.indexOf(T),N&&(I=new N).init(T,k||b,e,V,v)!==!1&&(e._pt=A=new Jn(e._pt,T,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(U){B[U]=A}),I.priority&&(L=1)),!N||k)for(y in b)ui[y]&&(I=zf(y,b,e,V,T,v))?I.priority&&(L=1):B[y]=A=kf.call(e,T,y,"get",b[y],V,v,0,i.stringFilter);e._op&&e._op[g]&&e.kill(T,e._op[g]),S&&e._pt&&(cr=e,Wt.killTweensOf(T,B,e.globalTime(t)),O=!e.parent,cr=0),e._pt&&l&&(Mf[D.id]=1)}L&&Xf(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!O,h&&t<=0&&M.render(Fi,!0,!0)},ly=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Af=1,e.vars[t]="+=0",Vf(e,a),Af=0,l?Ga(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=jt(n)+Pn(f.e)),f.b&&(f.b=u.s+Pn(f.b))},cy=function(e,t){var n=e[0]?hr(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=Ro({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},uy=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Fn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},Va=function(e,t,n,i,r){return Jt(e)?e.call(t,n,i,r):gn(e)&&~e.indexOf("random(")?Lo(e):e},Sc=Df+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",wg={};Kn(Sc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return wg[s]=1});Sc=Sc.split(",");var nn=(function(s){jm(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:ka(i))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,x=i.parent||Wt,v=(Fn(n)||eg(n)?Ps(n[0]):"length"in i)?[n]:Bi(n),S,M,w,b,g,y,A,T;if(a._targets=v.length?Nf(v):Ga("GSAP target "+n+" not found. https://gsap.com",!di.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||h||dc(c)||dc(u)){i=a.vars;var L=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Un({data:"nested",defaults:_||{},targets:x&&x.data==="nested"?x.vars.targets:v}),S.kill(),S.parent=S._dp=Rs(a),S._start=0,h||dc(c)||dc(u)){if(b=v.length,A=h&&pg(h),us(h))for(g in h)~Sc.indexOf(g)&&(T||(T={}),T[g]=h[g]);for(M=0;M<b;M++)w=yc(i,wg),w.stagger=0,L&&(w.easeReverse=L),T&&Ro(w,T),y=v[M],w.duration=+Va(c,Rs(a),M,y,v),w.delay=(+Va(u,Rs(a),M,y,v)||0)-a._delay,!h&&b===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),S.to(y,w,A?A(M,y,v):0),S._ease=yt.none;S.duration()?c=u=0:a.timeline=0}else if(p){ka(Ai(S.vars.defaults,{ease:"none"})),S._ease=Gr(p.ease||i.ease||"none");var D=0,N,I,B;if(Fn(p))p.forEach(function(V){return S.to(v,V,">")}),S.duration();else{w={};for(g in p)g==="ease"||g==="easeEach"||uy(g,p[g],w,p.easeEach);for(g in w)for(N=w[g].sort(function(V,k){return V.t-k.t}),D=0,M=0;M<N.length;M++)I=N[M],B={ease:I.e,duration:(I.t-(M?N[M-1].t:0))/100*c},B[g]=I.v,S.to(v,B,D),D+=B.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!Ef&&(cr=Rs(a),Wt.killTweensOf(v),cr=0),cs(x,Rs(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===Gt(x._time)&&fi(f)&&z1(Rs(a))&&x.data!=="nested")&&(a._tTime=-Rt,a.render(Math.max(0,-u)||0)),m&&ug(Rs(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-Rt&&!u?l:i<Rt?0:i,h,d,p,_,m,x,v,S;if(!c)H1(this,i,r,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,S=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,r,o);if(h=Gt(f%_),f===l?(p=this._repeat,h=c):(m=Gt(f/_),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),x=this._yoyo&&p&1,x&&(h=c-h),m=Co(this._tTime,_),h===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!x&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render(Gt(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(hg(this,u?i:h,o,r,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var M=h<a;if(M!==this._inv){var w=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(M?-1:1)/w:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!r&&!m&&(wi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Sf(this,i,r,o),wi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&wi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Sf(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&fr(this,1),!r&&!(u&&!a)&&(f||a||x)&&(wi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){Xa||hi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Vf(this,c),u=this._ease(c/this._dur),ly(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(Rc(this,0),this.parent||lg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Fa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Cn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,cr&&cr.vars.overwrite!==!0)._first||Fa(this),this.parent&&o!==this.timeline.totalDuration()&&Po(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Bi(i):a,c=this._ptLookup,u=this._pt,f,h,d,p,_,m,x;if((!r||r==="all")&&B1(a,l))return r==="all"&&(this._pt=0),Fa(this);for(f=this._op=this._op||[],r!=="all"&&(gn(r)&&(_={},Kn(r,function(v){return _[v]=1}),r=_),r=cy(a,r)),x=a.length;x--;)if(~l.indexOf(a[x])){h=c[x],r==="all"?(f[x]=r,p=h,d={}):(d=f[x]=f[x]||{},p=r);for(_ in p)m=h&&h[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Ac(this,m,"_pt"),delete h[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&Fa(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return za(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return za(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Wt.killTweensOf(i,r,o)},e})(qa);Ai(nn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Kn("staggerTo,staggerFrom,staggerFromTo",function(s){nn[s]=function(){var e=new Un,t=bf.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Hf=function(e,t,n){return e[t]=n},Tg=function(e,t,n){return e[t](n)},hy=function(e,t,n,i){return e[t](i.fp,n)},fy=function(e,t,n){return e.setAttribute(t,n)},Cc=function(e,t){return Jt(e[t])?Tg:wc(e[t])&&e.setAttribute?fy:Hf},Ag=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},dy=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Gf=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Wf=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},py=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},my=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Ac(this,t,"_pt"):t.dep||(n=1),t=i;return!n},gy=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Xf=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Jn=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Ag,this.d=l||this,this.set=c||Hf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=gy,this.m=n,this.mt=r,this.tween=i},s})();Kn(Df+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Lf[s]=1});Ti.TweenMax=Ti.TweenLite=nn;Ti.TimelineLite=Ti.TimelineMax=Un;Wt=new Un({sortChildren:!1,defaults:Ha,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});di.stringFilter=Ff;var Wr=[],gc={},_y=[],Jm=0,xy=0,_f=function(e){return(gc[e]||_y).map(function(t){return t()})},Ya=function(){var e=Date.now(),t=[];e-Jm>2&&(_f("matchMediaInit"),Wr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=ls.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),_f("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Jm=e,_f("matchMedia"))},Eg=(function(){function s(t,n){this.selector=n&&wf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=xy++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Jt(n)&&(r=i,i=n,n=Jt);var o=this,a=function(){var c=Ht,u=o.selector,f;return c&&c!==o&&c.data.push(o),r&&(o.selector=wf(r)),Ht=o,f=i.apply(o,arguments),Jt(f)&&o._r.push(f),Ht=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Jt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Ht;Ht=null,n(this),Ht=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof nn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Un?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof nn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Wr.length;o--;)Wr[o].id===this.id&&Wr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ya):a.removeEventListener("change",Ya)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),yy=(function(){function s(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){us(n)||(n={matches:n});var o=new Eg(0,r||this.scope),a=o.conditions={},l,c,u;Ht&&!o.selector&&(o.selector=Ht.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ls.matchMedia(n[c]),l&&(Wr.indexOf(o)<0&&Wr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ya):l.addEventListener("change",Ya),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),bc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return vg(i)})},timeline:function(e){return new Un(e)},getTweensOf:function(e,t){return Wt.getTweensOf(e,t)},getProperty:function(e,t,n,i){gn(e)&&(e=Bi(e)[0]);var r=hr(e||{}).get,o=n?ag:og;return n==="native"&&(n=""),e&&(t?o((ui[t]&&ui[t].get||r)(e,t,n,i)):function(a,l,c){return o((ui[a]&&ui[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Bi(e),e.length>1){var i=e.map(function(u){return Bn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var f=r;f--;)i[f](u)}}e=e[0]||{};var o=ui[t],a=hr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Eo._pt=0,f.init(e,n?u+n:u,Eo,0,[e]),f.render(1,f),Eo._pt&&Wf(1,Eo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=Bn.to(e,Ai((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Wt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Gr(e.ease,Ha.ease)),qm(Ha,e||{})},config:function(e){return qm(di,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ui[a]&&!Ti[a]&&Ga(t+" effect requires "+a+" plugin.")}),df[t]=function(a,l,c){return n(Bi(a),Ai(l||{},r),c)},o&&(Un.prototype[t]=function(a,l,c){return this.add(df[t](a,us(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){yt[e]=Gr(t)},parseEase:function(e,t){return arguments.length?Gr(e,t):yt},getById:function(e){return Wt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Un(e),i,r;for(n.smoothChildTiming=fi(e.smoothChildTiming),Wt.remove(n),n._dp=0,n._time=n._tTime=Wt._time,i=Wt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof nn&&i.vars.onComplete===i._targets[0]))&&cs(n,i,i._start-i._delay),i=r;return cs(Wt,n,0),n},context:function(e,t){return e?new Eg(e,t):Ht},matchMedia:function(e){return new yy(e)},matchMediaRefresh:function(){return Wr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Ya()},addEventListener:function(e,t){var n=gc[e]||(gc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=gc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:K1,wrapYoyo:J1,distribute:pg,random:gg,snap:mg,normalize:Z1,getUnit:Pn,clamp:X1,splitColor:Mg,toArray:Bi,selector:wf,mapRange:xg,pipe:Y1,unitize:$1,interpolate:j1,shuffle:dg},install:ng,effects:df,ticker:hi,updateRoot:Un.updateRoot,plugins:ui,globalTimeline:Wt,core:{PropTween:Jn,globals:ig,Tween:nn,Timeline:Un,Animation:qa,getCache:hr,_removeLinkedListItem:Ac,reverting:function(){return Cn},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return Ef=e}}};Kn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return bc[s]=nn[s]});hi.add(Un.updateRoot);Eo=bc.to({},{duration:0});var vy=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},My=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=vy(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},xf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(gn(r)&&(l={},Kn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}My(a,r)}}}},Bn=bc.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Cn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},xf("roundProps",Tf),xf("modifiers"),xf("snap",mg))||bc;nn.version=Un.version=Bn.version="3.15.1";tg=1;Rf()&&Io();var Sy=yt.Power0,by=yt.Power1,wy=yt.Power2,Ty=yt.Power3,Ay=yt.Power4,Ey=yt.Linear,Ry=yt.Quad,Cy=yt.Cubic,Py=yt.Quart,Iy=yt.Quint,Ly=yt.Strong,Dy=yt.Elastic,Ny=yt.Back,Oy=yt.SteppedEase,Uy=yt.Bounce,Fy=yt.Sine,By=yt.Expo,ky=yt.Circ;var Rg,pr,No,Jf,Jr,zy,Cg,jf,Vy=function(){return typeof window<"u"},Ls={},Kr=180/Math.PI,Oo=Math.PI/180,Do=Math.atan2,Pg=1e8,Qf=/([A-Z])/g,Hy=/(left|right|width|margin|padding|x)/i,Gy=/[\s,\(]\S/,hs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Yf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Wy=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Xy=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},qy=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Yy=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Bg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},kg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},$y=function(e,t,n){return e.style[t]=n},Zy=function(e,t,n){return e.style.setProperty(t,n)},Ky=function(e,t,n){return e._gsap[t]=n},Jy=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},jy=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Qy=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},Xt="transform",pi=Xt+"Origin",ev=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in Ls&&r){if(this.tfm=this.tfm||{},e!=="transform")e=hs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Is(i,a)}):this.tfm[e]=o.x?o[e]:Is(i,e),e===pi&&(this.tfm.zOrigin=o.zOrigin);else return hs.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(Xt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(pi,t,"")),e=Xt}(r||t)&&this.props.push(e,t,r[e])},zg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},tv=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Qf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=jf(),(!r||!r.isStart)&&!n[Xt]&&(zg(n),i.zOrigin&&n[pi]&&(n[pi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Vg=function(e,t){var n={target:e,props:[],revert:tv,save:ev};return e._gsap||Bn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Hg,$f=function(e,t){var n=pr.createElementNS?pr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):pr.createElement(e);return n&&n.style?n:pr.createElement(e)},Ei=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Qf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Uo(t)||t,1)||""},Ig="O,Moz,ms,Ms,Webkit".split(","),Uo=function(e,t,n){var i=t||Jr,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Ig[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Ig[o]:"")+e},Zf=function(){Vy()&&window.document&&(Rg=window,pr=Rg.document,No=pr.documentElement,Jr=$f("div")||{style:{}},zy=$f("div"),Xt=Uo(Xt),pi=Xt+"Origin",Jr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Hg=!!Uo("perspective"),jf=Bn.core.reverting,Jf=1)},Lg=function(e){var t=e.ownerSVGElement,n=$f("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),No.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),No.removeChild(n),r},Dg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Gg=function(e){var t,n;try{t=e.getBBox()}catch{t=Lg(e),n=1}return t&&(t.width||t.height)||n||(t=Lg(e)),t&&!t.width&&!t.x&&!t.y?{x:+Dg(e,["x","cx","x1"])||0,y:+Dg(e,["y","cy","y1"])||0,width:0,height:0}:t},Wg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Gg(e))},gr=function(e,t){if(t){var n=e.style,i;t in Ls&&t!==pi&&(t=Xt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Qf,"-$1").toLowerCase())):n.removeAttribute(t)}},mr=function(e,t,n,i,r,o){var a=new Jn(e._pt,t,n,0,1,o?kg:Bg);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},Ng={deg:1,rad:1,turn:1},nv={grid:1,flex:1},_r=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Jr.style,l=Hy.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=i==="px",d=i==="%",p,_,m,x;if(i===o||!r||Ng[i]||Ng[o])return r;if(o!=="px"&&!h&&(r=s(e,t,n,"px")),x=e.getCTM&&Wg(e),(d||o==="%")&&(Ls[t]||~t.indexOf("adius")))return p=x?e.getBBox()[l?"width":"height"]:e[u],jt(d?r/p*f:r/100*p);if(a[l?"width":"height"]=f+(h?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,x&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===pr||!_.appendChild)&&(_=pr.body),m=_._gsap,m&&d&&m.width&&l&&m.time===hi.time&&!m.uncache)return jt(r/m.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+i,p=e[u],v?e.style[t]=v:gr(e,t)}else(d||o==="%")&&!nv[Ei(_,"display")]&&(a.position=Ei(e,"position")),_===e&&(a.position="static"),_.appendChild(Jr),p=Jr[u],_.removeChild(Jr),a.position="absolute";return l&&d&&(m=hr(_),m.time=hi.time,m.width=_[u]),jt(h?p*r/f:p&&r?f/p*r:0)},Is=function(e,t,n,i){var r;return Jf||Zf(),t in hs&&t!=="transform"&&(t=hs[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ls[t]&&t!=="transform"?(r=Ja(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:Ic(Ei(e,pi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Pc[t]&&Pc[t](e,t,n)||Ei(e,t)||Of(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?_r(e,t,r,n)+n:r},iv=function(e,t,n,i){if(!n||n==="none"){var r=Uo(t,e,1),o=r&&Ei(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Ei(e,"borderTopColor"))}var a=new Jn(this._pt,e.style,t,0,1,Gf),l=0,c=0,u,f,h,d,p,_,m,x,v,S,M,w;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ei(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=Ei(e,t)||i,_?e.style[t]=_:gr(e,t)),u=[n,i],Ff(u),n=u[0],i=u[1],h=n.match(Xr)||[],w=i.match(Xr)||[],w.length){for(;f=Xr.exec(i);)m=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(_=h[c++]||"")&&(d=parseFloat(_)||0,M=_.substr((d+"").length),m.charAt(1)==="="&&(m=qr(d,m)+M),x=parseFloat(m),S=m.substr((x+"").length),l=Xr.lastIndex-S.length,S||(S=S||di.units[t]||M,l===i.length&&(i+=S,a.e+=S)),M!==S&&(d=_r(e,t,_,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:x-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?kg:Bg;return Pf.test(i)&&(a.e=0),this._pt=a,a},Og={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},sv=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Og[n]||n,t[1]=Og[i]||i,t.join(" ")},rv=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ls[a]&&(l=1,a=a==="transformOrigin"?pi:Xt),gr(n,a);l&&(gr(n,Xt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ja(n,1),o.uncache=1,zg(i)))}},Pc={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Jn(e._pt,t,n,0,0,rv);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},Ka=[1,0,0,1,0,0],Xg={},qg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ug=function(e){var t=Ei(e,Xt);return qg(t)?Ka:t.substr(7).match(Cf).map(jt)},ed=function(e,t){var n=e._gsap||hr(e),i=e.style,r=Ug(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ka:r):(r===Ka&&!e.offsetParent&&e!==No&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,No.appendChild(e)),r=Ug(e),l?i.display=l:gr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):No.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Kf=function(e,t,n,i,r,o){var a=e._gsap,l=r||ed(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],p=l[1],_=l[2],m=l[3],x=l[4],v=l[5],S=t.split(" "),M=parseFloat(S[0])||0,w=parseFloat(S[1])||0,b,g,y,A;n?l!==Ka&&(g=d*m-p*_)&&(y=M*(m/g)+w*(-_/g)+(_*v-m*x)/g,A=M*(-p/g)+w*(d/g)-(d*v-p*x)/g,M=y,w=A):(b=Gg(e),M=b.x+(~S[0].indexOf("%")?M/100*b.width:M),w=b.y+(~(S[1]||S[0]).indexOf("%")?w/100*b.height:w)),i||i!==!1&&a.smooth?(x=M-c,v=w-u,a.xOffset=f+(x*d+v*_)-x,a.yOffset=h+(x*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=w,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[pi]="0px 0px",o&&(mr(o,a,"xOrigin",c,M),mr(o,a,"yOrigin",u,w),mr(o,a,"xOffset",f,a.xOffset),mr(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",M+" "+w)},Ja=function(e,t){var n=e._gsap||new Bf(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Ei(e,pi)||"0",u,f,h,d,p,_,m,x,v,S,M,w,b,g,y,A,T,L,D,N,I,B,V,k,O,U,E,J,ae,Te,z,$;return u=f=h=_=m=x=v=S=M=0,d=p=1,n.svg=!!(e.getCTM&&Wg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Xt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Xt]!=="none"?l[Xt]:"")),i.scale=i.rotate=i.translate="none"),g=ed(e,n.svg),n.svg&&(n.uncache?(O=e.getBBox(),c=n.xOrigin-O.x+"px "+(n.yOrigin-O.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Kf(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,g)),w=n.xOrigin||0,b=n.yOrigin||0,g!==Ka&&(L=g[0],D=g[1],N=g[2],I=g[3],u=B=g[4],f=V=g[5],g.length===6?(d=Math.sqrt(L*L+D*D),p=Math.sqrt(I*I+N*N),_=L||D?Do(D,L)*Kr:0,v=N||I?Do(N,I)*Kr+_:0,v&&(p*=Math.abs(Math.cos(v*Oo))),n.svg&&(u-=w-(w*L+b*N),f-=b-(w*D+b*I))):($=g[6],Te=g[7],E=g[8],J=g[9],ae=g[10],z=g[11],u=g[12],f=g[13],h=g[14],y=Do($,ae),m=y*Kr,y&&(A=Math.cos(-y),T=Math.sin(-y),k=B*A+E*T,O=V*A+J*T,U=$*A+ae*T,E=B*-T+E*A,J=V*-T+J*A,ae=$*-T+ae*A,z=Te*-T+z*A,B=k,V=O,$=U),y=Do(-N,ae),x=y*Kr,y&&(A=Math.cos(-y),T=Math.sin(-y),k=L*A-E*T,O=D*A-J*T,U=N*A-ae*T,z=I*T+z*A,L=k,D=O,N=U),y=Do(D,L),_=y*Kr,y&&(A=Math.cos(y),T=Math.sin(y),k=L*A+D*T,O=B*A+V*T,D=D*A-L*T,V=V*A-B*T,L=k,B=O),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,x=180-x),d=jt(Math.sqrt(L*L+D*D+N*N)),p=jt(Math.sqrt(V*V+$*$)),y=Do(B,V),v=Math.abs(y)>2e-4?y*Kr:0,M=z?1/(z<0?-z:z):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!qg(Ei(e,Xt)),k&&e.setAttribute("transform",k))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=jt(d),n.scaleY=jt(p),n.rotation=jt(_)+a,n.rotationX=jt(m)+a,n.rotationY=jt(x)+a,n.skewX=v+a,n.skewY=S+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[pi]=Ic(c)),n.xOffset=n.yOffset=0,n.force3D=di.force3D,n.renderTransform=n.svg?av:Hg?Yg:ov,n.uncache=0,n},Ic=function(e){return(e=e.split(" "))[0]+" "+e[1]},qf=function(e,t,n){var i=Pn(t);return jt(parseFloat(t)+parseFloat(_r(e,"x",n+"px",i)))+i},ov=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Yg(e,t)},$r="0deg",Za="0px",Zr=") ",Yg=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,h=n.skewX,d=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,x=n.force3D,v=n.target,S=n.zOrigin,M="",w=x==="auto"&&e&&e!==1||x===!0;if(S&&(f!==$r||u!==$r)){var b=parseFloat(u)*Oo,g=Math.sin(b),y=Math.cos(b),A;b=parseFloat(f)*Oo,A=Math.cos(b),o=qf(v,o,g*A*-S),a=qf(v,a,-Math.sin(b)*-S),l=qf(v,l,y*A*-S+S)}m!==Za&&(M+="perspective("+m+Zr),(i||r)&&(M+="translate("+i+"%, "+r+"%) "),(w||o!==Za||a!==Za||l!==Za)&&(M+=l!==Za||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Zr),c!==$r&&(M+="rotate("+c+Zr),u!==$r&&(M+="rotateY("+u+Zr),f!==$r&&(M+="rotateX("+f+Zr),(h!==$r||d!==$r)&&(M+="skew("+h+", "+d+Zr),(p!==1||_!==1)&&(M+="scale("+p+", "+_+Zr),v.style[Xt]=M||"translate(0, 0)"},av=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,h=n.scaleY,d=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,x=n.yOffset,v=n.forceCSS,S=parseFloat(o),M=parseFloat(a),w,b,g,y,A;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Oo,c*=Oo,w=Math.cos(l)*f,b=Math.sin(l)*f,g=Math.sin(l-c)*-h,y=Math.cos(l-c)*h,c&&(u*=Oo,A=Math.tan(c-u),A=Math.sqrt(1+A*A),g*=A,y*=A,u&&(A=Math.tan(u),A=Math.sqrt(1+A*A),w*=A,b*=A)),w=jt(w),b=jt(b),g=jt(g),y=jt(y)):(w=f,y=h,b=g=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=_r(d,"x",o,"px"),M=_r(d,"y",a,"px")),(p||_||m||x)&&(S=jt(S+p-(p*w+_*g)+m),M=jt(M+_-(p*b+_*y)+x)),(i||r)&&(A=d.getBBox(),S=jt(S+i/100*A.width),M=jt(M+r/100*A.height)),A="matrix("+w+","+b+","+g+","+y+","+S+","+M+")",d.setAttribute("transform",A),v&&(d.style[Xt]=A)},lv=function(e,t,n,i,r){var o=360,a=gn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Kr:1),c=l-i,u=i+c+"deg",f,h;return a&&(f=r.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Pg)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Pg)%o-~~(c/o)*o)),e._pt=h=new Jn(e._pt,t,n,i,c,Wy),h.e=u,h.u="deg",e._props.push(n),h},Fg=function(e,t){for(var n in t)e[n]=t[n];return e},cv=function(e,t,n){var i=Fg({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,h,d,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Xt]=t,a=Ja(n,1),gr(n,Xt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Xt],o[Xt]=t,a=Ja(n,1),o[Xt]=c);for(l in Ls)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(d=Pn(c),p=Pn(u),f=d!==p?_r(n,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new Jn(e._pt,a,l,f,h-f,Yf),e._pt.u=p||0,e._props.push(l));Fg(a,i)};Kn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Pc[e>1?"border"+s:s]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(p){return Is(a,p,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(p,_){return d[p]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,d,f)}});var td={name:"css",register:Zf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,h,d,p,_,m,x,v,S,M,w,b,g,y,A;Jf||Zf(),this.styles=this.styles||Vg(e),y=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ui[_]&&zf(_,t,n,i,e,r)))){if(d=typeof u,p=Pc[_],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=Lo(u)),p)p(this,e,_,u,n)&&(g=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Cs.lastIndex=0,Cs.test(c)||(m=Pn(c),x=Pn(u),x?m!==x&&(c=_r(e,_,c,x)+x):m&&(u+=m)),this.add(a,"setProperty",c,u,i,r,0,0,_),o.push(_),y.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,r):l[_],gn(c)&&~c.indexOf("random(")&&(c=Lo(c)),Pn(c+"")||c==="auto"||(c+=di.units[_]||Pn(Is(e,_))||""),(c+"").charAt(1)==="="&&(c=Is(e,_))):c=Is(e,_),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),_ in hs&&(_==="autoAlpha"&&(h===1&&Is(e,"visibility")==="hidden"&&f&&(h=0),y.push("visibility",0,a.visibility),mr(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=hs[_],~_.indexOf(",")&&(_=_.split(",")[0]))),S=_ in Ls,S){if(this.styles.save(_),A=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Ei(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var T=e.style.perspective;e.style.perspective=u,u=Ei(e,"perspective"),T?e.style.perspective=T:gr(e,"perspective")}f=parseFloat(u)}if(M||(w=e._gsap,w.renderTransform&&!t.parseTransform||Ja(e,t.parseTransform),b=t.smoothOrigin!==!1&&w.smooth,M=this._pt=new Jn(this._pt,a,Xt,0,1,w.renderTransform,w,0,-1),M.dep=1),_==="scale")this._pt=new Jn(this._pt,w,"scaleY",w.scaleY,(v?qr(w.scaleY,v+f):f)-w.scaleY||0,Yf),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){y.push(pi,0,a[pi]),u=sv(u),w.svg?Kf(e,u,0,b,0,this):(x=parseFloat(u.split(" ")[2])||0,x!==w.zOrigin&&mr(this,w,"zOrigin",w.zOrigin,x),mr(this,a,_,Ic(c),Ic(u)));continue}else if(_==="svgOrigin"){Kf(e,u,1,b,0,this);continue}else if(_ in Xg){lv(this,w,_,h,v?qr(h,v+u):u);continue}else if(_==="smoothOrigin"){mr(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){cv(this,u,e);continue}}else _ in a||(_=Uo(_)||_);if(S||(f||f===0)&&(h||h===0)&&!Gy.test(u)&&_ in a)m=(c+"").substr((h+"").length),f||(f=0),x=Pn(u)||(_ in di.units?di.units[_]:m),m!==x&&(h=_r(e,_,c,x)),this._pt=new Jn(this._pt,S?w:a,_,h,(v?qr(h,v+f):f)-h,!S&&(x==="px"||_==="zIndex")&&t.autoRound!==!1?Yy:Yf),this._pt.u=x||0,S&&A!==u?(this._pt.b=c,this._pt.e=A,this._pt.r=qy):m!==x&&x!=="%"&&(this._pt.b=c,this._pt.r=Xy);else if(_ in a)iv.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,i,r);else if(_!=="parseTransform"){Tc(_,u);continue}S||(_ in a?y.push(_,0,a[_]):typeof e[_]=="function"?y.push(_,2,e[_]()):y.push(_,1,c||e[_])),o.push(_)}}g&&Xf(this)},render:function(e,t){if(t.tween._time||!jf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Is,aliases:hs,getSetter:function(e,t,n){var i=hs[t];return i&&i.indexOf(",")<0&&(t=i),t in Ls&&t!==pi&&(e._gsap.x||Is(e,"x"))?n&&Cg===n?t==="scale"?Jy:Ky:(Cg=n||{})&&(t==="scale"?jy:Qy):e.style&&!wc(e.style[t])?$y:~t.indexOf("-")?Zy:Cc(e,t)},core:{_removeProperty:gr,_getMatrix:ed}};Bn.utils.checkPrefix=Uo;Bn.core.getStyleSaver=Vg;(function(s,e,t,n){var i=Kn(s+","+e+","+t,function(r){Ls[r]=1});Kn(e,function(r){di.units[r]="deg",Xg[r]=1}),hs[i[13]]=s+","+e,Kn(n,function(r){var o=r.split(":");hs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Kn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){di.units[s]="px"});Bn.registerPlugin(td);var _n=Bn.registerPlugin(td)||Bn,xA=_n.core.Tween;function $g(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function uv(s,e,t){return e&&$g(s.prototype,e),t&&$g(s,t),s}var In,Nc,hv,mi,xr,yr,Bo,Kg,jr,ko,Jg,Ds,Ji,jg,Qg=function(){return In||typeof window<"u"&&(In=window.gsap)&&In.registerPlugin&&In},e0=1,Fo=[],ot=[],ji=[],Qa=Date.now,nd=function(e,t){return t},fv=function(){var e=ko.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ot),i.push.apply(i,ji),ot=n,ji=i,nd=function(o,a){return t[o](a)}},Os=function(e,t){return~ji.indexOf(e)&&ji[ji.indexOf(e)+1][t]},el=function(e){return!!~Jg.indexOf(e)},Qn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},jn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Lc="scrollLeft",Dc="scrollTop",id=function(){return Ds&&Ds.isPressed||ot.cache++},Oc=function(e,t){var n=function i(r){if(r||r===0){e0&&mi.history.scrollRestoration!=="manual"&&(mi.history.scrollRestoration="manual");var o=Ds&&Ds.isPressed;r=i.v=Math.round(r)||(Ds&&Ds.iOS?1:0),e(r),i.cacheID=ot.cache,o&&nd("ss",r)}else(t||ot.cache!==i.cacheID||nd("ref"))&&(i.cacheID=ot.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},kn={s:Lc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Oc(function(s){return arguments.length?mi.scrollTo(s,an.sc()):mi.pageXOffset||xr[Lc]||yr[Lc]||Bo[Lc]||0})},an={s:Dc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:kn,sc:Oc(function(s){return arguments.length?mi.scrollTo(kn.sc(),s):mi.pageYOffset||xr[Dc]||yr[Dc]||Bo[Dc]||0})},ei=function(e,t){return(t&&t._ctx&&t._ctx.selector||In.utils.toArray)(e)[0]||(typeof e=="string"&&In.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},dv=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Ns=function(e,t){var n=t.s,i=t.sc;el(e)&&(e=xr.scrollingElement||yr);var r=ot.indexOf(e),o=i===an.sc?1:2;!~r&&(r=ot.push(e)-1),ot[r+o]||Qn(e,"scroll",id);var a=ot[r+o],l=a||(ot[r+o]=Oc(Os(e,n),!0)||(el(e)?i:Oc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=In.getProperty(e,"scrollBehavior")==="smooth"),l},Uc=function(e,t,n){var i=e,r=e,o=Qa(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,_){var m=Qa();_||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},f=function(){r=i=n?0:i,a=o=0},h=function(p){var _=a,m=r,x=Qa();return(p||p===0)&&p!==i&&u(p),o===a||x-a>c?0:(i+(n?m:-m))/((n?x:o)-_)*1e3};return{update:u,reset:f,getVelocity:h}},ja=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Zg=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},t0=function(){ko=In.core.globals().ScrollTrigger,ko&&ko.core&&fv()},n0=function(e){return In=e||Qg(),!Nc&&In&&typeof document<"u"&&document.body&&(mi=window,xr=document,yr=xr.documentElement,Bo=xr.body,Jg=[mi,xr,yr,Bo],hv=In.utils.clamp,jg=In.core.context||function(){},jr="onpointerenter"in Bo?"pointer":"mouse",Kg=Qt.isTouch=mi.matchMedia&&mi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in mi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ji=Qt.eventTypes=("ontouchstart"in yr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in yr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return e0=0},500),Nc=1),ko||t0(),Nc};kn.op=an;ot.cache=0;var Qt=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){Nc||n0(In)||console.warn("Please gsap.registerPlugin(Observer)"),ko||t0();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,h=n.onStopDelay,d=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,x=n.onDragEnd,v=n.onDrag,S=n.onPress,M=n.onRelease,w=n.onRight,b=n.onLeft,g=n.onUp,y=n.onDown,A=n.onChangeX,T=n.onChangeY,L=n.onChange,D=n.onToggleX,N=n.onToggleY,I=n.onHover,B=n.onHoverEnd,V=n.onMove,k=n.ignoreCheck,O=n.isNormalizer,U=n.onGestureStart,E=n.onGestureEnd,J=n.onWheel,ae=n.onEnable,Te=n.onDisable,z=n.onClick,$=n.scrollSpeed,Q=n.capture,ce=n.allowClicks,te=n.lockAxis,de=n.onLockAxis;this.target=a=ei(a)||yr,this.vars=n,d&&(d=In.utils.toArray(d)),i=i||1e-9,r=r||0,p=p||1,$=$||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(mi.getComputedStyle(Bo).lineHeight)||22);var Fe,pe,ye,me,Ae,Je,Ge,K=this,$e=0,Ct=0,tt=n.passive||!u&&n.passive!==!1,nt=Ns(a,kn),Ve=Ns(a,an),ft=nt(),H=Ve(),gt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ji[0]==="pointerdown",dt=el(a),Xe=a.ownerDocument||xr,ve=[0,0,0],Mt=[0,0,0],Be=0,qe=function(){return Be=Qa()},P=function(xe,ie){return(K.event=xe)&&d&&dv(xe.target,d)||ie&&gt&&xe.pointerType!=="touch"||k&&k(xe,ie)},R=function(){K._vx.reset(),K._vy.reset(),pe.pause(),f&&f(K)},W=function(){var xe=K.deltaX=Zg(ve),ie=K.deltaY=Zg(Mt),ue=Math.abs(xe)>=i,ge=Math.abs(ie)>=i;L&&(ue||ge)&&L(K,xe,ie,ve,Mt),ue&&(w&&K.deltaX>0&&w(K),b&&K.deltaX<0&&b(K),A&&A(K),D&&K.deltaX<0!=$e<0&&D(K),$e=K.deltaX,ve[0]=ve[1]=ve[2]=0),ge&&(y&&K.deltaY>0&&y(K),g&&K.deltaY<0&&g(K),T&&T(K),N&&K.deltaY<0!=Ct<0&&N(K),Ct=K.deltaY,Mt[0]=Mt[1]=Mt[2]=0),(me||ye)&&(V&&V(K),ye&&(m&&ye===1&&m(K),v&&v(K),ye=0),me=!1),Je&&!(Je=!1)&&de&&de(K),Ae&&(J(K),Ae=!1),Fe=0},he=function(xe,ie,ue){ve[ue]+=xe,Mt[ue]+=ie,K._vx.update(xe),K._vy.update(ie),c?Fe||(Fe=requestAnimationFrame(W)):W()},re=function(xe,ie){te&&!Ge&&(K.axis=Ge=Math.abs(xe)>Math.abs(ie)?"x":"y",Je=!0),Ge!=="y"&&(ve[2]+=xe,K._vx.update(xe,!0)),Ge!=="x"&&(Mt[2]+=ie,K._vy.update(ie,!0)),c?Fe||(Fe=requestAnimationFrame(W)):W()},Se=function(xe){if(!P(xe,1)){xe=ja(xe,u);var ie=xe.clientX,ue=xe.clientY,ge=ie-K.x,se=ue-K.y,Ee=K.isDragging;K.x=ie,K.y=ue,(Ee||(ge||se)&&(Math.abs(K.startX-ie)>=r||Math.abs(K.startY-ue)>=r))&&(ye||(ye=Ee?2:1),Ee||(K.isDragging=!0),re(ge,se))}},be=K.onPress=function(le){P(le,1)||le&&le.button||(K.axis=Ge=null,pe.pause(),K.isPressed=!0,le=ja(le),$e=Ct=0,K.startX=K.x=le.clientX,K.startY=K.y=le.clientY,K._vx.reset(),K._vy.reset(),Qn(O?a:Xe,Ji[1],Se,tt,!0),K.deltaX=K.deltaY=0,S&&S(K))},Y=K.onRelease=function(le){if(!P(le,1)){jn(O?a:Xe,Ji[1],Se,!0);var xe=!isNaN(K.y-K.startY),ie=K.isDragging,ue=ie&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),ge=ja(le);!ue&&xe&&(K._vx.reset(),K._vy.reset(),u&&ce&&In.delayedCall(.08,function(){if(Qa()-Be>300&&!le.defaultPrevented){if(le.target.click)le.target.click();else if(Xe.createEvent){var se=Xe.createEvent("MouseEvents");se.initMouseEvent("click",!0,!0,mi,1,ge.screenX,ge.screenY,ge.clientX,ge.clientY,!1,!1,!1,!1,0,null),le.target.dispatchEvent(se)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,f&&ie&&!O&&pe.restart(!0),ye&&W(),x&&ie&&x(K),M&&M(K,ue)}},ne=function(xe){return xe.touches&&xe.touches.length>1&&(K.isGesturing=!0)&&U(xe,K.isDragging)},Me=function(){return(K.isGesturing=!1)||E(K)},Pe=function(xe){if(!P(xe)){var ie=nt(),ue=Ve();he((ie-ft)*$,(ue-H)*$,1),ft=ie,H=ue,f&&pe.restart(!0)}},F=function(xe){if(!P(xe)){xe=ja(xe,u),J&&(Ae=!0);var ie=(xe.deltaMode===1?l:xe.deltaMode===2?mi.innerHeight:1)*p;he(xe.deltaX*ie,xe.deltaY*ie,0),f&&!O&&pe.restart(!0)}},ee=function(xe){if(!P(xe)){var ie=xe.clientX,ue=xe.clientY,ge=ie-K.x,se=ue-K.y;K.x=ie,K.y=ue,me=!0,f&&pe.restart(!0),(ge||se)&&re(ge,se)}},fe=function(xe){K.event=xe,I(K)},_e=function(xe){K.event=xe,B(K)},we=function(xe){return P(xe)||ja(xe,u)&&z(K)};pe=K._dc=In.delayedCall(h||.25,R).pause(),K.deltaX=K.deltaY=0,K._vx=Uc(0,50,!0),K._vy=Uc(0,50,!0),K.scrollX=nt,K.scrollY=Ve,K.isDragging=K.isGesturing=K.isPressed=!1,jg(this),K.enable=function(le){return K.isEnabled||(Qn(dt?Xe:a,"scroll",id),o.indexOf("scroll")>=0&&Qn(dt?Xe:a,"scroll",Pe,tt,Q),o.indexOf("wheel")>=0&&Qn(a,"wheel",F,tt,Q),(o.indexOf("touch")>=0&&Kg||o.indexOf("pointer")>=0)&&(Qn(a,Ji[0],be,tt,Q),Qn(Xe,Ji[2],Y),Qn(Xe,Ji[3],Y),ce&&Qn(a,"click",qe,!0,!0),z&&Qn(a,"click",we),U&&Qn(Xe,"gesturestart",ne),E&&Qn(Xe,"gestureend",Me),I&&Qn(a,jr+"enter",fe),B&&Qn(a,jr+"leave",_e),V&&Qn(a,jr+"move",ee)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=me=ye=!1,K._vx.reset(),K._vy.reset(),ft=nt(),H=Ve(),le&&le.type&&be(le),ae&&ae(K)),K},K.disable=function(){K.isEnabled&&(Fo.filter(function(le){return le!==K&&el(le.target)}).length||jn(dt?Xe:a,"scroll",id),K.isPressed&&(K._vx.reset(),K._vy.reset(),jn(O?a:Xe,Ji[1],Se,!0)),jn(dt?Xe:a,"scroll",Pe,Q),jn(a,"wheel",F,Q),jn(a,Ji[0],be,Q),jn(Xe,Ji[2],Y),jn(Xe,Ji[3],Y),jn(a,"click",qe,!0),jn(a,"click",we),jn(Xe,"gesturestart",ne),jn(Xe,"gestureend",Me),jn(a,jr+"enter",fe),jn(a,jr+"leave",_e),jn(a,jr+"move",ee),K.isEnabled=K.isPressed=K.isDragging=!1,Te&&Te(K))},K.kill=K.revert=function(){K.disable();var le=Fo.indexOf(K);le>=0&&Fo.splice(le,1),Ds===K&&(Ds=0)},Fo.push(K),O&&el(a)&&(Ds=K),K.enable(_)},uv(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Qt.version="3.15.1";Qt.create=function(s){return new Qt(s)};Qt.register=n0;Qt.getAll=function(){return Fo.slice()};Qt.getById=function(s){return Fo.filter(function(e){return e.vars.id===s})[0]};Qg()&&In.registerPlugin(Qt);var De,Go,ut,Et,Pi,Tt,_d,jc,dl,al,nl,Fc,zn,tu,ud,ni,i0,s0,Wo,v0,sd,M0,ti,hd,S0,b0,vr,fd,xd,Xo,yd,Mr,dd,rd,Bc=1,Vn=Date.now,od=Vn(),Vi=0,il=0,r0=function(e,t,n){var i=Ci(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},o0=function(e,t){return t&&(!Ci(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},pv=function s(){return il&&requestAnimationFrame(s)},a0=function(){return tu=1},l0=function(){return tu=0},fs=function(e){return e},sl=function(e){return Math.round(e*1e5)/1e5||0},w0=function(){return typeof window<"u"},T0=function(){return De||w0()&&(De=window.gsap)&&De.registerPlugin&&De},so=function(e){return!!~_d.indexOf(e)},A0=function(e){return(e==="Height"?yd:ut["inner"+e])||Pi["client"+e]||Tt["client"+e]},E0=function(e){return Os(e,"getBoundingClientRect")||(so(e)?function(){return Jc.width=ut.innerWidth,Jc.height=yd,Jc}:function(){return Us(e)})},mv=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Os(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?A0(r):e["client"+r])||0}},gv=function(e,t){return!t||~ji.indexOf(e)?E0(e):function(){return Jc}},ds=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Os(e,n))?o()-E0(e)()[r]:so(e)?(Pi[n]||Tt[n])-A0(i):e[n]-e["offset"+i])},kc=function(e,t){for(var n=0;n<Wo.length;n+=3)(!t||~t.indexOf(Wo[n+1]))&&e(Wo[n],Wo[n+1],Wo[n+2])},Ci=function(e){return typeof e=="string"},Hn=function(e){return typeof e=="function"},rl=function(e){return typeof e=="number"},Qr=function(e){return typeof e=="object"},tl=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},zo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Vo=Math.abs,R0="left",C0="top",vd="right",Md="bottom",to="width",no="height",ll="Right",cl="Left",ul="Top",hl="Bottom",ln="padding",ki="margin",Yo="Width",Sd="Height",xn="px",zi=function(e){return ut.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},_v=function(e){var t=zi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},c0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Us=function(e,t){var n=t&&zi(e)[ud]!=="matrix(1, 0, 0, 1, 0, 0)"&&De.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Qc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},P0=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},xv=function(e){return function(t){return De.utils.snap(P0(e),t)}},bd=function(e){var t=De.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},yv=function(e){return function(t,n){return bd(P0(e))(t,n.direction)}},zc=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},Tn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},wn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Vc=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},u0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Hc={toggleActions:"play",anticipatePin:0},eu={top:0,left:0,center:.5,bottom:1,right:1},Yc=function(e,t){if(Ci(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in eu?eu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Gc=function(e,t,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,f=r.fontSize,h=r.indent,d=r.fontWeight,p=Et.createElement("div"),_=so(n)||Os(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,x=_?Tt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,S=v?c:u,M="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(M+=(i===an?vd:Md)+":"+(o+parseFloat(h))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=M,p.innerText=t||t===0?e+"-"+t:e,x.children[0]?x.insertBefore(p,x.children[0]):x.appendChild(p),p._offset=p["offset"+i.op.d2],$c(p,0,i,v),p},$c=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Yo]=1,r["border"+a+Yo]=0,r[n.p]=t+"px",De.set(e,r)},ct=[],pd={},pl,h0=function(){return Vn()-Vi>34&&(pl||(pl=requestAnimationFrame(Fs)))},Ho=function(){(!ti||!ti.isPressed||ti.startX>Tt.clientWidth)&&(ot.cache++,ti?pl||(pl=requestAnimationFrame(Fs)):Fs(),Vi||oo("scrollStart"),Vi=Vn())},ad=function(){b0=ut.innerWidth,S0=ut.innerHeight},ol=function(e){ot.cache++,(e===!0||!zn&&!M0&&!Et.fullscreenElement&&!Et.webkitFullscreenElement&&(!hd||b0!==ut.innerWidth||Math.abs(ut.innerHeight-S0)>ut.innerHeight*.25))&&jc.restart(!0)},ro={},vv=[],I0=function s(){return wn(st,"scrollEnd",s)||eo(!0)},oo=function(e){return ro[e]&&ro[e].map(function(t){return t()})||vv},Ri=[],L0=function(e){for(var t=0;t<Ri.length;t+=5)(!e||Ri[t+4]&&Ri[t+4].query===e)&&(Ri[t].style.cssText=Ri[t+1],Ri[t].getBBox&&Ri[t].setAttribute("transform",Ri[t+2]||""),Ri[t+3].uncache=1)},D0=function(){ot.cache++,ot.forEach(function(e){return Hn(e)&&(e.rec=e())})},wd=function(e,t){var n;for(ni=0;ni<ct.length;ni++)n=ct[ni],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Mr=!0,t&&L0(t),t||oo("revert")},N0=function(e,t){ot.cache++,(t||!ii)&&ot.forEach(function(n){return Hn(n)&&n.cacheID++&&(n.rec=0)}),Ci(e)&&(xd=e,ut.history.scrollRestoration!==e&&(ut.history.scrollRestoration=e))},ii,io=0,f0,Mv=function(){if(f0!==io){var e=f0=io;requestAnimationFrame(function(){return e===io&&eo(!0)})}},O0=function(){Tt.appendChild(Xo),yd=!ti&&Xo.offsetHeight||ut.innerHeight,Tt.removeChild(Xo)},d0=function(e){return dl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},eo=function(e,t){if(Pi=Et.documentElement,Tt=Et.body,_d=[ut,Et,Pi,Tt],Vi&&!e&&!Mr){Tn(st,"scrollEnd",I0);return}O0(),ii=st.isRefreshing=!0,Mr||D0();var n=oo("refreshInit");v0&&st.sort(),t||wd(),ot.forEach(function(i){Hn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ct.slice(0).forEach(function(i){return i.refresh()}),Mr=!1,ct.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),dd=1,d0(!0),ct.forEach(function(i){var r=ds(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),d0(!1),dd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ot.forEach(function(i){Hn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),N0(xd,1),jc.pause(),io++,ii=2,Fs(2),ct.forEach(function(i){return Hn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),ii=st.isRefreshing=!1,oo("refresh")},md=0,Zc=1,fl,Fs=function(e){if(e===2||!ii&&!Mr){st.isUpdating=!0,fl&&fl.update(0);var t=ct.length,n=Vn(),i=n-od>=50,r=t&&ct[0].scroll();if(Zc=md>r?-1:1,ii||(md=r),i&&(Vi&&!tu&&n-Vi>200&&(Vi=0,oo("scrollEnd")),nl=od,od=n),Zc<0){for(ni=t;ni-- >0;)ct[ni]&&ct[ni].update(0,i);Zc=1}else for(ni=0;ni<t;ni++)ct[ni]&&ct[ni].update(0,i);st.isUpdating=!1}pl=0},gd=[R0,C0,Md,vd,ki+hl,ki+ll,ki+ul,ki+cl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Kc=gd.concat([to,no,"boxSizing","max"+Yo,"max"+Sd,"position",ki,ln,ln+ul,ln+ll,ln+hl,ln+cl]),Sv=function(e,t,n){qo(n);var i=e._gsap;if(i.spacerIsNative)qo(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},ld=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=gd.length,o=t.style,a=e.style,l;r--;)l=gd[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Md]=a[vd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[to]=Qc(e,kn)+xn,o[no]=Qc(e,an)+xn,o[ln]=a[ki]=a[C0]=a[R0]="0",qo(i),a[to]=a["max"+Yo]=n[to],a[no]=a["max"+Sd]=n[no],a[ln]=n[ln],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},bv=/([A-Z])/g,qo=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||De.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(bv,"-$1").toLowerCase())}},Wc=function(e){for(var t=Kc.length,n=e.style,i=[],r=0;r<t;r++)i.push(Kc[r],n[Kc[r]]);return i.t=e,i},wv=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Jc={left:0,top:0},p0=function(e,t,n,i,r,o,a,l,c,u,f,h,d,p){Hn(e)&&(e=e(l)),Ci(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?Yc("0"+e.substr(3),n):0));var _=d?d.time():0,m,x,v;if(d&&d.seek(0),isNaN(e)||(e=+e),rl(e))d&&(e=De.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),a&&$c(a,n,i,!0);else{Hn(t)&&(t=t(l));var S=(e||"0").split(" "),M,w,b,g;v=ei(t,l)||Tt,M=Us(v)||{},(!M||!M.left&&!M.top)&&zi(v).display==="none"&&(g=v.style.display,v.style.display="block",M=Us(v),g?v.style.display=g:v.style.removeProperty("display")),w=Yc(S[0],M[i.d]),b=Yc(S[1]||"0",n),e=M[i.p]-c[i.p]-u+w+r-b,a&&$c(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var y=e+n,A=o._isStart;m="scroll"+i.d2,$c(o,y,i,A&&y>20||!A&&(f?Math.max(Tt[m],Pi[m]):o.parentNode[m])<=y+1),f&&(c=Us(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+xn))}return d&&v&&(m=Us(v),d.seek(h),x=Us(v),d._caScrollDist=m[i.p]-x[i.p],e=e/d._caScrollDist*h),d&&d.seek(_),d?e:Math.round(e)},Tv=/(webkit|moz|length|cssText|inset)/i,m0=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===Tt){e._stOrig=r.cssText,a=zi(e);for(o in a)!+o&&!Tv.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;De.core.getCache(e).uncache=1,t.appendChild(e)}},U0=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},Xc=function(e,t,n){var i={};i[t.p]="+="+n,De.set(e,i)},g0=function(e,t){var n=Ns(e,t),i="_scroll"+t.p2,r=function o(a,l,c,u,f){var h=o.tween,d=l.onComplete,p={};c=c||n();var _=U0(n,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){ot.cache++,o.tween&&Fs()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=De.to(e,l),h};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Tn(e,"wheel",n.wheelHandler),st.isTouch&&Tn(e,"touchmove",n.wheelHandler),r},st=(function(){function s(t,n){Go||s.register(De)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),fd(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!il){this.update=this.refresh=this.kill=fs;return}n=c0(Ci(n)||rl(n)||n.nodeType?{trigger:n}:n,Hc);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,f=r.scrub,h=r.trigger,d=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,x=r.onScrubComplete,v=r.onSnapComplete,S=r.once,M=r.snap,w=r.pinReparent,b=r.pinSpacer,g=r.containerAnimation,y=r.fastScrollEnd,A=r.preventOverlaps,T=n.horizontal||n.containerAnimation&&n.horizontal!==!1?kn:an,L=!f&&f!==0,D=ei(n.scroller||ut),N=De.core.getCache(D),I=so(D),B=("pinType"in n?n.pinType:Os(D,"pinType")||I&&"fixed")==="fixed",V=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=L&&n.toggleActions.split(" "),O="markers"in n?n.markers:Hc.markers,U=I?0:parseFloat(zi(D)["border"+T.p2+Yo])||0,E=this,J=n.onRefreshInit&&function(){return n.onRefreshInit(E)},ae=mv(D,I,T),Te=gv(D,I),z=0,$=0,Q=0,ce=Ns(D,T),te,de,Fe,pe,ye,me,Ae,Je,Ge,K,$e,Ct,tt,nt,Ve,ft,H,gt,dt,Xe,ve,Mt,Be,qe,P,R,W,he,re,Se,be,Y,ne,Me,Pe,F,ee,fe,_e;if(E._startClamp=E._endClamp=!1,E._dir=T,m*=45,E.scroller=D,E.scroll=g?g.time.bind(g):ce,pe=ce(),Mr&&ce.rec==null&&(ce.rec=pe),E.vars=n,i=i||n.animation,"refreshPriority"in n&&(v0=1,n.refreshPriority===-9999&&(fl=E)),N.tweenScroll=N.tweenScroll||{top:g0(D,an),left:g0(D,kn)},E.tweenTo=te=N.tweenScroll[T.p],E.scrubDuration=function(ue){ne=rl(ue)&&ue,ne?Y?Y.duration(ue):Y=De.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ne,paused:!0,onComplete:function(){return x&&x(E)}}):(Y&&Y.progress(1).kill(),Y=0)},i&&(i.vars.lazy=!1,i._initted&&!E.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),E.animation=i.pause(),i.scrollTrigger=E,E.scrubDuration(f),Se=0,l||(l=i.vars.id)),M&&((!Qr(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in Tt.style&&De.set(I?[Tt,Pi]:D,{scrollBehavior:"auto"}),ot.forEach(function(ue){return Hn(ue)&&ue.target===(I?Et.scrollingElement||Pi:D)&&(ue.smooth=!1)}),Fe=Hn(M.snapTo)?M.snapTo:M.snapTo==="labels"?xv(i):M.snapTo==="labelsDirectional"?yv(i):M.directional!==!1?function(ue,ge){return bd(M.snapTo)(ue,Vn()-$<500?0:ge.direction)}:De.utils.snap(M.snapTo),Me=M.duration||{min:.1,max:2},Me=Qr(Me)?al(Me.min,Me.max):al(Me,Me),Pe=De.delayedCall(M.delay||ne/2||.1,function(){var ue=ce(),ge=Vn()-$<500,se=te.tween;if((ge||Math.abs(E.getVelocity())<10)&&!se&&!tu&&z!==ue){var Ee=(ue-me)/nt,lt=i&&!L?i.totalProgress():Ee,Ke=ge?0:(lt-be)/(Vn()-nl)*1e3||0,zt=De.utils.clamp(-Ee,1-Ee,Vo(Ke/2)*Ke/.185),rn=Ee+(M.inertia===!1?0:zt),Vt,Pt,wt=M,fn=wt.onStart,It=wt.onInterrupt,Dn=wt.onComplete;if(Vt=Fe(rn,E),rl(Vt)||(Vt=rn),Pt=Math.max(0,Math.round(me+Vt*nt)),ue<=Ae&&ue>=me&&Pt!==ue){if(se&&!se._initted&&se.data<=Vo(Pt-ue))return;M.inertia===!1&&(zt=Vt-Ee),te(Pt,{duration:Me(Vo(Math.max(Vo(rn-lt),Vo(Vt-lt))*.185/Ke/.05||0)),ease:M.ease||"power3",data:Vo(Pt-ue),onInterrupt:function(){return Pe.restart(!0)&&It&&zo(E,It)},onComplete:function(){E.update(),z=ce(),i&&!L&&(Y?Y.resetTo("totalProgress",Vt,i._tTime/i._tDur):i.progress(Vt)),Se=be=i&&!L?i.totalProgress():E.progress,v&&v(E),Dn&&zo(E,Dn)}},ue,zt*nt,Pt-ue-zt*nt),fn&&zo(E,fn,te.tween)}}else E.isActive&&z!==ue&&Pe.restart(!0)}).pause()),l&&(pd[l]=E),h=E.trigger=ei(h||d!==!0&&d),_e=h&&h._gsap&&h._gsap.stRevert,_e&&(_e=_e(E)),d=d===!0?h:ei(d),Ci(a)&&(a={targets:h,className:a}),d&&(p===!1||p===ki||(p=!p&&d.parentNode&&d.parentNode.style&&zi(d.parentNode).display==="flex"?!1:ln),E.pin=d,de=De.core.getCache(d),de.spacer?Ve=de.pinState:(b&&(b=ei(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),de.spacerIsNative=!!b,b&&(de.spacerState=Wc(b))),de.spacer=gt=b||Et.createElement("div"),gt.classList.add("pin-spacer"),l&&gt.classList.add("pin-spacer-"+l),de.pinState=Ve=Wc(d)),n.force3D!==!1&&De.set(d,{force3D:!0}),E.spacer=gt=de.spacer,re=zi(d),qe=re[p+T.os2],Xe=De.getProperty(d),ve=De.quickSetter(d,T.a,xn),ld(d,gt,re),H=Wc(d)),O){Ct=Qr(O)?c0(O,u0):u0,K=Gc("scroller-start",l,D,T,Ct,0),$e=Gc("scroller-end",l,D,T,Ct,0,K),dt=K["offset"+T.op.d2];var we=ei(Os(D,"content")||D);Je=this.markerStart=Gc("start",l,we,T,Ct,dt,0,g),Ge=this.markerEnd=Gc("end",l,we,T,Ct,dt,0,g),g&&(fe=De.quickSetter([Je,Ge],T.a,xn)),!B&&!(ji.length&&Os(D,"fixedMarkers")===!0)&&(_v(I?Tt:D),De.set([K,$e],{force3D:!0}),R=De.quickSetter(K,T.a,xn),he=De.quickSetter($e,T.a,xn))}if(g){var le=g.vars.onUpdate,xe=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){E.update(0,0,1),le&&le.apply(g,xe||[])})}if(E.previous=function(){return ct[ct.indexOf(E)-1]},E.next=function(){return ct[ct.indexOf(E)+1]},E.revert=function(ue,ge){if(!ge)return E.kill(!0);var se=ue!==!1||!E.enabled,Ee=zn;se!==E.isReverted&&(se&&(F=Math.max(ce(),E.scroll.rec||0),Q=E.progress,ee=i&&i.progress()),Je&&[Je,Ge,K,$e].forEach(function(lt){return lt.style.display=se?"none":"block"}),se&&(zn=E,E.update(se)),d&&(!w||!E.isActive)&&(se?Sv(d,gt,Ve):ld(d,gt,zi(d),P)),se||E.update(se),zn=Ee,E.isReverted=se)},E.refresh=function(ue,ge,se,Ee){if(!((zn||!E.enabled)&&!ge)){if(d&&ue&&Vi){Tn(s,"scrollEnd",I0);return}!ii&&J&&J(E),zn=E,te.tween&&!se&&(te.tween.kill(),te.tween=0),Y&&Y.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(X){return X.vars.immediateRender&&X.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),E.isReverted||E.revert(!0,!0),E._subPinOffset=!1;var lt=ae(),Ke=Te(),zt=g?g.duration():ds(D,T),rn=nt<=.01||!nt,Vt=0,Pt=Ee||0,wt=Qr(se)?se.end:n.end,fn=n.endTrigger||h,It=Qr(se)?se.start:n.start||(n.start===0||!h?0:d?"0 0":"0 100%"),Dn=E.pinnedContainer=n.pinnedContainer&&ei(n.pinnedContainer,E),Si=h&&Math.max(0,ct.indexOf(E))||0,$t=Si,on,dn,bi,Ao,pn,Zt,Oi,Ua,hc,ar,C,G,j;for(O&&Qr(se)&&(G=De.getProperty(K,T.p),j=De.getProperty($e,T.p));$t-- >0;)Zt=ct[$t],Zt.end||Zt.refresh(0,1)||(zn=E),Oi=Zt.pin,Oi&&(Oi===h||Oi===d||Oi===Dn)&&!Zt.isReverted&&(ar||(ar=[]),ar.unshift(Zt),Zt.revert(!0,!0)),Zt!==ct[$t]&&(Si--,$t--);for(Hn(It)&&(It=It(E)),It=r0(It,"start",E),me=p0(It,h,lt,T,ce(),Je,K,E,Ke,U,B,zt,g,E._startClamp&&"_startClamp")||(d?-.001:0),Hn(wt)&&(wt=wt(E)),Ci(wt)&&!wt.indexOf("+=")&&(~wt.indexOf(" ")?wt=(Ci(It)?It.split(" ")[0]:"")+wt:(Vt=Yc(wt.substr(2),lt),wt=Ci(It)?It:(g?De.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,me):me)+Vt,fn=h)),wt=r0(wt,"end",E),Ae=Math.max(me,p0(wt||(fn?"100% 0":zt),fn,lt,T,ce()+Vt,Ge,$e,E,Ke,U,B,zt,g,E._endClamp&&"_endClamp"))||-.001,Vt=0,$t=Si;$t--;)Zt=ct[$t]||{},Oi=Zt.pin,Oi&&Zt.start-Zt._pinPush<=me&&!g&&Zt.end>0&&(on=Zt.end-(E._startClamp?Math.max(0,Zt.start):Zt.start),(Oi===h&&Zt.start-Zt._pinPush<me||Oi===Dn)&&isNaN(It)&&(Vt+=on*(1-Zt.progress)),Oi===d&&(Pt+=on));if(me+=Vt,Ae+=Vt,E._startClamp&&(E._startClamp+=Vt),E._endClamp&&!ii&&(E._endClamp=Ae||-.001,Ae=Math.min(Ae,ds(D,T))),nt=Ae-me||(me-=.01)&&.001,rn&&(Q=De.utils.clamp(0,1,De.utils.normalize(me,Ae,F))),E._pinPush=Pt,Je&&Vt&&(on={},on[T.a]="+="+Vt,Dn&&(on[T.p]="-="+ce()),De.set([Je,Ge],on)),d&&!(dd&&E.end>=ds(D,T)))on=zi(d),Ao=T===an,bi=ce(),Mt=parseFloat(Xe(T.a))+Pt,!zt&&Ae>1&&(C=(I?Et.scrollingElement||Pi:D).style,C={style:C,value:C["overflow"+T.a.toUpperCase()]},I&&zi(Tt)["overflow"+T.a.toUpperCase()]!=="scroll"&&(C.style["overflow"+T.a.toUpperCase()]="scroll")),ld(d,gt,on),H=Wc(d),dn=Us(d,!0),Ua=B&&Ns(D,Ao?kn:an)(),p?(P=[p+T.os2,nt+Pt+xn],P.t=gt,$t=p===ln?Qc(d,T)+nt+Pt:0,$t&&(P.push(T.d,$t+xn),gt.style.flexBasis!=="auto"&&(gt.style.flexBasis=$t+xn)),qo(P),Dn&&ct.forEach(function(X){X.pin===Dn&&X.vars.pinSpacing!==!1&&(X._subPinOffset=!0)}),B&&ce(F)):($t=Qc(d,T),$t&&gt.style.flexBasis!=="auto"&&(gt.style.flexBasis=$t+xn)),B&&(pn={top:dn.top+(Ao?bi-me:Ua)+xn,left:dn.left+(Ao?Ua:bi-me)+xn,boxSizing:"border-box",position:"fixed"},pn[to]=pn["max"+Yo]=Math.ceil(dn.width)+xn,pn[no]=pn["max"+Sd]=Math.ceil(dn.height)+xn,pn[ki]=pn[ki+ul]=pn[ki+ll]=pn[ki+hl]=pn[ki+cl]="0",pn[ln]=on[ln],pn[ln+ul]=on[ln+ul],pn[ln+ll]=on[ln+ll],pn[ln+hl]=on[ln+hl],pn[ln+cl]=on[ln+cl],ft=wv(Ve,pn,w),ii&&ce(0)),i?(hc=i._initted,sd(1),i.render(i.duration(),!0,!0),Be=Xe(T.a)-Mt+nt+Pt,W=Math.abs(nt-Be)>1,B&&W&&ft.splice(ft.length-2,2),i.render(0,!0,!0),hc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),sd(0)):Be=nt,C&&(C.value?C.style["overflow"+T.a.toUpperCase()]=C.value:C.style.removeProperty("overflow-"+T.a));else if(h&&ce()&&!g)for(dn=h.parentNode;dn&&dn!==Tt;)dn._pinOffset&&(me-=dn._pinOffset,Ae-=dn._pinOffset),dn=dn.parentNode;ar&&ar.forEach(function(X){return X.revert(!1,!0)}),E.start=me,E.end=Ae,pe=ye=ii?F:ce(),!g&&!ii&&!Mr&&(pe<F&&ce(F),E.scroll.rec=0),E.revert(!1,!0),$=Vn(),Pe&&(z=-1,Pe.restart(!0)),zn=0,i&&L&&(i._initted||ee)&&i.progress()!==ee&&i.progress(ee||0,!0).render(i.time(),!0,!0),(rn||Q!==E.progress||g||_||i&&!i._initted)&&(i&&!L&&(i._initted||Q||i.vars.immediateRender!==!1)&&i.totalProgress(g&&me<-.001&&!Q?De.utils.normalize(me,Ae,0):Q,!0),E.progress=rn||(pe-me)/nt===Q?0:Q),d&&p&&(gt._pinOffset=Math.round(E.progress*Be)),Y&&Y.invalidate(),isNaN(G)||(G-=De.getProperty(K,T.p),j-=De.getProperty($e,T.p),Xc(K,T,G),Xc(Je,T,G-(Ee||0)),Xc($e,T,j),Xc(Ge,T,j-(Ee||0))),rn&&!ii&&E.update(),u&&!ii&&!tt&&(tt=!0,u(E),tt=!1)}},E.getVelocity=function(){return(ce()-ye)/(Vn()-nl)*1e3||0},E.endAnimation=function(){tl(E.callbackAnimation),i&&(Y?Y.progress(1):i.paused()?L||tl(i,E.direction<0,1):tl(i,i.reversed()))},E.labelToScroll=function(ue){return i&&i.labels&&(me||E.refresh()||me)+i.labels[ue]/i.duration()*nt||0},E.getTrailing=function(ue){var ge=ct.indexOf(E),se=E.direction>0?ct.slice(0,ge).reverse():ct.slice(ge+1);return(Ci(ue)?se.filter(function(Ee){return Ee.vars.preventOverlaps===ue}):se).filter(function(Ee){return E.direction>0?Ee.end<=me:Ee.start>=Ae})},E.update=function(ue,ge,se){if(!(g&&!se&&!ue)){var Ee=ii===!0?F:E.scroll(),lt=ue?0:(Ee-me)/nt,Ke=lt<0?0:lt>1?1:lt||0,zt=E.progress,rn,Vt,Pt,wt,fn,It,Dn,Si;if(ge&&(ye=pe,pe=g?ce():Ee,M&&(be=Se,Se=i&&!L?i.totalProgress():Ke)),m&&d&&!zn&&!Bc&&Vi&&(!Ke&&me<Ee+(Ee-ye)/(Vn()-nl)*m?Ke=1e-4:Ke===1&&Ae>Ee+(Ee-ye)/(Vn()-nl)*m&&(Ke=.9999)),Ke!==zt&&E.enabled){if(rn=E.isActive=!!Ke&&Ke<1,Vt=!!zt&&zt<1,It=rn!==Vt,fn=It||!!Ke!=!!zt,E.direction=Ke>zt?1:-1,E.progress=Ke,fn&&!zn&&(Pt=Ke&&!zt?0:Ke===1?1:zt===1?2:3,L&&(wt=!It&&k[Pt+1]!=="none"&&k[Pt+1]||k[Pt],Si=i&&(wt==="complete"||wt==="reset"||wt in i))),A&&(It||Si)&&(Si||f||!i)&&(Hn(A)?A(E):E.getTrailing(A).forEach(function(bi){return bi.endAnimation()})),L||(Y&&!zn&&!Bc?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",Ke,i._tTime/i._tDur):(Y.vars.totalProgress=Ke,Y.invalidate().restart())):i&&i.totalProgress(Ke,!!(zn&&($||ue)))),d){if(ue&&p&&(gt.style[p+T.os2]=qe),!B)ve(sl(Mt+Be*Ke));else if(fn){if(Dn=!ue&&Ke>zt&&Ae+1>Ee&&Ee+1>=ds(D,T),w)if(!ue&&(rn||Dn)){var $t=Us(d,!0),on=Ee-me;m0(d,Tt,$t.top+(T===an?on:0)+xn,$t.left+(T===an?0:on)+xn)}else m0(d,gt);qo(rn||Dn?ft:H),W&&Ke<1&&rn||ve(Mt+(Ke===1&&!Dn?Be:0))}}M&&!te.tween&&!zn&&!Bc&&Pe.restart(!0),a&&(It||S&&Ke&&(Ke<1||!rd))&&dl(a.targets).forEach(function(bi){return bi.classList[rn||S?"add":"remove"](a.className)}),o&&!L&&!ue&&o(E),fn&&!zn?(L&&(Si&&(wt==="complete"?i.pause().totalProgress(1):wt==="reset"?i.restart(!0).pause():wt==="restart"?i.restart(!0):i[wt]()),o&&o(E)),(It||!rd)&&(c&&It&&zo(E,c),V[Pt]&&zo(E,V[Pt]),S&&(Ke===1?E.kill(!1,1):V[Pt]=0),It||(Pt=Ke===1?1:3,V[Pt]&&zo(E,V[Pt]))),y&&!rn&&Math.abs(E.getVelocity())>(rl(y)?y:2500)&&(tl(E.callbackAnimation),Y?Y.progress(1):tl(i,wt==="reverse"?1:!Ke,1))):L&&o&&!zn&&o(E)}if(he){var dn=g?Ee/g.duration()*(g._caScrollDist||0):Ee;R(dn+(K._isFlipped?1:0)),he(dn)}fe&&fe(-Ee/g.duration()*(g._caScrollDist||0))}},E.enable=function(ue,ge){E.enabled||(E.enabled=!0,Tn(D,"resize",ol),I||Tn(D,"scroll",Ho),J&&Tn(s,"refreshInit",J),ue!==!1&&(E.progress=Q=0,pe=ye=z=ce()),ge!==!1&&E.refresh())},E.getTween=function(ue){return ue&&te?te.tween:Y},E.setPositions=function(ue,ge,se,Ee){if(g){var lt=g.scrollTrigger,Ke=g.duration(),zt=lt.end-lt.start;ue=lt.start+zt*ue/Ke,ge=lt.start+zt*ge/Ke}E.refresh(!1,!1,{start:o0(ue,se&&!!E._startClamp),end:o0(ge,se&&!!E._endClamp)},Ee),E.update()},E.adjustPinSpacing=function(ue){if(P&&ue){var ge=P.indexOf(T.d)+1;P[ge]=parseFloat(P[ge])+ue+xn,P[1]=parseFloat(P[1])+ue+xn,qo(P)}},E.disable=function(ue,ge){if(ue!==!1&&E.revert(!0,!0),E.enabled&&(E.enabled=E.isActive=!1,ge||Y&&Y.pause(),F=0,de&&(de.uncache=1),J&&wn(s,"refreshInit",J),Pe&&(Pe.pause(),te.tween&&te.tween.kill()&&(te.tween=0)),!I)){for(var se=ct.length;se--;)if(ct[se].scroller===D&&ct[se]!==E)return;wn(D,"resize",ol),I||wn(D,"scroll",Ho)}},E.kill=function(ue,ge){E.disable(ue,ge),Y&&!ge&&Y.kill(),l&&delete pd[l];var se=ct.indexOf(E);se>=0&&ct.splice(se,1),se===ni&&Zc>0&&ni--,se=0,ct.forEach(function(Ee){return Ee.scroller===E.scroller&&(se=1)}),se||ii||Mr||(E.scroll.rec=0),i&&(i.scrollTrigger=null,ue&&i.revert({kill:!1}),ge||i.kill()),Je&&[Je,Ge,K,$e].forEach(function(Ee){return Ee.parentNode&&Ee.parentNode.removeChild(Ee)}),fl===E&&(fl=0),d&&(de&&(de.uncache=1),se=0,ct.forEach(function(Ee){return Ee.pin===d&&se++}),se||(de.spacer=0)),n.onKill&&n.onKill(E)},ct.push(E),E.enable(!1,!1),_e&&_e(E),i&&i.add&&!nt){var ie=E.update;E.update=function(){E.update=ie,ot.cache++,me||Ae||E.refresh()},De.delayedCall(.01,E.update),nt=.01,me=Ae=0}else E.refresh();d&&Mv()},s.register=function(n){return Go||(De=n||T0(),w0()&&window.document&&s.enable(),Go=il),Go},s.defaults=function(n){if(n)for(var i in n)Hc[i]=n[i];return Hc},s.disable=function(n,i){il=0,ct.forEach(function(o){return o[i?"kill":"disable"](n)}),wn(ut,"wheel",Ho),wn(Et,"scroll",Ho),clearInterval(Fc),wn(Et,"touchcancel",fs),wn(Tt,"touchstart",fs),zc(wn,Et,"pointerdown,touchstart,mousedown",a0),zc(wn,Et,"pointerup,touchend,mouseup",l0),jc.kill(),kc(wn);for(var r=0;r<ot.length;r+=3)Vc(wn,ot[r],ot[r+1]),Vc(wn,ot[r],ot[r+2])},s.enable=function(){if(ut=window,Et=document,Pi=Et.documentElement,Tt=Et.body,De){if(dl=De.utils.toArray,al=De.utils.clamp,fd=De.core.context||fs,sd=De.core.suppressOverwrites||fs,xd=ut.history.scrollRestoration||"auto",md=ut.pageYOffset||0,De.core.globals("ScrollTrigger",s),Tt){il=1,Xo=document.createElement("div"),Xo.style.height="100vh",Xo.style.position="absolute",O0(),pv(),Qt.register(De),s.isTouch=Qt.isTouch,vr=Qt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),hd=Qt.isTouch===1,Tn(ut,"wheel",Ho),_d=[ut,Et,Pi,Tt],De.matchMedia?(s.matchMedia=function(u){var f=De.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},De.addEventListener("matchMediaInit",function(){D0(),wd()}),De.addEventListener("matchMediaRevert",function(){return L0()}),De.addEventListener("matchMedia",function(){eo(0,1),oo("matchMedia")}),De.matchMedia().add("(orientation: portrait)",function(){return ad(),ad})):console.warn("Requires GSAP 3.11.0 or later"),ad(),Tn(Et,"scroll",Ho);var n=Tt.hasAttribute("style"),i=Tt.style,r=i.borderTopStyle,o=De.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Us(Tt),an.m=Math.round(a.top+an.sc())||0,kn.m=Math.round(a.left+kn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Tt.setAttribute("style",""),Tt.removeAttribute("style")),Fc=setInterval(h0,250),De.delayedCall(.5,function(){return Bc=0}),Tn(Et,"touchcancel",fs),Tn(Tt,"touchstart",fs),zc(Tn,Et,"pointerdown,touchstart,mousedown",a0),zc(Tn,Et,"pointerup,touchend,mouseup",l0),ud=De.utils.checkPrefix("transform"),Kc.push(ud),Go=Vn(),jc=De.delayedCall(.2,eo).pause(),Wo=[Et,"visibilitychange",function(){var u=ut.innerWidth,f=ut.innerHeight;Et.hidden?(i0=u,s0=f):(i0!==u||s0!==f)&&ol()},Et,"DOMContentLoaded",eo,ut,"load",eo,ut,"resize",ol],kc(Tn),ct.forEach(function(u){return u.enable(0,1)}),l=0;l<ot.length;l+=3)Vc(wn,ot[l],ot[l+1]),Vc(wn,ot[l],ot[l+2])}else if(Et){var c=function u(){s.enable(),Et.removeEventListener("DOMContentLoaded",u)};Et.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(rd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Fc)||(Fc=i)&&setInterval(h0,i),"ignoreMobileResize"in n&&(hd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(kc(wn)||kc(Tn,n.autoRefreshEvents||"none"),M0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=ei(n),o=ot.indexOf(r),a=so(r);~o&&ot.splice(o,a?6:2),i&&(a?ji.unshift(ut,i,Tt,i,Pi,i):ji.unshift(r,i))},s.clearMatchMedia=function(n){ct.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Ci(n)?ei(n):n).getBoundingClientRect(),a=o[r?to:no]*i||0;return r?o.right-a>0&&o.left+a<ut.innerWidth:o.bottom-a>0&&o.top+a<ut.innerHeight},s.positionInViewport=function(n,i,r){Ci(n)&&(n=ei(n));var o=n.getBoundingClientRect(),a=o[r?to:no],l=i==null?a/2:i in eu?eu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ut.innerWidth:(o.top+l)/ut.innerHeight},s.killAll=function(n){if(ct.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=ro.killAll||[];ro={},i.forEach(function(r){return r()})}},s})();st.version="3.15.1";st.saveStyles=function(s){return s?dl(s).forEach(function(e){if(e&&e.style){var t=Ri.indexOf(e);t>=0&&Ri.splice(t,5),Ri.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),De.core.getCache(e),fd())}}):Ri};st.revert=function(s,e){return wd(!s,e)};st.create=function(s,e){return new st(s,e)};st.refresh=function(s){return s?ol(!0):(Go||st.register())&&eo(!0)};st.update=function(s){return++ot.cache&&Fs(s===!0?2:0)};st.clearScrollMemory=N0;st.maxScroll=function(s,e){return ds(s,e?kn:an)};st.getScrollFunc=function(s,e){return Ns(ei(s),e?kn:an)};st.getById=function(s){return pd[s]};st.getAll=function(){return ct.filter(function(s){return s.vars.id!=="ScrollSmoother"})};st.isScrolling=function(){return!!Vi};st.snapDirectional=bd;st.addEventListener=function(s,e){var t=ro[s]||(ro[s]=[]);~t.indexOf(e)||t.push(e)};st.removeEventListener=function(s,e){var t=ro[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};st.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var f=[],h=[],d=De.delayedCall(i,function(){u(f,h),f=[],h=[]}).pause();return function(p){f.length||d.restart(!0),f.push(p.trigger),h.push(p),r<=f.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Hn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Hn(r)&&(r=r(),Tn(st,"refresh",function(){return r=e.batchMax()})),dl(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(st.create(c))}),t};var _0=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},cd=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Qt.isTouch?" pinch-zoom":""):"none",e===Pi&&s(Tt,t)},qc={auto:1,scroll:1},Av=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||De.core.getCache(r),a=Vn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Tt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(qc[(l=zi(r)).overflowY]||qc[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!so(r)&&(qc[(l=zi(r)).overflowY]||qc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},F0=function(e,t,n,i){return Qt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&Av,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Tn(Et,Qt.eventTypes[0],y0,!1,!0)},onDisable:function(){return wn(Et,Qt.eventTypes[0],y0,!0)}})},Ev=/(input|label|select|textarea)/i,x0,y0=function(e){var t=Ev.test(e.target.tagName);(t||x0)&&(e._gsapAllow=!0,x0=t)},Rv=function(e){Qr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=ei(e.target)||Pi,u=De.core.globals().ScrollSmoother,f=u&&u.get(),h=vr&&(e.content&&ei(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=Ns(c,an),p=Ns(c,kn),_=1,m=(Qt.isTouch&&ut.visualViewport?ut.visualViewport.scale*ut.visualViewport.width:ut.outerWidth)/ut.innerWidth,x=0,v=Hn(i)?function(){return i(a)}:function(){return i||2.8},S,M,w=F0(c,e.type,!0,r),b=function(){return M=!1},g=fs,y=fs,A=function(){l=ds(c,an),y=al(vr?1:0,l),n&&(g=al(0,ds(c,kn))),S=io},T=function(){h._gsap.y=sl(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},L=function(){if(M){requestAnimationFrame(b);var O=sl(a.deltaY/2),U=y(d.v-O);if(h&&U!==d.v+d.offset){d.offset=U-d.v;var E=sl((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+E+", 0, 1)",h._gsap.y=E+"px",d.cacheID=ot.cache,Fs()}return!0}d.offset&&T(),M=!0},D,N,I,B,V=function(){A(),D.isActive()&&D.vars.scrollY>l&&(d()>l?D.progress(1)&&d(l):D.resetTo("scrollY",l))};return h&&De.set(h,{y:"+=0"}),e.ignoreCheck=function(k){return vr&&k.type==="touchmove"&&L(k)||_>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){M=!1;var k=_;_=sl((ut.visualViewport&&ut.visualViewport.scale||1)/m),D.pause(),k!==_&&cd(c,_>1.01?!0:n?!1:"x"),N=p(),I=d(),A(),S=io},e.onRelease=e.onGestureStart=function(k,O){if(d.offset&&T(),!O)B.restart(!0);else{ot.cache++;var U=v(),E,J;n&&(E=p(),J=E+U*.05*-k.velocityX/.227,U*=_0(p,E,J,ds(c,kn)),D.vars.scrollX=g(J)),E=d(),J=E+U*.05*-k.velocityY/.227,U*=_0(d,E,J,ds(c,an)),D.vars.scrollY=y(J),D.invalidate().duration(U).play(.01),(vr&&D.vars.scrollY>=l||E>=l-1)&&De.to({},{onUpdate:V,duration:U})}o&&o(k)},e.onWheel=function(){D._ts&&D.pause(),Vn()-x>1e3&&(S=0,x=Vn())},e.onChange=function(k,O,U,E,J){if(io!==S&&A(),O&&n&&p(g(E[2]===O?N+(k.startX-k.x):p()+O-E[1])),U){d.offset&&T();var ae=J[2]===U,Te=ae?I+k.startY-k.y:d()+U-J[1],z=y(Te);ae&&Te!==z&&(I+=z-Te),d(z)}(U||O)&&Fs()},e.onEnable=function(){cd(c,n?!1:"x"),st.addEventListener("refresh",V),Tn(ut,"resize",V),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),w.enable()},e.onDisable=function(){cd(c,!0),wn(ut,"resize",V),st.removeEventListener("refresh",V),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new Qt(e),a.iOS=vr,vr&&!d()&&d(1),vr&&De.ticker.add(fs),B=a._dc,D=De.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:U0(d,d(),function(){return D.pause()})},onUpdate:Fs,onComplete:B.vars.onComplete}),a};st.sort=function(s){if(Hn(s))return ct.sort(s);var e=ut.pageYOffset||0;return st.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+ut.innerHeight}),ct.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};st.observe=function(s){return new Qt(s)};st.normalizeScroll=function(s){if(typeof s>"u")return ti;if(s===!0&&ti)return ti.enable();if(s===!1){ti&&ti.kill(),ti=s;return}var e=s instanceof Qt?s:Rv(s);return ti&&ti.target===e.target&&ti.kill(),so(e.target)&&(ti=e),e};st.core={_getVelocityProp:Uc,_inputObserver:F0,_scrollers:ot,_proxies:ji,bridge:{ss:function(){Vi||oo("scrollStart"),Vi=Vn()},ref:function(){return zn}}};T0()&&De.registerPlugin(st);var E_=0,cp=1,R_=2;var yo=1,C_=2,Ta=3,vs=0,ai=1,Yn=2,nr=0,Aa=1,up=2,hp=3,fp=4,P_=5;var vo=100,I_=101,L_=102,D_=103,N_=104,O_=200,U_=201,F_=202,B_=203,dp=204,pp=205,k_=206,z_=207,V_=208,H_=209,G_=210,W_=211,X_=212,q_=213,Y_=214,Nu=0,Ou=1,Uu=2,ca=3,Fu=4,Bu=5,ku=6,zu=7,mp=0,$_=1,Z_=2,Ms=0,gp=1,_p=2,xp=3,yp=4,vp=5,Mp=6,$l=7,Jd="attached",K_="detached",Sp=300,ir=301,Or=302,Zl=303,Kl=304,Er=1e3,Gi=1001,ua=1002,Ft=1003,Ea=1004;var Jl=1005;var vn=1006,rh=1007;var Ss=1008;var Mi=1009,bp=1010,wp=1011,Ra=1012,oh=1013,rs=1014,li=1015,os=1016,ah=1017,lh=1018,Mo=1020,Tp=35902,Ap=35899,Ep=1021,Rp=1022,Yi=1023,_s=1026,bs=1027,ch=1028,uh=1029,Ur=1030,hh=1031;var fh=1033,jl=33776,Ql=33777,ec=33778,tc=33779,dh=35840,ph=35841,mh=35842,gh=35843,_h=36196,xh=37492,yh=37496,vh=37488,Mh=37489,nc=37490,Sh=37491,bh=37808,wh=37809,Th=37810,Ah=37811,Eh=37812,Rh=37813,Ch=37814,Ph=37815,Ih=37816,Lh=37817,Dh=37818,Nh=37819,Oh=37820,Uh=37821,Fh=36492,Bh=36494,kh=36495,zh=36283,Vh=36284,ic=36285,Hh=36286;var fo=2300,po=2301,Lu=2302,jd=2303,Qd=2400,ep=2401,tp=2402,J_=2500;var Cp=0,sc=1,Ca=2,j_=3200;var Gh=0,Q_=1,sr="",qt="srgb",Ln="srgb-linear",El="linear",At="srgb";var Du=7680;var ex=519,tx=512,nx=513,ix=514,Pp=515,sx=516,rx=517,Ip=518,Lp=519,Dp=35044;var Np="300 es",Wi=2e3,ha=2001;function Cv(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Pv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pv.Float16Array=Float16Array);function Iv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ox(){let s=fa("canvas");return s.style.display="block",s}var B0={},da=null;function Rl(...s){let e="THREE."+s.shift();da?da("log",e,...s):console.log(e,...s)}function ax(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ze(...s){s=ax(s);let e="THREE."+s.shift();if(da)da("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ye(...s){s=ax(s);let e="THREE."+s.shift();if(da)da("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Xi(...s){let e=s.join(" ");e in B0||(B0[e]=!0,ze(...s))}function lx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cx={[Nu]:Nu,[Uu]:ku,[Fu]:Fu,[ca]:Bu,[Ou]:Ou,[ku]:Uu,[zu]:zu,[Bu]:ca},xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],k0=1234567,Tl=Math.PI/180,mo=180/Math.PI;function ws(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function mt(s,e,t){return Math.max(e,Math.min(t,s))}function Op(s,e){return(s%e+e)%e}function Lv(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dv(s,e,t){return s!==e?(t-s)/(e-s):0}function Al(s,e,t){return(1-t)*s+t*e}function Nv(s,e,t,n){return Al(s,e,1-Math.exp(-t*n))}function Ov(s,e=1){return e-Math.abs(Op(s,e*2)-e)}function Uv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function kv(s,e){return s+Math.random()*(e-s)}function zv(s){return s*(.5-Math.random())}function Vv(s){s!==void 0&&(k0=s);let e=k0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hv(s){return s*Tl}function Gv(s){return s*mo}function Wv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Xv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function rc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function qv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*f,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*f,a*c);break;case"ZXZ":s.set(l*f,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Fp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Xh={DEG2RAD:Tl,RAD2DEG:mo,generateUUID:ws,clamp:mt,euclideanModulo:Op,mapLinear:Lv,inverseLerp:Dv,lerp:Al,damp:Nv,pingpong:Ov,smoothstep:Uv,smootherstep:Fv,randInt:Bv,randFloat:kv,randFloatSpread:zv,seededRandom:Vv,degToRad:Hv,radToDeg:Gv,isPowerOfTwo:Wv,ceilPowerOfTwo:Xv,floorPowerOfTwo:rc,setQuaternionFromProperEuler:qv,normalize:Fp,denormalize:Up},Hp=class Hp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hp.prototype.isVector2=!0;var Qe=Hp,Di=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);x=Math.sin(x*v)/S,a=Math.sin(a*v)/S,l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+_*a}else{l=l*x+h*a,c=c*x+d*a,u=u*x+p*a,f=f*x+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gp=class Gp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gp.prototype.isVector3=!0;var q=Gp,Td=new q,z0=new Di,Wp=class Wp{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=i[0],m=i[3],x=i[6],v=i[1],S=i[4],M=i[7],w=i[2],b=i[5],g=i[8];return r[0]=o*_+a*v+l*w,r[3]=o*m+a*S+l*b,r[6]=o*x+a*M+l*g,r[1]=c*_+u*v+f*w,r[4]=c*m+u*S+f*b,r[7]=c*x+u*M+f*g,r[2]=h*_+d*v+p*w,r[5]=h*m+d*S+p*b,r[8]=h*x+d*M+p*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ad.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ad.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ad.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wp.prototype.isMatrix3=!0;var je=Wp,Ad=new je,V0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yv(){let s={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===At&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(i.r=la(i.r),i.g=la(i.g),i.b=la(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===sr?El:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ln]:{primaries:e,whitePoint:n,transfer:El,toXYZ:V0,fromXYZ:H0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:V0,fromXYZ:H0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),s}var rt=Yv();function Ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function la(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var $o,Vu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$o===void 0&&($o=fa("canvas")),$o.width=e.width,$o.height=e.height;let i=$o.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$o}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ws(t[n]/255)*255):t[n]=Ws(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$v=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ed(i[o].image)):r.push(Ed(i[o]))}else r=Ed(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ed(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Zv=0,Rd=new q,En=class s extends xs{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Gi,i=Gi,r=vn,o=Ss,a=Yi,l=Mi,c=s.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=ws(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Sp;En.DEFAULT_ANISOTROPY=1;var Xp=class Xp{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,w=(x+1)/2,b=(u+h)/4,g=(f+_)/4,y=(p+m)/4;return S>M&&S>w?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=b/n,r=g/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=y/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=g/r,i=y/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xp.prototype.isVector4=!0;var xt=Xp,Hu=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new En({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Hu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cl=class extends En{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gu=class extends En{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var sh=class sh{constructor(e,t,n,i,r,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,_,m)}set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Zo.setFromMatrixColumn(e,0).length(),r=1/Zo.setFromMatrixColumn(e,1).length(),o=1/Zo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kv,e,Jv)}lookAt(e,t,n){let i=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Sr.crossVectors(n,Ii),Sr.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Sr.crossVectors(n,Ii)),Sr.normalize(),nu.crossVectors(Ii,Sr),i[0]=Sr.x,i[4]=nu.x,i[8]=Ii.x,i[1]=Sr.y,i[5]=nu.y,i[9]=Ii.y,i[2]=Sr.z,i[6]=nu.z,i[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],v=n[3],S=n[7],M=n[11],w=n[15],b=i[0],g=i[4],y=i[8],A=i[12],T=i[1],L=i[5],D=i[9],N=i[13],I=i[2],B=i[6],V=i[10],k=i[14],O=i[3],U=i[7],E=i[11],J=i[15];return r[0]=o*b+a*T+l*I+c*O,r[4]=o*g+a*L+l*B+c*U,r[8]=o*y+a*D+l*V+c*E,r[12]=o*A+a*N+l*k+c*J,r[1]=u*b+f*T+h*I+d*O,r[5]=u*g+f*L+h*B+d*U,r[9]=u*y+f*D+h*V+d*E,r[13]=u*A+f*N+h*k+d*J,r[2]=p*b+_*T+m*I+x*O,r[6]=p*g+_*L+m*B+x*U,r[10]=p*y+_*D+m*V+x*E,r[14]=p*A+_*N+m*k+x*J,r[3]=v*b+S*T+M*I+w*O,r[7]=v*g+S*L+M*B+w*U,r[11]=v*y+S*D+M*V+w*E,r[15]=v*A+S*N+M*k+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],x=e[15],v=l*d-c*h,S=a*d-c*f,M=a*h-l*f,w=o*d-c*u,b=o*h-l*u,g=o*f-a*u;return t*(_*v-m*S+x*M)-n*(p*v-m*w+x*b)+i*(p*S-_*w+x*g)-r*(p*M-_*b+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],x=e[15],v=t*a-n*o,S=t*l-i*o,M=t*c-r*o,w=n*l-i*a,b=n*c-r*a,g=i*c-r*l,y=u*_-f*p,A=u*m-h*p,T=u*x-d*p,L=f*m-h*_,D=f*x-d*_,N=h*x-d*m,I=v*N-S*D+M*L+w*T-b*A+g*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(a*N-l*D+c*L)*B,e[1]=(i*D-n*N-r*L)*B,e[2]=(_*g-m*b+x*w)*B,e[3]=(h*b-f*g-d*w)*B,e[4]=(l*T-o*N-c*A)*B,e[5]=(t*N-i*T+r*A)*B,e[6]=(m*M-p*g-x*S)*B,e[7]=(u*g-h*M+d*S)*B,e[8]=(o*D-a*T+c*y)*B,e[9]=(n*T-t*D-r*y)*B,e[10]=(p*b-_*M+x*v)*B,e[11]=(f*M-u*b-d*v)*B,e[12]=(a*A-o*L-l*y)*B,e[13]=(t*L-n*A+i*y)*B,e[14]=(_*S-p*w-m*v)*B,e[15]=(u*w-f*S+h*v)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,_=o*u,m=o*f,x=a*f,v=l*c,S=l*u,M=l*f,w=n.x,b=n.y,g=n.z;return i[0]=(1-(_+x))*w,i[1]=(d+M)*w,i[2]=(p-S)*w,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(h+x))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+S)*g,i[9]=(m-v)*g,i[10]=(1-(h+_))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zo.set(i[0],i[1],i[2]).length(),a=Zo.set(i[4],i[5],i[6]).length(),l=Zo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Qi.copy(this);let c=1/o,u=1/a,f=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=u,Qi.elements[5]*=u,Qi.elements[6]*=u,Qi.elements[8]*=f,Qi.elements[9]*=f,Qi.elements[10]*=f,t.setFromRotationMatrix(Qi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Wi,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Wi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ha)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Wi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Wi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ha)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};sh.prototype.isMatrix4=!0;var et=sh,Zo=new q,Qi=new et,Kv=new q(0,0,0),Jv=new q(1,1,1),Sr=new q,nu=new q,Ii=new q,G0=new et,W0=new Di,Xs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return G0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return W0.setFromEuler(this),this.setFromQuaternion(W0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jv=0,X0=new q,Ko=new Di,Bs=new et,iu=new q,ml=new q,Qv=new q,eM=new Di,q0=new q(1,0,0),Y0=new q(0,1,0),$0=new q(0,0,1),Z0={type:"added"},tM={type:"removed"},Jo={type:"childadded",child:null},Cd={type:"childremoved",child:null},Pd=!0,Id=!0,sn=class s extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new q,t=new Xs,n=new Di,i=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new je}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Pd,this.matrixWorldAutoUpdate=Id,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.multiply(Ko),this}rotateOnWorldAxis(e,t){return Ko.setFromAxisAngle(e,t),this.quaternion.premultiply(Ko),this}rotateX(e){return this.rotateOnAxis(q0,e)}rotateY(e){return this.rotateOnAxis(Y0,e)}rotateZ(e){return this.rotateOnAxis($0,e)}translateOnAxis(e,t){return X0.copy(e).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(q0,e)}translateY(e){return this.translateOnAxis(Y0,e)}translateZ(e){return this.translateOnAxis($0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?iu.copy(e):iu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bs.lookAt(ml,iu,this.up):Bs.lookAt(iu,ml,this.up),this.quaternion.setFromRotationMatrix(Bs),i&&(Bs.extractRotation(i.matrixWorld),Ko.setFromRotationMatrix(Bs),this.quaternion.premultiply(Ko.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Z0),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tM),Cd.child=e,this.dispatchEvent(Cd),Cd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Z0),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,Qv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,eM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Id}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Id=e}};sn.DEFAULT_UP=new q(0,1,0);var Xn=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nM={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nM)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ux={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Ld(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Op(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ld(o,r,e+1/3),this.g=Ld(o,r,e),this.b=Ld(o,r,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=ux[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return rt.workingToColorSpace(Wn.copy(this),e),Math.round(mt(Wn.r*255,0,255))*65536+Math.round(mt(Wn.g*255,0,255))*256+Math.round(mt(Wn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,i=Wn.g,r=Wn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=qt){rt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,i=Wn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(ao),es.s===0&&(es.h=ao.h),ao.s===0&&(ao.h=es.h);let n=Al(es.h,ao.h,t),i=Al(es.s,ao.s,t),r=Al(es.l,ao.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ke;ke.NAMES=ux;var Il=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xs,this.environmentIntensity=1,this.environmentRotation=new Xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=new q,ks=new q,Dd=new q,zs=new q,jo=new q,Qo=new q,K0=new q,Nd=new q,Od=new q,Ud=new q,Fd=new xt,Bd=new xt,kd=new xt,Ll=class s{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ts.subVectors(e,t),i.cross(ts);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ts.subVectors(i,t),ks.subVectors(n,t),Dd.subVectors(e,t);let o=ts.dot(ts),a=ts.dot(ks),l=ts.dot(Dd),c=ks.dot(ks),u=ks.dot(Dd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zs.x),l.addScaledVector(o,zs.y),l.addScaledVector(a,zs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Fd.setScalar(0),Bd.setScalar(0),kd.setScalar(0),Fd.fromBufferAttribute(e,t),Bd.fromBufferAttribute(e,n),kd.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Fd,r.x),o.addScaledVector(Bd,r.y),o.addScaledVector(kd,r.z),o}static isFrontFacing(e,t,n,i){return ts.subVectors(n,t),ks.subVectors(e,t),ts.cross(ks).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ts.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),ts.cross(ks).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;jo.subVectors(i,n),Qo.subVectors(r,n),Nd.subVectors(e,n);let l=jo.dot(Nd),c=Qo.dot(Nd);if(l<=0&&c<=0)return t.copy(n);Od.subVectors(e,i);let u=jo.dot(Od),f=Qo.dot(Od);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(jo,o);Ud.subVectors(e,r);let d=jo.dot(Ud),p=Qo.dot(Ud);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Qo,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return K0.subVectors(r,i),a=(f-u)/(f-u+(d-p)),t.copy(i).addScaledVector(K0,a);let x=1/(m+_+h);return o=_*x,a=h*x,t.copy(n).addScaledVector(jo,o).addScaledVector(Qo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ns.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ns.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ns.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ns):ns.fromBufferAttribute(r,o),ns.applyMatrix4(e.matrixWorld),this.expandByPoint(ns);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),su.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),su.copy(n.boundingBox)),su.applyMatrix4(e.matrixWorld),this.union(su)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ns),ns.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gl),ru.subVectors(this.max,gl),ea.subVectors(e.a,gl),ta.subVectors(e.b,gl),na.subVectors(e.c,gl),!zd(iM,ea,ta,na,ru)))return!1;br.subVectors(ta,ea),wr.subVectors(na,ta),lo.subVectors(ea,na);let t=[0,-br.z,br.y,0,-wr.z,wr.y,0,-lo.z,lo.y,br.z,0,-br.x,wr.z,0,-wr.x,lo.z,0,-lo.x,-br.y,br.x,0,-wr.y,wr.x,0,-lo.y,lo.x,0];return zd(t,ea,ta,na,ru)?(ou.crossVectors(br,wr),t=[ou.x,ou.y,ou.z],zd(t,ea,ta,na,ru)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ns).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ns).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vs=[new q,new q,new q,new q,new q,new q,new q,new q],ns=new q,su=new ri,ea=new q,ta=new q,na=new q,br=new q,wr=new q,lo=new q,gl=new q,ru=new q,ou=new q,co=new q,iM=[1,0,0,0,1,0,0,0,1];function zd(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){co.fromArray(s,r);let a=i.x*Math.abs(co.x)+i.y*Math.abs(co.y)+i.z*Math.abs(co.z),l=e.dot(co),c=t.dot(co),u=n.dot(co);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var cn=new q,au=new Qe,sM=0,Ut=class extends xs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dp,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)au.fromBufferAttribute(this,t),au.applyMatrix3(e),this.setXY(t,au.x,au.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.array)}};var ga=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var An=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},rM=new ri,_l=new q,Vd=new q,gi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rM.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_l.subVectors(e,this.center);let t=_l.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_l,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_l.copy(e.center).add(Vd)),this.expandByPoint(_l.copy(e.center).sub(Vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oM=0,Hi=new et,Hd=new sn,ia=new q,Li=new ri,xl=new ri,ps=new q,lu=new q,cu=new q,un=class s extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cv(e)?_a:ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,n){return Hi.makeTranslation(e,t,n),this.applyMatrix4(Hi),this}scale(e,t,n){return Hi.makeScale(e,t,n),this.applyMatrix4(Hi),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new An(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(lu.addVectors(this.boundingBox.min,Li.min),cu.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(lu),this.boundingBox.expandByPoint(cu)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xl.setFromBufferAttribute(a),this.morphTargetsRelative?(lu.addVectors(Li.min,xl.min),cu.addVectors(Li.max,xl.max),Li.expandByPoint(lu),Li.expandByPoint(cu)):(Li.expandByPoint(xl.min),Li.expandByPoint(xl.max))}Li.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)ps.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ps));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ps.fromBufferAttribute(a,c),l&&(ia.fromBufferAttribute(e,c),ps.add(ia)),i=Math.max(i,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new q,l[A]=new q;let u=new q,f=new q,h=new q,d=new Qe,p=new Qe,_=new Qe,m=new q,x=new q;function v(A,T,L){c[A]=c[T]=c[L]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,L),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(D),x.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),a[A].add(m),a[T].add(m),a[L].add(m),l[A].add(x),l[T].add(x),l[L].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,T=S.length;A<T;++A){let L=S[A],D=L.start,N=L.count;for(let I=D,B=Math.min(e.count,D+N);I<B;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new q,w=new q,b=new q,g=new q;function y(A){b.fromBufferAttribute(i,A),g.copy(b);let T=a[A];M.copy(T),M.sub(b.multiplyScalar(b.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),w.crossVectors(g,T);let D=w.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,D)}for(let A=0,T=n.count;A<T;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ps.fromBufferAttribute(e,t),ps.normalize(),e.setXYZ(t,ps.x,ps.y,ps.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let x=0;x<u;x++)h[p++]=c[d++]}return new Ut(h,u,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dp,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=J0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=J0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function J0(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ws()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var si=new q,Pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Wh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.data.array)}},Gd=new q,aM=new q,lM=new je,is=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gd.subVectors(n,t).cross(aM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Gd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lM.getNormalMatrix(e),i=this.coplanarPoint(Gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cM=0,_i=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=Aa,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dp,this.blendDst=pp,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ex,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Du,this.stencilZFail=Du,this.stencilZPass=Du,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new is().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hs=new q,Wd=new q,uu=new q,hu=new q,go=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hs.copy(this.origin).addScaledVector(this.direction,t),Hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wd.copy(e).add(t).multiplyScalar(.5),uu.copy(t).sub(e).normalize(),hu.copy(this.origin).sub(Wd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(uu),a=hu.dot(this.direction),l=-hu.dot(uu),c=hu.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Wd).addScaledVector(uu,h),d}intersectSphere(e,t){if(e.radius<0)return null;Hs.subVectors(e.center,this.origin);let n=Hs.dot(this.direction),i=Hs.dot(Hs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hs)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(u),g,y,A,T,L,D,N,I,B,V,k,O;if(M>=w&&M>=b?(A=l,D=f,B=p,O=x,l>=0?(g=c,y=u,T=h,L=d,N=_,I=m,V=v,k=S):(g=u,y=c,T=d,L=h,N=m,I=_,V=S,k=v)):w>=b?(A=c,D=h,B=_,O=v,c>=0?(g=u,y=l,T=d,L=f,N=m,I=p,V=S,k=x):(g=l,y=u,T=f,L=d,N=p,I=m,V=x,k=S)):(A=u,D=d,B=m,O=S,u>=0?(g=l,y=c,T=f,L=h,N=p,I=_,V=x,k=v):(g=c,y=l,T=h,L=f,N=_,I=p,V=v,k=x)),A===0)return null;let U=g/A,E=y/A,J=1/A,ae=T-U*D,Te=L-E*D,z=N-U*B,$=I-E*B,Q=V-U*O,ce=k-E*O,te=Q*$-ce*z,de=ae*ce-Te*Q,Fe=z*Te-$*ae;if(i){if(te<0||de<0||Fe<0)return null}else if((te<0||de<0||Fe<0)&&(te>0||de>0||Fe>0))return null;let pe=te+de+Fe;if(pe===0)return null;let ye=J*(te*D+de*B+Fe*O);return(pe>0?ye<0:ye>0)?null:this.at(ye/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},j0=new et,uo=new go,fu=new gi,Q0=new q,du=new q,pu=new q,mu=new q,e_=new q,t_=new q,n_=new q,gu=new Qe,_u=new Qe,xu=new Qe,Xd=new xt,yu=new xt,i_=new q,vu=new q,en=class extends sn{constructor(e=new un,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){yu.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Xd.fromBufferAttribute(o[c],t),a?yu.addScaledVector(Xd,f):yu.addScaledVector(Xd.sub(n),f))}n.add(yu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fu.copy(n.boundingSphere),fu.applyMatrix4(r),uo.copy(e.ray).recast(e.near),!(fu.containsPoint(uo.origin)===!1&&(uo.intersectSphere(fu,Q0)===null||uo.origin.distanceToSquared(Q0)>(e.far-e.near)**2))&&(j0.copy(r).invert(),uo.copy(e.ray).applyMatrix4(j0),!(n.boundingBox!==null&&uo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,uo)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=S;M<w;M+=3){let b=a.getX(M),g=a.getX(M+1),y=a.getX(M+2);i=Mu(this,x,e,n,c,u,f,b,g,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let v=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);i=Mu(this,o,e,n,c,u,f,v,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,w=S;M<w;M+=3){let b=M,g=M+1,y=M+2;i=Mu(this,x,e,n,c,u,f,b,g,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let v=m,S=m+1,M=m+2;i=Mu(this,o,e,n,c,u,f,v,S,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function uM(s,e,t,n,i,r,o,a){let l;if(e.side===ai?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===vs,a),l===null)return null;vu.copy(a),vu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vu);return c<t.near||c>t.far?null:{distance:c,point:vu.clone(),object:s}}function Mu(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,du),s.getVertexAttribute("position",l,pu),s.getVertexAttribute("position",c,mu);let u=uM(s,e,t,n,du,pu,mu,i_);if(u){let f=new q;Ll.getBarycoord(i_,du,pu,mu,f),i&&(s.getVertexAttribute("uv",a,gu),s.getVertexAttribute("uv",l,_u),s.getVertexAttribute("uv",c,xu),u.uv=new Qe().addScaledVector(gu,f.x).addScaledVector(_u,f.y).addScaledVector(xu,f.z)),r&&(s.getVertexAttribute("uv1",a,gu),s.getVertexAttribute("uv1",l,_u),s.getVertexAttribute("uv1",c,xu),u.uv1=new Qe().addScaledVector(gu,f.x).addScaledVector(_u,f.y).addScaledVector(xu,f.z)),o&&(s.getVertexAttribute("normal",a,e_),s.getVertexAttribute("normal",l,t_),s.getVertexAttribute("normal",c,n_),u.normal=new q().addScaledVector(e_,f.x).addScaledVector(t_,f.y).addScaledVector(n_,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new q,materialIndex:0};Ll.getNormal(du,pu,mu,h.normal),u.face=h,u.barycoord=f}return u}var yl=new xt,s_=new xt,r_=new xt,o_=new xt,vl=new xt,Su=new q,qd=new gi,a_=new et,Yd=new go,Dl=class extends en{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jd,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Su),this.boundingBox.expandByPoint(Su)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Su),this.boundingSphere.expandByPoint(Su)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qd.copy(this.boundingSphere),qd.applyMatrix4(i),e.ray.intersectsSphere(qd)!==!1&&(a_.copy(i).invert(),Yd.copy(e.ray).applyMatrix4(a_),!(this.boundingBox!==null&&Yd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(vl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,vl),n.x=vl.x,n.y=vl.y,n.z=vl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===K_?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;s_.fromBufferAttribute(i.attributes.skinIndex,e),r_.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(yl.copy(t),t.set(0,0,0,0)):(yl.set(t.x,t.y,t.z,1),t.set(0,0,0)),yl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=r_.getComponent(r);if(o!==0){let a=s_.getComponent(r);o_.copy(yl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(o_,o)}}return t.isVector4&&(t.w=yl.w),t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ya=class extends En{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ft,u=Ft,f,h){super(null,o,a,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},l_=new et,hM=new et,Nl=class s{constructor(e=[],t=[]){this.uuid=ws(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:hM;l_.multiplyMatrices(a,t[r]),l_.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ya(t,e,e,Yi,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(ze("Skeleton: No bone found with UUID:",r),o=new xa),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ss=class extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new et,c_=new et,bu=[],u_=new ri,fM=new et,Ml=new en,Sl=new gi,_o=class extends en{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),u_.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(u_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),Sl.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(Sl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sl.copy(this.boundingSphere),Sl.applyMatrix4(n),e.ray.intersectsSphere(Sl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,sa),c_.multiplyMatrices(n,sa),Ml.matrixWorld=c_,Ml.raycast(e,bu);for(let o=0,a=bu.length;o<a;o++){let l=bu[o];l.instanceId=r,l.object=this,t.push(l)}bu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(i*this.count),i,this.count,ch,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ho=new gi,dM=new Qe(.5,.5),wu=new q,Ir=class{constructor(e=new is,t=new is,n=new is,i=new is,r=new is,o=new is){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],v=r[12],S=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-o,d-u,x-p,w-v).normalize(),i[1].setComponents(c+o,d+u,x+p,w+v).normalize(),i[2].setComponents(c+a,d+f,x+_,w+S).normalize(),i[3].setComponents(c-a,d-f,x-_,w-S).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,d-h,x-m,w-M).normalize();else if(i[4].setComponents(c-l,d-h,x-m,w-M).normalize(),t===Wi)i[5].setComponents(c+l,d+h,x+m,w+M).normalize();else if(t===ha)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ho.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(e){ho.center.set(0,0,0);let t=dM.distanceTo(e.center);return ho.radius=.7071067811865476+t,ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wu.x=i.normal.x>0?e.max.x:e.min.x,wu.y=i.normal.y>0?e.max.y:e.min.y,wu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},h_=new et,Wu=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];h_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ir),n[i].setFromProjectionMatrix(h_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ir),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var va=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xu=new q,qu=new q,f_=new et,bl=new go,Tu=new gi,$d=new q,d_=new q,xo=class extends sn{constructor(e=new un,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xu.fromBufferAttribute(t,i-1),qu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xu.distanceTo(qu);e.setAttribute("lineDistance",new An(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tu.copy(n.boundingSphere),Tu.applyMatrix4(i),Tu.radius+=r,e.ray.intersectsSphere(Tu)===!1)return;f_.copy(i).invert(),bl.copy(e.ray).applyMatrix4(f_);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let x=u.getX(_),v=u.getX(_+1),S=Au(this,e,bl,l,x,v,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),x=Au(this,e,bl,l,_,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=c){let x=Au(this,e,bl,l,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Au(this,e,bl,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Au(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Xu.fromBufferAttribute(a,i),qu.fromBufferAttribute(a,r),t.distanceSqToSegment(Xu,qu,$d,d_)>n)return;$d.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($d);if(!(c<e.near||c>e.far))return{distance:c,point:d_.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var p_=new q,m_=new q,Ol=class extends xo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)p_.fromBufferAttribute(t,i),m_.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+p_.distanceTo(m_);e.setAttribute("lineDistance",new An(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ul=class extends xo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ma=class extends _i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},g_=new et,np=new go,Eu=new gi,Ru=new q,Fl=class extends sn{constructor(e=new un,t=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eu.copy(n.boundingSphere),Eu.applyMatrix4(i),Eu.radius+=r,e.ray.intersectsSphere(Eu)===!1)return;g_.copy(i).invert(),np.copy(e.ray).applyMatrix4(g_);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,_=d;p<_;p++){let m=c.getX(p);Ru.fromBufferAttribute(f,m),__(Ru,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,_=d;p<_;p++)Ru.fromBufferAttribute(f,p),__(Ru,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function __(s,e,t,n,i,r,o){let a=np.distanceSqToPoint(s);if(a<t){let l=new q;np.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Bl=class extends En{constructor(e=[],t=ir,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var qs=class extends En{constructor(e,t,n=rs,i,r,o,a=Ft,l=Ft,c,u=_s,f=1){if(u!==_s&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kl=class extends qs{constructor(e,t=rs,n=ir,i,r,o=Ft,a=Ft,l,c=_s){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zl=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ys=class s extends un{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new An(c,3)),this.setAttribute("normal",new An(u,3)),this.setAttribute("uv",new An(f,2));function p(_,m,x,v,S,M,w,b,g,y,A){let T=M/g,L=w/y,D=M/2,N=w/2,I=b/2,B=g+1,V=y+1,k=0,O=0,U=new q;for(let E=0;E<V;E++){let J=E*L-N;for(let ae=0;ae<B;ae++){let Te=ae*T-D;U[_]=Te*v,U[m]=J*S,U[x]=I,c.push(U.x,U.y,U.z),U[_]=0,U[m]=0,U[x]=b>0?1:-1,u.push(U.x,U.y,U.z),f.push(ae/g),f.push(1-E/y),k+=1}}for(let E=0;E<y;E++)for(let J=0;J<g;J++){let ae=h+J+B*E,Te=h+J+B*(E+1),z=h+(J+1)+B*(E+1),$=h+(J+1)+B*E;l.push(ae,Te,$),l.push(Te,z,$),O+=6}a.addGroup(d,O,A),d+=O,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vl=class s extends un{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,x=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new An(f,3)),this.setAttribute("normal",new An(h,3)),this.setAttribute("uv",new An(d,2));function v(){let M=new q,w=new q,b=0,g=(t-e)/n;for(let y=0;y<=r;y++){let A=[],T=y/r,L=T*(t-e)+e;for(let D=0;D<=i;D++){let N=D/i,I=N*l+a,B=Math.sin(I),V=Math.cos(I);w.x=L*B,w.y=-T*n+m,w.z=L*V,f.push(w.x,w.y,w.z),M.set(B,g,V).normalize(),h.push(M.x,M.y,M.z),d.push(N,1-T),A.push(p++)}_.push(A)}for(let y=0;y<i;y++)for(let A=0;A<r;A++){let T=_[A][y],L=_[A+1][y],D=_[A+1][y+1],N=_[A][y+1];(e>0||A!==0)&&(u.push(T,L,N),b+=3),(t>0||A!==r-1)&&(u.push(L,D,N),b+=3)}c.addGroup(x,b,0),x+=b}function S(M){let w=p,b=new Qe,g=new q,y=0,A=M===!0?e:t,T=M===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*T,0),h.push(0,T,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=i;D++){let I=D/i*l+a,B=Math.cos(I),V=Math.sin(I);g.x=A*V,g.y=m*T,g.z=A*B,f.push(g.x,g.y,g.z),h.push(0,T,0),b.x=B*.5+.5,b.y=V*.5*T+.5,d.push(b.x,b.y),p++}for(let D=0;D<i;D++){let N=w+D,I=L+D;M===!0?u.push(I,I+1,N):u.push(I+1,I,N),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lr=class s extends un{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let v=x*h-o;for(let S=0;S<c;S++){let M=S*f-r;p.push(M,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let S=v+c*x,M=v+c*(x+1),w=v+1+c*(x+1),b=v+1+c*x;d.push(S,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new An(p,3)),this.setAttribute("normal",new An(_,3)),this.setAttribute("uv",new An(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};function So(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(x_(i))i.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(x_(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function $n(s){let e={};for(let t=0;t<s.length;t++){let n=So(s[t]);for(let i in n)e[i]=n[i]}return e}function x_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function pM(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Bp(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var hx={clone:So,merge:$n},mM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mM,this.fragmentShader=gM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=pM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(i.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yu=class extends yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$s=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oi=class extends $s{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $u=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=j_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zu=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function _M(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function y_(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function xM(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ys=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ku=class extends ys{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qd,endingEnd:Qd}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ep:r=e,a=2*t-n;break;case tp:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ep:o=e,l=2*n-t;break;case tp:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,x=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let w=0;w!==a;++w)r[w]=x*o[u+w]+v*o[c+w]+S*o[l+w]+M*o[f+w];return r}},Ju=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},ju=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qu=class extends ys{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=d*h+p*2,v=f[x],S=f[x+1],M=e*h+p*2,w=u[M],b=u[M+1],g=vM(n,t,v,w,i);r[p]=fx(g,_,S,b,m)}return r}};function fx(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function yM(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function vM(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=fx(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=yM(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wl(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case Lu:t=this.InterpolantFactoryMethodSmooth;break;case jd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return Lu;case this.InterpolantFactoryMethodBezier:return jd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wl(this.settings)&&(v_(this.settings.inTangents,e),v_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wl(this.settings)&&(M_(this.settings.inTangents,e),M_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ye("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Iv(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function v_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function M_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=po;var Zs=class extends vi{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=fo;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}};Hl.prototype.ValueTypeName="color";var Ks=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}};Ks.prototype.ValueTypeName="number";var eh=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Di.slerpFlat(r,0,o,c-a,o,c,l);return r}},Js=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}};Js.prototype.ValueTypeName="quaternion";Js.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends vi{constructor(e,t,n){super(e,t,n)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=fo;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}};Dr.prototype.ValueTypeName="vector";var Gl=class{constructor(e="",t=-1,n=[],i=J_){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ws(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(SM(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(vi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=_M(l);l=y_(l,1,u),c=y_(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ks(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function MM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ks;case"vector":case"vector2":case"vector3":case"vector4":return Dr;case"color":return Hl;case"quaternion":return Js;case"bool":case"boolean":return Zs;case"string":return js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function SM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=MM(s.type);if(s.times===void 0){let n=[],i=[];xM(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),wl(s.settings)&&(t.settings={inTangents:Ar(s.settings.inTangents,Float32Array),outTangents:Ar(s.settings.outTangents,Float32Array)}),t}var gs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(S_(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!S_(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function S_(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var th=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dx=new th,qi=class{constructor(e){this.manager=e!==void 0?e:dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs={},ip=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends qi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gs.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Gs[e]!==void 0){Gs[e].push({onLoad:t,onProgress:n,onError:i});return}Gs[e]=[],Gs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Gs[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,_=0,m=new ReadableStream({start(x){v();function v(){f.read().then(({done:S,value:M})=>{if(S)x.close();else{_+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let b=0,g=u.length;b<g;b++){let y=u[b];y.onProgress&&y.onProgress(w)}x.enqueue(M),v()}},S=>{x.error(S)})}}});return new Response(m)}else throw new ip(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{gs.add(`file:${e}`,c);let u=Gs[e];delete Gs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Gs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Gs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=new WeakMap,nh=class extends qi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=ra.get(o);f===void 0&&(f=[],ra.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=fa("img");function l(){u(),t&&t(this);let f=ra.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ra.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),gs.remove(`image:${e}`);let h=ra.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}ra.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gs.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Wl=class extends qi{constructor(e){super(e)}load(e,t,n,i){let r=new En,o=new nh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Sa=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Zd=new et,b_=new q,w_=new q,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;b_.setFromMatrixPosition(e.matrixWorld),t.position.copy(b_),w_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(w_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ha||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cu=new q,Pu=new Di,ms=new q,Xl=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cu,Pu,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cu,Pu,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cu,Pu,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cu,Pu,ms.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Tr=new q,T_=new Qe,A_=new Qe,yn=class extends Xl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,T_,A_),t.subVectors(A_,T_)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sp=class extends ba{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Nr=class extends Sa{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rp=class extends ba{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},ql=class extends Sa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},er=class extends Xl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},op=class extends ba{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new op}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kd=new WeakMap,Yl=class extends qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Kd.has(o)===!0?(i&&i(Kd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kd.set(l,c),gs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oa=-90,aa=1,wa=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new yn(oa,aa,e,t);i.layers=this.layers,this.add(i);let r=new yn(oa,aa,e,t);r.layers=this.layers,this.add(r);let o=new yn(oa,aa,e,t);o.layers=this.layers,this.add(o);let a=new yn(oa,aa,e,t);a.layers=this.layers,this.add(a);let l=new yn(oa,aa,e,t);l.layers=this.layers,this.add(l);let c=new yn(oa,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ih=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kp="\\[\\]\\.:\\/",bM=new RegExp("["+kp+"]","g"),zp="[^"+kp+"]",wM="[^"+kp.replace("\\.","")+"]",TM=/((?:WC+[\/:])*)/.source.replace("WC",zp),AM=/(WCOD+)?/.source.replace("WCOD",wM),EM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zp),RM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zp),CM=new RegExp("^"+TM+AM+EM+RM+"$"),PM=["material","materials","bones","map"],Iu=["__proto__","constructor","prototype"],ap=class{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bM,"")}static parseTrackName(e){let t=CM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);PM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Iu.includes(n)||Iu.includes(t.objectIndex)||Iu.includes(i)||Iu.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=ap;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bA=new Float32Array(1);var qp=class qp{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};qp.prototype.isMatrix2=!0;var lp=qp;function Vp(s,e,t,n){let i=IM(n);switch(t){case Ep:return s*e;case ch:return s*e/i.components*i.byteLength;case uh:return s*e/i.components*i.byteLength;case Ur:return s*e*2/i.components*i.byteLength;case hh:return s*e*2/i.components*i.byteLength;case Rp:return s*e*3/i.components*i.byteLength;case Yi:return s*e*4/i.components*i.byteLength;case fh:return s*e*4/i.components*i.byteLength;case jl:case Ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ec:case tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ph:case gh:return Math.max(s,16)*Math.max(e,8)/4;case dh:case mh:return Math.max(s,8)*Math.max(e,8)/2;case _h:case xh:case vh:case Mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yh:case nc:case Sh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fh:case Bh:case kh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zh:case Vh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ic:case Hh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function IM(s){switch(s){case Mi:case bp:return{byteLength:1,components:1};case Ra:case wp:case os:return{byteLength:2,components:1};case ah:case lh:return{byteLength:2,components:4};case rs:case oh:case li:return{byteLength:4,components:1};case Tp:case Ap:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ox(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function DM(s){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,f);else{h.sort(i);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,OM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,UM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,VM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,HM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,GM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,YM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$M=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ZM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,iS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cS="gl_FragColor = linearToOutputTexel( gl_FragColor );",uS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_S=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,MS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,TS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,AS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ES=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,IS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,LS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,DS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,US=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,GS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,WS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,KS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,QS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ib=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ob=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ab=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ab=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$b=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ew=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ow=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:NM,alphahash_pars_fragment:OM,alphamap_fragment:UM,alphamap_pars_fragment:FM,alphatest_fragment:BM,alphatest_pars_fragment:kM,aomap_fragment:zM,aomap_pars_fragment:VM,batching_pars_vertex:HM,batching_vertex:GM,begin_vertex:WM,beginnormal_vertex:XM,bsdfs:qM,iridescence_fragment:YM,bumpmap_pars_fragment:$M,clipping_planes_fragment:ZM,clipping_planes_pars_fragment:KM,clipping_planes_pars_vertex:JM,clipping_planes_vertex:jM,color_fragment:QM,color_pars_fragment:eS,color_pars_vertex:tS,color_vertex:nS,common:iS,defaultnormal_vertex:sS,displacementmap_pars_vertex:rS,displacementmap_vertex:oS,emissivemap_fragment:aS,emissivemap_pars_fragment:lS,colorspace_fragment:cS,colorspace_pars_fragment:uS,envmap_fragment:hS,envmap_common_pars_fragment:fS,envmap_pars_fragment:dS,envmap_pars_vertex:pS,envmap_physical_pars_fragment:TS,envmap_vertex:mS,fog_vertex:gS,fog_pars_vertex:_S,fog_fragment:xS,fog_pars_fragment:yS,gradientmap_pars_fragment:vS,lightmap_pars_fragment:MS,lights_lambert_fragment:SS,lights_lambert_pars_fragment:bS,lights_pars_begin:wS,lights_toon_fragment:AS,lights_toon_pars_fragment:ES,lights_phong_fragment:RS,lights_phong_pars_fragment:CS,lights_physical_fragment:PS,lights_physical_pars_fragment:IS,lights_fragment_begin:LS,lights_fragment_maps:DS,lights_fragment_end:NS,lightprobes_pars_fragment:OS,logdepthbuf_fragment:US,logdepthbuf_pars_fragment:FS,logdepthbuf_pars_vertex:BS,logdepthbuf_vertex:kS,map_fragment:zS,map_pars_fragment:VS,map_particle_fragment:HS,map_particle_pars_fragment:GS,metalnessmap_fragment:WS,metalnessmap_pars_fragment:XS,morphinstance_vertex:qS,morphcolor_vertex:YS,morphnormal_vertex:$S,morphtarget_pars_vertex:ZS,morphtarget_vertex:KS,normal_fragment_begin:JS,normal_fragment_maps:jS,normal_pars_fragment:QS,normal_pars_vertex:eb,normal_vertex:tb,normalmap_pars_fragment:nb,clearcoat_normal_fragment_begin:ib,clearcoat_normal_fragment_maps:sb,clearcoat_pars_fragment:rb,iridescence_pars_fragment:ob,opaque_fragment:ab,packing:lb,premultiplied_alpha_fragment:cb,project_vertex:ub,dithering_fragment:hb,dithering_pars_fragment:fb,roughnessmap_fragment:db,roughnessmap_pars_fragment:pb,shadowmap_pars_fragment:mb,shadowmap_pars_vertex:gb,shadowmap_vertex:_b,shadowmask_pars_fragment:xb,skinbase_vertex:yb,skinning_pars_vertex:vb,skinning_vertex:Mb,skinnormal_vertex:Sb,specularmap_fragment:bb,specularmap_pars_fragment:wb,tonemapping_fragment:Tb,tonemapping_pars_fragment:Ab,transmission_fragment:Eb,transmission_pars_fragment:Rb,uv_pars_fragment:Cb,uv_pars_vertex:Pb,uv_vertex:Ib,worldpos_vertex:Lb,background_vert:Db,background_frag:Nb,backgroundCube_vert:Ob,backgroundCube_frag:Ub,cube_vert:Fb,cube_frag:Bb,depth_vert:kb,depth_frag:zb,distance_vert:Vb,distance_frag:Hb,equirect_vert:Gb,equirect_frag:Wb,linedashed_vert:Xb,linedashed_frag:qb,meshbasic_vert:Yb,meshbasic_frag:$b,meshlambert_vert:Zb,meshlambert_frag:Kb,meshmatcap_vert:Jb,meshmatcap_frag:jb,meshnormal_vert:Qb,meshnormal_frag:ew,meshphong_vert:tw,meshphong_frag:nw,meshphysical_vert:iw,meshphysical_frag:sw,meshtoon_vert:rw,meshtoon_frag:ow,points_vert:aw,points_frag:lw,shadow_vert:cw,shadow_frag:uw,sprite_vert:hw,sprite_frag:fw},lc=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ys(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:nr});r.uniforms.tEquirect.value=t;let o=new en(i,r),a=t.minFilter;return t.minFilter===Ss&&(t.minFilter=vn),new wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},$h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wa(1,10,null),this._boxMesh=new en(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ir||e.mapping===Or?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=px(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zh(s,e,t){return new lc(s,{minFilter:Ss,generateMipmaps:e,type:os,colorSpace:Ln,depthBuffer:t})}function La(s,e,t){return new yi({name:s,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:ai,blending:nr,depthTest:!1,depthWrite:!1})}function px(s){return La(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mx(s){return La(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dw=256,gx=256,pw=512,Zp=class{constructor(e){this._cubeMapGenerator=new $h(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(rc(6/r),16),dw),a=Math.min(2*o,gx),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zh(o,!1,!1),n.texture.minFilter=vn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mw());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ir||e.mapping===Or?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rc(i),gx),pw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mw(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ie={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},As={basic:{uniforms:$n([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:$n([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:$n([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:$n([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:$n([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:$n([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:$n([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:$n([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:$n([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:$n([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:$n([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:$n([Ie.common,Ie.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:$n([Ie.lights,Ie.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};As.physical={uniforms:$n([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var qh={r:0,b:0,g:0},gw=new et,Ux=new je;Ux.set(-1,0,0,0,1,0,0,0,1);function _w(s,e,t,n,i,r){let o=new ke(0),a=i===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let g=b.mapping;(g===ir||g===Or||g===Zl||g===Kl)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=e.get(b)}return b}function m(w){let b=w.background,g=d.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(w,g));let y=w.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==y){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Zp(s)),g.renderTarget=p.fromTexture(b,y,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function x(w){let b=!1,g=_(w);g===null?S(o,a):g&&g.isColor&&(S(g,1),b=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let g=_(b);g&&g.isCubeTexture?(c===void 0&&(c=new en(new Ys(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:So(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ux),c.material.toneMapped=rt.getTransfer(g.colorSpace)!==At,(u!==g||f!==g.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,h=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new en(new Lr(2,2),new yi({name:"BackgroundMaterial",uniforms:So(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(g.colorSpace)!==At,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,h=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(qh,Bp(s)),t.buffers.color.setClear(qh.r,qh.g,qh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:v,dispose:M}}function xw(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(L,D,N,I,B){let V=!1,k=f(L,I,N,D);r!==k&&(r=k,c(r.object)),V=d(L,I,N,B),V&&p(L,I,N,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(L,D,N,I),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function u(L){return s.deleteVertexArray(L)}function f(L,D,N,I){let B=I.wireframe===!0,V=n[D.id];V===void 0&&(V={},n[D.id]=V);let k=L.isInstancedMesh===!0?L.id:0,O=V[k];O===void 0&&(O={},V[k]=O);let U=O[N.id];U===void 0&&(U={},O[N.id]=U);let E=U[B];return E===void 0&&(E=h(l()),U[B]=E),E}function h(L){let D=[],N=[],I=[];for(let B=0;B<t;B++)D[B]=0,N[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:I,object:L,attributes:{},index:null}}function d(L,D,N,I){let B=r.attributes,V=D.attributes,k=0,O=N.getAttributes();for(let U in O)if(O[U].location>=0){let J=B[U],ae=V[U];if(ae===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),J===void 0||J.attribute!==ae||ae&&J.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function p(L,D,N,I){let B={},V=D.attributes,k=0,O=N.getAttributes();for(let U in O)if(O[U].location>=0){let J=V[U];J===void 0&&(U==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),U==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let ae={};ae.attribute=J,J&&J.data&&(ae.data=J.data),B[U]=ae,k++}r.attributes=B,r.attributesNum=k,r.index=I}function _(){let L=r.newAttributes;for(let D=0,N=L.length;D<N;D++)L[D]=0}function m(L){x(L,0)}function x(L,D){let N=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;N[L]=1,I[L]===0&&(s.enableVertexAttribArray(L),I[L]=1),B[L]!==D&&(s.vertexAttribDivisor(L,D),B[L]=D)}function v(){let L=r.newAttributes,D=r.enabledAttributes;for(let N=0,I=D.length;N<I;N++)D[N]!==L[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function S(L,D,N,I,B,V,k){k===!0?s.vertexAttribIPointer(L,D,N,B,V):s.vertexAttribPointer(L,D,N,I,B,V)}function M(L,D,N,I){_();let B=I.attributes,V=N.getAttributes(),k=D.defaultAttributeValues;for(let O in V){let U=V[O];if(U.location>=0){let E=B[O];if(E===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(E=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(E=L.instanceColor)),E!==void 0){let J=E.normalized,ae=E.itemSize,Te=e.get(E);if(Te===void 0)continue;let z=Te.buffer,$=Te.type,Q=Te.bytesPerElement,ce=$===s.INT||$===s.UNSIGNED_INT||E.gpuType===oh;if(E.isInterleavedBufferAttribute){let te=E.data,de=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Fe=E.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let pe=0;pe<U.locationSize;pe++)x(U.location+pe,te.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<U.locationSize;pe++)m(U.location+pe);s.bindBuffer(s.ARRAY_BUFFER,z);for(let pe=0;pe<U.locationSize;pe++)S(U.location+pe,ae/U.locationSize,$,J,de*Q,(Fe+ae/U.locationSize*pe)*Q,ce)}else{if(E.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)x(U.location+te,E.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=E.meshPerAttribute*E.count)}else for(let te=0;te<U.locationSize;te++)m(U.location+te);s.bindBuffer(s.ARRAY_BUFFER,z);for(let te=0;te<U.locationSize;te++)S(U.location+te,ae/U.locationSize,$,J,ae*Q,ae/U.locationSize*te*Q,ce)}}else if(k!==void 0){let J=k[O];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(U.location,J);break;case 3:s.vertexAttrib3fv(U.location,J);break;case 4:s.vertexAttrib4fv(U.location,J);break;default:s.vertexAttrib1fv(U.location,J)}}}}v()}function w(){A();for(let L in n){let D=n[L];for(let N in D){let I=D[N];for(let B in I){let V=I[B];for(let k in V)u(V[k].object),delete V[k];delete I[B]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let N in D){let I=D[N];for(let B in I){let V=I[B];for(let k in V)u(V[k].object),delete V[k];delete I[B]}}delete n[L.id]}function g(L){for(let D in n){let N=n[D];for(let I in N){let B=N[I];if(B[L.id]===void 0)continue;let V=B[L.id];for(let k in V)u(V[k].object),delete V[k];delete B[L.id]}}}function y(L){for(let D in n){let N=n[D],I=L.isInstancedMesh===!0?L.id:0,B=N[I];if(B!==void 0){for(let V in B){let k=B[V];for(let O in k)u(k[O].object),delete k[O];delete B[V]}delete N[I],Object.keys(N).length===0&&delete n[D]}}}function A(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function yw(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vw(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==Yi&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let y=g===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Mi&&g!==li&&!y&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Mw(s){let e=this,t=null,n=0,i=!1,r=!1,o=new is,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,S=v*4,M=x.clippingState||null;l.value=M,M=u(p,h,S,d);for(let w=0;w!==S;++w)M[w]=t[w];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=d+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var _x=256,Sw=3,bw=20,Fx=256,Bx=16,ww=3,Tw=new q,Aw=new ke,Ia=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $h(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Tw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Aw));let m=new wa(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_x,rc(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Or?this._setSize(e.image.length===0?_x:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Zh(e,!1,!1),n=Math.log2(e)-Sw;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ew(),this._integrationMaterial=Rw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bx);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-ww)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Fx*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cw());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ew(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rw(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cw(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pw(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Zl||d===Kl)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new lc(p.height);return _.fromEquirectangularTexture(s,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Zl||d===Kl,_=d===ir||d===Or;if(p||_){let m=t.get(h),x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new Ia(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ia(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Zl?h.mapping=ir:d===Kl&&(h.mapping=Or),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Iw(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xi("WebGLRenderer: "+n+" extension not supported."),i}}}function Lw(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,S=m.count>=65535?_a:ga,M=new S(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let g=_.array;x=_.version;for(let y=0,A=0;y<v;y+=3){let T=g[y+0],L=g[y+1],D=g[y+2];w[A++]=T,w[A++]=L,w[A++]=L,w[A++]=D,w[A++]=D,w[A++]=T}}else{x=m.version;for(let g=0,y=0;g<v;g+=3){let A=g+0,T=g+1,L=g+2;w[y++]=A,w[y++]=T,w[y++]=T,w[y++]=L,w[y++]=L,w[y++]=A}}M.version=x;let b=r.get(p);b&&e.remove(b),r.set(p,M)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Dw(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Nw(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Ye("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ow(s,e,t){let n=new WeakMap,i=new xt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*w*4*f),g=new Cl(b,M,w,f);g.type=li,g.needsUpdate=!0;let y=S*4;for(let T=0;T<f;T++){let L=m[T],D=x[T],N=v[T],I=M*w*4*T;for(let B=0;B<L.count;B++){let V=B*y;d===!0&&(i.fromBufferAttribute(L,B),b[I+V+0]=i.x,b[I+V+1]=i.y,b[I+V+2]=i.z,b[I+V+3]=0),p===!0&&(i.fromBufferAttribute(D,B),b[I+V+4]=i.x,b[I+V+5]=i.y,b[I+V+6]=i.z,b[I+V+7]=0),_===!0&&(i.fromBufferAttribute(N,B),b[I+V+8]=i.x,b[I+V+9]=i.y,b[I+V+10]=i.z,b[I+V+11]=N.itemSize===4?i.w:1)}}h={count:f,texture:g,size:new Qe(M,w)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Uw(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Fw={[gp]:"LINEAR_TONE_MAPPING",[_p]:"REINHARD_TONE_MAPPING",[xp]:"CINEON_TONE_MAPPING",[yp]:"ACES_FILMIC_TONE_MAPPING",[Mp]:"AGX_TONE_MAPPING",[$l]:"NEUTRAL_TONE_MAPPING",[vp]:"CUSTOM_TONE_MAPPING"};function Bw(s,e,t,n,i,r){let o=new qn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new un;u.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new An([0,2,0,0,2,0],2));let f=new Yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new en(u,f),d=new er(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,v=null,S=[],M=!1,w=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let y=0;y<S.length;y++){let A=S[y];A.setSize&&A.setSize(b,g)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let g=o.width,y=o.height;S.length>0&&a===null&&(a=new qn(g,y,{type:os,depthBuffer:!1,stencilBuffer:!1}),l=new qn(g,y,{type:os,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&S.some(T=>T.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new qs(g,y),r===!0&&(c.format=bs,c.type=Mo)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let T=0;T<S.length;T++){let L=S[T];L.setSize&&L.setSize(g,y),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===Ms&&S.length===0)return!1;if(v=g,g!==null){let y=g.width,A=g.height;(o.width!==y||o.height!==A)&&this.setSize(y,A)}return M===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Ms,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,m=!0;let g=performance.now(),y=(g-w)/1e3;w=g;let A=o,T=a;for(let L=0;L<S.length;L++){let D=S[L];D.enabled!==!1&&(D.render(b,T,A,y),D.needsSwap!==!1&&(A=T,T=T===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},rt.getTransfer(p)===At&&(f.defines.SRGB_TRANSFER="");let L=Fw[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var kx=new En,zx=new qs(1,1),Vx=new kl(1),Hx=new Cl,Gx=new Gu,Wx=new Bl,xx=[],yx=[],vx=new Float32Array(16),Mx=new Float32Array(9),Sx=new Float32Array(4);function Da(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=xx[i];if(r===void 0&&(r=new Float32Array(i),xx[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Jh(s,e){let t=yx[e];t===void 0&&(t=new Int32Array(e),yx[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function kw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function zw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2fv(this.addr,e),Sn(t,e)}}function Vw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;s.uniform3fv(this.addr,e),Sn(t,e)}}function Hw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4fv(this.addr,e),Sn(t,e)}}function Gw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Sx.set(n),s.uniformMatrix2fv(this.addr,!1,Sx),Sn(t,n)}}function Ww(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Mx.set(n),s.uniformMatrix3fv(this.addr,!1,Mx),Sn(t,n)}}function Xw(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;vx.set(n),s.uniformMatrix4fv(this.addr,!1,vx),Sn(t,n)}}function qw(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2iv(this.addr,e),Sn(t,e)}}function $w(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3iv(this.addr,e),Sn(t,e)}}function Zw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4iv(this.addr,e),Sn(t,e)}}function Kw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;s.uniform2uiv(this.addr,e),Sn(t,e)}}function jw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;s.uniform3uiv(this.addr,e),Sn(t,e)}}function Qw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;s.uniform4uiv(this.addr,e),Sn(t,e)}}function jh(s){return s.version===0&&(s.compareFunction=Lp,s.needsUpdate=!0),s}function eT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=jh(zx):r=kx,t.setTexture2D(e||r,i)}function tT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gx,i)}function nT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jh(Vx):r=Wx,t.setTextureCube(e||r,i)}function iT(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Hx,i)}function sT(s){switch(s){case 5126:return kw;case 35664:return zw;case 35665:return Vw;case 35666:return Hw;case 35674:return Gw;case 35675:return Ww;case 35676:return Xw;case 5124:case 35670:return qw;case 35667:case 35671:return Yw;case 35668:case 35672:return $w;case 35669:case 35673:return Zw;case 5125:return Kw;case 36294:return Jw;case 36295:return jw;case 36296:return Qw;case 35678:case 36198:case 36298:case 36306:case 35682:return eT;case 35679:case 36299:case 36307:return tT;case 35680:case 36300:case 36308:case 36293:return nT;case 36289:case 36303:case 36311:case 36292:return iT}}function rT(s,e){s.uniform1fv(this.addr,e)}function oT(s,e){let t=Da(e,this.size,2);s.uniform2fv(this.addr,t)}function aT(s,e){let t=Da(e,this.size,3);s.uniform3fv(this.addr,t)}function lT(s,e){let t=Da(e,this.size,4);s.uniform4fv(this.addr,t)}function cT(s,e){let t=Da(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function uT(s,e){let t=Da(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function hT(s,e){let t=Da(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function fT(s,e){s.uniform1iv(this.addr,e)}function dT(s,e){s.uniform2iv(this.addr,e)}function pT(s,e){s.uniform3iv(this.addr,e)}function mT(s,e){s.uniform4iv(this.addr,e)}function gT(s,e){s.uniform1uiv(this.addr,e)}function _T(s,e){s.uniform2uiv(this.addr,e)}function xT(s,e){s.uniform3uiv(this.addr,e)}function yT(s,e){s.uniform4uiv(this.addr,e)}function vT(s,e,t){let n=this.cache,i=e.length,r=Jh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=jh(zx):o=kx;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function MT(s,e,t){let n=this.cache,i=e.length,r=Jh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gx,r[o])}function ST(s,e,t){let n=this.cache,i=e.length,r=Jh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=jh(Vx):o=Wx;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function bT(s,e,t){let n=this.cache,i=e.length,r=Jh(t,i);Mn(n,r)||(s.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Hx,r[o])}function wT(s){switch(s){case 5126:return rT;case 35664:return oT;case 35665:return aT;case 35666:return lT;case 35674:return cT;case 35675:return uT;case 35676:return hT;case 5124:case 35670:return fT;case 35667:case 35671:return dT;case 35668:case 35672:return pT;case 35669:case 35673:return mT;case 5125:return gT;case 36294:return _T;case 36295:return xT;case 36296:return yT;case 35678:case 36198:case 36298:case 36306:case 35682:return vT;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return ST;case 36289:case 36303:case 36311:case 36292:return bT}}var Kp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sT(t.type)}},Jp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wT(t.type)}},jp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Yp=/(\w+)(\])?(\[|\.)?/g;function bx(s,e){s.seq.push(e),s.map[e.id]=e}function TT(s,e,t){let n=s.name,i=n.length;for(Yp.lastIndex=0;;){let r=Yp.exec(n),o=Yp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){bx(t,c===void 0?new Kp(a,s,e):new Jp(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new jp(a),bx(t,f)),t=f}}}var Pa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);TT(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function wx(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var AT=37297,ET=0;function RT(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tx=new je;function CT(s){rt._getMatrix(Tx,rt.workingColorSpace,s);let e=`mat3( ${Tx.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case El:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ax(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+RT(s.getShaderSource(e),a)}else return r}function PT(s,e){let t=CT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IT={[gp]:"Linear",[_p]:"Reinhard",[xp]:"Cineon",[yp]:"ACESFilmic",[Mp]:"AgX",[$l]:"Neutral",[vp]:"Custom"};function LT(s,e){let t=IT[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yh=new q;function DT(){rt.getLuminanceCoefficients(Yh);let s=Yh.x.toFixed(4),e=Yh.y.toFixed(4),t=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function OT(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function UT(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ac(s){return s!==""}function Ex(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var FT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qp(s){return s.replace(FT,BT)}function BT(s,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qp(t)}var kT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(s){return s.replace(kT,zT)}function zT(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Px(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var VT={[yo]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function HT(s){return VT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GT={[Or]:"ENVMAP_MODE_REFRACTION"};function WT(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":GT[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XT={[mp]:"ENVMAP_BLENDING_MULTIPLY",[$_]:"ENVMAP_BLENDING_MIX",[Z_]:"ENVMAP_BLENDING_ADD"};function qT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":XT[s.combine]||"ENVMAP_BLENDING_NONE"}function YT(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=HT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=WT(t),f=qT(t),h=NT(t),d=OT(r),p=i.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ac).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ac).join(`
`),m.length>0&&(m+=`
`)):(_=[Px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),m=[Px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?at.tonemapping_pars_fragment:"",t.toneMapping!==Ms?LT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,PT("linearToOutputTexel",t.outputColorSpace),DT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ac).join(`
`)),o=Qp(o),o=Ex(o,t),o=Rx(o,t),a=Qp(a),a=Ex(a,t),a=Rx(a,t),o=Cx(o),a=Cx(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Np?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+_+o,S=x+m+a,M=wx(i,i.VERTEX_SHADER,v),w=wx(i,i.FRAGMENT_SHADER,S);i.attachShader(p,M),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(T){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",D=i.getShaderInfoLog(M)||"",N=i.getShaderInfoLog(w)||"",I=L.trim(),B=D.trim(),V=N.trim(),k=!0,O=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,w);else{let U=Ax(i,M,"vertex"),E=Ax(i,w,"fragment");Ye("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+U+`
`+E)}else I!==""?ze("WebGLProgram: Program Info Log:",I):(B===""||V==="")&&(O=!1);O&&(T.diagnostics={runnable:k,programLog:I,vertexShader:{log:B,prefix:_},fragmentShader:{log:V,prefix:m}})}i.deleteShader(M),i.deleteShader(w),g=new Pa(i,p),y=UT(i,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,AT)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ET++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var $T=0,em=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tm(e),t.set(e,n)),n}},tm=class{constructor(e){this.id=$T++,this.code=e,this.usedTimes=0}};function ZT(s){return s===Ur||s===nc||s===ic}function KT(s,e,t,n,i,r){let o=new Pl,a=new em,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,y,A,T,L,D){let N=T.fog,I=L.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||B,V),O=h[g.type],U=n.precision;g.precision!==null&&(U=n.getMaxPrecision(g.precision),U!==g.precision&&ze("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));let E=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=E!==void 0?E.length:0,ae=0;I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3);let Te,z,$,Q;if(O){let se=As[O];Te=se.vertexShader,z=se.fragmentShader}else{Te=g.vertexShader,z=g.fragmentShader;let se=a.getVertexShaderStage(g),Ee=a.getFragmentShaderStage(g);a.update(g,se,Ee),$=se.id,Q=Ee.id}let ce=s.getRenderTarget(),te=s.state.buffers.depth.getReversed(),de=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,pe=!!g.map,ye=!!g.matcap,me=!!k,Ae=me&&k.isPMREMTexture===!0,Je=!!g.aoMap,Ge=!!g.lightMap,K=!!g.bumpMap&&g.wireframe===!1,$e=!!g.normalMap,Ct=!!g.displacementMap,tt=!!g.emissiveMap,nt=!!g.metalnessMap,Ve=!!g.roughnessMap,ft=g.anisotropy>0,H=g.clearcoat>0,gt=g.diffuseRoughness>0,dt=g.dispersion>0,Xe=g.retroreflectivity>0,ve=g.iridescence>0,Mt=g.sheen>0,Be=g.transmission>0,qe=ft&&!!g.anisotropyMap,P=H&&!!g.clearcoatMap,R=H&&!!g.clearcoatNormalMap,W=H&&!!g.clearcoatRoughnessMap,he=gt&&!!g.diffuseRoughnessMap,re=ve&&!!g.iridescenceMap,Se=ve&&!!g.iridescenceThicknessMap,be=Mt&&!!g.sheenColorMap,Y=Mt&&!!g.sheenRoughnessMap,ne=!!g.specularMap,Me=!!g.specularColorMap,Pe=!!g.specularIntensityMap,F=Be&&!!g.transmissionMap,ee=Be&&!!g.thicknessMap,fe=!!g.gradientMap,_e=!!g.alphaMap,we=g.alphaTest>0,le=!!g.alphaHash,xe=!!g.extensions,ie=Ms;g.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ie=s.toneMapping);let ue=Ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ge={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:Te,fragmentShader:z,defines:g.defines,customVertexShaderID:$,customFragmentShaderID:Q,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:pe,matcap:ye,envMap:me,envMapMode:me&&k.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?ue.length-1:null,envMapSize:Ae?ue[0].width:null,aoMap:Je,lightMap:Ge,bumpMap:K,normalMap:$e,displacementMap:Ct,emissiveMap:tt,normalMapObjectSpace:$e&&g.normalMapType===Q_,normalMapTangentSpace:$e&&g.normalMapType===Gh,packedNormalMap:$e&&g.normalMapType===Gh&&ZT(g.normalMap.format),metalnessMap:nt,roughnessMap:Ve,anisotropy:ft,anisotropyMap:qe,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:W,diffuseRoughness:gt,diffuseRoughnessMap:he,dispersion:dt,retroreflection:Xe,iridescence:ve,iridescenceMap:re,iridescenceThicknessMap:Se,sheen:Mt,sheenColorMap:be,sheenRoughnessMap:Y,specularMap:ne,specularColorMap:Me,specularIntensityMap:Pe,transmission:Be,transmissionMap:F,thicknessMap:ee,gradientMap:fe,opaque:g.transparent===!1&&g.blending===Aa&&g.alphaToCoverage===!1,alphaMap:_e,alphaTest:we,alphaHash:le,combine:g.combine,mapUv:pe&&d(g.map.channel),aoMapUv:Je&&d(g.aoMap.channel),lightMapUv:Ge&&d(g.lightMap.channel),bumpMapUv:K&&d(g.bumpMap.channel),normalMapUv:$e&&d(g.normalMap.channel),displacementMapUv:Ct&&d(g.displacementMap.channel),emissiveMapUv:tt&&d(g.emissiveMap.channel),metalnessMapUv:nt&&d(g.metalnessMap.channel),roughnessMapUv:Ve&&d(g.roughnessMap.channel),anisotropyMapUv:qe&&d(g.anisotropyMap.channel),clearcoatMapUv:P&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:be&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(g.sheenRoughnessMap.channel),specularMapUv:ne&&d(g.specularMap.channel),specularColorMapUv:Me&&d(g.specularColorMap.channel),specularIntensityMapUv:Pe&&d(g.specularIntensityMap.channel),transmissionMapUv:F&&d(g.transmissionMap.channel),thicknessMapUv:ee&&d(g.thicknessMap.channel),alphaMapUv:_e&&d(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&($e||ft),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(pe||_e),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&$e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(se=>se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,decodeVideoTexture:pe&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:tt&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yn,flipSided:g.side===ai,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&g.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function _(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)y.push(A),y.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(y,g),x(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function x(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let y=h[g.type],A;if(y){let T=As[y];A=hx.clone(T.uniforms)}else A=g.uniforms;return A}function S(g,y){let A=u.get(y);return A!==void 0?++A.usedTimes:(A=new YT(s,y,g,i),c.push(A),u.set(y,A)),A}function M(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function JT(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function jT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Ix(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lx(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,x){let v=s[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:x},s[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=x),e++,v}function l(h,d,p,_,m,x,v){v.reversedDepth===!0&&(m=-m);let S=a(h,d,p,_,m,x);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(h,d,p,_,m,x){let v=a(h,d,p,_,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||jT),n.length>1&&n.sort(d||Ix),i.length>1&&i.sort(d||Ix)}function f(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function QT(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Lx,s.set(n,[o])):i>=r.length?(o=new Lx,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function e2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ke};break;case"SpotLight":t={position:new q,direction:new q,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function t2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var n2=0;function i2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function s2(s){let e=new e2,t=t2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,r=new et,o=new et;function a(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,x=0,v=0,S=0,M=0,w=0,b=0,g=0,y=0,A=0;c.sort(i2);for(let L=0,D=c.length;L<D;L++){let N=c[L],I=N.color,B=N.intensity,V=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ur?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=I.r*B,f+=I.g*B,h+=I.b*B;else if(N.isSunLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let U=N.shadow,E=t.get(N);E.shadowIntensity=U.intensity,E.shadowBias=U.bias,E.shadowNormalBias=U.normalBias,E.shadowRadius=U.radius,E.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=E,n.sunShadowMap[p]=k;let J=U.getViewportCount();for(let ae=0;ae<J;ae++)n.sunShadowMatrix[_+ae]=U.getMatrix(ae),n.sunShadowCascade[_+ae]=U._cascadeData[ae];_+=J,p++}n.sun[d]=O,d++}else if(N.isDirectionalLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let U=N.shadow,E=t.get(N);E.shadowIntensity=U.intensity,E.shadowBias=U.bias,E.shadowNormalBias=U.normalBias,E.shadowRadius=U.radius,E.shadowMapSize=U.mapSize,n.directionalShadow[m]=E,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=O,m++}else if(N.isSpotLight){let O=e.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(I).multiplyScalar(B),O.distance=V,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,n.spot[v]=O;let U=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,U.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[v]=U.matrix,N.castShadow){let E=t.get(N);E.shadowIntensity=U.intensity,E.shadowBias=U.bias,E.shadowNormalBias=U.normalBias,E.shadowRadius=U.radius,E.shadowMapSize=U.mapSize,n.spotShadow[v]=E,n.spotShadowMap[v]=k,g++}v++}else if(N.isRectAreaLight){let O=e.get(N);O.color.copy(I).multiplyScalar(B),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=O,S++}else if(N.isPointLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){let U=N.shadow,E=t.get(N);E.shadowIntensity=U.intensity,E.shadowBias=U.bias,E.shadowNormalBias=U.normalBias,E.shadowRadius=U.radius,E.shadowMapSize=U.mapSize,E.shadowCameraNear=U.camera.near,E.shadowCameraFar=U.camera.far,n.pointShadow[x]=E,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=N.shadow.matrix,b++}n.point[x]=O,x++}else if(N.isHemisphereLight){let O=e.get(N);O.skyColor.copy(N.color).multiplyScalar(B),O.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[M]=O,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==g||T.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,T.sunLength=d,T.directionalLength=m,T.pointLength=x,T.spotLength=v,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=g,T.numSpotMaps=y,n.version=n2++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),h++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Dx(s){let e=new s2(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function r2(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Dx(s),e.set(i,[a])):r>=o.length?(a=new Dx(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var o2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],c2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Nx=new et,oc=new q,$p=new q;function u2(s,e,t){let n=new Ir,i=new Qe,r=new Qe,o=new xt,a=new $u,l=new Zu,c={},u=t.maxTextureSize,f={[vs]:ai,[ai]:vs,[Yn]:Yn},h=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:o2,fragmentShader:a2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new un;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new en(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let x=this.type;this.render=function(b,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===C_&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let A=s.getRenderTarget(),T=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(nr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=x!==this.type;N&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=b.length;I<B;I++){let V=b[I],k=V.shadow;if(k===void 0){ze("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let O=k.getFrameExtents();i.multiply(O),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/O.x),i.x=r.x*O.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/O.y),i.y=r.y*O.y,k.mapSize.y=r.y));let U=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=U,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ta){if(V.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qn(i.x,i.y,{format:Ur,type:os,minFilter:vn,magFilter:vn,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new qs(i.x,i.y,li),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=_s,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ft,k.map.depthTexture.magFilter=Ft}else V.isPointLight?(k.map=new lc(i.x),k.map.depthTexture=new kl(i.x,rs)):(k.map=new qn(i.x,i.y),k.map.depthTexture=new qs(i.x,i.y,rs)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=_s,this.type===yo?(k.map.depthTexture.compareFunction=U?Ip:Pp,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ft,k.map.depthTexture.magFilter=Ft);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let E=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,y);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let ae=0;ae<E;ae++){let Te=k.getCamera(ae);if(V.isPointLight){let z=k.camera,$=k.matrix,Q=V.distance||z.far;Q!==z.far&&(z.far=Q,z.updateProjectionMatrix()),oc.setFromMatrixPosition(V.matrixWorld),z.position.copy(oc),$p.copy(z.position),$p.add(l2[ae]),z.up.copy(c2[ae]),z.lookAt($p),z.updateMatrixWorld(),$.makeTranslation(-oc.x,-oc.y,-oc.z),Nx.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Nx,z.coordinateSystem,z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ae),s.clear();else{ae===0&&(s.setRenderTarget(k.map),s.clear());let z=k.getViewport(ae);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(o)}n=k.getFrustum(ae),M(g,y,Te,V,J,this.type)}k.isPointLightShadow!==!0&&this.type===Ta&&v(k,y),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(A,T,L)};function v(b,g){let y=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new qn(i.x,i.y,{format:Ur,type:os}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(g,null,y,h,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(g,null,y,d,_,null)}function S(b,g,y,A){let T=null,L=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)T=L;else if(T=y.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=T.uuid,N=g.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let B=I[N];B===void 0&&(B=T.clone(),I[N]=B,g.addEventListener("dispose",w)),T=B}if(T.visible=g.visible,T.wireframe=g.wireframe,A===Ta?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:f[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=s.properties.get(T);D.light=y}return T}function M(b,g,y,A,T,L){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ta)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let I=e.update(b),B=b.material;if(Array.isArray(B)){let V=I.groups;for(let k=0,O=V.length;k<O;k++){let U=V[k],E=B[U.materialIndex];if(E&&E.visible){let J=S(b,E,A,L);b.onBeforeShadow(s,b,g,y,I,J,U),s.renderBufferDirect(y,null,I,J,b,U),b.onAfterShadow(s,b,g,y,I,J,U)}}}else if(B.visible){let V=S(b,B,A,L);b.onBeforeShadow(s,b,g,y,I,V,null),s.renderBufferDirect(y,null,I,V,b,null),b.onAfterShadow(s,b,g,y,I,V,null)}}let N=b.children;for(let I=0,B=N.length;I<B;I++)M(N[I],g,y,A,T,L)}function w(b){b.target.removeEventListener("dispose",w);for(let y in c){let A=c[y],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function h2(s,e){function t(){let F=!1,ee=new xt,fe=null,_e=new xt(0,0,0,0);return{setMask:function(we){fe!==we&&!F&&(s.colorMask(we,we,we,we),fe=we)},setLocked:function(we){F=we},setClear:function(we,le,xe,ie,ue){ue===!0&&(we*=ie,le*=ie,xe*=ie),ee.set(we,le,xe,ie),_e.equals(ee)===!1&&(s.clearColor(we,le,xe,ie),_e.copy(ee))},reset:function(){F=!1,fe=null,_e.set(-1,0,0,0)}}}function n(){let F=!1,ee=!1,fe=null,_e=null,we=null;return{setReversed:function(le){if(ee!==le){let xe=e.get("EXT_clip_control");le?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ee=le;let ie=we;we=null,this.setClear(ie)}},getReversed:function(){return ee},setTest:function(le){le?te(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(le){fe!==le&&!F&&(s.depthMask(le),fe=le)},setFunc:function(le){if(ee&&(le=cx[le]),_e!==le){switch(le){case Nu:s.depthFunc(s.NEVER);break;case Ou:s.depthFunc(s.ALWAYS);break;case Uu:s.depthFunc(s.LESS);break;case ca:s.depthFunc(s.LEQUAL);break;case Fu:s.depthFunc(s.EQUAL);break;case Bu:s.depthFunc(s.GEQUAL);break;case ku:s.depthFunc(s.GREATER);break;case zu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=le}},setLocked:function(le){F=le},setClear:function(le){we!==le&&(we=le,ee&&(le=1-le),s.clearDepth(le))},reset:function(){F=!1,fe=null,_e=null,we=null,ee=!1}}}function i(){let F=!1,ee=null,fe=null,_e=null,we=null,le=null,xe=null,ie=null,ue=null;return{setTest:function(ge){F||(ge?te(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(ge){ee!==ge&&!F&&(s.stencilMask(ge),ee=ge)},setFunc:function(ge,se,Ee){(fe!==ge||_e!==se||we!==Ee)&&(s.stencilFunc(ge,se,Ee),fe=ge,_e=se,we=Ee)},setOp:function(ge,se,Ee){(le!==ge||xe!==se||ie!==Ee)&&(s.stencilOp(ge,se,Ee),le=ge,xe=se,ie=Ee)},setLocked:function(ge){F=ge},setClear:function(ge){ue!==ge&&(s.clearStencil(ge),ue=ge)},reset:function(){F=!1,ee=null,fe=null,_e=null,we=null,le=null,xe=null,ie=null,ue=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,x=null,v=null,S=null,M=null,w=null,b=null,g=null,y=new ke(0,0,0),A=0,T=!1,L=null,D=null,N=null,I=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,U=s.getParameter(s.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=O>=2);let E=null,J={},ae=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),z=new xt().fromArray(ae),$=new xt().fromArray(Te);function Q(F,ee,fe,_e){let we=new Uint8Array(4),le=s.createTexture();s.bindTexture(F,le),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let xe=0;xe<fe;xe++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,we):s.texImage2D(ee+xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,we);return le}let ce={};ce[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(s.DEPTH_TEST),o.setFunc(ca),$e(!1),Ct(cp),te(s.CULL_FACE),Ge(nr);function te(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function de(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function Fe(F,ee){return F===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===ee&&h[s.READ_FRAMEBUFFER]===ee?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ee),h[s.DRAW_FRAMEBUFFER]=ee,h[s.READ_FRAMEBUFFER]=ee,!0):h[F]===ee?!1:(s.bindFramebuffer(F,ee),h[F]=ee,!0)}function pe(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),h[F]||null}function ye(F,ee){let fe=p,_e=!1;if(F){fe=d.get(ee),fe===void 0&&(fe=[],d.set(ee,fe));let we=F.textures;if(fe.length!==we.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let le=0,xe=we.length;le<xe;le++)fe[le]=s.COLOR_ATTACHMENT0+le;fe.length=we.length,_e=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,_e=!0);_e&&s.drawBuffers(fe)}function me(F){return _!==F?(s.useProgram(F),_=F,!0):!1}let Ae={[vo]:s.FUNC_ADD,[I_]:s.FUNC_SUBTRACT,[L_]:s.FUNC_REVERSE_SUBTRACT};Ae[D_]=s.MIN,Ae[N_]=s.MAX;let Je={[O_]:s.ZERO,[U_]:s.ONE,[F_]:s.SRC_COLOR,[dp]:s.SRC_ALPHA,[G_]:s.SRC_ALPHA_SATURATE,[V_]:s.DST_COLOR,[k_]:s.DST_ALPHA,[B_]:s.ONE_MINUS_SRC_COLOR,[pp]:s.ONE_MINUS_SRC_ALPHA,[H_]:s.ONE_MINUS_DST_COLOR,[z_]:s.ONE_MINUS_DST_ALPHA,[W_]:s.CONSTANT_COLOR,[X_]:s.ONE_MINUS_CONSTANT_COLOR,[q_]:s.CONSTANT_ALPHA,[Y_]:s.ONE_MINUS_CONSTANT_ALPHA};function Ge(F,ee,fe,_e,we,le,xe,ie,ue,ge){if(F===nr){m===!0&&(de(s.BLEND),m=!1);return}if(m===!1&&(te(s.BLEND),m=!0),F!==P_){if(F!==x||ge!==T){if((v!==vo||w!==vo)&&(s.blendEquation(s.FUNC_ADD),v=vo,w=vo),ge)switch(F){case Aa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case up:s.blendFunc(s.ONE,s.ONE);break;case hp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fp:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case Aa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case up:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hp:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fp:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}S=null,M=null,b=null,g=null,y.set(0,0,0),A=0,x=F,T=ge}return}we=we||ee,le=le||fe,xe=xe||_e,(ee!==v||we!==w)&&(s.blendEquationSeparate(Ae[ee],Ae[we]),v=ee,w=we),(fe!==S||_e!==M||le!==b||xe!==g)&&(s.blendFuncSeparate(Je[fe],Je[_e],Je[le],Je[xe]),S=fe,M=_e,b=le,g=xe),(ie.equals(y)===!1||ue!==A)&&(s.blendColor(ie.r,ie.g,ie.b,ue),y.copy(ie),A=ue),x=F,T=!1}function K(F,ee){F.side===Yn?de(s.CULL_FACE):te(s.CULL_FACE);let fe=F.side===ai;ee&&(fe=!fe),$e(fe),F.blending===Aa&&F.transparent===!1?Ge(nr):Ge(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let _e=F.stencilWrite;a.setTest(_e),_e&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function $e(F){L!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),L=F)}function Ct(F){F!==E_?(te(s.CULL_FACE),F!==D&&(F===cp?s.cullFace(s.BACK):F===R_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),D=F}function tt(F){F!==N&&(k&&s.lineWidth(F),N=F)}function nt(F,ee,fe){F?(te(s.POLYGON_OFFSET_FILL),(I!==ee||B!==fe)&&(I=ee,B=fe,o.getReversed()&&(ee=-ee,fe=-fe),s.polygonOffset(ee,fe))):de(s.POLYGON_OFFSET_FILL)}function Ve(F){F?te(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function ft(F){F===void 0&&(F=s.TEXTURE0+V-1),E!==F&&(s.activeTexture(F),E=F)}function H(F,ee,fe){fe===void 0&&(E===null?fe=s.TEXTURE0+V-1:fe=E);let _e=J[fe];_e===void 0&&(_e={type:void 0,texture:void 0},J[fe]=_e),(_e.type!==F||_e.texture!==ee)&&(E!==fe&&(s.activeTexture(fe),E=fe),s.bindTexture(F,ee||ce[F]),_e.type=F,_e.texture=ee)}function gt(){let F=J[E];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function dt(){try{s.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Xe(){try{s.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function ve(){try{s.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Mt(){try{s.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Be(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function qe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function P(){try{s.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function R(){try{s.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function W(){try{s.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function he(){try{s.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function re(F){return f[F]!==void 0?f[F]:s.getParameter(F)}function Se(F,ee){f[F]!==ee&&(s.pixelStorei(F,ee),f[F]=ee)}function be(F){z.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),z.copy(F))}function Y(F){$.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function ne(F,ee){let fe=c.get(ee);fe===void 0&&(fe=new WeakMap,c.set(ee,fe));let _e=fe.get(F);_e===void 0&&(_e=s.getUniformBlockIndex(ee,F.name),s.uniformBlockBinding(ee,_e,_e),fe.set(F,_e))}function Me(F,ee,fe){let we=c.get(ee).get(F);l[we]!==fe&&(s.bindBufferBase(s.UNIFORM_BUFFER,we,fe),l[we]=fe)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},E=null,J={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,x=null,v=null,S=null,M=null,w=null,b=null,g=null,y=new ke(0,0,0),A=0,T=!1,L=null,D=null,N=null,I=null,B=null,z.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:de,bindFramebuffer:Fe,getBoundFramebuffer:pe,drawBuffers:ye,useProgram:me,setBlending:Ge,setMaterial:K,setFlipSided:$e,setCullFace:Ct,setLineWidth:tt,setPolygonOffset:nt,setScissorTest:Ve,activeTexture:ft,bindTexture:H,unbindTexture:gt,compressedTexImage2D:dt,compressedTexImage3D:Xe,texImage2D:W,texImage3D:he,pixelStorei:Se,getParameter:re,updateUBOMapping:ne,uniformBlockBinding:Me,texStorage2D:P,texStorage3D:R,texSubImage2D:ve,texSubImage3D:Mt,compressedTexSubImage2D:Be,compressedTexSubImage3D:qe,scissor:be,viewport:Y,reset:Pe}}function f2(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,R){return m?new OffscreenCanvas(P,R):fa("canvas")}function v(P,R,W){let he=1,re=qe(P);if((re.width>W||re.height>W)&&(he=W/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Se=Math.floor(he*re.width),be=Math.floor(he*re.height);h===void 0&&(h=x(Se,be));let Y=R?x(Se,be):h;return Y.width=Se,Y.height=be,Y.getContext("2d").drawImage(P,0,0,Se,be),ze("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Se+"x"+be+")."),Y}else return"data"in P&&ze("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function S(P){return P.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,R,W,he,re,Se=!1){if(P!==null){if(s[P]!==void 0)return s[P];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let be;he&&(be=e.get("EXT_texture_norm16"),be||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=R;if(R===s.RED&&(W===s.FLOAT&&(Y=s.R32F),W===s.HALF_FLOAT&&(Y=s.R16F),W===s.UNSIGNED_BYTE&&(Y=s.R8),W===s.UNSIGNED_SHORT&&be&&(Y=be.R16_EXT),W===s.SHORT&&be&&(Y=be.R16_SNORM_EXT)),R===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.R8UI),W===s.UNSIGNED_SHORT&&(Y=s.R16UI),W===s.UNSIGNED_INT&&(Y=s.R32UI),W===s.BYTE&&(Y=s.R8I),W===s.SHORT&&(Y=s.R16I),W===s.INT&&(Y=s.R32I)),R===s.RG&&(W===s.FLOAT&&(Y=s.RG32F),W===s.HALF_FLOAT&&(Y=s.RG16F),W===s.UNSIGNED_BYTE&&(Y=s.RG8),W===s.UNSIGNED_SHORT&&be&&(Y=be.RG16_EXT),W===s.SHORT&&be&&(Y=be.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RG8UI),W===s.UNSIGNED_SHORT&&(Y=s.RG16UI),W===s.UNSIGNED_INT&&(Y=s.RG32UI),W===s.BYTE&&(Y=s.RG8I),W===s.SHORT&&(Y=s.RG16I),W===s.INT&&(Y=s.RG32I)),R===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),W===s.UNSIGNED_INT&&(Y=s.RGB32UI),W===s.BYTE&&(Y=s.RGB8I),W===s.SHORT&&(Y=s.RGB16I),W===s.INT&&(Y=s.RGB32I)),R===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),W===s.UNSIGNED_INT&&(Y=s.RGBA32UI),W===s.BYTE&&(Y=s.RGBA8I),W===s.SHORT&&(Y=s.RGBA16I),W===s.INT&&(Y=s.RGBA32I)),R===s.RGB&&(W===s.UNSIGNED_SHORT&&be&&(Y=be.RGB16_EXT),W===s.SHORT&&be&&(Y=be.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),R===s.RGBA){let ne=Se?El:rt.getTransfer(re);W===s.FLOAT&&(Y=s.RGBA32F),W===s.HALF_FLOAT&&(Y=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Y=ne===At?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&be&&(Y=be.RGBA16_EXT),W===s.SHORT&&be&&(Y=be.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function g(P,R){let W;return P?R===null||R===rs||R===Mo?W=s.DEPTH24_STENCIL8:R===li?W=s.DEPTH32F_STENCIL8:R===Ra&&(W=s.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===rs||R===Mo?W=s.DEPTH_COMPONENT24:R===li?W=s.DEPTH_COMPONENT32F:R===Ra&&(W=s.DEPTH_COMPONENT16),W}function y(P,R){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ft&&P.minFilter!==vn?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function A(P){let R=new WeakRef(P);n.get(P).__ref=R,p.add(R),_.register(P,R,R)}function T(P){let R=n.get(P).__ref;R!==void 0&&(p.delete(R),_.unregister(R))}function L(P){N(P.target)}function D(P){I(P.target)}function N(P){P.removeEventListener("dispose",L),T(P),V(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function I(P){P.removeEventListener("dispose",D),T(P),O(P)}function B(){for(let P of p){let R=P.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):N(R))}p.clear(),f.clear()}function V(P){let R=n.get(P);if(R.__webglInit===void 0)return;let W=P.source,he=d.get(W);if(he){let re=he[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&k(P),Object.keys(he).length===0&&d.delete(W)}n.remove(P)}function k(P){let R=n.get(P);s.deleteTexture(R.__webglTexture);let W=P.source,he=d.get(W);delete he[R.__cacheKey],o.memory.textures--}function O(P){let R=n.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&N(W),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let Se=0;Se<R.__webglFramebuffer[re].length;Se++)s.deleteFramebuffer(R.__webglFramebuffer[re][Se]);else s.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)s.deleteFramebuffer(R.__webglFramebuffer[re]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let he=P.textures;for(let re=0,Se=he.length;re<Se;re++){let be=n.get(he[re]);be.__webglTexture&&(s.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(he[re])}n.remove(P)}let U=0;function E(){U=0}function J(){return U}function ae(P){U=P}function Te(){let P=U;return P>=i.maxTextures&&ze("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,P}function z(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function $(P,R){let W=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let he=P.image;if(he===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(W,P,R);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+R)}function Q(P,R){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ge(W,P,R);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+R)}function ce(P,R){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ge(W,P,R);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+R)}function te(P,R){let W=n.get(P);if(P.version>0&&W.__version!==P.version){K(W,P,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+R)}let de={[Er]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[ua]:s.MIRRORED_REPEAT},Fe={[Ft]:s.NEAREST,[Ea]:s.NEAREST_MIPMAP_NEAREST,[Jl]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[rh]:s.LINEAR_MIPMAP_NEAREST,[Ss]:s.LINEAR_MIPMAP_LINEAR},pe={[tx]:s.NEVER,[Lp]:s.ALWAYS,[nx]:s.LESS,[Pp]:s.LEQUAL,[ix]:s.EQUAL,[Ip]:s.GEQUAL,[sx]:s.GREATER,[rx]:s.NOTEQUAL};function ye(P,R){let W=R.magFilter,he=R.minFilter;if(R.type===li&&R.format!==_s&&R.format!==bs&&e.has("OES_texture_float_linear")===!1&&((W!==Ft||he!==Ft&&he!==Ea)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ft,he=he!==Ft&&he!==vn&&R.mipmaps.length>0?Ea:Ft),s.texParameteri(P,s.TEXTURE_WRAP_S,de[R.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,de[R.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,de[R.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Fe[W]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Fe[he]),R.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,pe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ft||R.minFilter!==Jl&&R.minFilter!==Ss||R.type===li&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function me(P,R){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",L),A(R));let he=R.source,re=d.get(he);re===void 0&&(re={},d.set(he,re));let Se=z(R);if(Se!==P.__cacheKey){re[Se]===void 0&&(re[Se]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),re[Se].usedTimes++;let be=re[P.__cacheKey];be!==void 0&&(re[P.__cacheKey].usedTimes--,be.usedTimes===0&&k(R)),P.__cacheKey=Se,P.__webglTexture=re[Se].texture}return W}function Ae(P,R,W){return Math.floor(Math.floor(P/W)/R)}function Je(P,R,W,he){let Se=P.updateRanges;if(Se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,W,he,R.data);else{Se.sort((Pe,F)=>Pe.start-F.start);let be=0;for(let Pe=1;Pe<Se.length;Pe++){let F=Se[be],ee=Se[Pe],fe=F.start+F.count,_e=Ae(ee.start,R.width,4),we=Ae(F.start,R.width,4);ee.start<=fe+1&&_e===we&&Ae(ee.start+ee.count-1,R.width,4)===_e?F.count=Math.max(F.count,ee.start+ee.count-F.start):(++be,Se[be]=ee)}Se.length=be+1;let Y=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),Me=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let Pe=0,F=Se.length;Pe<F;Pe++){let ee=Se[Pe],fe=Math.floor(ee.start/4),_e=Math.ceil(ee.count/4),we=fe%R.width,le=Math.floor(fe/R.width),xe=_e,ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,we),t.pixelStorei(s.UNPACK_SKIP_ROWS,le),t.texSubImage2D(s.TEXTURE_2D,0,we,le,xe,ie,W,he,R.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,Me)}}function Ge(P,R,W){let he=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(he=s.TEXTURE_3D);let re=me(P,R),Se=R.source;t.bindTexture(he,P.__webglTexture,s.TEXTURE0+W);let be=n.get(Se);if(Se.version!==be.__version||re===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ie=rt.getPrimaries(rt.workingColorSpace),ue=R.colorSpace===sr?null:rt.getPrimaries(R.colorSpace),ge=R.colorSpace===sr||ie===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let ne=v(R.image,!1,i.maxTextureSize);ne=Be(R,ne);let Me=r.convert(R.format,R.colorSpace),Pe=r.convert(R.type),F=b(R.internalFormat,Me,Pe,R.normalized,R.colorSpace,R.isVideoTexture);ye(he,R);let ee,fe=R.mipmaps,_e=R.isVideoTexture!==!0,we=be.__version===void 0||re===!0,le=Se.dataReady,xe=y(R,ne);if(R.isDepthTexture)F=g(R.format===bs,R.type),we&&(_e?t.texStorage2D(s.TEXTURE_2D,1,F,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,F,ne.width,ne.height,0,Me,Pe,null));else if(R.isDataTexture)if(fe.length>0){_e&&we&&t.texStorage2D(s.TEXTURE_2D,xe,F,fe[0].width,fe[0].height);for(let ie=0,ue=fe.length;ie<ue;ie++)ee=fe[ie],_e?le&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,ee.width,ee.height,Me,Pe,ee.data):t.texImage2D(s.TEXTURE_2D,ie,F,ee.width,ee.height,0,Me,Pe,ee.data);R.generateMipmaps=!1}else _e?(we&&t.texStorage2D(s.TEXTURE_2D,xe,F,ne.width,ne.height),le&&Je(R,ne,Me,Pe)):t.texImage2D(s.TEXTURE_2D,0,F,ne.width,ne.height,0,Me,Pe,ne.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){_e&&we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,F,fe[0].width,fe[0].height,ne.depth);for(let ie=0,ue=fe.length;ie<ue;ie++)if(ee=fe[ie],R.format!==Yi)if(Me!==null)if(_e){if(le)if(R.layerUpdates.size>0){let ge=Vp(ee.width,ee.height,R.format,R.type);for(let se of R.layerUpdates){let Ee=ee.data.subarray(se*ge/ee.data.BYTES_PER_ELEMENT,(se+1)*ge/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,se,ee.width,ee.height,1,Me,Ee)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,ee.width,ee.height,ne.depth,Me,ee.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,F,ee.width,ee.height,ne.depth,0,ee.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,ee.width,ee.height,ne.depth,Me,Pe,ee.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,F,ee.width,ee.height,ne.depth,0,Me,Pe,ee.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{_e&&we&&t.texStorage2D(s.TEXTURE_2D,xe,F,fe[0].width,fe[0].height);for(let ie=0,ue=fe.length;ie<ue;ie++)ee=fe[ie],R.format!==Yi?Me!==null?_e?le&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,F,ee.width,ee.height,0,ee.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?le&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,ee.width,ee.height,Me,Pe,ee.data):t.texImage2D(s.TEXTURE_2D,ie,F,ee.width,ee.height,0,Me,Pe,ee.data)}else if(R.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,F,ne.width,ne.height,ne.depth),le)if(R.layerUpdates.size>0){let ie=Vp(ne.width,ne.height,R.format,R.type);for(let ue of R.layerUpdates){let ge=ne.data.subarray(ue*ie/ne.data.BYTES_PER_ELEMENT,(ue+1)*ie/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,ne.width,ne.height,1,Me,Pe,ge)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Me,Pe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,F,ne.width,ne.height,ne.depth,0,Me,Pe,ne.data);else if(R.isData3DTexture)_e?(we&&t.texStorage3D(s.TEXTURE_3D,xe,F,ne.width,ne.height,ne.depth),le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Me,Pe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,F,ne.width,ne.height,ne.depth,0,Me,Pe,ne.data);else if(R.isFramebufferTexture){if(we)if(_e)t.texStorage2D(s.TEXTURE_2D,xe,F,ne.width,ne.height);else{let ie=ne.width,ue=ne.height;for(let ge=0;ge<xe;ge++)t.texImage2D(s.TEXTURE_2D,ge,F,ie,ue,0,Me,Pe,null),ie>>=1,ue>>=1}}else if(R.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ie=s.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ie){ie.appendChild(ne),f.add(R),ie.onpaint=Ee=>{let lt=Ee.changedElements;for(let Ke of f)lt.includes(Ke.image)&&(Ke.needsUpdate=!0)},ie.requestPaint();return}let ue;try{ue=ie.getElementImageDefaultSize(ne)}catch(Ee){if(Ee.name!=="InvalidStateError")throw Ee;ie.requestPaint();return}let ge=Math.ceil(ue.width),se=Math.ceil(ue.height);if(ge===0||se===0)return;(we||P.__width!==ge||P.__height!==se)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ge,se,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=ge,P.__height=se),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ne,{width:ge,height:se}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(fe.length>0){if(_e&&we){let ie=qe(fe[0]);t.texStorage2D(s.TEXTURE_2D,xe,F,ie.width,ie.height)}for(let ie=0,ue=fe.length;ie<ue;ie++)ee=fe[ie],_e?le&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Me,Pe,ee):t.texImage2D(s.TEXTURE_2D,ie,F,Me,Pe,ee);R.generateMipmaps=!1}else if(_e){if(we){let ie=qe(ne);t.texStorage2D(s.TEXTURE_2D,xe,F,ie.width,ie.height)}le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,Pe,ne)}else t.texImage2D(s.TEXTURE_2D,0,F,Me,Pe,ne);S(R)&&R.mipmapsAutoUpdate===!0&&M(he),be.__version=Se.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function K(P,R,W){if(R.image.length!==6)return;let he=me(P,R),re=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let Se=n.get(re);if(re.version!==Se.__version||he===!0){t.activeTexture(s.TEXTURE0+W);let be=rt.getPrimaries(rt.workingColorSpace),Y=R.colorSpace===sr?null:rt.getPrimaries(R.colorSpace),ne=R.colorSpace===sr||be===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Me=R.isCompressedTexture||R.image[0].isCompressedTexture,Pe=R.image[0]&&R.image[0].isDataTexture,F=[];for(let se=0;se<6;se++)!Me&&!Pe?F[se]=v(R.image[se],!0,i.maxCubemapSize):F[se]=Pe?R.image[se].image:R.image[se],F[se]=Be(R,F[se]);let ee=F[0],fe=r.convert(R.format,R.colorSpace),_e=r.convert(R.type),we=b(R.internalFormat,fe,_e,R.normalized,R.colorSpace),le=R.isVideoTexture!==!0,xe=Se.__version===void 0||he===!0,ie=re.dataReady,ue=y(R,ee);ye(s.TEXTURE_CUBE_MAP,R);let ge;if(R.isDepthTexture){if(we=g(R.format===bs,R.type),xe)if(le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,we,ee.width,ee.height);else for(let se=0;se<6;se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,we,ee.width,ee.height,0,fe,_e,null)}else if(Me){le&&xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,we,ee.width,ee.height);for(let se=0;se<6;se++){ge=F[se].mipmaps;for(let Ee=0;Ee<ge.length;Ee++){let lt=ge[Ee];R.format!==Yi?fe!==null?le?ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,lt.width,lt.height,fe,lt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,we,lt.width,lt.height,0,lt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,lt.width,lt.height,fe,_e,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,we,lt.width,lt.height,0,fe,_e,lt.data)}}}else{if(ge=R.mipmaps,le&&xe){ge.length>0&&ue++;let se=qe(F[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,we,se.width,se.height)}for(let se=0;se<6;se++)if(Pe){le?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,F[se].width,F[se].height,fe,_e,F[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,we,F[se].width,F[se].height,0,fe,_e,F[se].data);for(let Ee=0;Ee<ge.length;Ee++){let Ke=ge[Ee].image[se].image;le?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,Ke.width,Ke.height,fe,_e,Ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,we,Ke.width,Ke.height,0,fe,_e,Ke.data)}}else{le?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,fe,_e,F[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,we,fe,_e,F[se]);for(let Ee=0;Ee<ge.length;Ee++){let lt=ge[Ee];le?ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,fe,_e,lt.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,we,fe,_e,lt.image[se])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Se.__version=re.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function $e(P,R,W,he,re,Se){let be=r.convert(W.format,W.colorSpace),Y=r.convert(W.type),ne=b(W.internalFormat,be,Y,W.normalized,W.colorSpace),Me=n.get(R),Pe=n.get(W);if(Pe.__renderTarget=R,!Me.__hasExternalTextures){let F=Math.max(1,R.width>>Se),ee=Math.max(1,R.height>>Se);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,Se,ne,F,ee,R.depth,0,be,Y,null):t.texImage2D(re,Se,ne,F,ee,0,be,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ve(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,re,Pe.__webglTexture,0,Xe(R)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,re,Pe.__webglTexture,Se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(P,R,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),R.depthBuffer){let he=R.depthTexture,re=he&&he.isDepthTexture?he.type:null,Se=g(R.stencilBuffer,re),be=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ve(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(R),Se,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(R),Se,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Se,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,P)}else{let he=R.textures;for(let re=0;re<he.length;re++){let Se=he[re],be=r.convert(Se.format,Se.colorSpace),Y=r.convert(Se.type),ne=b(Se.internalFormat,be,Y,Se.normalized,Se.colorSpace);ve(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe(R),ne,R.width,R.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe(R),ne,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ne,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function tt(P,R,W){let he=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(R.depthTexture);re.__renderTarget=R;let Se=he?R.depthTexture.image[0]:R.depthTexture.image;(!re.__webglTexture||Se.width!==R.width||Se.height!==R.height)&&(Se.width=R.width,Se.height=R.height,R.depthTexture.needsUpdate=!0),he?te(R.depthTexture,0):$(R.depthTexture,0);let be=re.__webglTexture,Y=Xe(R),ne=he?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Me=R.depthTexture.format===bs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===_s)ve(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ne,be,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ne,be,0);else if(R.depthTexture.format===bs)ve(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,ne,be,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,Me,ne,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(P){let R=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let he=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),he){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=he}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)tt(R.__webglFramebuffer[he],P,he);else P.texture.mipmaps.length>0?tt(R.__webglFramebuffer[0],P,0):tt(R.__webglFramebuffer,P,0);else if(W){R.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[he]),R.__webglDepthbuffer[he]===void 0)R.__webglDepthbuffer[he]=s.createRenderbuffer(),Ct(R.__webglDepthbuffer[he],P,!1);else{let re=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=R.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,Se)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Ct(R.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,Se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ve(P,R,W){let he=n.get(P);R!==void 0&&$e(he.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&nt(P)}function ft(P){let R=P.texture,W=n.get(P),he=n.get(R);P.addEventListener("dispose",D),A(P);let re=P.textures,Se=P.isWebGLCubeRenderTarget===!0,be=re.length>1;if(be||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=R.version,o.memory.textures++),Se){W.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(R.mipmaps.length>0){W.__webglFramebuffer[Y]=[];for(let ne=0;ne<R.mipmaps.length;ne++)W.__webglFramebuffer[Y][ne]=s.createFramebuffer()}else W.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(R.mipmaps.length>0){W.__webglFramebuffer=[];for(let Y=0;Y<R.mipmaps.length;Y++)W.__webglFramebuffer[Y]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(be)for(let Y=0,ne=re.length;Y<ne;Y++){let Me=n.get(re[Y]);Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Y=0;Y<re.length;Y++){let ne=re[Y];W.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Y]);let Me=r.convert(ne.format,ne.colorSpace),Pe=r.convert(ne.type),F=b(ne.internalFormat,Me,Pe,ne.normalized,ne.colorSpace,P.isXRRenderTarget===!0),ee=Xe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,F,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,W.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ct(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Se){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),ye(s.TEXTURE_CUBE_MAP,R);for(let Y=0;Y<6;Y++)if(R.mipmaps.length>0)for(let ne=0;ne<R.mipmaps.length;ne++)$e(W.__webglFramebuffer[Y][ne],P,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ne);else $e(W.__webglFramebuffer[Y],P,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(R)?M(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(be){for(let Y=0,ne=re.length;Y<ne;Y++){let Me=re[Y],Pe=n.get(Me),F=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(F,Pe.__webglTexture),ye(F,Me),$e(W.__webglFramebuffer,P,Me,s.COLOR_ATTACHMENT0+Y,F,0),S(Me)&&M(F)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,he.__webglTexture),ye(Y,R),R.mipmaps.length>0)for(let ne=0;ne<R.mipmaps.length;ne++)$e(W.__webglFramebuffer[ne],P,R,s.COLOR_ATTACHMENT0,Y,ne);else $e(W.__webglFramebuffer,P,R,s.COLOR_ATTACHMENT0,Y,0);S(R)?M(Y):R.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&nt(P)}function H(P){let R=P.textures;for(let W=0,he=R.length;W<he;W++){let re=R[W];if(S(re)&&re.mipmapsAutoUpdate===!0){let Se=w(P),be=n.get(re).__webglTexture;t.bindTexture(Se,be),M(Se),t.unbindTexture()}}}let gt=[];function dt(P){if(P.samples>0){if(ve(P)===!1){let R=P.textures,W=P.width,he=P.height,re=s.COLOR_BUFFER_BIT,Se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(P),Y=R.length>1;if(Y)for(let Me=0;Me<R.length;Me++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<R.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Pe=n.get(R[Me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,W,he,0,0,W,he,re,s.NEAREST),l===!0&&(gt.length=0,gt.push(s.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&gt.push(Se),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let Me=0;Me<R.length;Me++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Pe=n.get(R[Me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Me,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let R=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Xe(P){return Math.min(i.maxSamples,P.samples)}function ve(P){let R=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Mt(P){let R=o.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function Be(P,R){let W=P.colorSpace,he=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ln&&W!==sr&&(rt.getTransfer(W)===At?(he!==Yi||re!==Mi)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",W)),R}function qe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=E,this.getTextureUnits=J,this.setTextureUnits=ae,this.setTexture2D=$,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=te,this.rebindTextures=Ve,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ve,this.dispose=B}function d2(s,e){function t(n,i=sr){let r,o=rt.getTransfer(i);if(n===Mi)return s.UNSIGNED_BYTE;if(n===ah)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tp)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ap)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bp)return s.BYTE;if(n===wp)return s.SHORT;if(n===Ra)return s.UNSIGNED_SHORT;if(n===oh)return s.INT;if(n===rs)return s.UNSIGNED_INT;if(n===li)return s.FLOAT;if(n===os)return s.HALF_FLOAT;if(n===Ep)return s.ALPHA;if(n===Rp)return s.RGB;if(n===Yi)return s.RGBA;if(n===_s)return s.DEPTH_COMPONENT;if(n===bs)return s.DEPTH_STENCIL;if(n===ch)return s.RED;if(n===uh)return s.RED_INTEGER;if(n===Ur)return s.RG;if(n===hh)return s.RG_INTEGER;if(n===fh)return s.RGBA_INTEGER;if(n===jl||n===Ql||n===ec||n===tc)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ql)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===ph||n===mh||n===gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_h||n===xh||n===yh||n===vh||n===Mh||n===nc||n===Sh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_h||n===xh)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vh)return r.COMPRESSED_R11_EAC;if(n===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nc)return r.COMPRESSED_RG11_EAC;if(n===Sh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bh||n===wh||n===Th||n===Ah||n===Eh||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Oh||n===Uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ah)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ch)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uh)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fh||n===Bh||n===kh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fh)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Vh||n===ic||n===Hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yi({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new Lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},im=class extends xs{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new nm,x={},v=t.getContextAttributes(),S=null,M=null,w=[],b=[],g=new Qe,y=null,A=null,T=new yn;T.viewport=new xt;let L=new yn;L.viewport=new xt;let D=[T,L],N=new ih,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=w[z];return $===void 0&&($=new ma,w[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=w[z];return $===void 0&&($=new ma,w[z]=$),$.getGripSpace()},this.getHand=function(z){let $=w[z];return $===void 0&&($=new ma,w[z]=$),$.getHandSpace()};function V(z){let $=b.indexOf(z.inputSource);if($===-1)return;let Q=w[$];Q!==void 0&&(Q.update(z.inputSource,z.frame,c||o),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",O);for(let z=0;z<w.length;z++){let $=b[z];$!==null&&(b[z]=null,w[z].disconnect($))}I=null,B=null,m.reset();for(let z in x)delete x[z];if(e.setRenderTarget(S),d=null,h=null,f=null,i=null,M=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),A!==null){let z=A.camera;z.fov=A.fov,z.zoom=A.zoom,z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",k),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ce=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?bs:_s,ce=v.stencil?Mo:rs);let de={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(de),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new qn(h.textureWidth,h.textureHeight,{format:Yi,type:Mi,depthTexture:new qs(h.textureWidth,h.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qn(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Te.setContext(i),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(z){for(let $=0;$<z.removed.length;$++){let Q=z.removed[$],ce=b.indexOf(Q);ce>=0&&(b[ce]=null,w[ce].disconnect(Q))}for(let $=0;$<z.added.length;$++){let Q=z.added[$],ce=b.indexOf(Q);if(ce===-1){for(let de=0;de<w.length;de++)if(de>=b.length){b.push(Q),ce=de;break}else if(b[de]===null){b[de]=Q,ce=de;break}if(ce===-1)break}let te=w[ce];te&&te.connect(Q)}}function U(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let $=z.near,Q=z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),N.near=L.near=T.near=$,N.far=L.far=T.far=Q,(I!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,B=N.far),N.layers.mask=z.layers.mask|6,T.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ce=z.parent,te=N.cameras;U(N,ce);for(let de=0;de<te.length;de++)U(te[de],ce);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&z.isPerspectiveCamera&&(A={camera:z,fov:z.fov,zoom:z.zoom}),E(z,N,ce)};function E(z,$,Q){Q===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=mo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(z){return x[z]};let J=null;function ae(z,$){if(u=$.getViewerPose(c||o),p=$,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ce=!1;Q.length!==N.cameras.length&&(N.cameras.length=0,ce=!0);for(let pe=0;pe<Q.length;pe++){let ye=Q[pe],me=null;if(d!==null)me=d.getViewport(ye);else{let Je=f.getViewSubImage(h,ye);me=Je.viewport,pe===0&&(e.setRenderTargetTextures(M,Je.colorTexture,Je.depthStencilTexture),e.setRenderTarget(M))}let Ae=D[pe];Ae===void 0&&(Ae=new yn,Ae.layers.enable(pe),Ae.viewport=new xt,D[pe]=Ae),Ae.matrix.fromArray(ye.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ye.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(me.x,me.y,me.width,me.height),pe===0&&(N.matrix.copy(Ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ce===!0&&N.cameras.push(Ae)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let pe=f.getDepthInformation(Q[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,i.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let pe=0;pe<Q.length;pe++){let ye=Q[pe].camera;if(ye){let me=x[ye];me||(me=new zl,x[ye]=me);let Ae=f.getCameraImage(ye);me.sourceTexture=Ae}}}}for(let Q=0;Q<w.length;Q++){let ce=b[Q],te=w[Q];ce!==null&&te!==void 0&&te.update(ce,$,c||o)}J&&J(z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let Te=new Ox;Te.setAnimationLoop(ae),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}},g2=new et,Xx=new je;Xx.set(-1,0,0,0,1,0,0,0,1);function _2(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Bp(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,v,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),h(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ai&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ai&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xx),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function h(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ai&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function x2(s,e,t,n){let i={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,S){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let S=s.createBuffer(),M=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],M=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,g=M.length;b<g;b++){let y=M[b];if(Array.isArray(y))for(let A=0,T=y.length;A<T;A++)u(y[A],b,A,w);else u(y,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,S,M,w){if(h(v,S,M,w)===!0){let b=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let A=0;A<g.length;A++){let T=g[A],L=_(T,!0);f(T,v.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function h(v,S,M,w){let b=v.value,g=S+"_"+M;if(Array.isArray(b)){w[g]===void 0&&(w[g]=[]);let y=w[g],A=!1;for(let T=0;T<b.length;T++)d(b[T],y,T)===!0&&(A=!0);return A}return d(b,w,g)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let w=S[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,w=16;for(let g=0,y=S.length;g<y;g++){let A=Array.isArray(S[g])?S[g]:[S[g]];for(let T=0,L=A.length;T<L;T++){let D=A[T],N=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(S[g])||Array.isArray(D.value),B=M;for(let k=0,O=N.length;k<O;k++){let U=N[k],E=_(U,I),J=M%w,ae=J%E.boundary,Te=J+ae;M+=ae,Te!==0&&w-Te<E.storage&&(M+=w-Te),k===0&&(B=M),M+=E.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((M-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let b=M%w;return b>0&&(M+=w-b),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function x(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:x}}var y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function v2(){return Ts===null&&(Ts=new ya(y2,16,16,Ur,os),Ts.name="DFG_LUT",Ts.minFilter=vn,Ts.magFilter=vn,Ts.wrapS=Gi,Ts.wrapT=Gi,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Kh=class{constructor(e={}){let{canvas:t=ox(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Mi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([fh,hh,uh]),x=new Set([Mi,rs,Ra,Mo,ah,lh]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,g=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,D=null,N=null,I=null,B=null;this._outputColorSpace=qt;let V=0,k=0,O=null,U=-1,E=null,J=new xt,ae=new xt,Te=null,z=new ke(0),$=0,Q=t.width,ce=t.height,te=1,de=null,Fe=null,pe=new xt(0,0,Q,ce),ye=new xt(0,0,Q,ce),me=!1,Ae=new Ir,Je=new Wu,Ge=!1,K=!1,$e=new et,Ct=new q,tt=new xt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ft(){return O===null?te:1}let H=n;function gt(C,G){return t.getContext(C,G)}let dt,Xe,ve,Mt,Be,qe,P,R,W,he,re,Se,be,Y,ne,Me,Pe,F,ee,fe,_e,we,le;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",se,!1),H===null){let G="webgl2";if(H=gt(G,C),H===null)throw gt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(C){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ye("WebGLRenderer: "+C.message),C}function xe(){dt=new Iw(H),dt.init(),_e=new d2(H,dt),Xe=new vw(H,dt,e,_e),ve=new h2(H,dt),Xe.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),N=H.createFramebuffer(),I=H.createFramebuffer(),B=H.createFramebuffer(),Mt=new Nw(H),Be=new JT,qe=new f2(H,dt,ve,Be,Xe,_e,Mt),P=new Pw(T),R=new DM(H),we=new xw(H,R),W=new Lw(H,R,Mt,we),he=new Uw(H,W,R,we,Mt),F=new Ow(H,Xe,qe),ne=new Mw(Be),re=new KT(T,P,dt,Xe,we,ne),Se=new _2(T,Be),be=new QT,Y=new r2(dt),Pe=new _w(T,P,ve,he,p,l),Me=new u2(T,he,Xe),le=new x2(H,Mt,Xe,ve),ee=new yw(H,dt,Mt),fe=new Dw(H,dt,Mt),Mt.programs=re.programs,T.capabilities=Xe,T.extensions=dt,T.properties=Be,T.renderLists=be,T.shadowMap=Me,T.state=ve,T.info=Mt}_!==Mi&&(A=new Bw(_,t.width,t.height,a,i,r));let ie=new im(T,H);this.xr=ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C===void 0||C===te||(te=C,this.setSize(Q,ce,!1))},this.getSize=function(C){return C.set(Q,ce)},this.setSize=function(C,G,j=!0){if(ie.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,ce=G,t.width=Math.floor(C*te),t.height=Math.floor(G*te),j===!0&&(t.style.width=C+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Q*te,ce*te).floor()},this.setDrawingBufferSize=function(C,G,j){Q=C,ce=G,te=j,t.width=Math.floor(C*j),t.height=Math.floor(G*j),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(_===Mi){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(J)},this.getViewport=function(C){return C.copy(pe)},this.setViewport=function(C,G,j,X){C.isVector4?pe.set(C.x,C.y,C.z,C.w):pe.set(C,G,j,X),ve.viewport(J.copy(pe).multiplyScalar(ft()).round())},this.getScissor=function(C){return C.copy(ye)},this.setScissor=function(C,G,j,X){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,G,j,X),ve.scissor(ae.copy(ye).multiplyScalar(ft()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){ve.setScissorTest(me=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){Fe=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,j=!0){let X=0;if(C){let Z=!1;if(O!==null){let Re=O.texture.format;Z=m.has(Re)}if(Z){let Re=O.texture.type,Ne=x.has(Re),Ce=Pe.getClearColor(),Le=Pe.getClearAlpha(),He=Ce.r,Ze=Ce.g,_t=Ce.b;Ne?(v[0]=He,v[1]=Ze,v[2]=_t,v[3]=Le,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=He,S[1]=Ze,S[2]=_t,S[3]=Le,H.clearBufferiv(H.COLOR,0,S))}else X|=H.COLOR_BUFFER_BIT}G&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",se,!1),A!==null&&A.dispose(),Pe.dispose(),be.dispose(),Y.dispose(),qe.dispose(),Be.dispose(),P.dispose(),he.dispose(),W.dispose(),we.dispose(),le.dispose(),re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Pt),ie.removeEventListener("sessionend",wt),fn.stop()};function ue(C){C.preventDefault(),Rl("WebGLRenderer: Context Lost."),L=!0}function ge(){Rl("WebGLRenderer: Context Restored."),L=!1;let C=Mt.autoReset,G=Me.enabled,j=Me.autoUpdate,X=Me.needsUpdate,Z=Me.type;xe(),Mt.autoReset=C,Me.enabled=G,Me.autoUpdate=j,Me.needsUpdate=X,Me.type=Z}function se(C){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ee(C){let G=C.target;G.removeEventListener("dispose",Ee),lt(G)}function lt(C){Ke(C),Be.remove(C)}function Ke(C){let G=Be.get(C).programs;G!==void 0&&(G.forEach(function(j){re.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,j,X,Z,Re){G===null&&(G=nt);let Ne=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=Oi(C,G,j,X,Z);ve.setMaterial(X,Ne);let Le=j.index,He=1;if(X.wireframe===!0){if(Le=W.getWireframeAttribute(j),Le===void 0)return;He=2}let Ze=j.drawRange,_t=j.attributes.position,Ue=Ze.start*He,pt=(Ze.start+Ze.count)*He;Re!==null&&(Ue=Math.max(Ue,Re.start*He),pt=Math.min(pt,(Re.start+Re.count)*He)),Le!==null?(Ue=Math.max(Ue,0),pt=Math.min(pt,Le.count)):_t!=null&&(Ue=Math.max(Ue,0),pt=Math.min(pt,_t.count));let Kt=pt-Ue;if(Kt<0||Kt===1/0)return;we.setup(Z,X,Ce,j,Le);let Ot,Lt=ee;if(Le!==null&&(Ot=R.get(Le),Lt=fe,Lt.setIndex(Ot)),Z.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*ft()),Lt.setMode(H.LINES)):Lt.setMode(H.TRIANGLES);else if(Z.isLine){let Nn=X.linewidth;Nn===void 0&&(Nn=1),ve.setLineWidth(Nn*ft()),Z.isLineSegments?Lt.setMode(H.LINES):Z.isLineLoop?Lt.setMode(H.LINE_LOOP):Lt.setMode(H.LINE_STRIP)}else Z.isPoints?Lt.setMode(H.POINTS):Z.isSprite&&Lt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Nn=Z._multiDrawStarts,Oe=Z._multiDrawCounts,Zn=Z._multiDrawCount,St=Le?R.get(Le).bytesPerElement:1,zr=Be.get(X).currentProgram.getUniforms();for(let On=0;On<Zn;On++)zr.setValue(H,"_gl_DrawID",On),Lt.render(Nn[On]/St,Oe[On])}else if(Z.isInstancedMesh)Lt.renderInstances(Ue,Kt,Z.count);else if(j.isInstancedBufferGeometry){let Nn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Oe=Math.min(j.instanceCount,Nn);Lt.renderInstances(Ue,Kt,Oe)}else Lt.render(Ue,Kt)};function zt(C,G,j,X){D!==null&&C.isNodeMaterial&&D.setObject(X,C),Ge===!0&&ne.setState(C,j,!1),C.transparent===!0&&C.side===Yn&&C.forceSinglePass===!1?(C.side=ai,C.needsUpdate=!0,bi(C,G,X),C.side=vs,C.needsUpdate=!0,bi(C,G,X),C.side=Yn):bi(C,G,X)}this.compile=function(C,G,j=null){j===null&&(j=C),D!==null&&D.renderStart(C,G,j),b=Y.get(j),b.init(G),y.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),C!==j&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),K=this.localClippingEnabled,Ge=ne.init(this.clippingPlanes,K),Ge===!0&&ne.setGlobalState(this.clippingPlanes,G),D!==null&&Me.render(b.state.shadowsArray,j,G);let X=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Re=Z.material;if(Re)if(Array.isArray(Re))for(let Ne=0;Ne<Re.length;Ne++){let Ce=Re[Ne];zt(Ce,j,G,Z),X.add(Ce)}else zt(Re,j,G,Z),X.add(Re)}),b=y.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(C,G,j=null){let X=this.compile(C,G,j);return new Promise(Z=>{function Re(){if(X.forEach(function(Ne){let Le=Be.get(Ne).currentProgram;(Le===void 0||Le.isReady())&&X.delete(Ne)}),X.size===0){Z(C);return}setTimeout(Re,10)}dt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let rn=null;function Vt(C){rn&&rn(C)}function Pt(){fn.stop()}function wt(){fn.start()}let fn=new Ox;fn.setAnimationLoop(Vt),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(C){rn=C,ie.setAnimationLoop(C),C===null?fn.stop():fn.start()},ie.addEventListener("sessionstart",Pt),ie.addEventListener("sessionend",wt),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(C,G);let j=ie.enabled===!0&&ie.isPresenting===!0,X=A!==null&&(O===null||j)&&A.begin(T,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,G,O),b=Y.get(C,y.length),b.init(G),b.state.textureUnits=qe.getTextureUnits(),y.push(b),$e.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Je.setFromArrayCamera(G):Ae.setFromProjectionMatrix($e,Wi,G.reversedDepth),K=this.localClippingEnabled,Ge=ne.init(this.clippingPlanes,K),w=be.get(C,g.length),w.init(),g.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Ne=T.xr.getDepthSensingMesh();Ne!==null&&It(Ne,G,-1/0,T.sortObjects)}It(C,G,0,T.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(de,Fe),Ve=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ve&&Pe.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ne.beginShadows();let Z=b.state.shadowsArray;if(Me.render(Z,C,G),Ge===!0&&ne.endShadows(),(X&&A.hasRenderPass())===!1){let Ne=w.opaque,Ce=w.transmissive;if(b.setupLights(),G.isArrayCamera){let Le=G.cameras;if(Ce.length>0)for(let He=0,Ze=Le.length;He<Ze;He++){let _t=Le[He];Si(Ne,Ce,C,_t)}Ve&&Pe.render(C);for(let He=0,Ze=Le.length;He<Ze;He++){let _t=Le[He];Dn(w,C,_t,_t.viewport)}}else Ce.length>0&&Si(Ne,Ce,C,G),Ve&&Pe.render(C),Dn(w,C,G)}O!==null&&k===0&&(qe.updateMultisampleRenderTarget(O),qe.updateRenderTargetMipmap(O)),X&&A.end(T),C.isScene===!0&&C.onAfterRender(T,C,G),we.resetDefaultState(),U=-1,E=null,y.pop(),y.length>0?(b=y[y.length-1],qe.setTextureUnits(b.state.textureUnits),Ge===!0&&ne.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function It(C,G,j,X){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Ne=G.isArrayCamera?Je:Ae;if(!C.frustumCulled||C.intersectsFrustum(Ne)){X&&tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4($e);let Ce=he.update(C),Le=C.material;Le.visible&&w.push(C,Ce,Le,j,tt.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Ne=G.isArrayCamera?Je:Ae;if(!C.frustumCulled||C.intersectsFrustum(Ne)){let Ce=he.update(C),Le=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),tt.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),tt.copy(Ce.boundingSphere.center)),tt.applyMatrix4(C.matrixWorld).applyMatrix4($e)),Array.isArray(Le)){let He=Ce.groups;for(let Ze=0,_t=He.length;Ze<_t;Ze++){let Ue=He[Ze],pt=Le[Ue.materialIndex];pt&&pt.visible&&w.push(C,Ce,pt,j,tt.z,Ue,G)}}else Le.visible&&w.push(C,Ce,Le,j,tt.z,null,G)}}}let Re=C.children;for(let Ne=0,Ce=Re.length;Ne<Ce;Ne++)It(Re[Ne],G,j,X)}function Dn(C,G,j,X){let{opaque:Z,transmissive:Re,transparent:Ne}=C;b.setupLightsView(j),Ge===!0&&ne.setGlobalState(T.clippingPlanes,j),X&&ve.viewport(J.copy(X)),Z.length>0&&$t(Z,G,j),Re.length>0&&$t(Re,G,j),Ne.length>0&&$t(Ne,G,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Si(C,G,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Ue=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new qn(1,1,{generateMipmaps:!0,type:Ue?os:Mi,minFilter:Ss,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Re=b.state.transmissionRenderTarget[X.id],Ne=X.viewport||J;Re.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);let Ce=T.getRenderTarget(),Le=T.getActiveCubeFace(),He=T.getActiveMipmapLevel();T.setRenderTarget(Re),T.getClearColor(z),$=T.getClearAlpha(),$<1&&T.setClearColor(16777215,.5),T.clear(),Ve&&Pe.render(j);let Ze=T.toneMapping;T.toneMapping=Ms;let _t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Ge===!0&&ne.setGlobalState(T.clippingPlanes,X),$t(C,j,X),qe.updateMultisampleRenderTarget(Re),qe.updateRenderTargetMipmap(Re),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let pt=0,Kt=G.length;pt<Kt;pt++){let Ot=G[pt],{object:Lt,geometry:Nn,material:Oe,group:Zn}=Ot;if(Oe.side===Yn&&Lt.layers.test(X.layers)){let St=Oe.side;Oe.side=ai,Oe.needsUpdate=!0,on(Lt,j,X,Nn,Oe,Zn),Oe.side=St,Oe.needsUpdate=!0,Ue=!0}}Ue===!0&&(qe.updateMultisampleRenderTarget(Re),qe.updateRenderTargetMipmap(Re))}T.setRenderTarget(Ce,Le,He),T.setClearColor(z,$),_t!==void 0&&(X.viewport=_t),T.toneMapping=Ze}function $t(C,G,j){let X=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Re=C.length;Z<Re;Z++){let Ne=C[Z],{object:Ce,geometry:Le,group:He}=Ne,Ze=Ne.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),Ce.layers.test(j.layers)&&on(Ce,G,j,Le,Ze,He)}}function on(C,G,j,X,Z,Re){D!==null&&Z.isNodeMaterial&&D.setObject(C,Z),C.onBeforeRender(T,G,j,X,Z,Re),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(T,G,j,X,C,Re),Z.transparent===!0&&Z.side===Yn&&Z.forceSinglePass===!1?(Z.side=ai,Z.needsUpdate=!0,T.renderBufferDirect(j,G,X,Z,C,Re),Z.side=vs,Z.needsUpdate=!0,T.renderBufferDirect(j,G,X,Z,C,Re),Z.side=Yn):T.renderBufferDirect(j,G,X,Z,C,Re),C.onAfterRender(T,G,j,X,Z,Re)}function dn(C){let G=0;for(let j of C)j.texture!==null&&G++;return G}function bi(C,G,j){G.isScene!==!0&&(G=nt);let X=Be.get(C),Z=b.state.lights,Re=b.state.shadowsArray,Ne=Z.state.version,Ce=re.getParameters(C,Z.state,Re,G,j,b.state.lightProbeGridArray),Le=re.getProgramCacheKey(Ce),He=X.programs;X.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,X.fog=G.fog;let Ze=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;X.envMap=P.get(C.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",Ee),He=new Map,X.programs=He,X.programVariants=new Map);let _t=He.get(Le);if(_t!==void 0){if(X.currentProgram===_t&&X.lightsStateVersion===Ne)return Zt(C,Ce),_t}else Ce.uniforms=re.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,j,Ce),C.onBeforeCompile(Ce,T),_t=re.acquireProgram(Ce,Le),He.set(Le,_t),X.uniforms=Ce.uniforms;let Ue=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=ne.uniform),Zt(C,Ce),X.needsLights=hc(C),X.lightsStateVersion=Ne,X.needsLights&&(Ue.ambientLightColor.value=Z.state.ambient,Ue.sunLights.value=Z.state.sun,Ue.sunLightShadows.value=Z.state.sunShadow,Ue.directionalLights.value=Z.state.directional,Ue.directionalLightShadows.value=Z.state.directionalShadow,Ue.spotLights.value=Z.state.spot,Ue.spotLightShadows.value=Z.state.spotShadow,Ue.rectAreaLights.value=Z.state.rectArea,Ue.ltc_1.value=Z.state.rectAreaLTC1,Ue.ltc_2.value=Z.state.rectAreaLTC2,Ue.pointLights.value=Z.state.point,Ue.pointLightShadows.value=Z.state.pointShadow,Ue.hemisphereLights.value=Z.state.hemi,Ue.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ue.sunShadowCascade.value=Z.state.sunShadowCascade,Ue.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ue.spotLightMatrix.value=Z.state.spotLightMatrix,Ue.spotLightMap.value=Z.state.spotLightMap,Ue.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=dn(b.state.lightProbeGridArray),X.currentProgram=_t,X.uniformsList=null,_t}function Ao(C,G,j,X,Z){let Re=Be.get(C),Ne=Re.currentProgram.id+","+X+","+Z,Ce=Re.programVariants.get(Ne);return Ce===void 0?(Ce=bi(C,G,j),Re.programVariants.set(Ne,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=X,Re.toneMapping=Z),Ce}function pn(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Pa.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Zt(C,G){let j=Be.get(C);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function Oi(C,G,j,X,Z){G.isScene!==!0&&(G=nt),qe.resetTextureUnits();let Re=G.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?G.environment:null,Ce=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:rt.workingColorSpace,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,He=P.get(X.envMap||Ne,Le),Ze=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_t=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!j.morphAttributes.position,pt=!!j.morphAttributes.normal,Kt=!!j.morphAttributes.color,Ot=Ms;X.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ot=T.toneMapping);let Lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Nn=Lt!==void 0?Lt.length:0,Oe=Be.get(X),Zn=b.state.lights;if(Ge===!0&&(K===!0||C!==E)){let kt=C===E&&X.id===U;ne.setState(X,C,kt)}let St=!1,zr=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Zn.state.version||Z.isBatchedMesh&&Oe.batching===!1||!Z.isBatchedMesh&&Oe.batching===!0||Z.isBatchedMesh&&Oe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Oe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Oe.instancing===!1||!Z.isInstancedMesh&&Oe.instancing===!0||Z.isSkinnedMesh&&Oe.skinning===!1||!Z.isSkinnedMesh&&Oe.skinning===!0||Z.isInstancedMesh&&Oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Oe.instancingMorph===!1&&Z.morphTexture!==null||Oe.envMap!==He||X.fog===!0&&Oe.fog!==Re||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ne.numPlanes||Oe.numIntersection!==ne.numIntersection)||Oe.vertexAlphas!==Ze||Oe.vertexTangents!==_t||Oe.morphTargets!==Ue||Oe.morphNormals!==pt||Oe.morphColors!==Kt||Oe.morphTargetsCount!==Nn||Oe.numLightProbeGrids!==dn(b.state.lightProbeGridArray)?St=!0:(Oe.outputColorSpace!==Ce||Oe.toneMapping!==Ot)&&(zr=!0):(St=!0,Oe.__version=X.version);let On=Oe.currentProgram;(St===!0||zr===!0)&&(On=zr===!0?Ao(X,G,Z,Ce,Ot):bi(X,G,Z),D&&X.isNodeMaterial&&D.onUpdateProgram(X,On,Oe));let fc=!1,lr=!1,Vr=!1,vt=On.getUniforms(),bn=Oe.uniforms;if(ve.useProgram(On.program)&&(fc=!0,lr=!0,Vr=!0),X.id!==U&&(U=X.id,lr=!0),fc||E!==C){ve.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",C.projectionMatrix),vt.setValue(H,"viewMatrix",C.matrixWorldInverse);let mn=vt.map.cameraPosition;mn!==void 0&&mn.setValue(H,Ct.setFromMatrixPosition(C.matrixWorld)),Xe.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,lr=!0,Vr=!0)}if(Oe.needsLights&&(Zn.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",Zn.state.sunShadowMap,qe),Zn.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",Zn.state.directionalShadowMap,qe),Zn.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",Zn.state.spotShadowMap,qe),Zn.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",Zn.state.pointShadowMap,qe)),Z.isSkinnedMesh){vt.setOptional(H,Z,"bindMatrix"),vt.setOptional(H,Z,"bindMatrixInverse");let kt=Z.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),vt.setValue(H,"boneTexture",kt.boneTexture,qe))}Z.isBatchedMesh&&(vt.setOptional(H,Z,"batchingTexture"),vt.setValue(H,"batchingTexture",Z._matricesTexture,qe),vt.setOptional(H,Z,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",Z._indirectTexture,qe),vt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",Z._colorsTexture,qe));let Ki=j.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&F.update(Z,j,On),(lr||Oe.receiveShadow!==Z.receiveShadow)&&(Oe.receiveShadow=Z.receiveShadow,vt.setValue(H,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&G.environment!==null&&(bn.envMapIntensity.value=G.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=v2()),lr){if(vt.setValue(H,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&Ua(bn,Vr),Re&&X.fog===!0&&Se.refreshFogUniforms(bn,Re),Se.refreshMaterialUniforms(bn,X,te,ce,b.state.transmissionRenderTarget[C.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let kt=M,mn=0;for(let as of b.state.lightProbeGridArray)as.texture!==null&&(kt.textures[mn]=as.texture,kt.min[mn]=as.boundingBox.min,kt.max[mn]=as.boundingBox.max,kt.resolution[mn]=as.resolution,kt.intensity[mn]=as.intensity,mn++);for(let as in kt)kt[as].length=mn;bn.probesSH.value=kt.textures,bn.probesMin.value=kt.min,bn.probesMax.value=kt.max,bn.probesResolution.value=kt.resolution,bn.probesIntensity.value=kt.intensity}Pa.upload(H,pn(Oe),bn,qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Pa.upload(H,pn(Oe),bn,qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(H,"center",Z.center),vt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),vt.setValue(H,"normalMatrix",Z.normalMatrix),vt.setValue(H,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let kt=X.uniformsGroups;for(let mn=0,as=kt.length;mn<as;mn++){let Gm=kt[mn];le.update(Gm,On),le.bind(Gm,On)}}return On}function Ua(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function hc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,G,j){let X=Be.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Be.get(C.texture).__webglTexture=G,Be.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let j=Be.get(C);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,j=0){O=C,V=G,k=j;let X=null,Z=!1,Re=!1;if(C){let Ce=Be.get(C);if(Ce.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),J.copy(C.viewport),ae.copy(C.scissor),Te=C.scissorTest,ve.viewport(J),ve.scissor(ae),ve.setScissorTest(Te),U=-1;return}else if(Ce.__webglFramebuffer===void 0)qe.setupRenderTarget(C);else if(Ce.__hasExternalTextures)qe.rebindTextures(C,Be.get(C.texture).__webglTexture,Be.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ze=C.depthTexture;if(Ce.__boundDepthTexture!==Ze){if(Ze!==null&&Be.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(C)}}let Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);let He=Be.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[G])?X=He[G][j]:X=He[G],Z=!0):C.samples>0&&qe.useMultisampledRTT(C)===!1?X=Be.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[j]:X=He,J.copy(C.viewport),ae.copy(C.scissor),Te=C.scissorTest}else J.copy(pe).multiplyScalar(te).round(),ae.copy(ye).multiplyScalar(te).round(),Te=me;if(j!==0&&(X=N),ve.bindFramebuffer(H.FRAMEBUFFER,X)&&ve.drawBuffers(C,X),ve.viewport(J),ve.scissor(ae),ve.setScissorTest(Te),Z){let Ce=Be.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,j)}else if(Re){let Ce=G;for(let Le=0;Le<C.textures.length;Le++){let He=Be.get(C.textures[Le]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Le,He.__webglTexture,j,Ce)}}else if(C!==null&&j!==0){let Ce=Be.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,j)}U=-1};function ar(C){let G=Be.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=Xe.textureFormatReadable(C.format),G.__typeReadable=Xe.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,j,X,Z,Re,Ne,Ce=0){if(!(C&&C.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Array.isArray(Le)&&(Le=Le[0]),Le){let He=ve.getBoundFramebuffer(H.READ_FRAMEBUFFER);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Le);try{let Ze=C.textures[Ce],_t=Ze.format,Ue=Ze.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let pt=ar(Ze);if(pt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-X&&j>=0&&j<=C.height-Z&&H.readPixels(G,j,X,Z,_e.convert(_t),_e.convert(Ue),Re)}finally{ve.bindFramebuffer(H.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,G,j,X,Z,Re,Ne,Ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne]),Array.isArray(Le)&&(Le=Le[0]),Le)if(G>=0&&G<=C.width-X&&j>=0&&j<=C.height-Z){let He=ve.getBoundFramebuffer(H.READ_FRAMEBUFFER);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Le);let Ze=C.textures[Ce],_t=Ze.format,Ue=Ze.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let pt=ar(Ze);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Kt),H.bufferData(H.PIXEL_PACK_BUFFER,Re.byteLength,H.STREAM_READ),H.readPixels(G,j,X,Z,_e.convert(_t),_e.convert(Ue),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(H.READ_FRAMEBUFFER,He);let Ot=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await lx(H,Ot,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Kt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Re),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Kt),H.deleteSync(Ot),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,j=0){let X=Math.pow(2,-j),Z=Math.floor(C.image.width*X),Re=Math.floor(C.image.height*X),Ne=G!==null?G.x:0,Ce=G!==null?G.y:0;qe.setTexture2D(C,0),ve.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ne,Ce,Z,Re),ve.unbindTexture()},this.copyTextureToTexture=function(C,G,j=null,X=null,Z=0,Re=0){let Ne,Ce,Le,He,Ze,_t,Ue,pt,Kt,Ot=C.isCompressedTexture?C.mipmaps[Re]:C.image;if(j!==null)Ne=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,Ze=j.min.y,_t=j.isBox3?j.min.z:0;else{let vt=Math.pow(2,-Z);Ne=Math.floor(C.width*vt),Ce=Math.floor(C.height*vt),C.isDataArrayTexture?Le=Ot.depth:C.isData3DTexture?Le=Math.floor(Ot.depth*vt):Le=1,He=0,Ze=0,_t=0}X!==null?(Ue=X.x,pt=X.y,Kt=X.z):(Ue=0,pt=0,Kt=0);let Lt=_e.convert(G.format),Nn=_e.convert(G.type),Oe;G.isData3DTexture?(qe.setTexture3D(G,0),Oe=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(qe.setTexture2DArray(G,0),Oe=H.TEXTURE_2D_ARRAY):(qe.setTexture2D(G,0),Oe=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let Zn=ve.getParameter(H.UNPACK_ROW_LENGTH),St=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),zr=ve.getParameter(H.UNPACK_SKIP_PIXELS),On=ve.getParameter(H.UNPACK_SKIP_ROWS),fc=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,Ot.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ot.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,He),ve.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,_t);let lr=C.isDataArrayTexture||C.isData3DTexture,Vr=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let vt=Be.get(C),bn=Be.get(G),Ki=Be.get(vt.__renderTarget),kt=Be.get(bn.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Ki.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let mn=0;mn<Le;mn++)lr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.get(C).__webglTexture,Z,_t+mn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.get(G).__webglTexture,Re,Kt+mn)),H.blitFramebuffer(He,Ze,He+Ne,Ze+Ce,Ue,pt,Ue+Ne,pt+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Be.has(C)){let vt=Be.get(C),bn=Be.get(G);ve.bindFramebuffer(H.READ_FRAMEBUFFER,I),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let Ki=0;Ki<Le;Ki++)lr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,Z,_t+Ki):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,Z),Vr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bn.__webglTexture,Re,Kt+Ki):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bn.__webglTexture,Re),Z!==0?H.blitFramebuffer(He,Ze,He+Ne,Ze+Ce,Ue,pt,Ue+Ne,pt+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):Vr?H.copyTexSubImage3D(Oe,Re,Ue,pt,Kt+Ki,He,Ze,Ne,Ce):H.copyTexSubImage2D(Oe,Re,Ue,pt,He,Ze,Ne,Ce);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Vr?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Oe,Re,Ue,pt,Kt,Ne,Ce,Le,Lt,Nn,Ot.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,Re,Ue,pt,Kt,Ot.width,Ot.height,Le,Lt,Ot.data):H.texSubImage3D(Oe,Re,Ue,pt,Kt,Ne,Ce,Le,Lt,Nn,Ot):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Re,Ue,pt,Ne,Ce,Lt,Nn,Ot.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Re,Ue,pt,Ot.width,Ot.height,Lt,Ot.data):H.texSubImage2D(H.TEXTURE_2D,Re,Ue,pt,Ne,Ce,Lt,Nn,Ot);ve.pixelStorei(H.UNPACK_ROW_LENGTH,Zn),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,St),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,zr),ve.pixelStorei(H.UNPACK_SKIP_ROWS,On),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,fc),Re===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),ve.unbindTexture()},this.initRenderTarget=function(C){Be.get(C).__webglFramebuffer===void 0&&qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qe.setTextureCube(C,0):C.isData3DTexture?qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qe.setTexture2DArray(C,0):qe.setTexture2D(C,0),ve.unbindTexture()},this.resetState=function(){V=0,k=0,O=null,ve.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var M2=new Float64Array(1),D3=new Int32Array(M2.buffer);function sm(s,e){if(e===Cp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ca||e===sc){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ca)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function qx(s){let e=new Map,t=new Map,n=s.clone();return Yx(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Yx(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Yx(s.children[n],e.children[n],t)}var Qh=class extends qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hm(t)}),this.register(function(t){return new fm(t)}),this.register(function(t){return new dm(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new bm(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new mm(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new xm(t)}),this.register(function(t){return new um(t)}),this.register(function(t){return new ym(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new Mm(t)}),this.register(function(t){return new vm(t)}),this.register(function(t){return new lm(t)}),this.register(function(t){return new ef(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ef(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Tm(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ni.extractUrlBase(e);o=Ni.resolveURL(c,this.path)}else o=Ni.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===jx){try{o[ht.KHR_BINARY_GLTF]=new Am(e)}catch(f){i&&i(f);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Dm(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case ht.KHR_MATERIALS_UNLIT:o[f]=new cm;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[f]=new Em(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[f]=new Rm;break;case ht.KHR_MESH_QUANTIZATION:o[f]=new Cm;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function S2(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Yt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lm=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ke(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ln);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new tr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ql(u),c.distance=f;break;case"spot":c=new Nr(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Es(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},cm=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return xi}extendParams(e,t,n){let i=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(i)}},um=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},hm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(r,r)}return Promise.all(i)}},fm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},dm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},pm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},mm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},gm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},_m=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(r[0],r[1],r[2],Ln),Promise.all(i)}},xm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ym=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(r[0],r[1],r[2],Ln),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qt)),Promise.all(i)}},vm=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Mm=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Yt(this.parser,e,this.name)!==null?oi:null}extendMaterialParams(e,t){let n=Yt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Sm=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},bm=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},wm=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ef=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},Tm=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==$i.TRIANGLES&&c.mode!==$i.TRIANGLE_STRIP&&c.mode!==$i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let _=new et,m=new q,x=new Di,v=new q(1,1,1),S=new _o(p.geometry,p.material,h);for(let w=0;w<h;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),S.setMatrixAt(w,_.compose(m,x,v));let M=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];S.instanceColor=new ss(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let g=S.geometry;M=new un,M.name=g.name;for(let y in g.attributes)M.setAttribute(y,g.attributes[y]);for(let y in g.morphAttributes)M.morphAttributes[y]=g.morphAttributes[y];g.index!==null&&M.setIndex(g.index),M.morphTargetsRelative=g.morphTargetsRelative;for(let y of g.groups)M.addGroup(y.start,y.count,y.materialIndex);g.boundingBox!==null&&(M.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(M.boundingSphere=g.boundingSphere.clone()),M.drawRange.start=g.drawRange.start,M.drawRange.count=g.drawRange.count,M.userData=Object.assign({},g.userData),S.geometry=M}let b=l[w];M.setAttribute(w,new ss(b.array,b.itemSize,b.normalized))}sn.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},jx="glTF",cc=12,$x={JSON:1313821514,BIN:5130562},Am=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,cc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-cc,r=new DataView(e,cc),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===$x.JSON){let c=new Uint8Array(e,cc+o,a);this.content=n.decode(c)}else if(l===$x.BIN){let c=cc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Em=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Im[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Im[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Na[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}f(d)},a,c,Ln,h)})})}},Rm=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Cm=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},tf=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,_=p-c,m=-2*d+3*h,x=d-h,v=1-m,S=x-h+f;for(let M=0;M!==a;M++){let w=o[_+M+a],b=o[_+M+l]*u,g=o[p+M+a],y=o[p+M]*u;r[M]=v*w+S*b+m*g+x*y}return r}},b2=new Di,Pm=class extends tf{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return b2.fromArray(r).normalize().toArray(r),r}},$i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zx={9728:Ft,9729:vn,9984:Ea,9985:rh,9986:Jl,9987:Ss},Kx={33071:Gi,33648:ua,10497:Er},rm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Im={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},w2={CUBICSPLINE:void 0,LINEAR:po,STEP:fo},om={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function T2(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $s({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vs})),s.DefaultMaterial}function bo(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Es(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function A2(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function E2(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function R2(s){let e,t=s.extensions&&s.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+am(t.attributes):e=s.indices+":"+am(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+am(s.targets[n]);return e}function am(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Lm(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function C2(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var P2=new et,Dm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Wl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Yl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return bo(r,a,i),Es(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ni.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=rm[i.type],a=Na[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ut(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=rm[i.type],c=Na[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,_,m;if(d&&d!==f){let x=Math.floor(h/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,S=t.cache.get(v);S||(_=new c(a,x*d,i.count*d/u),S=new Cr(_,d/u),t.cache.add(v,S)),m=new Pr(S,l,h%d/u,p)}else a===null?_=new c(i.count*l):_=new c(a,h,i.count*l),m=new Ut(_,l,p);if(i.sparse!==void 0){let x=rm.SCALAR,v=Na[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new v(o[1],S,i.sparse.count*x),b=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,y=w.length;g<y;g++){let A=w[g];if(m.setX(A,b[g*l]),l>=2&&m.setY(A,b[g*l+1]),l>=3&&m.setZ(A,b[g*l+2]),l>=4&&m.setW(A,b[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Zx[h.magFilter]||vn,u.minFilter=Zx[h.minFilter]||Ss,u.wrapS=Kx[h.wrapS]||Er,u.wrapT=Kx[h.wrapT]||Er,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ft&&u.minFilter!==vn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let x=new En(m);x.needsUpdate=!0,d(x)}),t.load(Ni.resolveURL(h,r.path),_,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Es(h,o),h.userData.mimeType=o.mimeType||C2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ma,_i.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new va,_i.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $s}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let f=i[ht.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Ln),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,qt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Yn);let u=r.alphaMode||om.OPAQUE;if(u===om.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===om.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==xi&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==xi&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==xi){let f=r.emissiveFactor;a.emissive=new ke().setRGB(f[0],f[1],f[2],Ln)}return r.emissiveTexture!==void 0&&o!==xi&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Es(f,r),t.associations.set(f,{materials:e}),r.extensions&&bo(i,f,r),f})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Jx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=R2(c),f=i[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=Jx(new un,c,t),c.mode===$i.TRIANGLE_STRIP?h=h.then(d=>sm(d,sc)):c.mode===$i.TRIANGLE_FAN&&(h=h.then(d=>sm(d,Ca))),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?T2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],m=o[d],x,v=c[d];if(m.mode===$i.TRIANGLES||m.mode===$i.TRIANGLE_STRIP||m.mode===$i.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=S&&M?new Dl(_,v):new en(_,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===$i.LINES)x=new Ol(_,v);else if(m.mode===$i.LINE_STRIP)x=new xo(_,v);else if(m.mode===$i.LINE_LOOP)x=new Ul(_,v);else if(m.mode===$i.POINTS)x=new Fl(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&E2(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Es(x,r),m.extensions&&bo(i,x,m),t.assignFinalMaterial(x),f.push(x)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&bo(i,f[0],r),f[0];let h=new Xn;r.extensions&&bo(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new yn(Xh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new er(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new et;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nl(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],p=i.samplers[d.sampler],_=d.target,m=_.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",v)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],_=f[3],m=f[4],x=[];for(let S=0,M=h.length;S<M;S++){let w=h[S],b=d[S],g=p[S],y=_[S],A=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let T=n._createAnimationTracks(w,b,g,y,A);if(T)for(let L=0;L<T.length;L++)x.push(T[L])}let v=new Gl(r,void 0,x);return Es(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,P2)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new q().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new xa:c.length>1?u=new Xn:c.length===1?u=c[0]:u=new sn,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Es(u,r),r.extensions&&bo(n,u,r),r.matrix!==void 0){let f=new et;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Xn;n.name&&(r.name=i.createUniqueName(n.name)),Es(r,n),n.extensions&&bo(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(qx(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof _i||h instanceof En)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Fr[r.path]===Fr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Fr[r.path]){case Fr.weights:u=Ks;break;case Fr.rotation:u=Js;break;case Fr.translation:case Fr.scale:u=Dr;break;default:n.itemSize===1?u=Ks:u=Dr;break}let f=i.interpolation!==void 0?w2[i.interpolation]:po,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let _=new u(l[d]+"."+Fr[r.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Lm(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Js?Pm:tf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function I2(s,e,t){let n=e.attributes,i=new ri;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new q(l[0],l[1],l[2]),new q(c[0],c[1],c[2])),a.normalized){let u=Lm(Na[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new q,l=new q;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let _=Lm(Na[h.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new gi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Jx(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Im[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Es(s,e),I2(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?A2(s,e.targets,t):s})}var Nm=new WeakMap,L2=new URL("../libs/draco/draco_decoder.wasm",document.baseURI).toString(),D2=new URL("../libs/draco/draco_wasm_wrapper.js",document.baseURI).toString(),N2=new URL("../libs/draco/draco_decoder.js",document.baseURI).toString(),V3={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",document.baseURI).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",document.baseURI).toString()},nf=class extends qi{constructor(e){super(e),this.decoderPaths={js:D2,wasm:L2,dep_js:N2},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Ni.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Ni.resolveURL("draco_decoder.wasm",e),t.dep_js=Ni.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new Qs(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,qt,n).catch(n)}decodeDracoFile(e,t,n,i,r=Ln,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Nm.has(e)){let l=Nm.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,u)=>{i._callbacks[r]={resolve:c,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Nm.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new un;e.index&&t.setIndex(new Ut(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:o,stride:a,vertexColorSpace:l}=e.attributes[n],c;if(o===a)c=new Ut(r,o);else{let u=new Cr(r,a);c=new Pr(u,o,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==qt)return;let n=new ke;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),rt.colorSpaceToWorking(n,qt),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Qs(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let o=O2.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function O2(){let s,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(f){u({draco:f})},DracoDecoderModule(s)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let f=u.draco,h=new f.Decoder;try{let d=t(f,h,new Int8Array(l),c),p=d.attributes.map(_=>_.array.buffer);d.index&&p.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},p)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{f.destroy(h)}});break}};function t(o,a,l,c){let u=c.attributeIDs,f=c.attributeTypes,h,d,p=a.GetEncodedGeometryType(l);if(p===o.TRIANGULAR_MESH)h=new o.Mesh,d=a.DecodeArrayToMesh(l,l.byteLength,h);else if(p===o.POINT_CLOUD)h=new o.PointCloud,d=a.DecodeArrayToPointCloud(l,l.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let _={index:null,attributes:[]};for(let m in u){let x=self[f[m]],v,S;if(c.useUniqueIDs)S=u[m],v=a.GetAttributeByUniqueId(h,S);else{if(S=a.GetAttributeId(h,o[u[m]]),S===-1)continue;v=a.GetAttribute(h,S)}let M=i(o,a,h,m,x,v);m==="color"&&(M.vertexColorSpace=c.vertexColorSpace),_.attributes.push(M)}return p===o.TRIANGULAR_MESH&&(_.index=n(o,a,h)),o.destroy(h),_}function n(o,a,l){let u=l.num_faces()*3,f=u*4,h=o._malloc(f);a.GetTrianglesUInt32Array(l,f,h);let d=new Uint32Array(o.HEAPF32.buffer,h,u).slice();return o._free(h),{array:d,itemSize:1}}function i(o,a,l,c,u,f){let h=l.num_points(),d=f.num_components(),p=r(o,u),_=d*u.BYTES_PER_ELEMENT,m=Math.ceil(_/4)*4,x=m/u.BYTES_PER_ELEMENT,v=h*_,S=h*m,M=o._malloc(v);a.GetAttributeDataArrayForAllPoints(l,f,p,v,M);let w=new u(o.HEAPF32.buffer,M,v/u.BYTES_PER_ELEMENT),b;if(_===m)b=w.slice();else{b=new u(S/u.BYTES_PER_ELEMENT);let g=0;for(let y=0;y<h;y++){for(let A=0;A<d;A++)b[g+A]=w[y*d+A];g+=x}}return o._free(M),{name:c,count:h,itemSize:d,array:b,stride:x}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var sf=[[0,0,[-5.1,24.1,-46,-4.9,22.5,-46.6,-4.6,20.1,-48.4,-3.7,18.6,-50.8,-2.6,17.5,-53.7,-1.7,16.9,-56,-1.2,16.8,-58.8,-2.1,17.3,-61.7,-3.9,18.5,-64.5,-4.9,19.2,-66.1]],[0,1,[-2.6,24.2,-46.1,-2.4,22.4,-46.7,-2.1,20.3,-48.5,-1.5,18.8,-50.7,-.7,17.6,-53.5,-.3,16.9,-56,0,16.8,-58.8,-.5,17.3,-61.4,-2,18.6,-64.5,-2.5,19.2,-66.2]],[0,2,[-.1,24.1,-46.1,.1,22.3,-46.7,.5,19.8,-48.9,.9,18.2,-51.6,1.3,17.2,-54.5,1.4,16.7,-57.7,1.1,16.9,-60.5,.1,18.4,-64,-.2,19.2,-66.1]],[0,3,[2.5,24.1,-46,2.4,22.3,-46.8,1.8,20.7,-48.9,.8,19.5,-52.1,-.3,18.4,-55.5,-.6,18,-57.8,.2,18,-61.3,1.8,18.4,-64.1,2.6,19.1,-66.1]],[0,4,[5.1,24.2,-46,4.9,22.8,-46.6,4.4,20.8,-48.7,3.2,19.6,-51.3,1.8,18.9,-54.3,1,18.2,-56.3,.8,17.9,-59.4,2,18,-62.1,4.3,18.7,-64.9,5,19.1,-66.2]],[1,0,[-21.2,24.2,-46.2,-21.7,22.9,-46.7,-22.5,21.4,-47.4,-23.5,19.9,-48.7,-24.3,19.3,-50.6,-25.7,19.4,-52.7,-26.2,19,-53.5]],[1,1,[-18.7,24.2,-46.3,-19.6,22.5,-46.8,-20.7,20.9,-47.7,-22,19.3,-49.3,-23,18.8,-51.2,-24,19.2,-54.1,-24.4,19,-55.2]],[1,2,[-16.1,24.1,-46.2,-17.3,22.7,-46.8,-18.7,20.5,-47.7,-20.3,19,-49.5,-21.6,18.5,-52,-22.1,18.8,-54.7,-22.6,19.2,-56.8]],[1,3,[-13.8,24,-46.1,-15,23.2,-46.5,-17.4,21.1,-46.9,-19.7,19.7,-48.2,-21.2,18.8,-50.4,-21.6,18.6,-53.4,-21.1,18.8,-56.4,-20.8,19.2,-58.5]],[1,4,[-11,24,-46.3,-11.9,22.6,-46.5,-14.3,20.4,-46.7,-17.1,19.5,-46.8,-20.3,18.7,-46.8,-22.9,18.2,-48.1,-23.5,17.7,-50.2,-22.1,17.9,-53.1,-20.2,18.2,-55.8,-18.7,18.7,-58.6,-18.9,19.2,-60.5]],[2,0,[11,24.1,-46.3,11.7,22.3,-46.3,13.5,19.9,-46.6,15.6,18.6,-46.7,18.8,17.6,-46.9,22,16.9,-47.8,23.1,16.8,-49.9,22,17.3,-53.2,20.2,18,-56,18.8,18.7,-58.6,18.7,19.3,-60.6]],[2,1,[13.7,24.1,-46.3,14.6,21.7,-46.4,16.6,19.6,-46.6,20.2,17.9,-46.7,22.8,17.1,-47.9,23.4,17.1,-50.7,22,17.8,-53.9,20.6,18.6,-56.8,20.7,19.2,-58.8]],[2,2,[16.3,24,-46.3,17.6,22.1,-46.6,19.3,20.4,-47.3,21.4,18.8,-49,22.5,18.4,-52.1,22.5,18.8,-55.2,22.3,19.1,-56.9]],[2,3,[18.7,24.1,-46.1,19.4,23.3,-46.7,20.5,21.5,-47.7,21.9,20.1,-49.4,22.9,19.4,-51.6,23.5,19.1,-53.5,24.2,19.2,-55.2]],[2,4,[21.2,24.3,-46.3,21.6,23.2,-46.7,22.7,21.7,-47.7,23.6,20.4,-49,24.7,19.6,-50.7,25.7,19.4,-52.6,26.1,18.9,-53.5]],[3,0,[-26.4,24.2,-34.1,-26.7,23.1,-34.7,-26.8,20.4,-35.6,-26.9,19.1,-36.9,-28,18.1,-39,-30.5,18.8,-39.9,-31.9,19.3,-40.5]],[3,1,[-26.4,24.3,-31.7,-26.7,23.3,-32.2,-27.1,20.9,-33.5,-27.5,19.6,-35,-28.2,18.6,-36.7,-30,18.6,-37.8,-31.7,19.2,-38.1]],[3,2,[-26.6,24.2,-29.5,-26.6,22.7,-30.4,-26.7,21.3,-31.5,-27.3,19.9,-33,-28.7,19.2,-34.3,-31.1,19.3,-35.3,-31.8,18.9,-35.6]],[3,3,[-26.5,24.2,-27,-26.7,22.9,-27.8,-26.8,21.4,-29,-27.4,20,-30.6,-28.6,19.2,-31.9,-31,19.3,-32.8,-31.7,18.9,-33.2]],[3,4,[-26.6,24.2,-24.5,-26.8,22.8,-25.4,-27.1,21.7,-26.4,-27.6,20.1,-28,-28.8,19.3,-29.4,-31,19.3,-30.2,-31.7,19,-30.8]],[4,0,[26.6,24,-24.4,26.6,22,-25.1,26.6,19.9,-27.3,26.6,18.6,-29.8,26.6,17.4,-33.4,26.7,16.7,-36.4,27.7,17,-39.3,30.2,18.6,-40,31.7,19.4,-40.5]],[4,1,[26.6,24,-26.9,26.7,22.2,-27.6,26.9,19.5,-29.8,27.2,18,-32.7,27.5,17.2,-35.3,29.5,18,-37.7,31.7,19.2,-38]],[4,2,[26.5,24.2,-29.3,26.8,23.2,-29.9,27.2,21.2,-30.8,27.7,19.5,-32.4,28.7,18.6,-34,30.4,18.8,-35,31.9,19.2,-35.5]],[4,3,[26.6,24.4,-32,26.7,23,-32.6,27.1,22,-33.1,28.1,20.6,-33.7,29.5,19.7,-33.8,31.3,19.4,-33.2,31.9,18.9,-33.3]],[4,4,[26.2,24.2,-34.6,26.9,23.6,-34.5,27.6,21.9,-34.3,28.6,20.5,-33.8,29.7,19.6,-32.7,31,19.4,-31.4,31.9,19.2,-30.6]],[5,0,[-13.4,24.1,-19.8,-13.5,22.4,-19.3,-13.7,18.9,-18.4,-15.5,17,-16.6,-17.2,16.5,-14.7,-17.8,17.3,-11.9,-15.2,18.4,-10.5,-12.6,19.4,-9.7,-9.5,20.5,-8.8,-6.9,21.7,-7.6,-4.7,22.7,-6.1,-3,24.4,-3.5,-2.2,25.7,-1.4,-2,27.8,1.1,-1.9,30.3,2.9,-2.4,33.4,3.4,-4.5,35.1,3.7,-6.1,33.4,3.8]],[5,1,[-13.5,24.1,-24.9,-13.5,22.4,-24.1,-13.7,19.5,-22.5,-14.2,17.8,-20.4,-15.1,16.7,-17.7,-16,16.5,-14.9,-15.2,17.3,-12,-13.2,18.4,-10.6,-10,20,-9.8,-8.2,21.1,-9.1,-5.8,22.7,-7.6,-4.1,24.1,-6,-2.7,25.7,-4.1,-2.3,28.1,-1.5,-2.1,30.5,-.1,-2.5,33.7,.4,-4.5,34.9,.7,-6,33.5,.8]],[5,2,[-13.5,24.1,-27.4,-13.4,22.2,-26.3,-13.5,20.2,-24.2,-14,19.1,-21.8,-15.9,18.2,-18.5,-17.5,17.9,-16.2,-18.1,18.2,-13,-16.3,18.9,-11.2,-12.9,19.9,-10.4,-9.6,21,-9.8,-7.1,22.1,-9.1,-4.9,23.5,-7.7,-3.6,24.9,-6.1,-2.6,27.3,-3.5,-2.2,30.3,-1.7,-2.5,33.1,-1.1,-4.5,34.9,-.8,-6.1,33.6,-.7]],[5,3,[-13.4,24,-22.5,-13.5,22.3,-21.7,-13.6,19.2,-20.3,-14.3,17.5,-18.7,-16.2,16.5,-15.8,-16.9,16.8,-13.1,-15.5,17.9,-11.2,-12.5,19.5,-10.1,-9.7,20.8,-9.4,-7.5,21.9,-8.3,-5.3,23.1,-6.9,-3.6,24.3,-4.9,-2.4,25.8,-2.7,-2.1,28,-.1,-2,30.4,1.4,-2.4,33.6,1.9,-4.5,35,2.2,-6.1,33.7,2.3]],[5,4,[-13.4,24,-32.5,-13.5,22.4,-31.4,-13.6,20.6,-28.9,-13.9,19.5,-25.8,-14.2,18.7,-23.2,-15.4,18.2,-19.9,-16,17.8,-16.8,-16.1,18,-13.7,-14.4,18.7,-11.7,-11.9,19.8,-10.9,-8.3,21.4,-10.5,-6.1,23,-9.5,-4.3,24.8,-8.1,-3,27.1,-6.2,-2.6,30.5,-4.6,-2.3,33.1,-4.2,-4.2,35.1,-3.8,-6.1,33.5,-3.7]],[5,5,[-13.5,24.1,-29.9,-13.5,22.6,-29,-13.5,20.4,-26.5,-13.9,19.2,-23.6,-15,18.4,-20.5,-16.1,18,-18.1,-17.2,18,-14.9,-16.5,18.3,-12.2,-13.8,19.1,-10.9,-10.3,20.2,-10.3,-7.8,21.2,-9.9,-5.3,23.1,-8.5,-3.7,24.9,-7,-2.7,27.3,-4.9,-2.5,30.2,-3.3,-2.3,32.9,-2.7,-4.4,35.1,-2.3,-6,33.4,-2.3]],[6,0,[14.5,24.1,-32.3,14.3,22.2,-31.2,14.4,20.6,-28.9,14.7,19.5,-25.9,15.4,18.8,-23.2,16.8,18.3,-19.9,17.8,18,-17.5,18.6,18,-14,17.5,18.4,-11.9,14.4,19.4,-11,10.7,20.6,-10.6,8.2,21.7,-10.3,5.9,23.3,-9.2,4.1,25.2,-7.8,2.9,27.7,-5.9,2.4,30.7,-4.6,2.4,33.4,-4.1,4.5,35.1,-3.9,6.1,33.4,-3.8]],[6,1,[14.5,24,-27.3,14.5,21.9,-26.3,14.7,20,-23.8,15.1,19,-21.5,16.1,18,-17.5,16.3,17.9,-14.8,15.3,18.5,-12.2,12.5,19.6,-10.6,9.9,20.9,-10,6.9,22.4,-8.8,4.8,23.9,-7.3,3.4,25.6,-5.4,2.5,28,-2.9,2.1,30.7,-1.6,2.6,34.4,-1.1,5.1,34.7,-.8,6.1,33.3,-.8]],[6,2,[14.4,24,-24.9,14.4,22.2,-24,14.4,19.5,-22.4,15,17.7,-20.3,16.6,16.7,-17.2,18.1,16.6,-14.5,17.9,17.1,-12.1,15,18.4,-10.6,11.6,19.8,-9.8,9,20.8,-9.2,6.4,22,-8,4.6,23.5,-6.7,3,25.6,-4.1,2.4,27.4,-2.1,2.1,30.1,-.2,2.2,33.2,.4,4.4,35,.6,6.1,33.5,.7]],[6,3,[14.5,24.1,-29.8,14.5,22.3,-28.9,14.5,20.5,-26.6,14.8,19.4,-24,15.7,18.5,-20.9,16.9,18.1,-17.4,17.5,18,-15,16.2,18.4,-12,13.9,19.1,-10.9,9.8,20.4,-10.3,7.7,21.5,-9.6,5.1,23.4,-8.3,3.6,25.3,-6.6,2.7,27.5,-4.8,2.2,30.5,-3.2,2.5,33.6,-2.6,4.4,35.1,-2.4,6.1,33.5,-2.3]],[6,4,[14.6,24,-19.9,14.5,22.3,-19.2,14.8,18.8,-18.5,15.6,17,-16.4,16,16.7,-13.5,14.1,18,-10.8,12.1,19.2,-9.6,9.1,20.6,-8.6,6.8,21.9,-7.3,4.8,23,-5.5,3.3,24.3,-3.7,2.3,25.9,-1.1,2,28.2,1.6,1.9,30.5,2.9,2.3,33.7,3.5,4.6,34.9,3.6,6.1,33.5,3.7]],[6,5,[14.4,24.1,-22.4,14.6,22.7,-21.7,14.6,19.3,-20.5,15.3,17.4,-18.4,16.6,16.6,-15.8,17,16.8,-12.7,15.2,18.1,-10.9,12.2,19.8,-9.6,9.7,20.9,-9.2,7.3,22.1,-8,5.1,23.2,-6.5,3.6,24.5,-4.5,2.5,26,-2.2,2.1,28.4,.2,2,30.6,1.4,2.3,33.7,1.9,4.7,35,2.1,6,33.3,2.2]],[7,3,[-14.3,24.2,-39.2,-13.6,22.8,-39,-12.8,21,-38.6,-11.5,19.6,-38,-10,18.6,-37.1,-7.7,17.8,-35.8,-7.1,17.2,-36.1]],[7,3,[-11.6,24,-39.5,-11.9,22.4,-38.6,-12.2,19.6,-37.7,-12.3,17.4,-35.8,-12,16.1,-33.5,-11.4,15.5,-30.5,-10.8,15.6,-27.5,-10.4,15.9,-24.7,-9.8,16.5,-21.5,-9.3,17,-19.1,-7.9,17.4,-16.2,-7.1,17.5,-14.5]],[7,4,[-9.4,24,-39.2,-10.5,21.9,-38.6,-11.9,19.6,-37.4,-12.4,17.6,-35,-12.1,16.9,-31.9,-11.3,16.8,-28.8,-10.7,17.1,-25.7,-10,17.9,-22.4,-9,18.3,-19.7,-7.5,18.5,-17.5,-4.8,18.1,-15.2,-3.7,17.7,-14.1]],[7,5,[-17.1,24.2,-39.3,-16.5,22.8,-39.5,-15.1,19.4,-39.8,-13.2,18,-39.5,-10,18.3,-38.2,-7.8,18.9,-37.4,-4.7,19,-36.2,-3.4,17.5,-35.6]],[8,4,[-.2,22.8,-39.4,-.2,20.6,-39.5,-1.3,18.2,-40.2,-3,15.4,-41.7,-4,14.2,-43.6,-4.5,13.5,-47,-4.7,13.9,-49.7,-5.1,15.3,-52.6,-5.2,17.5,-54.2,-5.1,20.9,-55.2,-5,23.9,-55.5,-4.2,26.5,-56,-3.7,28.2,-56.5]],[8,4,[2.1,22.8,-39.2,2.3,20.8,-39.7,2.9,17.6,-40.5,3.6,15.1,-42.1,4.3,13.7,-44.6,4.6,13.7,-48.1,5,14.6,-51.5,5.2,16.2,-53.5,5.2,20,-55,4.8,23,-55.5,4.4,25.8,-56,3.4,28,-56.5]],[9,3,[28.7,25.2,34.8,29.8,25.2,36.1,33,26.6,38.2,34.5,26.5,40.2,35.1,25,43.3,34.9,22.2,45.6,34.6,19,45.6,34.7,17,44.2]],[9,3,[14.1,24.1,-39.9,13.8,22.3,-39.6,13.8,19.1,-39.7,13.1,17.2,-37.6,12.2,16.5,-34.7,11.4,16.5,-31.3,11.2,16.3,-28.6,10.7,16.2,-25.5,11.1,15.8,-22.4,11.1,15.3,-19.2,10.9,15.3,-16.6,9.5,15.2,-13.6,7.4,15.1,-11.9,4.1,15.2,-11.4,1.5,15.2,-10,.1,14.4,-7.5,0,13.7,-4.7,-.3,13.3,-2.3,-.3,13.8,1.8,.1,13.5,5.1,.1,14.3,7.8,.5,16.4,9.8,2.4,18.8,10.8,6.2,20.5,10.2,8.6,21.5,9.8,11.2,22.4,9.3,14.2,23.5,9.4,17.1,24.4,9.6,20,25.2,10.2,23.1,25.7,11.4,25.5,25.9,12.4,28.3,26,13.4,31.1,26,14.5,33.8,25.5,16.6,35.7,24.9,18.3,38.1,24.1,20.2,39.9,22.9,22.3,41.2,21.7,24.7,41.5,20.1,27.5,40.3,18.3,30,37.9,16.6,31.7,35.9,15.7,32.7]],[9,4,[28.7,25.1,32.4,29.9,25.2,33.5,32.7,26.6,35.8,34.6,27,38.2,35.9,26.3,40.9,36.4,24.6,43.7,36.4,22,45.7,36.4,18.9,45.4,36.6,17,44.3]],[9,4,[16.4,24.2,-39.9,16.3,22.6,-39.4,15.9,19.2,-39.2,15,17,-37.7,13.5,15.5,-35.7,12,14.8,-33,11.1,14.4,-30.2,10.7,13.9,-27.4,10.9,13.8,-24.2,11.4,13.4,-20.9,11.3,13.2,-18.2,10.5,13.2,-15.6,8.2,13.4,-13.1,5.7,13.6,-11.7,3,13.3,-10.3,.8,12.7,-8.5,-.3,12.1,-6.1,-.6,11.7,-3.1,0,11.2,.2,.2,11.2,3.2,.2,11.6,6.1,0,13.1,8.6,.1,16.2,9.7,1.1,19.1,10.5,3.2,21.3,10.4,6.3,22.7,10,9,23.7,9.6,12,24.7,9.4,14.7,25.6,9.4,17.4,26.5,9.7,20.3,27.4,10.3,23.3,27.8,11.4,26.1,28,12.7,28,28.1,13.2,31.3,28.1,14.5,34,27.4,16.8,35.6,27.1,17.8,38.3,26,19.9,40.1,25,22.3,41.2,23.8,24.7,41.7,22,27.7,40.6,20.5,30,37.9,18.9,31.7,35.8,18.3,32.7]]],Qx={PWMA:[[-14,26.75,-14,29.25,1],[-10,30,-1,21,1],[-14,29.25,-13.25,30,1],[-30,10.75,-14,26.75,1],[-13.25,30,-10,30,1],[-21,-18,-21,-14.25,0],[-21,-14.25,-30.25,-5,0],[-30.25,-5,-30.25,10.5,0],[-1,21,12.5,21,0],[-21.12,-18.11,-21,-18,0],[-30.25,10.5,-30,10.75,0],[12.5,21,12.7,20.93,0]],AIN1:[[-14,8.75,-13.25,9.5,1],[-18.25,1,-17,1,1],[-18.75,1.5,-18.25,1,1],[-14,4,-14,8.75,1],[-21.12,-23.19,-21,-23.25,1],[-21,-23.25,-19.75,-22,1],[-19,1.5,-18.75,1.5,1],[-13.25,9.5,-12,9.5,1],[-19.75,-22,-19.75,-.25,1],[-12,9.5,-5.75,15.75,1],[-17,1,-14,4,1],[-19,.5,-19,1.5,0],[-19.75,-.25,-19,.5,0],[12.5,15.75,12.7,15.85,0],[-5.75,15.75,12.5,15.75,0]],AIN2:[[29.75,-40.25,29.75,1.5,1],[-24.25,-24,-24.25,-30.75,1],[21.25,-48.75,29.75,-40.25,1],[29.75,1.5,23.75,7.5,1],[12.75,18.5,12.7,18.39,0],[-20.75,-48.75,21.25,-48.75,0],[-24.25,-45.25,-20.75,-48.75,0],[-21.12,-20.65,-21,-20.75,0],[23.75,7.5,12.75,18.5,0],[-21,-20.75,-24.25,-24,0],[-24.25,-30.75,-24.25,-45.25,0]],PWMB:[[-4,-25.75,-4,-24.25,1],[-6.5,-27,-5.25,-27,1],[-7.25,-27.75,-6.5,-27,1],[-7.25,-28.5,-7.25,-27.75,1],[11.25,-11.75,11.25,4,1],[6.5,-13.75,9.25,-13.75,1],[9.25,-13.75,11.25,-11.75,1],[-7.75,-29,-7.25,-28.5,1],[11.25,4,12.75,5.5,1],[-4,-24.25,6.5,-13.75,1],[12.75,5.5,12.7,5.69,1],[-5.25,-27,-4,-25.75,1],[-12.75,-34,-7.75,-29,0],[-21,-33.25,-15,-33.25,0],[-14.25,-34,-12.75,-34,0],[-15,-33.25,-14.25,-34,0],[-21.12,-33.35,-21,-33.25,0]],BIN1:[[-21,-28.25,-21,-27.75,1],[-21,-27.75,-22.5,-26.25,1],[-21.12,-28.27,-21,-28.25,1],[-22.5,-26.25,-22.5,-3.5,1],[-22.5,-3.5,-22.25,-3.25,1],[-22.25,-3.25,-22.25,-3,0],[-26.75,4.75,-22,9.5,0],[11.25,9.5,12.5,10.75,0],[-26.75,1.5,-26.75,4.75,0],[-22,9.5,11.25,9.5,0],[-22.25,-3,-26.75,1.5,0],[12.5,10.75,12.7,10.77,0]],BIN2:[[-7.75,-35.75,-7.75,-36.25,1],[13.5,-8,14.75,-6.75,1],[-21.12,-30.81,-21,-30.75,1],[9.75,-17.25,13.5,-13.5,1],[-18.5,-33.25,-18.5,-34.25,1],[14.75,-6.75,14.75,-5,1],[16.75,.25,16.75,4.25,1],[-5.5,-38.5,-4.5,-38.5,1],[9.75,-24,9.75,-17.25,1],[15.5,-2.25,16.75,-2.25,1],[14.75,-3,15.5,-2.25,1],[13.5,-9.5,13.5,-8,1],[-7.75,-36.25,-5.5,-38.5,1],[-21,-30.75,-18.5,-33.25,1],[-4.5,-38.5,-3,-37,1],[-3,-33.5,-3,-32.25,1],[-3,-32.25,1,-28.25,1],[13.5,-13.5,13.5,-9.5,0],[1,-28.25,2.25,-27,0],[14.75,-5,14.75,-3,0],[-18.5,-34.25,-15,-34.25,0],[-3,-37,-3,-33.5,0],[16.75,-2.25,16.75,.25,0],[-13.5,-35.75,-7.75,-35.75,0],[2.25,-27,6.75,-27,0],[12.75,8.25,12.7,8.23,0],[6.75,-27,9.75,-24,0],[-15,-34.25,-13.5,-35.75,0],[16.75,4.25,12.75,8.25,0]],STBY:[[-21.12,-25.73,-21,-25.75,1],[-15,-11.75,-10.5,-7.25,1],[-21,-25.75,-15,-19.75,1],[-10.5,7.25,-4.5,13.25,1],[-15,-19.75,-15,-11.75,1],[-10.5,-7.25,-10.5,7.25,1],[12.5,13.25,12.7,13.31,0],[-4.5,13.25,12.5,13.25,0]],ENC_LA:[[-11,-24.25,-11,-9,1],[-13.5,-27.25,-13.5,-26.75,1],[-13.5,-26.75,-11,-24.25,1],[-11,-9,-11,4,0],[-12.5,5.5,-12.7,5.69,0],[-11,4,-12.5,5.5,0]],ENC_LB:[[-15.25,5.75,-12.75,8.25,0],[-26,2.75,-23,5.75,0],[-13.5,-24.75,-13.5,-24.25,0],[-13.5,-24.25,-19.75,-18,0],[-19.75,-18,-19.75,-4.5,0],[-26,1.75,-26,2.75,0],[-12.75,8.25,-12.7,8.23,0],[-19.75,-4.5,-26,1.75,0],[-23,5.75,-15.25,5.75,0]],ENC_RA:[[12.25,30,1.25,19,1],[17.25,-22.75,18,-22,1],[22.75,20.5,13.25,30,1],[18,-22,20.5,-22,1],[23,-14.5,22.75,-14.25,1],[-4.25,19,-12.5,10.75,1],[22.75,-14.25,22.75,20.5,1],[-12.5,10.75,-12.7,10.77,1],[13.25,30,12.25,30,1],[23,-19.25,23,-14.5,0],[14.5,-24.75,16.5,-22.75,0],[16.5,-22.75,17.25,-22.75,0],[1.25,19,-4.25,19,0],[20.5,-22,20.5,-21.75,0],[20.5,-21.75,23,-19.25,0]],ENC_RB:[[13.25,9.5,12,9.5,1],[14,8.75,13.25,9.5,1],[14.75,3.5,14,4.25,1],[14,4.25,14,8.75,1],[12,9.5,9.25,12.25,1],[22,-3.75,14.75,3.5,0],[9.25,12.25,-11.75,12.25,0],[22,-19.25,22,-3.75,0],[14.5,-26.75,22,-19.25,0],[14.5,-27.25,14.5,-26.75,0],[-11.75,12.25,-12.75,13.25,0],[-12.75,13.25,-12.7,13.31,0]],SDA:[[-25,-40,-25,-33.75,1],[26.6,-27,26.5,-27,1],[-25,-33.75,-26.5,-32.25,1],[21.25,-5.5,12.75,3,1],[26.5,-26.5,21.25,-21.25,1],[-18.7,-46.3,-25,-40,1],[26.5,-27,26.5,-26.5,1],[12.75,3,12.7,3.15,1],[-26.5,-32.25,-26.6,-32,1],[21.25,-21.25,21.25,-5.5,1],[-.5,-44.5,-2.25,-46.25,0],[11.5,-33.75,6.25,-28.5,0],[12.25,-33.75,12.25,-44.75,0],[12.25,-44.75,13.75,-46.25,0],[-4.5,-48,-17,-48,0],[12.25,-44.5,-.5,-44.5,0],[6.25,-28.5,6.1,-28.27,0],[-17,-48,-18.7,-46.3,0],[21.75,-27,15,-33.75,0],[-2.25,-46.25,-2.5,-46.3,0],[-2.75,-46.25,-4.5,-48,0],[26.6,-27,21.75,-27,0],[13.75,-46.25,13.7,-46.3,0],[-2.5,-46.25,-2.75,-46.25,0],[-2.5,-46.3,-2.5,-46.25,0],[15,-33.75,11.5,-33.75,0]],SCL:[[-11.75,-42,-16,-46.25,1],[16.2,-46.3,16.25,-46.25,1],[13.25,-4,12.75,-4.5,1],[12.75,-4.5,12.7,-4.47,1],[16.75,-4,13.25,-4,1],[-24.25,-32,-26.5,-29.75,1],[10.5,-47.75,4.75,-42,1],[-2.5,-40.25,-2.5,-38.75,1],[-1,-45,0,-46,1],[6,-30.75,6.1,-30.81,1],[-1,-41.75,-2.5,-40.25,1],[-1,-42,-1,-45,1],[16.25,-46.25,15.75,-46.25,1],[26.5,-29.5,26.5,-29.25,1],[18,-38,18,-44.5,1],[-24.25,-36.5,-24.25,-32,1],[26.6,-29.5,26.5,-29.5,1],[-16,-46.25,-16.2,-46.3,1],[22,-14.75,22,-5,1],[14.25,-47.75,10.5,-47.75,1],[26.5,-29.25,28,-27.75,1],[15.75,-46.25,14.25,-47.75,1],[18,-44.5,16.2,-46.3,1],[26.5,-29.5,18,-38,1],[-2.5,-38.75,5.5,-30.75,1],[28,-20.75,22,-14.75,1],[28,-27.75,28,-20.75,1],[-26.5,-29.75,-26.6,-29.5,1],[0,-46,0,-46.3,1],[22,-5,21,-4,1],[-15.25,-45.5,-24.25,-36.5,1],[5.5,-30.75,6,-30.75,1],[-1,-42,-1,-41.75,1],[26.6,-29.5,26.5,-29.5,1],[21,-4,16.75,-4,0],[4.75,-42,-1,-42,0],[-1,-42,-11.75,-42,0]],XSHUT_L90:[[-26,-5.75,-26,6.75,1],[-26.5,-34.5,-26.5,-34.25,1],[-26,6.75,-25.75,7,1],[-28.5,-21.25,-25.25,-18,1],[-25.25,-18,-25.25,-6.5,1],[-26.6,-34.5,-26.5,-34.5,1],[-28.5,-32.25,-28.5,-21.25,1],[-25.25,-6.5,-26,-5.75,1],[-26.5,-34.25,-28.5,-32.25,1],[-12.75,15.75,-12.7,15.85,0],[-17.25,11.25,-12.75,15.75,0],[-21.5,11.25,-17.25,11.25,0],[-25.75,7,-21.5,11.25,0]],XSHUT_L45:[[-21.25,-44.75,-29.75,-36.25,1],[-21.2,-46.3,-21.25,-46.25,1],[-29.75,9.75,-21,18.5,1],[-29.75,-36.25,-29.75,9.75,1],[-21.25,-46.25,-21.25,-44.75,1],[-21,18.5,-12.75,18.5,0],[-12.75,18.5,-12.7,18.39,0]],XSHUT_F:[[-25,7.75,-25,13.25,1],[-14.75,23.5,-12.75,23.5,1],[-5,-46.25,-10.5,-40.75,1],[-18.75,-40.75,-23.25,-36.25,1],[-12.75,23.5,-12.7,23.47,1],[-23.25,6,-25,7.75,1],[-5,-46.3,-5,-46.25,1],[-25,13.25,-14.75,23.5,1],[-10.5,-40.75,-18.75,-40.75,1],[-23.25,-36.25,-23.25,6,1]],XSHUT_R45:[[11.25,-46.25,11.25,-37.5,1],[11.25,-37.5,16.25,-32.5,1],[16.25,-32.5,16.25,-10.75,1],[11.2,-46.3,11.25,-46.25,1],[12.75,-7.25,12.7,-7.01,0],[16.25,-10.75,12.75,-7.25,0]],XSHUT_R90:[[12.75,23.25,12.7,23.47,1],[14.75,9.25,14.75,21.25,1],[14.75,21.25,12.75,23.25,1],[26,-4.25,25.25,-4.25,0],[26.5,-21.25,29.75,-18,0],[25.25,-4.25,17.75,3.25,0],[26.6,-24.5,26.5,-24.5,0],[17.75,3.25,17.75,6.25,0],[29.75,-18,29.75,-8,0],[29.75,-8,26,-4.25,0],[26.5,-24.5,26.5,-21.25,0],[17.75,6.25,14.75,9.25,0]],VBAT_SENSE:[[-21,2.25,-17.5,-1.25,1],[-21.1,2.31,-21,2.25,1],[-22.5,7.2,-22.5,4,1],[-15.75,.5,-12.75,.5,1],[-12.75,.5,-12.7,.61,1],[-21,2.5,-21.1,2.31,1],[-17.5,-1.25,-17.5,-5.25,1],[-17.5,-1.25,-15.75,.5,1],[-17.5,-5.25,-17.6,-5.31,1],[-22.5,4,-21,2.5,1]],BTN:[[-16,-2.5,-14,-.5,1],[-16,-15.25,-16,-2.5,1],[-24.5,2.25,-24.6,2.31,0],[-2.25,-29.25,-4.5,-27,0],[-17.25,3.75,-23,3.75,0],[-14,1.75,-15.25,1.75,0],[-12.75,3,-12.7,3.15,0],[-6.5,-27,-12,-21.5,0],[-4.5,-27,-6.5,-27,0],[-23,3.75,-24.5,2.25,0],[-2.35,-29.25,-2.25,-29.25,0],[-15.25,1.75,-17.25,3.75,0],[-12,-21.5,-12,-19.25,0],[-14,-.5,-14,1.75,0],[-12,-19.25,-16,-15.25,0],[-14,1.75,-12.75,3,0],[-2.35,-29.25,4.15,-29.25,0]]},e1={PWMA:[[12.7,20.93],[-21.12,-18.11]],AIN1:[[12.7,15.85],[-21.12,-23.19]],AIN2:[[12.7,18.39],[-21.12,-20.65]],PWMB:[[12.7,5.69],[-21.12,-33.35]],BIN1:[[12.7,10.77],[-21.12,-28.27]],BIN2:[[12.7,8.23],[-21.12,-30.81]],STBY:[[12.7,13.31],[-21.12,-25.73]],ENC_LA:[[-12.7,5.69],[-13.5,-27.25]],ENC_LB:[[-12.7,8.23],[-13.5,-24.75]],ENC_RA:[[-12.7,10.77],[14.5,-24.75]],ENC_RB:[[-12.7,13.31],[14.5,-27.25]],SDA:[[6.1,-28.27],[12.7,3.15],[13.7,-46.3],[-2.5,-46.3],[-26.6,-32],[-18.7,-46.3],[26.6,-27]],SCL:[[6.1,-30.81],[12.7,-4.47],[16.2,-46.3],[0,-46.3],[-26.6,-29.5],[-16.2,-46.3],[26.6,-29.5]],XSHUT_L90:[[-12.7,15.85],[-26.6,-34.5]],XSHUT_L45:[[-12.7,18.39],[-21.2,-46.3]],XSHUT_F:[[-12.7,23.47],[-5,-46.3]],XSHUT_R45:[[12.7,-7.01],[11.2,-46.3]],XSHUT_R90:[[12.7,23.47],[26.6,-24.5]],VBAT_SENSE:[[-17.6,-5.31],[-12.7,.61],[-22.5,7.2],[-21.1,2.31]],BTN:[[-2.35,-29.25],[4.15,-29.25],[-24.6,2.31],[-12.7,3.15]]},t1=[["EN",-12.7,-7.01,"unconnected-(U1-EN-Pad1)"],[36,-12.7,-4.47,"unconnected-(U1-VP-Pad2)"],[39,-12.7,-1.93,"unconnected-(U1-VN-Pad3)"],[34,-12.7,.61,"VBAT_SENSE"],[35,-12.7,3.15,"BTN"],[32,-12.7,5.69,"ENC_LA"],[33,-12.7,8.23,"ENC_LB"],[25,-12.7,10.77,"ENC_RA"],[26,-12.7,13.31,"ENC_RB"],[27,-12.7,15.85,"XSHUT_L90"],[14,-12.7,18.39,"XSHUT_L45"],[12,-12.7,20.93,"unconnected-(U1-IO12-Pad12)"],[13,-12.7,23.47,"XSHUT_F"],["GND",-12.7,26.01,"GND"],["VIN",-12.7,28.55,"+5V"],[23,12.7,-7.01,"XSHUT_R45"],[22,12.7,-4.47,"SCL"],[1,12.7,-1.93,"unconnected-(U1-TX0-Pad18)"],[3,12.7,.61,"unconnected-(U1-RX0-Pad19)"],[21,12.7,3.15,"SDA"],[19,12.7,5.69,"PWMB"],[18,12.7,8.23,"BIN2"],[5,12.7,10.77,"BIN1"],[17,12.7,13.31,"STBY"],[16,12.7,15.85,"AIN1"],[4,12.7,18.39,"AIN2"],[2,12.7,20.93,"PWMA"],[15,12.7,23.47,"XSHUT_R90"],["GND",12.7,26.01,"GND"],["3V3",12.7,28.55,"+3V3"]];var rf=Math.SQRT1_2,wo=[{key:"F",p:[0,.235,-.7],d:[0,-1]},{key:"L45",p:[-.237,.235,-.582],d:[-rf,-rf]},{key:"R45",p:[.237,.235,-.582],d:[rf,-rf]},{key:"L90",p:[-.353,.235,-.356],d:[-1,0]},{key:"R90",p:[.353,.235,-.356],d:[1,0]}],Br=[[0,1],[-1,0],[0,-1],[1,0]];function U2(s){let e=s*7919+13,t=()=>{e=e+1831565813|0;let O=Math.imul(e^e>>>15,1|e);return O=O+Math.imul(O^O>>>7,61|O)^O,((O^O>>>14)>>>0)/4294967296},n=8,i=(O,U)=>O>=0&&U>=0&&O<n&&U<n,r=new Set,o=(O,U,E)=>E===0?`h${O},${U+1}`:E===2?`h${O},${U}`:E===1?`v${O},${U}`:`v${O+1},${U}`,a=new Set(["0,0"]),l=[[0,0]];for(;l.length;){let[O,U]=l[l.length-1],E=[0,1,2,3].filter(z=>{let $=O+Br[z][0],Q=U+Br[z][1];return i($,Q)&&!a.has($+","+Q)});if(!E.length){l.pop();continue}let J=E[Math.floor(t()*E.length)],ae=O+Br[J][0],Te=U+Br[J][1];r.add(o(O,U,J)),a.add(ae+","+Te),l.push([ae,Te])}for(let O=0;O<5;O++){let U=1+Math.floor(t()*(n-2)),E=1+Math.floor(t()*(n-2));r.add(o(U,E,Math.floor(t()*4)))}let c={"0,0":null},u=[[0,0]];for(;u.length;){let[O,U]=u.shift();for(let E=0;E<4;E++){let J=O+Br[E][0],ae=U+Br[E][1];i(J,ae)&&r.has(o(O,U,E))&&!(J+","+ae in c)&&(c[J+","+ae]=[O,U,E],u.push([J,ae]))}}let f=[4,4],h=[];for(let O=f.join();c[O];O=c[O][0]+","+c[O][1])h.unshift(c[O][2]);let d=[],p=0,_=0,m=h[0],x=0,v=0,S=O=>[Br[O][0],-Br[O][1]],M=O=>{d.push({t:"line",x:p,z:_,yaw:x,L:O,d:S(m),dist:v,w:O});let U=S(m);p+=U[0]*O,_+=U[1]*O,v+=O};if(m!==0)return null;M(1.8/2);for(let O=1;O<h.length;O++){let U=(h[O]-m+4)%4;if(!U){M(1.8);continue}if(U===2)return null;let E=U===1?1:-1,J=S(m),ae=S(h[O]),Te=1.8/2,z=Te*Math.PI/2;d.push({t:"arc",x:p,z:_,yaw:x,L:z,s:E,v:J,n:ae,R:Te,dist:v,w:z*1.15}),p+=(J[0]+ae[0])*Te,_+=(J[1]+ae[1])*Te,x+=E*Math.PI/2,m=h[O],v+=z}M(1.8/2);let w=Math.round(x/(Math.PI/2))%4,b=w>2?4-w:w<-2?-4-w:-w;b&&d.push({t:"spin",x:p,z:_,yaw:x,by:b*Math.PI/2,dist:v,L:0,w:Math.abs(b)*1.1});let g=0;for(let O of d)O.a=g,g+=O.w;for(let O of d)O.a/=g,O.w/=g;let y=O=>{O=Math.max(0,Math.min(1,O));let U=d.length-1;for(;U>0&&d[U].a>O;)U--;let E=d[U],J=Math.min(1,(O-E.a)/E.w);if(E.t==="line")return{x:E.x+E.d[0]*E.L*J,z:E.z+E.d[1]*E.L*J,yaw:E.yaw,dist:E.dist+E.L*J};if(E.t==="spin"){let $=J*J*(3-2*J);return{x:E.x,z:E.z,yaw:E.yaw+E.by*$,dist:E.dist}}let ae=J*Math.PI/2,Te=Math.sin(ae)*E.R,z=(1-Math.cos(ae))*E.R;return{x:E.x+E.v[0]*Te+E.n[0]*z,z:E.z+E.v[1]*Te+E.n[1]*z,yaw:E.yaw+E.s*ae,dist:E.dist+E.L*J}},A=[];for(let O=0;O<=400;O++){let U=0,E=0;for(let J=-12;J<=12;J++){let ae=y((O+J*1.6)/400);U+=ae.x/25,E+=ae.z/25}A.push([U,E])}let[T,L]=A[0];A.forEach((O,U)=>{let E=Math.max(0,1-U/40);O[0]-=T*E,O[1]-=L*E});let D=O=>{let U=Math.max(0,Math.min(1,O))*400,E=Math.min(399,Math.floor(U)),J=U-E;return{x:A[E][0]+(A[E+1][0]-A[E][0])*J,z:A[E][1]+(A[E+1][1]-A[E][1])*J}},N=[],I=[];for(let O=0;O<=n;O++)for(let U=0;U<n;U++)r.has(`h${U},${O}`)||N.push({x:U*1.8,z:-(O-.5)*1.8,w:1.8-.12,d:.12,ends:[[U,O],[U+1,O]]}),r.has(`v${O},${U}`)||N.push({x:(O-.5)*1.8,z:-U*1.8,w:.12,d:1.8-.12,ends:[[O,U],[O,U+1]]});for(let O=0;O<=n;O++)for(let U=0;U<=n;U++)I.push({x:(O-.5)*1.8,z:-(U-.5)*1.8,w:.12,d:.12,seen:9,at:O+","+U});let B=N.concat(I),V=(O,U)=>{let E=Math.cos(U.yaw),J=Math.sin(U.yaw),ae=[U.x+O.p[0]*E+O.p[2]*J,U.z-O.p[0]*J+O.p[2]*E],Te=[O.d[0]*E+O.d[1]*J,-O.d[0]*J+O.d[1]*E],z=1/0,$=null;for(let Q of B){let ce=0,te=1/0;for(let[de,Fe,pe,ye]of[[ae[0],Te[0],Q.x,Q.w/2],[ae[1],Te[1],Q.z,Q.d/2]]){if(Math.abs(Fe)<1e-6){Math.abs(de-pe)>ye&&(te=-1);continue}let me=(pe-ye-de)/Fe,Ae=(pe+ye-de)/Fe;ce=Math.max(ce,Math.min(me,Ae)),te=Math.min(te,Math.max(me,Ae))}te>=ce&&ce>0&&ce<z&&(z=ce,$=Q)}return{d:z,hit:$}};for(let O of N)O.seen=9;for(let O=0;O<=900;O++){let U=O/900,E=y(U);for(let J of wo){let{hit:ae}=V(J,E);ae&&ae.ends&&ae.seen>1&&(ae.seen=U)}}let k=Object.fromEntries(I.map(O=>[O.at,O]));for(let O of N)for(let U of O.ends){let E=k[U.join()];E.seen=Math.min(E.seen,O.seen)}return{moves:h,segs:d,pose:y,smooth:D,cast:V,walls:N,posts:I,length:v,end:y(1),mid:[(n-1)/2*1.8,-(n-1)/2*1.8]}}var ci=U2(2174);var of=.17,n1=24,F2=new ke("#0a0a09"),B2=new ke("#0c1a12"),o1=1.8,oe={light:0,sweep:-1,sweepOn:0,robotZ:o1,reveal:0,open:0,lift:0,az:34,el:17,tx:0,ty:.2,tz:0,hw:.95,hh:.55,region:0,floor:1,yaw:0,spin:0,drive:0,follow:0,walls:0,beam:0,wires:1,shade:1,flow:0,count:0,dimW:0,dimL:0,dimH:0,turn:0,pins:0,board:0,cables:0},k2=Object.keys(oe),bt={x:0,z:0,r:.2,on:0,cable:-1,pick:0,phase:0,row:-1,raise:0},z2=Object.keys(bt),Bt={},V2={hatch:"hatch",shell:"lid",Switch:"lid",PCB:"pcb",Cables:"cables",JST_Plugs:"cables",ZipTies:"cables",Buck:"buck",Shield:"shield",Battery:"battery",MotorCap_L:"capL",MotorCap_R:"capR",Motor_L:"motorL",Motor_R:"motorR",Wheel_L:"wheelL",Wheel_R:"wheelR",ToF_F:"tofF",ToF_L45:"tofL45",ToF_R45:"tofR45",ToF_L90:"tofL90",ToF_R90:"tofR90",Skid_F:"skids",Skid_R:"skids",tub:"tub"},i1={esp:[-14.6,-12.2,14.6,39.6],mpu:[4.4,-37.8,21.2,-16.2],drv:[-24,-37.6,-3,-16.4]},H2=35.3,Om={},Um=[["motorL","motorR"],["wheelL","wheelR"],["esp"],["drv"],["mpu"],["tofL90","tofL45","tofF","tofR45","tofR90"],["buck"],["battery"],["cables"]],s1=[];function a1(s,{lite:e}){let t=new Kh({canvas:s,antialias:!0,powerPreference:"high-performance"}),n=Math.min(window.devicePixelRatio||1,2);t.setPixelRatio(n),t.toneMapping=$l,t.shadowMap.enabled=!0,t.shadowMap.type=yo,t.shadowMap.autoUpdate=!1;let i=new Rr,r=new ke;i.environment=q2(t);let o=new yn(n1,1,.5,60),a=new tr("#fffaf4",1);a.position.set(-1.6,7,-2.2),a.castShadow=!0,a.shadow.mapSize.setScalar(e?1024:2048),Object.assign(a.shadow.camera,{left:-2.6,right:2.6,top:2.8,bottom:-2.8,near:1,far:12}),a.shadow.normalBias=.012,a.shadow.radius=3;let l=new tr("#dfe8ff",1);l.position.set(-6,1.6,4);let c=new tr("#fffaf4",1);c.position.set(6,1.4,3);let u=new Nr("#f4f6ff",0,0,.34,.9,0),f=new Nr("#ffffff",0,0,.1,.35,0);i.add(a,a.target,l,c,u,u.target,f,f.target),i.fog=new Il("#000",10,20);let h={uGrow:{value:1},uCable:{value:-1},uPick:{value:0},uFlow:{value:0},uPhase:{value:0},meshes:[]},d=new Xn;i.add(d);let p=Y2();i.add(p);let _=W2(),m=new Xn,x=wo.map(z=>{let $=new en(new Vl(1,1,1,6).translate(0,.5,0).rotateX(Math.PI/2),new xi({color:"#f08ade",fog:!1,toneMapped:!1}));return $.position.set(...z.p),$.rotation.y=Math.atan2(z.d[0],z.d[1]),m.add($),$}),v=X2();i.add(_,m,v);let S={x:0,z:0,yaw:0,dist:0},M=wo.map(()=>0),w=1,b=1,g={};function y(){w=s.clientWidth,b=s.clientHeight,t.setSize(w,b,!1);for(let z of document.querySelectorAll("[data-view]")){let $=z.getBoundingClientRect(),Q=z.closest(".hero-pin, .stage").getBoundingClientRect();g[z.dataset.view]=[$.left+$.width/2,$.top-Q.top+$.height/2,$.width,$.height]}A=""}let A="",T="",L={n:0,sum:0,t:0},D=(z,$,Q)=>z+($-z)*Q;function N(){let z=oe.walls+","+Object.values(Bt).map(Ve=>`${Ve.position.x},${Ve.position.y},${Ve.position.z}`).join("|")+oe.robotZ+","+oe.lift;z+=oe.yaw;let $=z+z2.map(Ve=>bt[Ve]).join()+k2.map(Ve=>oe[Ve]).join()+w+"x"+b;if($===A)return L.t=0,!1;A=$;let Q=ci.pose(oe.drive);S.x=Q.x,S.z=oe.robotZ+Q.z,S.yaw=oe.yaw+Q.yaw,S.dist=Q.dist,d.position.set(S.x,oe.lift,S.z),d.rotation.y=S.yaw;for(let Ve of s1)Ve.rotation.x=-(o1-oe.robotZ+S.dist)/of+S.yaw*.413*Ve.userData.side/of;for(let Ve of Object.values(Bt))Ve.visible=Ve.position.y>-4.6&&Math.abs(Ve.position.z)<5.5;if(_.visible=oe.walls>.001,_.scale.y=Math.max(.001,oe.walls),m.visible=oe.beam>.001,v.visible=_.visible&&oe.drive>0,m.position.set(S.x,0,S.z),m.rotation.y=S.yaw,oe.walls>0){let Ve=.009*Math.max(1,oe.hh/2.4);wo.forEach((ft,H)=>{M[H]=ci.cast(ft,Q).d,x[H].scale.set(Ve,Ve,Math.max(.001,M[H]*oe.beam))}),_.show(oe.drive,oe.beam),v.show(oe.drive)}h.uGrow.value=oe.wires,h.uCable.value=bt.cable,h.uPick.value=bt.pick*oe.cables,h.uFlow.value=oe.flow,h.uPhase.value=bt.phase;for(let Ve of h.meshes)Ve.castShadow=oe.wires>=1;a.position.set(S.x-1.6,7,S.z-2.2),a.target.position.set(S.x,0,S.z);let ce=bt.on*oe.board,te=(1-.72*ce)*(1-.62*oe.pins);f.position.set(bt.x,6,bt.z),f.target.position.set(bt.x,.36,bt.z),f.angle=Math.atan(bt.r/5.6)*1.15,f.intensity=ce*7,z!==T&&(t.shadowMap.needsUpdate=!0,T=z),i.environmentIntensity=oe.light*1.15*te,a.intensity=oe.light*D(2.1,2.6,oe.open)*te,l.intensity=oe.light*2.6*te,c.intensity=oe.light*1.9*te,u.intensity=oe.sweepOn*26,u.position.set(oe.sweep*5,3.2,oe.robotZ-2.6),u.target.position.set(oe.sweep*1.1,.25,oe.robotZ),i.background=r.copy(F2).lerp(B2,oe.open),i.fog.color.copy(r);let de=p.material.uniforms;de.uRobotZ.value=oe.robotZ,de.uAt.value.set(S.x,S.z),de.uReveal.value=oe.reveal,de.uLight.value=oe.light,de.uShadowK.value=Math.max(0,1-oe.lift*1.6)*oe.shade,de.uOpen.value=oe.open,de.uFloor.value=oe.floor,de.uYaw.value=S.yaw,p.visible=oe.floor>.001,de.uQuietMix.value=Math.min(1,oe.region),de.uSoft.value=90*n;for(let[Ve,ft]of[["uQuietA","heroText"],["uQuietB",oe.region>1.5?"closeText":"stageText"]]){let H=g[ft];de[Ve].value.set(H[0]*n,(b-H[1])*n,H[2]/2*n,H[3]/2*n)}let Fe=oe.region<=1?g.hero:g.stage,pe=oe.region<=1?g.stage:g.close,ye=[0,1,2,3].map(Ve=>D(Fe[Ve],pe[Ve],oe.region<=1?oe.region:oe.region-1)),me=Math.tan(n1*Math.PI/360),Ae=Math.max(oe.hh*b/ye[3],oe.hw*b/ye[2])/me,Je=(oe.az+oe.spin)*Math.PI/180,Ge=oe.el*Math.PI/180,K=ci.smooth(oe.drive),$e=new q(oe.tx+K.x*oe.follow,oe.ty+oe.lift,oe.tz+oe.robotZ*.55+K.z*oe.follow);o.position.set($e.x+Ae*Math.sin(Je)*Math.cos(Ge),$e.y+Ae*Math.sin(Ge),$e.z-Ae*Math.cos(Je)*Math.cos(Ge)),o.lookAt($e),o.aspect=w/b,o.near=Math.max(.1,Ae-5-Math.max(0,oe.hh-1.2)*2);let Ct=Math.max(0,oe.hh-1.2)*oe.walls;o.far=Ae+16+Ct*4,i.fog.near=Ae+2.6+Ct*2,i.fog.far=Ae+7+Ct*4,o.setViewOffset(w,b,w/2-ye[0],b/2-ye[1],w,b),o.updateMatrixWorld();let tt=bt.raise>.001?Um[bt.row]||[]:[];for(let Ve of tt)Bt[Ve].position.y+=.16*bt.raise;t.render(i,o);for(let Ve of tt)Bt[Ve].position.y-=.16*bt.raise;let nt=performance.now();return L.t&&nt-L.t<250&&(L.sum+=nt-L.t,L.n++),L.t=nt,L.n>=40&&(L.sum/L.n>26&&n>1&&(n=Math.max(1,n-.4),t.setPixelRatio(n),t.setSize(w,b,!1),A=""),L.n=L.sum=0),!0}let I=new q;function B(z,$){return I.set($[0],$[1],$[2]),z&&I.add(Bt[z].position),I.applyEuler(d.rotation).add(d.position).project(o),[(I.x*.5+.5)*w,(-I.y*.5+.5)*b]}function V(z,$,Q){I.set(z/w*2-1,1-$/b*2,.5).unproject(o).sub(o.position);let ce=(Q-o.position.y)/I.y;return[o.position.x+I.x*ce,o.position.z+I.z*ce]}async function k(z){let $=new nf().setDecoderPath("vendor/draco/"),Q=new Qh().setDRACOLoader($),ce=e?"assets/micromouse-lite.glb":"assets/micromouse.glb",te=e?616368:1317928,de=await Q.loadAsync(ce,ye=>z(Math.min(.96,ye.loaded/te)));$.dispose(),de.scene.updateMatrixWorld(!0);let Fe=[];de.scene.traverse(ye=>ye.isMesh&&Fe.push(ye));let pe=new Set;for(let ye of Fe){ye.geometry.applyMatrix4(ye.matrixWorld),ye.position.set(0,0,0),ye.quaternion.identity(),ye.scale.set(1,1,1);let me=ye.name.split("__")[0],Ae=ye.material;if(pe.has(Ae)||(pe.add(Ae),Ae.name==="MotorCap_R_0"&&(Ae.roughness=.5)),me==="Cables"&&(ye.material=U(ye)),me==="Screws"){J(ye);continue}if(me==="PCB"){ae(ye);continue}O(V2[me],ye)}for(let[ye,me]of Object.entries(Bt))d.add(me),Om[ye]=new ri().setFromObject(me);await t.compileAsync(i,o),p.material.uniforms.uShadow.value=$2(t,d),A="",z(1)}function O(z,$){if(!z)throw new Error("Unknown part in model: "+$.name);if(Bt[z]||(Bt[z]=new Xn),$.castShadow=$.receiveShadow=!0,z.startsWith("wheel")){let Q=Bt[z].children[0];Q||(Q=new Xn,Q.position.y=of,Q.userData.side=z==="wheelL"?1:-1,Bt[z].add(Q),s1.push(Q)),$.position.y=-of,Q.add($)}else Bt[z].add($)}function U(z){let $=+z.name.split("__")[1],Q=sf.filter(me=>me[1]===$),ce=z.geometry.attributes.position,te=new Float32Array(ce.count),de=new Float32Array(ce.count),Fe=new Float32Array(ce.count),pe=Q.map(me=>E(me));for(let me=0;me<ce.count;me++){let Ae=ce.getX(me)*100,Je=ce.getY(me)*100,Ge=ce.getZ(me)*100,K=1e9;for(let $e=0;$e<Q.length;$e++){let[Ct,,tt]=Q[$e],nt=tt.length/3-1;for(let Ve=0;Ve<nt;Ve++){let ft=Ve*3,H=tt[ft+3]-tt[ft],gt=tt[ft+4]-tt[ft+1],dt=tt[ft+5]-tt[ft+2],Xe=Math.max(0,Math.min(1,((Ae-tt[ft])*H+(Je-tt[ft+1])*gt+(Ge-tt[ft+2])*dt)/(H*H+gt*gt+dt*dt||1))),ve=(Ae-tt[ft]-H*Xe)**2+(Je-tt[ft+1]-gt*Xe)**2+(Ge-tt[ft+2]-dt*Xe)**2;ve<K&&(K=ve,te[me]=(Ve+Xe)/nt,de[me]=Ct,Fe[me]=pe[$e])}}}z.geometry.setAttribute("aT",new Ut(te,1)),z.geometry.setAttribute("aC",new Ut(de,1)),z.geometry.setAttribute("aD",new Ut(Fe,1)),h.meshes.push(z);let ye=z.material.clone();return ye.onBeforeCompile=me=>{Object.assign(me.uniforms,{uGrow:h.uGrow,uCable:h.uCable,uPick:h.uPick,uFlow:h.uFlow,uPhase:h.uPhase}),me.vertexShader=`attribute float aT, aC, aD; varying float vT, vC, vD;
`+me.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aT; vC = aC; vD = aD;`),me.fragmentShader=`varying float vT, vC, vD; uniform float uGrow, uCable, uPick, uFlow, uPhase;
`+me.fragmentShader.replace("void main() {",`void main() {
 if (uGrow < 1. && vT >= clamp((uGrow - vC * .07) / .37, 0., 1.)) discard;`).replace("#include <opaque_fragment>",`outgoingLight *= mix(1., abs(vC - uCable) < .5 ? 1.35 : .14, uPick);
`+G2+"#include <opaque_fragment>")},ye}function E([z,$,Q]){let ce=0;for(let de=3;de<Q.length;de+=3)ce+=Math.hypot(Q[de]-Q[de-3],Q[de+1]-Q[de-2],Q[de+2]-Q[de-1]);let te=0;return $===4&&(te=z===9?Q[0]>25?1:-1:z===8?Q[0]<1?1:-1:1),$===5&&(te=z===7?-2:2),te*100+Math.sign(te)*Math.max(1,Math.round(ce/13))}function J(z){let $=z.geometry.attributes.position,Q=z.geometry.index,ce={bodyScrews:[],capL:[],capR:[]};for(let te=0;te<Q.count;te+=3){let de=Q.getX(te),Fe=Q.getX(te+1),pe=Q.getX(te+2),ye=($.getX(de)+$.getX(Fe)+$.getX(pe))/3,me=($.getZ(de)+$.getZ(Fe)+$.getZ(pe))/3,Ae=Math.abs(me)<.135;ce[Ae?ye<0?"capL":"capR":"bodyScrews"].push(de,Fe,pe)}Te(z,ce)}function ae(z){let $=z.geometry.attributes.position,Q=z.geometry.index,ce={pcb:[],esp:[],mpu:[],drv:[]};for(let te=0;te<Q.count;te+=3){let de=[Q.getX(te),Q.getX(te+1),Q.getX(te+2)],Fe=Je=>($[Je](de[0])+$[Je](de[1])+$[Je](de[2]))/3*100,pe=Fe("getX"),ye=Fe("getY"),me=Fe("getZ"),Ae=ye>H2&&Object.keys(i1).find(Je=>{let Ge=i1[Je];return pe>Ge[0]&&me>Ge[1]&&pe<Ge[2]&&me<Ge[3]});ce[Ae&&!(pe>-3.4&&pe<4.6&&me>-31&&me<-23)?Ae:"pcb"].push(...de)}Te(z,ce)}function Te(z,$){for(let Q in $){if(!$[Q].length)continue;let ce=new un,te=new Map,de=$[Q].map(Fe=>(te.has(Fe)||te.set(Fe,te.size),te.get(Fe)));for(let Fe in z.geometry.attributes){let pe=z.geometry.attributes[Fe],ye=pe.itemSize,me=new Float32Array(te.size*ye);for(let[Ae,Je]of te)for(let Ge=0;Ge<ye;Ge++)me[Je*ye+Ge]=pe.getComponent(Ae,Ge);ce.setAttribute(Fe,new Ut(me,ye))}ce.setIndex(de),O(Q,new en(ce,z.material))}}return{load:k,render:N,resize:y,project:B,unproject:V,sense:M,get size(){return[w,b]},info:t.info}}var G2=`
  if (uFlow > 0.) {
    float mark = abs(vD), orange = step(150., mark), n = mark - (orange > .5 ? 200. : 100.);
    float p = fract(vT * n - sign(vD) * uPhase);
    float pulse = smoothstep(.35, .8, p) * (1. - smoothstep(.86, 1., p));
    vec3 volt = vC < 4.5 || (orange > .5 && vC < 6.5) ? vec3(.86, .82, .74) : orange > .5 ? vec3(.12, .8, .32) : vec3(1., .5, .08);
    vec3 lit = mark < 1. ? outgoingLight * .12 : volt * (.1 + 1.5 * pulse);
    outgoingLight = mix(outgoingLight, lit, uFlow);
  }
`;function W2(){let s=[...ci.walls,...ci.posts],e=new Ys(1,.5,1).translate(0,.25,0),t=new ss(new Float32Array(s.length),1);e.setAttribute("aSeen",t);let n=new $s({color:"#ffffff",roughness:.75});n.onBeforeCompile=a=>{a.vertexShader=`attribute float aSeen; varying float vSeen, vTop;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSeen = aSeen; vTop = step(.5, normal.y);`),a.fragmentShader=`varying float vSeen, vTop;
`+a.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb = mix(mix(vec3(.007), vec3(.02, .019, .016), vTop), mix(vec3(.045, .042, .036), vec3(.6, .55, .46), vTop), smoothstep(.45, 1., vSeen));").replace("#include <opaque_fragment>",`outgoingLight += vec3(.75, .16, .6) * vSeen * (1. - vSeen) * 3.;
#include <opaque_fragment>`)};let i=new _o(e,n,s.length),r=new et;s.forEach((a,l)=>i.setMatrixAt(l,r.makeScale(a.w,1,a.d).setPosition(a.x,0,a.z))),i.frustumCulled=!1;let o=-1;return i.show=(a,l)=>{o!==a+l*9&&(o=a+l*9,s.forEach((c,u)=>{t.array[u]=Math.max(0,Math.min(1,c.seen<=0?l*1.2:(a-c.seen)/.02))}),t.needsUpdate=!0)},i}function X2(){let e=new Float32Array(4206),t=[];for(let r=0;r<=700;r++){let o=ci.pose(r/700),a=.02,l=Math.cos(o.yaw)*a,c=Math.sin(o.yaw)*a;if(e.set([o.x-l,.012,o.z+c,o.x+l,.012,o.z-c],r*6),r<700){let u=r*2;t.push(u,u+1,u+2,u+1,u+3,u+2)}}let n=new un;n.setAttribute("position",new Ut(e,3)),n.setIndex(t);let i=new en(n,new xi({color:"#50b87a",side:Yn,toneMapped:!1}));return i.frustumCulled=!1,i.show=r=>n.setDrawRange(0,Math.floor(r*700)*6),i}function q2(s){let e=new Rr,t=new Ys,n=(o,a,l,c,u,f,h,d="#ffffff")=>{let p=new en(t,new xi({color:new ke(d).multiplyScalar(h)}));p.position.set(o,a,l),p.scale.set(c,u,f),e.add(p)};n(0,0,0,40,40,40,.035),e.children[0].material.side=Yn,n(0,9,-1,9,.2,7,7.5,"#fffdf9"),n(-10,3,2,.2,7,1.2,11,"#e6eeff"),n(10,3,1,.2,7,1.2,9,"#fffaf4"),n(-5,2.5,-10,1,6,.2,6),n(4,3,10,5,1,.2,6);let i=new Ia(s),r=i.fromScene(e,.02).texture;return i.dispose(),r}function Y2(){let s=new yi({transparent:!0,depthWrite:!1,uniforms:{uRobotZ:{value:0},uReveal:{value:0},uLight:{value:0},uShadowK:{value:1},uOpen:{value:0},uShadow:{value:null},uQuietA:{value:new xt},uQuietB:{value:new xt},uQuietMix:{value:0},uAt:{value:new Qe},uFloor:{value:1},uYaw:{value:0},uSoft:{value:80}},vertexShader:"varying vec2 p; void main(){ vec4 w = modelMatrix * vec4(position,1.); p = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      varying vec2 p;
      uniform float uFloor, uYaw, uRobotZ, uReveal, uLight, uShadowK, uOpen;
      uniform vec2 uAt; // the robot
      uniform sampler2D uShadow;
      uniform vec4 uQuietA, uQuietB; // text boxes, in screen pixels: centre, half-size
      uniform float uQuietMix, uSoft;
      const float CELL = ${1.8.toFixed(1)};
      float clearOf(vec4 b) { return smoothstep(-uSoft * .2, uSoft, length(max(abs(gl_FragCoord.xy - b.xy) - b.zw, 0.))); }
      void main() {
        vec2 g = p / CELL + .5;
        vec2 px = fwidth(g);
        vec2 d = abs(fract(g - .5) - .5);
        vec2 l = 1. - smoothstep(px * .5, px * 1.5, d - .0018);
        l *= clamp(.012 / px, .15, 1.);
        float line = max(l.x, l.y);
        // Small squares where maze posts stand.
        float post = (1. - smoothstep(.02, .02 + px.x, d.x)) * (1. - smoothstep(.02, .02 + px.y, d.y));

        float r = distance(p, uAt);
        float wave = 1. - smoothstep(uReveal - 1.2, uReveal, r);
        vec2 mid = p - vec2(uAt.x, min(uAt.y, 0.));
        float far = exp(-dot(mid, mid) * .028);

        // Cells the robot has entered stay lit.
        float cz = floor(g.y) * CELL;
        float inLane = step(abs(p.x), CELL * .5 + .02) * step(p.y, CELL * 1.5 + .02);
        float entered = smoothstep(0., .9, cz + CELL * .5 - (uRobotZ - .7));
        float lit = inLane * entered;

        float grid = max(line, post * .9) * (.2 + .5 * lit) * wave * far;
        // The grid steps back wherever there is text to read.
        grid *= mix(clearOf(uQuietA), clearOf(uQuietB), uQuietMix) * .94 + .06;
        float fill = lit * .035 * wave;
        float pool = uLight * .12 * exp(-r * r * .22);
        vec3 ink = mix(vec3(.93, .90, .85), vec3(.55, .80, .64), uOpen);

        vec2 o = p - uAt;
        o = mat2(cos(uYaw), sin(uYaw), -sin(uYaw), cos(uYaw)) * o;
        vec2 q = o / 3. + .5;
        float sh = texture2D(uShadow, vec2(q.x, q.y)).r * step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.);
        float light = grid + fill + pool;
        light *= 1. - sh * uShadowK * .96;
        float dark = sh * uShadowK * .85 * uLight;
        float a = clamp(light + dark, 0., 1.);
        light *= uFloor; a *= uFloor;
        gl_FragColor = vec4(a > 0. ? ink * light / a : vec3(0.), a);
      }`}),e=new en(new Lr(40,40).rotateX(-Math.PI/2),s);return e.renderOrder=-1,e}function $2(s,e){let n={depthBuffer:!0},i=new qn(512,512,n),r=new qn(512,512,n),o=new er(-1.5,1.5,1.5,-1.5,0,1);o.position.set(0,0,0),o.up.set(0,0,1),o.lookAt(0,1,0);let a=new Rr;a.background=new ke(0,0,0),a.overrideMaterial=new yi({side:Yn,blending:nr,vertexShader:"varying float h; void main(){ vec4 w = modelMatrix*vec4(position,1.); h = w.y; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:"varying float h; void main(){ gl_FragColor = vec4(vec3(exp(-h*3.2)),1.); }"});let l=e.parent,c=e.position.clone();e.position.set(0,0,0),a.add(e);let u=s.toneMapping;s.toneMapping=0,s.shadowMap.needsUpdate=!1,s.setRenderTarget(i),s.render(a,o),l.add(e),e.position.copy(c);let f=new Rr,h=new yi({depthTest:!1,uniforms:{t:{value:null},d:{value:[0,0]}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D t; uniform vec2 d; void main(){ float s=0.,w=0.; for(int i=-8;i<=8;i++){ float k=exp(-float(i*i)/28.); s+=k*texture2D(t,u+d*float(i)).r; w+=k; } gl_FragColor=vec4(vec3(s/w),1.); }"}),d=new en(new Lr(2,2),h);d.frustumCulled=!1,f.add(d);let p=i,_=r;for(let m of[1,1,2.2,2.2])for(let x of[[m/512,0],[0,m/512]])h.uniforms.t.value=p.texture,h.uniforms.d.value=x,s.setRenderTarget(_),s.render(f,o),[p,_]=[_,p];return s.setRenderTarget(null),s.toneMapping=u,_.dispose(),p.texture}var Oa=s=>document.querySelector(s),af=s=>[...document.querySelectorAll(s)],kr={board:null,esp:[-14.2,-12,14.2,39.4],mpu:[4.6,-37.6,21,-16.4],drv:[-23.8,-37.4,-3.2,-16.8],fuse:[22.8,-8.6,29.8,14.6],diode:[15.6,-7.6,21.6,9.6],start:[-2.6,-30.4,4.4,-23.6]},Z2={left:["PWMA","AIN1","AIN2"],right:["PWMB","BIN1","BIN2"],stby:["STBY"],encL:["ENC_LA","ENC_LB"],encR:["ENC_RA","ENC_RB"],i2c:["SDA","SCL"],enable:["XSHUT_L90","XSHUT_L45","XSHUT_F","XSHUT_R45","XSHUT_R90"],batt:["VBAT_SENSE"],button:["BTN"]},To={mod:"board",pin:"i2c",cable:""},l1=.352;function c1(s){let e=Object.fromEntries(af("svg.over").map(y=>[y.dataset.over,y])),t=Object.fromEntries(af("[data-dist]").map(y=>[y.dataset.dist,y])),n=(y,A=null)=>s.project(A,y),i=y=>y.toFixed(1),r=(y,A,T="")=>`<path class="${T}" d="M${i(y[0])} ${i(y[1])}L${i(A[0])} ${i(A[1])}"/>`,o=(y,A,T,L="",D="middle")=>`<text class="${L}" x="${i(y)}" y="${i(A)}" text-anchor="${D}">${T}</text>`;function a(y,A,T,L,D,N){if(L<=0)return"";let I=n(y),B=n(A),V=n(y.map((pe,ye)=>pe+T[ye])),k=n(A.map((pe,ye)=>pe+T[ye])),O=[(V[0]+k[0])/2,(V[1]+k[1])/2],U=Math.min(1,L*2),E=Math.max(0,L*2-1),J=(pe,ye,me)=>[pe[0]+(ye[0]-pe[0])*me,pe[1]+(ye[1]-pe[1])*me],ae=J(O,V,E),Te=J(O,k,E),z=k[0]-V[0],$=k[1]-V[1],Q=Math.hypot(z,$)||1,ce=z/Q*9,te=$/Q*9,de=3.2,Fe=(pe,ye)=>`<path class="fill" d="M${i(pe[0])} ${i(pe[1])}L${i(pe[0]+ye*ce-te/9*de)} ${i(pe[1]+ye*te+ce/9*de)}L${i(pe[0]+ye*ce+te/9*de)} ${i(pe[1]+ye*te-ce/9*de)}Z"/>`;return r(I,J(I,V,U*1.08),"faint")+r(B,J(B,k,U*1.08),"faint")+(E>0?r(ae,Te)+Fe(ae,1)+Fe(Te,-1):"")+(E>.5?`<g opacity="${i(E*2-1)}">${o(O[0]+N[0],O[1]+N[1],D,"num",N[2])}</g>`:"")}let l=(y,A,T)=>{let L="",N=Math.round(96*A);for(let I=0;I<=N;I++){let B=I/96*Math.PI*2-Math.PI/2,V=n([Math.cos(B)*y,.01,Math.sin(B)*y].map((k,O)=>k));L+=(I?"L":"M")+i(V[0])+" "+i(V[1])}return`<path class="${T}" d="${L}"/>`};function c(){let y=a([-.476,.02,-.55],[.476,.02,-.55],[0,0,-.42],oe.dimW,"95.2 mm",[0,24,"middle"]);if(y+=a([-.44,.02,-.707],[-.44,.02,.495],[-.3,0,0],oe.dimL,"120.2 mm",innerWidth<800?[-4,-16,"middle"]:[14,-8,"start"]),y+=a([.3,0,-.707],[.3,.444,-.707],[0,0,-.14],oe.dimH,"44.4 mm",innerWidth<800?[0,-52,"middle"]:[-14,6,"end"]),oe.turn>0){let A=oe.turn,T=n([0,.01,0]);y+=l(.84,A,"dash")+l(.72,A,"green");let L=n([0,.01,-.84]),D=Math.abs(L[1]-T[1])||Math.hypot(L[0]-T[0],L[1]-T[1]);if(A>.9){let N=Math.hypot(L[0]-T[0],L[1]-T[1]);y+=o(T[0],T[1]-N-12,"limit 84 mm","num")+o(T[0],T[1]+N+34,"robot 72 mm","num greentext")}}return y}function u(){let y="";if(oe.board>0){let A=kr[To.mod]||[-31,-50,31,39.4],T=[[A[0],A[1]],[A[2],A[1]],[A[2],A[3]],[A[0],A[3]]].map(([L,D])=>n([L/100,l1+(To.mod==="board"?0:.03),D/100],"pcb"));y+=`<path class="outline" opacity="${i(oe.board)}" d="M${T.map(L=>i(L[0])+" "+i(L[1])).join("L")}Z"/>`}if(oe.pins>0){let A=Z2[To.pin],T=(D,N)=>n([D/100,l1,N/100],"pcb"),L=Math.abs(T(10,0)[0]-T(0,0)[0])/10;y+=`<g opacity="${i(oe.pins)}">`;for(let D of A){for(let[N,I,B,V,k]of Qx[D])y+=`<path class="track${k?"":" back"}" style="stroke-width:${i(Math.max(2,L*.5))}px" d="M${T(N,I).map(i).join(" ")}L${T(B,V).map(i).join(" ")}"/>`;for(let[N,I]of e1[D]){let B=T(N,I);y+=`<circle class="pad" cx="${i(B[0])}" cy="${i(B[1])}" r="${i(Math.max(3,L*.9))}"/>`}}for(let[D,N,I,B]of t1){let V=T(N,I);A.includes(B)?y+=o(V[0]+(N<0?1:-1)*L*2.2,V[1]+5,D,"num gpio",N<0?"start":"end"):y+=`<circle class="pin" cx="${i(V[0])}" cy="${i(V[1])}" r="${i(Math.max(1.6,L*.5))}"/>`}y+="</g>"}return y}let f=Oa("#map"),h=10,d=y=>(y/1.8+.5)*h,p=y=>(y/1.8+7.5)*h;f.innerHTML='<rect width="80" height="80"/>'+ci.walls.map(y=>{let A=y.w>y.d,T=d(y.x),L=p(y.z);return`<path d="M${A?T-5:T} ${A?L:L-5}${A?"h10":"v10"}"/>`}).join("")+'<polyline/><g><path d="M-2.6 3V-1.4L-1.2-3.4H1.2L2.6-1.4V3Z"/></g>';let _=[...f.querySelectorAll(":scope>path")],m=f.querySelector("polyline"),x=f.querySelector("g"),v=af("[data-found]"),S=-1,M=Array.from({length:301},(y,A)=>{let T=ci.pose(A/300);return i(d(T.x))+","+i(p(T.z))});function w(){let y="";wo.forEach((L,D)=>{let N=s.sense[D]*Math.min(1,oe.beam),I=Math.round(N*100);if(t[L.key].textContent=oe.beam>.02?`${I} mm`:"0 mm",oe.beam<.05||oe.hh>3.2)return;let B=n([L.p[0]+L.d[0]*N,L.p[1],L.p[2]+L.d[1]*N]),V=n(L.p),k=[V[0]+(B[0]-V[0])*.6,V[1]+(B[1]-V[1])*.6];y+=`<circle class="hit" cx="${i(B[0])}" cy="${i(B[1])}" r="4"/>`,Math.hypot(B[0]-V[0],B[1]-V[1])>60&&(y+=o(k[0],k[1]-8,I,"num small"))});let A=ci.pose(oe.drive),T=0;return ci.walls.forEach((L,D)=>{let N=oe.beam>.5||oe.drive>.01?L.seen<=oe.drive:!1;N&&T++,_[D].style.opacity=N?1:0}),T!==S&&(S=T,v.forEach(L=>{L.textContent=T})),m.setAttribute("points",M.slice(0,Math.round(oe.drive*300)+1).join(" ")),x.setAttribute("transform",`translate(${i(d(A.x))} ${i(p(A.z))}) rotate(${i(-A.yaw*180/Math.PI)})`),y}let b={body:[12.3,16],brain:[16.8,20.1],sight:[20.9,24.3]},g={body:c,brain:u,sight:w};return{update(y){for(let A in g)y>b[A][0]&&y<b[A][1]?(e[A].innerHTML=g[A](),e[A].style.top=`${-e[A].parentElement.getBoundingClientRect().top}px`):e[A].firstChild&&(e[A].innerHTML="")}}}function u1(s){let e=(r,o)=>{let a=Oa(`[data-picker="${r}"]`),l=a.parentElement.querySelector(".pick-out");if(r==="cable"&&To.cable===o&&(o=""),!(To[r]===o&&l.innerHTML)){To[r]=o;for(let c of a.querySelectorAll("button")){let u=c.dataset.k===o;c.setAttribute("aria-pressed",u),u&&(l.innerHTML=c.parentElement.querySelector(".info").innerHTML,a.scrollWidth>a.clientWidth+4&&a.scrollTo({left:c.parentElement.offsetLeft-20,behavior:"smooth"}))}if(o||(l.innerHTML=l.dataset.empty||""),r==="mod"){let c=kr[o];c?_n.to(bt,{x:(c[0]+c[2])/200,z:(c[1]+c[3])/200,r:Math.hypot(c[2]-c[0],c[3]-c[1])/200,on:1,duration:.45,ease:"power2.out",overwrite:"auto"}):_n.to(bt,{on:0,duration:.4,ease:"power2.out",overwrite:"auto"})}r==="cable"&&(o&&(bt.cable=+o),_n.to(bt,{pick:o?1:0,duration:.3,overwrite:"auto"})),r==="pin"&&(bt.r+=1e-7)}};af("[data-picker]").forEach(r=>{r.addEventListener("click",o=>{let a=o.target.closest("button");a&&e(r.dataset.picker,a.dataset.k)}),matchMedia("(hover: hover)").matches&&r.dataset.picker!=="cable"&&r.addEventListener("pointerover",o=>{let a=o.target.closest("button");a&&e(r.dataset.picker,a.dataset.k)})}),e("mod","board"),e("pin","i2c"),Oa('[data-picker="cable"]').parentElement.querySelector(".pick-out").innerHTML=Oa('[data-picker="cable"]').parentElement.querySelector(".pick-out").dataset.empty;let t=Oa("#brain .stage"),n=(r,o)=>{let a=o.getBoundingClientRect();return[r.clientX,r.clientY]},i=r=>{if(oe.board<.9||r.target.closest(".panel"))return;let[o,a]=s.unproject(...n(r,t),.37).map(c=>c*100),l=Object.keys(kr).find(c=>kr[c]&&o>kr[c][0]&&o<kr[c][2]&&a>kr[c][1]&&a<kr[c][3]);l?e("mod",l):r.type==="click"&&e("mod","board"),t.style.cursor=l?"pointer":""};t.addEventListener("pointermove",r=>{r.pointerType==="mouse"&&i(r)}),t.addEventListener("click",i),Oa("#wiring .stage").addEventListener("click",r=>{if(oe.cables<.9||r.target.closest(".panel"))return;let o=24,a="";for(let[l,,c]of sf)for(let u=0;u<c.length;u+=3){let[f,h]=s.project("cables",[c[u]/100,c[u+1]/100,c[u+2]/100]),d=Math.hypot(f-r.clientX,h-r.clientY);d<o&&(o=d,a=String(l))}a!==To.cable&&e("cable",a)})}var rr={battery:{at:[70,130],tall:[70,60],name:"Battery",val:"7.4 V, 8.4 V full",say:"Two LiPo cells in series, 7.4 V and 850 mAh. Freshly charged it gives 8.4 V."},fuse:{at:[240,130],tall:[70,180],name:"Fuse",val:"2 A, fast",say:"If too much current flows, the wire inside melts and cuts the power. Fast means it reacts quickly."},diode:{at:[400,130],tall:[70,300],name:"Diode",val:"1N5822",say:"Lets current through one way only, so a battery connected backwards does no harm."},switch:{at:[560,130],tall:[70,420],name:"Switch",val:"",say:"The power switch on top of the lid."},driver:{at:[810,70],tall:[70,600],name:"Motor driver",val:"TB6612FNG",say:"Takes battery power directly and passes it on to the motors, as fast or as slow as the ESP32 asks."},motors:{at:[1040,70],tall:[70,750],name:"Motors",val:"2 \xD7 N20",say:"Two geared motors, one for each wheel."},buck:{at:[740,300],tall:[240,600],name:"Converter",val:"MP1584, 5.0 V out",say:"Turns the changing battery voltage into a steady 5.0 V."},esp:{at:[920,300],tall:[240,750],name:"ESP32",val:"3.3 V out",say:"Runs from 5.0 V. The ESP32 board then supplies 3.3 V to the sensors."},tof:{at:[1090,300],tall:[240,900],name:"Sensors",val:"5 \xD7 VL53L0X",say:"The five distance sensors run from the 3.3 V that the ESP32 board supplies."}},K2=[["battery","fuse","vb"],["fuse","diode","vb"],["diode","switch","vb"],["switch","driver","vb"],["driver","motors","vb"],["switch","buck","vb"],["buck","esp","v5"],["esp","tof","v3"]],J2={battery:'<path d="M-6 -20V20M6 -10V10M18 -20V20M-18 -10V10"/><text class="pol" x="34" y="-14">+</text><text class="pol" x="-34" y="-14">-</text>',fuse:'<path class="box" d="M-26 -10H26V10H-26Z"/><path d="M-26 0C-13 -9 13 9 26 0"/>',diode:'<path class="box" d="M-14 -15L14 0L-14 15Z"/><path d="M14 -15V15"/>',switch:'<circle cx="-20" r="4"/><circle cx="20" r="4"/><path class="lever" d="M-17 0H18"/>',driver:'<path class="box" d="M-28 -22H28V22H-28Z"/><path d="M-28 -12h-7M-28 0h-7M-28 12h-7M28 -12h7M28 0h7M28 12h7"/>',motors:'<circle class="box" cx="-19" r="17"/><circle class="box" cx="19" r="17"/><text x="-19" y="6">M</text><text x="19" y="6">M</text>',buck:'<path class="box" d="M-24 -20H24V20H-24Z"/><path d="M-14 -7H0V8H14"/>',esp:'<path class="box" d="M-26 -24H26V24H-26Z"/><path class="box" d="M-15 -15H15V9H-15Z"/>',tof:'<path class="box" d="M-22 -14H22V14H-22Z"/><circle cx="-8" r="3.5"/><circle cx="8" r="3.5"/>'};function h1(){document.documentElement.classList.add("js");let s=document.getElementById("circuit"),e=document.getElementById("circuit-out"),t=e.textContent,n=!0,i=!1,r=null;function o(){let u=innerWidth<800;if(u===r)return;r=u;let f=_=>u?rr[_].tall:rr[_].at,h="";for(let[_,m,x]of K2){let[v,S]=f(_),[M,w]=f(m),g=_==="switch"&&(u?v!==M:!0)?u?`M${v} ${S}V510H${M}V${w}`:`M${v} ${S}H660V${w}H${M}`:`M${v} ${S}L${M} ${w}`;h+=`<path class="wire" d="${g}"/><path class="flow ${x}" data-from="${_}" d="${g}"/>`}let d=u?[360,960]:[1160,370],p="";for(let _ in rr){let[m,x]=f(_),v=u&&x<500,S=v?60:0,M=v?"start":"middle",w=u&&["battery","fuse","diode","switch"].includes(_)?"rotate(90)":"";p+=`<g class="node" data-node="${_}" tabindex="0" role="button" aria-label="${rr[_].name}, ${rr[_].val}" transform="translate(${m} ${x})"><rect class="hit" x="${v?-45:-62}" y="-44" width="${v?270:124}" height="${v?88:118}"/><circle class="mask" r="31"/>${u&&!v?'<rect class="gap" x="-60" y="26" width="120" height="50"/>':""}<g class="sym" ${w&&`transform="${w}"`}>${J2[_]}</g><text class="nm" x="${S}" y="${v?-3:46}" text-anchor="${M}">${rr[_].name}</text><text class="vl" x="${S}" y="${v?18:67}" text-anchor="${M}">${rr[_].val}</text></g>`}s.innerHTML=`<svg viewBox="0 0 ${d[0]} ${d[1]}" role="group" aria-label="Power path from the battery to the motors and the electronics">${h}${p}</svg>`,a()}function a(){let u=n&&!i;s.classList.toggle("running",u),s.classList.toggle("open",!n),s.classList.toggle("flipped",i);let f=document.getElementById("sw"),h=document.getElementById("flip");f.textContent=n?"Switch off":"Switch on",f.setAttribute("aria-pressed",n),h.textContent=i?"Turn it back":"Turn the battery round",h.setAttribute("aria-pressed",i),e.classList.toggle("warn",i)}let l=u=>{s.querySelectorAll(".node").forEach(f=>f.classList.toggle("sel",f.dataset.node===u)),e.classList.remove("warn"),e.textContent=`${rr[u].name}. ${rr[u].say}`},c=()=>{n=!n,a(),e.textContent=i?"Still nothing: the diode blocks a battery that is the wrong way round.":n?t:"The switch is open. No current flows anywhere."};s.addEventListener("click",u=>{let f=u.target.closest(".node");f&&(f.dataset.node==="switch"?c():l(f.dataset.node))}),s.addEventListener("keydown",u=>{let f=u.target.closest(".node");f&&(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),f.dataset.node==="switch"?c():l(f.dataset.node))}),document.getElementById("sw").addEventListener("click",c),document.getElementById("flip").addEventListener("click",()=>{i=!i,a(),e.textContent=i?"The battery is backwards. The diode lets nothing through, so the electronics are safe.":n?t:"The switch is open. No current flows anywhere."}),o(),addEventListener("resize",o),new IntersectionObserver(u=>s.classList.toggle("away",!u[u.length-1].isIntersecting)).observe(s)}var uc=[["top","Opening",0],["teardown","Taking it apart",1.25],["body","The body",13],["brain","The brain",17.4],["sight","How it sees",21.2],["wiring","Wiring",26.7],["current","Power",28.9,"power"],["physics","The physics"],["maze","Solving a maze"],["cost","Parts and cost",35.8],["closing","Closing",40.75]],Fm=null;function f1(){let s=()=>document.documentElement.classList.contains("live"),e=()=>"<ol>"+uc.map(([p,_,,m])=>`<li><a href="#${p}"${m?` data-flat="${m}"`:""}><span>${_}</span></a></li>`).join("")+"</ol>",t=document.createElement("nav");t.className="ruler",t.setAttribute("aria-label","Sections"),t.innerHTML=e();let n=document.createElement("button");n.type="button",n.className="sections",n.textContent="Sections",n.setAttribute("aria-haspopup","dialog");let i=document.createElement("dialog");i.className="contents",i.setAttribute("aria-label","Sections"),i.innerHTML=`<div><button type="button" class="btn">Close</button><nav aria-label="Sections">${e()}</nav></div>`,document.querySelector("main").before(t,n),document.body.append(i),n.onclick=()=>{i.showModal(),i.querySelector("[aria-current]")?.focus()},i.querySelector("button").onclick=()=>i.close(),i.addEventListener("click",p=>{p.target===i&&i.close()});let r=p=>{let _=uc.find(m=>m[0]===p);return _&&document.getElementById(!s()&&_[3]?_[3]:p)},o=p=>{let _=r(p),m=uc.find(x=>x[0]===p);_&&(Fm?Fm(m[2],_):_.scrollIntoView(),_.setAttribute("tabindex","-1"),_.focus({preventScroll:!0}))};for(let p of document.querySelectorAll('.ruler a, .contents a, a[href="#top"]'))p.addEventListener("click",_=>{if(_.ctrlKey||_.metaKey||_.shiftKey)return;_.preventDefault(),i.open&&i.close();let m=p.hash.slice(1);location.hash!==p.hash&&history.pushState(null,"",p.hash),o(m)});addEventListener("popstate",()=>o(location.hash.slice(1)||"top"));let a=-1,l=scrollY,c=!1,u,f=[t,i].map(p=>[...p.querySelectorAll("a")]),h=()=>{c=!1;let p=0,_=!1;uc.forEach(([v],S)=>{let M=r(v);M&&M.getBoundingClientRect().top<=innerHeight*.5&&(p=S)});for(let v of document.querySelectorAll(".flat")){let S=v.getBoundingClientRect();S.top<60&&S.bottom>60&&(_=!0)}let m=scrollY>l;if(l=scrollY,n.classList.toggle("show",scrollY>innerHeight*.5&&!(m&&_)),p===a)return;let x=a<0;a=p;for(let v of f)v.forEach((S,M)=>M===p?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current"));x||(t.classList.add("tell"),clearTimeout(u),u=setTimeout(()=>t.classList.remove("tell"),1600))},d=()=>{c||(c=!0,requestAnimationFrame(h))};addEventListener("scroll",d,{passive:!0}),addEventListener("resize",d),h()}function d1(s){let e=["main","#scene"];Fm=(n,i)=>{_n.killTweensOf(e,"opacity"),_n.to(e,{opacity:0,duration:.16,ease:"none",onComplete(){n===void 0?s(null,i):s(n),_n.to(e,{opacity:1,duration:.4,ease:"none",delay:.05,clearProps:"opacity"})}})};let t=uc.find(n=>"#"+n[0]===location.hash);t&&t[0]!=="top"&&(t[2]===void 0?s(null,document.getElementById(t[0])):s(t[2]))}var m1=s=>1.068*(s-.45)/12-.007,p1=(s,e)=>7.28*((s-.45)/12-e/1.068),g1=s=>9.81*s/(1+.62*s),j2=s=>Math.sqrt(.883*s),Q2=4/g1(.7);function Bm(s,e,t,n=.9){let i=g1(e),r=i*Q2,o=Math.min(t,m1(s)),a=5e-4,l=[[0,0,0]],c=0,u=0,f=0,h=0,d=0;for(;c<n&&f<30;){let p=Math.min((p1(s,u)-.05)/.55,i),_=u*u/(2*r)>=n-c;if(_&&(p=-r),u=_?u+p*a:Math.min(o,u+p*a),u<=0)break;c+=u*a,f+=a,d=Math.max(d,u),++h%8===0&&l.push([c,u,f])}return l.push([n,0,f]),{pts:l,t:f,max:d,wheelspin:(p1(s,0)-.05)/.55>i}}function _1(){let s=g=>document.getElementById(g),e={V:s("p-v"),mu:s("p-mu"),t:s("p-t")},t=s("p-chart"),n=s("p-corner"),i=matchMedia("(prefers-reduced-motion: reduce)").matches,r,o=0,a=0,l=0,c=!1,u=g=>g.toFixed(1),f=300,h=46,d=6,p=74,_=34,m=g=>h+(g+.09)/1.08*(o-h-d),x=g=>f-_-g/.8*(f-_-p);function v(){let g=+e.V.value,y=+e.mu.value,A=+e.t.value;if(s("p-v-o").textContent=`${g.toFixed(1)} V`,s("p-mu-o").textContent=y.toFixed(2),s("p-t-o").textContent=`${A.toFixed(2)} m/s`,r=Bm(g,y,A),o=t.clientWidth,!o)return;let T="";for(let V=0;V<=5;V++)T+=`<path class="cellwall faintwall" d="M${u(m(V*.18+.09))} 8V56"/><path class="grid" d="M${u(m(V*.18))} ${p}V${f-_}"/><text x="${u(m(V*.18))}" y="${f-12}" text-anchor="middle">${V*18}${V===5?" cm":""}</text>`;for(let V of[0,.2,.4,.6,.8])T+=`<path class="grid" d="M${h} ${u(x(V))}H${o-d}"/><text x="${h-8}" y="${u(x(V)+5)}" text-anchor="end">${V}</text>`;T+=`<path class="cellwall" d="M${h} 8H${o-d}V56H${h}Z"/><text x="${h}" y="${p-4}" class="ax">m/s</text>`;let L="M"+r.pts.map(V=>`${u(m(V[0]))} ${u(x(V[1]))}`).join("L");T+=`<path class="ghost" d="${L}"/><path class="curve" id="p-curve"/><g id="p-bot"><path d="M-12 -11H4L12 -5V5L4 11H-12Z"/></g><circle id="p-dot" r="5"/>`,t.innerHTML=`<svg width="${o}" height="${f}" role="img" aria-label="Speed curve. Highest speed ${r.max.toFixed(2)} metres per second, 90 centimetres in ${r.t.toFixed(2)} seconds.">${T}</svg>`,s("r-top").textContent=`${r.max.toFixed(2)} m/s`,s("r-time").textContent=`${r.t.toFixed(2)} s`,s("r-lim").textContent=r.wheelspin?"Tyre grip":"Motor power";let D=j2(y),N=Math.min(A,m1(g)),I=Math.max(0,N/D-1),B=I?Math.min(60,26+I*160):0;n.innerHTML=`<svg viewBox="0 0 220 220" role="img" aria-label="${I?"The robot slides out of the curve":"The robot stays on the curve"}"><path class="grid" d="M30 30H190V190H30Z"/><path class="thin" d="M40 180A130 130 0 0 1 170 50"/><path class="${I?"slip":"curve"}" d="${I?`M40 180Q${40-B*.1} 100 ${92-B*.7} ${76-B*.8}`:"M40 180A130 130 0 0 1 170 50"}"/><text x="112" y="150">90 mm</text><text x="112" y="170">radius</text></svg>`,s("p-corner-say").innerHTML=`At this grip, the fastest it can take a 90 mm curve is <b>${D.toFixed(2)} m/s</b>. ${I?`At ${N.toFixed(2)} m/s <b class="bad">it slides</b>.`:`At ${N.toFixed(2)} m/s <b class="good">it holds</b>.`}`,c?M():S(i?r.t:0)}function S(g){let y=r.pts,A=y.findIndex(D=>D[2]>=g);A<0&&(A=y.length-1);let T=document.getElementById("p-curve");if(!T)return;T.setAttribute("d","M"+y.slice(0,A+1).map(D=>`${u(m(D[0]))} ${u(x(D[1]))}`).join("L")),document.getElementById("p-bot").setAttribute("transform",`translate(${u(m(y[A][0]))} 32)`);let L=document.getElementById("p-dot");L.setAttribute("cx",m(y[A][0])),L.setAttribute("cy",x(y[A][1]))}function M(){if(cancelAnimationFrame(a),i)return S(r.t);l=performance.now();let g=()=>{let y=(performance.now()-l)/1e3;S(Math.min(y,r.t)),y<r.t&&(a=requestAnimationFrame(g))};g()}for(let g of Object.values(e))g.addEventListener("input",v);s("p-go").addEventListener("click",M);let w=0;new ResizeObserver(()=>{t.clientWidth!==w&&(w=t.clientWidth,v())}).observe(t),new IntersectionObserver(([g],y)=>{g.isIntersecting&&(c=!0,y.disconnect(),M())},{threshold:.6}).observe(t),v();let b=!1;s("gyro").addEventListener("click",g=>{b=!b,g.target.textContent=b?"Turn the gyro off":"Turn the gyro on",g.target.setAttribute("aria-pressed",b),s("drift-path").style.d=`path("M14 40Q160 40 310 ${b?40:76}")`,s("drift-path").setAttribute("d",`M14 40Q160 40 310 ${b?40:76}`),s("drift-say").textContent=b?"gyro on: stays straight":"gyro off: about 7\xB0 per metre"})}var We=16,tn=[[0,1],[1,0],[0,-1],[-1,0]],hn=(s,e)=>e*We+s,lf=(s,e)=>s>=0&&e>=0&&s<We&&e<We,or=[hn(7,7),hn(8,7),hn(7,8),hn(8,8)];function x1(s=Math.random){let e=new Uint8Array(We*We).fill(15),t=(a,l,c)=>{let[u,f]=tn[c];e[hn(a,l)]&=~(1<<c),e[hn(a+u,l+f)]&=~(1<<(c+2)%4)};t(7,7,0),t(7,7,1),t(8,8,2),t(8,8,3);let n=new Set(or),i=[[7,7,2],[8,7,1],[8,8,0],[7,8,3]][Math.floor(s()*4)];t(...i);let r=[i[0]+tn[i[2]][0],i[1]+tn[i[2]][1]],o=[r];for(n.add(hn(...r));o.length;){let[a,l]=o[o.length-1],c=[0,1,2,3].filter(d=>{let p=a+tn[d][0],_=l+tn[d][1];return lf(p,_)&&!n.has(hn(p,_))});if(!c.length){o.pop();continue}let u=c[Math.floor(s()*c.length)],f=a+tn[u][0],h=l+tn[u][1];t(a,l,u),n.add(hn(f,h)),o.push([f,h])}for(let a=0,l=0;a<16&&l<500;l++){let c=Math.floor(s()*We),u=Math.floor(s()*We),f=Math.floor(s()*4),h=c+tn[f][0],d=u+tn[f][1];!lf(h,d)||!(e[hn(c,u)]&1<<f)||[hn(c,u),hn(h,d)].some(p=>or.includes(p)||p===0)||(t(c,u,f),a++)}return e}function eA(s,e){let t=new Int16Array(We*We).fill(-1),n=[...s];n.forEach(i=>{t[i]=0});for(let i=0;i<n.length;i++){let r=n[i],o=r%We,a=r/We|0;for(let l=0;l<4;l++){let c=o+tn[l][0],u=a+tn[l][1];!lf(c,u)||e(r,l)||t[hn(c,u)]>=0||(t[hn(c,u)]=t[r]+1,n.push(hn(c,u)))}}return t}var tA=.25,nA=Array.from({length:We},(s,e)=>e?Bm(7.4,.7,1,e*.18).t:0);function iA(s){let e=new Float64Array(We*We*4).fill(1/0),t=new Int32Array(We*We*4).fill(-1),n=[],i=(o,a)=>{let l=n.push([o,a])-1;for(;l;){let c=l-1>>1;if(n[c][0]<=n[l][0])break;[n[c],n[l]]=[n[l],n[c]],l=c}},r=()=>{let o=n[0],a=n.pop();if(n.length){n[0]=a;for(let l=0;;){let c=2*l+1;if(c>=n.length||(c+1<n.length&&n[c+1][0]<n[c][0]&&c++,n[l][0]<=n[c][0]))break;[n[l],n[c]]=[n[c],n[l]],l=c}}return o};for(e[0]=0,i(0,0);n.length;){let[o,a]=r(),l=a>>2,c=a&3;if(!(o>e[a])){if(or.includes(l)){let u=[l],f=0;for(let h=a;t[h]>=0;h=t[h]){let d=t[h]>>2,p=h&3,_=tn[p][0]+tn[p][1]*We;for(let m=h>>2;m!==d;)m-=_,u.unshift(m);(t[h]&3)!==p&&f++}return{cells:u,turns:f,time:o}}for(let u=0;u<4;u++){let f=Math.min((u-c+4)%4,(c-u+4)%4)*tA;for(let h=l,d=1;!s(h,u);d++){h+=tn[u][0]+tn[u][1]*We;let p=o+f+nA[d],_=h*4+u;if(p<e[_]-1e-9&&(e[_]=p,t[_]=a,i(p,_)),or.includes(h))break}}}}return null}var km=class{constructor(e){this.maze=e,this.known=new Uint8Array(We*We),this.seen=new Uint8Array(We*We);for(let t=0;t<We;t++)this.known[hn(t,0)]|=4,this.known[hn(t,We-1)]|=1,this.known[hn(0,t)]|=8,this.known[hn(We-1,t)]|=2;this.pos=0,this.dir=0,this.phase="out",this.moves=0,this.path=[],this.targets=or,this.look()}look(){let e=this.pos,t=e%We,n=e/We|0;this.seen[e]=1;for(let i=0;i<4;i++)if(this.maze[e]&1<<i){this.known[e]|=1<<i;let r=t+tn[i][0],o=n+tn[i][1];lf(r,o)&&(this.known[hn(r,o)]|=1<<(i+2)%4)}this.plan(),this.pour()}plan(){this.phase==="out"&&or.includes(this.pos)&&(this.phase="search",this.found=this.moves),this.phase==="search"&&(this.route=iA((e,t)=>this.known[e]&1<<t),this.targets=this.route.cells.filter(e=>!this.seen[e]&&!or.includes(e)),this.targets.length||(this.phase="back",this.targets=[0])),this.phase==="back"&&this.pos===0&&(this.phase="fast",this.explored=this.moves,this.moves=0,this.path=[0],this.dir=0,this.targets=or)}pour(){this.dist=eA(this.targets,(e,t)=>this.known[e]&1<<t)}step(){if(this.phase==="done")return!1;if(this.phase==="fast"){let i=this.route.cells[++this.moves];return this.dir=tn.findIndex(([r,o])=>r+o*We===i-this.pos),this.pos=i,this.path.push(i),this.moves===this.route.cells.length-1&&(this.phase="done"),!0}let e=this.pos,t=-1,n=1e9;for(let i of[this.dir,(this.dir+1)%4,(this.dir+3)%4,(this.dir+2)%4]){if(this.known[e]&1<<i)continue;let r=this.dist[e+tn[i][0]+tn[i][1]*We];r>=0&&r<n&&(n=r,t=i)}return this.dir=t,this.pos=e+tn[t][0]+tn[t][1]*We,this.moves++,this.look(),!0}};function y1(){let s=y=>document.getElementById(y),e=s("m-canvas"),t=e.getContext("2d"),n=s("m-say"),i=s("m-run"),r=matchMedia("(prefers-reduced-motion: reduce)").matches,o,a=0,l=0,c=1,u=!1,f=0,h=0,d=0,p=()=>+s("m-speed").value,_=()=>{let y=o.moves,A=o.route?o.route.turns:0;n.textContent={out:y?`Exploring. ${y} ${y===1?"cell":"cells"} travelled, looking for the centre.`:"The mouse knows nothing about the maze yet, so it pretends there are no inner walls.",search:`Centre found after ${o.found} cells. Now it checks every place where a quicker route could still hide. The numbers count to the nearest one.`,back:"Nothing quicker is left to find. It drives back to the start.",fast:"Fast run, on the quickest route in the maze.",done:`Done. ${o.path.length-1} cells and ${A} ${A===1?"turn":"turns"}. No route in this maze is quicker, counting the time lost in turns.`}[o.phase]};function m(){let y=e.clientWidth,A=Math.min(devicePixelRatio||1,2);if(!y)return;e.width!==Math.round(y*A)&&(e.width=e.height=Math.round(y*A)),d=(y-6)/We,t.setTransform(A,0,0,A,0,0),t.clearRect(0,0,y,y),t.translate(3,3);let T=E=>E*d,L=E=>(We-E)*d,D=Math.max(...o.dist);t.textAlign="center",t.textBaseline="middle",t.font=`${Math.max(9,Math.min(13,d*.36))}px "Atkinson Mono", monospace`;for(let E=0;E<We*We;E++){let J=E%We,ae=E/We|0,Te=o.dist[E],z=or.includes(E);z?(t.fillStyle="#1d5a37",t.fillRect(T(J),L(ae+1),d,d)):o.seen[E]&&(t.fillStyle=`rgba(80,184,122,${.2-.12*(Te<0?1:Te/D)})`,t.fillRect(T(J),L(ae+1),d,d)),Te>=0&&(t.fillStyle=o.seen[E]||z?"#ece6da":"#a09a8d",t.fillText(Te,T(J+.5),L(ae+.5)+.5))}t.lineCap="round";let N=(E,J,ae)=>{t.strokeStyle=J,t.lineWidth=ae,t.beginPath();for(let Te=0;Te<We*We;Te++){let z=Te%We,$=Te/We|0,Q=E(Te);Q&1&&(t.moveTo(T(z),L($+1)),t.lineTo(T(z+1),L($+1))),Q&2&&(t.moveTo(T(z+1),L($)),t.lineTo(T(z+1),L($+1))),$===0&&Q&4&&(t.moveTo(T(z),L(0)),t.lineTo(T(z+1),L(0))),z===0&&Q&8&&(t.moveTo(T(0),L($)),t.lineTo(T(0),L($+1)))}t.stroke()};N(E=>o.maze[E],"#3b3932",1.5),N(E=>o.known[E],"#ece6da",2.2),t.strokeStyle="#ece6da",t.lineWidth=2.2,t.strokeRect(0,0,We*d,We*d),o.path.length>1&&(t.strokeStyle="#d9a04e",t.lineWidth=Math.max(3,d*.16),t.lineJoin="round",t.beginPath(),o.path.forEach((E,J)=>{let ae=E%We+.5,Te=(E/We|0)+.5;J===o.path.length-1&&c<1&&(ae=a%We+.5+(ae-a%We-.5)*c,Te=(a/We|0)+.5+(Te-(a/We|0)-.5)*c),t[J?"lineTo":"moveTo"](T(ae),L(Te))}),t.stroke());let I=a%We+(o.pos%We-a%We)*c+.5,B=a/We|0,V=B+((o.pos/We|0)-B)*c+.5,k=(o.dir-l+6)%4-2,O=(l+k*Math.min(1,c*2))*(Math.PI/2);t.save(),t.translate(T(I),L(V)),t.rotate(O),t.fillStyle="#0a0a09",t.strokeStyle="#ece6da",t.lineWidth=1.6,t.beginPath();let U=d*.3;t.moveTo(-U*.9,U*1.05),t.lineTo(-U*.9,-U*.3),t.lineTo(-U*.4,-U*1.1),t.lineTo(U*.4,-U*1.1),t.lineTo(U*.9,-U*.3),t.lineTo(U*.9,U*1.05),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#50b87a",t.fillRect(-U*.5,-U*.35,U,U*.95),t.restore()}function x(){a=o.pos,l=o.dir;let y=o.phase,A=o.step();return c=r?1:0,A&&(o.phase!==y||!u||o.moves%5===0)&&_(),A}function v(y){let A=Math.min(100,y-h)/1e3;for(h=y,c+=A*p()*(o.phase==="fast"?1.6:1);c>=1&&u;){let T=c-1;if(o.phase==="done"){w(),c=1;break}if(x(),c=r?1:T,r)break}c>1&&(c=1),m(),u||c<1?f=requestAnimationFrame(v):f=0}let S=()=>{f||(h=performance.now(),f=requestAnimationFrame(v))},M=()=>{i.textContent=u?"Pause":o.phase==="done"?"Run again":"Run"},w=()=>{u=!1,M()},b=y=>{u=!1,o=new km(y),a=0,l=0,c=1,M(),_(),m()};i.addEventListener("click",()=>{o.phase==="done"&&b(o.maze),u=!u,M(),u&&S()}),s("m-step").addEventListener("click",()=>{u&&w(),o.phase!=="done"&&(c=1,x(),M(),S())}),s("m-new").addEventListener("click",()=>b(x1())),s("m-speed").addEventListener("input",()=>{s("m-speed-o").textContent=`${p()} cells per second`}),new ResizeObserver(m).observe(e),document.fonts.ready.then(m),new IntersectionObserver(y=>{let A=y[y.length-1];!A.isIntersecting&&f?(cancelAnimationFrame(f),f=0):A.isIntersecting&&u&&S()}).observe(e);let g=490;b(x1(()=>(g=g*16807%2147483647,g/2147483647)))}var cf=[],M1=[],zm,v1=-1;function S1(){zm=document.getElementById("total"),cf=[...document.querySelectorAll("#cost tbody tr")],M1=cf.map(s=>+s.dataset.price),zm.parentElement.setAttribute("aria-label","about 293 dinars")}function b1(s){if(s===v1)return;v1=s;let e=0;M1.forEach((t,n)=>{let i=Math.max(0,Math.min(1,s-n));e+=t*i,cf[n].classList.toggle("in",i>0),cf[n].classList.toggle("counting",i>0&&i<1)}),zm.textContent=Math.round(e)}_n.registerPlugin(st);st.config({ignoreMobileResize:!0});var uf=document.documentElement,Rn=s=>document.querySelector(s),Zi=s=>[...document.querySelectorAll(s)];for(let s of[f1,h1,_1,y1,S1])try{s()}catch(e){console.error(e)}uf.classList.contains("live")?oA().catch(s=>{console.warn("3D view unavailable, showing the still renders.",s),w1()}):w1();matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",()=>location.reload());function w1(){st.getAll().forEach(e=>e.kill()),uf.classList.remove("live","ready"),uf.classList.add("still"),Zi(".picker button").forEach(e=>{e.disabled=!0}),Zi(".panel, .hero-pin").forEach(e=>{e.style.opacity=""});let s=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting&&(t.target.classList.add("seen"),s.unobserve(t.target))}),{rootMargin:"0px 0px -8% 0px"});Zi(".plate").forEach(e=>s.observe(e))}var Vm={1:["hatch",[.12,.22,.49]],2:["lid",[-.36,.4,.1]],3:["pcb",[.27,.352,-.45]],4:["cables",[.12,.25,-.42]],5:["battery",[0,.29,.3]],6:["wheelL",[-.45,.24,0]],7:["tofF",[0,.25,-.69]],8:["tub",[.475,.2,.3]]},sA={...Vm,2:["lid",[.12,.38,-.6]],3:["pcb",[.3,.35,-.42]],8:["tub",[.02,.13,-.707]]},hf=9,rA=1.9,it=s=>rA+(s-1),Hm=it(hf)+1.5;async function oA(){let s=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,innerWidth)<800,e=a1(Rn("#scene"),{lite:s}),t=Rn(".load"),n=Rn(".load-line i"),i=Rn(".load b");await e.load(I=>{let B=Math.round(I*100);n.style.transform=`scaleX(${I})`,i.textContent=B,t.setAttribute("aria-valuenow",B)}),uf.classList.add("ready"),t.setAttribute("aria-hidden","true"),e.resize();let r=lA(),o=aA(),a=uA(e),l=Rn("main"),c=[],u=()=>{let I=Rn(".stage").clientHeight;c=[[l.getBoundingClientRect().top+scrollY,0]];for(let V of Zi("[data-time]")){let[k,O]=V.dataset.time.split(",").map(Number),U=V.getBoundingClientRect(),E=U.top+scrollY;V.id!=="teardown"&&c.push([E-(V.previousElementSibling.classList.contains("flat")?I:0),k]),c.push([E+U.height-I,O])}},f=(I,B,V)=>{let k=1;for(;k<c.length-1&&c[k][B]<I;)k++;let O=c[k-1],U=c[k];return O[V]+(U[V]-O[V])*_n.utils.clamp(0,1,(I-O[B])/(U[B]-O[B]||1))},h=I=>f(I,0,1),d=I=>f(I,1,0);u();let p={t:0},_=(I,B)=>_n.to(p,{t:h(I),duration:B?0:.7,ease:"power3",overwrite:!0,onUpdate:()=>r.time(p.t)}),m=st.create({trigger:l,start:"top top",end:"bottom bottom",onRefresh:()=>{u(),_(scrollY,!0)},onUpdate:I=>{I.scroll()>20&&o.timeScale(3),_(I.scroll())}}),x=I=>window.scrollTo({top:d(it(I)+(I===hf?1.4:.62)),behavior:"smooth"});Zi("[data-go]").forEach(I=>I.addEventListener("click",()=>x(+I.dataset.go)));for(let I of Zi('a[href="#teardown"]'))I.addEventListener("click",B=>{B.preventDefault(),window.scrollTo({top:d(1.25),behavior:"smooth"}),Rn("#teardown").setAttribute("tabindex","-1"),Rn("#teardown").focus({preventScroll:!0})});let v=Zi(".flat"),S=Rn("#closing"),M=!1,w=!1,b=()=>{let I=innerHeight;M=v.some(V=>{let k=V.getBoundingClientRect();return k.top<=0&&k.bottom>=I});let B=S.getBoundingClientRect();w=B.top<I&&B.bottom>0};addEventListener("scroll",b,{passive:!0}),b();let g=innerWidth,y=Rn("#scene").clientHeight;addEventListener("resize",()=>{innerWidth===g&&Rn("#scene").clientHeight===y||(g=innerWidth,y=Rn("#scene").clientHeight,e.resize(),st.refresh(),b())}),document.fonts.ready.then(()=>e.resize());let A=c1(e);u1(e),_n.ticker.add((I,B)=>{if(!M){if(w&&r.time()>40.2)T||(oe.spin+=Math.min(B,50)*.012);else if(oe.spin){let V=Math.round(oe.spin/360)*360-oe.spin;oe.spin=Math.abs(V)<.1?0:oe.spin+V*Math.min(1,B*.008)}(oe.count<9||r.time()>36.2)&&(bt.raise=0),oe.flow>.01&&(bt.phase=(bt.phase+Math.min(B,50)*.0011)%1e3),e.render()&&(a.update(r.time()),A.update(r.time()),b1(oe.count))}});let T=!1,L=0,D=Rn(".close-view");D.addEventListener("pointerdown",I=>{I.button||(T=!0,L=I.clientX,D.setPointerCapture(I.pointerId))}),D.addEventListener("pointermove",I=>{T&&(oe.spin+=(I.clientX-L)*.45,L=I.clientX)});for(let I of["pointerup","pointercancel"])D.addEventListener(I,()=>{T=!1});D.addEventListener("keydown",I=>{let B={ArrowLeft:-12,ArrowRight:12}[I.key];B&&(I.preventDefault(),_n.to(oe,{spin:oe.spin+B,duration:.25,overwrite:"auto"}))}),Zi("#cost tbody tr").forEach((I,B)=>{let V=k=>{if(k&&oe.count>=9)bt.row!==B&&(bt.raise=0),bt.row=B;else if(k||bt.row!==B)return;_n.to(bt,{raise:k?1:0,duration:.3,ease:"power2.out",overwrite:!0})};I.addEventListener("pointerenter",()=>V(!0)),I.addEventListener("pointerleave",()=>V(!1)),I.addEventListener("focusin",()=>V(!0)),I.addEventListener("focusout",()=>V(!1))}),d1((I,B)=>{I!==0&&o.progress(1);let V=B?B.getBoundingClientRect().top+scrollY:d(I);window.scrollTo({top:V,behavior:"instant"}),_(V,!0),r.time(h(V)),b()}),location.search.includes("debug")&&(window.__mm={go:I=>{o.progress(1),window.scrollTo(0,d(I)),_(d(I),!0),r.time(I),b()},stage:e,tl:r,intro:o,st:m,view:oe,fx:bt,parts:Bt,timeAt:h})}function aA(){return _n.timeline().to(oe,{sweepOn:1,duration:.7,ease:"sine.out"},.1).to(oe,{sweep:1,duration:2.1,ease:"sine.inOut"},.1).to(oe,{sweepOn:0,duration:.8,ease:"sine.in"},1.5).to(oe,{light:1,duration:1.7,ease:"sine.inOut"},1.2).to(oe,{reveal:9,duration:3,ease:"power1.inOut"},1.9).to(oe,{robotZ:0,duration:2.1,ease:"power2.inOut"},2)}var T1={pcb:["esp","mpu","drv"],motorL:["capL"],motorR:["capR"]};function lA(){let s=_n.timeline({paused:!0,defaults:{ease:"power2.inOut",duration:.6}}),e=(r,o,a,l=.6)=>[r,...T1[r]||[]].forEach(c=>s.to(Bt[c].position,{...o,duration:l},a)),t=(r,o,a=.75)=>s.to(oe,{...r,duration:a,ease:"sine.inOut"},o);s.to(".hero-pin",{opacity:0,duration:.4,ease:"none"},.04),t({region:1,az:62,el:24,ty:.22,hw:.95,hh:.8},.1,1.1),s.to(oe,{lift:1,duration:.8},1),t({az:146,el:20,tz:.35,hw:1,hh:.8},it(1)-.15),e("hatch",{z:.62},it(1)+.15),t({az:214,el:30,tz:0,ty:.5,hw:1.05,hh:1.15},it(2)-.15),e("bodyScrews",{y:-.5},it(2),.4),e("lid",{y:1},it(2)+.2,.6),s.to(oe,{open:1,duration:.7,ease:"sine.inOut"},it(2)+.2),t({az:318,el:42,ty:.75,hw:.95,hh:.8},it(3)-.15),e("pcb",{y:.7},it(3)+.1),e("lid",{y:2.6},it(3)-.05),t({az:382,el:40,ty:.5,hw:.95,hh:.8},it(4)-.15),e("pcb",{y:1.9},it(4)-.05),e("lid",{y:3.6},it(4)-.05),e("cables",{y:.66},it(4)+.15),e("buck",{y:.26},it(4)+.2),t({az:506,el:30,ty:.32,tz:.55,hw:1.15,hh:.9},it(5)-.15),e("cables",{y:1.7},it(5)-.1),e("buck",{y:1.35},it(5)-.1),e("pcb",{y:2.7},it(5)-.05),e("hatch",{z:1.45},it(5)),e("shield",{y:.38},it(5)+.1,.4),e("battery",{z:.72},it(5)+.25,.55),t({az:574,el:30,tz:0,ty:.32,hw:1.2,hh:.8},it(6)-.15),e("wheelL",{x:-.42},it(6)+.1,.45),e("wheelR",{x:.42},it(6)+.1,.45),e("motorL",{y:.36},it(6)+.25,.5),e("motorR",{y:.36},it(6)+.25,.5),e("shield",{y:2.2},it(6)-.1),e("buck",{y:2.4},it(6)-.1),e("cables",{y:2.4},it(6)-.1),t({az:690,el:30,tz:-.35,ty:.35,hw:1.05,hh:.75},it(7)-.15);let n={tofF:[0,-1],tofL45:[-.71,-.71],tofR45:[.71,-.71],tofL90:[-1,0],tofR90:[1,0]};for(let r in n)e(r,{y:.22},it(7)+.05,.32),e(r,{x:n[r][0]*.34,z:n[r][1]*.34},it(7)+.33,.42);for(let r of["wheelL","wheelR","motorL","motorR","battery","hatch",...Object.keys(n)])e(r,{y:1.9},it(8)-.12,.62);t({az:762,el:10,tz:0,ty:.1,hw:1.15,hh:.75},it(8)-.15),e("skids",{y:-.24},it(8)+.15),e("bodyScrews",{y:-.62},it(8));let i=it(9)-.1;t({az:758,el:16,tz:.12,ty:1.28,hw:1.55,hh:2.12},i,.9),e("lid",{y:2.75},i,.8),e("pcb",{y:2.1},i,.8),e("cables",{y:1.5},i,.8),e("buck",{y:1.32},i,.8),e("shield",{y:1.12},i,.8),e("battery",{y:.75,z:.5},i,.8),e("hatch",{y:0,z:1.1},i,.8);for(let r of["wheelL","wheelR"])e(r,{y:0},i,.8);for(let r of["motorL","motorR"])e(r,{y:.36},i,.8);for(let r in n)e(r,{y:.22},i,.8);return cA(s,e,t,n),Zi("#teardown .panel").forEach(r=>{let o=+r.dataset.step,a=o===0?.6:it(o)+.08,l=o===0?it(1)-.2:it(o)+.88;s.fromTo(r,{opacity:0},{opacity:1,duration:.14,ease:"none",immediateRender:!1},a),o!==hf?s.to(r,{opacity:0,duration:.12,ease:"none"},l-.12):s.to(r,{opacity:0,duration:.15,ease:"none"},Hm)}),Zi(".panel[data-show]").forEach(r=>{let[o,a]=r.dataset.show.split(",").map(Number);s.fromTo(r,{opacity:0},{opacity:1,duration:.14,ease:"none",immediateRender:!1},o),a&&s.to(r,{opacity:0,duration:.12,ease:"none"},a-.12)}),s.fromTo(".mapbox",{opacity:0},{opacity:1,duration:.15,ease:"none"},21.1).to(".mapbox",{opacity:0,duration:.12,ease:"none"},22.95),Zi(".live [data-in]").forEach(r=>s.fromTo(r,{autoAlpha:0},{autoAlpha:1,duration:.3,ease:"none",immediateRender:!0},+r.dataset.in)),s.set({},{},40.8),s}function cA(s,e,t,n){let i=(v,S,M=.6,w="sine.inOut")=>s.to(oe,{...v,duration:M,ease:w},S),r=Object.keys(Bt),o=(v,S)=>r.forEach(M=>e(M,{x:0,y:0,z:0},v,S));o(11.45,.8),i({lift:0,open:0},11.5,.8),t({az:752,el:58,tx:0,ty:.15,tz:-.08,hw:.95,hh:.92},11.45,.9),i({dimW:1},12.45,.4),i({dimL:1},12.6,.4),i({dimW:0,dimL:0},13.2,.15,"none"),t({az:810,el:5,ty:.24,hw:.92,hh:.55},13.25,.6),i({dimH:1},13.8,.35),i({dimH:0},14.35,.12,"none"),t({az:900,el:80,ty:0,tz:0,hw:1,hh:1},14.4,.6),i({turn:1},14.9,.25),i({yaw:Math.PI*2},15,.75,"power1.inOut"),i({turn:0},15.8,.12,"none"),s.set(oe,{yaw:0},15.95),e("lid",{y:.9},15.95,.35),e("lid",{z:7},16.2,.6),i({floor:0,open:1},16,.4),r.filter(v=>!["lid","pcb",...T1.pcb].includes(v)).forEach(v=>e(v,{y:-5},16.25,.75)),t({az:892,el:62,ty:.36,tz:-.05,hw:.42,hh:.5},16.1,.9),i({board:1},16.9,.2),i({board:0},18.25,.15),t({az:900,el:84,tz:-.06,hw:.42,hh:.52},18.2,.5),i({pins:1},18.6,.2),i({pins:0},19.95,.12,"none");let[a,l]=ci.mid,{x:c,z:u}=ci.end;o(20,.75),i({floor:1,open:0},20.3,.5),t({az:922,el:50,tx:0,ty:.1,tz:-.75,hw:1.75,hh:1.75},20,1),i({walls:1},20.55,.45,"power2.inOut"),i({beam:1},21.05,.2,"power1.out"),s.set(oe,{follow:1},21),i({hw:2.5,hh:2.35,el:56,tz:-.5},21.25,.5),s.to(oe,{drive:1,duration:1.85,ease:"sine.inOut"},21.25),i({follow:0,tx:a,tz:l+(innerWidth<800?-1.3:.4),hw:7.5,hh:7.3,el:66,az:900},23.05,.5),i({beam:0},24.05,.15),i({walls:0},24.1,.35),s.set(oe,{wires:0},24.15),e("lid",{y:4.4},24.3,.7),e("pcb",{y:4},24.4,.65),i({open:1,floor:.4},24.4,.6),t({az:1104,el:44,tx:c,ty:.18,tz:u-.06,hw:.72,hh:.62},24.1,.95),s.to(oe,{wires:1,duration:1.6,ease:"sine.inOut"},25.1),i({cables:1},26.6,.15),i({cables:0},27.6,.1),t({az:1128,el:50,tz:u-.14,ty:.18,hw:.68,hh:.62},27.65,.8),i({flow:1,floor:0},27.8,.4),t({az:1150,el:56},28.5,1.2),i({flow:0},29.9,.1);let f=30.8;r.forEach(v=>s.set(Bt[v].position,{x:0,y:-5,z:0},f)),s.set(oe,{shade:0,drive:0,robotZ:0,open:0,floor:1,tz:.02,tx:.06,ty:.05,az:1260,el:52,hw:1.42,hh:1.12},f);let h={motorL:[-.98,-.86],motorR:[-.42,-.86],wheelL:[.08,-.86],wheelR:[.4,-.86],esp:[-.98,-.12],drv:[-.5,-.12],mpu:[-.12,-.12],tofL90:[-1.12,.42],tofL45:[-.76,.42],tofF:[-.4,.42],tofR45:[-.04,.42],tofR90:[.32,.42],buck:[-1.05,.9],battery:[-.45,.92],cables:[.92,.06]},d=Um,p=32.3,_=.36;d.forEach((v,S)=>v.forEach((M,w)=>{let b=Om[M],g=h[M][0]-(b.min.x+b.max.x)/2,y=h[M][1]-(b.min.z+b.max.z)/2,A=p+S*_+w*.03;s.set(Bt[M].position,{x:g,y:.004-b.min.y,z:y-6.5},f+.05),s.to(Bt[M].position,{z:y,duration:.42,ease:"power3.out"},A)})),s.to(oe,{count:d.length,duration:d.length*_,ease:"none"},p+.12);let m={tofL90:[-.34,.75,0],tofR90:[.34,.75,0],tofL45:[-.24,.75,-.24],tofR45:[.24,.75,-.24],tofF:[0,.75,-.34],motorL:[0,.8,0],motorR:[0,.8,0],wheelL:[-.5,0,0],wheelR:[.5,0,0],battery:[0,.75,.6],buck:[0,1,0],cables:[0,1.35,0],esp:[0,2.05,0],drv:[0,2.05,0],mpu:[0,2.05,0]};t({az:1330,el:20,tx:0,tz:0,ty:1.42,hw:1.3,hh:1.95},36.25,1.1),i({shade:1},36.9,.5),Object.keys(m).forEach((v,S)=>{let[M,w,b]=m[v];s.to(Bt[v].position,{y:w,duration:.7,ease:"power2.inOut"},36.4+S*.02),s.to(Bt[v].position,{x:M,z:b,duration:.8,ease:"power2.inOut"},36.55+S*.02)});for(let v of["tub","skids"])s.fromTo(Bt[v].position,{y:-1.6},{y:0,duration:.8,ease:"power2.out",immediateRender:!1},36.5);for(let[v,S]of[["capL",1],["capR",1],["shield",1.55],["pcb",1.85],["lid",2.7]])s.fromTo(Bt[v].position,{y:S+3},{y:S,duration:.8,ease:"power2.out",immediateRender:!1},36.6);s.fromTo(Bt.hatch.position,{y:0,z:5},{z:1.2,duration:.8,ease:"power2.out",immediateRender:!1},36.6),i({open:1},36.5,.6),[["motorL","motorR"],["capL","capR"],["wheelL","wheelR"],["tofL90","tofL45","tofF","tofR45","tofR90"],["buck"],["cables"],["battery"],["shield"],["pcb","esp","mpu","drv"],["hatch"],["lid"]].forEach((v,S)=>v.forEach(M=>s.to(Bt[M].position,{x:0,y:0,z:0,duration:.5,ease:"power2.inOut"},37.7+S*.16))),s.fromTo(Bt.bodyScrews.position,{y:-.7},{y:0,duration:.3,immediateRender:!1},39.45),t({az:1474,el:13,ty:.2,hw:.82,hh:.4},38.7,1.5),i({region:2},innerWidth<800?36.2:38.9,1.2),i({open:0},39.1,.6),s.fromTo(oe,{sweep:-1,sweepOn:0},{sweepOn:1,duration:.2,ease:"sine.out",immediateRender:!1},39.5),s.to(oe,{sweep:1,duration:.8,ease:"sine.inOut"},39.5),s.to(oe,{sweepOn:0,duration:.25,ease:"sine.in"},40.1)}function uA(s){let e=Rn(".leaders"),t=Rn(".leader"),n=Rn(".tip"),i=Rn(".overview-lines"),r=Zi(".panel").map(c=>({el:c,step:+c.dataset.step,balloon:c.querySelector(".balloon"),part:getComputedStyle(c).getPropertyValue("--part")})),o=Object.fromEntries(r.filter(c=>c.balloon).map(c=>[c.step,c.el.querySelector("h3").firstChild.textContent.trim()])),a=Object.keys(Vm).map(c=>{let u=document.createElement("button");u.type="button",u.className="mark",u.textContent=c,u.dataset.go=c,u.setAttribute("aria-label",`Go back to part ${c}: ${o[c]}`),u.style.setProperty("--part",r.find(p=>p.step===+c).part),Rn(".stage").append(u);let f="http://www.w3.org/2000/svg",h=i.appendChild(document.createElementNS(f,"path")),d=i.appendChild(document.createElementNS(f,"circle"));return d.setAttribute("r",3),{k:+c,b:u,path:h,dot:d}}),l=_n.utils.clamp;return{update(c){let u=e.getBoundingClientRect(),f=0;for(let S of r){let M=+S.el.style.opacity||0;if(S.el.classList.toggle("on",M>.5),!S.balloon||M<=0)continue;f=M;let[w,b]=Vm[S.step],[g,y]=s.project(w,b),A=S.balloon.getBoundingClientRect(),T=A.left-u.left+A.width/2,L=A.top-u.top+A.height/2,D=A.width/2,N=innerWidth<800,I=N?T:T+D,B=N?L-D:L,V=N?T:I+28,k=N?B-14:B,O=Math.hypot(V-I,k-B),U=Math.hypot(g-V,y-k);t.setAttribute("d",`M${I} ${B}L${V} ${k}L${g} ${y}`),t.style.strokeDasharray=O+U,t.style.strokeDashoffset=(O+U)*(1-M),t.style.stroke=n.style.fill=S.part,n.setAttribute("cx",g),n.setAttribute("cy",y),n.style.opacity=l(0,1,M*3-2)}t.style.opacity=f?1:0,f||(n.style.opacity=0);let h=c>Hm?l(0,1,1-(c-Hm)/.1):l(0,1,(c-it(hf)-.6)/.25);if(i.style.opacity=h,h<=.02){a.forEach(S=>{S.b.style.visibility="hidden"});return}let[d]=s.size,p=a.map(S=>{let[M,w]=s.project(...sA[S.k]);return{m:S,x:M,y:w}}),_=innerWidth<800?26:innerWidth*.4+26,m=d-(innerWidth<800?26:48),x=(_+m)/2,v=[[],[]];p.sort((S,M)=>S.x-M.x).forEach((S,M)=>v[M<4?0:1].push(S)),v.forEach((S,M)=>{S.sort((A,T)=>A.y-T.y);let w=46,b=u.height*(innerWidth<800?.52:.95)-20;S.forEach((A,T)=>{A.by=Math.max(A.y,T?S[T-1].by+w:26)});for(let A=S.length-1;A>=0;A--)S[A].by=Math.min(S[A].by,A===S.length-1?b:S[A+1].by-w);let g=S.map(A=>A.x),y=M?Math.min(m,Math.max(...g,x)+110):Math.max(_,Math.min(...g,x)-110);for(let{m:A,x:T,y:L,by:D}of S)A.b.style.visibility="visible",A.b.style.opacity=h,A.b.style.transform=`translate(${y}px,${D}px)`,A.path.setAttribute("d",`M${y+(M?-16:16)} ${D}L${y+(M?-30:30)} ${D}L${T} ${L}`),A.dot.setAttribute("cx",T),A.dot.setAttribute("cy",L)})}}}})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
