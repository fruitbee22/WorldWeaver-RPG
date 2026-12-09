// Each topic is a graph: [NPC line, emotion, [[player line, next node]]].
const dialoguePacks={};
function addDialogue(name,id,nodes,condition=()=>true){(dialoguePacks[name]??=[]).push({id,nodes,condition})}
addDialogue('Fennick','market',{
 start:['Ah, Venus! How is that farm of yours coming along?','happy', [['Cloud keeps getting in the way.','cloud'],['Tell me about your shop.','shop'],['It has been a long day.','tired']]],
 cloud:['Charge him rent. A carrot a week seems reasonable.','happy',[['He would eat the rent!','joke'],['Do you have any pets?','pet'],['You should meet him sometime.','meet']]],
 joke:['Ha! A terrible tenant and an excellent customer. I respect that.','laughing',[['Maybe you could teach him bookkeeping.','books'],['What is your strangest customer?','strange'],['I should get back to him.','end']]],
 pet:['Not currently. I travel too much. Though a little company would be nice.','sad',[['You can visit Cloud.','meet'],['Where have you travelled?','travel'],['That sounds lonely.','lonely']]],
 meet:['I would be delighted. Does he accept bribes in berries?','affectionate',[['Absolutely.','books'],['Only the finest berries!','joke'],['I will bring him next time.','end']]],
 books:['My apprentice would eat the accounts. A bold business model.','laughing',[['What is your strangest customer?','strange'],['Tell me about your travels.','travel'],['See you later.','end']]],
 shop:['Every object has a story. Even that dusty kettle over there.','neutral',[['What is its story?','strange'],['Your shop is lovely.','praise'],['Where do you get your goods?','travel']]],
 praise:['Oh! You noticed? I spent three evenings arranging those shelves.','embarrassed',[['Three evenings?!','joke'],['It was worth it.','thanks'],['Where do the goods come from?','travel']]],
 thanks:['Well, that is going straight into my list of good things today. Thank you.','flustered',[['Tell me about the kettle.','strange'],['See you later.','end']]],
 strange:['A traveller once tried to pay me with a singing kettle. It knew exactly one song.','happy',[['Was it a good song?','song'],['Did you accept it?','song'],['Where did the traveller come from?','travel']]],
 song:['I accepted it. By sunrise I was ready to pay someone to take it away.','laughing',[['You should sell earplugs too.','books'],['That explains the dusty kettle.','end']]],
 travel:['Beyond the hills there are markets that only open by moonlight. I miss those roads sometimes.','neutral',[['Would you go back?','lonely'],['Tell me more another day.','end'],['What did you bring home?','strange']]],
 lonely:['Perhaps. But there are good reasons to stay in Hollowbrook, too.','affectionate',[['I am glad you stayed.','thanks'],['I hope you get to travel again.','end']]],
 tired:['Then sit for a moment. The market can wait. Have you eaten today?','worried',[['I just need a little rest.','rest'],['Tell me something funny.','strange'],['I am fine, thank you.','end']]],
 rest:['Good. Even the best merchants close their shutters eventually.','happy',[['Tell me about your travels.','travel'],['Thanks, Fennick.','end']]],
 end:['Take care, Venus. Come back whenever you like.','happy',[]]
});
addDialogue('Bram','forge',{
 start:['Mind the sparks. What brings you here today?','neutral',[['How is work going?','work'],['Do you ever take a break?','break'],['Iron you glad I stopped by?','joke']]],
 work:['A stubborn hinge. Been fighting it all morning.','neutral',[['Maybe it needs a break too.','joke'],['Can you teach me about smithing?','teach'],['That sounds frustrating.','kind']]],
 break:['When the work is done. Though Odda keeps telling me otherwise.','neutral',[['Odda is right.','kind'],['What do you do for fun?','hobby'],['I get tired on the farm too.','tired']]],
 joke:['Heh. That was awful. Got another?','laughing',[['I have a whole iron-clad collection.','laugh'],['I will spare you. What do you do for fun?','hobby'],['Can you teach me about smithing?','teach']]],
 laugh:['Hah! Enough, before I drop the hammer.','laughing',[['Glad I made you laugh.','kind'],['I should let you work.','end']]],
 kind:['Aye. Thanks for thinking of me. Not used to that.','embarrassed',[['You deserve a break.','hobby'],['Can I help with anything?','teach'],['See you later.','end']]],
 hobby:['Carving wood, sometimes. Smaller tools. Quieter work.','happy',[['What do you carve?','carve'],['Cloud would like a wooden toy.','carve'],['Do you prefer quiet?','quiet']]],
 carve:['Little animals, mostly. They never turn out quite as planned.','embarrassed',[['That sounds lovely.','kind'],['Maybe I could learn someday.','teach'],['I should get going.','end']]],
 quiet:['Sometimes the forge feels too quiet after sunset.','sad',[['I can stop by again.','kind'],['Do you like living here?','hobby'],['Take care, Bram.','end']]],
 tired:['Sit down a minute. No harvest is worth hurting yourself.','worried',[['I will be more careful.','kind'],['How do you manage the heat?','teach'],['Thanks. I should rest.','end']]],
 teach:['Patience first. Metal tells you when it is ready, if you pay attention.','happy',[['What happens if you rush?','work'],['I will remember that.','kind'],['Thanks for the lesson.','end']]],
 end:['Aye. See you around, Venus.','happy',[]]
});
function startDialogue(n,shop,f){
 f.dialogueSeen??={}; f.dialogueHistory??=[]; let packs=(dialoguePacks[n.name]||[]).filter(p=>p.condition(s,f));
 if(!packs.length){packs=chatTopics[n.name].map((t,i)=>({id:'legacy'+i,nodes:{start:[t[0],'neutral',t[1].map((a,j)=>[a[0],'r'+j])],...Object.fromEntries(t[1].map((a,j)=>['r'+j,[a[2],a[1],[['Tell me more.','more'],['Thanks for telling me.','end']]]])),more:[n.lines[s.day%n.lines.length],'happy',[['What else is happening today?','start'],['I should go.','end']]],end:['See you later, Venus.','happy',[]]}}))}
 let pack=packs.find(p=>!f.dialogueSeen[p.id])||packs[(s.day-1)%packs.length];let trail=[],visited={},current='start';
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 panel(`<img id="conversationPortrait" class="portrait conversation-portrait" alt="${esc(n.name)}"><h2>${esc(n.name)}</h2><div id="dialogueTrail"></div><p id="conversationSpeech" class="speech"></p><div id="conversationChoices"></div><button id="chatHistory">Past conversations</button><button id="chatExit">End conversation</button>`);
 function show(id){current=id;let node=pack.nodes[id];if(!node)return;visited[id]=(visited[id]||0)+1;let [line,mood,choices]=node;let img=$('conversationPortrait');img.onerror=()=>{img.onerror=null;img.src=portraitFor(n)};img.src=portraitFor(n,mood);$('conversationSpeech').textContent='“'+line+'”';$('dialogueTrail').innerHTML=trail.slice(-4).map(t=>`<p class="dialogue-old">${esc(n.name)}: ${esc(t.npc)}</p><p class="dialogue-player">Venus: ${esc(t.player)}</p>`).join('');let available=choices.filter(a=>(visited[a[1]]||0)<2);$('conversationChoices').innerHTML=available.map((a,j)=>`<button id="dialogueChoice${j}">${esc(a[0])}</button>`).join('');available.forEach((a,j)=>$('dialogueChoice'+j).onclick=()=>{let entry={day:s.day,topic:pack.id,npc:line,player:a[0],reply:pack.nodes[a[1]][0]};trail.push(entry);f.dialogueHistory.push(entry);f.dialogueHistory=f.dialogueHistory.slice(-200);f.dialogueSeen[pack.id]=s.day;if(f.chatDay!==s.day){f.chatDay=s.day;f.points=Math.min(250,f.points+3)}draw();show(a[1])});$('panel').scrollTop=0}
 $('chatExit').onclick=()=>meet(n,shop);$('chatHistory').onclick=()=>{let old=$('dialogueTrail');old.innerHTML=f.dialogueHistory.slice(-20).map(t=>`<p class="dialogue-old">Day ${t.day} · ${esc(t.npc)}</p><p class="dialogue-player">Venus: ${esc(t.player)}</p><p class="dialogue-old">${esc(t.reply)}</p>`).join('')||'No previous conversations.'};show(current);
}
