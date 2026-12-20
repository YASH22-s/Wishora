import {CardData,FONTS,LAYOUTS,TEMPLATES} from './data'
export const LIMITS={name:30,msg:280} // keeps links short enough for WhatsApp/Telegram (~600 chars)
const clean=(s:unknown,n:number)=>typeof s==='string'?s.replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n):''
export function encode(d:CardData){const b=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(d))));return b.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
export function decode(s:string):CardData|null{try{
 const j=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))
 if(!TEMPLATES.some(t=>t.id===j.tid))return null
 return{tid:j.tid,from:clean(j.from,LIMITS.name),to:clean(j.to,LIMITS.name),msg:clean(j.msg,LIMITS.msg),
  font:FONTS.includes(j.font)?j.font:undefined,color:/^#[0-9a-f]{6}$/i.test(j.color)?j.color:undefined,layout:LAYOUTS.includes(j.layout)?j.layout:undefined}
}catch{return null}}
export const linkFor=(d:CardData)=>`${location.origin}/c/${encode(d)}`
