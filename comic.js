// Local original comic assets and presentation helpers. No API, no generated story content.
const COMIC_WORLD_COUNT=12;
const COMIC_SYMBOLS=['🌾🐜','🎒📚','🧸📚','🌱💧','🧩🖍️','🎒🧭','🎹🎵','🏠🧺','🌰🐿️','⏰📋','🛠️📐','📚🤝'];
const COMIC_CUES=['📍','💭','➡','💬','📖','🔁','🌱','📝'];
let visualMotion=true,visualSceneKey=null;
try{visualMotion=localStorage.getItem('diligence12_motion')!=='off'}catch{}
function comicArt(world,kind='panel',label=''){
 const i=Number.isInteger(Number(world))&&Number(world)>=0&&Number(world)<COMIC_WORLD_COUNT?Number(world):0;
 return '<div class="comic-art comic-'+kind+' art-'+i+'" role="img" aria-label="'+esc(label||WORLDS[i][0]+'情境世界示意插圖')+'"><span class="comic-fallback" aria-hidden="true">'+COMIC_SYMBOLS[i]+'</span></div>';
}
function comicProfile(world,name){return '<div class="comic-profile">'+comicArt(world,'avatar')+'<span>'+esc(name)+'</span></div>'}
function comicBubble(world,name,text,kind='story'){return '<div class="comic-bubble '+kind+'">'+comicProfile(world,name)+'<div class="comic-bubble-text">'+esc(text)+'</div></div>'}
function comicPanel(world,speaker,text,stage=0,caption=''){
 return '<div class="comic-panel comic-animate"><div class="comic-scene-art">'+comicArt(world,'panel')+'<span class="comic-cue" aria-hidden="true">'+(COMIC_CUES[stage]||'✦')+'</span></div><div class="comic-panel-content">'+(caption?'<span class="comic-caption">'+esc(caption)+'</span>':'')+comicBubble(world,speaker,text)+'</div></div>';
}
function comicFlow(label,choice,effect,tone='blue',num=''){return '<div class="comic-flow tone-'+tone+' comic-animate"><div class="comic-flow-head">'+(num?'<span class="comic-frame-number">'+esc(num)+'</span>':'')+'<b>'+esc(label)+'</b></div><div class="comic-action"><span class="comic-caption">行動</span><p>'+esc(choice||'尚未選擇')+'</p></div><div class="comic-flow-arrow" aria-hidden="true">↓</div><div class="comic-effect"><span class="comic-caption">可能後果</span><p>'+esc(effect)+'</p></div></div>'}
function comicQuestion(q){return '<div class="comic-question comic-animate"><span class="comic-question-mark" aria-hidden="true">?</span><h3 class="question">'+esc(q)+'</h3></div>'}
function comicSmallBanner(world,label){return '<div class="comic-small-banner">'+comicArt(world,'thumbnail')+'<div><b>'+esc(label)+'</b></div></div>'}
function comicHero(world){return '<div class="comic-cover comic-animate">'+comicArt(world,'cover')+'<div class="comic-cover-label">'+esc(WORLDS[world]?.[0]||WORLDS[0][0])+'</div></div>'}
function syncComicMotion(key){
 const app=document.getElementById('app'), b=document.getElementById('motionButton');
 if(app){let c=String(app.className||'').replace(/\b(?:motion-ready|motion-off)\b/g,'').trim();app.className=c+(visualMotion&&key!==visualSceneKey?' motion-ready':!visualMotion?' motion-off':'');visualSceneKey=key}
 if(b){b.textContent=visualMotion?'動畫：開':'動畫：關';b.className='motion-toggle';b.setAttribute?.('aria-pressed',String(visualMotion));b.setAttribute?.('title','切換動畫效果，不影響答案或教學進度')}
}
function toggleComicMotion(){visualMotion=!visualMotion;try{localStorage.setItem('diligence12_motion',visualMotion?'on':'off')}catch{};visualSceneKey=null;syncComicMotion('toggle')}
function replayComic(){if(!visualMotion){toggleComicMotion();return}const app=document.getElementById('app');if(app){let c=String(app.className||'').replace(/\bmotion-ready\b/g,'').trim();app.className=c;void app.offsetWidth;app.className=c+' motion-ready'}}
