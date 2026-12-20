// Anonymous, cookie-free counters. Never stores names, messages, IPs or card links.
export const track=(e:string,k:string)=>{try{if(localStorage.getItem('wx_admin'))return
 const b=new Blob([JSON.stringify({e,k})],{type:'application/json'})
 if(navigator.sendBeacon)navigator.sendBeacon('/api/track',b);else fetch('/api/track',{method:'POST',body:b,keepalive:true})}catch{}}
export const trackSession=()=>{try{if(sessionStorage.getItem('wx_s'))return;sessionStorage.setItem('wx_s','1')
 track('ses','all');track('dev',innerWidth<768?'mobile':'desktop')
 if(document.referrer){const h=new URL(document.referrer).hostname;if(h&&h!==location.hostname)track('ref',h)}}catch{}}
