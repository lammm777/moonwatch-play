// The site may live in a subdirectory. Check only when visible and online.
(()=>{
 if(!/^https?:$/.test(location.protocol))return;
 const current=document.documentElement.dataset.build;
 let checking=false,updating=false;
 async function check(){
  if(checking||updating||document.hidden||!navigator.onLine)return;
  checking=true;
  try{
   const r=await fetch('./version.json?check='+Date.now(),{cache:'no-store'});
   if(!r.ok)return;
   const v=await r.json();
   if(v.game!=='moonwatch-play'||v.build===current||!/^[0-9a-f]{16}$/.test(v.build))return;
   const target=new URL('./',location.href);
   target.searchParams.set('build',v.build);
   if(new URL(location.href).searchParams.get('build')===v.build)return;
   const html=await fetch(target,{cache:'no-store'});
   if(!html.ok||!(await html.text()).includes('data-build="'+v.build+'"'))return;
   updating=true;
   try{window.gamePause?.()}catch{}
   location.replace(target.href)
  }catch{}finally{checking=false}
 }
 setInterval(check,60000);
 document.addEventListener('visibilitychange',check);
 window.addEventListener('online',check);
 check()
})();
