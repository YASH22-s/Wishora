import {forwardRef} from 'react'
import type {Template,CardData} from './data'
const spots=[[6,4,56],[80,4,48],[4,84,52],[82,86,60],[44,2,34],[46,92,34],[2,44,40],[90,46,40]]
export const Scaled=({s,children}:{s:number;children:any})=><div style={{width:600*s,height:800*s}}><div style={{transform:`scale(${s})`,transformOrigin:'top left',width:600,height:800}}>{children}</div></div>
export const Card=forwardRef<HTMLDivElement,{t:Template;d:CardData;photo?:string}>(({t,d,photo},ref)=>{
 const col=d.color||t.color,L=d.layout||t.layout,D=[...t.deco]
 const ff=`'${d.font||t.font}',serif`
 const pic=photo&&<img src={photo} alt="" style={{width:L==='split'?'100%':190,height:L==='split'?'100%':190,objectFit:'cover',borderRadius:L==='split'?0:'50%',border:L==='split'?0:`6px solid ${col}`}}/>
 const body=<>
  {d.to&&<p style={{fontSize:30,margin:'0 0 10px',opacity:.9}}>Dear {d.to},</p>}
  <h2 style={{fontSize:L==='bold'?88:64,lineHeight:1.05,margin:'6px 0 20px',fontWeight:700}}>{t.title}</h2>
  <p style={{fontSize:28,lineHeight:1.35,margin:0,whiteSpace:'pre-wrap',wordBreak:'break-word'}}>{d.msg}</p>
  {d.from&&<p style={{fontSize:34,marginTop:28}}>With love, {d.from}</p>}</>
 const box:React.CSSProperties={position:'absolute',inset:0,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:L==='bold'?'flex-start':'center',textAlign:L==='bold'?'left':'center',padding:L==='bold'?'90px 70px':'90px 80px',gap:14}
 return <div ref={ref} style={{width:600,height:800,background:t.bg,color:col,fontFamily:ff,position:'relative',overflow:'hidden'}}>
  {L==='bold'&&<span style={{position:'absolute',right:-60,bottom:-80,fontSize:460,opacity:.16}}>{D[0]}</span>}
  {L!=='split'&&spots.map(([x,y,s],i)=><span key={i} style={{position:'absolute',left:`${x}%`,top:`${y}%`,fontSize:s}}>{D[i%D.length]}</span>)}
  {t.snow&&Array.from({length:22},(_,i)=><i key={i} className="flake" style={{left:`${(i*47)%100}%`,animationDelay:`${(i%7)*-1.3}s`,animationDuration:`${6+(i%5)*2}s`,fontSize:10+(i%4)*6}}>❄</i>)}
  {L==='center'&&<div style={{position:'absolute',inset:28,border:`2px solid ${col}`,opacity:.5,borderRadius:10}}/>}
  {L==='frame'&&<div style={{position:'absolute',inset:44,border:`5px double ${col}`,borderRadius:'300px 300px 12px 12px',opacity:.7}}/>}
  {L==='split'?<>
   <div style={{position:'absolute',left:0,right:0,top:0,height:340,display:'flex',alignItems:'center',justifyContent:'center',fontSize:170,background:'rgba(255,255,255,.12)'}}>{pic||D.slice(0,2).join(' ')}</div>
   <div style={{...box,top:340,padding:'30px 70px'}}>{body}</div></>
  :<div style={box}>{pic&&<div style={{marginBottom:10}}>{pic}</div>}{body}</div>}
 </div>})
