(() => {
'use strict';
const $=id=>document.getElementById(id);
const STORE='bloom-again-data-v1';
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const shift=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
let data={days:{},notes:{},tasks:{},goal:20,time:'21:00',reminder:false};
try{data={...data,...JSON.parse(localStorage.getItem(STORE)||'{}')}}catch(e){}
let selected=today(),view=new Date(),lastReminder='';
const save=()=>localStorage.setItem(STORE,JSON.stringify(data));
const milestones=[3,7,14,20,30,60,90,180,365];
const words={3:'🌱 Trois jours ! Tu as commencé à prendre de nouvelles habitudes. Continue !',7:'🌷 Une semaine ! Félicitations pour cette première belle étape.',14:'🦋 Deux semaines ! Tu apprends à mieux te connaître et à persévérer.',20:'💗 Vingt jours ! Une magnifique étape. Sois fier de tes efforts !',30:'🏆 Un mois ! Tu as fait preuve de persévérance. Bravo !',60:'🌺 Deux mois ! Continue à faire grandir cette discipline.',90:'👑 Trois mois ! Une belle progression, continue à prendre soin de toi.',180:'🌸 Six mois ! Célèbre le chemin parcouru.',365:'🎉 Une année ! Une grande étape dans ton parcours.'};
const quotes=['« Chaque petit choix compte. Tu construis ton avenir par tes décisions d’aujourd’hui. »','« Une envie est passagère. Tu peux choisir ce que tu fais de cet instant. »','« La persévérance ne signifie pas ne jamais tomber, mais apprendre à se relever. »','« Tu n’as pas besoin d’être parfait pour avancer. Tu as besoin de continuer. »','« Protège ton esprit, nourris tes pensées et prends soin de ton cœur. »','« La maîtrise de soi se cultive dans les petits choix du quotidien. »','« Ta valeur ne dépend pas de ton compteur de jours. »'];
const verses=[
['Galates 4:5-6','Dieu accueille ses enfants et leur donne son Esprit, qui leur permet de s’adresser à lui avec confiance.','Notre identité et notre relation à Dieu sont plus profondes que nos difficultés.'],
['Romains 8:5-8','Ceux qui orientent leur pensée vers l’Esprit recherchent ce qui conduit à la vie et à la paix.','Choisir ce qui nourrit l’esprit plutôt que ce qui nous éloigne de nos valeurs.'],
['Éphésiens 5:3','L’immoralité sexuelle, l’impureté et la cupidité ne doivent pas caractériser la vie des croyants.','Prendre au sérieux ses choix et cultiver une conduite qui respecte ses convictions.'],
['Éphésiens 5:5','Ce passage rappelle l’importance de ne pas laisser l’immoralité et les désirs désordonnés prendre la place de Dieu.','Garder Dieu au centre de ses priorités.'],
['Proverbes 3:11-12','Le texte invite à ne pas mépriser la correction : elle peut être une expression de l’amour de Dieu.','Apprendre de ses erreurs sans se condamner.'],
['Josué 1:8','Méditer la parole de Dieu jour et nuit et veiller à la mettre en pratique.','Faire de la parole une habitude quotidienne et concrète.'],
['1 Corinthiens 5:7','Le passage appelle à se débarrasser du vieux levain pour vivre avec sincérité et vérité.','Renouveler ses habitudes et rechercher une vie cohérente.'],
['Proverbes 10:17','Celui qui accueille l’instruction avance sur un chemin de vie.','Accepter les conseils, apprendre et progresser.']
];
function streak(){
  const t=today();
  let d=data.days[t]==='done'?t:shift(t,-1);
  let n=0;
  while(data.days[d]==='done'){
    n++;
    d=shift(d,-1);
  }
  return n;
}
function renderStats(){let s=streak(),target=milestones.find(x=>x>s)||365,prev=[0,...milestones].filter(x=>x<=s).pop()||0,p=Math.min(100,Math.round((s-prev)/(target-prev)*100));$('streak').textContent=s;$('total').textContent=Object.values(data.days).filter(x=>x==='done').length;$('current').textContent=s;$('target').textContent=target;$('nextlabel').textContent=s>=365?'Objectif accompli !':'Objectif : '+target+' jours';$('bar').style.width=p+'%';$('percent').textContent=p+'%';$('encourage').textContent=words[s]||(s===0?'Ton histoire commence aujourd’hui. Un pas à la fois ! 💗':s+' jour(s) de persévérance. Chaque journée compte.')}
function renderCalendar(){const y=view.getFullYear(),m=view.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate();$('month').textContent=new Intl.DateTimeFormat('fr-FR',{month:'long',year:'numeric'}).format(view);let html='';for(let i=0;i<first;i++)html+='<span></span>';for(let n=1;n<=days;n++){let d=`${y}-${String(m+1).padStart(2,'0')}-${String(n).padStart(2,'0')}`,v=data.days[d];html+=`<button class="day ${v==='done'?'done':v==='missed'?'missed':''} ${d===today()?'today':''}" data-date="${d}" ${d>today()?'disabled':''}><span>${n}</span><span>${v==='done'?'♥':v==='missed'?'↻':''}</span></button>`}$('calendar').innerHTML=html;document.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{selected=b.dataset.date;renderCalendar();renderSelected()});renderSelected()}
function renderSelected(){$('selecteddate').textContent=new Intl.DateTimeFormat('fr-FR',{dateStyle:'full'}).format(new Date(selected+'T12:00:00'));$('daymessage').textContent=data.days[selected]==='done'?'🌸 Journée validée ! Bravo pour cet engagement.':data.days[selected]==='missed'?'💗 Journée marquée avec un écart. Tu peux reprendre ton chemin.':'Cette journée n’a pas encore été renseignée.'}
function mark(v){if(selected>today())return;const before=streak();data.days[selected]=v;save();renderCalendar();renderStats();renderMilestones();if(v==='done'&&selected===today()&&streak()>before&&milestones.includes(streak()))alert(words[streak()])}
$('validate').onclick=()=>mark('done');$('lapse').onclick=()=>{if(confirm('Enregistrer cet écart ? Cela ne remet pas en cause ta valeur ni les progrès déjà accomplis.'))mark('missed')};
$('prev').onclick=()=>{view.setMonth(view.getMonth()-1);renderCalendar()};$('next').onclick=()=>{view.setMonth(view.getMonth()+1);renderCalendar()};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));['actions','bible','quotes','settings'].forEach(id=>$(id).classList.toggle('hidden',id!==b.dataset.tab))});
function renderTasks(){document.querySelectorAll('#tasks input').forEach((el,i)=>{el.checked=!!(data.tasks[today()]||[])[i];el.onchange=()=>{let a=data.tasks[today()]||[false,false,false,false,false];a[i]=el.checked;data.tasks[today()]=a;save();taskCount()}});taskCount()}
function taskCount(){$('taskcount').textContent=document.querySelectorAll('#tasks input:checked').length+'/5 actions accomplies'}
$('savejournal').onclick=()=>{data.notes[today()]=$('journal').value;save();$('journalsaved').textContent='Ton bilan a été enregistré 🌷'};
$('journal').value=data.notes[today()]||'';
function say(t){if(!('speechSynthesis'in window)){alert('Lecture vocale indisponible sur cet appareil.');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=.9;speechSynthesis.speak(u)}
$('verses').innerHTML=verses.map((v,i)=>`<article class="panel"><h3>${v[0]}</h3><div class="verse">${v[1]}</div><p class="muted">💡 ${v[2]}</p><button class="btn secondary" data-say="${i}">🔊 Écouter ce passage</button></article>`).join('');
document.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>{let v=verses[+b.dataset.say];say(v[0]+'. '+v[1]+'. '+v[2])});
$('readall').onclick=()=>say(verses.map(v=>v[0]+'. '+v[1]+'. '+v[2]).join(' '));$('stop').onclick=()=>speechSynthesis.cancel();
$('newquote').onclick=()=>{$('quote').textContent=quotes[Math.floor(Math.random()*quotes.length)]};$('speakquote').onclick=()=>say($('quote').textContent);
function renderMilestones(){let s=streak();$('milestones').innerHTML=milestones.map(n=>`<div class="row" style="margin:12px 0"><div style="font-size:23px">${n<=s?'🏅':'🔒'}</div><div class="grow"><strong style="font-size:13px">${n} jours</strong><div class="muted">${words[n]}</div></div><span class="muted">${n<=s?'Obtenu ✓':'À venir'}</span></div>`).join('')}
$('goal').value=String(data.goal||20);$('goal').onchange=()=>{data.goal=+$('goal').value;save()};
$('remindtime').value=data.time||'21:00';$('remindtoggle').checked=!!data.reminder;
$('remindtime').onchange=()=>{data.time=$('remindtime').value;save();updateReminderStatus()};
$('remindtoggle').onchange=()=>{data.reminder=$('remindtoggle').checked;save();updateReminderStatus()};
async function requestPermission(){if(!('Notification'in window)){alert('Les notifications ne sont pas prises en charge par ce navigateur.');return}let p=await Notification.requestPermission();$('reminderstatus').textContent=p==='granted'?'Autorisation accordée. Le rappel sera vérifié lorsque l’application est ouverte.':'Autorisation non accordée.'}
$('enableNotifications').onclick=requestPermission;
function updateReminderStatus(){$('reminderstatus').textContent=data.reminder?'Rappel configuré à '+data.time+'. Il est déclenché quand l’application est ouverte.':'Rappel désactivé.'}
function checkReminder(){if(!data.reminder||!('Notification'in window)||Notification.permission!=='granted')return;let now=new Date(),hm=now.toTimeString().slice(0,5),stamp=today()+hm;if(hm===data.time&&lastReminder!==stamp){lastReminder=stamp;new Notification('Bloom Again 🌷',{body:'Prends un moment pour ton bilan et tes encouragements.',icon:'icon-192.png'});}}
setInterval(checkReminder,15000);updateReminderStatus();
$('export').onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='bloom-again-sauvegarde.json';a.click();URL.revokeObjectURL(a.href)};
$('importfile').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let imported=JSON.parse(await f.text());if(!imported.days||!imported.notes)throw Error();data={...data,...imported};save();alert('Sauvegarde importée !');location.reload()}catch(err){alert('Fichier de sauvegarde invalide.')}};
$('reset').onclick=()=>{if(confirm('Réinitialiser tous tes jours et ton journal ? Cette action est définitive.')){localStorage.removeItem(STORE);location.reload()}};
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.error);
renderStats();renderCalendar();renderTasks();renderMilestones();
})();
