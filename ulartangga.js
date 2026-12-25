GAMES.push({id:'ulartangga',icon:'🪜',name:'Ular Tangga',title:'Ular Tangga',desc:'Lempar dadu, naiki tangga, hindari ular. Lawan bot Dans, siapa duluan sampai 100.'});

function gameUlarTangga(){
  const LADDERS={2:38,4:14,9:31,21:42,28:84,36:44,51:67,71:91,80:100};
  const SNAKES={16:6,47:26,49:11,56:53,62:19,64:60,87:24,93:73,95:75,98:78};
  const FACES=['⚀','⚁','⚂','⚃','⚄','⚅'];
  let pos=[0,0],turn=0,busy=false,over=false,timers=[];
  const later=(fn,ms)=>{const t=setTimeout(fn,ms);timers.push(t);return t};

  const wrap=el('div','ut-wrap');
  const legend=el('div','ut-legend');
  const meChip=el('span','ut-chip','');meChip.innerHTML='<i class="ut-dot me"></i>';
  meChip.append(document.createTextNode(player||'Kamu'));
  const botChip=el('span','ut-chip','');botChip.innerHTML='<i class="ut-dot bot"></i>';
  botChip.append(document.createTextNode('Bot Dans'));
  legend.append(meChip,botChip);

  const board=el('div','ut-board');
  const cells={};
  for(let row=9;row>=0;row--){
    for(let col=0;col<10;col++){
      const n=row%2===0?row*10+col+1:row*10+(10-col);
      const c=el('div','ut-cell'+((row+col)%2?' alt':''));
      if(LADDERS[n])c.classList.add('ladder');
      if(SNAKES[n])c.classList.add('snake');
      if(n===100)c.classList.add('finish');
      c.append(el('span','ut-num',String(n)));
      if(LADDERS[n])c.append(el('span','ut-mark','🪜'+LADDERS[n]));
      if(SNAKES[n])c.append(el('span','ut-mark','🐍'+SNAKES[n]));
      if(n===100)c.append(el('span','ut-mark','🏆'));
      const pawns=el('span','ut-pawns');
      c.append(pawns);
      cells[n]={c,pawns};
      board.append(c);
    }
  }

  const status=el('p','ut-status','Giliranmu. Lempar dadunya.');
  const dice=el('div','ut-dice','⚀');
  dice.setAttribute('aria-hidden','true');
  const rollBtn=btn('🎲 Lempar Dadu',()=>roll(),'primary');
  const resetBtn=btn('Ulang',()=>reset());
  const side=el('div','ut-side');
  side.append(legend,dice,status,rollBtn,resetBtn);
  wrap.append(board,side);
  stage.append(wrap);

  function draw(){
    for(const n in cells)cells[n].pawns.replaceChildren();
    pos.forEach((p,i)=>{
      if(p>0)cells[p].pawns.append(el('i','ut-dot '+(i===0?'me':'bot')));
    });
    meChip.classList.toggle('active',turn===0&&!over);
    botChip.classList.toggle('active',turn===1&&!over);
    rollBtn.disabled=busy||over||turn!==0;
  }
  function reset(){
    timers.forEach(clearTimeout);timers=[];
    pos=[0,0];turn=0;busy=false;over=false;
    dice.textContent='⚀';
    status.textContent='Giliranmu. Lempar dadunya.';
    draw();
  }
  function nameOf(i){return i===0?(player||'Kamu'):'Bot Dans'}
  function roll(){
    if(busy||over)return;
    busy=true;draw();
    let ticks=0;
    const spin=setInterval(()=>{
      dice.textContent=FACES[Math.floor(Math.random()*6)];
      if(++ticks>=8){
        clearInterval(spin);
        const value=1+Math.floor(Math.random()*6);
        dice.textContent=FACES[value-1];
        move(value);
      }
    },70);
    timers.push(spin);
  }
  function move(value){
    const who=turn;
    status.textContent=nameOf(who)+' dapat '+value+'.';
    let steps=value,dir=1;
    const step=()=>{
      if(steps<=0){land(who,value);return}
      pos[who]+=dir;
      if(pos[who]>=100){pos[who]=100;dir=-1}
      if(pos[who]<=0){pos[who]=0;dir=1}
      steps--;draw();
      later(step,190);
    };
    later(step,260);
  }
  function land(who,value){
    const p=pos[who];
    if(p===100){
      over=true;busy=false;
      status.textContent=who===0?'🏆 Kamu menang. Sampai 100 duluan.':'Bot Dans sampai 100 duluan. Coba lagi.';
      draw();return;
    }
    if(LADDERS[p]){
      status.textContent=nameOf(who)+' naik tangga '+p+' ke '+LADDERS[p]+'.';
      pos[who]=LADDERS[p];draw();
      later(()=>endTurn(who,value),650);return;
    }
    if(SNAKES[p]){
      status.textContent=nameOf(who)+' kena ular '+p+', turun ke '+SNAKES[p]+'.';
      pos[who]=SNAKES[p];draw();
      later(()=>endTurn(who,value),650);return;
    }
    endTurn(who,value);
  }
  function endTurn(who,value){
    busy=false;
    if(value===6){
      status.textContent=nameOf(who)+' dapat 6, lempar lagi.';
      draw();
      if(who===1)later(roll,800);
      return;
    }
    turn=who===0?1:0;
    status.textContent=turn===0?'Giliranmu. Lempar dadunya.':'Giliran Bot Dans.';
    draw();
    if(turn===1)later(roll,800);
  }
  draw();
  return ()=>{timers.forEach(t=>{clearTimeout(t);clearInterval(t)})};
}
gameFns.ulartangga=gameUlarTangga;
