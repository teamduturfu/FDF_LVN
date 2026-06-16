// ============================================================
// CYCLE
// ============================================================
const CYCLE_ORDER=['S1','J2','S2','J4','J5','J6'];
const ACTIF={S1:true,S2:true,J4:true,J2:false,J5:false,J6:false};
const REF_DATE_DEFAULT='2026-06-14';
const REF_POS_DEFAULT={1:'J6',2:'J5',3:'J4',4:'S2',5:'J2',6:'S1'};
let CYCLE={refDate:REF_DATE_DEFAULT,startIdx:{}};
for(let s=1;s<=6;s++) CYCLE.startIdx[s]=CYCLE_ORDER.indexOf(REF_POS_DEFAULT[s]);

function getPosForDate(s,d){
  if(!CYCLE.refDate||!d) return null;
  var delta=Math.round((new Date(d+'T00:00:00')-new Date(CYCLE.refDate+'T00:00:00'))/86400000);
  return CYCLE_ORDER[((CYCLE.startIdx[s]+delta)%6+6)%6];
}
function getSixiemesParPosition(d){
  var r={S1:[],S2:[],J4:[],J2:[],J5:[],J6:[]};
  for(var s=1;s<=6;s++){var p=getPosForDate(s,d);if(p&&r[p])r[p].push(s);}
  return r;
}
function getAgentsPresents(d,inclAbs){
  inclAbs=inclAbs||false;
  var spp=getSixiemesParPosition(d);
  var actif=new Set([].concat(spp.S1,spp.S2,spp.J4));
  return agents.filter(function(a){
    return (actif.has(parseInt(a.sixieme))||a.supp)&&(inclAbs||!absents.has(a.nom));
  }).map(function(a){
    return Object.assign({},a,{pos:a.supp?a.suppPos:getPosForDate(parseInt(a.sixieme),d)});
  });
}

// ============================================================
// ENGINS & POSTES
// ============================================================
var ENGINS_DEF=[
  {id:'FI',nom:'FI',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'c_fi',label:'C/FI',nivMin:4,nivMax:4},
    {id:'cd_fi',label:'CD FI',nivMin:2},
    {id:'c_bat',label:'C/BAT',nivMin:3,nivMax:3},
    {id:'eq_fi1',label:'EQ FI',nivMin:1},
    {id:'c_bal',label:'C/BAL',nivMin:3},
    {id:'eq_fi2',label:'EQ FI(2)',nivMin:1}
  ]},
  {id:'MEA',nom:'MEA',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'c_mea',label:'C/MEA',nivMin:4,nivMax:4,forcedPos:'S1'},
    {id:'cd_mea',label:'CD MEA',nivMin:2,qualSpec:'cd_mea_ccfs'},
    {id:'eq_mea',label:'EQ MEA',nivMin:1}
  ]},
  {id:'VSAV1',nom:'VSAV1',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'c_vsav1',label:'C/VSAV',nivMin:3,nivMax:3},
    {id:'cd_vsav1',label:'CD VSAV',nivMin:1,qualSpec:'cd_vsav_vrcg'},
    {id:'eq_vsav1',label:'EQ VSAV',nivMin:1}
  ]},
  {id:'VSAV2',nom:'VSAV2',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'c_vsav2',label:'C/VSAV',nivMin:3,nivMax:3},
    {id:'cd_vsav2',label:'CD VSAV',nivMin:1,qualSpec:'cd_vsav_vrcg'},
    {id:'eq_vsav2',label:'EQ VSAV',nivMin:1}
  ]},
  {id:'VPI',nom:'VPI',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'c_vpi',label:'C/VPI',nivMin:3,heliArms:{base:false,sig:false,fort:true,tresfort:true}},
    {id:'cd_vpi',label:'CD VPI',nivMin:2,heliArms:{base:false,sig:false,fort:true,tresfort:true}},
    {id:'eq_vpi',label:'EQ VPI',nivMin:1,heliArms:{base:false,sig:false,fort:true,tresfort:true}}
  ]},
  {id:'VRCG1',nom:'VRCG1',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'cd_vrcg1',label:'CD VRCG',nivMin:1,qualSpec:'cd_vsav_vrcg'}
  ]},
  {id:'STD',nom:'STD',armedAt:{base:true,sig:true,fort:true,tresfort:true},postes:[
    {id:'std',label:'STD',nivMin:1,nivMax:3,qualSpec:'std',stdLimits:true}
  ]},
  {id:'CCF',nom:'CCF',armedAt:{base:false,sig:true,fort:true,tresfort:true},postes:[
    {id:'c_ccf',label:'C/CCF',nivMin:3},
    {id:'cd_ccf',label:'CD CCF',nivMin:2},
    {id:'eq_ccf',label:'EQ CCF',nivMin:1}
  ]},
  {id:'VRCG2',nom:'VRCG2',armedAt:{base:false,sig:true,fort:true,tresfort:true},postes:[
    {id:'cd_vrcg2',label:'CD VRCG',nivMin:1,qualSpec:'cd_vsav_vrcg'}
  ]},
  {id:'CCF3',nom:'CCF3',armedAt:{base:false,sig:false,fort:true,tresfort:true},postes:[
    {id:'c_ccf3',label:'C/CCF',nivMin:3},
    {id:'cd_ccf3',label:'CD CCF',nivMin:2},
    {id:'eq_ccf3',label:'EQ CCF',nivMin:1}
  ]},
  {id:'LMY',nom:'LMY',armedAt:{base:false,sig:false,fort:true,tresfort:true},postes:[
    {id:'eq_lmy',label:'EQ CCF',nivMin:1}
  ]},
  {id:'CCF4',nom:'CCF4',armedAt:{base:false,sig:false,fort:true,tresfort:true},postes:[
    {id:'c_ccf4',label:'C/CCF',nivMin:3,heliArms:{base:false,sig:false,fort:false,tresfort:true},reqHeli2:true,reqCdip:true},
    {id:'cd_ccf4',label:'CD CCF',nivMin:2,heliArms:{base:false,sig:false,fort:false,tresfort:true}},
    {id:'eq_ccf4',label:'EQ CCF',nivMin:1,heliArms:{base:false,sig:false,fort:false,tresfort:true}}
  ]},
  {id:'CCFS',nom:'CCFS',armedAt:{base:false,sig:false,fort:false,tresfort:true},postes:[
    {id:'c_ccfs',label:'C/CCFS',nivMin:3},
    {id:'cd_ccfs',label:'CD CCFS',nivMin:2,qualSpec:'cd_mea_ccfs'}
  ]}
];

var ARM_LEVELS_ORDER=['base','sig','fort','tresfort'];
var ARM_LABELS={base:'Base',sig:'Significatif',fort:'Fort',tresfort:'Très fort'};
var ARM_LVL={base:0,sig:1,fort:2,tresfort:3};
var POSTES_DEF=[];

// Convertit l'ancien modèle de seuil (reqHeli / reqHeliArm) en cases par armement,
// et garantit que chaque poste a bien un objet heliArms complet.
function ensureHeliArms(poste){
  if(!poste.heliArms){
    var h={base:false,sig:false,fort:false,tresfort:false};
    if(poste.reqHeli){ARM_LEVELS_ORDER.forEach(function(a){h[a]=true;});}
    if(poste.reqHeliArm){
      var idx=ARM_LEVELS_ORDER.indexOf(poste.reqHeliArm);
      if(idx>=0) ARM_LEVELS_ORDER.forEach(function(a,i){if(i>=idx) h[a]=true;});
    }
    poste.heliArms=h;
  }
  return poste.heliArms;
}
// Idem pour HELI2 (ancien champ global reqHeli2) → une case par armement.
function ensureHeli2Arms(poste){
  if(!poste.heli2Arms){
    var v=!!poste.reqHeli2;
    poste.heli2Arms={base:v,sig:v,fort:v,tresfort:v};
  }
  return poste.heli2Arms;
}
// Idem pour le niveau d'emploi requis (ancien nivMin/nivMax global) → un réglage par armement.
function ensureNivArms(poste){
  if(!poste.nivArms){
    var def={min:poste.nivMin||1,max:poste.nivMax};
    poste.nivArms={base:Object.assign({},def),sig:Object.assign({},def),fort:Object.assign({},def),tresfort:Object.assign({},def)};
  }
  return poste.nivArms;
}
function rebuildPostesDef(){
  POSTES_DEF=[];
  ENGINS_DEF.forEach(function(eng){
    eng.postes.forEach(function(p){
      ensureHeliArms(p);
      ensureHeli2Arms(p);
      ensureNivArms(p);
      POSTES_DEF.push(Object.assign({},p,{engin:eng.id}));
    });
  });
}
rebuildPostesDef();

function getActivePostes(arm){
  rebuildPostesDef();
  return POSTES_DEF.filter(function(p){
    var eng=ENGINS_DEF.find(function(e){return e.id===p.engin;});
    return eng&&eng.armedAt[arm];
  });
}
function getEngins(arm){
  var seen={},out=[];
  getActivePostes(arm).forEach(function(p){if(!seen[p.engin]){seen[p.engin]=1;out.push(p.engin);}});
  return out;
}
function posteReqHeli(poste,arm){
  return !!(poste.heliArms&&poste.heliArms[arm]);
}
function posteReqHeli2(poste,arm){
  return !!(poste.heli2Arms&&poste.heli2Arms[arm]);
}
function posteNivReq(poste,arm){
  return (poste.nivArms&&poste.nivArms[arm])||{min:poste.nivMin||1,max:poste.nivMax};
}
// Niveau d'armement le plus bas auquel ce poste existe (ex: 'base' pour MEA, 'sig' pour
// CCF). Comme "planning" est partagé entre tous les armements, c'est CE niveau qui
// détermine le quota J4 réellement applicable au poste — pas l'armement en cours de
// traitement — sinon un J4 placé légitimement en Fort resterait visible (et interdit)
// sur l'onglet Base, qui partage le même poste.
function posteIntroArm(poste){
  var eng=ENGINS_DEF.find(function(e){return e.id===poste.engin;});
  if(!eng) return 'base';
  for(var i=0;i<ARM_LEVELS_ORDER.length;i++){
    if(eng.armedAt[ARM_LEVELS_ORDER[i]]) return ARM_LEVELS_ORDER[i];
  }
  return 'base';
}
// Engins prioritaires lors de l'armement (ordre = priorité, réglable en Configuration).
// Ces engins réclament leurs agents avant tous les autres, et un agent déjà affecté à
// un engin de cette liste ne peut jamais être "volé" par un engin de priorité moindre
// (que ce soit pour un besoin HELI ou tout autre poste).
var PRIORITY_ENGINS=['VPI','CCFS'];
function priorityRank(poste){
  var i=PRIORITY_ENGINS.indexOf(poste.engin);
  return i<0?99:i;
}
function posteAllowsJ4(poste){
  return (J4_QUOTA[posteIntroArm(poste)]||0)>0;
}
function stdMaxPrio(niv){
  if(niv===1) return null;
  if(niv===2) return 'P2';
  if(niv===3) return 'P3';
  return null;
}

// ============================================================
// RÈGLES ENGINS
// ============================================================
// Règle par engin = priorité d'affectation par position de service (S1/S2/J4).
// Valeurs possibles : '' (neutre), 'prio' (priorité), 'pref' (de préférence), 'interdit'.
var REGLE_OPTS=[{v:'',label:'Pas de préférence'},{v:'prio',label:'Priorité'},{v:'pref',label:'De préférence'},{v:'interdit',label:'Interdit'}];
var REGLES_ENGINS={
  FI:{S1:'',S2:'prio',J4:''},MEA:{S1:'prio',S2:'',J4:''},
  VSAV1:{S1:'prio',S2:'interdit',J4:'interdit'},VSAV2:{S1:'prio',S2:'interdit',J4:'interdit'},
  VPI:{S1:'',S2:'',J4:''},VRCG1:{S1:'',S2:'',J4:''},VRCG2:{S1:'',S2:'',J4:''},STD:{S1:'',S2:'',J4:''},
  CCF:{S1:'interdit',S2:'pref',J4:'prio'},CCF3:{S1:'interdit',S2:'pref',J4:'prio'},CCF4:{S1:'interdit',S2:'pref',J4:'prio'},
  CCFS:{S1:'interdit',S2:'pref',J4:'prio'},LMY:{S1:'interdit',S2:'pref',J4:'prio'}
};
// Migration des anciennes règles à 1 seul mode vers la nouvelle structure par position
function migrateRegleMode(mode){
  switch(mode){
    case 'prefer_s1':    return {S1:'prio',S2:'pref',J4:''};
    case 'only_s1':      return {S1:'prio',S2:'interdit',J4:'interdit'};
    case 'prefer_s2':    return {S1:'',S2:'prio',J4:'pref'};
    case 'prefer_j4_s2': return {S1:'interdit',S2:'pref',J4:'prio'};
    case 'no_s1':        return {S1:'interdit',S2:'',J4:''};
    default: return {S1:'',S2:'',J4:''};
  }
}
function normalizeRegles(){
  Object.keys(REGLES_ENGINS).forEach(function(k){
    var r=REGLES_ENGINS[k];
    if(!r) REGLES_ENGINS[k]={S1:'',S2:'',J4:''};
    else if(r.mode!==undefined) REGLES_ENGINS[k]=migrateRegleMode(r.mode);
  });
}
function setRegle(eng,pos,val){
  if(!REGLES_ENGINS[eng]) REGLES_ENGINS[eng]={S1:'',S2:'',J4:''};
  REGLES_ENGINS[eng][pos]=val;
  saveState();
}
function regleSummary(regle){
  if(!regle) return '';
  var labels={prio:'Prioritaire',pref:'Préférée',interdit:'Interdite'};
  var parts=[];
  ['S1','S2','J4'].forEach(function(pos){if(regle[pos]) parts.push(pos+' '+labels[regle[pos]]);});
  return parts.join(' · ');
}
function posScore(agentPos,enginId,posteId){
  var pd=POSTES_DEF.find(function(p){return p.id===posteId;});
  if(pd&&pd.forcedPos&&agentPos!==pd.forcedPos) return -99;
  var regle=REGLES_ENGINS[enginId];
  if(!regle) return 1;
  var v=regle[agentPos];
  if(v==='prio') return 10;
  if(v==='pref') return 5;
  if(v==='interdit') return -99;
  return 1;
}

// ============================================================
// QUALIFICATIONS
// ============================================================
function agentHasQual(agent,qual){
  var niv=parseInt(agent.niveau)||1;
  if(qual==='cd_mea_ccfs') return niv>=4||!!(agent.quals&&agent.quals['cd_mea_ccfs']);
  if(qual==='cd_vsav_vrcg') return niv>=2||!!(agent.quals&&agent.quals['cd_vsav_vrcg']);
  if(qual==='std') return niv>=2||!!(agent.quals&&agent.quals['std']);
  return true;
}
function agentHasCdip(agent){return (parseInt(agent.niveau)||1)>=4;}
function agentCanHoldPoste(agent,poste,arm){
  arm=arm||'base';
  var niv=parseInt(agent.niveau)||1;
  var nivReq=posteNivReq(poste,arm);
  if(niv<(nivReq.min||1)) return false;
  if(nivReq.max&&niv>nivReq.max) return false;
  if(posteReqHeli(poste,arm)&&!agent.heli&&!agent.heli2) return false;
  if(posteReqHeli2(poste,arm)&&!agent.heli2) return false;
  if(poste.reqCdip&&!agentHasCdip(agent)) return false;
  if(poste.qualSpec&&!agentHasQual(agent,poste.qualSpec)) return false;
  if(agent.prios&&agent.prios[poste.id]==='P4') return false;
  return true;
}
function effectivePrio(agent,posteId,arm){
  var poste=POSTES_DEF.find(function(p){return p.id===posteId;});
  if(!poste||!agentCanHoldPoste(agent,poste,arm||'base')) return null;
  var raw=agent.prios&&agent.prios[posteId];
  if(raw==='P4') return null;
  if(!poste.stdLimits) return raw||null;
  var niv=parseInt(agent.niveau)||1;
  var maxP=stdMaxPrio(niv);
  if(!maxP) return raw||null;
  if(!raw) return maxP;
  var order={P1:1,P2:2,P3:3};
  return order[raw]<=order[maxP]?raw:maxP;
}

// ============================================================
// PRIORITÉS PAR NIVEAU PAR DÉFAUT
// ============================================================
var NIV_PRIOS_DEFAULT={1:{},2:{},3:{},4:{}};
function initNivPrios(){
  NIV_PRIOS_DEFAULT={
    4:{c_fi:'P1',c_mea:'P1',c_bal:'P2',c_ccf:'P1',c_ccf3:'P1',c_ccf4:'P1',c_ccfs:'P1',c_vpi:'P1',cd_fi:'P2',cd_mea:'P2'},
    3:{c_vsav1:'P1',c_vsav2:'P1',c_bat:'P1',c_bal:'P1',c_ccf:'P1',c_ccf3:'P1',c_vpi:'P1',cd_fi:'P2',cd_vsav1:'P2',cd_vsav2:'P2'},
    2:{cd_fi:'P1',cd_mea:'P1',cd_vsav1:'P1',cd_vsav2:'P1',cd_ccf:'P1',cd_vpi:'P1',cd_vrcg1:'P1',eq_fi1:'P2',eq_mea:'P2',eq_vsav1:'P2'},
    1:{eq_fi1:'P1',eq_fi2:'P1',eq_mea:'P1',eq_vsav1:'P1',eq_vsav2:'P1',eq_vpi:'P1',eq_ccf:'P1',eq_ccf3:'P1',std:'P1',cd_vsav1:'P2'}
  };
}
initNivPrios();
function applyNivPriosToAgent(agent){
  var niv=parseInt(agent.niveau)||1;
  var defaults=NIV_PRIOS_DEFAULT[niv]||{};
  var prios=Object.assign({},defaults,agent.prios||{});
  agent.prios=prios;
}

// ============================================================
// STATE
// ============================================================
var agents=[],absents=new Set(),pendingAgent=null,editingIdx=-1;
// "planning" et "locks" sont désormais indexés par armement : chaque niveau (Base,
// Sig, Fort, TF) a sa propre copie des affectations. Sig/Fort/TF héritent d'une copie
// du niveau inférieur lors de la génération, mais peuvent diverger pour les postes qui
// l'exigent (ex: HELI requis seulement à partir de Fort) — sans jamais modifier Base.
var planning={base:{},sig:{},fort:{},tresfort:{}};
var locks={base:{},sig:{},fort:{},tresfort:{}};
var suppAgents=[];
var currentArm='base';
function curPlanning(){return planning[currentArm];}
function curLocks(){return locks[currentArm];}
var J4_QUOTA={base:0,sig:4,fort:8,tresfort:10};

// Feuilles de garde déjà travaillées, conservées par date (YYYY-MM-DD) pour qu'on
// puisse changer de date puis y revenir sans perdre le planning, les absents, les
// verrous ou les suppléants ajoutés ce jour-là.
var savedPlannings={};
var currentDate=null;
function saveCurrentDateState(){
  if(!currentDate) return;
  var suppPos={};
  suppAgents.forEach(function(nom){
    var a=agents.find(function(x){return x.nom===nom;});
    if(a&&a.supp) suppPos[nom]=a.suppPos;
  });
  savedPlannings[currentDate]={
    planning:JSON.parse(JSON.stringify(planning)),
    locks:JSON.parse(JSON.stringify(locks)),
    absents:Array.from(absents),
    suppAgents:suppAgents.slice(),
    suppPos:suppPos
  };
}
function restoreDateState(d){
  var snap=savedPlannings[d];
  if(!snap) return false;
  planning=JSON.parse(JSON.stringify(snap.planning));
  locks=JSON.parse(JSON.stringify(snap.locks));
  absents=new Set(snap.absents);
  suppAgents=snap.suppAgents.slice();
  suppAgents.forEach(function(nom){
    var a=agents.find(function(x){return x.nom===nom;});
    if(a){a.supp=true;a.suppPos=snap.suppPos[nom];}
  });
  return true;
}

// ============================================================
// UTILS
// ============================================================
function mkBadge(cls,txt){return '<span class="badge '+cls+'">'+txt+'</span>';}
function posBadgeCls(pos){return pos==='S1'?'bs1':pos==='S2'?'bs2':pos==='J4'?'bj4':'brep';}
function nivColor(n){n=parseInt(n);return n===4?'#1e40af':n===3?'#166534':n===2?'#92400e':'#666';}
function nivBg(n){n=parseInt(n);return n===4?'#dbeafe':n===3?'#dcfce7':n===2?'#fef9c3':'#f0f0ee';}
function normalize(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function showMsg(id,msg,type){
  var el=document.getElementById(id);if(!el)return;
  el.innerHTML='<div class="msg '+type+'">'+msg+'</div>';
  setTimeout(function(){if(el)el.innerHTML='';},5000);
}
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
function dl(blob,name){
  var url=URL.createObjectURL(blob);
  var el=document.createElement('a');el.href=url;el.download=name;el.click();
  URL.revokeObjectURL(url);
}

// ============================================================
// NAVIGATION
// ============================================================
function showTab(t){
  ['agents','engins','config','planning','print'].forEach(function(n,i){
    var panel=document.getElementById('panel-'+n);
    var tab=document.querySelectorAll('.tab')[i];
    if(panel) panel.classList.toggle('active',n===t);
    if(tab)   tab.classList.toggle('active',n===t);
  });
  if(t==='config')   renderConfig();
  if(t==='engins')   renderEnginList();
  if(t==='print')    buildPrint();
  // FIX 10: refreshPlanning ne reset pas les absents
  if(t==='planning') refreshPlanning();
}

// ============================================================
// ONGLET ENGINS
// ============================================================
function renderEnginList(){
  var list=document.getElementById('engin-list');if(!list)return;
  var html='';
  ENGINS_DEF.forEach(function(eng,i){
    var anyArmed=ARM_LEVELS_ORDER.some(function(a){return eng.armedAt[a];});
    // FIX 6: data-engin-idx au lieu de onclick inline
    html+='<div class="engin-card-cfg'+(anyArmed?'':' disarmed')+'" data-engin-idx="'+i+'">';
    html+='<div style="display:flex;justify-content:space-between;align-items:center">';
    html+='<span style="font-weight:700;font-size:14px">'+eng.nom+'</span>';
    html+='<span style="font-size:11px;color:#aaa">'+eng.postes.length+' poste(s)</span>';
    html+='</div><div class="engin-arm-dots">';
    ARM_LEVELS_ORDER.forEach(function(a){
      html+='<div class="engin-arm-dot'+(eng.armedAt[a]?' armed':'')+'" title="'+ARM_LABELS[a]+'"></div>';
    });
    html+='</div>';
    if(!anyArmed) html+='<div style="font-size:10px;color:#aaa;margin-top:4px">Non armé</div>';
    html+='</div>';
  });
  list.innerHTML=html;
  // FIX 6: délégation d'événement
  list.onclick=function(e){
    var card=e.target.closest('[data-engin-idx]');
    if(card) openEnginModal(parseInt(card.getAttribute('data-engin-idx')));
  };
}

var editingEnginIdx=-1;
var editingEnginArm='base';
var editingEnginData=null;

function openEnginModal(idx){
  editingEnginIdx=idx;
  if(idx===-1){
    editingEnginData={id:'NOUVEAU',nom:'',armedAt:{base:false,sig:false,fort:false,tresfort:false},postes:[]};
    document.getElementById('engin-modal-title').textContent='Nouvel engin';
    document.getElementById('engin-del-btn').style.display='none';
  } else {
    ENGINS_DEF[idx].postes.forEach(function(p){ensureHeliArms(p);ensureHeli2Arms(p);ensureNivArms(p);});
    editingEnginData=JSON.parse(JSON.stringify(ENGINS_DEF[idx]));
    document.getElementById('engin-modal-title').textContent='Engin : '+editingEnginData.nom;
    document.getElementById('engin-del-btn').style.display='';
  }
  document.getElementById('engin-nom-inp').value=editingEnginData.nom;
  renderEnginModalTabs('base');
  openModal('modal-engin');
}
function renderEnginModalTabs(arm){
  editingEnginArm=arm;
  var tabs=document.getElementById('engin-arm-tabs');
  var th='';
  ARM_LEVELS_ORDER.forEach(function(a){
    var armed=editingEnginData.armedAt[a];
    th+='<div class="engin-modal-tab'+(a===arm?' active':'')+'" onclick="renderEnginModalTabs(\''+a+'\')">';
    th+='<span style="color:'+(armed?'#166534':'#aaa')+'">'+ARM_LABELS[a]+(armed?' ✓':'')+'</span></div>';
  });
  tabs.innerHTML=th;
  var armed=editingEnginData.armedAt[arm];
  var html='<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;padding:8px;background:#f8f8f6;border-radius:8px">';
  html+='<label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:13px;font-weight:500">';
  html+='<input type="checkbox"'+(armed?' checked':'')+' onchange="editingEnginData.armedAt[\''+arm+'\']=this.checked;renderEnginModalTabs(\''+arm+'\')" style="width:auto;accent-color:#185FA5;transform:scale(1.2)"> Engin armé en '+ARM_LABELS[arm]+'</label></div>';
  if(armed){
    html+='<div class="tw"><table style="width:100%;font-size:12px"><thead><tr><th>Poste</th><th>N min<br>('+ARM_LABELS[arm]+')</th><th>N max<br>('+ARM_LABELS[arm]+')</th><th>HELI requis<br>('+ARM_LABELS[arm]+')</th><th>HELI2 requis<br>('+ARM_LABELS[arm]+')</th><th>Qual.</th><th>Pos. forcée</th><th></th></tr></thead><tbody>';
    editingEnginData.postes.forEach(function(p,pi){
      ensureHeliArms(p);ensureHeli2Arms(p);ensureNivArms(p);
      var qo='<option value="">—</option><option value="cd_mea_ccfs"'+(p.qualSpec==='cd_mea_ccfs'?' selected':'')+'>CD MEA/CCFS</option><option value="cd_vsav_vrcg"'+(p.qualSpec==='cd_vsav_vrcg'?' selected':'')+'>CD VSAV/VRCG</option><option value="std"'+(p.qualSpec==='std'?' selected':'')+'>STD</option>';
      var po='<option value="">—</option><option value="S1"'+(p.forcedPos==='S1'?' selected':'')+'>S1</option><option value="S2"'+(p.forcedPos==='S2'?' selected':'')+'>S2</option><option value="J4"'+(p.forcedPos==='J4'?' selected':'')+'>J4</option>';
      html+='<tr>';
      html+='<td><input type="text" value="'+p.label+'" style="width:80px;font-size:11px;padding:2px 4px" onchange="editingEnginData.postes['+pi+'].label=this.value"></td>';
      html+='<td><input type="number" value="'+(p.nivArms[arm].min||1)+'" min="1" max="4" style="width:40px;font-size:11px;padding:2px" onchange="editingEnginData.postes['+pi+'].nivArms[\''+arm+'\'].min=parseInt(this.value)"></td>';
      html+='<td><input type="number" value="'+(p.nivArms[arm].max||'')+'" placeholder="—" style="width:40px;font-size:11px;padding:2px" onchange="editingEnginData.postes['+pi+'].nivArms[\''+arm+'\'].max=this.value?parseInt(this.value):undefined"></td>';
      html+='<td style="text-align:center"><input type="checkbox"'+(p.heliArms[arm]?' checked':'')+' onchange="editingEnginData.postes['+pi+'].heliArms[\''+arm+'\']=this.checked" style="accent-color:#7c3aed"></td>';
      html+='<td style="text-align:center"><input type="checkbox"'+(p.heli2Arms[arm]?' checked':'')+' onchange="editingEnginData.postes['+pi+'].heli2Arms[\''+arm+'\']=this.checked" style="accent-color:#7c3aed"></td>';
      html+='<td><select style="font-size:11px;padding:2px" onchange="editingEnginData.postes['+pi+'].qualSpec=this.value||undefined">'+qo+'</select></td>';
      html+='<td><select style="font-size:11px;padding:2px" onchange="editingEnginData.postes['+pi+'].forcedPos=this.value||undefined" title="Position de service obligatoire">'+po+'</select></td>';
      html+='<td><button class="btn sm danger" onclick="editingEnginData.postes.splice('+pi+',1);renderEnginModalTabs(\''+editingEnginArm+'\')"><i class="ti ti-trash"></i></button></td>';
      html+='</tr>';
    });
    html+='</tbody></table></div>';
  }
  document.getElementById('engin-arm-content').innerHTML=html;
}
function addPosteToEngin(){
  var newId=editingEnginData.id.toLowerCase()+'_p'+Date.now();
  editingEnginData.postes.push({id:newId,label:'Nouveau poste',
    heliArms:{base:false,sig:false,fort:false,tresfort:false},
    heli2Arms:{base:false,sig:false,fort:false,tresfort:false},
    nivArms:{base:{min:1},sig:{min:1},fort:{min:1},tresfort:{min:1}}});
  renderEnginModalTabs(editingEnginArm);
}
function saveEngin(){
  editingEnginData.nom=document.getElementById('engin-nom-inp').value.trim()||editingEnginData.nom;
  editingEnginData.id=editingEnginData.nom;
  if(editingEnginIdx===-1) ENGINS_DEF.push(editingEnginData);
  else ENGINS_DEF[editingEnginIdx]=editingEnginData;
  if(!REGLES_ENGINS[editingEnginData.id]) REGLES_ENGINS[editingEnginData.id]={S1:'',S2:'',J4:''};
  rebuildPostesDef();
  closeModal('modal-engin');
  renderEnginList();
  saveState();
}
function deleteEngin(){
  if(editingEnginIdx<0) return;
  if(confirm('Supprimer l\'engin '+editingEnginData.nom+' ?')){
    ENGINS_DEF.splice(editingEnginIdx,1);
    rebuildPostesDef();
    closeModal('modal-engin');
    renderEnginList();
    saveState();
  }
}

// ============================================================
// AGENTS
// ============================================================
function updateStats(){
  document.getElementById('st-tot').textContent=agents.length;
  for(var i=1;i<=6;i++) document.getElementById('st-'+i).textContent=agents.filter(function(a){return parseInt(a.sixieme)===i;}).length;
  document.getElementById('st-heli').textContent=agents.filter(function(a){return a.heli||a.heli2;}).length;
}
function renderAgents(){
  var tb=document.getElementById('agents-tbody');
  var today=(document.getElementById('inp-date')&&document.getElementById('inp-date').value)||REF_DATE_DEFAULT;
  if(!agents.length){
    tb.innerHTML='<tr><td colspan="9" style="text-align:center;color:#aaa;padding:24px">Aucun agent.</td></tr>';
    updateStats();
    // FIX 4: délégation même si vide
    tb.onclick=null;
    return;
  }
  var rows='';
  agents.forEach(function(a,i){
    var pos=getPosForDate(parseInt(a.sixieme),today)||'—';
    var niv=parseInt(a.niveau)||1;
    var p1=Object.entries(a.prios||{}).filter(function(e){return e[1]==='P1';}).map(function(e){var p=POSTES_DEF.find(function(x){return x.id===e[0];});return p?p.label:e[0];}).slice(0,3);
    var p2=Object.entries(a.prios||{}).filter(function(e){return e[1]==='P2';}).map(function(e){var p=POSTES_DEF.find(function(x){return x.id===e[0];});return p?p.label:e[0];}).slice(0,3);
    var comps='';
    if(a.heli)  comps+=mkBadge('bheli','H*');
    if(a.heli2) comps+=mkBadge('bheli2','H2**');
    if(agentHasQual(a,'cd_mea_ccfs')&&niv<4) comps+=mkBadge('bniv','CDM');
    if(agentHasQual(a,'cd_vsav_vrcg')&&niv<2) comps+=mkBadge('bniv','CDV');
    if(agentHasQual(a,'std')&&niv<2) comps+=mkBadge('bniv','STD');
    // FIX 4: data-agent-idx au lieu de onclick inline
    rows+='<tr style="cursor:pointer" data-agent-idx="'+i+'" title="Cliquer pour modifier">';
    rows+='<td><strong>'+a.nom+'</strong></td><td>6<sup>e</sup> '+a.sixieme+'</td>';
    rows+='<td>'+mkBadge(posBadgeCls(pos),pos)+'</td>';
    rows+='<td><span style="display:inline-block;padding:2px 10px;border-radius:12px;font-size:12px;font-weight:700;background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span></td>';
    rows+='<td>'+(comps||'<span style="color:#aaa">—</span>')+'</td>';
    rows+='<td>'+p1.map(function(x){return mkBadge('bp1',x);}).join('')+'</td>';
    rows+='<td>'+p2.map(function(x){return mkBadge('bp2',x);}).join('')+'</td>';
    rows+='<td></td>';
    rows+='<td><button class="btn sm danger" onclick="event.stopPropagation();removeAgentConfirm('+i+')"><i class="ti ti-trash"></i></button></td>';
    rows+='</tr>';
  });
  tb.innerHTML=rows;
  updateStats();
  // FIX 4: délégation d'événement sur le tbody
  tb.onclick=function(e){
    if(e.target.closest('button')) return;
    var tr=e.target.closest('[data-agent-idx]');
    if(tr) openEditModal(parseInt(tr.getAttribute('data-agent-idx')));
  };
}
function removeAgentConfirm(i){
  if(confirm('Supprimer cet agent ?')){agents.splice(i,1);renderAgents();saveState();}
}

// ── Priorités ──────────────────────────────────────────────
function buildPrioRows(prios,niv,toggleFnName){
  var rows='',lastE='';
  POSTES_DEF.forEach(function(p){
    var canHoldBase=agentCanHoldPoste({niveau:String(niv),quals:{cd_mea_ccfs:niv>=4,cd_vsav_vrcg:niv>=2,std:niv>=2},heli:false,heli2:false,cdip:niv>=4,prios:{}},p,'base');
    var eLabel=p.engin!==lastE?p.engin:'';lastE=p.engin;
    var cur=prios[p.id]||'';
    var maxP=p.stdLimits?stdMaxPrio(niv):null;
    var btns='';
    ['P1','P2','P3','P4'].forEach(function(pr){
      var active=cur===pr;
      var blocked=pr!=='P4'&&maxP&&({P1:1,P2:2,P3:3}[pr]<{P1:1,P2:2,P3:3}[maxP]);
      var clickable=pr==='P4'||(canHoldBase&&!blocked);
      var col=active?(pr==='P1'?'#1e40af':pr==='P2'?'#166534':pr==='P3'?'#854d0e':'#c0392b'):'#aaa';
      var bg=active?(pr==='P1'?'#dbeafe':pr==='P2'?'#dcfce7':pr==='P3'?'#fef9c3':'#fff5f5'):'#fff';
      var brd=active?col:'#ddd';
      btns+='<td style="text-align:center;padding:2px">';
      btns+='<button onclick="'+toggleFnName+'(\''+p.id+'\',\''+pr+'\')" style="padding:2px 9px;border:1px solid '+brd+';border-radius:5px;background:'+bg+';color:'+col+';cursor:'+(clickable?'pointer':'not-allowed')+';font-size:11px;font-family:inherit;opacity:'+(clickable?1:0.3)+'">'+pr+'</button>';
      btns+='</td>';
    });
    var clr=cur?'<td style="padding:2px"><button onclick="'+toggleFnName+'(\''+p.id+'\',\'\')" style="padding:1px 6px;border:1px solid #fca5a5;border-radius:4px;background:#fff5f5;color:#c0392b;cursor:pointer;font-size:10px;font-family:inherit">✕</button></td>':'<td></td>';
    var nt='<span style="font-size:10px;padding:1px 4px;border-radius:6px;background:'+nivBg(p.nivMin)+';color:'+nivColor(p.nivMin)+'">N'+p.nivMin+(p.nivMax&&p.nivMax===p.nivMin?'=':'+')+( p.qualSpec?'*':'')+'</span>';
    rows+='<tr style="'+(canHoldBase?'':'background:#fafafa;color:#bbb;')+'">';
    rows+='<td style="font-size:11px;color:#888;padding:4px 8px">'+eLabel+'</td>';
    rows+='<td style="padding:4px 8px">'+p.label+' '+nt+'</td>';
    rows+=btns+clr+'</tr>';
  });
  return rows;
}
function buildQualHtml(agent,onChangePrefix){
  var niv=parseInt(agent.niveau)||1;
  var html='';
  var chkH=agent.heli?'checked':'';
  var chkH2=agent.heli2?'checked':'';
  html+='<label style="display:flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;padding:4px 8px;border:1px solid #ddd;border-radius:6px"><input type="checkbox" '+chkH+' onchange="'+onChangePrefix+'.heli=this.checked" style="width:auto;accent-color:#7c3aed"> <span class="badge bheli">HELI*</span></label>';
  html+='<label style="display:flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;padding:4px 8px;border:1px solid #ddd;border-radius:6px"><input type="checkbox" '+chkH2+' onchange="'+onChangePrefix+'.heli2=this.checked" style="width:auto;accent-color:#7c3aed"> <span class="badge bheli2">HELI2**</span></label>';
  if(niv>=4){
    html+='<span class="badge bniv" style="padding:4px 8px">CD MEA/CCFS (auto N4)</span>';
    html+='<span class="badge bniv" style="padding:4px 8px">CD VSAV/VRCG (auto N2+)</span>';
    html+='<span class="badge bniv" style="padding:4px 8px">STD (auto N2+)</span>';
  } else if(niv>=2){
    var chkM=agent.quals&&agent.quals['cd_mea_ccfs']?'checked':'';
    html+='<label style="display:flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;padding:4px 8px;border:1px solid #ddd;border-radius:6px"><input type="checkbox" '+chkM+' onchange="if(!'+onChangePrefix+'.quals)'+onChangePrefix+'.quals={};'+onChangePrefix+'.quals[\'cd_mea_ccfs\']=this.checked" style="width:auto;accent-color:#185FA5"> <span class="badge bniv">CD MEA/CCFS</span></label>';
    html+='<span class="badge bniv" style="padding:4px 8px">CD VSAV/VRCG (auto N2+)</span>';
    html+='<span class="badge bniv" style="padding:4px 8px">STD (auto N2+)</span>';
  } else {
    var chkV=agent.quals&&agent.quals['cd_vsav_vrcg']?'checked':'';
    html+='<label style="display:flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;padding:4px 8px;border:1px solid #ddd;border-radius:6px"><input type="checkbox" '+chkV+' onchange="if(!'+onChangePrefix+'.quals)'+onChangePrefix+'.quals={};'+onChangePrefix+'.quals[\'cd_vsav_vrcg\']=this.checked" style="width:auto;accent-color:#185FA5"> <span class="badge bniv">CD VSAV/VRCG</span></label>';
    var chkS=agent.quals&&agent.quals['std']?'checked':'';
    html+='<label style="display:flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;padding:4px 8px;border:1px solid #ddd;border-radius:6px"><input type="checkbox" '+chkS+' onchange="if(!'+onChangePrefix+'.quals)'+onChangePrefix+'.quals={};'+onChangePrefix+'.quals[\'std\']=this.checked" style="width:auto;accent-color:#185FA5"> <span class="badge bniv">STD</span></label>';
  }
  return html;
}

// ── Modal ajout ─────────────────────────────────────────────
function openPrioModal(){
  var nom=document.getElementById('inp-nom').value.trim();
  if(!nom){alert('Saisissez un nom.');return;}
  var niv=document.getElementById('inp-niv').value;
  var heli=document.getElementById('ck-heli').checked;
  var heli2=document.getElementById('ck-heli2').checked;
  var quals={};
  if(parseInt(niv)>=4){quals['cd_mea_ccfs']=true;quals['cd_vsav_vrcg']=true;quals['std']=true;}
  else if(parseInt(niv)>=2){quals['cd_vsav_vrcg']=true;quals['std']=true;}
  pendingAgent={nom:nom,sixieme:document.getElementById('inp-six').value,niveau:niv,heli:heli,heli2:heli2,cdip:parseInt(niv)>=4,quals:quals,prios:{}};
  applyNivPriosToAgent(pendingAgent);
  document.getElementById('mpnom').textContent=nom+' (N'+niv+')';
  document.getElementById('mpbody').innerHTML=buildPrioRows(pendingAgent.prios,parseInt(niv),'togglePrio');
  openModal('modal-prio');
}
window.togglePrio=function(pid,val){
  if(!pendingAgent) return;
  if(val===''||pendingAgent.prios[pid]===val) delete pendingAgent.prios[pid];
  else pendingAgent.prios[pid]=val;
  document.getElementById('mpbody').innerHTML=buildPrioRows(pendingAgent.prios,parseInt(pendingAgent.niveau),'togglePrio');
};
function saveAgent(){
  if(!pendingAgent) return;
  agents.push(pendingAgent);pendingAgent=null;
  document.getElementById('inp-nom').value='';
  ['ck-heli','ck-heli2'].forEach(function(id){document.getElementById(id).checked=false;});
  document.getElementById('inp-niv').value='1';
  closeModal('modal-prio');renderAgents();saveState();
}

// ── Modal édition (FIX 4) ───────────────────────────────────
function openEditModal(i){
  editingIdx=i;
  var a=agents[i];
  document.getElementById('edit-nom-label').textContent=a.nom;
  document.getElementById('edit-nom').value=a.nom;
  document.getElementById('edit-six').value=String(a.sixieme||'1');
  document.getElementById('edit-niv').value=String(a.niveau||'1');
  pendingAgent=JSON.parse(JSON.stringify(a));
  document.getElementById('edit-quals').innerHTML=buildQualHtml(pendingAgent,'pendingAgent');
  document.getElementById('edit-prios-body').innerHTML=buildPrioRows(pendingAgent.prios,parseInt(pendingAgent.niveau),'toggleEditPrio');
  openModal('modal-edit');
}
window.toggleEditPrio=function(pid,val){
  if(!pendingAgent) return;
  if(val===''||pendingAgent.prios[pid]===val) delete pendingAgent.prios[pid];
  else pendingAgent.prios[pid]=val;
  document.getElementById('edit-prios-body').innerHTML=buildPrioRows(pendingAgent.prios,parseInt(pendingAgent.niveau),'toggleEditPrio');
};
function renderEditQuals(){
  var niv=parseInt(document.getElementById('edit-niv').value)||1;
  if(pendingAgent) pendingAgent.niveau=String(niv);
  document.getElementById('edit-quals').innerHTML=buildQualHtml(pendingAgent,'pendingAgent');
  document.getElementById('edit-prios-body').innerHTML=buildPrioRows(pendingAgent.prios,niv,'toggleEditPrio');
}
function saveEditAgent(){
  if(editingIdx<0||!pendingAgent) return;
  var newNom=document.getElementById('edit-nom').value.trim();
  if(!newNom){alert('Nom vide.');return;}
  pendingAgent.nom=newNom;
  pendingAgent.sixieme=document.getElementById('edit-six').value;
  var newNiv=document.getElementById('edit-niv').value;
  pendingAgent.niveau=newNiv;
  if(!pendingAgent.quals) pendingAgent.quals={};
  if(parseInt(newNiv)>=4){pendingAgent.quals['cd_mea_ccfs']=true;pendingAgent.quals['cd_vsav_vrcg']=true;pendingAgent.quals['std']=true;pendingAgent.cdip=true;}
  else if(parseInt(newNiv)>=2){pendingAgent.quals['cd_vsav_vrcg']=true;pendingAgent.quals['std']=true;}
  agents[editingIdx]=pendingAgent;
  pendingAgent=null;editingIdx=-1;
  closeModal('modal-edit');renderAgents();saveState();
}
function deleteAgent(){
  if(editingIdx<0) return;
  if(confirm('Supprimer ?')){agents.splice(editingIdx,1);pendingAgent=null;editingIdx=-1;closeModal('modal-edit');renderAgents();saveState();}
}

// ============================================================
// CONFIG
// ============================================================
function renderConfig(){
  if(CYCLE.refDate) document.getElementById('ref-date').value=CYCLE.refDate;
  var sg=document.getElementById('six-grid');var html='';
  for(var s=1;s<=6;s++){
    var cur=CYCLE_ORDER[CYCLE.startIdx[s]]||'J6';
    var opts='';CYCLE_ORDER.forEach(function(p){opts+='<option value="'+p+'"'+(cur===p?' selected':'')+'>'+(ACTIF[p]?p:p+' (repos)')+'</option>';});
    html+='<div class="six-card"><div class="snum">6<sup>e</sup> '+s+'</div><select id="pos-'+s+'" style="width:100%;font-size:12px;padding:4px 6px">'+opts+'</select></div>';
  }
  sg.innerHTML=html;
  var re=document.getElementById('regles-engins');
  var reHtml='<table style="width:100%;font-size:12px;border-collapse:collapse"><thead><tr>'
    +'<th style="text-align:left;padding:6px 8px;background:#f8f8f6">Engin</th>'
    +'<th style="padding:6px 8px;background:#f8f8f6">S1</th>'
    +'<th style="padding:6px 8px;background:#f8f8f6">S2</th>'
    +'<th style="padding:6px 8px;background:#f8f8f6">J4</th></tr></thead><tbody>';
  Object.keys(REGLES_ENGINS).forEach(function(eng){
    var r=REGLES_ENGINS[eng]||{S1:'',S2:'',J4:''};
    reHtml+='<tr><td style="padding:4px 8px;font-weight:600;border-bottom:0.5px solid #f0f0f0">'+eng+'</td>';
    ['S1','S2','J4'].forEach(function(pos){
      var cur=r[pos]||'';var opts='';
      REGLE_OPTS.forEach(function(o){opts+='<option value="'+o.v+'"'+(cur===o.v?' selected':'')+'>'+o.label+'</option>';});
      reHtml+='<td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0"><select style="font-size:12px;padding:4px 6px;width:100%" onchange="setRegle(\''+eng+'\',\''+pos+'\',this.value)">'+opts+'</select></td>';
    });
    reHtml+='</tr>';
  });
  reHtml+='</tbody></table>';
  re.innerHTML=reHtml;
  renderPriorityEnginsConfig();
  renderNivPriosConfig();
}
function renderPriorityEnginsConfig(){
  var pc=document.getElementById('priority-engins-config');if(!pc) return;
  var html='';
  if(!PRIORITY_ENGINS.length){
    html+='<div style="color:#aaa;font-size:12px;padding:6px 0">Aucun engin prioritaire défini.</div>';
  } else {
    html+='<table style="width:100%;font-size:12px;border-collapse:collapse"><tbody>';
    PRIORITY_ENGINS.forEach(function(eng,i){
      html+='<tr>';
      html+='<td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0;color:#aaa;width:24px">'+(i+1)+'</td>';
      html+='<td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0;font-weight:600">'+eng+'</td>';
      html+='<td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0;width:30px"><button class="btn sm" '+(i===0?'disabled':'')+' onclick="movePriorityEngin('+i+',-1)" title="Monter"><i class="ti ti-arrow-up"></i></button></td>';
      html+='<td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0;width:30px"><button class="btn sm" '+(i===PRIORITY_ENGINS.length-1?'disabled':'')+' onclick="movePriorityEngin('+i+',1)" title="Descendre"><i class="ti ti-arrow-down"></i></button></td>';
      html+='<td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0;width:30px"><button class="btn sm danger" onclick="removePriorityEngin('+i+')" title="Retirer"><i class="ti ti-x"></i></button></td>';
      html+='</tr>';
    });
    html+='</tbody></table>';
  }
  var available=ENGINS_DEF.map(function(e){return e.id;}).filter(function(id){return PRIORITY_ENGINS.indexOf(id)<0;});
  html+='<div style="display:flex;gap:8px;align-items:center;margin-top:8px">';
  if(available.length){
    html+='<select id="priority-engin-add" style="font-size:12px;padding:4px 6px">'+available.map(function(id){return '<option value="'+id+'">'+id+'</option>';}).join('')+'</select>';
    html+='<button class="btn sm blue" onclick="addPriorityEngin()"><i class="ti ti-plus"></i> Ajouter</button>';
  } else {
    html+='<span style="color:#aaa;font-size:12px">Tous les engins sont déjà dans la liste.</span>';
  }
  html+='</div>';
  pc.innerHTML=html;
}
function addPriorityEngin(){
  var sel=document.getElementById('priority-engin-add');if(!sel||!sel.value) return;
  PRIORITY_ENGINS.push(sel.value);
  renderPriorityEnginsConfig();saveState();
}
function removePriorityEngin(i){
  PRIORITY_ENGINS.splice(i,1);
  renderPriorityEnginsConfig();saveState();
}
function movePriorityEngin(i,dir){
  var j=i+dir;if(j<0||j>=PRIORITY_ENGINS.length) return;
  var tmp=PRIORITY_ENGINS[i];PRIORITY_ENGINS[i]=PRIORITY_ENGINS[j];PRIORITY_ENGINS[j]=tmp;
  renderPriorityEnginsConfig();saveState();
}
function setNivPrio(n,pid,val){
  NIV_PRIOS_DEFAULT[n][pid]=val||undefined;
  saveState();
}
function renderNivPriosConfig(){
  var gc=document.getElementById('niv-prios-config');if(!gc) return;
  var html='<table style="width:100%;font-size:12px;border-collapse:collapse"><thead><tr><th style="padding:6px 8px;background:#f8f8f6">Poste</th>';
  [1,2,3,4].forEach(function(n){html+='<th style="padding:6px 8px;background:'+nivBg(n)+';color:'+nivColor(n)+';text-align:center">N'+n+'</th>';});
  html+='</tr></thead><tbody>';
  POSTES_DEF.forEach(function(p){
    html+='<tr><td style="padding:4px 8px;border-bottom:0.5px solid #f0f0f0">'+p.label+' <span style="color:#aaa;font-size:10px">('+p.engin+')</span></td>';
    [1,2,3,4].forEach(function(n){
      var cur=NIV_PRIOS_DEFAULT[n][p.id]||'';
      var opts='<option value="">—</option>';
      ['P1','P2','P3','P4'].forEach(function(pr){opts+='<option value="'+pr+'"'+(cur===pr?' selected':'')+'>'+pr+'</option>';});
      html+='<td style="text-align:center;border-bottom:0.5px solid #f0f0f0"><select style="font-size:11px;padding:2px 4px" onchange="setNivPrio('+n+',\''+p.id+'\',this.value)">'+opts+'</select></td>';
    });
    html+='</tr>';
  });
  html+='</tbody></table>';
  gc.innerHTML=html;
}
function saveCycle(){
  var rd=document.getElementById('ref-date').value;
  if(!rd){alert('Choisissez une date.');return;}
  CYCLE.refDate=rd;
  for(var s=1;s<=6;s++) CYCLE.startIdx[s]=CYCLE_ORDER.indexOf(document.getElementById('pos-'+s).value);
  showMsg('pmsg','Cycle enregistré.','ok');onDateChange();renderAgents();saveState();
}
function exportSauvegarde(){
  saveCurrentDateState();
  var data={version:1,date:new Date().toISOString(),agents:agents,engins:ENGINS_DEF,regles:REGLES_ENGINS,cycle:CYCLE,nivPrios:NIV_PRIOS_DEFAULT,priorityEngins:PRIORITY_ENGINS,savedPlannings:savedPlannings};
  dl(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),'sauvegarde_planning_'+new Date().toISOString().slice(0,10)+'.json');
}
function importSauvegarde(input){
  var file=input.files[0];if(!file) return;
  var reader=new FileReader();
  reader.onload=function(e){
    try{
      var data=JSON.parse(e.target.result);
      if(!data.version){showMsg('pmsg','Fichier invalide.','err');return;}
      if(!confirm('Importer cette sauvegarde ?')) return;
      agents=data.agents||[];
      if(data.engins){ENGINS_DEF=data.engins;rebuildPostesDef();}
      if(data.regles) REGLES_ENGINS=data.regles;
      if(data.cycle)  CYCLE=data.cycle;
      if(data.nivPrios) NIV_PRIOS_DEFAULT=data.nivPrios;
      if(data.priorityEngins) PRIORITY_ENGINS=data.priorityEngins;
      if(data.savedPlannings) savedPlannings=data.savedPlannings;
      normalizeRegles();
      renderAgents();renderConfig();
      currentDate=null;
      onDateChange();
      saveState();
      showMsg('pmsg','Sauvegarde restaurée — '+agents.length+' agents.','ok');
    }catch(err){showMsg('pmsg','Erreur JSON : '+err.message,'err');}
  };
  reader.readAsText(file);
  input.value='';
}

// ============================================================
// PLANNING — FIX 10: séparer refresh et reset
// ============================================================
function refreshPlanning(){
  // Ne reset PAS les absents
  var d=document.getElementById('inp-date')&&document.getElementById('inp-date').value;
  if(!d) return;
  renderPresents();
  renderAgents();
  switchPlanArm(currentArm);
}
function onDateChange(){
  var d=document.getElementById('inp-date')&&document.getElementById('inp-date').value;
  if(!d) return;
  // Sauvegarde la feuille de garde de l'ancienne date avant de basculer
  saveCurrentDateState();
  suppAgents.forEach(function(nom){
    var a=agents.find(function(x){return x.nom===nom;});
    if(a){delete a.supp;delete a.suppPos;}
  });
  currentDate=d;
  // Si cette date a déjà été travaillée, on restaure tout ; sinon, feuille vierge.
  if(!restoreDateState(d)){
    absents.clear();
    suppAgents=[];
    planning={base:{},sig:{},fort:{},tresfort:{}};locks={base:{},sig:{},fort:{},tresfort:{}};
  }
  saveState();
  var spp=getSixiemesParPosition(d);
  var chips=document.getElementById('pos-chips');
  var parts='';
  if(spp.S1.length) parts+=mkBadge('bs1','S1 · 6e '+spp.S1.join(', '));
  if(spp.S2.length) parts+=mkBadge('bs2','S2 · 6e '+spp.S2.join(', '));
  if(spp.J4.length) parts+=mkBadge('bj4','J4 · 6e '+spp.J4.join(', '));
  var repos=[].concat(spp.J2,spp.J5,spp.J6);
  if(repos.length) parts+=mkBadge('brep','Repos · 6e '+repos.join(', '));
  chips.innerHTML=parts||'<span style="color:#aaa;font-size:12px">Cycle non configuré</span>';
  renderPresents();renderAgents();switchPlanArm(currentArm);
}
function switchPlanArm(arm){
  currentArm=arm;
  ARM_LEVELS_ORDER.forEach(function(a){
    var tab=document.getElementById('ptab-'+a);
    if(tab) tab.classList.toggle('active',a===arm);
  });
  renderPresents();
  renderPlanning();
}

// ── Présents ────────────────────────────────────────────────
function renderPresents(){
  var d=document.getElementById('inp-date')&&document.getElementById('inp-date').value;
  var arm=currentArm;
  var sec=document.getElementById('present-section');
  if(!sec||!d) return;
  var quota=J4_QUOTA[arm];
  var all=getAgentsPresents(d,true);
  var byPos={
    S1:all.filter(function(a){return a.pos==='S1';}),
    S2:all.filter(function(a){return a.pos==='S2';}),
    J4:all.filter(function(a){return a.pos==='J4';})
  };
  var j4Avail=Math.min(quota,byPos.J4.filter(function(a){return !absents.has(a.nom);}).length);
  // Nombre de J4 réellement positionnés sur un poste de CET armement (sa propre copie).
  var pl=planning[arm];
  var assignedNamesNow=new Set(Object.values(pl).filter(Boolean));
  var j4Positionnes=byPos.J4.filter(function(a){return !absents.has(a.nom)&&assignedNamesNow.has(a.nom);}).length;
  var html='<div class="sec">Personnel présent — cliquer pour marquer absent</div><div class="present-grid">';
  ['S1','S2','J4'].forEach(function(pos){
    var list=byPos[pos];var isJ4=pos==='J4';var qt='';
    if(isJ4){
      var c=quota===0?'#c0392b':j4Avail>=quota?'#166534':'#92400e';
      var cp=j4Positionnes>=quota?'#166534':'#92400e';
      qt='<span class="j4-quota" style="color:'+c+'" title="J4 présents disponibles / quota">'+j4Avail+'/'+quota+'</span>'
        +'<span class="j4-quota" style="color:'+cp+'" title="J4 réellement positionnés sur un poste / quota">⚲ '+j4Positionnes+'/'+quota+'</span>';
    }
    html+='<div class="present-col"><div class="present-col-head '+pos.toLowerCase()+'">'+pos+' <span style="font-size:11px;opacity:.7">('+list.length+')</span>'+qt+'</div>';
    if(!list.length){html+='<div style="padding:10px;color:#aaa;font-size:12px;text-align:center">—</div>';}
    else{
      list.forEach(function(a){
        var isAbs=absents.has(a.nom);var niv=parseInt(a.niveau)||1;
        var nt='<span style="font-size:9px;padding:1px 4px;border-radius:8px;font-weight:700;background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span>';
        var suppT=a.supp?'<span class="supp-badge">SUPP</span>':'';
        // Echapper apostrophes dans le nom pour onclick
        var nomEsc=a.nom.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
        html+='<div class="agent-pill'+(isAbs?' absent':'')+'" onclick="toggleAbsent(\''+nomEsc+'\')">';
        html+='<span>'+a.nom+' '+nt+suppT+'</span>';
        html+=isAbs?'<span style="font-size:10px;color:#c0392b;background:#fff5f5;border:1px solid #fca5a5;padding:1px 6px;border-radius:4px">absent</span>':'<span style="font-size:10px;color:#aaa">présent</span>';
        html+='</div>';
      });
    }
    html+='</div>';
  });
  html+='</div>';
  sec.innerHTML=html;
}
function toggleAbsent(nom){
  if(absents.has(nom)) absents.delete(nom); else absents.add(nom);
  // L'absence s'applique à tous les armements : on retire l'agent de chaque copie.
  ARM_LEVELS_ORDER.forEach(function(arm){
    var pl=planning[arm],lk=locks[arm];
    Object.keys(pl).forEach(function(pid){if(pl[pid]===nom){delete pl[pid];delete lk[pid];}});
  });
  renderPresents();if(Object.keys(curPlanning()).length) renderPlanning();
}

// ── Suppléant ────────────────────────────────────────────────
var suppSelected=null;
function openAddSupp(){
  var sec=document.getElementById('supp-add-zone');if(!sec) return;
  sec.innerHTML='<div style="background:#f8f8f6;border:1px solid #ddd;border-radius:8px;padding:10px;margin-top:8px">'
    +'<div style="font-size:12px;font-weight:600;margin-bottom:6px">Ajouter un suppléant</div>'
    +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">'
    +'<div style="flex:1;min-width:180px"><label style="font-size:11px;color:#666">Agent</label>'
    +'<div class="ac-wrap" id="supp-ac-wrap">'
    +'<input type="text" class="ac-input" id="supp-search" placeholder="Taper un nom..." autocomplete="off" oninput="suppAcInput(this.value)" onkeydown="suppAcKey(event)">'
    +'<div class="ac-drop" id="supp-ac-drop"></div></div></div>'
    +'<div style="max-width:110px"><label style="font-size:11px;color:#666">Position</label>'
    +'<select id="supp-pos" style="width:100%;font-size:12px;padding:5px 8px"><option value="S1">S1</option><option value="S2">S2</option><option value="J4">J4</option></select></div>'
    +'<button class="btn blue sm" onclick="confirmAddSupp()" style="height:32px">Ajouter</button>'
    +'<button class="btn sm" onclick="closeAddSupp()">Annuler</button>'
    +'</div></div>';
  sec.style.display='block';
  var inp=document.getElementById('supp-search');if(inp) inp.focus();
}
function suppAcInput(val){
  suppSelected=null;
  var drop=document.getElementById('supp-ac-drop');if(!drop) return;
  var q=normalize(val);
  var matches=agents.filter(function(a){return !q||normalize(a.nom).indexOf(q)>=0;}).slice(0,8);
  if(!matches.length){drop.classList.remove('open');return;}
  var html='';
  matches.forEach(function(a){
    var niv=parseInt(a.niveau)||1;
    var nomEsc=a.nom.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
    html+='<div class="ac-item" onmousedown="suppSelectAgent(\''+nomEsc+'\')"><span class="ac-niv" style="background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span><span class="ac-name">'+a.nom+'</span><span class="ac-pos">6e'+a.sixieme+'</span></div>';
  });
  drop.innerHTML=html;drop.classList.add('open');
}
function suppSelectAgent(nom){
  suppSelected=nom;
  var inp=document.getElementById('supp-search');if(inp) inp.value=nom;
  var drop=document.getElementById('supp-ac-drop');if(drop) drop.classList.remove('open');
}
function suppAcKey(e){if(e.key==='Escape'){var drop=document.getElementById('supp-ac-drop');if(drop)drop.classList.remove('open');}}
function confirmAddSupp(){
  var nom=suppSelected||(document.getElementById('supp-search').value||'').trim();
  if(!nom){alert('Sélectionnez un agent.');return;}
  var pos=document.getElementById('supp-pos').value;
  var agent=agents.find(function(a){return a.nom===nom;});
  if(!agent){alert('Agent introuvable.');return;}
  var d=document.getElementById('inp-date').value;
  var already=getAgentsPresents(d,true).find(function(a){return a.nom===nom;});
  if(already){alert(nom+' est déjà présent.');closeAddSupp();return;}
  agent.supp=true;agent.suppPos=pos;
  suppAgents.push(nom);
  closeAddSupp();renderPresents();renderPlanning();
}
function closeAddSupp(){
  var sec=document.getElementById('supp-add-zone');
  if(sec){sec.innerHTML='';sec.style.display='none';}
  suppSelected=null;
}

// ============================================================
// ALGORITHME
// ============================================================
function assign(postes,present,exclude,arm){
  var newPl={};var assigned=new Set(exclude);
  var quota=J4_QUOTA[arm||'base'];
  var d=document.getElementById('inp-date').value;
  var j4Used=0;
  exclude.forEach(function(nom){var a=getAgentsPresents(d,true).find(function(x){return x.nom===nom;});if(a&&a.pos==='J4') j4Used++;});
  function canUseJ4(a,poste){
    if(a.pos!=='J4') return true;
    if(!posteAllowsJ4(poste)) return false; // poste visible à un niveau d'armement où J4 est interdit
    return j4Used<quota;
  }
  function eligibleFor(poste,prio){
    return present.filter(function(a){
      if(assigned.has(a.nom)||!agentCanHoldPoste(a,poste,arm)||posScore(a.pos,poste.engin,poste.id)<=-99||!canUseJ4(a,poste)) return false;
      if(prio===null) return true;
      return effectivePrio(a,poste.id,arm)===prio;
    });
  }
  // Nombre d'autres postes encore vides que cet agent pourrait aussi tenir : plus ce
  // nombre est faible, plus l'agent est "rare/spécialisé" et doit être placé en priorité
  // sur le poste qui le requiert, pour ne pas le gaspiller sur un poste peu exigeant.
  function countOtherOptions(agent,excludePoste){
    return postes.filter(function(p){
      return p.id!==excludePoste.id&&!newPl[p.id]&&agentCanHoldPoste(agent,p,arm)&&posScore(agent.pos,p.engin,p.id)>-99;
    }).length;
  }
  // Poste où seul un agent J4 peut être affecté (S1 et S2 tous deux interdits par la
  // règle de l'engin) : le quota J4 étant une ressource partagée et limitée, ces postes
  // doivent toujours être servis avant les postes "flexibles" qui pourraient se passer
  // d'un J4, sous peine d'épuiser le quota inutilement.
  function isJ4Exclusive(poste){
    return posScore('S1',poste.engin,poste.id)<=-99&&posScore('S2',poste.engin,poste.id)<=-99;
  }
  function tryAssign(prio){
    // Traiter d'abord les postes les plus contraints (le moins de candidats possibles),
    // pour éviter qu'un poste exigeant (ex: niveau exact, qualification rare) reste vide
    // parce qu'un agent à fort potentiel a déjà été "consommé" par un poste plus souple.
    // Les engins prioritaires (réglables en Configuration) doivent réclamer leurs
    // agents avant tout le monde, même avant le tri par rareté.
    var todo=postes.filter(function(p){return !newPl[p.id];})
      .map(function(p){return {poste:p,n:eligibleFor(p,prio).length,j4only:isJ4Exclusive(p)?0:1,prioRank:priorityRank(p)};})
      .sort(function(x,y){
        if(x.prioRank!==y.prioRank) return x.prioRank-y.prioRank;
        return x.j4only!==y.j4only?x.j4only-y.j4only:x.n-y.n;
      });
    todo.forEach(function(entry){
      var poste=entry.poste;
      if(newPl[poste.id]) return;
      var cands=eligibleFor(poste,prio);
      if(!cands.length) return;
      cands.sort(function(a,b){
        var fa=countOtherOptions(a,poste),fb=countOtherOptions(b,poste);
        if(fa!==fb) return fa-fb;
        var sa=posScore(a.pos,poste.engin,poste.id),sb=posScore(b.pos,poste.engin,poste.id);
        if(sb!==sa) return sb-sa;
        // À score égal, économiser le quota J4 (ressource limitée) : préférer un non-J4
        var ja=a.pos==='J4'?1:0,jb=b.pos==='J4'?1:0;
        if(ja!==jb) return ja-jb;
        return (parseInt(a.niveau)||1)-(parseInt(b.niveau)||1);
      });
      newPl[poste.id]=cands[0].nom;assigned.add(cands[0].nom);
      if(cands[0].pos==='J4') j4Used++;
    });
  }
  tryAssign('P1');tryAssign('P2');tryAssign('P3');tryAssign(null);
  return newPl;
}
// Avant de (re)remplir un armement, vide les postes dont l'occupant actuel ne respecte
// plus les exigences de CET armement (ex: HELI devenu requis, niveau modifié...). Un
// poste verrouillé n'est jamais touché, même invalide — c'est un choix explicite de
// l'utilisateur.
function invalidateMismatches(arm,present){
  var pl=planning[arm],lk=locks[arm];
  getActivePostes(arm).forEach(function(poste){
    var nom=pl[poste.id];
    if(!nom||(lk[poste.id]&&lk[poste.id]===nom)) return;
    var ag=agents.find(function(a){return a.nom===nom;});
    var pres=present.find(function(a){return a.nom===nom;});
    var posOk=pres&&posScore(pres.pos,poste.engin,poste.id)>-99;
    if(!ag||!posOk||!agentCanHoldPoste(ag,poste,arm)) delete pl[poste.id];
  });
}
// Le quota J4 limite le nombre total de J4 utilisables sur cet armement (ex: 0 en Base).
// Un agent peut être qualifié poste par poste pour tenir sa place sans que ça suffise :
// si le nombre de J4 employés dépasse le quota, on retire l'excédent — en gardant en
// priorité ceux affectés à un poste qui exige STRICTEMENT un J4 (S1 et S2 interdits),
// et sans jamais toucher un poste verrouillé.
function enforceJ4Quota(arm,present){
  var quota=J4_QUOTA[arm]||0;
  var pl=planning[arm],lk=locks[arm];
  function isJ4Exclusive(poste){return posScore('S1',poste.engin,poste.id)<=-99&&posScore('S2',poste.engin,poste.id)<=-99;}
  var seen={},j4Holders=[];
  Object.keys(pl).forEach(function(pid){
    var nom=pl[pid];if(!nom||seen[nom]) return;
    var ag=present.find(function(a){return a.nom===nom;});
    if(!ag||ag.pos!=='J4') return;
    var pd=POSTES_DEF.find(function(x){return x.id===pid;});
    if(!pd) return;
    // Poste visible à un armement où J4 est interdit (ex: introduit en Base, quota 0) :
    // retiré directement, sans même rentrer dans le calcul de quota numérique.
    if(!posteAllowsJ4(pd)){
      if(!(lk[pid]&&lk[pid]===nom)) delete pl[pid];
      return;
    }
    seen[nom]=1;j4Holders.push({pid:pid,nom:nom,poste:pd});
  });
  if(j4Holders.length<=quota) return;
  var removable=j4Holders.filter(function(h){return !(lk[h.pid]&&lk[h.pid]===h.nom);})
    .sort(function(a,b){return (isJ4Exclusive(a.poste)?1:0)-(isJ4Exclusive(b.poste)?1:0);});
  var excess=j4Holders.length-quota;
  for(var i=0;i<excess&&i<removable.length;i++) delete pl[removable[i].pid];
}
// Nombre d'agents distincts en position J4 actuellement positionnés sur un poste de
// cet armement (le quota J4 est une ressource partagée entre tous les postes de ce niveau).
function currentJ4Count(arm,present){
  var names=new Set(Object.values(planning[arm]).filter(Boolean));
  var cnt=0;
  names.forEach(function(nom){var ag=present.find(function(a){return a.nom===nom;});if(ag&&ag.pos==='J4') cnt++;});
  return cnt;
}
// Pour un poste resté vide, cherche une "chaîne" de réaffectations (façon chemin
// augmentant d'un appariement biparti) : un agent éligible mais déjà occupé ailleurs
// peut être déplacé ici si SON poste actuel peut lui-même être repris par un autre
// agent (disponible, ou occupé ailleurs et ainsi de suite, jusqu'à une profondeur
// raisonnable). Ça permet de résoudre les cas où il faut décaler 3 agents ou plus pour
// armer tous les postes, pas seulement les échanges simples à 2.
function tryFillViaChain(targetPoste,arm,present,maxDepth,protectedIds){
  protectedIds=protectedIds||new Set();
  var pl=planning[arm],lk=locks[arm];
  var visited=new Set([targetPoste.id]);
  function dfs(poste,depth){
    if(depth>maxDepth) return null;
    var cands=present.filter(function(a){
      if(a.pos==='J4'&&!posteAllowsJ4(poste)) return false; // ce poste n'accepte jamais de J4
      return agentCanHoldPoste(a,poste,arm)&&posScore(a.pos,poste.engin,poste.id)>-99;
    });
    for(var i=0;i<cands.length;i++){
      var cand=cands[i];
      var curPid=Object.keys(pl).find(function(pid){return pl[pid]===cand.nom;});
      if(!curPid){
        if(cand.pos==='J4'&&currentJ4Count(arm,present)>=(J4_QUOTA[arm]||0)) continue; // quota J4 déjà atteint
        return [{posteId:poste.id,nom:cand.nom}];
      }
      if(lk[curPid]&&lk[curPid]===cand.nom) continue;
      if(protectedIds.has(curPid)) continue; // poste d'un engin à priorité HELI : jamais "volé"
      if(visited.has(curPid)) continue;
      visited.add(curPid);
      var curPosteDef=POSTES_DEF.find(function(x){return x.id===curPid;});
      var sub=curPosteDef?dfs(curPosteDef,depth+1):null;
      visited.delete(curPid);
      if(sub){sub.push({posteId:poste.id,nom:cand.nom});return sub;}
    }
    return null;
  }
  var chain=dfs(targetPoste,0);
  if(!chain) return false;
  chain.forEach(function(step){pl[step.posteId]=step.nom;});
  return true;
}
function rescueChain(arm,present){
  var pl=planning[arm];
  var activePostes=getActivePostes(arm);
  // Traiter d'abord les postes des engins prioritaires, et empêcher les engins suivants
  // de "voler" un agent déjà affecté à un engin de priorité supérieure.
  activePostes.slice().sort(function(a,b){return priorityRank(a)-priorityRank(b);}).forEach(function(poste){
    if(pl[poste.id]) return;
    var rank=priorityRank(poste);
    var protectedIds=new Set();
    activePostes.forEach(function(p){if(priorityRank(p)<rank&&pl[p.id]) protectedIds.add(p.id);});
    tryFillViaChain(poste,arm,present,4,protectedIds);
  });
}
// Génère successivement Base → Significatif → Fort → Très fort en ne remplissant
// que les postes encore vides à chaque niveau, pour préserver au maximum les
// affectations déjà présentes (ex: import depuis un fichier). Vide ensuite les
// affectations devenues invalides pour cet armement, puis tente de combler les postes
// encore vides via des chaînes de réaffectation.
function generate(){
  var d=document.getElementById('inp-date').value;
  if(!d){showMsg('pmsg','Choisissez une date.','warn');return;}
  var present=getAgentsPresents(d);
  if(!present.length){showMsg('pmsg','Aucun agent disponible.','err');return;}
  ARM_LEVELS_ORDER.forEach(function(arm,idx){
    var pl=planning[arm];
    // Sig/Fort/TF héritent d'une COPIE des affectations du niveau inférieur pour les
    // postes qu'ils partagent (mêmes engins), sans jamais écraser une valeur déjà
    // présente dans leur propre copie. Base reste la référence intouchée.
    if(idx>0){
      var prevPl=planning[ARM_LEVELS_ORDER[idx-1]];
      getActivePostes(arm).forEach(function(p){if(!pl[p.id]&&prevPl[p.id]) pl[p.id]=prevPl[p.id];});
      // L'armement Base est le niveau plancher : rien à "corriger" en escaladant depuis
      // un niveau inférieur. On ne revalide donc que Sig/Fort/TF — et seulement leur
      // PROPRE copie, jamais celle de Base.
      invalidateMismatches(arm,present);
      enforceJ4Quota(arm,present);
    }
    var postes=getActivePostes(arm);
    var keepAss=new Set();
    Object.keys(pl).forEach(function(pid){if(pl[pid]) keepAss.add(pl[pid]);});
    var remaining=postes.filter(function(p){return !pl[p.id];});
    var fresh=assign(remaining,present,Array.from(keepAss),arm);
    Object.keys(fresh).forEach(function(pid){if(fresh[pid]) pl[pid]=fresh[pid];});
    rescueChain(arm,present);
  });
  switchPlanArm(currentArm);
  var allPostes=getActivePostes('tresfort');
  var filled=allPostes.filter(function(p){return planning.tresfort[p.id];}).length;
  showMsg('pmsg','Planning généré (Base/Sig/Fort/TF) : '+filled+'/'+allPostes.length+' pourvus.',filled===allPostes.length?'ok':'warn');
  document.getElementById('hinfo').textContent=d+' — BASE+SIG+FORT+TF';
}
function relancer(){
  var d=document.getElementById('inp-date').value;var arm=currentArm;
  var present=getAgentsPresents(d);var postes=getActivePostes(arm);
  var pl=planning[arm],lk=locks[arm];
  var keepAss=new Set();
  Object.keys(lk).forEach(function(pid){if(pl[pid]===lk[pid]) keepAss.add(lk[pid]);});
  var remaining=postes.filter(function(p){return !(lk[p.id]&&pl[p.id]===lk[p.id]);});
  var fresh=assign(remaining,present,Array.from(keepAss),arm);
  remaining.forEach(function(p){pl[p.id]=fresh[p.id]||'';});
  renderPlanning();showMsg('pmsg','Recalculé.','ok');
}

// ============================================================
// RENDU PLANNING — FIX 3: liste au clic / FIX 8: (pos) affiché
// ============================================================
function getAgentDisplayName(nom,d){
  // FIX 8: retourner "NOM (S2)"
  if(!nom) return '';
  var ag=getAgentsPresents(d,true).find(function(a){return a.nom===nom;});
  return nom+(ag&&ag.pos?' ('+ag.pos+')':'');
}
function renderPlanning(){
  var arm=currentArm;
  var pl=curPlanning(),lk=curLocks();
  var d=document.getElementById('inp-date').value;
  var present=getAgentsPresents(d);
  var postes=getActivePostes(arm);var engins=getEngins(arm);
  var grid=document.getElementById('planning-grid');if(!grid) return;
  grid.innerHTML='';
  engins.forEach(function(engin){
    var ep=postes.filter(function(p){return p.engin===engin;});
    var regle=REGLES_ENGINS[engin];
    var heliReq=ep.some(function(p){return posteReqHeli(p,arm);});
    var headCls='';
    if(heliReq) headCls=' heli-req';
    else if(regle&&regle.S1==='prio') headCls=' s1-only';
    else if(regle&&regle.S2==='prio') headCls=' s2-pref';
    else if(regle&&regle.J4==='prio') headCls=' j4-prio';
    var card=document.createElement('div');card.className='ec'+headCls;
    var badges='';
    if(heliReq) badges+=mkBadge('bheli','HELI');
    var regleTxt=regleSummary(regle);
    if(regleTxt) badges+='<span class="badge bniv" style="font-size:10px">'+regleTxt+'</span>';
    var rows='';
    ep.forEach(function(poste){
      var anom=pl[poste.id]||'';
      var isLocked=lk[poste.id]===anom&&!!anom;
      var agent=agents.find(function(a){return a.nom===anom;});
      var agentToday=anom&&(present.find(function(a){return a.nom===anom;})||getAgentsPresents(d,true).find(function(a){return a.nom===anom;}));
      var conflict=!!(anom&&agent&&posScore((agentToday&&agentToday.pos)||'',poste.engin,poste.id)<0);
      var isDup=!!(anom&&Object.keys(pl).filter(function(k){return k!==poste.id&&pl[k]===anom;}).length);
      var comp='';
      if(agent){
        var niv=parseInt(agent.niveau)||1;
        comp+='<span style="font-size:9px;padding:1px 4px;border-radius:8px;font-weight:700;background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span>';
        if(agent.heli2) comp+=mkBadge('bheli2','**');else if(agent.heli) comp+=mkBadge('bheli','*');
      }
      // FIX 8: valeur affichée avec position
      var displayVal=getAgentDisplayName(anom,d);
      // FIX 3: zone autocomplete
      var slotHtml='<div class="ac-wrap" id="ac-wrap-'+poste.id+'">';
      slotHtml+='<input type="text" class="ac-input'+(anom?'':' inv')+'" id="ac-inp-'+poste.id+'"';
      slotHtml+=' value="'+displayVal.replace(/"/g,'&quot;')+'"';
      slotHtml+=' placeholder="Cliquer pour choisir..."';
      slotHtml+=' autocomplete="off"';
      slotHtml+=' readonly';
      slotHtml+=' onfocus="this.removeAttribute(\'readonly\');openAcDrop(\''+poste.id+'\',\''+arm+'\')"';
      slotHtml+=' oninput="filterAcDrop(\''+poste.id+'\',this.value,\''+arm+'\')"';
      slotHtml+=' onblur="closeAcDropDelayed(\''+poste.id+'\',\''+arm+'\')"';
      slotHtml+=' onkeydown="acKeyNav(event,\''+poste.id+'\')">';
      slotHtml+='<div class="ac-drop" id="ac-drop-'+poste.id+'"></div></div>';
      slotHtml+=comp;
      var extStyle=(!agent&&anom)?'background:#fef3c7;border-color:#f59e0b;color:#92400e':'';
      slotHtml+='<button class="lbtn" onclick="setExt(\''+poste.id+'\',\''+anom.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+'\')"|';
      slotHtml=slotHtml.replace('|',' style="'+extStyle+'"><i class="ti ti-'+( !agent&&anom?'x':'user-plus')+'"></i></button>');
      slotHtml+='<button class="lbtn'+(isLocked?' locked':'')+'" onclick="toggleLock(\''+poste.id+'\',\''+anom.replace(/\\/g,'\\\\').replace(/'/g,"\\'")+'\')"><i class="ti ti-'+(isLocked?'lock':'lock-open')+'"></i></button>';
      var reqH=posteReqHeli(poste,arm);
      var nivReq=posteNivReq(poste,arm);
      var nt2='<span style="font-size:9px;padding:1px 4px;border-radius:6px;background:'+nivBg(nivReq.min)+';color:'+nivColor(nivReq.min)+'">N'+nivReq.min+(nivReq.max&&nivReq.max===nivReq.min?'=':'+')+( poste.qualSpec?'*':'')+( reqH?' H':'')+'</span>';
      var fTag=poste.forcedPos?'<span style="font-size:9px;color:#065f46"> ('+poste.forcedPos+')</span>':'';
      rows+='<div class="pr'+(conflict||isDup?' conflict':'')+(isLocked?' locked-row':'')+'"><span class="pl">'+poste.label+fTag+' '+nt2+'</span><div class="as">'+slotHtml+'</div></div>';
    });
    card.innerHTML='<div class="ec-head">'+engin+' '+badges+'</div>'+rows;
    grid.appendChild(card);
  });
  renderDispo(arm,d,present,postes);
}

// ── FIX 3: Autocomplete sans apostrophes imbriquées ──────────
function buildAcDropHtml(pid,arm,filterVal){
  var d=document.getElementById('inp-date').value;
  var present=getAgentsPresents(d);
  var poste=POSTES_DEF.find(function(p){return p.id===pid;});
  if(!poste) return '';
  var q=normalize(filterVal||'');
  var pool=present.filter(function(a){return agentCanHoldPoste(a,poste,arm);});
  var matches=pool.filter(function(a){return !q||normalize(a.nom).indexOf(q)>=0;}).slice(0,12);
  var html='';
  matches.forEach(function(a){
    var niv=parseInt(a.niveau)||1;
    var isCur=planning[arm][pid]===a.nom;
    var dispName=a.nom+' ('+( a.pos||'?')+')';
    // Utiliser data-nom pour éviter les apostrophes dans onclick
    html+='<div class="ac-item'+(isCur?' ac-selected':'')+'" data-pid="'+pid+'" data-nom="'+a.nom.replace(/"/g,'&quot;')+'">';
    html+='<span class="ac-niv" style="background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span>';
    html+='<span class="ac-name">'+a.nom+'</span>';
    html+='<span class="ac-pos">('+( a.pos||'?')+')</span>';
    html+='</div>';
  });
  if(!matches.length&&q) html='<div class="ac-item" style="color:#aaa;font-size:11px;padding:8px 10px">Aucun agent qualifié</div>';
  html+='<div class="ac-item ac-clear" data-pid="'+pid+'" data-nom="" style="color:#c0392b;border-top:1px solid #f0f0f0"><span style="font-size:11px">✕ Vider ce poste</span></div>';
  return html;
}
function openAcDrop(pid,arm){
  var drop=document.getElementById('ac-drop-'+pid);if(!drop) return;
  drop.innerHTML=buildAcDropHtml(pid,arm,'');
  drop.classList.add('open');
  // Délégation sur le drop
  drop.onmousedown=function(e){
    var item=e.target.closest('[data-pid]');
    if(!item) return;
    e.preventDefault();
    var nom=item.getAttribute('data-nom');
    acSelectItem(pid,nom);
  };
}
function filterAcDrop(pid,val,arm){
  var drop=document.getElementById('ac-drop-'+pid);if(!drop) return;
  // Retirer la position du val pour filtrer sur le nom brut
  var nomBrut=val.replace(/\s*\([^)]*\)\s*$/,'').trim();
  drop.innerHTML=buildAcDropHtml(pid,arm,nomBrut);
  drop.classList.add('open');
}
function acSelectItem(pid,nom){
  var drop=document.getElementById('ac-drop-'+pid);if(drop) drop.classList.remove('open');
  var inp=document.getElementById('ac-inp-'+pid);
  if(nom){
    manualSet(pid,nom);
    // Afficher avec position
    var d=document.getElementById('inp-date').value;
    var ag=getAgentsPresents(d,true).find(function(a){return a.nom===nom;});
    if(inp) inp.value=nom+(ag&&ag.pos?' ('+ag.pos+')':'');
  } else {
    manualSet(pid,'');
    if(inp) inp.value='';
  }
}
function closeAcDropDelayed(pid,arm){
  setTimeout(function(){
    var drop=document.getElementById('ac-drop-'+pid);if(drop) drop.classList.remove('open');
    var inp=document.getElementById('ac-inp-'+pid);if(!inp) return;
    inp.setAttribute('readonly','');
    // Valider la saisie
    var val=inp.value.trim();
    var nomBrut=val.replace(/\s*\([^)]*\)\s*$/,'').trim();
    if(!nomBrut){manualSet(pid,'');inp.value='';return;}
    var d=document.getElementById('inp-date').value;
    var present=getAgentsPresents(d);
    var match=present.find(function(a){return normalize(a.nom)===normalize(nomBrut)||normalize(a.nom)===normalize(val);});
    if(match){
      manualSet(pid,match.nom);
      var ag=getAgentsPresents(d,true).find(function(a){return a.nom===match.nom;});
      inp.value=match.nom+(ag&&ag.pos?' ('+ag.pos+')':'');
    } else if(nomBrut!==planning[arm][pid]){
      // Saisie libre = renfort ext
      planning[arm][pid]=nomBrut;if(locks[arm][pid])delete locks[arm][pid];
      renderPlanning();
    } else {
      inp.value=getAgentDisplayName(planning[arm][pid]||'',d);
    }
  },200);
}
function acKeyNav(e,pid){
  if(e.key==='Escape'){var drop=document.getElementById('ac-drop-'+pid);if(drop)drop.classList.remove('open');}
  if(e.key==='Enter'){
    var drop=document.getElementById('ac-drop-'+pid);
    if(drop){var first=drop.querySelector('.ac-item[data-nom]');if(first)first.dispatchEvent(new MouseEvent('mousedown'));}
  }
}

function manualSet(pid,val){
  var pl=curPlanning(),lk=curLocks();
  if(val){
    var conflict=Object.keys(pl).find(function(k){return k!==pid&&pl[k]===val;});
    if(conflict){
      var lbl=(POSTES_DEF.find(function(p){return p.id===conflict;})||{}).label||conflict;
      if(!confirm(val+' est déjà sur "'+lbl+'". Déplacer ?')){renderPlanning();return;}
      delete pl[conflict];delete lk[conflict];
    }
  }
  pl[pid]=val;if(lk[pid])delete lk[pid];renderPlanning();
}
function toggleLock(pid,anom){
  if(!anom) return;
  var lk=curLocks();
  if(lk[pid]===anom) delete lk[pid];else lk[pid]=anom;
  renderPlanning();
}
function setExt(pid,cv){
  var pl=curPlanning(),lk=curLocks();
  var isExt=cv&&!agents.find(function(a){return a.nom===cv;});
  if(isExt){pl[pid]='';delete lk[pid];renderPlanning();}
  else{var nom=prompt('Nom du renfort extérieur :');if(nom&&nom.trim()){pl[pid]=nom.trim();delete lk[pid];renderPlanning();}}
}

// ============================================================
// DISPONIBILITÉ
// ============================================================
function renderDispo(arm,d,present,postes){
  var sec=document.getElementById('dispo-section');if(!sec) return;
  var pl=planning[arm];
  var assigned=new Set(postes.map(function(p){return pl[p.id];}).filter(Boolean));
  var manques=postes.filter(function(p){return !pl[p.id];});
  var quota=J4_QUOTA[arm];
  // Au-delà du quota J4 de cet armement, les J4 excédentaires ne sont pas en service :
  // ils ne doivent pas apparaître comme "disponibles" dans le tableau.
  var j4UsedAssigned=present.filter(function(a){return a.pos==='J4'&&assigned.has(a.nom);}).length;
  var j4Remaining=Math.max(0,quota-j4UsedAssigned);
  var j4NonAffCount=0;
  var nonAff=present.filter(function(a){
    if(assigned.has(a.nom)) return false;
    if(a.pos==='J4'){
      if(j4NonAffCount>=j4Remaining) return false;
      j4NonAffCount++;
    }
    return true;
  });
  var s1c=present.filter(function(a){return a.pos==='S1';}).length;
  var s2c=present.filter(function(a){return a.pos==='S2';}).length;
  var j4t=getAgentsPresents(d,true).filter(function(a){return a.pos==='J4'&&!absents.has(a.nom);}).length;
  var j4u=Math.min(quota,j4t);
  var totalD=s1c+s2c+j4u,totalP=postes.length,surplus=totalD-totalP;
  var combos=1;for(var ci=totalD;ci>totalD-Math.max(0,totalP);ci--) combos*=ci;
  function fmtNum(n){if(n<=0)return '0';if(n<1e6)return n.toLocaleString('fr-FR');var e=Math.floor(Math.log10(n));return (n/Math.pow(10,e)).toFixed(2)+' x 10<sup>'+e+'</sup>';}
  var allAff=Object.values(pl).filter(Boolean);
  var dupNames=[].concat([].filter.call(allAff,function(n,i){return allAff.indexOf(n)!==i;}));
  dupNames=[].concat.apply([],dupNames.map(function(n){return [n];})).filter(function(n,i,a){return a.indexOf(n)===i;});
  var html='<div style="margin-top:12px"><div class="combo-box">';
  html+='<div class="combo-item"><div class="combo-num">'+totalD+'</div><div class="combo-lbl">agents dispos</div></div>';
  html+='<div style="color:#ddd;font-size:20px">÷</div><div class="combo-item"><div class="combo-num">'+totalP+'</div><div class="combo-lbl">postes</div></div>';
  html+='<div style="color:#ddd;font-size:20px">=</div>';
  html+='<div class="combo-item"><div class="combo-num" style="color:'+(surplus>=0?'#166534':'#c0392b')+'">'+(surplus>=0?'+':'')+surplus+'</div><div class="combo-lbl">'+(surplus>=0?'surplus':'manque')+'</div></div>';
  html+='<div class="combo-item"><div class="combo-num" style="color:'+(j4UsedAssigned>=quota?'#166534':'#92400e')+'">'+j4UsedAssigned+'/'+quota+'</div><div class="combo-lbl">J4 positionnés sur postes</div></div>';
  html+='<div style="flex:1"></div><div class="combo-item" style="text-align:right"><div style="font-size:14px;font-weight:600;color:#185FA5">'+fmtNum(combos)+'</div><div class="combo-lbl">combinaisons possibles</div></div></div>';
  html+='<div class="sec">Tableau de disponibilité</div><div class="dispo-grid">';
  html+='<div class="tw"><table><thead><tr><th colspan="4">Non affectés ('+nonAff.length+')</th></tr><tr><th>Nom</th><th>N</th><th>Pos</th><th>Comp.</th></tr></thead><tbody>';
  if(nonAff.length){
    nonAff.forEach(function(a){
      var niv=parseInt(a.niveau)||1;
      var comp=[a.heli?'H*':'',a.heli2?'H2**':''].filter(Boolean).join(' ');
      html+='<tr><td>'+a.nom+(a.supp?'<span class="supp-badge">SUPP</span>':'')+'</td><td><span style="font-size:10px;padding:1px 4px;border-radius:8px;font-weight:700;background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span></td><td>'+mkBadge(posBadgeCls(a.pos),a.pos)+'</td><td>'+(comp||'—')+'</td></tr>';
    });
  } else {html+='<tr><td colspan="4" style="color:#aaa;text-align:center;padding:10px">Tous affectés ✓</td></tr>';}
  html+='</tbody></table></div>';
  html+='<div class="tw"><table><thead><tr><th colspan="3">Postes non pourvus ('+manques.length+')</th></tr><tr><th>Engin</th><th>Poste</th><th>Requis</th></tr></thead><tbody>';
  if(manques.length){
    manques.forEach(function(p){
      var nivReq=posteNivReq(p,arm);
      var reqs=[posteReqHeli(p,arm)?'HELI*':'',posteReqHeli2(p,arm)?'H2**':'',p.forcedPos||'',p.qualSpec?p.qualSpec.replace(/_/g,' '):''].filter(Boolean).join(' ');
      html+='<tr><td>'+p.engin+'</td><td>'+p.label+'</td><td><span class="manque-tag">N'+nivReq.min+(nivReq.max&&nivReq.max===nivReq.min?'=':'+')+' '+reqs+'</span></td></tr>';
    });
  } else {html+='<tr><td colspan="3" style="color:#aaa;text-align:center;padding:10px">Tous pourvus ✓</td></tr>';}
  html+='</tbody></table></div></div>';
  if(dupNames.length){
    html+='<div style="margin-top:10px;border:1px solid #fecaca;border-radius:8px;overflow:hidden">';
    html+='<div style="background:#fff5f5;padding:7px 12px;font-size:12px;font-weight:600;color:#c0392b;border-bottom:1px solid #fecaca">Doublons ('+dupNames.length+')</div>';
    dupNames.forEach(function(nom){
      var pp=Object.keys(pl).filter(function(k){return pl[k]===nom;});
      html+='<div style="padding:5px 12px;font-size:12px;border-bottom:0.5px solid #fee2e2"><strong>'+nom+'</strong> : '+pp.map(function(k){return (POSTES_DEF.find(function(p){return p.id===k;})||{}).label||k;}).join(' + ')+'</div>';
    });
    html+='</div>';
  }
  html+='<div style="margin-top:10px"><button class="btn add-supp-btn" onclick="openAddSupp()"><i class="ti ti-user-plus"></i> Ajouter un personnel suppléant</button></div>';
  html+='<div id="supp-add-zone" style="display:none"></div></div>';
  sec.innerHTML=html;
}

// ============================================================
// EXPORT — lecture seule
// ============================================================
function buildPrint(){
  var preview=document.getElementById('print-preview');if(!preview) return;
  var d=document.getElementById('inp-date')?document.getElementById('inp-date').value:'';
  var dateStr=d?new Date(d+'T00:00:00').toLocaleDateString('fr-FR',{weekday:'long',year:'numeric',month:'long',day:'numeric'}):'—';
  var spp=getSixiemesParPosition(d);
  var sixInfo='';
  if(spp.S1.length) sixInfo+='6e '+spp.S1.join(',')+'→S1 ';
  if(spp.S2.length) sixInfo+='6e '+spp.S2.join(',')+'→S2 ';
  if(spp.J4.length) sixInfo+='6e '+spp.J4.join(',')+'→J4';
  var h='<div style="font-size:12px;color:#666;margin-bottom:4px">'+dateStr+' · '+sixInfo+'</div>';
  h+='<table class="print-table"><thead><tr><th>Engin</th><th>Poste</th>';
  ARM_LEVELS_ORDER.forEach(function(a){h+='<th class="arm-head">'+ARM_LABELS[a]+'</th>';});
  h+='</tr></thead><tbody>';
  ENGINS_DEF.forEach(function(eng){
    var anyArmed=ARM_LEVELS_ORDER.some(function(a){return eng.armedAt[a];});
    if(!anyArmed) return;
    h+='<tr class="engin-sep"><td colspan="6">'+eng.nom+'</td></tr>';
    eng.postes.forEach(function(poste){
      h+='<tr><td style="color:#aaa;font-size:9px"></td><td style="font-size:11px;font-weight:500">'+poste.label+'</td>';
      ARM_LEVELS_ORDER.forEach(function(arm){
        if(!eng.armedAt[arm]){h+='<td style="background:#f8f8f6;color:#ccc;text-align:center">—</td>';return;}
        var nom=planning[arm][poste.id]||'';
        var agent=agents.find(function(a){return a.nom===nom;});
        var pos=agent&&agent.pos?'('+agent.pos+')':'';
        var niv=agent?parseInt(agent.niveau)||1:0;
        var nt=niv?'<span style="font-size:9px;padding:0 3px;border-radius:4px;background:'+nivBg(niv)+';color:'+nivColor(niv)+'">N'+niv+'</span> ':'';
        h+='<td style="font-size:10px;color:'+(nom?'#1a1a1a':'#ccc')+'">'+nt+(nom||'—')+(pos?' <span style="color:#888;font-size:9px">'+pos+'</span>':'')+'</td>';
      });
      h+='</tr>';
    });
  });
  h+='</tbody></table><div style="margin-top:8px;font-size:11px;color:#888">Vue lecture seule — modifiez dans l\'onglet Planning</div>';
  preview.innerHTML=h;
}
function printPDF(){
  var d=document.getElementById('inp-date')?document.getElementById('inp-date').value:'';
  var dateStr=d?new Date(d+'T00:00:00').toLocaleDateString('fr-FR',{weekday:'long',year:'numeric',month:'long',day:'numeric'}):'—';
  var pages='';
  ARM_LEVELS_ORDER.forEach(function(arm){
    var actifs=ENGINS_DEF.filter(function(e){return e.armedAt[arm];});
    pages+='<div style="page-break-after:always;padding:12px">';
    pages+='<div style="display:flex;justify-content:space-between;margin-bottom:8px;padding-bottom:6px;border-bottom:2px solid #1a1a1a">';
    pages+='<span style="font-size:16px;font-weight:700">Planning de garde - CIS Louvain — '+ARM_LABELS[arm]+'</span>';
    pages+='<span style="font-size:11px;color:#444">'+dateStr+'</span></div>';
    pages+='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">';
    actifs.forEach(function(eng){
      pages+='<div style="border:1px solid #ddd;border-radius:6px;overflow:hidden"><div style="background:#1a1a1a;color:#fff;padding:5px 8px;font-weight:700;font-size:11px">'+eng.nom+'</div>';
      eng.postes.forEach(function(p){
        var a=planning[arm][p.id]||'';var agent=agents.find(function(ag){return ag.nom===a;});
        var niv=agent?parseInt(agent.niveau)||1:0;var pos=agent&&agent.pos?'('+agent.pos+')':'';
        pages+='<div style="display:flex;justify-content:space-between;padding:3px 8px;border-bottom:0.5px solid #eee;'+(a?'':'background:#fff5f5')+'">';
        pages+='<span style="font-size:10px;color:#666">'+p.label+'</span>';
        pages+='<span style="font-size:10px;font-weight:600;color:'+(a?'#1a1a1a':'#c0392b')+'">';
        if(niv) pages+='<span style="font-size:9px;padding:0 3px;border-radius:4px;background:#e5e7eb;color:#374151">N'+niv+'</span> ';
        pages+=(a||'—')+' <span style="color:#aaa;font-weight:400">'+pos+'</span></span></div>';
      });
      pages+='</div>';
    });
    pages+='</div></div>';
  });
  var w=window.open('','_blank');
  w.document.write('<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Planning - CIS Louvain</title><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:system-ui,sans-serif}@page{margin:10mm}</style></head><body>'+pages+'</body></html>');
  w.document.close();w.focus();setTimeout(function(){w.print();},500);
}

// ============================================================
// EXPORT CSV
// ============================================================
function exportCSV(){
  var arm=currentArm;var d=document.getElementById('inp-date')?document.getElementById('inp-date').value:'';
  var csv='\uFEFFEngin,Poste,Agent,Niveau,Position\n';
  getActivePostes(arm).forEach(function(p){
    var a=planning[arm][p.id]||'';var agent=agents.find(function(ag){return ag.nom===a;});
    csv+=p.engin+','+p.label+','+a+','+(agent?agent.niveau||'':'')+','+(agent&&agent.pos?'('+agent.pos+')':'')+'\n';
  });
  dl(new Blob([csv],{type:'text/csv;charset=utf-8'}),'planning_'+(d||'garde')+'.csv');
}
function exportAgentsXLSX(){
  var csv='\uFEFFNom,Sixième,Niveau,HELI*,HELI2**,CD MEA/CCFS,CD VSAV/VRCG,STD';
  var seen={},postesUniq=[];
  POSTES_DEF.forEach(function(p){var k=p.label+'_'+p.engin;if(!seen[k]){seen[k]=p;postesUniq.push(p);}});
  postesUniq.forEach(function(p){csv+=','+p.label+' ('+p.engin+')';});csv+='\n';
  agents.forEach(function(a){
    var niv=parseInt(a.niveau)||1;
    csv+=a.nom+','+a.sixieme+','+niv;
    csv+=','+(a.heli?'oui':'')+','+(a.heli2?'oui':'');
    csv+=','+(agentHasQual(a,'cd_mea_ccfs')?'oui':'')+','+(agentHasQual(a,'cd_vsav_vrcg')?'oui':'')+','+(agentHasQual(a,'std')?'oui':'');
    postesUniq.forEach(function(p){csv+=','+(a.prios&&a.prios[p.id]?a.prios[p.id]:'');});csv+='\n';
  });
  dl(new Blob([csv],{type:'text/csv;charset=utf-8'}),'personnel_planning.csv');
}

// ============================================================
// IMPORT AGENTS
// ============================================================
function importFile(input){
  var file=input.files[0];if(!file) return;
  var ext=file.name.split('.').pop().toLowerCase();
  if(ext==='csv'){var r=new FileReader();r.onload=function(e){parseCSV(e.target.result);};r.readAsText(file,'UTF-8');}
  else if(ext==='xlsx'){var r2=new FileReader();r2.onload=function(e){parseXLSX(e.target.result);};r2.readAsArrayBuffer(file);}
  input.value='';
}
function parseCSV(text){
  var lines=text.replace(/\r/g,'').split('\n').filter(function(l){return l.trim();});
  if(lines.length<2){showMsg('imp-msg','Fichier vide.','err');return;}
  var sep=lines[0].indexOf(';')>=0?';':',';
  var headers=lines[0].split(sep).map(function(h){return h.trim().replace(/^"|"$/g,'');});
  var added=0,skipped=0;
  for(var i=1;i<lines.length;i++){
    var vals=lines[i].split(sep).map(function(v){return v.trim().replace(/^"|"$/g,'');});
    if(!vals[0]) continue;
    var agent=buildAgentFromRow(headers,vals);
    if(agent){if(agents.find(function(a){return a.nom.toLowerCase()===agent.nom.toLowerCase();})){skipped++;}else{agents.push(agent);added++;}}else skipped++;
  }
  renderAgents();showMsg('imp-msg','CSV : '+added+' ajouté(s)'+(skipped?' · '+skipped+' doublon(s)':'')+'.','ok');saveState();
}
function parseXLSX(buffer){
  try{var bytes=new Uint8Array(buffer);if(bytes[0]!==0x50||bytes[1]!==0x4B){showMsg('imp-msg','XLSX invalide.','err');return;}readXLSXAgentsAPI(buffer);}
  catch(e){showMsg('imp-msg','Erreur XLSX.','err');}
}
async function readXLSXAgentsAPI(buffer){
  try{
    var zip=await unzipXLSX(buffer);var ss=parseSharedStrings(zip['xl/sharedStrings.xml']||'');
    var sheet=parseSheet(zip['xl/worksheets/sheet1.xml']||'',ss);
    if(!sheet.length){showMsg('imp-msg','Feuille vide.','warn');return;}
    var headerRow=-1;for(var i=0;i<sheet.length;i++){if(sheet[i][0]&&sheet[i][0].toLowerCase().indexOf('nom')>=0){headerRow=i;break;}}
    if(headerRow<0){showMsg('imp-msg','Colonne "Nom" introuvable.','err');return;}
    var headers=sheet[headerRow];var added=0,skipped=0;
    for(var i2=headerRow+1;i2<sheet.length;i2++){if(!sheet[i2][0]) continue;var agent=buildAgentFromRow(headers,sheet[i2]);if(agent){if(agents.find(function(a){return a.nom.toLowerCase()===agent.nom.toLowerCase();})){skipped++;}else{agents.push(agent);added++;}}else skipped++;}
    renderAgents();showMsg('imp-msg','XLSX : '+added+' ajouté(s)'+(skipped?' · '+skipped+' doublon(s)':'')+'.','ok');saveState();
  }catch(e){showMsg('imp-msg','Erreur : '+e.message,'err');}
}

// ============================================================
// IMPORT PLANNING
// ============================================================
function importPlanning(input){
  var file=input.files[0];if(!file) return;
  var r=new FileReader();r.onload=function(e){parsePlanningXLSX(e.target.result);};r.readAsArrayBuffer(file);
  input.value='';
}
// Va chercher directement "postes_a_importer.xlsx" dans le dossier de l'application
// (à côté du fichier index.html), sans avoir à parcourir les fichiers manuellement.
async function importRapide(){
  try{
    var res=await fetch('postes_a_importer.xlsx',{cache:'no-store'});
    if(!res.ok){showMsg('pmsg','Fichier "postes_a_importer.xlsx" introuvable dans le dossier de l\'application.','err');return;}
    var buffer=await res.arrayBuffer();
    parsePlanningXLSX(buffer);
  }catch(e){
    showMsg('pmsg','Import rapide impossible (ouvrez l\'application via un serveur local, pas en double-cliquant sur le fichier) : '+e.message,'err');
  }
}
async function parsePlanningXLSX(buffer){
  try{
    var zip=await unzipXLSX(buffer);
    var ss=parseSharedStrings(zip['xl/sharedStrings.xml']||'');
    var sheet=parseSheet(zip['xl/worksheets/sheet1.xml']||'',ss);
    if(!sheet.length){showMsg('pmsg','Feuille vide.','err');return;}
    // 1. Date
    var dateVal='';
    for(var ri=0;ri<sheet.length;ri++){
      if(normalize(sheet[ri][0]||'').indexOf('date')>=0&&sheet[ri][1]){
        dateVal=sheet[ri][1].toString().trim();
        if(!isNaN(dateVal)&&parseFloat(dateVal)>40000){
          // Date Excel stockée en numéro de série
          var d2=new Date((parseFloat(dateVal)-25569)*86400000);
          dateVal=d2.toISOString().split('T')[0];
        } else {
          // Date saisie en texte (JJ/MM/AAAA ou JJ-MM-AAAA) au lieu d'une vraie date Excel
          var dm=dateVal.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
          if(dm) dateVal=dm[3]+'-'+dm[2].padStart(2,'0')+'-'+dm[1].padStart(2,'0');
        }
        break;
      }
    }
    if(dateVal) document.getElementById('inp-date').value=dateVal;
    var d=dateVal||document.getElementById('inp-date').value;
    // 2. Index postes
    var posteIndex={};
    POSTES_DEF.forEach(function(p){
      var k=normalize(p.label);
      if(!posteIndex[k]) posteIndex[k]=[];
      posteIndex[k].push(p.id);
    });
    // 3. Parser lignes — colonne A=Engin, colonne B=Poste, colonne C=Agent affecté
    //    (section J4 : colonne A="J4 - n", colonne B=nom de l'agent)
    var newPl={};var sectionPresents={S1:[],S2:[],J4:[]};var curSection=null;
    sheet.forEach(function(row){
      var col0=(row[0]||'').toString().trim();
      var col1=(row[1]||'').toString().trim();
      var col2=(row[2]||'').toString().trim();
      var n0=normalize(col0);
      var n1=normalize(col1);
      if(n0.indexOf('personnel s1')>=0){curSection='S1';return;}
      if(n0.indexOf('personnel s2')>=0){curSection='S2';return;}
      if(n0.indexOf('personnel j4')>=0){curSection='J4';return;}
      // Une ligne correspondant à un poste met fin à une section de présence
      if(curSection&&posteIndex[n1]){curSection=null;}
      if(curSection){if(col1) sectionPresents[curSection].push(col1);return;}
      if(!col1||!col2) return;
      var ids=posteIndex[n1];
      if(ids){var freeId=ids.find(function(id){return !newPl[id];});if(freeId) newPl[freeId]=col2;return;}
      POSTES_DEF.forEach(function(p){
        if(normalize(p.label+' '+p.engin)===n1){if(!newPl[p.id]) newPl[p.id]=col2;}
      });
    });
    // 4. Normaliser noms
    Object.keys(newPl).forEach(function(pid){
      var ni=newPl[pid];
      var match=agents.find(function(a){return normalize(a.nom)===normalize(ni);});
      if(match) newPl[pid]=match.nom;
    });
    // 5. Appliquer — le fichier importé décrit l'armement Base ; Sig/Fort/TF en
    // hériteront automatiquement lors du prochain "Générer".
    absents.clear();suppAgents=[];
    planning={base:{},sig:{},fort:{},tresfort:{}};locks={base:{},sig:{},fort:{},tresfort:{}};
    Object.assign(planning.base,newPl);
    // 6. Absents J4 (section "Personnel J4")
    var spp=getSixiemesParPosition(d);
    ['J4'].forEach(function(pos){
      var presents=sectionPresents[pos];
      if(!presents.length) return;
      agents.filter(function(a){return spp[pos].indexOf(parseInt(a.sixieme))>=0;}).forEach(function(a){
        if(!presents.some(function(n){return normalize(n)===normalize(a.nom);})) absents.add(a.nom);
      });
    });
    // 6bis. Absents S1/S2 : déduits des affectations de postes (col. Agent affecté)
    var assignedNames=Object.values(newPl).filter(Boolean).map(normalize);
    ['S1','S2'].forEach(function(pos){
      if(!spp[pos].length) return;
      agents.filter(function(a){return spp[pos].indexOf(parseInt(a.sixieme))>=0;}).forEach(function(a){
        if(assignedNames.indexOf(normalize(a.nom))<0) absents.add(a.nom);
      });
    });
    renderPresents();renderPlanning();
    var nb=Object.values(planning.base).filter(Boolean).length;
    var nbPres=sectionPresents.S1.length+sectionPresents.S2.length+sectionPresents.J4.length;
    showMsg('pmsg','Planning importé : '+nb+' affectations'+(nbPres?' · '+nbPres+' présents listés':'')+'.','ok');
  }catch(e){showMsg('pmsg','Erreur import : '+e.message,'err');}
}

// ============================================================
// UTILITAIRES XLSX
// ============================================================
async function unzipXLSX(buffer){
  var files={};var bytes=new Uint8Array(buffer);var i=0;
  while(i<bytes.length-4){
    if(bytes[i]===0x50&&bytes[i+1]===0x4B&&bytes[i+2]===0x03&&bytes[i+3]===0x04){
      var fnLen=bytes[i+26]|(bytes[i+27]<<8);var extraLen=bytes[i+28]|(bytes[i+29]<<8);
      var compSize=bytes[i+18]|(bytes[i+19]<<8)|(bytes[i+20]<<16)|(bytes[i+21]<<24);
      var method=bytes[i+8]|(bytes[i+9]<<8);
      var fname=new TextDecoder().decode(bytes.slice(i+30,i+30+fnLen));
      var ds=i+30+fnLen+extraLen;var cd=bytes.slice(ds,ds+compSize);
      if(method===0){files[fname]=new TextDecoder().decode(cd);}
      else if(method===8){
        try{
          var s=new DecompressionStream('deflate-raw');var w=s.writable.getWriter();
          w.write(cd);w.close();
          var ch=[],rdr=s.readable.getReader();
          while(true){var x=await rdr.read();if(x.done)break;ch.push(x.value);}
          var out=new Uint8Array(ch.reduce(function(a,c){return a+c.length;},0));
          var off=0;ch.forEach(function(c){out.set(c,off);off+=c.length;});
          files[fname]=new TextDecoder().decode(out);
        }catch(e2){}
      }
      i=ds+compSize;
    }else i++;
  }
  return files;
}
function parseSharedStrings(xml){
  if(!xml) return [];
  return Array.from(xml.matchAll(/<si>[\s\S]*?<\/si>/g)).map(function(m){
    return Array.from(m[0].matchAll(/<t[^>]*>([^<]*)<\/t>/g)).map(function(x){return x[1];}).join('')
      .replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
  });
}
function parseSheet(xml,ss){
  if(!xml) return [];var rows=[];
  Array.from(xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)).forEach(function(rm){
    var cells=[];
    // Gère à la fois les cellules auto-fermantes (<c r="A6" s="8"/>, cellule vide)
    // et les cellules normales (<c r="B6" t="s"><v>10</v></c>).
    Array.from(rm[1].matchAll(/<c ([^>]*?)\/>|<c ([^>]*?)>([\s\S]*?)<\/c>/g)).forEach(function(cm){
      var attr=cm[1]!==undefined?cm[1]:cm[2];
      var inner=cm[3]||'';
      var ref=(attr.match(/r="([A-Z]+)/)||[])[1]||'';
      var ci=0;for(var ch of ref) ci=ci*26+(ch.charCodeAt(0)-64);ci--;
      while(cells.length<ci) cells.push('');
      var isStr=attr.indexOf('t="s"')>=0;
      var vMatch=inner.match(/<v>([^<]*)<\/v>/);
      cells.push(vMatch?(isStr?(ss[parseInt(vMatch[1])]||''):vMatch[1]):'');
    });
    if(cells.some(function(c){return c;})) rows.push(cells);
  });
  return rows;
}
function buildAgentFromRow(headers,vals){
  function get(key){var idx=headers.findIndex(function(h){return h.toLowerCase().indexOf(key.toLowerCase())>=0;});return idx>=0?(vals[idx]||'').trim():'';}
  var nom=get('nom')||get('name');if(!nom) return null;
  var sixieme=parseInt(get('six'));if(!sixieme||sixieme<1||sixieme>6) return null;
  var niv=parseInt(get('niveau')||get('niv'))||1;
  function isOui(v){return ['oui','yes','1','true'].indexOf(v.toLowerCase().replace(/[^a-z0-9]/g,''))>=0;}
  var heli=isOui(get('heli *')||get('heli')||'');var heli2=isOui(get('heli2')||get('heli2 **')||'');
  var quals={};
  if(niv>=4){quals['cd_mea_ccfs']=true;quals['cd_vsav_vrcg']=true;quals['std']=true;}
  else if(niv>=2){quals['cd_vsav_vrcg']=true;quals['std']=true;}
  if(niv<4&&isOui(get('cd mea')||get('cd_mea')||'')) quals['cd_mea_ccfs']=true;
  if(niv<2&&isOui(get('cd vsav')||get('cd_vsav')||'')) quals['cd_vsav_vrcg']=true;
  if(niv<2&&isOui(get('std')||'')) quals['std']=true;
  var prios={};
  var SKEYS=[
    {ids:['c_vsav1','c_vsav2'],label:'C/VSAV',engin:'VSAV'},{ids:['cd_vsav1','cd_vsav2'],label:'CD VSAV',engin:'VSAV'},
    {ids:['eq_vsav1','eq_vsav2'],label:'EQ VSAV',engin:'VSAV'},{ids:['c_ccf','c_ccf3'],label:'C/CCF',engin:'CCF'},
    {ids:['cd_ccf','cd_ccf3'],label:'CD CCF',engin:'CCF'},{ids:['eq_ccf','eq_ccf3'],label:'EQ CCF',engin:'CCF'},
    {ids:['cd_vrcg1','cd_vrcg2'],label:'CD VRCG',engin:'VRCG'},{ids:['eq_fi1','eq_fi2'],label:'EQ FI',engin:'FI'}
  ];
  SKEYS.forEach(function(sk){
    var idx=headers.findIndex(function(h){return h.toLowerCase().indexOf(sk.label.toLowerCase())>=0&&h.toLowerCase().indexOf(sk.engin.toLowerCase())>=0;});
    if(idx>=0){var v=(vals[idx]||'').trim().toUpperCase();if(['P1','P2','P3','P4'].indexOf(v)>=0) sk.ids.forEach(function(id){prios[id]=v;});}
  });
  var already=['c_vsav1','c_vsav2','cd_vsav1','cd_vsav2','eq_vsav1','eq_vsav2','c_ccf','c_ccf3','cd_ccf','cd_ccf3','eq_ccf','eq_ccf3','cd_vrcg1','cd_vrcg2','eq_fi1','eq_fi2'];
  POSTES_DEF.forEach(function(p){
    if(already.indexOf(p.id)>=0) return;
    var idx=headers.findIndex(function(h){return h.toLowerCase().indexOf(p.label.toLowerCase())>=0&&h.toLowerCase().indexOf(p.engin.toLowerCase())>=0;});
    if(idx>=0){var v=(vals[idx]||'').trim().toUpperCase();if(['P1','P2','P3','P4'].indexOf(v)>=0) prios[p.id]=v;}
  });
  var agent={nom:nom,sixieme:String(sixieme),niveau:String(niv),heli:heli,heli2:heli2,cdip:niv>=4,quals:quals,prios:prios};
  applyNivPriosToAgent(agent);
  return agent;
}

// ============================================================
// SAUVEGARDE AUTOMATIQUE (localStorage)
// ============================================================
var AUTOSAVE_KEY='cis_louvain_autosave';
function saveState(){
  try{
    saveCurrentDateState();
    var data={version:1,ts:Date.now(),agents:agents,engins:ENGINS_DEF,regles:REGLES_ENGINS,cycle:CYCLE,nivPrios:NIV_PRIOS_DEFAULT,priorityEngins:PRIORITY_ENGINS,savedPlannings:savedPlannings};
    localStorage.setItem(AUTOSAVE_KEY,JSON.stringify(data));
  }catch(e){}
}
function loadState(){
  try{
    var raw=localStorage.getItem(AUTOSAVE_KEY);
    if(!raw) return false;
    var data=JSON.parse(raw);
    if(data.agents) agents=data.agents;
    if(data.engins){ENGINS_DEF=data.engins;rebuildPostesDef();}
    if(data.regles) REGLES_ENGINS=data.regles;
    if(data.cycle)  CYCLE=data.cycle;
    if(data.nivPrios) NIV_PRIOS_DEFAULT=data.nivPrios;
    if(data.priorityEngins) PRIORITY_ENGINS=data.priorityEngins;
    if(data.savedPlannings) savedPlannings=data.savedPlannings;
    return true;
  }catch(e){return false;}
}

// ============================================================
// INIT
// ============================================================
loadState();
normalizeRegles();
document.getElementById('inp-date').value=REF_DATE_DEFAULT;
onDateChange();
renderAgents();
setInterval(saveState,20000);
window.addEventListener('beforeunload',saveState);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden') saveState();});