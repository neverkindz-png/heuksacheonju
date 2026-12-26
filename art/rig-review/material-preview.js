/* Front-direction art proof. The body and weapons do not share a texture or pose record. */
(() => {
  'use strict';
  const assetBase=new URL('.',document.currentScript.src);
  const asset=source=>{
    const image=new Image();image.src=new URL(source,assetBase).href;return image;
  };
  const cloth=asset('art/pungjin-atlas.png'),heads=asset('art/heads-atlas.png');
  const turningCloth=asset('art/pungjin-turn-atlas.png'),turningHeads=asset('art/heads-turn-atlas.png');
  const hands=asset('art/hands-atlas.png');
  const craftedHeadgear=asset('art/crafted-headgear.png');
  const weaponSets={pungjin:'풍진',heukcheon:'흑천',rift:'이계',iron:'철혈',seokrin:'석린',starter:'무명',saint:'검성',
    hanwol:'한월',noejeong:'뇌정',jeokha:'적하',cheonwon:'천원',taeheo:'태허',geongon:'건곤',muryang:'무량'};
  const sets={...weaponSets,golden:'황금단 도포'};
  const weaponNames={fist:'권갑',sword:'검',saber:'도',spear:'창',axe:'부'};
  const weapons={};
  // Accessories use the clothing rig's joints and do not affect its pose.
  const relicJewelry=asset('art/saint-jewelry.png');
  const ringSlots=['ring','ring2'];
  const rareJewelry=asset('art/rare-jewelry.png');
  const goldenSymbol=asset('art/golden-symbol.png');
  const accessories={
    R_acc:{image:relicJewelry,rect:[94,40,409,612],slots:['acc'],label:'검성의 옥패'},
    R_neck:{image:relicJewelry,rect:[550,34,520,621],slots:['neck'],label:'청심'},
    R_ring:{image:relicJewelry,rect:[1138,160,443,391],slots:ringSlots,label:'검성의 반지 · 음'},
    R_ring2:{image:relicJewelry,rect:[1674,151,458,402],slots:ringSlots,label:'검성의 반지 · 양'},
    J_valley:{image:rareJewelry,rect:[114,131,561,494],slots:ringSlots,label:'청류반지'},
    J_adept:{image:rareJewelry,rect:[810,27,551,665],slots:['neck'],label:'현철목걸이'},
    J_ash:{image:rareJewelry,rect:[1503,78,603,574],slots:ringSlots,label:'이계의 심환'},
    golden_corps_symbol:{image:goldenSymbol,rect:[0,0,128,128],slots:['goldenSymbol'],label:'황금단 상징'}
  };
  const craftedJewelry=asset('art/crafted-jewelry.png');
  const craftedJewelryRects=[
    [[79,10,273,393],[452,8,336,407],[856,63,333,299]],
    [[79,429,273,397],[452,426,336,403],[856,484,333,299]],
    [[83,850,272,394],[452,847,336,405],[856,905,333,298]]
  ];
  for(const [tier,prefix] of ['L','U','Z'].entries()){
    const label=['태허','건곤','무량'][tier];
    for(const [index,[slot,slots,name]] of [['acc',['acc'],'옥패'],['neck',['neck'],'목걸이'],['ring',ringSlots,'반지']].entries()){
      accessories[prefix+'_'+slot]={image:craftedJewelry,rect:craftedJewelryRects[tier][index],slots,label:label+' '+name};
    }
  }
  const huntJewelry=asset('art/hunt-jewelry.png');
  const huntJewelryRows=[
    {prefix:'Spj_',name:'풍진',rects:[[106,12,251,342],[408,28,277,326],[748,65,285,264],[1096,63,287,265]]},
    {prefix:'T_',name:'흑천',rects:[[106,366,246,340],[409,381,274,324],[747,416,289,264],[1095,413,293,267]]},
    {prefix:'IR_',name:'이계',rects:[[104,716,253,352],[407,729,277,335],[746,775,291,262],[1094,773,294,263]]}
  ];
  const huntJewelrySlots=[['acc',['acc'],'옥패'],['neck',['neck'],'목걸이'],['ring',ringSlots,'반지 · 음'],['ring2',ringSlots,'반지 · 양']];
  for(const {prefix,name,rects} of huntJewelryRows){
    for(const [index,[part,slots,label]] of huntJewelrySlots.entries()){
      accessories[prefix+part]={image:huntJewelry,rect:rects[index],slots,label:name+' '+label};
    }
  }
  const namedWeapons={
    starter:{fist:'철권갑',sword:'청강검',saber:'유엽도',spear:'백철창',axe:'개산부'},
    saint:{fist:'검성의 권갑 · 무형',sword:'검성의 검 · 무명',saber:'검성의 도 · 무한',spear:'검성의 창 · 무극',axe:'검성의 부 · 무애'}
  };
  const mounts={
    pungjin:{sword:[[99,25],[15,117]],saber:[[94,31],[15,112]],spear:[[60,69],[112,10]],axe:[[61,68],[107,24]]},
    heukcheon:{sword:[[91,34],[18,116]],saber:[[92,34],[15,116]],spear:[[62,67],[113,10]],axe:[[60,67],[106,22]]},
    rift:{sword:[[26,100],[116,8]],saber:[[23,102],[115,12]],spear:[[60,68],[116,10]],axe:[[60,67],[108,24]]},
    iron:{sword:[[82,312],[357,27]],saber:[[96,311],[328,24]],spear:[[129,268],[358,19]],axe:[[110,269],[280,78]]},
    seokrin:{sword:[[83,307],[351,25]],saber:[[92,310],[329,18]],spear:[[125,262],[352,18]],axe:[[118,272],[261,66]]},
    starter:{sword:[[88,305],[359,14]],saber:[[99,308],[324,22]],spear:[[130,273],[361,18]],axe:[[117,281],[277,77]]},
    saint:{sword:[[88,308],[357,16]],saber:[[96,312],[323,17]],spear:[[131,275],[360,12]],axe:[[129,274],[274,74]]},
    hanwol:{sword:[[84,309],[366,20]],saber:[[98,309],[330,20]],spear:[[133,277],[378,15]],axe:[[112,279],[286,79]]},
    noejeong:{sword:[[86,305],[361,13]],saber:[[90,314],[333,12]],spear:[[133,271],[378,10]],axe:[[128,276],[284,72]]},
    jeokha:{sword:[[82,312],[372,17]],saber:[[88,314],[328,14]],spear:[[114,274],[384,11]],axe:[[113,280],[287,74]]},
    cheonwon:{sword:[[80,316],[373,13]],saber:[[82,317],[331,10]],spear:[[117,270],[385,7]],axe:[[117,273],[287,77]]},
    taeheo:{sword:[[68,254],[310,13]],saber:[[79,251],[263,12]],spear:[[101,234],[307,10]],axe:[[103,236],[221,61]]},
    geongon:{sword:[[68,251],[310,13]],saber:[[80,250],[266,11]],spear:[[102,231],[308,11]],axe:[[102,235],[221,60]]},
    muryang:{sword:[[67,250],[310,12]],saber:[[79,250],[266,11]],spear:[[103,232],[309,11]],axe:[[102,234],[223,61]]}
  };
  const gauntletRects={iron:[0,0,153,242],seokrin:[0,0,157,281],starter:[0,0,158,253],saint:[0,0,165,295],
    hanwol:[0,0,174,261],noejeong:[0,0,163,303],jeokha:[0,0,181,270],cheonwon:[0,0,163,313],
    taeheo:[0,0,150,256],geongon:[0,0,150,256],muryang:[0,0,150,256]};
  for(const [set,label] of Object.entries(weaponSets))for(const [kind,name] of Object.entries(weaponNames)){
    const [origin,tip]=mounts[set][kind]||[null,null];
    weapons[set+'_'+kind]={label:namedWeapons[set]?.[kind]||label+' '+name,kind,image:asset('art/'+set+'-'+kind+'.png'),origin,tip,rect:gauntletRects[set],
      size:({sword:54,saber:57,spear:62,axe:54}[kind]||0)*(set==='rift'?1.12:1)};
  }
  const pieces={
    vest:[409,73,252,297], tails:[767,68,243,311], hat:[1071,125,362,166],
    upperArm:[112,421,151,319], forearm:[479,425,112,327],
    thigh:[768,419,225,334], shin:[1156,419,192,329], boot:[62,805,259,225]
  };
  const faces={male:[150,20,385,580],female:[759,61,337,539],elder:[171,647,368,562],elderFemale:[745,700,365,503]};
  const sideFaces={male:[73,4,348,420],female:[525,20,317,405],elder:[945,10,337,428],elderFemale:[1394,48,331,384]};
  const backFaces={male:[101,447,289,409],female:[538,462,267,394],elder:[969,450,291,408],elderFemale:[1402,496,290,368]};
  const handRects={male:[83,48,426,585],female:[653,61,368,557],elder:[1153,46,434,590],elderFemale:[1741,65,365,563]};
  const sideCloth={vest:[138,35,245,391],tails:[966,31,281,408],hat:[47,543,354,240],forearm:[998,470,256,386]};
  const backCloth={vest:[523,30,306,392],tails:[1380,33,308,407],hat:[451,546,433,215],boot:[1445,484,187,344]};
  const costumeAtlases={
    golden:{image:asset('art/golden-atlas.png'),vest:[[104,24,211,344],[480,21,167,342],[801,24,207,336]],
      tails:[[58,371,299,350],[449,371,210,349],[769,372,286,348]],
      hatImage:asset('art/golden-hood.png'),hatViews:[[0,0,32,38],[32,0,32,38],[64,0,32,38]],
      hatWidths:[1.2,1.17,1.2],hatHeights:[36,36,36],hatOffset:-23,
      upperArm:[1160,381,180,325],forearm:[123,756,150,303],thigh:[422,745,234,328],shin:[813,755,162,313],
      boot:[1139,787,253,259],tailHeight:70},
    taeheo:{image:asset('art/taeheo-atlas.png'),vest:[[74,46,277,320],[472,48,174,327],[769,48,271,317]],
      tails:[[71,399,277,311],[450,400,207,310],[768,397,268,311]],
      hatImage:craftedHeadgear,hatViews:[[109,19,259,359],[526,22,189,352],[921,18,264,359]],
      hatWidths:[1.17,.94,1.17],hatHeights:[30,31,30],hatOffset:-32,
      flipSideHat:true,faceWindows:[[0,0,.53,12],[.11,0,.55,12]],
      upperArm:[1186,395,155,320],forearm:[135,770,136,282],thigh:[448,747,197,315],shin:[833,765,150,298],
      boot:[1157,813,215,229],tailHeight:59},
    geongon:{image:asset('art/geongon-atlas.png'),vest:[[54,36,316,322],[480,37,173,324],[748,38,314,317]],
      tails:[[57,388,310,332],[437,385,224,334],[750,387,305,331]],
      hatImage:craftedHeadgear,hatViews:[[98,392,279,375],[490,393,293,380],[911,392,282,378]],
      hatWidths:[1.2,1.22,1.2],hatHeights:[37,37,37],hatOffset:-28,
      flipSideHat:true,faceWindows:[[0,4,.36,11],[.33,4,.32,11]],
      upperArm:[1166,380,176,339],forearm:[136,757,138,290],thigh:[445,745,210,318],shin:[821,759,150,301],
      boot:[1152,801,223,235],tailHeight:54},
    muryang:{image:asset('art/muryang-atlas.png'),vest:[[76,37,276,314],[472,35,168,318],[757,32,284,315]],
      tails:[[48,363,335,357],[442,365,229,357],[747,365,314,356]],
      hatImage:craftedHeadgear,hatViews:[[106,789,271,386],[483,791,304,382],[910,790,287,383]],
      hatWidths:[1.2,1.17,1.2],hatHeights:[39,39,39],hatOffset:-23,
      flipSideHat:true,faceWindows:[[0,-1,.34,10],[.27,-2,.23,9]],
      upperArm:[1170,368,169,340],forearm:[134,753,136,295],thigh:[442,740,216,324],shin:[830,756,154,304],
      boot:[1143,801,248,233],tailHeight:57},
    jeokha:{image:asset('art/jeokha-atlas.png'),vest:[[71,42,286,320],[476,40,174,321],[764,40,286,318]],
      tails:[[49,384,318,338],[450,384,208,334],[754,383,310,337]],hat:[1091,109,333,174],
      upperArm:[1174,388,154,333],forearm:[137,757,141,300],thigh:[437,744,226,321],shin:[826,759,158,305],
      boot:[1148,791,240,248],tailHeight:52,hatWidth:43,hatHeight:19,hatOffset:-22},
    cheonwon:{image:asset('art/cheonwon-atlas.png'),vest:[[80,43,257,333],[475,42,175,325],[772,41,264,318]],
      tails:[[55,387,309,344],[439,387,219,338],[752,388,326,337]],hat:[1092,92,346,167],
      upperArm:[1184,395,158,325],forearm:[140,761,135,296],thigh:[438,743,216,326],shin:[825,759,160,307],
      boot:[1151,806,234,232],tailHeight:54,hatWidth:45,hatHeight:19,hatOffset:-22},
    hanwol:{image:asset('art/hanwol-atlas.png'),vest:[[72,24,281,358],[472,25,177,352],[766,24,284,327]],
      tails:[[64,383,289,336],[449,383,198,327],[762,383,294,336]],hat:[1137,58,240,241],
      upperArm:[1183,381,159,332],forearm:[132,755,135,303],thigh:[429,745,233,322],shin:[815,742,181,320],
      boot:[1143,796,244,238],tailHeight:48,hatWidth:33,hatHeight:34},
    noejeong:{image:asset('art/noejeong-atlas.png'),vest:[[74,37,280,340],[480,34,173,343],[767,39,282,327]],
      tails:[[63,392,303,326],[450,394,208,326],[758,393,299,326]],
      hatImage:asset('art/noejeong-band.png'),hatViews:[[53,216,628,202],[742,231,685,291],[1475,212,647,350]],
      hatWidths:[1.01,1.18,1.01],hatHeights:[7,10,12],hatOffset:-10,
      upperArm:[1175,399,164,321],forearm:[136,761,135,300],thigh:[431,746,237,320],shin:[824,758,160,308],
      boot:[1144,803,247,238],tailHeight:48},
    starter:{image:asset('art/starter-atlas.png'),vest:[[87,46,251,329],[478,49,171,319],[783,47,245,315]],
      tails:[[66,399,287,310],[443,398,208,310],[764,400,283,305]],hat:[1117,101,285,167],
      upperArm:[1179,396,151,309],forearm:[143,768,129,280],thigh:[441,751,219,309],shin:[830,759,158,300],
      boot:[1147,814,234,213],tailHeight:45,hatWidth:39,hatHeight:22},
    saint:{image:asset('art/saint-atlas.png'),vest:[[92,26,238,339],[480,31,175,335],[789,33,238,328]],
      tails:[[50,382,325,336],[434,382,235,335],[747,384,326,333]],hat:[1170,57,174,308],
      upperArm:[1177,396,171,323],forearm:[138,762,134,291],thigh:[447,750,211,313],shin:[822,754,160,307],
      boot:[1151,811,234,224],tailHeight:53,hatWidth:21,hatHeight:37},
    iron:{image:asset('art/iron-atlas.png'),vest:[[86,54,248,234],[481,48,162,237],[780,52,250,237]],
      tails:[[76,400,269,292],[463,401,171,284],[779,400,262,292]],hat:[1158,92,199,170],
      upperArm:[1183,401,148,299],forearm:[145,774,123,269],thigh:[449,749,200,309],shin:[831,765,154,288],boot:[1150,811,224,216],tailHeight:42,hatWidth:28,hatHeight:18},
    seokrin:{image:asset('art/seokrin-atlas.png'),vest:[[96,44,205,293],[466,42,171,299],[799,42,212,298]],
      tails:[[74,398,242,305],[455,398,198,300],[786,398,232,305]],hat:[1160,51,201,269],
      upperArm:[1190,399,152,302],forearm:[129,774,135,270],thigh:[452,762,184,285],shin:[826,770,144,282],boot:[1151,822,241,192],tailHeight:42,hatWidth:27,hatHeight:34},
    heukcheon:{image:asset('art/heukcheon-atlas.png'),vest:[[91,30,188,174],[471,31,157,172],[800,32,214,174]],
      tails:[[72,397,219,302],[455,392,167,316],[796,394,226,309]],hat:[1110,102,316,157],
      upperArm:[1187,388,153,316],forearm:[119,759,122,292],thigh:[447,742,185,310],shin:[831,742,141,311],boot:[1153,803,230,198],tailHeight:68},
    rift:{image:asset('art/rift-atlas.png'),vest:[[142,6,154,169],[585,7,139,174],[983,7,155,170]],
      tails:[[114,334,211,275],[569,328,148,287],[968,327,208,284]],hat:[1345,46,313,174],
      upperArm:[1430,321,145,297],forearm:[147,623,143,293],thigh:[554,620,177,295],shin:[997,634,150,282],boot:[1387,674,235,207],tailHeight:49}
  };
  const builds={
    male:{arm:14.1,fore:12.8,head:21.5,vest:45,leg:22,shin:17.5,boot:22},
    female:{arm:11.5,fore:10.5,head:19.5,vest:36,leg:19,shin:15,boot:19},
    elder:{arm:13,fore:11.8,head:21.5,vest:42,leg:20.5,shin:16.2,boot:21},
    elderFemale:{arm:10.8,fore:10.2,head:19.7,vest:34.5,leg:18.4,shin:14.5,boot:18.2}
  };
  const vector=(from,to)=>[to.x-from.x,to.y-from.y];
  const center=(p,q)=>({x:(p.x+q.x)/2,y:(p.y+q.y)/2});
  function sprite(ctx,image,rect,x,y,w,h){ctx.drawImage(image,...rect,x,y,w,h);}
  function span(ctx,key,a,b,width,lead=0,overlap=0,flip=false,sheet=cloth,rect=pieces[key]){
    const [dx,dy]=vector(a,b);
    ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(dy,dx)-Math.PI/2);
    if(flip)ctx.scale(-1,1);
    sprite(ctx,sheet,rect,-width/2,-lead,width,Math.hypot(dx,dy)+lead+overlap);
    ctx.restore();
  }
  function boot(ctx,p,width,flip,back,look){
    ctx.save();ctx.translate(p.x,p.y);ctx.scale(flip?-1:1,1);
    if(look)sprite(ctx,look.image,look.boot,back?-width*.32:-width*.35,-19,width*(back?.72:1),19);
    else if(back)sprite(ctx,turningCloth,backCloth.boot,-width*.31,-19,width*.62,19);
    else sprite(ctx,cloth,pieces.boot,-width*.35,-19,width,19);
    ctx.restore();
  }
  function sword(ctx,weapon,hand,rotation,slashing){
    const dx=weapon.tip[0]-weapon.origin[0],dy=weapon.tip[1]-weapon.origin[1];
    const zoom=weapon.size/Math.hypot(dx,dy);
    const projectedAngle=slashing?Math.atan2(Math.sin(rotation)*.20,Math.cos(rotation)):rotation;
    const relativeLength=slashing?Math.max(.30,Math.abs(Math.cos(rotation))):1;
    ctx.save();ctx.translate(hand.x,hand.y);ctx.rotate(projectedAngle);
    ctx.scale(relativeLength,1);ctx.rotate(-Math.atan2(dy,dx));
    ctx.scale(zoom,zoom);ctx.drawImage(weapon.image,-weapon.origin[0],-weapon.origin[1]);ctx.restore();
  }
  function gauntlet(ctx,weapon,joint){
    const [dx,dy]=vector(joint.elbow,joint.hand);
    ctx.save();ctx.translate(joint.hand.x,joint.hand.y);ctx.rotate(Math.atan2(dy,dx)-Math.PI/2);
    sprite(ctx,weapon.image,weapon.rect||[0,12,64,105],-6,-11,12,16);ctx.restore();
  }
  function shadow(ctx,lift){
    ctx.beginPath();ctx.ellipse(0,0,lift?23:26,4,0,0,2*Math.PI);ctx.fillStyle='#20191280';ctx.fill();
  }
  function paintCharacter(ctx,x,y,scale,body,action,phase,weaponId,hat,view='front',mirror=false,alpha=1,slots={}){
    const p=LayeredCharacter.poseFor({body,view,action,phase}),{L,R,head,chest,hip}=p.joints;
    const spec=builds[body];
    const back=view==='back',side=view==='side',far=back?R:L,near=back?L:R;
    const direction=side?1:back?2:0;
    const coat=costumeAtlases[slots.armor],trousers=costumeAtlases[slots.pants],shoes=costumeAtlases[slots.shoes],hatLook=costumeAtlases[slots.hat];
    const weapon=weapons[weaponId];
    const fabric=side?sideCloth:back?backCloth:pieces,clothSheet=side||back?turningCloth:cloth;
    const vestWidth=spec.vest*(side?.75:1);
    const arm=(joint,behind)=>{
      span(ctx,'upperArm',joint.shoulder,joint.elbow,spec.arm*(coat?1.20:1),5,4,behind,coat?.image||cloth,coat?.upperArm||pieces.upperArm);
      if(joint===R&&weapon&&weapon.kind!=='fist')sword(ctx,weapon,R.hand,p.grip,action==='slash');
      span(ctx,'forearm',joint.elbow,joint.hand,spec.fore*(side?1.16:1),4,4,behind,
        coat?.image||(side?turningCloth:cloth),coat?.forearm||(side?sideCloth.forearm:pieces.forearm));
      if(weapon?.kind==='fist')gauntlet(ctx,weapon,joint);
      else{
        const ring=accessories[joint===L?slots.ring:slots.ring2];
        const [dx,dy]=vector(joint.elbow,joint.hand);
        const width=spec.fore*.66;
        ctx.save();ctx.translate(joint.hand.x,joint.hand.y);ctx.rotate(Math.atan2(dy,dx)-Math.PI/2);
        if(joint===L)ctx.scale(-1,1);
        sprite(ctx,hands,handRects[body],-width/2,-2,width,width*1.25);
        if(ring)sprite(ctx,ring.image,ring.rect,-1.4,2.3,2.8,2.8);
        ctx.restore();
      }
    };
    ctx.save();ctx.translate(x,y);ctx.scale(mirror?-scale:scale,scale);ctx.globalAlpha*=alpha;shadow(ctx,p.air);
    arm(far,true);
    for(const [leg,reverse] of [[far,!back],[near,back]]){
      span(ctx,'thigh',leg.pelvis,leg.knee,spec.leg,1,6,reverse,trousers?.image||cloth,trousers?.thigh||pieces.thigh);
      span(ctx,'shin',leg.knee,leg.foot,spec.shin,5,0,reverse,trousers?.image||cloth,trousers?.shin||pieces.shin);
      boot(ctx,leg.foot,spec.boot,side?false:reverse,back,shoes);
    }
    const belly=center(hip,chest);
    ctx.save();ctx.translate(hip.x,hip.y);
    ctx.rotate((hip.x-chest.x)*.011+(action==='walk'?Math.sin(phase*Math.PI*2)*.031:0));
    sprite(ctx,coat?.image||clothSheet,coat?.tails[direction]||fabric.tails,-vestWidth*.5,-4,vestWidth,coat?.tailHeight||38);ctx.restore();
    ctx.save();ctx.translate(belly.x,belly.y);
    ctx.rotate((hip.x-chest.x)*-.015);
    sprite(ctx,coat?.image||clothSheet,coat?.vest[direction]||fabric.vest,-vestWidth/2,chest.y-belly.y-8,vestWidth,hip.y-chest.y+10);ctx.restore();
    const necklace=accessories[slots.neck],tablet=accessories[slots.acc],symbol=accessories[slots.goldenSymbol];
    if(necklace&&!back){
      const width=vestWidth*(side?.22:.30);
      sprite(ctx,necklace.image,necklace.rect,chest.x-(side?width*.14:width/2),chest.y-3,width,width*.93);
    }
    if(tablet&&!back){
      const width=vestWidth*.16;
      sprite(ctx,tablet.image,tablet.rect,hip.x-vestWidth*.27,hip.y-5,width,width*2.25);
    }
    if(symbol&&!back){
      const size=vestWidth*.14;
      sprite(ctx,symbol.image,symbol.rect,chest.x+vestWidth*(side?.05:.22)-size/2,chest.y+1,size,size);
    }
    arm(near,false);
    const faceRect=(side?sideFaces:back?backFaces:faces)[body],headWidth=spec.head*(side?1.17:1);
    const drawFace=()=>sprite(ctx,side||back?turningHeads:heads,faceRect,head.x-headWidth/2,head.y-18,headWidth,32);
    const wearsDirectionalHat=hat&&hatLook?.hatViews;
    drawFace();
    if(wearsDirectionalHat){
      const width=headWidth*hatLook.hatWidths[direction];
      ctx.save();ctx.translate(head.x,head.y);
      if(side&&hatLook.flipSideHat)ctx.scale(-1,1);
      sprite(ctx,hatLook.hatImage,hatLook.hatViews[direction],-width/2,hatLook.hatOffset,width,hatLook.hatHeights[direction]);
      ctx.restore();
      const faceWindow=hatLook.faceWindows?.[direction];
      if(faceWindow){
        const [xOffset,yOffset,widthRatio,height]=faceWindow;
        ctx.save();ctx.beginPath();
        ctx.ellipse(head.x+headWidth*xOffset,head.y+yOffset,headWidth*widthRatio,height,0,0,2*Math.PI);
        ctx.clip();drawFace();ctx.restore();
      }
    }else if(hat){
      const width=hatLook?.hatWidth||52,height=hatLook?.hatHeight||19;
      const offset=hatLook?.hatOffset??(height>24?-37:-28);
      sprite(ctx,hatLook?.image||clothSheet,hatLook?.hat||fabric.hat,head.x-width/2,head.y+offset,width,height);
    }
    ctx.restore();
    return {x:mirror?-R.hand.x:R.hand.x,y:R.hand.y,angle:p.grip};
  }
  const textures=new Set([cloth,heads,turningCloth,turningHeads,hands,...Object.values(costumeAtlases).flatMap(c=>c.hatImage?[c.image,c.hatImage]:[c.image]),
    ...Object.values(weapons).map(w=>w.image),...Object.values(accessories).map(entry=>entry.image)]);
  const api={paintCharacter,loaded:false,weapons,sets,weaponSets,accessories};
  api.ready=Promise.all(Array.from(textures,image=>image.decode())).then(()=>{api.loaded=true;});
  window.TexturedLayeredCharacter=api;
  const $=id=>document.getElementById(id);
  const panels=[...document.querySelectorAll('canvas[data-body]')].map(canvas=>({canvas,ctx:canvas.getContext('2d')}));
  if(!panels.length)return;
  let mode='stand',weaponId='rift_sword',hat=false,zoom='large',view='front',previous=performance.now(),elapsed=0,playing=true;
  const slots={};
  for(const select of document.querySelectorAll('[data-costume]')){
    for(const [id,name] of Object.entries(sets))select.add(new Option(name,id));
    slots[select.dataset.costume]=select.value;
    select.onchange=()=>{slots[select.dataset.costume]=select.value;};
  }
  for(const select of document.querySelectorAll('[data-accessory]')){
    const slot=select.dataset.accessory;
    for(const [id,entry] of Object.entries(accessories)){
      if(entry.slots.includes(slot))select.add(new Option(entry.label,id));
    }
    select.onchange=()=>{if(select.value)slots[slot]=select.value;else delete slots[slot];};
    select.closest('label').hidden=select.options.length===1;
  }
  const weaponSelect=$('weapon-select');
  weaponSelect.add(new Option('맨손','none'));
  for(const [id,entry] of Object.entries(weapons))weaponSelect.add(new Option(entry.label,id));
  weaponSelect.value=weaponId;
  weaponSelect.onchange=()=>{weaponId=weaponSelect.value;pressed('[data-weapon]',weaponId);};
  const durations={stand:2.6,walk:1.15,fly:1.6,slash:1.05};
  function pressed(selector,key){
    for(const button of document.querySelectorAll(selector))button.setAttribute('aria-pressed',String(Object.values(button.dataset)[0]===key));
  }
  const actions=document.querySelectorAll('[data-action]');
  for(const button of actions)button.onclick=()=>{mode=button.dataset.action;elapsed=0;pressed('[data-action]',mode);};
  for(const button of document.querySelectorAll('[data-weapon]'))button.onclick=()=>{
    weaponId=button.dataset.weapon;weaponSelect.value=weaponId;pressed('[data-weapon]',weaponId);
  };
  for(const button of document.querySelectorAll('[data-view]'))button.onclick=()=>{
    view=button.dataset.view;pressed('[data-view]',view);
  };
  $('hat').onclick=()=>{hat=!hat;$('hat').setAttribute('aria-pressed',String(hat));};
  $('game-size').onclick=()=>{
    zoom=zoom==='large'?'game':'large';$('game-size').setAttribute('aria-pressed',String(zoom==='game'));
  };
  $('pause').onclick=()=>{
    playing=!playing;$('pause').textContent=playing?'정지':'재생';$('pause').setAttribute('aria-pressed',String(!playing));
  };
  $('phase').oninput=()=>{
    if(playing)$('pause').click();elapsed=+$('phase').value/100*durations[mode];
  };
  function render(now){
    if(playing)elapsed+=Math.min(.1,(now-previous)/1000);
    previous=now;
    const phase=elapsed/durations[mode]%1;
    if(playing)$('phase').value=Math.round(phase*100);
    const traces={};
    for(const {canvas,ctx} of panels){
      const {width,height,dataset}=canvas;
      const bg=ctx.createRadialGradient(width/2,134,25,width/2,140,185);
      bg.addColorStop(0,'#565043');bg.addColorStop(1,'#292720');ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
      ctx.strokeStyle='#b9a88839';ctx.beginPath();ctx.moveTo(18,218);ctx.lineTo(width-18,218);ctx.stroke();
      traces[dataset.body]=paintCharacter(ctx,width/2,218,zoom==='large'?1.12:.48,dataset.body,mode,phase,weaponId,hat,view==='left'?'side':view,view==='left',1,slots);
    }
    window.characterArtReview={traces,phase,mode,weaponId,hat,zoom,view,slots:{...slots},frames:(window.characterArtReview?.frames||0)+1};
    requestAnimationFrame(render);
  }
  api.ready.then(()=>requestAnimationFrame(render)).catch(()=>{
    $('load-status').hidden=false;
  });
})();
