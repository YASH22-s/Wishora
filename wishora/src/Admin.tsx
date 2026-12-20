import {useEffect,useState} from 'react'
import {Eye,Users,Share2,Download,Sparkles,LogOut} from 'lucide-react'
import {TEMPLATES} from './data'
type Row={day:string;e:string;k:string;c:number}
const nm=(k:string)=>TEMPLATES.find(t=>t.id===k)?.name||k
export default function Admin(){
 const[tok,setTok]=useState(sessionStorage.getItem('wx_t')||'');const[em,setEm]=useState('');const[pw,setPw]=useState('');const[err,setErr]=useState('')
 const[rows,setRows]=useState<Row[]>([]);const[days,setDays]=useState(30);const[rpm,setRpm]=useState(1);const[busy,setBusy]=useState(false)
 useEffect(()=>{document.title='Admin | Wishora';const m=document.createElement('meta');m.name='robots';m.content='noindex,nofollow';document.head.appendChild(m);return()=>m.remove()},[])
 const out=()=>{sessionStorage.removeItem('wx_t');setTok('')}
 const login=async(e:any)=>{e.preventDefault();setErr('');setBusy(true)
  try{const r=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:em,password:pw})});if(!r.ok)throw new Error(String(r.status));const j=await r.json()
   sessionStorage.setItem('wx_t',j.token);localStorage.setItem('wx_admin','1');setPw('');setTok(j.token)}
  catch(x:any){setErr(x.message==='500'?'Admin is not set up yet. Add ADMIN_EMAIL and ADMIN_PASSWORD in Cloudflare.':'Wrong email or password.')}setBusy(false)}
 useEffect(()=>{if(!tok)return;fetch(`/api/stats?days=${days}`,{headers:{authorization:`Bearer ${tok}`}}).then(r=>{if(r.status===401){out();throw 0};return r.json()}).then(j=>setRows(j.rows||[])).catch(()=>{})},[tok,days])
 const sum=(e:string)=>rows.filter(r=>r.e===e).reduce((a,r)=>a+r.c,0)
 const top=(e:string)=>{const m:Record<string,number>={};rows.filter(r=>r.e===e).forEach(r=>m[r.k]=(m[r.k]||0)+r.c);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,6)}
 const daily=()=>{const o:Record<string,number>={};for(let i=days-1;i>=0;i--)o[new Date(Date.now()-i*864e5).toISOString().slice(0,10)]=0;rows.filter(r=>r.e==='pv').forEach(r=>{if(r.day in o)o[r.day]+=r.c});return Object.values(o)}
 const field='w-full rounded-xl border px-3 py-2 bg-white'
 if(!tok)return <form onSubmit={login} className="mx-auto max-w-sm px-4 pt-16 grid gap-4"><h1 className="font-display text-3xl font-extrabold text-plum">Owner login</h1>
  <label>Email<input className={field} type="email" autoComplete="username" value={em} onChange={e=>setEm(e.target.value)} required/></label>
  <label>Password<input className={field} type="password" autoComplete="current-password" value={pw} onChange={e=>setPw(e.target.value)} required/></label>
  <button disabled={busy} className="rounded-full bg-coral text-white font-semibold py-3">{busy?'Checking…':'Log in'}</button><p role="alert" className="text-sm text-red-700">{err}</p></form>
 const d=daily(),mx=Math.max(1,...d),pts=d.map((v,i)=>`${(i/Math.max(1,d.length-1))*600},${150-(v/mx)*140}`).join(' ')
 const views=sum('view'),viral=views?Math.round(sum('cta')/views*100):0
 const K=[[Eye,'Page views',sum('pv')],[Users,'Visits',sum('ses')],[Sparkles,'Cards opened',views],[Share2,'Shares',sum('share')],[Download,'Downloads',sum('dl')]] as any[]
 const L=(t:string,e:string,f=(k:string)=>k)=><section key={t} className="rounded-2xl bg-white p-4 shadow"><h3 className="font-semibold mb-2">{t}</h3>{top(e).length?top(e).map(([k,c])=><div key={k} className="text-sm mb-1"><div className="flex justify-between"><span className="truncate">{f(k)}</span><b>{c}</b></div><div className="h-1.5 rounded bg-plum/10"><div className="h-1.5 rounded bg-coral" style={{width:`${c/top(e)[0][1]*100}%`}}/></div></div>):<p className="text-sm text-ink/60">No data yet</p>}</section>
 return <div className="mx-auto max-w-6xl px-4 pt-8"><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-3xl font-extrabold text-plum">Wishora insights</h1>
  <div className="flex gap-2"><select aria-label="Range" className="rounded-full border px-4 py-2" value={days} onChange={e=>setDays(+e.target.value)}>{[7,30,90].map(n=><option key={n} value={n}>Last {n} days</option>)}</select><button onClick={out} className="inline-flex items-center gap-2 rounded-full border-2 border-plum px-4 py-2 font-semibold"><LogOut size={16}/>Log out</button></div></div>
  <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">{K.map(([I,l,v])=><div key={l} className="rounded-2xl bg-white p-4 shadow"><I size={18} className="text-coral"/><div className="text-3xl font-bold">{v}</div><div className="text-sm">{l}</div></div>)}</div>
  <section className="mt-4 rounded-2xl bg-white p-4 shadow"><h3 className="font-semibold">Page views per day</h3><svg viewBox="0 0 600 160" className="w-full h-40" role="img" aria-label="Daily page views"><polyline fill="none" stroke="#ff6a4d" strokeWidth="3" points={pts}/></svg></section>
  <div className="mt-4 grid md:grid-cols-3 gap-4">{L('Top pages','pv')}{L('Templates started','tpl',nm)}{L('Cards opened by template','view',nm)}{L('Downloads by template','dl',nm)}{L('Share channels','share')}{L('Countries','geo')}{L('Traffic sources','ref')}{L('Devices','dev')}</div>
  <div className="mt-4 grid md:grid-cols-2 gap-4"><section className="rounded-2xl bg-white p-4 shadow"><h3 className="font-semibold">Viral loop</h3><p className="text-4xl font-bold text-coral">{viral}%</p><p className="text-sm">of recipients tapped Create Your Own. Raising this is your cheapest way to grow.</p></section>
   <section className="rounded-2xl bg-white p-4 shadow"><h3 className="font-semibold">Earnings estimate</h3><label className="text-sm">Ad revenue per 1,000 views<input type="number" min={0} step={0.1} value={rpm} onChange={e=>setRpm(+e.target.value)} className="ml-2 w-20 rounded border px-2"/></label><p className="text-4xl font-bold text-coral">{(sum('pv')/1000*rpm).toFixed(2)}</p><p className="text-sm">An estimate only. Your real figure is in AdSense.</p></section></div></div>}
