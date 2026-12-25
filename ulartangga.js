GAMES.push({id:'ulartangga',icon:'🪜',name:'Ular Tangga',title:'Ular Tangga',desc:'Lempar dadu, naiki tangga, hindari ular. Lawan bot atau teman, siapa duluan sampai 100.'});

const UT_LADDERS={2:38,4:14,9:31,21:42,28:84,36:44,51:67,71:91,80:100};
const UT_SNAKES={16:6,47:26,49:11,56:53,62:19,64:60,87:24,93:73,95:75,98:78};
const UT_FACES=['⚀','⚁','⚂','⚃','⚄','⚅'];

/* Papan Ular Tangga. opts: names[2], mySide (0/1), autoSide (sisi bot, -1 jika tidak ada),
   onRollRequest (dipanggil saat pemain lokal mau lempar di mode room),
   onLanded (host room: kirim sinkronisasi setelah pion berhenti). */
function utBoard(opts){
  let names=[...opts.names],pos=[0,0],turn=0,busy=false,over=false,timers=[];
  const later=(fn,ms)=>{const t=setTimeout(fn,ms);timers.push(t);return t};

  const wrap=el('div','ut-wrap');
  const legend=el('div','ut-legend');
  const chips=[0,1].map(i=>{
    const chip=el('span','ut-chip','');
    chip.innerHTML='<i class="ut-dot '+(i===opts.mySide?'me':'bot')+'"></i>';
    chip.append(el('span','',names[i]));
    legend.append(chip);
    return chip;
  });

  const board=el('div','ut-board');
  const cells={};
  for(let row=9;row>=0;row--){
    for(let col=0;col<10;col++){
      const n=row%2===0?row*10+col+1:row*10+(10-col);
      const c=el('div','ut-cell'+((row+col)%2?' alt':''));
      if(UT_LADDERS[n])c.classList.add('ladder');
      if(UT_SNAKES[n])c.classList.add('snake');
      if(n===100)c.classList.add('finish');
      c.append(el('span','ut-num',String(n)));
      if(UT_LADDERS[n])c.append(el('span','ut-mark','🪜'+UT_LADDERS[n]));
      if(UT_SNAKES[n])c.append(el('span','ut-mark','🐍'+UT_SNAKES[n]));
      if(n===100)c.append(el('span','ut-mark','🏆'));
      const pawns=el('span','ut-pawns');
      c.append(pawns);
      cells[n]={c,pawns};
      board.append(c);
    }
  }

  const status=el('p','ut-status','');
  status.setAttribute('aria-live','polite');
  const dice=el('div','ut-dice','⚀');
  dice.setAttribute('aria-hidden','true');
  const rollBtn=btn('🎲 Lempar Dadu',()=>{
    if(busy||over||turn!==opts.mySide)return;
    if(opts.onRollRequest)opts.onRollRequest();
    else applyRoll(opts.mySide,1+Math.floor(Math.random()*6));
  },'primary');
  const resetBtn=btn('Ulang',()=>{if(opts.onResetRequest)opts.onResetRequest();else reset()});
  if(opts.resetDisabled)resetBtn.disabled=true;
  const side=el('div','ut-side');
  side.append(legend,dice,status,rollBtn,resetBtn);
  wrap.append(board,side);

  function draw(){
    for(const n in cells)cells[n].pawns.replaceChildren();
    pos.forEach((p,i)=>{
      if(p>0)cells[p].pawns.append(el('i','ut-dot '+(i===opts.mySide?'me':'bot')));
    });
    chips.forEach((chip,i)=>{
      chip.classList.toggle('active',turn===i&&!over);
      chip.lastChild.textContent=names[i]+(pos[i]?' · '+pos[i]:'');
    });
    rollBtn.disabled=busy||over||turn!==opts.mySide;
  }
  function turnText(){
    status.textContent=turn===opts.mySide?'Giliranmu. Lempar dadunya.':'Giliran '+names[turn]+'.';
  }
  function reset(){
    timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[];
    pos=[0,0];turn=0;busy=false;over=false;
    dice.textContent='⚀';
    turnText();draw();
    maybeAuto();
  }
  function maybeAuto(){
    if(opts.autoSide===turn&&!busy&&!over)
      later(()=>applyRoll(turn,1+Math.floor(Math.random()*6)),800);
  }
  function applyRoll(who,value){
    if(busy||over||who!==turn)return false;
    busy=true;draw();
    let ticks=0;
    const spin=setInterval(()=>{
      dice.textContent=UT_FACES[Math.floor(Math.random()*6)];
      if(++ticks>=8){
        clearInterval(spin);
        dice.textContent=UT_FACES[value-1];
        status.textContent=names[who]+' dapat '+value+'.';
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
    },70);
    timers.push(spin);
    return true;
  }
  function land(who,value){
    const p=pos[who];
    if(p===100){
      over=true;busy=false;
      status.textContent=who===opts.mySide?'🏆 Kamu menang. Sampai 100 duluan.':names[who]+' sampai 100 duluan. Coba lagi.';
      draw();
      if(opts.onLanded)opts.onLanded({pos:[...pos],turn,over});
      return;
    }
    if(UT_LADDERS[p]){
      status.textContent=names[who]+' naik tangga '+p+' ke '+UT_LADDERS[p]+'.';
      pos[who]=UT_LADDERS[p];draw();
      later(()=>endTurn(who,value),650);return;
    }
    if(UT_SNAKES[p]){
      status.textContent=names[who]+' kena ular '+p+', turun ke '+UT_SNAKES[p]+'.';
      pos[who]=UT_SNAKES[p];draw();
      later(()=>endTurn(who,value),650);return;
    }
    endTurn(who,value);
  }
  function endTurn(who,value){
    busy=false;
    if(value!==6)turn=who===0?1:0;
    if(value===6)status.textContent=names[who]+' dapat 6, lempar lagi.';
    else turnText();
    draw();
    if(opts.onLanded)opts.onLanded({pos:[...pos],turn,over});
    maybeAuto();
  }
  turnText();draw();

  return {
    element:wrap,applyRoll,reset,
    setNames(n){names=[...n];draw();if(!busy&&!over)turnText()},
    sync(s){pos=[...s.pos];turn=s.turn;over=!!s.over;busy=false;draw();if(!over)turnText()},
    state:()=>({pos:[...pos],turn,over,busy}),
    destroy(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)})}
  };
}

function gameUlarTangga(){
  let room=null,closed=false,board=null,session=0,oppName='Teman';
  const bar=el('div','controls card-room-bar'),area=el('div','card-room-area');
  stage.append(bar,area);
  const botBtn=btn('🤖 Lawan Bot',()=>startSolo(),'primary');
  const onlineBtn=btn('👥 Main dengan Teman',connect);
  const leaveBtn=btn('Keluar Room',()=>startSolo());
  leaveBtn.hidden=true;
  bar.append(botBtn,onlineBtn,leaveBtn);

  function clearBoard(){board?.destroy();board=null;area.replaceChildren()}
  function disconnect(){
    session++;
    pendingRoom?.();pendingRoom=null;
    room?.close();room=null;
  }
  function startSolo(){
    disconnect();clearBoard();
    leaveBtn.hidden=true;
    botBtn.classList.add('primary');onlineBtn.classList.remove('primary');onlineBtn.disabled=false;
    board=utBoard({names:[player||'Kamu','Bot Dans'],mySide:0,autoSide:1});
    area.append(board.element);
  }
  function connect(){
    if(closed||room)return;
    const token=session;
    openRoom('ulartangga',r=>{
      if(closed||token!==session){r.close();return}
      clearBoard();
      room=r;
      const mySide=r.host?0:1;
      leaveBtn.hidden=false;onlineBtn.disabled=true;
      onlineBtn.classList.add('primary');botBtn.classList.remove('primary');
      oppName='Teman';let greeted=false;
      board=utBoard({
        names:mySide===0?[player||'Kamu',oppName]:[oppName,player||'Kamu'],
        mySide,autoSide:-1,
        resetDisabled:!r.host,
        onRollRequest(){
          if(r.host){
            const value=1+Math.floor(Math.random()*6);
            if(board.applyRoll(0,value))r.send({game:'ulartangga',type:'roll',who:0,value});
          }else{
            r.send({game:'ulartangga',type:'roll-request'});
          }
        },
        onResetRequest(){
          if(!r.host)return;
          board.reset();
          r.send({game:'ulartangga',type:'reset'});
        },
        onLanded(s){
          if(r.host)r.send({game:'ulartangga',type:'sync',...s});
        }
      });
      area.append(board.element);
      r.send({game:'ulartangga',type:'hello',name:player||'Kamu'});
      r.onData=d=>{
        if(closed||room!==r||!d||d.game!=='ulartangga'||!board)return;
        if(d.type==='hello'){
          oppName=String(d.name||'Teman').slice(0,24);
          board.setNames(mySide===0?[player||'Kamu',oppName]:[oppName,player||'Kamu']);
          if(!greeted){greeted=true;r.send({game:'ulartangga',type:'hello',name:player||'Kamu'})}
        }else if(d.type==='roll-request'&&r.host){
          const s=board.state();
          if(!s.busy&&!s.over&&s.turn===1){
            const value=1+Math.floor(Math.random()*6);
            if(board.applyRoll(1,value))r.send({game:'ulartangga',type:'roll',who:1,value});
          }
        }else if(d.type==='roll'&&!r.host){
          board.applyRoll(d.who,d.value);
        }else if(d.type==='sync'&&!r.host){
          const s=board.state();
          if(!s.busy)board.sync(d);
          else setTimeout(()=>{if(board&&room===r)board.sync(d)},400);
        }else if(d.type==='reset'&&!r.host){
          board.reset();
        }
      };
      r.onClose=()=>{
        if(room!==r)return;
        disconnect();
        onlineBtn.disabled=false;leaveBtn.hidden=false;
        clearBoard();
        area.append(el('div','remi-status','Teman terputus. Buat room baru atau kembali ke mode bot.'));
      };
    });
  }
  startSolo();
  return ()=>{closed=true;disconnect();clearBoard()};
}
gameFns.ulartangga=gameUlarTangga;
