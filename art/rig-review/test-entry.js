/* Independent opt-in layer view for the all-master build. Never writes character data. */
if(typeof RELEASE_TEST_BUILD!=='undefined'&&RELEASE_TEST_BUILD){
  const textureRoot=new URL('.',document.currentScript.src);
  const drawLegacy=packHero;
  const textures=window.TexturedLayeredCharacter;
  const kinds=['fist','sword','saber','spear','axe'];
  const starterWeapons={w_cgg:'fist',w_cg:'sword',w_yy:'saber',w_bcc:'spear',w_gsb:'axe'};
  const craftedSets={L_:'taeheo',U_:'geongon',Z_:'muryang'};
  const accessorySlots=[['neck','목걸이'],['acc','옥패'],['ring','반지 첫째 칸'],['ring2','반지 둘째 칸'],['goldenSymbol','황금단 상징']];
  const types={male:'남성',female:'여성',elder:'노년 남성',elderFemale:'노년 여성'};
  const mode={source:'off',body:'male',sample:{hat:'pungjin',armor:'pungjin',pants:'pungjin',shoes:'pungjin',weapon:'rift_sword'}};
  const storeSlots=()=>Object.fromEntries(['hat','armor','pants','shoes'].map(slot=>[slot,slotSet(P.equip[slot],slot)]));
  function slotSet(id,slot){
    if(!id)return slot==='hat'?'none':null;
    if(id===gsetId(0,slot))return 'pungjin';
    if(id==='T_'+slot)return 'heukcheon';
    if(id==='IR_'+slot)return 'rift';
    if(id==='ER_'+slot)return 'iron';
    if(id===gsetId(1,slot))return 'seokrin';
    if(id===gsetId(2,slot))return 'hanwol';
    if(id===gsetId(3,slot))return 'noejeong';
    if(id===gsetId(4,slot))return 'jeokha';
    if(id===gsetId(5,slot))return 'cheonwon';
    if(id==='R_'+slot)return 'saint';
    const prefix=id.slice(0,2);
    if(craftedSets[prefix]&&id===prefix+slot)return craftedSets[prefix];
    if(['C0_', 'C1_', 'C2_'].some(prefix=>id===prefix+slot))return 'starter';
    return null;
  }
  function currentLook(){
    if(mode.source==='sample')return mode.sample;
    if(mode.source!=='equip'&&mode.source!=='visual')return null;
    const form=mode.source==='visual'&&currentForm();
    if(mode.source==='visual'&&!form)return null;
    const slots=form?{
      hat:form==='golden'&&window.setHatIsOff?.(10)?'none':form,
      armor:form,pants:form,shoes:form
    }:storeSlots();
    if(Object.values(slots).includes(null))return null;
    const id=P.equip.weapon;
    const kind=ITEMS[id]?.weapon;
    const set=starterWeapons[id]===kind&&kind?'starter':kinds.includes(kind)?slotSet(id,kind):null;
    const weapon=set?set+'_'+kind:'none';
    if(id&&!textures.weapons[weapon])return null;
    const accessories={};
    for(const [part] of accessorySlots){
      const item=P.equip[part];
      const entry=textures.accessories[item];
      if(entry&&entry.slots.includes(part))accessories[part]=item;
    }
    return {...slots,...accessories,weapon};
  }
  function currentForm(){
    if(textures.sets.golden&&Q.transmog==='golden-corps'&&hasGoldenCorpsSymbol()&&visualSetLv()===10)return 'golden';
    if(textures.sets.saint&&heroLookKey()==='sageV2')return 'saint';
    return null;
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
  const help=make('p','복식과 무기를 부위별로 골라 검수합니다. 견본은 장착 장비와 저장에 영향을 주지 않습니다.');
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
    status.textContent={
      sample:'선택한 혼착 견본을 필드에 표시합니다.',
      equip:'실제로 착용한 장비를 필드에 표시합니다.',
      visual:'현재 선택한 형상변환과 실제 착용한 무기·장신구를 필드에 표시합니다.'
    }[mode.source];
  }
  panel.append(make('h2','캐릭터 혼착 검수'),help,status);
  const modes=[['off','기존 외형'],['equip','실제 착용 장비'],['sample','혼착 견본']];
  if(textures.sets.saint||textures.sets.golden)modes.push(['visual','현재 형상변환']);
  select('적용 방식','layered-qa-mode',modes,value=>mode.source=value);
  select('체형','layered-qa-body',Object.entries(types),value=>mode.body=value);
  const names=textures.sets;
  for(const [slot,label] of [['hat','삿갓'],['armor','갑의'],['pants','바지'],['shoes','신']]){
    const values=Object.entries(names);
    if(slot==='hat')values.push(['none','삿갓 벗기']);
    select(label,'layered-qa-'+slot,values,value=>{mode.sample[slot]=value;}).value=mode.sample[slot];
  }
  const weaponOptions=Object.entries(textures.weapons).map(([id,weapon])=>[id,weapon.label]);
  weaponOptions.push(['none','맨손']);
  select('무기','layered-qa-weapon',weaponOptions,value=>mode.sample.weapon=value).value=mode.sample.weapon;
  for(const [slot,label] of accessorySlots){
    const options=Object.entries(textures.accessories)
      .filter(([,entry])=>entry.slots.includes(slot)).map(([id,entry])=>[id,entry.label]);
    if(options.length)select(label,'layered-qa-'+slot,[['','착용 안 함'],...options],value=>mode.sample[slot]=value);
  }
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
