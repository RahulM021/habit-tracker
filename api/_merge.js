// Combines two copies of the habit data (for example phone and laptop).
// The newest change wins for each habit's details and for each day's dot.
// The same function is copied into index.html, so keep the two in step.

export function mergeState(a,b){
  a=a||{};b=b||{};
  const wiped=Math.max(+a.wiped||0,+b.wiped||0);
  const out={habits:{},deleted:{},settings:{}};
  if(wiped)out.wiped=wiped;
  const da=a.deleted||{},db=b.deleted||{};
  for(const id of new Set([...Object.keys(da),...Object.keys(db)])){const t=Math.max(+da[id]||0,+db[id]||0);if(t>wiped)out.deleted[id]=t}
  const ha=a.habits||{},hb=b.habits||{};
  for(const id of new Set([...Object.keys(ha),...Object.keys(hb)])){
    const x=ha[id],y=hb[id];let h;
    if(x&&y){
      h={...((+y.mt||0)>(+x.mt||0)?y:x),log:{},lt:{}};
      const xl=x.log||{},yl=y.log||{},xt=x.lt||{},yt=y.lt||{};
      for(const k of new Set([...Object.keys(xl),...Object.keys(yl),...Object.keys(xt),...Object.keys(yt)])){
        const tx=+xt[k]||0,ty=+yt[k]||0;
        const useY=ty>tx||(ty===tx&&!(k in xl)&&(k in yl));
        const L=useY?yl:xl,T=useY?yt:xt;
        if(k in L)h.log[k]=L[k];
        if(T[k])h.lt[k]=+T[k];
      }
    }else h={...(x||y)};
    const last=Math.max(+h.mt||0,...Object.values(h.lt||{}).map(Number).filter(Number.isFinite),0);
    if(last<=wiped)continue;
    if(out.deleted[id]&&out.deleted[id]>=last)continue;
    out.habits[id]=h;
  }
  const sa=a.settings||{},sb=b.settings||{},st=(+sb.st||0)>(+sa.st||0)?sb:sa;
  out.settings=(+st.st||0)>wiped?{...st}:{};
  return out;
}

export function cleanState(x){
  const o={habits:{},deleted:{},settings:{}};
  if(!x||typeof x!=='object')return o;
  if(Number.isFinite(+x.wiped)&&+x.wiped>0)o.wiped=+x.wiped;
  const ok=id=>/^h[a-z0-9]{4,40}$/.test(id);
  const hs=x.habits&&typeof x.habits==='object'?x.habits:{};
  for(const id of Object.keys(hs).slice(0,300)){const h=hs[id];if(ok(id)&&h&&typeof h==='object'&&!Array.isArray(h))o.habits[id]=h}
  const d=x.deleted&&typeof x.deleted==='object'?x.deleted:{};
  for(const id of Object.keys(d).slice(0,1000))if(ok(id)&&Number.isFinite(+d[id]))o.deleted[id]=+d[id];
  const s=x.settings;
  if(s&&typeof s==='object')o.settings={name:String(s.name||'').slice(0,30),weekStart:[0,1,6].includes(+s.weekStart)?+s.weekStart:1,st:+s.st||0};
  return o;
}
