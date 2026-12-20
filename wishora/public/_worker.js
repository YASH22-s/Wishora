// Handles only /api/* (see _routes.json). Credentials live in Cloudflare settings, never in this file.
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json','cache-control':'no-store'}})
const enc=new TextEncoder()
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
async function sign(env,txt){const k=await crypto.subtle.importKey('raw',enc.encode((env.SESSION_SECRET||env.ADMIN_PASSWORD||'x')+'wishora'),{name:'HMAC',hash:'SHA-256'},false,['sign']);return b64(await crypto.subtle.sign('HMAC',k,enc.encode(txt)))}
const same=(a,b)=>{a=String(a);b=String(b);let r=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)r|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return r===0}
async function authed(req,env){const[x,s]=(req.headers.get('authorization')||'').replace('Bearer ','').split('.');return !!x&&!!s&&Number(x)>Date.now()&&same(s,await sign(env,x))}
const EV=['pv','ses','dev','ref','tpl','view','cta','share','dl','geo']
export default{async fetch(req,env){const u=new URL(req.url)
 if(u.pathname==='/api/track'&&req.method==='POST'){try{const b=await req.json()
  if(!EV.includes(b.e)||!env.DB)return J({ok:0},400)
  const k=String(b.k||'').replace(/[^\w\-./:*]/g,'').slice(0,60)||'-',day=new Date().toISOString().slice(0,10)
  const st=env.DB.prepare('INSERT INTO ev(day,e,k,c) VALUES(?,?,?,1) ON CONFLICT(day,e,k) DO UPDATE SET c=c+1')
  const ops=[st.bind(day,b.e,k)];if(b.e==='ses')ops.push(st.bind(day,'geo',(req.cf&&req.cf.country)||'??'))
  await env.DB.batch(ops);return J({ok:1})}catch{return J({ok:0},400)}}
 if(u.pathname==='/api/login'&&req.method==='POST'){try{
  if(!env.ADMIN_EMAIL||!env.ADMIN_PASSWORD)return J({error:'not configured'},500)
  const{email,password}=await req.json();await new Promise(r=>setTimeout(r,700))
  const a=same(String(email).trim().toLowerCase(),env.ADMIN_EMAIL.trim().toLowerCase()),p=same(password,env.ADMIN_PASSWORD)
  if(!(a&&p))return J({error:'bad login'},401)
  const exp=String(Date.now()+12*36e5);return J({token:exp+'.'+await sign(env,exp)})}catch{return J({error:'bad request'},400)}}
 if(u.pathname==='/api/stats'){if(!(await authed(req,env)))return J({error:'unauthorised'},401)
  const n=Math.min(365,Math.max(1,+u.searchParams.get('days')||30)),from=new Date(Date.now()-n*864e5).toISOString().slice(0,10)
  const r=await env.DB.prepare('SELECT day,e,k,c FROM ev WHERE day>=? LIMIT 20000').bind(from).all();return J({rows:r.results})}
 if(u.pathname.startsWith('/api/'))return J({error:'not found'},404)
 return env.ASSETS.fetch(req)}}
