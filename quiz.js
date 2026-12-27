import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, isSupabaseConfigured, keyLooksSecret } from "./supabase-config.js";
const $=id=>document.getElementById(id);
const raw=[
["GENERAL KNOWLEDGE","Which country is called the Land of the Rising Sun?","Japan",["China","Thailand","South Korea"],"easy"],
["SCIENCE","Which planet is famous for its rings?","Saturn",["Jupiter","Neptune","Mars"],"easy"],
["GAMING","Which company created Mario?","Nintendo",["Sega","Sony","Capcom"],"easy"],
["MOVIES & TV","What is the cowboy called in Toy Story?","Woody",["Buzz","Rex","Andy"],"easy"],
["SPORTS","How many players from one football team start on the pitch?","11",["10","9","12"],"easy"],
["RIDDLES","What has keys but cannot open locks?","A piano",["A map","A clock","A book"],"easy"],
["TECH","What does CPU stand for?","Central Processing Unit",["Computer Power Utility","Core Program Upload","Central Performance User"],"easy"],
["GENERAL KNOWLEDGE","What is the largest ocean on Earth?","Pacific Ocean",["Atlantic Ocean","Indian Ocean","Arctic Ocean"],"easy"],
["SCIENCE","Which gas do plants absorb for photosynthesis?","Carbon dioxide",["Oxygen","Nitrogen","Hydrogen"],"easy"],
["GAMING","In Minecraft, what is a Nether portal frame made from?","Obsidian",["Bedrock","Granite","Quartz"],"easy"],
["MOVIES & TV","What is the wizard school in Harry Potter called?","Hogwarts",["Nevermore","Narnia Academy","Xavier's School"],"easy"],
["SPORTS","In cricket, a boundary after the ball bounces scores how many runs?","4",["2","3","6"],"easy"],
["RIDDLES","What gets wetter as it dries?","A towel",["A sponge","A cloud","A river"],"easy"],
["GENERAL KNOWLEDGE","What is the capital of Canada?","Ottawa",["Toronto","Vancouver","Montreal"],"medium"],
["SCIENCE","What is the chemical symbol for gold?","Au",["Ag","Gd","Go"],"medium"],
["GAMING","In Pokémon, which type is super effective against Water?","Electric",["Fire","Rock","Ground"],"medium"],
["MOVIES & TV","Which franchise features the Force?","Star Wars",["Star Trek","Dune","Avatar"],"medium"],
["RIDDLES","I speak without a mouth and hear without ears. What am I?","An echo",["A radio","The wind","A shadow"],"medium"],
["TECH","Which language is used to style web pages?","CSS",["HTML","SQL","Python"],"medium"],
["GENERAL KNOWLEDGE","What is the world's smallest independent country by area?","Vatican City",["Monaco","San Marino","Liechtenstein"],"medium"],
["SCIENCE","What is the approximate speed of light in a vacuum?","300,000 km/s",["30,000 km/s","3 million km/s","150,000 km/s"],"medium"],
["GAMING","What is Link's kingdom called in The Legend of Zelda?","Hyrule",["Midgar","Lordran","Tamriel"],"medium"],
["MOVIES & TV","What is Thor's hammer called in Marvel stories?","Mjolnir",["Stormbreaker","Gungnir","Excalibur"],"medium"],
["SPORTS","Which country won the first men's FIFA World Cup in 1930?","Uruguay",["Brazil","Italy","Argentina"],"medium"],
["RIDDLES","What travels around the world while staying in one corner?","A postage stamp",["A compass","A coin","A passport"],"medium"],
["TECH","Which format commonly stores web API data as key-value pairs?","JSON",["JPEG","MP3","CSS"],"medium"],
["SCIENCE","Which particle has a negative electric charge?","Electron",["Proton","Neutron","Photon"],"medium"],
["GENERAL KNOWLEDGE","Which language has the most native speakers worldwide?","Mandarin Chinese",["English","Spanish","Hindi"],"hard"],
["SCIENCE","What is the SI unit of electrical resistance?","Ohm",["Volt","Ampere","Watt"],"medium"],
["GAMING","In chess, which piece can jump over other pieces?","Knight",["Bishop","Rook","Queen"],"medium"],
["SPORTS","What flag signals the end of a Formula 1 race?","Chequered flag",["Yellow flag","Blue flag","Red flag"],"easy"],
["RIDDLES","A farmer has 17 sheep and all but 9 run away. How many remain?","9",["8","17","0"],"medium"],
["SCIENCE","What is the process called when a solid changes directly into a gas?","Sublimation",["Condensation","Deposition","Melting"],"hard"],
["GENERAL KNOWLEDGE","Which continent lies in all four hemispheres?","Africa",["Asia","South America","Europe"],"hard"],
["GAMING","Which studio developed Elden Ring?","FromSoftware",["Capcom","Naughty Dog","CD Projekt Red"],"hard"],
["MOVIES & TV","What is the continent called where King's Landing is located in Game of Thrones?","Westeros",["Essos","Sothoryos","Valyria"],"medium"],
["SPORTS","How many total squares are on a chessboard counting every size?","204",["64","128","256"],"hard"],
["RIDDLES","You overtake the person in second place. What place are you in?","Second",["First","Third","Last"],"medium"],
["TECH","Which protocol encrypts communication to websites?","HTTPS",["FTP","HTTP","SMTP"],"medium"],
["SCIENCE","Which element has atomic number 6?","Carbon",["Oxygen","Nitrogen","Silicon"],"medium"],
["GENERAL KNOWLEDGE","What is the currency of South Korea?","Won",["Yen","Yuan","Baht"],"medium"],
["GAMING","Which game series features Raccoon City?","Resident Evil",["Silent Hill","Fallout","The Last of Us"],"medium"],
["SPORTS","In cricket, what is a batter's score of zero called?","Duck",["Goose","Blank","Maiden"],"easy"],
["SCIENCE","Which cell structure is commonly called the powerhouse of the cell?","Mitochondrion",["Ribosome","Nucleus","Golgi apparatus"],"easy"],
["RIDDLES","If two's company and three's a crowd, what are four and five?","Nine",["A crowd","Forty-five","Two groups"],"easy"],
["TECH","What does RAM provide to a computer while programs run?","Temporary working memory",["Permanent file storage","Internet access","Graphics output only"],"easy"],
["GENERAL KNOWLEDGE","Which sea is defined by ocean currents rather than land boundaries?","Sargasso Sea",["Coral Sea","Baltic Sea","Arabian Sea"],"hard"],
["GAMING","What is the maximum number of players supported in a standard modern Among Us lobby?","15",["10","12","20"],"medium"],
["RIDDLES","What has cities but no houses, forests but no trees and water but no fish?","A map",["A dream","A globe","A painting"],"medium"],
["TECH","Which data structure follows first-in, first-out order?","Queue",["Stack","Tree","Graph"],"hard"],
["SCIENCE","Which planet has a day longer than its year?","Venus",["Mars","Earth","Jupiter"],"hard"]
];
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
let sb=null,channel=null,code="",host=false,mode="solo",pid=crypto.randomUUID(),pname="Player",qs=[],idx=0,score=0,correct=0,tick=null,secs=15,locked=false;
function msg(s){$("homeMsg").textContent=s}
function show(id){["home","roomLobby","arena","finish","miniGamePanel"].forEach(x=>{const e=$(x);if(e)e.hidden=x!==id})}
function setQuestions(){qs=shuffle(raw).slice(0,10).map(q=>({category:q[0],question:q[1],answer:q[2],options:shuffle([q[2],...q[3]]),difficulty:q[4]}));idx=0;score=0;correct=0;round()}
function round(){clearInterval(tick);locked=false; if(mode==="online"){$("roomCodeBadge").hidden=false;$("visibleRoomCode").textContent=code;$("modeLabel").textContent=host?"HOST BATTLE":"FRIEND BATTLE"}else{$("roomCodeBadge").hidden=true;$("modeLabel").textContent="SOLO RUN"}secs=15;let q=qs[idx];$("roundNum").textContent=idx+1;$("timer").textContent=secs;$("category").textContent=q.category;$("questionCount").textContent="QUESTION "+(idx+1)+"/10";$("questionText").textContent=q.question;$("score").textContent=score;$("feedback").textContent="Choose wisely.";$("progressBar").style.width=(idx/10*100)+"%";$("nextBtn").hidden=true;let root=$("answers");root.replaceChildren();q.options.forEach((v,i)=>{let b=document.createElement("button");b.className="answer-option";let span=document.createElement("span");span.className="letter";span.textContent=String.fromCharCode(65+i);b.append(span,document.createTextNode(v));b.onclick=()=>answer(v,b);root.append(b)});show("arena");tick=setInterval(()=>{secs--;$("timer").textContent=secs;if(secs<=0)answer(null,null)},1000);if(mode==="online"&&host)send({type:"question",idx,q:{category:q.category,question:q.question,options:q.options,answer:q.answer}})}
function answer(v,b){if(locked)return;locked=true;clearInterval(tick);let q=qs[idx],ok=v===q.answer;if(ok){let points=100+secs*10;score+=points;correct++;$("feedback").textContent="⚡ Correct! +"+points}else $("feedback").textContent=v===null?"⏱ Time! Answer: "+q.answer:"Not quite! Answer: "+q.answer;[...$("answers").children].forEach(x=>{x.disabled=true;let text=x.textContent.slice(1).trim();if(text===q.answer)x.classList.add("correct");else if(x===b)x.classList.add("wrong")});$("score").textContent=score;$("progressBar").style.width=((idx+1)/10*100)+"%";$("nextBtn").hidden=false;$("nextBtn").textContent=idx===9?"See results →":"Next question →";if(mode==="online")send({type:"answer",pid,name:pname,score,correct,idx})}
function next(){if(!locked)return;if(idx<9){idx++;round()}else finish()}
function finish(){clearInterval(tick);if(mode==="online"&&host)send({type:"finished",pid,name:pname,score});show("finish");$("finalScore").textContent=score;$("correctCount").textContent=correct+"/10";$("finishTitle").textContent=correct>=8?"Quiz Legend!":correct>=5?"Nice run!":"Keep grinding!";$("finishSummary").textContent="You scored "+score+" points and got "+correct+" out of 10 correct.";$("finishMessage").textContent=mode==="online"?"Your score has been shared with the room.":"Play again for a fresh random set."}
function send(payload){if(channel)channel.send({type:"broadcast",event:"quiz",payload})}
// Load the online-only SDK on demand so a CDN failure cannot stop solo games.
let onlineClientLoading=null;
async function ensureOnlineClient(){
 if(sb)return sb;
 if(!isSupabaseConfigured()||keyLooksSecret())return null;
 if(!onlineClientLoading){
  onlineClientLoading=import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/+esm")
   .then(({createClient})=>{sb=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);return sb})
   .catch(()=>null)
   .finally(()=>{onlineClientLoading=null});
 }
 return onlineClientLoading;
}
async function room(c,isHost){if(!(await ensureOnlineClient())){msg("Online battle is unavailable. Solo mode still works.");return}code=c;host=isHost;mode="online";channel=sb.channel("quizbattle:"+c,{config:{broadcast:{self:false}}});channel.on("broadcast",{event:"quiz"},({payload:p})=>{if(p.pid===pid)return;if(p.type==="hello"){$("battleScores").hidden=false;$("battleScores").textContent=p.name+" joined!";$("roomPlayers").textContent=p.name+" has joined the room."; $("startBattleBtn").disabled=!host;$("startBattleBtn").textContent=host?"Start Battle →":"Waiting for host to start…";}
if(p.type==="chat")addChat(p.name,p.text,false);
if(p.type==="start"&&!host){$("roomLobbyMsg").textContent="Host is starting the battle…"}
if(p.type==="question"&&!host){idx=p.idx;qs[idx]={...p.q};locked=false;clearInterval(tick);$("modeLabel").textContent="ROOM "+code;$("roundNum").textContent=idx+1;$("questionCount").textContent="QUESTION "+(idx+1)+"/10";$("category").textContent=p.q.category;$("questionText").textContent=p.q.question;$("feedback").textContent="Choose quickly!";$("timer").textContent="15";$("score").textContent=score;$("nextBtn").hidden=true;let root=$("answers");root.replaceChildren();p.q.options.forEach((v,i)=>{let b=document.createElement("button");b.className="answer-option";let s=document.createElement("span");s.className="letter";s.textContent=String.fromCharCode(65+i);b.append(s,document.createTextNode(v));b.onclick=()=>{if(locked)return;locked=true;clearInterval(tick);let q=qs[idx],ok=v===q.answer;if(ok){let pts=100+15*10;score+=pts;correct++;$("feedback").textContent="⚡ Correct! +"+pts}else $("feedback").textContent="Answer: "+q.answer;[...root.children].forEach(x=>{x.disabled=true;if(x.textContent.slice(1).trim()===q.answer)x.classList.add("correct");else if(x===b)x.classList.add("wrong")});$("score").textContent=score;$("progressBar").style.width=((idx+1)/10*100)+"%";$("nextBtn").hidden=true;$("feedback").textContent += " Waiting for host…";send({type:"answer",pid,name:pname,answer:v,score,correct,idx})};root.append(b)});show("arena")}if(p.type==="answer"&&host){$("battleScores").hidden=false;$("battleScores").textContent=p.name+" scored "+(p.score||0)+" points so far."}if(p.type==="finished"&&!host){show("finish");$("finalScore").textContent=score;$("correctCount").textContent=correct+"/10";$("finishTitle").textContent="Battle complete!";$("finishSummary").textContent="Your score: "+score+" points."; $("finishMessage").textContent="The host has finished the quiz."}});let connected=await new Promise(resolve=>{let settled=false;const done=ok=>{if(!settled){settled=true;clearTimeout(wait);resolve(ok)}};const wait=setTimeout(()=>done(false),10000);channel.subscribe(status=>{if(status==="SUBSCRIBED")done(true);else if(status==="CHANNEL_ERROR"||status==="TIMED_OUT"||status==="CLOSED")done(false)})});if(!connected){msg("Could not connect to Supabase Realtime. Check internet and project Realtime status.");return}send({type:"hello",pid,name:pname});$("lobbyRoomCode").textContent=c;$("roomChatMessages").replaceChildren();$("roomPlayers").textContent=isHost?"Room created. Waiting for your friend to join…":"Connected to room. Waiting for host."; $("startBattleBtn").disabled=true;$("startBattleBtn").textContent=isHost?"Waiting for friend…":"Waiting for host to start…";$("roomLobbyMsg").textContent=isHost?"Share the room code with your friend.":"You joined successfully.";show("roomLobby");msg("");}
$("soloBtn").onclick=()=>{pname=$("playerName").value.trim().slice(0,18)||"Player";mode="solo";setQuestions()};
$("createBtn").onclick=()=>{pname=$("playerName").value.trim().slice(0,18)||"Player";room(randomCode(),true)};
function randomCode(){return Math.random().toString(36).slice(2,7).toUpperCase()}
$("joinBtn").onclick=()=>{pname=$("playerName").value.trim().slice(0,18)||"Player";let c=$("roomInput").value.trim().toUpperCase();if(c.length!==5){msg("Enter the 5-character room code.");return}room(c,false)};
$("startBattleBtn").onclick=()=>{if(!host)return;$("roomLobbyMsg").textContent="Battle started!";send({type:"start",pid,name:pname});setQuestions()};
function addChat(name,textValue,local){const line=document.createElement("div");line.className="room-chat-line";const who=document.createElement("b");who.textContent=name+": ";line.append(who,document.createTextNode(textValue));$("roomChatMessages").append(line);$("roomChatMessages").scrollTop=$("roomChatMessages").scrollHeight;if(local)send({type:"chat",pid,name,text:textValue})}
$("roomChatForm").onsubmit=e=>{e.preventDefault();const input=$("roomChatInput"),value=input.value.trim();if(!value)return;addChat(pname,value,true);input.value=""};
$("copyRoomCode").onclick=async()=>{try{await navigator.clipboard.writeText(code);$("roomLobbyMsg").textContent="Room code copied!"}catch{$("roomLobbyMsg").textContent="Your room code is "+code}};
$("leaveRoomBtn").onclick=()=>{if(channel&&sb)sb.removeChannel(channel);channel=null;mode="solo";host=false;code="";show("home");msg("You left the room.")};
$("nextBtn").onclick=next;$("againBtn").onclick=()=>{mode="solo";if(channel){sb.removeChannel(channel);channel=null}setQuestions()};
if(!isSupabaseConfigured()||keyLooksSecret()){$("createBtn").disabled=true;$("joinBtn").disabled=true;msg("Online mode needs Supabase configured. Solo quiz is ready.")}

// ---- Quick solo mini-games (Quiz Battle multiplayer controls are hidden; Tic-Tac-Toe multiplayer remains on index.html) ----
const miniContent=$("miniGameContent");
let miniSecret=0, miniTries=0, miniStart=0, miniTimer=null, miniSequence=[], miniInput=[], miniRound=0, miniLocked=false;
let arcadeCleanup=null;
const arcadeProfileKey="arcadeWorldsProfileV1";
const arcadeGames={shooter:"Void Striker",runner:"Neon Rush",bricks:"Brick Havoc",zombie:"Undead Outlast"};
const badges=[
 ["score50","⭐ Rising Star","Score 50 in one run"],
 ["score200","💎 High Roller","Score 200 in one run"],
 ["personalbest","🏆 Record Breaker","Set a personal best"],
 ["zombieslayer","🧟 Zombie Slayer","Score 100 in Undead Outlast"],
 ["survivor","🛡️ Survivor","Finish with lives remaining"],
 ["xp500","⚡ XP Master","Earn 500 XP"],
 ["daily1","🎯 Daily Hero","Complete a daily challenge"],
 ["daily3","🔥 Triple Threat","Complete 3 daily challenges"],
 ["allgames","🎮 Arcade Explorer","Set a score in all four games"]
];
const freshProfile=()=>({xp:0,bests:{},achievements:[],daily:{},dailyCount:0});
let volatileProfile=freshProfile(),storageFailed=false;
function getArcadeProfile(){
 if(storageFailed)return volatileProfile;
 try {
  const p=JSON.parse(localStorage.getItem(arcadeProfileKey));
  if(!p||typeof p!=="object")return volatileProfile;
  return {...p,xp:Number.isFinite(p.xp)&&p.xp>=0?p.xp:0,
   bests:Object.fromEntries(Object.keys(arcadeGames).map(k=>[k,Number.isFinite(p.bests?.[k])&&p.bests[k]>=0?p.bests[k]:0])),
   achievements:Array.isArray(p.achievements)?p.achievements.filter(v=>typeof v==="string"):[],
   daily:p.daily&&typeof p.daily==="object"&&!Array.isArray(p.daily)?p.daily:{},
   dailyCount:Number.isSafeInteger(p.dailyCount)&&p.dailyCount>=0?p.dailyCount:0};
 }catch{storageFailed=true;return volatileProfile}
}
function saveArcadeProfile(profile){volatileProfile=profile;try{localStorage.setItem(arcadeProfileKey,JSON.stringify(profile));storageFailed=false}catch{storageFailed=true}}
function showArcadeProfile(){const p=getArcadeProfile();return "XP "+p.xp+" · Badges "+badges.filter(b=>p.achievements.includes(b[0])).length+"/"+badges.length}
function todayChallenge(now=new Date()){
 const date=new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()));
 const day=date.toISOString().slice(0,10);
 const rotation=[["shooter",40],["runner",60],["bricks",60],["zombie",50]];
 const [type,target]=rotation[Math.floor(date.getTime()/86400000)%rotation.length];
 return {day,type,target};
}
function refreshProgress(){
 const p=getArcadeProfile(),daily=todayChallenge(),entry=p.daily[daily.day]||{};
 $("dailyChallengeTitle").textContent=arcadeGames[daily.type]+" · "+daily.target+" points";
 $("dailyChallengeDate").textContent=daily.day+" · Normal difficulty";
 $("dailyChallengeProgress").textContent=entry.done?"✓ Completed today · "+entry.best+" points":"Best today: "+(entry.best||0)+" / "+daily.target+" · Reward: 50 XP";
 $("dailyChallengeMeter").max=daily.target;$("dailyChallengeMeter").value=Math.min(daily.target,entry.best||0);
 $("dailyChallengeBtn").textContent=entry.done?"Replay challenge":"Play daily challenge";
 $("arcadeXp").textContent=p.xp+" XP";
 $("arcadeBadgeCount").textContent=badges.filter(b=>p.achievements.includes(b[0])).length+"/"+badges.length+" badges";
 $("arcadeStorageNote").textContent=storageFailed?"Storage unavailable: progress is temporary.":"Personal progress saved in this browser only. No global leaderboard.";
 $("arcadeBestScores").replaceChildren(...Object.entries(arcadeGames).map(([id,name])=>{
  const row=document.createElement("li"),label=document.createElement("span"),score=document.createElement("strong");
  label.textContent=name;score.textContent=String(p.bests[id]||0);row.append(label,score);return row;
 }));
 $("arcadeBadges").replaceChildren(...badges.map(([id,name,desc])=>{
  const row=document.createElement("li"),label=document.createElement("strong"),details=document.createElement("small"),unlocked=p.achievements.includes(id);
  row.className=unlocked?"unlocked":"locked";label.textContent=(unlocked?"✓ ":"🔒 ")+name;details.textContent=desc;row.append(label,details);return row;
 }));
}
function recordArcadeRun(type,points,lives,challenge){
 const profile=getArcadeProfile(),oldBest=profile.bests[type]||0,previous=new Set(profile.achievements);
 profile.bests[type]=Math.max(oldBest,points);
 let earned=Math.max(5,Math.floor(points/5)),completed=false;
 const unlock=id=>{if(!profile.achievements.includes(id))profile.achievements.push(id)};
 if(points>=50)unlock("score50");if(points>=200)unlock("score200");if(points>oldBest)unlock("personalbest");
 if(type==="zombie"&&points>=100)unlock("zombieslayer");if(lives>0)unlock("survivor");
 if(Object.keys(arcadeGames).every(k=>profile.bests[k]>0))unlock("allgames");
 if(challenge&&challenge.day===todayChallenge().day&&type===challenge.type){
  const prior=profile.daily[challenge.day]||{},best=Math.max(Number(prior.best)||0,points),done=Boolean(prior.done)||best>=challenge.target;
  if(done&&!prior.done){earned+=50;profile.dailyCount++;completed=true}
  profile.daily[challenge.day]={best,done};
  if(profile.dailyCount>=1)unlock("daily1");if(profile.dailyCount>=3)unlock("daily3");
  // Keep the complete history; each daily entry is only a tiny date/score record.
 }
 profile.xp+=earned;if(profile.xp>=500)unlock("xp500");
 saveArcadeProfile(profile);
 return {earned,newBest:points>oldBest,completed,newBadges:badges.filter(b=>!previous.has(b[0])&&profile.achievements.includes(b[0])).map(b=>b[1])};
}
function miniBase(title,status){clearTimeout(miniTimer);$("miniGameTitle").textContent=title;$("miniGameStatus").textContent=status;miniContent.replaceChildren();show("miniGamePanel")}
function miniButton(label,action,cls="btn btn-secondary"){const b=document.createElement("button");b.className=cls;b.type="button";b.textContent=label;b.addEventListener("click",action);return b}
function startMini(type){
 if(type==="reaction"){
  miniBase("SNAP REFLEX","Wait for the green signal, then tap as quickly as possible.");
  const target=miniButton("Wait for green…",()=>{}, "reaction-target");target.disabled=true;miniContent.append(target);
  miniTimer=setTimeout(()=>{target.disabled=false;target.textContent="TAP NOW!";target.dataset.ready="yes";target.classList.add("ready");miniStart=performance.now();target.onclick=()=>{if(target.dataset.ready!=="yes")return;target.dataset.ready="no";const ms=Math.round(performance.now()-miniStart);target.textContent=ms+" ms";$("miniGameStatus").textContent=ms<250?"Lightning fast!":ms<400?"Nice reflexes!":"Try again to beat your time.";miniContent.append(miniButton("Try again",()=>startMini("reaction"),"btn btn-primary"))}},1200+Math.random()*2500);
  target.onclick=()=>{if(!target.disabled&&target.dataset.ready!=="yes"){$("miniGameStatus").textContent="Too early! Try again.";clearTimeout(miniTimer);miniContent.append(miniButton("Retry",()=>startMini("reaction"),"btn btn-primary"))}};
 }else if(type==="number"){
  miniSecret=1+Math.floor(Math.random()*100);miniTries=0;miniBase("CODE CRACKER","I picked a number from 1 to 100. Find it in as few tries as possible.");
  const input=document.createElement("input");input.type="number";input.min="1";input.max="100";input.placeholder="Enter 1–100";input.className="quiz-input";
  const result=document.createElement("p");result.className="quiz-message";
  const guess=miniButton("Guess",()=>{const n=Number(input.value);if(!Number.isInteger(n)||n<1||n>100){result.textContent="Enter a whole number from 1 to 100.";return}miniTries++;if(n===miniSecret){result.textContent="You got it in "+miniTries+" tries!";$("miniGameStatus").textContent="Winner!";guess.disabled=true}else result.textContent=n<miniSecret?"Too low — try higher.":"Too high — try lower.";input.value="";input.focus() },"btn btn-primary");
  miniContent.append(input,guess,result,miniButton("New number",()=>startMini("number")));
 }else if(type==="rps"){
  miniBase("HANDS OF CHAOS","Choose one. First to beat the computer wins this round.");
  const result=document.createElement("p");result.className="quiz-message";let wins=0,losses=0;
  const update=choice=>{const options=["Rock","Paper","Scissors"],bot=options[Math.floor(Math.random()*3)];let outcome=choice===bot?"Draw!":(choice==="Rock"&&bot==="Scissors"||choice==="Paper"&&bot==="Rock"||choice==="Scissors"&&bot==="Paper")?"You win!":"Computer wins!";if(outcome==="You win!")wins++;if(outcome==="Computer wins!")losses++;result.textContent="You: "+choice+" · Computer: "+bot+" — "+outcome+" (You "+wins+" : "+losses+")"};
  const row=document.createElement("div");row.className="mini-choice-row";["Rock ✊","Paper ✋","Scissors ✌️"].forEach(label=>row.append(miniButton(label,()=>update(label.split(" ")[0]))));miniContent.append(row,result,miniButton("Reset score",()=>startMini("rps")));
 }else if(type==="memory"){
  miniRound=0;miniSequence=[];miniInput=[];miniLocked=false;miniBase("ECHO MEMORY","Watch the sequence, then repeat it in the same order.");
  const board=document.createElement("div");board.className="memory-board";
  const status=document.createElement("p");status.className="quiz-message";
  const colors=["CYAN","PINK","LIME","GOLD"];
  const paint=()=>{board.replaceChildren();colors.forEach((c,i)=>{const b=miniButton(c,()=>pick(i),"memory-tile tile-"+i);b.disabled=miniLocked;board.append(b)})};
  const pick=i=>{if(miniLocked)return;miniInput.push(i);if(miniInput[miniInput.length-1]!==miniSequence[miniInput.length-1]){miniLocked=true;status.textContent="Not quite — you reached level "+miniRound+".";miniContent.append(miniButton("Play again",()=>startMini("memory"),"btn btn-primary"));return}if(miniInput.length===miniSequence.length){miniRound++;status.textContent="Great! Level "+miniRound+" — next sequence…";miniLocked=true;miniTimer=setTimeout(nextSeq,650)}};
  const nextSeq=()=>{miniSequence.push(Math.floor(Math.random()*4));miniInput=[];miniLocked=true;paint();let k=0;const flash=()=>{if(k>=miniSequence.length){miniLocked=false;paint();status.textContent="Your turn — repeat "+miniSequence.length+" lights.";return}const tile=board.children[miniSequence[k]];tile.classList.add("flash");miniTimer=setTimeout(()=>{tile.classList.remove("flash");k++;miniTimer=setTimeout(flash,180)},380)};flash()};
  miniContent.append(board,status);nextSeq();
 }
}
document.querySelectorAll("[data-mini]").forEach(b=>b.addEventListener("click",()=>{const type=b.dataset.mini;if(["shooter","runner","bricks","zombie"].includes(type))startArcade(type);else startMini(type)}));
$("miniGameBack").addEventListener("click",()=>{clearTimeout(miniTimer);if(arcadeCleanup){arcadeCleanup();arcadeCleanup=null}cancelAnimationFrame(arcadeLoop);arcadeKeys={};refreshProgress();show("home")});


// Arcade Worlds: VOID STRIKER, NEON RUSH, BRICK HAVOC, UNDEAD OUTLAST
let arcadeLoop=0, arcadeKeys={}, arcadeState=null;
function startArcade(type,challenge=null){
 clearTimeout(miniTimer);
 if(arcadeCleanup){arcadeCleanup();arcadeCleanup=null}
 cancelAnimationFrame(arcadeLoop);arcadeKeys={};
 const titles={shooter:"🚀 VOID STRIKER",runner:"🏃 NEON RUSH",bricks:"🧱 BRICK HAVOC",zombie:"🧟 UNDEAD OUTLAST"};
 miniBase(titles[type]||"Arcade Game","Use keyboard or on-screen controls. Switching apps pauses the game; press Resume to continue.");
 const toolbar=document.createElement("div");toolbar.className="arcade-toolbar";
 const difficulty=document.createElement("select");difficulty.className="quiz-input arcade-difficulty";difficulty.setAttribute("aria-label","Difficulty");
 [["easy","Easy"],["normal","Normal"],["hard","Hard"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;difficulty.append(o)});
 if(challenge){difficulty.value="normal";difficulty.disabled=true}
 let paused=false;const setPaused=(next)=>{if(!running||over)return;paused=next;arcadeKeys={};pauseBtn.textContent=paused?"▶ Resume":"Ⅱ Pause";if(!paused)canvas.focus()};
 const pauseBtn=miniButton("Ⅱ Pause",()=>setPaused(!paused),"btn btn-secondary");
 const profileLine=document.createElement("p");profileLine.className="quiz-message";profileLine.textContent=showArcadeProfile()+(challenge?" · Daily target: "+challenge.target:"");
 toolbar.append(difficulty,pauseBtn);miniContent.append(toolbar,profileLine);
 const canvas=document.createElement("canvas");canvas.className="arcade-canvas";canvas.width=720;canvas.height=420;canvas.tabIndex=0;canvas.setAttribute("aria-label",titles[type]);miniContent.append(canvas);
 const ctx=canvas.getContext("2d");const controls=document.createElement("div");controls.className="arcade-controls";miniContent.append(controls);
 const status=document.createElement("p");status.className="quiz-message";miniContent.append(status);
 const make=(label,key)=>{const b=miniButton(label,()=>{},"btn btn-secondary arcade-key");const down=e=>{if(e)e.preventDefault();if(!paused&&running)arcadeKeys[key]=true};const up=e=>{if(e)e.preventDefault();arcadeKeys[key]=false};b.addEventListener("pointerdown",down);b.addEventListener("pointerup",up);b.addEventListener("pointerleave",up);b.addEventListener("pointercancel",up);b.addEventListener("contextmenu",e=>e.preventDefault());controls.append(b)};
 let running=true,score=0,frame=0,over=false;
 const state={type,player:{x:360,y:350,w:26,h:26,vx:0,vy:0},objects:[],bullets:[],bricks:[],effects:[],score:0,lives:3};
 arcadeState=state;
 if(type==="shooter"){make("◀","left");make("FIRE / ▲","fire");make("▶","right");status.textContent="Move with ← → and fire with Space."}
 if(type==="runner"){make("JUMP / ▲","jump");status.textContent="Press Space or JUMP to hop over blocks."}
 if(type==="bricks"){make("◀","left");make("▶","right");status.textContent="Move the paddle with ← →. Keep the ball alive."}
 if(type==="zombie"){make("◀","left");make("▲","up");make("ATTACK","fire");make("▼","down");make("▶","right");status.textContent="Move with arrows/WASD and press Space to attack."}
 const keyFor=e=>{
  if(e.key==="ArrowLeft"||e.key.toLowerCase()==="a")return "left";
  if(e.key==="ArrowRight"||e.key.toLowerCase()==="d")return "right";
  if(e.key==="ArrowUp"||e.key.toLowerCase()==="w")return "up";
  if(e.key==="ArrowDown"||e.key.toLowerCase()==="s")return "down";
  if(e.key===" "||e.key==="Spacebar")return type==="runner"?"jump":"fire";
  return null;
 };
 const keydown=e=>{const key=keyFor(e);if(key){e.preventDefault();if(!paused&&running)arcadeKeys[key]=true}};
 const keyup=e=>{const key=keyFor(e);if(key){e.preventDefault();arcadeKeys[key]=false}};
 const blur=()=>{arcadeKeys={};if(running&&!over&&!paused)setPaused(true)};
 const visibility=()=>{if(document.hidden)blur()};
 const cleanup=()=>{running=false;cancelAnimationFrame(arcadeLoop);window.removeEventListener("keydown",keydown);window.removeEventListener("keyup",keyup);window.removeEventListener("blur",blur);document.removeEventListener("visibilitychange",visibility);canvas.removeEventListener("keydown",keydown);arcadeKeys={}};
 arcadeCleanup=cleanup;
 canvas.addEventListener("keydown",keydown);window.addEventListener("keydown",keydown);window.addEventListener("keyup",keyup);window.addEventListener("blur",blur);document.addEventListener("visibilitychange",visibility);
 const finish=(message)=>{
  if(over)return;over=true;running=false;pauseBtn.disabled=true;arcadeKeys={};cancelAnimationFrame(arcadeLoop);
  const result=recordArcadeRun(type,state.score,state.lives,challenge);
  profileLine.textContent=showArcadeProfile()+" · +"+result.earned+" XP";
  status.textContent=(message||"Run complete! Score: "+state.score)+" · "+(result.newBest?"NEW HIGH SCORE! ":"")+"+"+result.earned+" XP"+(result.completed?" · DAILY CHALLENGE COMPLETE!":"");
  if(result.newBadges.length){const note=document.createElement("p");note.className="quiz-message";note.textContent="New badges: "+result.newBadges.join(" · ");miniContent.append(note)}
  controls.append(miniButton("Play again ↻",()=>startArcade(type,challenge&&challenge.day===todayChallenge().day?challenge:null),"btn btn-primary"));
  refreshProgress();
 };
 function draw(){
  if(!running)return;if(paused){ctx.clearRect(0,0,720,420);ctx.fillStyle="#080b19";ctx.fillRect(0,0,720,420);ctx.fillStyle="#57f7ff";ctx.font="bold 34px system-ui";ctx.textAlign="center";ctx.fillText("PAUSED",360,205);ctx.font="16px system-ui";ctx.fillText("Press Resume to continue",360,240);ctx.textAlign="left";arcadeLoop=requestAnimationFrame(draw);return}frame++;ctx.clearRect(0,0,720,420);ctx.fillStyle="#080b19";ctx.fillRect(0,0,720,420);
  for(let i=0;i<55;i++){ctx.fillStyle="#ffffff66";ctx.fillRect((i*97+frame*(i%3+1))%720,(i*61)%420,2,2)}
  ctx.fillStyle="#fff";ctx.font="bold 18px system-ui";ctx.fillText("SCORE "+state.score,18,28);ctx.fillText("LIVES "+state.lives,610,28);
  const p=state.player;
  if(type==="shooter"){
   if(arcadeKeys.left)p.x-=5;if(arcadeKeys.right)p.x+=5;p.x=Math.max(18,Math.min(702,p.x));
   if(frame%(difficulty.value==="easy"?48:difficulty.value==="hard"?27:38)===0)state.objects.push({x:20+Math.random()*680,y:45,r:14,v:1.4+Math.random()*1.7});
   if(arcadeKeys.fire&&frame%8===0)state.bullets.push({x:p.x,y:p.y-14});
   state.bullets.forEach(b=>{b.y-=8;ctx.fillStyle="#57f7ff";ctx.fillRect(b.x-3,b.y,6,14)});
   state.objects.forEach(o=>{o.y+=o.v;ctx.fillStyle="#ff4d8d";ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,Math.PI*2);ctx.fill()});
   state.objects=state.objects.filter(o=>{const hit=state.bullets.some(b=>Math.abs(b.x-o.x)<o.r+4&&Math.abs(b.y-o.y)<o.r);if(hit){state.bullets=state.bullets.filter(b=>!(Math.abs(b.x-o.x)<o.r+4&&Math.abs(b.y-o.y)<o.r));state.score+=10;return false}if(o.y>400){state.lives--;if(state.lives<=0)finish();return false}return true});
   ctx.fillStyle="#57f7ff";ctx.beginPath();ctx.moveTo(p.x,p.y-18);ctx.lineTo(p.x-18,p.y+15);ctx.lineTo(p.x+18,p.y+15);ctx.closePath();ctx.fill();
  }else if(type==="runner"){
   if(!state.runner){state.runner={y:330,vy:0,obs:[]};p.x=95}
   const r=state.runner;if(arcadeKeys.jump&&r.y>=330)r.vy=-13;r.vy+=.55;r.y=Math.min(330,r.y+r.vy);
   if(frame%(difficulty.value==="easy"?72:difficulty.value==="hard"?43:58)===0)r.obs.push({x:730,w:20+Math.random()*20,h:25+Math.random()*35});
   state.score=Math.floor(frame/5);r.obs.forEach(o=>{o.x-=difficulty.value==="easy"?4:difficulty.value==="hard"?6.5:5;ctx.fillStyle="#ff4d8d";ctx.fillRect(o.x,365-o.h,o.w,o.h);if(o.x<p.x+18&&o.x+o.w>p.x-18&&r.y+22>365-o.h){state.lives=0;finish()}});
   r.obs=r.obs.filter(o=>o.x>-40);ctx.fillStyle="#57f7ff";ctx.fillRect(p.x-14,r.y-30,28,30);ctx.fillStyle="#b7ff6a";ctx.fillRect(0,365,720,4);
  }else if(type==="bricks"){
   if(!state.bricksInit){state.bricksInit=true;for(let y=0;y<5;y++)for(let x=0;x<10;x++)state.bricks.push({x:35+x*66,y:55+y*25,alive:true})}
   if(!state.ball)state.ball={x:360,y:300,vx:3,vy:-4};
   if(arcadeKeys.left)p.x-=6;if(arcadeKeys.right)p.x+=6;p.x=Math.max(45,Math.min(675,p.x));p.y=380;
   const ball=state.ball;ball.x+=ball.vx;ball.y+=ball.vy;if(ball.x<8||ball.x>712)ball.vx*=-1;if(ball.y<38)ball.vy*=-1;
   if(ball.y>365&&ball.y<395&&Math.abs(ball.x-p.x)<58&&ball.vy>0)ball.vy=-Math.abs(ball.vy);
   state.bricks.forEach(b=>{if(b.alive&&ball.x>b.x&&ball.x<b.x+58&&ball.y>b.y&&ball.y<b.y+17){b.alive=false;ball.vy*=-1;state.score+=10}});
   state.bricks.forEach((b,i)=>{if(b.alive){ctx.fillStyle=["#ff4d8d","#57f7ff","#b7ff6a","#ffc857","#a78bfa"][Math.floor(i/10)];ctx.fillRect(b.x,b.y,58,17)}});
   ctx.fillStyle="#fff";ctx.fillRect(p.x-48,388,96,10);ctx.fillStyle="#57f7ff";ctx.beginPath();ctx.arc(ball.x,ball.y,8,0,Math.PI*2);ctx.fill();
   if(ball.y>425){state.lives--;if(state.lives<=0)finish();else state.ball={x:360,y:300,vx:3,vy:-4}}
   if(state.bricks.every(b=>!b.alive)){state.score+=100;finish("You win! All bricks cleared — Score: "+state.score)}
  }else if(type==="zombie"){
   if(arcadeKeys.left)p.x-=3;if(arcadeKeys.right)p.x+=3;if(arcadeKeys.up)p.y-=3;if(arcadeKeys.down)p.y+=3;p.x=Math.max(20,Math.min(700,p.x));p.y=Math.max(50,Math.min(400,p.y));
   if(frame%45===0)state.objects.push({x:Math.random()<.5?5:715,y:55+Math.random()*350,r:12,hp:1});
   state.objects.forEach(o=>{const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy)||1;o.x+=dx/d*(difficulty.value==="easy"?.9:difficulty.value==="hard"?1.7:1.2);o.y+=dy/d*(difficulty.value==="easy"?.9:difficulty.value==="hard"?1.7:1.2)});
   if(state.objects.some(o=>Math.hypot(p.x-o.x,p.y-o.y)<25)&&frame%35===0)state.lives--;
   if(arcadeKeys.fire&&frame%12===0){
    state.effects.push({kind:"slash",x:p.x,y:p.y,life:10});
    state.objects=state.objects.filter(o=>{
     if(Math.hypot(p.x-o.x,p.y-o.y)<82){
      if(o.hp>1){o.hp--;o.x+=(o.x-p.x)*.9;o.y+=(o.y-p.y)*.9;state.score+=5;state.effects.push({kind:"pop",x:o.x,y:o.y,life:12});return true}
      state.score+=10;
      for(let k=0;k<9;k++){const a=Math.PI*2*k/9;state.effects.push({kind:"particle",x:o.x,y:o.y,vx:Math.cos(a)*(1.5+Math.random()*2),vy:Math.sin(a)*(1.5+Math.random()*2),life:22})}
      state.effects.push({kind:"pop",x:o.x,y:o.y,life:16});return false
     }return true
    })
   }
   state.objects.forEach(o=>{ctx.fillStyle=o.heavy?"#ff4d8d":"#9be15d";ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#111";ctx.fillRect(o.x-5,o.y-3,3,3);ctx.fillRect(o.x+3,o.y-3,3,3);ctx.fillStyle="#ff4d8d";ctx.fillRect(o.x-7,o.y+5,14,3);if(o.heavy){ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.strokeRect(o.x-8,o.y-22,16,4);ctx.fillStyle="#ffc857";ctx.fillRect(o.x-8,o.y-22,8*o.hp,4)}});
   state.effects=state.effects.filter(e=>{e.life--;if(e.kind==="slash"){ctx.strokeStyle="#57f7ff";ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,48+(10-e.life)*1.2,-.9,.9);ctx.stroke()}else if(e.kind==="particle"){e.x+=e.vx;e.y+=e.vy;e.vy+=.08;ctx.fillStyle="#b7ff6a";ctx.fillRect(e.x,e.y,5,5)}else{ctx.strokeStyle="#ff4d8d";ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,(16-e.life)*2,0,Math.PI*2);ctx.stroke()}return e.life>0});
   ctx.fillStyle="#57f7ff";ctx.beginPath();ctx.arc(p.x,p.y,15,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.font="bold 12px system-ui";ctx.fillText("⚔",p.x-5,p.y+4);if(state.lives<=0)finish();
  }
  if(!over&&challenge&&state.score>=challenge.target)finish("Daily target reached! Score: "+state.score);
  if(!over){arcadeLoop=requestAnimationFrame(draw)}
 }
 draw();canvas.focus();
}

$("dailyChallengeBtn").addEventListener("click",()=>{const challenge=todayChallenge();refreshProgress();startArcade(challenge.type,challenge)});
window.addEventListener("focus",refreshProgress);
refreshProgress();
