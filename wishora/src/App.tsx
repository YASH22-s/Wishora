import {useEffect,useRef,useState,lazy,Suspense} from 'react'
import {Routes,Route,Link,NavLink,useParams,useNavigate,useLocation} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Menu,X,Download,Copy,Share2,Send,MessageCircle,RotateCcw,Sparkles,ImagePlus} from 'lucide-react'
import {Card,Scaled} from './Card'
import {OCCASIONS,TEMPLATES,FONTS,LAYOUTS,DEFMSG,WISHES,CardData} from './data'
import {LIMITS,decode,linkFor} from './share'
import {track,trackSession} from './track'
const Admin=lazy(()=>import('./Admin'))
const EMAIL=import.meta.env.VITE_CONTACT_EMAIL as string|undefined
const ADS=import.meta.env.VITE_ADSENSE_CLIENT as string|undefined
const NAV:[string,string][]=[['/','Home'],['/explore','Explore'],['/occasions','Occasions'],['/wishes','Wishes'],['/create','Create Card'],['/page/about','About'],['/page/contact','Contact']]
function useSEO(title:string,desc:string){useEffect(()=>{document.title=`${title} | Wishora`
 let m=document.querySelector('meta[name=description]');m&&m.setAttribute('content',desc)
 let l=document.querySelector('link[rel=canonical]') as HTMLLinkElement;if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l)};l.href=location.href.split('#')[0]},[title,desc])}
const useScale=(max=1)=>{const[w,s]=useState(innerWidth);useEffect(()=>{const f=()=>s(innerWidth);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);return Math.min(max,(w-32)/600)}
// Renders nothing until a real publisher ID is configured. Never placed near controls.
const AdSlot=()=>{useEffect(()=>{if(!ADS)return;const w=window as any;if(!document.getElementById('adsjs')){const x=document.createElement('script');x.id='adsjs';x.async=true;x.crossOrigin='anonymous';x.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS}`;document.head.appendChild(x)};try{(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch{}},[]);return ADS?<div className="my-8 text-center" aria-label="Advertisement"><ins className="adsbygoogle" style={{display:'block'}} data-ad-client={ADS} data-ad-format="auto"/></div>:null}
const Btn=({cls='',...p}:any)=><button {...p} className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition hover:-translate-y-0.5 ${cls}`}/>
const tpl=(id:string)=>TEMPLATES.find(t=>t.id===id)||TEMPLATES[0]
function Preview({id}:{id:string}){const t=tpl(id);return <Link to={`/create/${t.id}`} className="group block" aria-label={`Use ${t.name}`}><div className="overflow-hidden rounded-xl shadow-lg ring-1 ring-black/10 transition group-hover:-translate-y-1 group-hover:shadow-2xl w-fit"><Scaled s={0.4}><Card t={t} d={{tid:id,from:'You',to:'Friend',msg:DEFMSG}}/></Scaled></div><p className="mt-2 font-semibold">{t.name}</p></Link>}
function Layout({children}:any){const[o,setO]=useState(false);const loc=useLocation();useEffect(()=>{trackSession();if(!loc.pathname.startsWith('/admin'))track('pv',loc.pathname.startsWith('/c/')?'/c/*':loc.pathname)},[loc.pathname])
 return <div className="min-h-screen flex flex-col"><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
 <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur border-b border-plum/10"><nav className="mx-auto max-w-6xl flex items-center justify-between px-4 h-16">
  <Link to="/" className="font-display text-2xl font-extrabold text-plum">Wishora<span className="text-coral">.</span></Link>
  <ul className="hidden md:flex gap-6 font-medium">{NAV.map(([p,n])=><li key={p}><NavLink to={p} end className={({isActive})=>isActive?'text-coral':'hover:text-coral'}>{n}</NavLink></li>)}</ul>
  <button className="md:hidden p-2" aria-label="Menu" onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></nav>
  {o&&<ul className="md:hidden px-4 pb-4 grid gap-3 font-medium">{NAV.map(([p,n])=><li key={p}><Link to={p} onClick={()=>setO(false)}>{n}</Link></li>)}</ul>}</header>
 <main id="main" className="flex-1"><motion.div key={loc.pathname} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>{children}</motion.div></main>
 <footer className="bg-ink text-white/80 mt-16"><div className="mx-auto max-w-6xl px-4 py-10 grid gap-6 sm:grid-cols-3"><div><p className="font-display text-2xl text-white">Wishora</p><p>Make Every Wish Personal.</p></div>
  <div><p className="text-white mb-2">Explore</p>{NAV.slice(1,4).map(([p,n])=><Link key={p} to={p} className="block">{n}</Link>)}</div>
  <div><p className="text-white mb-2">Legal</p>{['privacy','terms','disclaimer','faq'].map(s=><Link key={s} to={`/page/${s}`} className="block capitalize">{s}</Link>)}</div></div><p className="mx-auto max-w-6xl px-4 pb-8 text-sm text-white/70">© Wishora. Made with ♥ by Yash.</p></footer></div>}
function Home(){useSEO('Make Every Wish Personal','Create free personalized greeting cards and invitations and share them with a link. No sign-up.')
 const nav=useNavigate()
 return <>
 <section className="mx-auto max-w-6xl px-4 pt-12 grid md:grid-cols-2 gap-10 items-center">
  <div><h1 className="font-display text-5xl md:text-7xl font-extrabold text-plum leading-[1.02]">Make every wish personal.</h1>
   <p className="mt-5 text-lg max-w-md">Pick a design, add your words, and send a card with a link that opens right in their browser. No account, no email, no cost.</p>
   <div className="mt-7 flex flex-wrap gap-3"><Btn cls="bg-coral text-white shadow-lg" onClick={()=>nav('/create')}><Sparkles size={18}/>Create Your Card</Btn><Btn cls="border-2 border-plum text-plum" onClick={()=>nav('/explore')}>Browse templates</Btn></div></div>
  <motion.div animate={{rotate:[-2,2,-2],y:[0,-8,0]}} transition={{repeat:Infinity,duration:7}} className="justify-self-center rounded-2xl shadow-2xl overflow-hidden"><Scaled s={Math.min(.6,useScale(.6))}><Card t={tpl('xmas-snow')} d={{tid:'xmas-snow',from:'Yash',to:'Rahul',msg:'Merry Christmas! Wishing you a season full of light.'}}/></Scaled></motion.div></section>
 <Section title="Explore occasions"><div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">{OCCASIONS.slice(0,12).map(([s,n,e])=><Link key={s} to={`/occasion/${s}`} className="rounded-2xl bg-white p-4 text-center shadow hover:shadow-lg"><div className="text-3xl">{e}</div><div className="font-medium">{n}</div></Link>)}</div></Section>
 <Section title="Trending templates"><div className="flex flex-wrap gap-6">{['xmas-snow','bday-pop','ny-gold','wed-ivory','diwali-glow'].map(i=><Preview key={i} id={i}/>)}</div></Section>
 <Section title="How it works"><ol className="grid sm:grid-cols-3 gap-4">{['Choose a template and write your message.','Watch the card update live, then copy your link or download a PNG.','Your friend opens it, sees your card and can make one back.'].map((s,i)=><li key={i} className="rounded-2xl bg-white p-5 shadow"><b className="text-coral text-xl">{i+1}.</b> {s}</li>)}</ol></Section>
 <Section title="Questions"><Faq/></Section></>}
const Section=({title,children}:any)=><section className="mx-auto max-w-6xl px-4 mt-14"><h2 className="font-display text-3xl font-bold mb-5">{title}</h2>{children}</section>
const FAQS=[['Do I need an account?','No. Everything works without sign-up.'],['How does the share link work?','Your card text is encoded inside the link itself. Nothing is stored on a server.'],['Are there limits?',`Names are limited to ${LIMITS.name} characters and messages to ${LIMITS.msg}. Photos are not included in links; they only appear in your downloaded PNG.`],['Is it free?','Yes.']]
const Faq=()=><div className="grid gap-2">{FAQS.map(([q,a])=><details key={q} className="rounded-xl bg-white p-4 shadow"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}</div>
function Gallery({occ}:{occ?:string}){const[q,setQ]=useState('');const[f,setF]=useState(occ||'all');const o=OCCASIONS.find(x=>x[0]===occ)
 useSEO(o?`${o[1]} Cards`:'Explore Templates',o?`${o[3]} Create and share free ${o[1]} cards.`:'Browse greeting card and invitation templates.')
 const list=TEMPLATES.filter(t=>(f==='all'||t.occ===f)&&(t.name+t.title+t.occ).toLowerCase().includes(q.toLowerCase()))
 return <div className="mx-auto max-w-6xl px-4 pt-10"><h1 className="font-display text-4xl font-extrabold text-plum">{o?`${o[2]} ${o[1]} cards`:'Explore templates'}</h1>{o&&<p className="mt-2">{o[3]}</p>}
  <div className="mt-6 flex flex-wrap gap-2 items-center"><input aria-label="Search templates" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search templates" className="rounded-full border px-4 py-2"/>
   <select aria-label="Filter by occasion" value={f} onChange={e=>setF(e.target.value)} className="rounded-full border px-4 py-2"><option value="all">All occasions</option>{OCCASIONS.map(([s,n])=><option key={s} value={s}>{n}</option>)}</select></div>
  <div className="mt-8 flex flex-wrap gap-6">{list.map(t=><Preview key={t.id} id={t.id}/>)}</div>
  {list.length===0&&<p className="mt-8">No templates match yet. <Link to="/create" className="underline text-coral">Start from any design</Link>.</p>}<AdSlot/></div>}
const OccGallery=()=>{const{slug}=useParams();return OCCASIONS.some(o=>o[0]===slug)?<Gallery key={slug} occ={slug}/>:<NotFound/>}
const Occasions=()=>{useSEO('Occasions','Every celebration, from birthdays to Diwali.');return <div className="mx-auto max-w-6xl px-4 pt-10"><h1 className="font-display text-4xl font-extrabold text-plum">Occasions</h1><div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-4">{OCCASIONS.map(([s,n,e,b])=><Link key={s} to={`/occasion/${s}`} className="rounded-2xl bg-white p-5 shadow hover:shadow-lg"><div className="text-3xl">{e}</div><b>{n}</b><p className="text-sm">{b}</p></Link>)}</div></div>}
function Create(){useSEO('Create Your Card','Write your message, customise the design and share a unique link.')
 const{tid}=useParams();const nav=useNavigate();const t0=tpl(tid||'');const init={tid:t0.id,from:'',to:'',msg:(useLocation().state as any)?.msg||DEFMSG}
 const[d,setD]=useState<CardData>(init);const[photo,setPhoto]=useState<string>();const[busy,setBusy]=useState(false);const[note,setNote]=useState('')
 useEffect(()=>{track('tpl',d.tid)},[d.tid]);const[boom,setBoom]=useState(0);const ref=useRef<HTMLDivElement>(null);const s=useScale(.9);const t=tpl(d.tid);const set=(k:string,v:any)=>setD(p=>({...p,[k]:v}))
 const link=linkFor(d);const text=`${d.from||'Someone'} made a card for ${d.to||'you'}`
 const flash=(m:string)=>{setNote(m);setTimeout(()=>setNote(''),2500)}
 const dl=async()=>{if(!ref.current)return;setBusy(true);try{const{toPng}=await import('html-to-image');const u=await toPng(ref.current,{pixelRatio:3,cacheBust:true,style:{transform:'none'}});track('dl',t.id);const a=document.createElement('a');a.href=u;a.download=`wishora-${t.id}.png`;a.click()}catch{flash('Download failed. Try again.')}setBusy(false)}
 const up=(e:any)=>{const f=e.target.files?.[0];if(!f)return;if(!f.type.startsWith('image/')||f.size>8e6){flash('Choose an image under 8 MB.');return};const r=new FileReader();r.onload=()=>setPhoto(r.result as string);r.readAsDataURL(f)}
 const copy=async()=>{try{await navigator.clipboard.writeText(link);track('share','copy');setBoom(b=>b+1);flash('Link copied')}catch{flash('Copy failed. Select the link and copy it.')}}
 const field='w-full rounded-xl border px-3 py-2 bg-white'
 return <div className="mx-auto max-w-6xl px-4 pt-8 grid lg:grid-cols-[auto_1fr] gap-8">{boom>0&&<Confetti key={boom}/>}<div className="justify-self-center"><div className="rounded-2xl overflow-hidden shadow-2xl"><Scaled s={s}><Card ref={ref} t={t} d={d} photo={photo}/></Scaled></div></div>
  <div className="grid gap-4 content-start"><h1 className="font-display text-3xl font-extrabold text-plum">Create your card</h1>
   <label>Template<select className={field} value={d.tid} onChange={e=>{set('tid',e.target.value);nav(`/create/${e.target.value}`,{replace:true})}}>{TEMPLATES.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
   <div className="grid grid-cols-2 gap-3"><label>From<input className={field} maxLength={LIMITS.name} value={d.from} onChange={e=>set('from',e.target.value)}/></label><label>To<input className={field} maxLength={LIMITS.name} value={d.to} onChange={e=>set('to',e.target.value)}/></label></div>
   <label>Message ({d.msg.length}/{LIMITS.msg})<textarea rows={3} className={field} maxLength={LIMITS.msg} value={d.msg} onChange={e=>set('msg',e.target.value)}/></label>
   <div className="grid grid-cols-2 gap-3"><label>Font<select className={field} value={d.font||t.font} onChange={e=>set('font',e.target.value)}>{FONTS.map(f=><option key={f}>{f}</option>)}</select></label>
    <label>Text colour<input type="color" className="w-full h-10 rounded-xl" value={d.color||t.color} onChange={e=>set('color',e.target.value)}/></label></div>
   <div className="flex flex-wrap gap-2" role="group" aria-label="Layout">{LAYOUTS.map(l=><Btn key={l} cls={`capitalize border-2 border-plum ${(d.layout||t.layout)===l?'bg-plum text-white':''}`} onClick={()=>set('layout',l)}>{l}</Btn>)}</div>
   <div className="flex flex-wrap gap-2"><label className="cursor-pointer inline-flex items-center gap-2 rounded-full border-2 border-plum px-5 py-3 font-semibold"><ImagePlus size={18}/>Add photo<input type="file" accept="image/*" className="sr-only" onChange={up}/></label>
    {photo&&<Btn cls="border-2" onClick={()=>setPhoto(undefined)}>Remove photo</Btn>}<Btn cls="border-2" onClick={()=>{setD({...init,tid:d.tid});setPhoto(undefined)}}><RotateCcw size={16}/>Reset</Btn></div>
   <div className="rounded-2xl bg-white p-4 shadow grid gap-3"><input readOnly aria-label="Share link" value={link} onFocus={e=>e.target.select()} className="w-full rounded-xl border px-3 py-2 text-xs"/>
    <div className="flex flex-wrap gap-2"><Btn cls="bg-coral text-white" onClick={copy}><Copy size={16}/>Copy link</Btn>
     <a className="inline-flex items-center gap-2 rounded-full bg-green-600 text-white px-5 py-3 font-semibold" target="_blank" rel="noopener noreferrer" onClick={()=>track('share','whatsapp')} href={`https://wa.me/?text=${encodeURIComponent(text+' '+link)}`}><MessageCircle size={16}/>WhatsApp</a>
     <a className="inline-flex items-center gap-2 rounded-full bg-sky-500 text-white px-5 py-3 font-semibold" target="_blank" rel="noopener noreferrer" onClick={()=>track('share','telegram')} href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`}><Send size={16}/>Telegram</a>
     {'share' in navigator&&<Btn cls="border-2 border-plum" onClick={()=>{track('share','native');navigator.share({title:'Wishora',text,url:link}).catch(()=>{})}}><Share2 size={16}/>Share</Btn>}
     <Link className="inline-flex items-center rounded-full border-2 px-5 py-3 font-semibold" to={`/c/${link.split('/c/')[1]}`}>Preview as recipient</Link>
     <Btn cls="bg-plum text-white" disabled={busy} onClick={dl}><Download size={16}/>{busy?'Rendering…':'Download PNG'}</Btn></div>
    <p role="status" className="text-sm h-5">{note}</p></div></div></div>}
function View(){const{data}=useParams();const d=decode(data||'');const nav=useNavigate();useEffect(()=>{if(d)track('view',d.tid)},[data]);const s=useScale(.9);useSEO('A card for you','Someone made you a personalized card on Wishora.')
 if(!d)return <NotFound msg="This card link is invalid or incomplete. Ask the sender to share it again."/>
 return <div className="mx-auto max-w-xl px-4 pt-8 grid gap-6 justify-items-center"><Confetti/><motion.div initial={{scale:.9,opacity:0,rotate:-3}} animate={{scale:1,opacity:1,rotate:0}} className="rounded-2xl overflow-hidden shadow-2xl"><Scaled s={s}><Card t={tpl(d.tid)} d={d}/></Scaled></motion.div>
  <Btn cls="bg-coral text-white text-lg shadow-lg" onClick={()=>{track('cta','create_own');nav(`/create/${d.tid}`)}}><Sparkles size={18}/>Create Your Own Card</Btn></div>}
const NotFound=({msg='That page does not exist.'}:{msg?:string})=><div className="mx-auto max-w-xl px-4 pt-20 text-center"><h1 className="font-display text-4xl font-extrabold text-plum">Nothing here</h1><p className="mt-3">{msg}</p><Link to="/create" className="mt-6 inline-block rounded-full bg-coral text-white px-6 py-3 font-semibold">Create a card</Link></div>
const PAGES:Record<string,[string,string[]]>={
about:['About Wishora',['Wishora was created by Yash. It helps anyone create a personal greeting card or invitation and share it with a link. No account is needed.','Cards are built in your browser. Nothing you type is stored on our servers.']],
contact:['Contact',[EMAIL?`Email us at ${EMAIL}.`:'Contact details have not been configured yet. Set VITE_CONTACT_EMAIL when deploying.']],
privacy:['Privacy Policy',['Wishora does not require registration and has no database. Card text lives inside the share link you create; anyone with the link can read it.','Photos stay on your device and are never uploaded.','Wishora counts visits with anonymous totals only: page, country, device type, referring site and which templates are used. This does not use cookies and does not store your name, message or IP address.','If advertising is enabled later, ad providers may use cookies. This policy must be updated before that happens.','This is an initial template. Have it reviewed against the laws that apply to you before launch.']],
terms:['Terms and Conditions',['Use Wishora for lawful, respectful messages. You are responsible for the content you create and share.','The service is provided as is, without warranties.','This is an initial template. Have it reviewed before launch.']],
disclaimer:['Disclaimer',['Share links contain your card text. Do not include private or sensitive information.','Cards may look slightly different across devices depending on installed fonts and browsers.']],
faq:['FAQ',[]]}
function Info(){const{slug}=useParams();const p=PAGES[slug||''];useSEO(p?p[0]:'Not found',p?p[1][0]||'Frequently asked questions':'');if(!p)return <NotFound/>
 return <div className="mx-auto max-w-2xl px-4 pt-10"><h1 className="font-display text-4xl font-extrabold text-plum mb-5">{p[0]}</h1>{slug==='faq'?<Faq/>:p[1].map((x,i)=><p key={i} className="mb-4 leading-relaxed">{x}</p>)}<AdSlot/></div>}
const Confetti=()=>{const[on,set]=useState(true);useEffect(()=>{const t=setTimeout(()=>set(false),3500);return()=>clearTimeout(t)},[]);return on?<div aria-hidden="true" className="confetti">{Array.from({length:36},(_,i)=><i key={i} style={{left:`${(i*29)%100}%`,background:['#ff6a4d','#4b1d6e','#ffd166','#06d6a0','#118ab2'][i%5],animationDelay:`${(i%9)*.12}s`,animationDuration:`${2+(i%5)*.4}s`}}/>)}</div>:null}
function Wishes(){const{slug}=useParams();const nav=useNavigate();const cur=slug&&WISHES[slug]?slug:'birthday';const o=OCCASIONS.find(x=>x[0]===cur)!
 useSEO(`${o[1]} Wishes and Messages`,`Ready-made ${o[1]} wishes to copy or turn into a personalised card.`);const tid=(TEMPLATES.find(t=>t.occ===cur)||TEMPLATES[0]).id
 return <div className="mx-auto max-w-4xl px-4 pt-10"><h1 className="font-display text-4xl font-extrabold text-plum">{o[2]} {o[1]} wishes</h1>
  <div className="mt-5 flex flex-wrap gap-2">{OCCASIONS.map(([s,n])=><Link key={s} to={`/wishes/${s}`} className={`rounded-full border px-4 py-2 text-sm ${s===cur?'bg-plum text-white':'bg-white'}`}>{n}</Link>)}</div>
  <ul className="mt-6 grid gap-4">{WISHES[cur].split('|').map(w=><li key={w} className="rounded-2xl bg-white p-5 shadow"><p className="text-lg">{w}</p><div className="mt-3 flex flex-wrap gap-2"><Btn cls="bg-coral text-white" onClick={()=>nav(`/create/${tid}`,{state:{msg:w}})}>Make a card with this</Btn><Btn cls="border-2" onClick={()=>navigator.clipboard.writeText(w).catch(()=>{})}>Copy</Btn></div></li>)}</ul><AdSlot/></div>}
export default function App(){return <Layout><Suspense fallback={<p className="p-10">Loading…</p>}><Routes>
 <Route path="/" element={<Home/>}/><Route path="/explore" element={<Gallery/>}/><Route path="/occasions" element={<Occasions/>}/><Route path="/occasion/:slug" element={<OccGallery/>}/>
 <Route path="/wishes" element={<Wishes/>}/><Route path="/wishes/:slug" element={<Wishes/>}/><Route path="/admin" element={<Admin/>}/><Route path="/create" element={<Create/>}/><Route path="/create/:tid" element={<Create/>}/><Route path="/c/:data" element={<View/>}/><Route path="/page/:slug" element={<Info/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></Layout>}
