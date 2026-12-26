/* Shared viewport-independent character renderer. The demo art is supplied by slot records. */
(function(root){
  'use strict';
  const bodyTypes = {
    male: {shoulder:22, hip:14, height:1, skin:'#bd9272', hair:'#25262a', face:'#6c4e40'},
    female: {shoulder:17.5, hip:15, height:.96, skin:'#c49b82', hair:'#20202b', face:'#6f5046'},
    elder: {shoulder:20.5, hip:13, height:.95, skin:'#b48e72', hair:'#c2c4c8', face:'#705447', stoop:4},
    elderFemale: {shoulder:16.5, hip:13.5, height:.91, skin:'#b48f77', hair:'#b4b1ab', face:'#72584a', stoop:4.5}
  };
  const parts = {
    hat:{none:{name:'미착용'},pungjin:{name:'풍진 삿갓',edge:'#3d281b',light:'#cda36a',mid:'#a27b4d'},
      heukcheon:{name:'흑천 삿갓',edge:'#171c26',light:'#7e8796',mid:'#313949'}},
    armor:{none:{name:'수련복',edge:'#39343b',light:'#bcb4aa',mid:'#7b746f',belt:'#453b3a'},
      pungjin:{name:'풍진 갑의',edge:'#41342b',light:'#ad9973',mid:'#76644c',belt:'#8a5843'},
      heukcheon:{name:'흑천 갑의',edge:'#191d2a',light:'#626c83',mid:'#292e3f',belt:'#712d3a'},
      rift:{name:'이계 갑의',edge:'#2b2a2b',light:'#a7a8a4',mid:'#55545a',belt:'#62506b'}},
    pants:{none:{name:'수련 바지',edge:'#302c30',light:'#7e7b79',mid:'#524e51'},
      pungjin:{name:'풍진 바지',edge:'#322d26',light:'#938470',mid:'#5e5345'},
      heukcheon:{name:'흑천 바지',edge:'#171b23',light:'#566174',mid:'#2c3343'}},
    shoes:{none:{name:'수련 신',edge:'#25242a',light:'#64626b',mid:'#4a464a'},
      pungjin:{name:'풍진 신',edge:'#2a261f',light:'#8e775f',mid:'#544332'},
      heukcheon:{name:'흑천 신',edge:'#111821',light:'#687487',mid:'#343b4b'}},
    weapon:{none:{name:'맨손'},
      pungjin_sword:{name:'풍진 검',shape:'sword',reach:54,wide:3.5,edge:'#383544',light:'#d7e2e8',mid:'#8195a3',grip:'#74604b'},
      rift_sword:{name:'이계 검',shape:'sword',reach:67,wide:5,edge:'#342d49',light:'#eeeafc',mid:'#8e86ae',grip:'#60537a'},
      rift_saber:{name:'이계 도',shape:'saber',reach:64,wide:8,edge:'#342d49',light:'#eeeafc',mid:'#8e86ae',grip:'#60537a'}}
  };
  const at=(x,y)=>({x,y});
  const tip=(point,length,angle)=>at(point.x+Math.cos(angle)*length,point.y+Math.sin(angle)*length);
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  const angle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
  function equipment(slots={}){
    return Object.fromEntries(Object.keys(parts).map(slot=>[slot,parts[slot][slots[slot]]?slots[slot]:'none']));
  }
  function poseFor({body='male',view='front',action='stand',phase=0}={}){
    const size=bodyTypes[body]||bodyTypes.male;
    const t=phase*2*Math.PI, side=view==='side',back=view==='back',walking=action==='walk',air=action==='fly',slash=action==='slash';
    const sway=walking?Math.sin(t)*3.5:air?2.5:slash?Math.sin(phase*Math.PI)*7:0;
    const bob=walking?Math.abs(Math.sin(t))*2.6:air?14+Math.sin(t)*2:slash?Math.sin(phase*Math.PI)*-4:Math.sin(t)*.7;
    const spread=side?.42:1, torsoTwist=slash?Math.cos(phase*Math.PI)*5:0;
    const hip=at(sway,-79*size.height-bob);
    const chest=at(sway+(side?3:0)+(size.stoop||0)+torsoTwist,-130*size.height-bob);
    const head=at(chest.x+(side?3:0),chest.y-22);
    const joints={hip,chest,head};
    for(const [tag,sign] of [['L',-1],['R',1]]){
      const step=(walking?Math.sin(t)*13:slash?6:air?-5:0)*sign;
      const foot=at(sign*(side?10:14)+step,walking?-Math.max(0,Math.cos(t)*sign)*12:air?-bob-5:0);
      const pelvis=at(hip.x+sign*size.hip*spread,hip.y);
      const knee=at((pelvis.x+foot.x)/2+(side?5:sign*3),(pelvis.y+foot.y)/2-(air?4:0));
      const shoulder=at(chest.x+sign*size.shoulder*spread,chest.y+2);
      const upper=slash?(tag==='R'?.9+phase*1.9:1.15+sign*.28):1.56-sign*.23+(walking?sign*Math.sin(t)*.65:0)+(air?sign*.4:0);
      const lower=slash?(tag==='R'?-.18+phase*1.1:1.3-sign*.4):upper+sign*.28;
      const elbow=tip(shoulder,22*size.height,upper);
      const hand=tip(elbow,21*size.height,lower);
      joints[tag]={pelvis,knee,foot,shoulder,elbow,hand};
    }
    const grip=slash?-.44+phase*3.55:air?.52:1.04+(walking?Math.sin(t)*.23:0);
    return {size,view,back,side,air,joints,grip,mirror:back?true:false};
  }
  function polygon(ctx,points,fill,stroke,line=1.2){
    ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);
    for(const point of points.slice(1))ctx.lineTo(point.x,point.y);
    ctx.closePath();ctx.fillStyle=fill;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke();}
  }
  function gradient(ctx,x,y,x2,y2,a,b){
    const color=ctx.createLinearGradient(x,y,x2,y2);color.addColorStop(0,a);color.addColorStop(1,b);return color;
  }
  function ellipse(ctx,x,y,rx,ry,fill,stroke){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    if(stroke){ctx.lineWidth=1;ctx.strokeStyle=stroke;ctx.stroke();}
  }
  function bone(ctx,a,b,start,end,palette){
    const tilt=angle(a,b)+Math.PI/2;
    const al=tip(a,start,tilt),ar=tip(a,start,tilt+Math.PI),br=tip(b,end,tilt+Math.PI),bl=tip(b,end,tilt);
    polygon(ctx,[al,ar,br,bl],gradient(ctx,al.x,al.y,ar.x,ar.y,palette.light,palette.mid),palette.edge);
  }
  function strokes(ctx,coords,color,width=1.25){
    ctx.beginPath();ctx.moveTo(coords[0].x,coords[0].y);
    for(const p of coords.slice(1))ctx.lineTo(p.x,p.y);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function leg(ctx,b,pants,shoe){
    bone(ctx,b.pelvis,b.knee,8.8,6.5,pants);bone(ctx,b.knee,b.foot,6.5,4.5,pants);
    strokes(ctx,[at(b.pelvis.x-2,b.pelvis.y+6),at(b.knee.x+1,b.knee.y-3),at(b.foot.x+1,b.foot.y-10)],pants.light);
    polygon(ctx,[at(b.foot.x-5,b.foot.y-15),at(b.foot.x+5,b.foot.y-15),at(b.foot.x+12,b.foot.y-3),
      at(b.foot.x+11,b.foot.y),at(b.foot.x-6,b.foot.y)],gradient(ctx,b.foot.x,b.foot.y-16,b.foot.x,b.foot.y,shoe.light,shoe.mid),shoe.edge);
  }
  function arm(ctx,b,palette,size){
    bone(ctx,b.shoulder,b.elbow,8,6.6,palette);
    bone(ctx,b.elbow,tip(b.hand,4,angle(b.hand,b.elbow)),6.4,5.7,palette);
    ellipse(ctx,b.hand.x,b.hand.y,4.9,5.2,size.skin,size.face);
  }
  function torso(ctx,pose,palette){
    const {chest,hip}=pose.joints,w=pose.size.shoulder*(pose.side?.64:1),h=pose.size.hip*(pose.side?.75:1);
    const shape=[at(chest.x-w,chest.y),at(chest.x+w,chest.y+1),at(hip.x+h,hip.y),at(hip.x-h,hip.y)];
    polygon(ctx,shape,gradient(ctx,chest.x-w,chest.y,chest.x+w,hip.y,palette.light,palette.mid),palette.edge);
    for(const sign of [-1,1]){
      const end=hip.x+sign*(h+5.5);
      polygon(ctx,[at(hip.x+sign*(h-2),hip.y-3),at(hip.x+sign*2,hip.y-1),at(hip.x+sign*5,hip.y+33),at(end,hip.y+27)],
        gradient(ctx,hip.x,hip.y,end,hip.y+27,palette.mid,palette.light),palette.edge);
      strokes(ctx,[at(hip.x+sign*6,hip.y+4),at(hip.x+sign*8,hip.y+16),at(hip.x+sign*10,hip.y+27)],palette.edge);
    }
    if(pose.back)strokes(ctx,[at(chest.x,chest.y+4),at(hip.x,hip.y-5)],palette.edge,2);
    else{
      strokes(ctx,[at(chest.x-w*.45,chest.y+1),at(chest.x,chest.y+17),at(hip.x+h*.7,hip.y-4)],palette.edge,4);
      strokes(ctx,[at(chest.x+w*.42,chest.y+1),at(chest.x-5,chest.y+20),at(hip.x-h*.7,hip.y-7)],palette.light,2);
    }
    polygon(ctx,[at(hip.x-h-2,hip.y-6),at(hip.x+h+2,hip.y-6),at(hip.x+h+1,hip.y+1),at(hip.x-h,hip.y+2)],palette.belt,palette.edge);
  }
  function face(ctx,pose){
    const {head,chest}=pose.joints,size=pose.size;
    bone(ctx,at(chest.x,chest.y+3),at(head.x,head.y+8),6,6,{light:size.skin,mid:size.skin,edge:size.face});
    ellipse(ctx,head.x,head.y,pose.side?8.6:10.2,12,pose.back?size.hair:size.skin,size.face);
    ctx.beginPath();ctx.ellipse(head.x,head.y-4,10.6,10.4,0,Math.PI,Math.PI*2);ctx.lineTo(head.x+10.2,head.y+1);
    ctx.quadraticCurveTo(head.x+4,head.y-2,head.x+1,head.y-6);ctx.lineTo(head.x-9,head.y+1);
    ctx.fillStyle=size.hair;ctx.fill();
    if(pose.back)return;
    const x=head.x+(pose.side?5:0);
    strokes(ctx,[at(x-3,head.y-1),at(x+1,head.y-1)],size.face);
    if(!pose.side)strokes(ctx,[at(x+4,head.y-1),at(x+7,head.y-1)],size.face);
    if(size.stoop)polygon(ctx,[at(x-5,head.y+5),at(x+5,head.y+4),at(x+1,head.y+16)],size.hair,size.face,1);
  }
  function hat(ctx,head,palette){
    ellipse(ctx,head.x,head.y-5,25,4.4,palette.edge,palette.edge);
    polygon(ctx,[at(head.x-24,head.y-6),at(head.x-8,head.y-19),at(head.x-2,head.y-23),
      at(head.x+4,head.y-23),at(head.x+10,head.y-18),at(head.x+24,head.y-6)],
      gradient(ctx,head.x-18,head.y-14,head.x+19,head.y-9,palette.light,palette.mid),palette.edge);
    for(let i=-18;i<20;i+=6)strokes(ctx,[at(head.x+i*.29,head.y-19),at(head.x+i,head.y-7)],palette.mid,.65);
  }
  function weapon(ctx,hand,rotation,palette){
    ctx.save();ctx.translate(hand.x,hand.y);ctx.rotate(rotation);
    const range=palette.reach,width=palette.wide;
    polygon(ctx,[at(-12,-2.3),at(5,-2.3),at(5,2.3),at(-12,2.3)],palette.grip,palette.edge);
    polygon(ctx,[at(4,-7),at(7,-7),at(7,7),at(4,7)],palette.mid,palette.edge);
    const outline=palette.shape==='saber'?[at(8,-width*.6),at(8+range*.75,-width*.66),at(10+range,-width*1.7),at(3+range,width*.2),at(8+range*.76,width*.65),at(8,width*.6)]:
      [at(8,-width),at(8+range*.86,-width*.66),at(9+range,0),at(8+range*.85,width*.63),at(8,width)];
    polygon(ctx,outline,gradient(ctx,8,-width,8,width,palette.light,palette.mid),palette.edge,.8);
    strokes(ctx,[at(9,0),at(8+range*.88,palette.shape==='saber'?-width*.61:0)],palette.light,.8);
    ctx.restore();
  }
  function render(ctx,options={}){
    const slots=equipment(options.slots),pose=poseFor(options),j=pose.joints;
    const armor=parts.armor[slots.armor],pants=parts.pants[slots.pants],shoes=parts.shoes[slots.shoes];
    const far=pose.back?'R':'L',near=far==='R'?'L':'R';
    const drawWeapon=()=>{if(slots.weapon!=='none')weapon(ctx,j.R.hand,pose.grip,parts.weapon[slots.weapon]);};
    ctx.save();ctx.translate(options.x||0,options.y||0);ctx.scale(options.scale||1,options.scale||1);
    if((options.mirror&&!pose.mirror)||(!options.mirror&&pose.mirror))ctx.scale(-1,1);
    if(options.alpha!==undefined)ctx.globalAlpha*=clamp(options.alpha,0,1);
    ctx.lineCap='round';ctx.lineJoin='round';
    ellipse(ctx,0,0,pose.air?17:23,3.1,'#14111765');
    arm(ctx,j[far],armor,pose.size);if(far==='R')drawWeapon();
    leg(ctx,j[far],pants,shoes);leg(ctx,j[near],pants,shoes);
    torso(ctx,pose,armor);face(ctx,pose);
    if(slots.hat!=='none')hat(ctx,j.head,parts.hat[slots.hat]);
    arm(ctx,j[near],armor,pose.size);if(near==='R')drawWeapon();
    ctx.restore();
    return {slots,hand:j.R.hand,weaponAngle:pose.grip,body:options.body||'male',action:options.action||'stand'};
  }
  function fromEquipped(equip={}){
    const slots={};
    for(const [slot,id] of Object.entries(equip)){
      if(!id||!Object.hasOwn(parts,slot))continue;
      const set=/^(?:Spj|G0|S0)_/i.test(id)?'pungjin':id.startsWith('T_')?'heukcheon':id.startsWith('IR_')?'rift':null;
      if(!set)continue;
      slots[slot]=slot==='weapon'?set+'_'+id.split('_').at(-1):set;
    }
    return equipment(slots);
  }
  root.LayeredCharacter={bodyTypes,parts,equipment,poseFor,render,fromEquipped};
})(typeof window==='object'?window:globalThis);
