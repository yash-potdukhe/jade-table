// A scripted first hand: one new idea and one action at a time.
const training = { step: 0, answered: false, drawn: false, discarded: false, finalDraw: false };
const firstSets = [[0,1,2],[9,10,11],[18,19,20]];
const tutorialTitles = ['Meet a tile','Find a set','See the goal','Draw one tile','Discard one tile','Complete your hand','Ready for a practice game'];
function teachingTile(t, interactive=false) {
  const wrap=document.createElement('div');wrap.className='teaching-tile';
  const b=interactive?element(t):document.createElement('span');if(!interactive){b.className=`tile s${Math.floor(t/9)}`;b.innerHTML=tile(t);b.setAttribute('role','img');b.setAttribute('aria-label',name(t));}b.tabIndex=interactive?0:-1;
  const label=document.createElement('span');label.className='tile-label';label.textContent=name(t);
  wrap.append(b,label);return {wrap,button:b};
}
function teachingGroup(tiles,label){
  const g=document.createElement('div');g.className='teaching-group';
  const row=document.createElement('div');row.className='teaching-row';
  tiles.forEach(t=>row.append(teachingTile(t).wrap));
  const caption=document.createElement('p');caption.textContent=label;g.append(row,caption);return g;
}
function displayGoal(target){
  [...firstSets,[27,27,27],[31,31]].forEach((g,i)=>target.append(teachingGroup(g,i===4?'1 pair · two identical tiles':'1 set · three tiles')));
}
function trainingHand(target,loose,interactive=false){
  const sets=document.createElement('div');sets.className='completed-sets';
  firstSets.forEach(g=>sets.append(teachingGroup(g,'A complete set')));
  const title=document.createElement('h3');title.textContent='These 9 tiles already make 3 sets';target.append(title,sets);
  const heading=document.createElement('h3');heading.textContent='Your remaining tiles';
  const row=document.createElement('div');row.className='loose-tiles';
  loose.forEach(t=>{const el=teachingTile(t,interactive);if(interactive)el.button.onclick=()=>chooseTutorialDiscard(t);row.append(el.wrap)});
  target.append(heading,row);
}
function tutorialFeedback(text,success=false){const el=$('tutorial-feedback');el.textContent=text;el.className='tutorial-feedback '+(success?'success':'');}
function chooseTutorialSet(correct){
  if(correct){training.answered=true;tutorialFeedback('Yes! 3, 4, 5 of bamboo are consecutive numbers in the same suit. That makes one set.',true);$('tutorial-next').disabled=false;}
  else tutorialFeedback('Almost. A run needs consecutive numbers in the same suit. Look for bamboo 3, 4, 5. You can try again.');
}
function chooseTutorialDiscard(t){
  if(training.discarded)return;
  if(t!==33){tutorialFeedback(t===27?'Keep the two East tiles together: one more East could make a set. Try the white dragon, which has no match.':'Keep the two red dragons together: they can be your pair. Try the white dragon, which has no match.');return;}
  training.discarded=true;renderTutorial();tutorialFeedback('Good choice. The white dragon had no match. You kept your pairs and now have 13 tiles, so your turn is over.',true);
}
function renderTutorial(){
  const step=training.step;const root=$('tutorial');
  root.innerHTML=`<div class="tutorial-shell"><div class="tutorial-top"><span class="eyebrow">START FROM ZERO</span><span>Step ${step+1} of ${tutorialTitles.length}</span></div><div class="tutorial-progress" role="progressbar" aria-label="Walkthrough progress" aria-valuenow="${step+1}" aria-valuemin="0" aria-valuemax="7"><span style="width:${(step+1)/7*100}%"></span></div><h2 tabindex="-1" id="tutorial-title">${tutorialTitles[step]}</h2><div id="tutorial-copy"></div><div id="tutorial-demo"></div><p id="tutorial-feedback" class="tutorial-feedback" aria-live="polite"></p><div class="tutorial-controls"><button class="outline" id="tutorial-back">${step===0?'Practice instead':'Previous step'}</button><button class="primary" id="tutorial-next">Continue</button></div><p class="tutorial-note">A guided example using our simplified foundation rules. Mahjong has several regional rulesets.</p></div>`;
  const copy=$('tutorial-copy'),demo=$('tutorial-demo'),next=$('tutorial-next');
  if(step===0){
    copy.innerHTML='<p>Mahjong is a game for <b>four players</b>. Each player collects tiles in their own <b>hand</b> — the tiles they hold. Your goal is to arrange your hand into groups.</p><p>Start with just one tile. Most tiles have a <b>number</b> (1–9) and a <b>suit</b> (a family: characters, dots, or bamboo). The labels beneath the tiles tell you what they are.</p><p>Some tiles have names instead, like <b>East</b> or <b>red dragon</b>. Collect identical copies of those tiles to make a group.</p>';
    const row=document.createElement('div');row.className='intro-tiles';[4,13,22].forEach(t=>row.append(teachingTile(t).wrap));demo.append(row);
    const note=document.createElement('p');note.textContent='These are all number 5, but each belongs to a different suit.';demo.append(note);next.textContent='Show me a group';
  } else if(step===1){
    copy.innerHTML='<p>A <b>set</b> is a group of three tiles. It can be <b>three identical tiles</b>, or <b>three consecutive numbers in the same suit</b>.</p>';
    const examples=document.createElement('div');examples.className='group-examples';examples.append(teachingGroup([11,11,11],'Three identical 3 dots'),teachingGroup([18,19,20],'1, 2, 3 of bamboo'));demo.append(examples);
    const q=document.createElement('h3');q.textContent='Your turn: which group below is a set?';demo.append(q);
    const choices=document.createElement('div');choices.className='set-choices';
    [[2,12,22],[20,21,22],[0,1,3]].forEach((tiles,i)=>{const b=document.createElement('button');b.className='set-choice';b.append(teachingGroup(tiles,tiles.map(name).join(' · ')));b.setAttribute('aria-label',tiles.map(name).join(', '));b.onclick=()=>chooseTutorialSet(i===1);choices.append(b)});demo.append(choices);next.disabled=!training.answered;
    if(training.answered)tutorialFeedback('You found a set: 3, 4, 5 of bamboo.',true);
  } else if(step===2){
    copy.innerHTML='<p>A standard winning hand has <b>4 sets of three tiles, plus 1 pair</b>. A pair is two identical tiles. That adds up to <b>14 tiles</b>.</p><p>Here is a complete example. Each group has been separated so you can see the pattern.</p>';
    demo.className='goal-groups';displayGoal(demo);next.textContent='Try a turn';
  } else if(step===3){
    copy.innerHTML='<p>You normally hold <b>13 tiles</b>. On your turn, <b>draw one tile</b> from the wall (the pile of tiles nobody has used). Then you have 14.</p><p>We’ve prepared a hand with three sets already made. Press the button to draw a tile.</p>';
    trainingHand(demo,training.drawn?[27,27,31,33,31]:[27,27,31,33]);
    const draw=document.createElement('button');draw.className='primary draw-button';draw.textContent=training.drawn?'Drawn: red dragon · 14 tiles':'Draw one tile · 13 tiles';draw.disabled=training.drawn;
    draw.onclick=()=>{training.drawn=true;renderTutorial();tutorialFeedback('You drew a red dragon. Now you have two red dragons — a pair — and 14 tiles in total.',true)};demo.append(draw);next.disabled=!training.drawn;next.textContent='What do I discard?';
  } else if(step===4){
    copy.innerHTML='<p><b>Discard</b> means put one tile from your hand into the middle of the table. This takes you back to 13 tiles and ends your turn.</p><p>You have two East tiles and two red dragons. Keep those useful pairs. <b>Click the white dragon to discard it</b> — it is the only remaining tile without a match.</p>';
    trainingHand(demo,training.discarded?[27,27,31,31]:[27,27,31,31,33],!training.discarded);
    if(training.discarded){const note=document.createElement('p');note.textContent='White dragon discarded · 13 tiles in your hand';demo.append(note)}
    next.disabled=!training.discarded;next.textContent='Take another turn';
  } else if(step===5){
    copy.innerHTML='<p>The other three players each take a turn. Then it is your turn again: draw one tile.</p><p>In this prepared example, your next draw is an <b>East tile</b>. It joins your two East tiles to make a set. Your two red dragons stay together as your pair.</p>';
    if(training.finalDraw){demo.className='goal-groups';displayGoal(demo);tutorialFeedback('Four sets + one pair = 14 tiles. Your hand is complete. You can declare mahjong!',true);next.textContent='Declare mahjong';}
    else {trainingHand(demo,[27,27,31,31]);const draw=document.createElement('button');draw.className='primary draw-button';draw.textContent='Draw your next tile';draw.onclick=()=>{training.finalDraw=true;renderTutorial()};demo.append(draw);next.disabled=true;}
  } else {
    copy.innerHTML='<p><b>You completed your first guided hand.</b> Real games take more turns, but the rhythm is the same:</p><ol class="turn-recap"><li>Draw one tile: 13 becomes 14.</li><li>Keep tiles that can make sets and a pair.</li><li>Discard one tile: 14 becomes 13.</li><li>When your hand is complete, declare mahjong.</li></ol><p>At the bot table, drawing happens automatically. You choose a tile, then press <b>Discard tile</b>. Use <b>Give me a hint</b> whenever you’re unsure.</p>';
    next.textContent='Play with coaching';
  }
  $('tutorial-back').onclick=()=>{if(training.step===0){page('play');coach('Let’s take this slowly.','Drawing happens automatically here. Select a tile, then press Discard tile. Use Give me a hint for an explained suggestion.')}else{training.step--;renderTutorial();$('tutorial-title').focus()}};
  next.onclick=()=>{if(next.disabled)return;if(training.step<6){training.step++;renderTutorial();$('tutorial-title').focus()}else{localStorage.setItem('jadeTutorialDone','1');page('play');coach('Your first practice game.','Your new hand has 14 tiles because you have already drawn. Use Give me a hint to choose a discard. Every turn, keep useful groups and discard one tile.')}};
}
renderTutorial();
if(localStorage.getItem('jadeTutorialDone')!=='1')page('tutorial');
