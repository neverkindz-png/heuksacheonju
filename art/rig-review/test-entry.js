/* Independent opt-in layer view for the all-master build. Never writes character data. */
if(typeof RELEASE_TEST_BUILD!=='undefined'&&RELEASE_TEST_BUILD){
  const textureRoot=new URL('.',document.currentScript.src);
  const drawLegacy=packHero;
  const supported=['pungjin','heukcheon','rift'];
  const kinds=['fist','sword','saber','spear','axe'];
  const types={male:'남성',female:'여성',elder:'노년 남성',elderFemale:'노년 여성'};
  const mode={source:'off',body:'male',sample:{hat:'pungjin',armor:'pungjin',pants:'pungjin',shoes:'pungjin',weapon:'rift_sword'}};
  const storeSlots=()=>Object.fromEntries(['hat','armor','pants','shoes'].map(slot=>[slot,slotSet(P.equip[slot],slot)]));
  function slotSet(id,slot){
    if(!id)return slot==='hat'?'none':null;
    if(id===gsetId(0,slot))return 'pungjin';
    if(id==='T_'+slot)return 'heukcheon';
    if(id==='IR_'+slot)return 'rift';
    return null;
  }
  function currentLook(){
    if(mode.source==='sample')return mode.sample;
    if(mode.source!=='equip')return null;
    const slots=storeSlots();
    if(Object.values(slots).includes(null))return null;
    const id=P.equip.weapon;
    const kind=ITEMS[id]?.weapon;
    const set=kinds.includes(kind)?slotSet(id,kind):null;
    if(id&&!set)return null;
    return {...slots,weapon:set?set+'_'+kind:'none'};
  }
  packHero=function(sx,sy,ghost,gface){
    const api=window.TexturedLayeredCharacter,look=currentLook();
    if(!api?.loaded||!look||ghost)return drawLegacy(sx,sy,ghost,gface);
    const [,dir]=faceDir(gface??P.face);
    const view=dir===0?'front':dir===2?'back':'side';
    const anim=P.anim;
    const action=anim?'slash':P.dashT>0||P.moving&&P.gong?'fly':P.moving?'walk':'stand';
    const phase=anim?Math.max(0,Math.min(.999,1-anim.t/anim.max)):action==='walk'?(P.walk/3)%1:(time%1.25)/1.25;
    api.paintCharacter(ctx,sx,sy,.49,mode.body,action,phase,look.weapon,look.hat!=='none',view,dir===3,1,look);
    window.layeredQaFrame={look:{...look},body:mode.body,view,action};
    return true;
  };
  const make=(tag,text,id)=>{
    const element=document.createElement(tag);if(text!=null)element.textContent=text;if(id)element.id=id;return element;
  };
  const css=make('style',`#layered-qa-dialog{width:min(610px,94vw);max-height:90dvh;overflow:auto;color:#f2e1c2;background:#221c18;border:1px solid #a98b57;border-radius:8px;padding:16px}#layered-qa-dialog::backdrop{background:#100c0ab9}
    #layered-qa-dialog h2{margin:0;color:#f1d9a7}#layered-qa-dialog p{color:#d3bea4;margin:8px 0}#layered-qa-dialog label{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-top:7px}
    #layered-qa-dialog select{width:min(285px,55%);min-height:34px;color:#f4e6d0;background:#32241b;border:1px solid #8a6c46}#layered-qa-dialog footer{display:flex;gap:7px;align-items:center;justify-content:flex-end;margin-top:14px;flex-wrap:wrap}#layered-qa-dialog a{color:#edc880}
    #b-layered-qa{font-size:11px;min-height:28px;color:#ead8bc;background:#372820;border:1px solid #a98b57;border-radius:5px;white-space:nowrap}`);
  document.head.append(css);
  const panel=make('dialog',null,'layered-qa-dialog');
  const help=make('p','풍진·흑천·이계의 4개 복식 부위와 5계열 무기를 검수합니다. 견본은 장착 장비와 저장에 영향을 주지 않습니다.');
  const status=make('p',null,'layered-qa-status');
  const footer=make('footer');
  function select(title,id,values,onchange){
    const label=make('label',title),field=make('select',null,id);
    for(const [key,name] of values)field.add(new Option(name,key));
    field.onchange=()=>{onchange(field.value);report();};
    label.append(field);panel.append(label);
    return field;
  }
  function report(){
    if(mode.source==='off'){status.textContent='기존 외형을 표시합니다.';return;}
    if(!currentLook()){status.textContent='현재 장비 조합은 기존 외형을 표시합니다. 지원하는 장비 조합이나 혼착 견본으로 검수할 수 있습니다.';return;}
    if(!window.TexturedLayeredCharacter?.loaded){status.textContent='복식 그림을 불러오는 중입니다.';return;}
    status.textContent=mode.source==='sample'?'선택한 혼착 견본을 필드에 표시합니다.':'실제로 착용한 장비를 필드에 표시합니다.';
  }
  panel.append(make('h2','캐릭터 혼착 검수'),help,status);
  select('적용 방식','layered-qa-mode',[['off','기존 외형'],['equip','실제 착용 장비'],['sample','혼착 견본']],value=>mode.source=value);
  select('체형','layered-qa-body',Object.entries(types),value=>mode.body=value);
  const names={pungjin:'풍진',heukcheon:'흑천',rift:'이계'};
  for(const [slot,label] of [['hat','삿갓'],['armor','갑의'],['pants','바지'],['shoes','신']]){
    const values=Object.entries(names);
    if(slot==='hat')values.push(['none','삿갓 벗기']);
    select(label,'layered-qa-'+slot,values,value=>{mode.sample[slot]=value;}).value=mode.sample[slot];
  }
  const weaponNames={fist:'권갑',sword:'검',saber:'도',spear:'창',axe:'부'};
  const weaponOptions=supported.flatMap(set=>kinds.map(kind=>[set+'_'+kind,names[set]+' '+weaponNames[kind]]));
  weaponOptions.push(['none','맨손']);
  select('무기','layered-qa-weapon',weaponOptions,value=>mode.sample.weapon=value).value=mode.sample.weapon;
  const compare=make('a','네 체형 나란히 보기');compare.href=new URL('네_체형_풍진_검수.html',textureRoot).href;compare.target='_blank';compare.rel='noopener';
  const close=make('button','필드에서 보기','layered-qa-close');close.type='button';close.className='ghost sm';close.onclick=()=>panel.close();
  footer.append(compare,close);panel.append(footer);document.body.append(panel);
  const launch=make('button','혼착 검수','b-layered-qa');launch.type='button';
  launch.onclick=()=>{if(!panel.open){report();panel.showModal();}};
  const gameHud=drawHud;
  drawHud=function(...args){
    const result=gameHud(...args);
    const anchor=document.getElementById('binv');
    if(running&&anchor?.isConnected&&launch.parentNode!==anchor.parentNode)anchor.after(launch);
    return result;
  };
  const pauseGame=hardPause;
  hardPause=function(...args){return panel.open||pauseGame(...args);};
  window.TexturedLayeredCharacter?.ready.then(report,()=>{status.textContent='복식 검수 그림을 불러오지 못했습니다.';});
}
