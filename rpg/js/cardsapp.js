"use strict";
// ===== 札の卓（試作） =====
const RARE=["","#d8d8d8","#d8d8d8","#d8d8d8","#b57cf0","#f2c23c","#fff"];   // 枠：★3までは白、★4は紫、★5は金、★6は虹
const base=id=>String(id).split("|")[0];
const KIND_NM={"魔物":"魔物の札","色違い":"色違いの札","光る":"光る札","人物":"人物の札","限定":"限定の札"};
const KEY="rpgCards1";
// ---------- 札：「札の卓」（友だち対戦）と同じ276枚・同じ決まり・同じ見せ方（cards-data.js・rules.js・fx.js・sound.js を共有） ----------
// 物語の中で使っていた札の名前（w_〜）は、この置きかえ表で札の卓の札に読みかえる（同じ絵の札はその札へ、ほかは同じ★の札へ）
// 物語との食い違い（相手の看板札の名前・物語でもらう札など）は、あとで直す
const WMAP={"w_kawauso":"m131","w_donguri":"m130","w_fukuro":"m112","w_hane":"m132","w_kakashi":"m088","w_oya":"m134","w_ishikoro":"m133","w_tsuta":"m005","w_nushi":"m135","w_mugiwara":"m136","w_kamausagi":"m003","w_fusha":"m082","w_hakamori":"m037","w_rousoku":"m007","w_sekkan":"m138","w_shishi":"m139","w_honeban":"m035","w_hagewashi":"m047","w_miira":"m143","w_zazan":"m024","w_yadokahou":"m146","w_tobiuo":"m145","w_kurage":"m086","w_kamome":"m026","w_junreigani":"m025","w_shirayuri":"m147","w_kanetsuki":"m015","w_irogarasu":"m148","w_inoriseki":"m058","w_shugozo":"m065","w_seiei":"m077","w_tetsuken":"m079","w_kurohei":"m018","w_shimofuri":"m054","w_yukidaruma":"m098","w_kogoe":"m039","w_shirokuma":"m052","w_senken":"m070","w_mogura":"m023","w_kageboushi":"m066","w_kagee":"m149","w_yamibotaru":"m064","w_takahei":"m090","w_orgo":"m005","w_kodaiko":"m012","w_dohyouoni":"m091","w_tetsushojo":"m152","w_sasayaki":"m141","w_kokedaruma":"m094","w_saboten":"m142","w_sasori":"m046","w_kinkoro":"g001","w_koromochi":"m038","w_mizugumo":"m186","w_ookami":"m008","w_garm":"m049","w_bram":"m059","w_teo":"m036","w_rinka":"m087","w_toraji":"m111","w_seri":"m113","w_poruka":"m011a","w_komari":"m012a","w_nat":"m014a","w_karin":"m082a","w_doro":"m112a","w_rizeria":"m063","w_hanna":"m118","w_sig":"m025b","w_vald":"m124","w_edmon":"m154","w_shoki":"m034","w_kai":"m019","w_iei":"m044","w_jako":"m067","w_gonzo":"m157","w_sekimori":"m117a","w_tomon":"m185","w_nakiya":"m002","w_akamugi":"m045","w_margo":"m155","w_aster":"m188","w_gina":"m122a","w_shokanban":"m158","w_tobakuban":"m006","w_taisho":"m053","w_mizuuri":"m092","w_ryogae":"m099","w_tsubo":"m033","w_keihin":"m114","w_sunaningyo":"m078","w_koganegai":"m173","w_tozoku":"m122","w_sasha":"m121","w_rojin":"m117","w_fukumen":"m009b","w_dreg":"m125","w_kaizoku":"m095","w_yakunin":"m183","w_ryoshi":"m175","w_okamiS":"m042a","w_uouri":"m137","w_todai":"m174","w_minarai":"m001","w_hatch":"m060","w_suifu":"m069","w_gaikotsu":"m009a","w_fujitsubo":"m030","w_utsubo":"m083","w_mifa":"m104","w_ordo":"m112b","w_riko":"m009","w_monso":"m027","w_kairouso":"m096","w_junreiM":"m028","w_junreiF":"m043","w_hoshigashi":"m074","w_kanetsukiS":"m001a","w_seitonoko":"m119","w_rouko":"m144","w_fuurou":"m011","w_kerbe":"m060b","w_oswald":"m093b","w_kishi":"m014","w_teishin":"m029","w_yukiusagi":"m042","w_tsurara":"m003a","w_hyouga":"m191","w_toride":"m093","w_bolts":"m037a","w_toby":"m064a","w_nel":"m061","w_elma":"m101","w_rokka":"m122b","w_gerd":"m180","w_dag":"m177","w_nii":"m200","w_yakou":"m038","w_kibasen":"m176","w_tsukihoe":"m007a","w_raichou":"m055","w_ferga":"m120","w_shuri":"m123","w_nene":"m008b","w_kitanoko":"m086","w_rolo":"m092a","w_kana":"m114a","w_numayamori":"m016","w_dokuhebi":"m112","w_dorogame":"m025a","w_dara":"m113b","w_goura":"m190","w_donta":"m017","w_mondou":"m020","w_kuuza":"m181","w_hakamoriM":"m086a","w_eihei":"m003","w_goumon":"m150","w_kanshu":"m075","w_yonaki":"m025","w_shinin":"m106","w_saomaou":"m108","w_serinin":"m162","w_sunamogu":"m022","w_muku":"m107"};
const cv=id=>WMAP[id]||id;
const ORDER=Object.keys(CARDS).sort((a,b)=>CARDS[a].no-CARDS[b].no), GLOWS=ORDER.filter(k=>CARDS[k].glow), OPPS=[], PRIZES=[], START=[];
const PRACTICE=new URLSearchParams(location.search).get("practice")==="1"; // 1回目は賭けなしの練習
const artSrc=c=>c.src||`../cards/img/c/${c.im}.png`;
// 最初の札束：トトがくれる2枚と、おまけの札
START.length=0; ["w_kai","w_muku","w_koromochi","w_koromochi","w_kawauso","w_kawauso","w_mizugumo","w_mizugumo","w_donguri","w_donguri"].forEach(c=>START.push(c));
// 相手：0＝札売りのトト（看板はヌシガエル）、1＝かわうそ亭の女将ベラ
OPPS.length=0; OPPS.push(
  {nm:"札売りのトト",who:"100",cap:9,depth:1,sig:"w_nushi",pool:["w_nushi","w_koromochi","w_koromochi","w_kawauso","w_kawauso","w_donguri","w_mizugumo","w_hane","w_ishikoro","w_kakashi","w_ookami","w_teo","w_poruka","w_rinka","w_fukuro","w_taisho","w_mizuuri"]},
  {nm:"女将ベラ",who:"070",cap:10,depth:2,sig:"w_kawauso",pool:["w_oya","w_kakashi","w_kakashi","w_ookami","w_ookami","w_hane","w_hane","w_mizugumo","w_ishikoro","w_tsuta","w_koromochi","w_seri","w_karin"]},
  {nm:"橋番のガルム",who:"g",cap:11,depth:2,sig:"w_garm",pool:["w_garm","w_bram","w_ishikoro","w_ishikoro","w_tsuta","w_tsuta","w_kakashi","w_ookami","w_hane","w_donguri","w_nat","w_toraji","w_komari"]},
  {nm:"看板娘ニコ",who:"070n",cap:12,depth:2,sig:"w_rizeria",pool:["w_rizeria","w_edmon","w_shoki","w_mugiwara","w_mugiwara","w_kamausagi","w_kamausagi","w_fusha","w_doro","w_kakashi","w_ookami","w_hane","w_seri","w_karin"]},
  {nm:"粉屋のモルト",who:"019k",cap:11,depth:2,sig:"w_fusha",pool:["w_fusha","w_hanna","w_fusha","w_mugiwara","w_mugiwara","w_mugiwara","w_kamausagi","w_doro","w_koromochi","w_hane","w_kakashi","w_poruka","w_nat"]},
  {nm:"門番ダリオ",who:"g10",cap:12,depth:2,sig:"w_honeban",pool:["w_honeban","w_sig","w_vald","w_kerbe","w_tetsuken","w_tetsuken","w_fuurou","w_fuurou","w_kurohei","w_kurohei","w_oswald","w_kishi","w_kishi","w_teishin","w_shishi","w_doro","w_doro","w_kamausagi","w_fusha","w_mugiwara","w_hakamori","w_rousoku","w_sekkan","w_ookami","w_teo","w_rinka","w_sekimori","w_tomon","w_akamugi"]},
  {nm:"胴元ゴンゾ",who:"135",cap:12,depth:2,sig:"w_rousoku",pool:["w_rousoku","w_rousoku","w_jako","w_nakiya","w_nakiya","w_tomon","w_hakamori","w_hakamori","w_honeban","w_sekkan","w_hakamoriM","w_eihei","w_goumon","w_kanshu","w_tetsushojo","w_sasayaki","w_doro","w_akamugi","w_akamugi","w_kakashi","w_ookami"]},
  {nm:"村長の孫ティム",who:"069",cap:9,depth:1,sig:"w_donguri",pool:["w_donguri","w_donguri","w_koromochi","w_koromochi","w_kawauso","w_mizugumo","w_hane","w_fukuro","w_mugiwara","w_kamausagi","w_ookami","w_kokedaruma","w_yonaki"]},
  {nm:"大頭取マルゴ",who:"134",cap:14,depth:3,sig:"w_koganegai",pool:["w_koganegai","w_fukumen","w_rojin","w_margo","w_aster","w_shokanban","w_shokanban","w_taisho","w_taisho","w_ryogae","w_mizuuri","w_sasori","w_sasori","w_sunamogu","w_akamugi","w_doro","w_tsubo"]},
  {nm:"闘技場の受付ジーナ",who:"137",cap:13,depth:3,sig:"w_sunamogu",pool:["w_sunamogu","w_sunamogu","w_sasori","w_saboten","w_saboten","w_hagewashi","w_sunaningyo","w_miira","w_tozoku","w_sasha","w_zazan","w_tobakuban","w_gina","w_keihin","w_serinin","w_akamugi","w_doro","w_ookami","w_kakashi","w_teo","w_rinka"]},
  {nm:"船大工ハッチ",who:"099c",cap:13,depth:3,sig:"w_hagewashi",pool:["w_hagewashi","w_hagewashi","w_minarai","w_minarai","w_yakunin","w_ryoshi","w_uouri","w_todai","w_okamiS","w_kaizoku","w_gaikotsu","w_yadokahou","w_fujitsubo","w_tobiuo","w_kamome","w_kurage","w_sunaningyo","w_sasori"]},
  {nm:"大司教オルド",who:"008",cap:14,depth:3,sig:"w_mifa",pool:["w_mifa","w_ordo","w_monso","w_monso","w_kairouso","w_junreiM","w_junreiF","w_hoshigashi","w_kanetsukiS","w_seitonoko","w_inoriseki","w_shirayuri","w_junreigani","w_rouko"]},
  {nm:"司書見習いリコ",who:"129r",cap:12,depth:2,sig:"w_inoriseki",pool:["w_inoriseki","w_riko","w_riko","w_irogarasu","w_kanetsuki","w_rouko","w_rouko","w_shirayuri","w_junreigani","w_junreigani","w_monso","w_seitonoko","w_hoshigashi"]},
  {nm:"炊事兵ボルツ",who:"099h",cap:12,depth:2,sig:"w_aster",pool:["w_aster","w_bolts","w_toride","w_toride","w_toby","w_nel","w_yukiusagi","w_yukiusagi","w_shimofuri","w_kogoe","w_kogoe","w_yukidaruma","w_senken"]},
  {nm:"魔術師エルマ",who:"089",cap:14,depth:3,sig:"w_shimofuri",pool:["w_shimofuri","w_elma","w_rokka","w_gerd","w_aster","w_shirokuma","w_hyouga","w_tsurara","w_tsurara","w_senken","w_senken","w_kogoe","w_shimofuri","w_shimofuri","w_yukidaruma"]},
  {nm:"半鬼の子ニィ",who:"073n",cap:12,depth:2,sig:"w_mogura",pool:["w_mogura","w_nii","w_dag","w_dag","w_yukiusagi","w_yukiusagi","w_yukidaruma","w_yukidaruma","w_shimofuri","w_tsurara","w_kogoe","w_toride","w_bolts"]},
  {nm:"牙の若衆ロロ",who:"m:m_rolo",cap:13,depth:3,sig:"w_ferga",pool:["w_ferga","w_rolo","w_kibasen","w_kibasen","w_tsukihoe","w_tsukihoe","w_kageboushi","w_kagee","w_yamibotaru","w_yakou","w_kitanoko","w_nene"]},
  {nm:"翼の語り部カナ",who:"054",cap:13,depth:3,sig:"w_shuri",pool:["w_shuri","w_kana","w_takahei","w_takahei","w_raichou","w_yamibotaru","w_yamibotaru","w_kagee","w_yakou","w_kageboushi","w_orgo","w_kitanoko"]},
  {nm:"鱗の料理番ドロ",who:"m:m_doro",cap:13,depth:3,sig:"w_dara",pool:["w_dara","w_doro","w_numayamori","w_numayamori","w_dokuhebi","w_dokuhebi","w_dorogame","w_mondou","w_yakou","w_kageboushi","w_kagee","w_yamibotaru"]},
  {nm:"角の太鼓打ちドン太",who:"m:m_donta",cap:13,depth:3,sig:"w_goura",pool:["w_goura","w_donta","w_kodaiko","w_kodaiko","w_dohyouoni","w_dohyouoni","w_kibasen","w_tsukihoe","w_takahei","w_kitanoko","w_kagee","w_yakou"]},
  {nm:"留守居のオルゴ",who:"m:monster_005",cap:14,depth:3,sig:"w_kuuza",pool:["w_kuuza","w_orgo","w_nene","w_ferga","w_shuri","w_dara","w_goura","w_raichou","w_dohyouoni","w_dorogame","w_kagee","w_tsukihoe","w_kana","w_rolo"]});
PRIZES.length=0;
OPPS.forEach(o=>{ o.sig=cv(o.sig); o.pool=o.pool.map(cv); }); START.splice(0,START.length,...START.map(cv));   // 物語の札の名前を、札の卓の札に読みかえる
const SHOP_CARDS=["w_koromochi","w_kawauso","w_mizugumo","w_donguri","w_hane"].map(cv), SHOP_PRICE=30;
// お金はRPGの記録にある（同じ端末の保存場所）
// 物語で出会うまでは相手の札に出さない人（RPGの進みの数）。出会う前の人物の絵を先に見せないため
const LATE=(o=>{ const r={}; for(const k in o){ const n=cv(k); r[n]=Math.min(r[n]===undefined?1e9:r[n],o[k]); } return r; })({w_edmon:41,w_vald:41,w_shoki:44,w_jako:45,w_sekimori:47,w_akamugi:46,w_aster:51,w_taisho:48,w_mizuuri:50,w_saboten:48,w_hagewashi:53,w_sunaningyo:53,w_rojin:53,w_miira:54,w_tozoku:54,w_koganegai:54,w_sasha:56,w_zazan:56,w_fukumen:59,w_dreg:65,w_kaizoku:64,w_yakunin:63,w_ryoshi:63,w_okamiS:63,w_uouri:63,w_todai:63,w_minarai:63,w_hatch:63,w_suifu:66,w_gaikotsu:64,w_fujitsubo:64,w_yadokahou:64,w_tobiuo:66,w_kurage:66,w_kamome:66,w_utsubo:66,w_mifa:73,w_ordo:68,w_riko:69,w_monso:68,w_kairouso:71,w_junreiM:67,w_junreiF:67,w_hoshigashi:68,w_kanetsukiS:68,w_seitonoko:68,w_junreigani:67,w_shirayuri:67,w_kanetsuki:71,w_irogarasu:71,w_inoriseki:71,w_rouko:71,w_shugozo:73,w_seiei:73,w_tetsuken:78,w_fuurou:78,w_kurohei:78,w_kerbe:80,w_oswald:81,w_kishi:81,w_teishin:81,w_toride:83,w_bolts:83,w_toby:83,w_nel:83,w_yukiusagi:84,w_shimofuri:84,w_yukidaruma:84,w_kogoe:84,w_elma:85,w_rokka:85,w_gerd:85,w_dag:86,w_nii:86,w_senken:87,w_tsurara:88,w_shirokuma:88,w_hyouga:90,w_mogura:88,w_kageboushi:91,w_yakou:91,w_kagee:91,w_yamibotaru:91,w_kibasen:93,w_tsukihoe:93,w_takahei:93,w_raichou:93,w_ferga:93,w_shuri:93,w_orgo:92,w_nene:92,w_kitanoko:92,w_rolo:93,w_kana:93,w_numayamori:93,w_dokuhebi:93,w_dorogame:93,w_kodaiko:93,w_dohyouoni:93,w_dara:93,w_goura:93,w_doro:93,w_donta:93,w_mondou:93,w_kuuza:96,w_kokedaruma:105,w_yonaki:105,w_hakamoriM:110,w_eihei:111,w_goumon:111,w_kanshu:112,w_tetsushojo:112,w_sasayaki:113});
function rpgStage(){ try{ return JSON.parse(localStorage.getItem("rpgPlay1")).flags.s||0; }catch(e){ return 0; } }
// 後から足した札（相手の持ち札に、記録が作られた後で加えるもの）
const ADDED=["w_sig","w_vald","w_edmon","w_shoki","w_hanna","w_fukuro","w_sekimori","w_tomon","w_akamugi","w_taisho","w_mizuuri","w_saboten","w_hagewashi","w_sunaningyo","w_rojin","w_miira","w_tozoku","w_koganegai","w_sasha","w_zazan","w_fukumen","w_dreg","w_kaizoku","w_yakunin","w_ryoshi","w_okamiS","w_uouri","w_todai","w_minarai","w_hatch","w_suifu","w_gaikotsu","w_fujitsubo","w_yadokahou","w_tobiuo","w_kurage","w_kamome","w_utsubo","w_mifa","w_ordo","w_riko","w_monso","w_kairouso","w_junreiM","w_junreiF","w_hoshigashi","w_kanetsukiS","w_seitonoko","w_junreigani","w_shirayuri","w_kanetsuki","w_irogarasu","w_inoriseki","w_rouko","w_shugozo","w_seiei","w_tetsuken","w_fuurou","w_kurohei","w_kerbe","w_oswald","w_kishi","w_teishin","w_toride","w_bolts","w_toby","w_nel","w_yukiusagi","w_shimofuri","w_yukidaruma","w_kogoe","w_elma","w_rokka","w_gerd","w_dag","w_nii","w_senken","w_tsurara","w_shirokuma","w_hyouga","w_mogura","w_kageboushi","w_yakou","w_kagee","w_yamibotaru","w_kibasen","w_tsukihoe","w_takahei","w_raichou","w_ferga","w_shuri","w_orgo","w_nene","w_kitanoko","w_rolo","w_kana","w_numayamori","w_dokuhebi","w_dorogame","w_kodaiko","w_dohyouoni","w_dara","w_goura","w_doro","w_donta","w_mondou","w_kuuza","w_kokedaruma","w_yonaki","w_hakamoriM","w_eihei","w_goumon","w_kanshu","w_tetsushojo","w_sasayaki"].map(cv);
function rpgGold(add){ try{ const t=JSON.parse(localStorage.getItem("rpgPlay1")); if(add){ t.gold+=add; localStorage.setItem("rpgPlay1",JSON.stringify(t)); } return t.gold; }catch(e){ return 0; } }
function goldTag(){ return `<span style="color:var(--text)">${rpgGold().toLocaleString()} G</span>`; }

// ---------- 記録 ----------
let S;
function fresh(){ return {v:5,col:countOf(START),seen:{},op:OPPS.map(o=>({pool:o.pool.slice(),base:[...new Set(o.pool)],won:0,lost:0})),last:{},coin:0,games:0,shigoro:0}; }
function countOf(a){ const c={}; a.forEach(x=>c[x]=(c[x]||0)+1); return c; }
function load(){ try{ const t=localStorage.getItem(KEY); S=t?JSON.parse(t):fresh(); }catch(e){ S=fresh(); } if(S.v===4) S=migrate(S); if(S.v!==5) S=fresh();
  while(S.op.length<OPPS.length){ const o=OPPS[S.op.length]; S.op.push({pool:o.pool.slice(),base:[...new Set(o.pool)],won:0,lost:0}); }
  // 相手ごとに「もう配った札」を覚えておき、後の更新で相手に足した札は、その相手の持ち札へ一度だけ加える
  OPPS.forEach((o,k)=>{ const st=S.op[k]; if(!st.base) st.base=[...new Set(o.pool.filter(c=>!ADDED.includes(c)))];
    [...new Set(o.pool)].forEach(c=>{ if(!st.base.includes(c)){ o.pool.filter(x=>x===c).forEach(()=>st.pool.push(c)); st.base.push(c); } }); });
  // RPGの出来事でもらった札（rpgCardGift）を手札に入れる
  try{ const gs=JSON.parse(localStorage.getItem("rpgCardGift")||"[]"); if(gs.length){ gs.forEach(c=>{ c=cv(c); if(CARDS[c]) S.col[c]=(S.col[c]||0)+1; }); localStorage.removeItem("rpgCardGift"); save(); } }catch(e){}
  Object.keys(S.col).forEach(k=>{ if(!CARDS[k]) delete S.col[k]; S.seen[k]=1; }); }
// 前の記録（物語の札）を、札の卓の札に読みかえて引き継ぐ（持っていた札は、同じ枚数だけ読みかえた札になる）
function migrate(T){ const mp=o=>{ const r={}; for(const k in o||{}){ const n=cv(k); if(CARDS[n]) r[n]=(r[n]||0)+o[k]; } return r; };
  T.col=mp(T.col); const sn={}; Object.keys(T.seen||{}).forEach(k=>{ sn[cv(k)]=1; }); T.seen=sn;
  (T.op||[]).forEach(st=>{ st.pool=(st.pool||[]).map(cv).filter(c=>CARDS[c]); if(st.base) st.base=[...new Set(st.base.map(cv))]; });
  Object.keys(T.last||{}).forEach(k=>{ T.last[k]=(T.last[k]||[]).map(cv); }); T.v=5; return T; }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
function restock(){
  OPPS.forEach((o,k)=>{ const st=S.op[k]; const want=countOf(o.pool.filter(c=>CARDS[c].r<=2)); const have=countOf(st.pool);
    Object.keys(want).forEach(c=>{ for(let i=(have[c]||0);i<want[c];i++) st.pool.push(c); }); });
}
function owned(){ const a=[]; Object.keys(S.col).sort(byCard).forEach(k=>{ for(let i=0;i<S.col[k];i++) a.push(k); }); return a; }
function byCard(a,b){ return CARDS[b].r-CARDS[a].r || sum(CARDS[b].n)-sum(CARDS[a].n) || (a<b?-1:1); }
function sum(n){ return n[0]+n[1]+n[2]+n[3]; }
function rk(list){ return list.reduce((s,c)=>s+CARDS[c].r,0); }

// ---------- 札の絵 ----------
const N=v=>v>=10?`<span style="letter-spacing:-.08em">${v}</span>`:String(v); // 2けたの数字は字間をつめる（スキルで10をこえることもある）
const QF=(w,q)=>{ const t=q.map(k=>QK[k].nm).join("・"); return Math.max(8,Math.min(Math.round(w*0.14),Math.floor(w*0.94/t.length))); };   // スキルの字の大きさ（2つでも1行に横並び）
// 札の絵（札の卓と同じ）。o.n：今の数字／o.q：今のスキル／o.dim：もう働かないスキル（暗く）／o.wait：執念で戻る途中／o.sealed：封印／o.w：鉄壁の盾の辺
// RPGだけ：o.mini（数字なしの小さな札）・o.count（同じ札の枚数）
function cardEl(cid,owner,w,h,o={}){
  const c=CARDS[cid], d=document.createElement("div");
  d.className="card "+owner; d.style.width=w+"px"; d.style.height=h+"px";
  const nums=o.n||c.n, q=o.mini?[]:(o.q||c.q||[]), fs=Math.max(11,Math.round(w*0.19));
  // 鉄壁が守っている辺は、数字の下に小さな盾の印。盤の札は、置いたときに決まった辺（o.w）。手札は、いちばん小さい数字の辺
  const wl=!(o.q||c.q||[]).includes("wall")?[]:o.w?[0,1,2,3].map(i=>o.w.includes(i)):nums.map(v=>v===Math.min(...nums)), WL=()=>"";
  const [iw,ih]=IMG[c.im], bw=w*0.96, bh=h*0.76;   // 絵の入る場所（.art と同じ）
  const fr=(typeof SIZE!=="undefined"&&SIZE[c.im])||0, DPR=window.devicePixelRatio||1;
  const fit=iw<=bw&&ih<=bh, sc=!fit?(iw>bw*1.7&&ih>bh*1.3?0.5:1):fr?Math.max(1,Math.round(Math.min(bw/iw,bh*fr/ih)*DPR)/DPR):Math.max(1,Math.floor(Math.min(w*0.88/iw,h*0.66/ih)));
  const top=ih*sc<=bh?(bh-ih*sc)/2:0;
  const fc=!fit&&typeof FACE!=="undefined"&&FACE[c.im], cl2=(v,lo)=>Math.min(0,Math.max(lo,v));
  const ix=fc&&iw*sc>bw?cl2(bw/2-fc[0]*iw*sc,bw-iw*sc):null, iy=fc&&ih*sc>bh?cl2(bh*0.4-fc[1]*ih*sc,bh-ih*sc):top;
  const pos=ix!==null?`left:${ix}px;transform:none;top:${iy}px`:`top:${iy}px`;
  d.innerHTML=`<div class="face"></div>
   <div class="art"><img src="${artSrc(c)}" style="width:${iw*sc}px;height:${ih*sc}px;${pos}"></div>
   ${c.r>=6?`<div class="holo"><i style="left:18%;top:30%"></i><i style="left:70%;top:22%;animation-delay:.6s"></i><i style="left:30%;top:62%;animation-delay:1.2s"></i><i style="left:78%;top:58%;animation-delay:.3s"></i><i style="left:52%;top:40%;animation-delay:.9s"></i></div>`:""}
   <div class="stars">★${c.r}</div><div class="shield"></div>
   <div class="n" style="font-size:${fs}px;left:0;right:0;top:${Math.round(h*0.03)}px${WL(0)}">${N(nums[0])}</div>
   <div class="n" style="font-size:${fs}px;right:${Math.round(w*0.04)}px;top:${Math.round(h*0.42)}px${WL(1)}">${N(nums[1])}</div>
   <div class="n" style="font-size:${fs}px;left:0;right:0;bottom:${q.length?Math.round(h*0.155):Math.round(h*0.04)}px${WL(2)}">${N(nums[2])}</div>
   <div class="n" style="font-size:${fs}px;left:${Math.round(w*0.04)}px;top:${Math.round(h*0.42)}px${WL(3)}">${N(nums[3])}</div>
   ${q.length?`<div class="qk" style="font-size:${QF(w,q)}px;line-height:1.15">${q.map(k=>o.sealed?QK[k].nm:(o.dim||[]).includes(k)?`<span class="qd">${QK[k].nm}</span>`:(o.wait||[]).includes(k)?`<span class="qw">${QK[k].nm}</span>`:QK[k].nm).join("・")}</div>`:""}`;
  if(o.mini) d.querySelectorAll(".n").forEach(x=>x.remove());
  d.style.borderColor=RARE[Math.min(6,c.r)]; d.style.borderWidth=c.r>=5?"3px":"2px"; if(c.r>=6) d.classList.add("r6"); if(c.r===5) d.classList.add("glow");   // ★5はどれも光が流れる（光る札も同じ）
  if(o.shield) d.classList.add("shielded"); if(o.sealed) d.classList.add("sealed");
  if(!o.sealed&&!o.mini) addShields(d,wl,(o.dim||[]).includes("wall"));
  d._st={dim:o.dim||[],sealed:!!o.sealed,wait:o.wait||[],hand:!!o.hand};   // 長押し・タップの説明で、札の表と同じ様子を見せるため
  holdToShow(d,cid);
  if(o.count>1){ const b=document.createElement("div"); b.className="mark t"; b.style.bottom="auto"; b.style.top="-2px"; b.style.left="auto"; b.style.right="-2px"; b.style.transform="none"; b.textContent="×"+o.count; d.appendChild(b); }
  return d;
}
// 鉄壁の盾の印を付ける（on：辺ごとに付けるか。dead：働かないとき薄く）
function addShields(d,on,dead){
  d.querySelectorAll(".n .wl").forEach(e=>e.remove());
  on.forEach((v,i)=>{ if(!v) return; const sh=document.createElement("i"); sh.className="wl"+(i===2?" side":"")+(dead?" dead":""); sh.innerHTML='<svg viewBox="0 0 12 14"><path d="M6 1 11 3v4c0 3-2.2 5.2-5 6-2.8-.8-5-3-5-6V3z" fill="#d8e6ff" stroke="#1b2333" stroke-width="1.4"/></svg>'; const n=d.querySelectorAll(".n")[i]; if(n) n.appendChild(sh); });
}
function backEl(w,h){ const d=el("div","card back"); d.style.width=w+"px"; d.style.height=h+"px"; d.innerHTML='<div class="bk"></div>'; return d; }
function who(id,box){ // 人物の正面の立ち姿（2倍、上半身で切る）。"g"＝橋番のガルム（魔物の絵の顔）
  const d=document.createElement("div"); d.className="sprite";
  if(id==="g10"){ d.style.cssText=`width:${box[0]}px;height:${box[1]}px;background:url(img/monster_010.png) no-repeat;background-size:${box[0]*1.7}px auto;background-position:45% 4%;image-rendering:pixelated`; return d; }
  if(id==="g") id="132";   // 橋番のガルム（人の型の石の巨人の絵）
  if(id.startsWith("m:")){ d.style.cssText=`width:${box[0]}px;height:${box[1]}px;background:url(img/${id.slice(2)}.png) no-repeat;background-size:auto ${box[1]*1.1}px;background-position:30% 0;image-rendering:pixelated`; return d; } // 魔物の姿の相手（牙の若衆ロロ など）
  d.style.cssText=`width:${box[0]}px;height:${box[1]}px;background-image:url(img/person_${id}.png);background-size:288px 600px;background-position:${-(96)+(box[0]-96)/2}px ${box[1]>=120?0:-4}px`;
  return d;
}
function desc(cid){ // 札をタップしたときの説明：名前と、スキル（名前の色を変えて、言葉で）
  const c=CARDS[cid];
  return `<div style="font-weight:700;font-size:14px">${c.nm}</div>`+(c.q?c.q.map(k=>`<div style="font-size:13px;line-height:1.45"><span style="color:var(--gold);font-weight:700">${QK[k].nm}</span>　${QK[k].ds}</div>`).join(""):`<div style="font-size:13px;color:var(--sub)">スキルなし</div>`);
}
function toast(t){ const e=document.createElement("div"); e.className="toast"; e.textContent=t; document.querySelector(".screen").appendChild(e); setTimeout(()=>e.remove(),1300); }
const $app=document.getElementById("app");
function screen(){ $app.innerHTML=""; const s=document.createElement("div"); s.className="screen"; $app.appendChild(s); return s; }
function el(tag,cls,html){ const e=document.createElement(tag); if(cls) e.className=cls; if(html!==undefined) e.innerHTML=html; return e; }

// ---------- 長押しで札をくわしく見る ----------
let HOLD=null, EAT=false;
function holdToShow(d,cid){
  const start=()=>{ clearTimeout(HOLD); HOLD=setTimeout(()=>{ EAT=true; detail(cid,d._st); },420); }, stop=()=>clearTimeout(HOLD);
  d.addEventListener("pointerdown",start); d.addEventListener("pointerup",stop); d.addEventListener("pointerleave",stop); d.addEventListener("pointercancel",stop);
  d.addEventListener("contextmenu",e=>e.preventDefault());
}
document.addEventListener("click",e=>{ if(EAT){ EAT=false; e.stopPropagation(); e.preventDefault(); } },true);
// 札をくわしく見るとき、さわった札と同じ色（青＝こちら・赤＝相手）で見せる
let LASTOWN="nb";
addEventListener("pointerdown",e=>{ const c=e.target.closest&&e.target.closest(".card"); LASTOWN=c?(c.classList.contains("op")?"op":c.classList.contains("me")?"me":"nb"):"nb"; },true);
// くわしく見るときも、札の表と同じ様子（暗い・取り消し線・戻る途中）で見せ、わけを一言そえる（札の卓と同じ）
function whyDim(k,st){
  if(st.hand) return "この先、条件がそろうことはない";
  if(k==="peek") return "盤に出た。見えた札は、そのまま見える";
  if(k==="guard") return "こらえた。この先は働かない";
  if(k==="spite") return "使った。この先は働かない";
  if(k==="revive") return "戻ってきた。この先は働かない";
  if(FULLFIGHT.includes(k)) return "上下左右が埋まり、号令が届かない。この先は働かない";
  if(k==="cheer") return "この手で働いた。この先は働かない";
  if(k==="awe"||k==="seal") return "置いたときに働いた。この先は働かない";
  if(k==="turn") return "置いたときに向きが決まった。この先は働かない";
  if(k==="pinch") return "はさめる列が残っていない。この先は働かない";
  if(k==="barrier") return "結界は1手だけ。この先は働かない";
  if(ONPUT.includes(k)) return "置いたときに働いた（上がった数字はそのまま）。この先は働かない";
  return "この先は働かない";
}
// 札をタップ（長押し）したときの説明：スキルごとに「いつ働くか（色の札）・名前」→ 起きること（1行）→ 細かい決まり（小さく）
// 文はすべて cards-data.js の QK・QTM から。RPGだけ：図鑑の番号・同じ系統・手に入れ方
function detail(cid,st){
  SND.se("tap"); st=st||{dim:[],sealed:false,wait:[]};
  const c=CARDS[cid], v=el("div","veil"); v.style.zIndex=40;
  const k=cardEl(cid,LASTOWN,150,196,{dim:st.dim,sealed:st.sealed,wait:st.wait}); k.classList.add("pop"); v.appendChild(k);
  v.appendChild(el("div","",`<div style="font-size:20px;font-weight:700;text-align:center">${c.nm}</div><div class="dst" style="text-align:center;color:${c.r>=6?"#ffe08a":RARE[c.r]};letter-spacing:2px">${"★".repeat(c.r)}</div>`));
  const q=el("div","frame",""); q.style.cssText+="padding:10px 14px;width:min(330px,88vw);line-height:1.6";
  const one=key=>{ const x=QK[key], t=QTM[x.tm];
    const sealed=st.sealed, dim=!sealed&&(st.dim||[]).includes(key), wait=!sealed&&(st.wait||[]).includes(key);
    const why=sealed?"封印で消された":dim?whyDim(key,st):wait?"取られている。次の自分の番に戻ってくる":"";
    return `<div class="qx${sealed||dim?" off":""}${sealed?" cut":""}${wait?" wait":""}"><div class="qxh"><span class="qxt" style="color:${t.col};border-color:${t.col}88;background:${t.col}1f">${t.nm}</span><span class="qxn">${x.nm}</span></div>`
      +`<div class="qxd">${x.ds.replace(/(すべての数字[＋−]\d+|取った札が追撃)/,'<span style="white-space:nowrap">$1</span>')}</div>${x.nt?`<div class="qxs">${x.nt.replace(/(（?1回だけ）?|盤の最後の1マスは選べない)/,'<span style="white-space:nowrap">$1</span>')}</div>`:""}${why?`<div class="qxw">▸ ${why}</div>`:""}</div>`; };
  let body=`<div style="font-size:12px;color:var(--sub);text-align:center;margin-bottom:4px">No.${String(c.no).padStart(3,"0")}</div>`;
  body+=c.q?c.q.map(one).join(""):`<div style="font-size:14px;color:var(--sub);text-align:center">スキルなし</div>`;
  if(c.fam){ const f=ORDER.filter(x=>CARDS[x].fam===c.fam&&x!==cid); if(f.length) body+=`<div style="font-size:12px;color:var(--sub);margin-top:6px;text-align:center">同じ系統：${f.map(x=>S&&S.seen[x]?CARDS[x].nm:"？？？").join("・")}</div>`; }
  if(c.only) body+=`<div style="font-size:12px;color:#ffb3d0;margin-top:6px;text-align:center">${c.only}</div>`;
  q.innerHTML=body;
  v.appendChild(q); v.onclick=()=>v.remove(); document.body.appendChild(v);   // 画面の外に置く：相手の手で画面が描き直されても、開いたままにする
}

// ---------- 相手の手札（上限の中で一番強い5枚。看板札は必ず入れる） ----------
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function oppDeck(pool,cap,must){ // 相手の手札：毎回組み方を変え、並びも混ぜる
  const p=pool.slice().sort(byCard), n=p.length, all=[], seen=new Set();
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
    const h=[p[a],p[b],p[c],p[d],p[e]], r=rk(h); if(r>cap) continue;
    if(must && pool.includes(must) && !h.includes(must)) continue;
    const key=h.join(); if(seen.has(key)) continue; seen.add(key);
    all.push([r*100+h.reduce((s,x)=>s+sum(CARDS[x].n),0),h]);
  }
  if(!all.length) return shuffle(p.slice(-5));
  all.sort((x,y)=>y[0]-x[0]);
  const top=all[0][0], cand=all.filter(x=>x[0]>=top-130).slice(0,10);
  return shuffle(cand[Math.floor(Math.random()*cand.length)][1].slice());
}
function bestDeck(pool,cap,must){
  const p=pool.slice().sort(byCard); let best=null,bs=-1;
  const n=p.length;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){
    const h=[p[a],p[b],p[c],p[d],p[e]], r=rk(h); if(r>cap) continue;
    if(must && pool.includes(must) && !h.includes(must)) continue;
    const sc=r*100+h.reduce((s,x)=>s+sum(CARDS[x].n),0);
    if(sc>bs){ bs=sc; best=h; }
  }
  if(!best){ best=p.slice(-5); }
  return best;
}

// ---------- 町 ----------
function coinTag(){ return `<span style="color:var(--gold)">◎ ${S.coin.toLocaleString()}</span>`; }
function town(){ parent.postMessage({t:"close"},"*"); }
// 札帳：240種を番号の順に。持っていない札は影だけ
function collection(page){
  // 出会った札・持っている札だけが載る（全部で何種類あるかは見せない）
  const list=ORDER.filter(id=>S.col[id]||S.seen[id]);
  const s=screen(), per=25, pages=Math.max(1,Math.ceil(list.length/per)); page=Math.max(0,Math.min(pages-1,page));
  const have=Object.keys(S.col).length;
  const bar=el("div","bar"); const b=el("button","btn back","✕"); b.onclick=town;
  const sb=el("button","btn gold","札売り"); sb.style.cssText+="width:auto;padding:6px 10px;font-size:14px"; sb.onclick=shop;   // 札が減っても、ここで買い足せる
  bar.appendChild(el("div","title","札帳")); bar.appendChild(el("div","lbl",`持っている札 <b style="color:var(--gold)">${have}</b>種`)); bar.appendChild(sb); bar.appendChild(b); s.appendChild(bar);
  const g=el("div","book");
  list.slice(page*per,(page+1)*per).forEach(id=>{
    const box=el("div","bk1");
    if(S.col[id]){ box.appendChild(cardEl(id,"nb",66,86,{count:S.col[id]})); }
    else { const c=CARDS[id], sh=el("div","card shadow"); sh.style.cssText="width:66px;height:86px";
      sh.innerHTML=S.seen[id]?`<div class="art"><img src="${artSrc(c)}" style="${(()=>{ const [iw,ih]=IMG[c.im], sc=iw<=58&&ih<=56?Math.max(1,Math.floor(Math.min(58/iw,56/ih))):1; return `width:${iw*sc}px;height:${ih*sc}px;top:${ih*sc<=56?(56-ih*sc)/2:0}px`; })()}"></div>`:`<div class="q">？</div>`;
      box.appendChild(sh); }
    box.appendChild(el("div","no",String(CARDS[id].no).padStart(3,"0")));
    g.appendChild(box);
  });
  s.appendChild(g);
  const nav=el("div","pager");
  const pv=el("button","btn","‹"); pv.onclick=()=>collection(page-1); if(page===0) pv.classList.add("dim");
  const nx=el("button","btn","›"); nx.onclick=()=>collection(page+1); if(page===pages-1) nx.classList.add("dim");
  const dots=el("div","dots"); for(let i=0;i<pages;i++){ const d=el("i",i===page?"on":""); d.onclick=()=>collection(i); dots.appendChild(d); }
  nav.appendChild(pv); nav.appendChild(dots); nav.appendChild(nx); s.appendChild(nav);
  let sx=null; g.addEventListener("pointerdown",e=>{ sx=e.clientX; }); g.addEventListener("pointerup",e=>{ if(sx!==null&&Math.abs(e.clientX-sx)>60) collection(page+(e.clientX<sx?1:-1)); sx=null; });
}
function gain(cid){ S.col[cid]=(S.col[cid]||0)+1; S.seen[cid]=1; save(); }
function reveal(cid,title,back){
  const v=el("div","veil");
  v.appendChild(el("div","big",title));
  const c=cardEl(cid,"me",130,170); c.classList.add("flip"); v.appendChild(c);
  v.appendChild(el("div","",desc(cid))); v.lastChild.style.cssText="font-size:13px;padding:0 20px;text-align:center";
  const b=el("button","btn gold","受け取る"); b.onclick=()=>{ v.remove(); if(back) back(); }; v.appendChild(b);
  document.querySelector(".screen").appendChild(v);
}

// ---------- 遊び場 ----------
function casino(){
  const s=screen();
  const bar=el("div","bar"); const b=el("button","btn back","✕"); b.onclick=town; bar.appendChild(el("div","title","遊び場")); const right=el("div","",coinTag()); bar.appendChild(right); bar.appendChild(b); s.appendChild(bar);
  const tile=(title,sub,cid,go)=>{ const f=el("div","frame opp"); const inf=el("div","info"); inf.appendChild(el("div","nm",title)); inf.appendChild(el("div","sub",sub)); f.appendChild(inf); const c=cardEl(cid,S.col[cid]?"me":"nb",64,84); f.appendChild(c); f.onclick=go; return f; };
  const ex=el("div","row"); ex.style.gap="8px"; ex.style.alignItems="center";
  const gl=el("div","lbl",goldTag()); gl.style.fontSize="14px"; gl.style.minWidth="64px"; ex.appendChild(gl);
  [[50,100],[250,500]].forEach(([c,g])=>{ const bt=el("button","btn",`◎${c}<small style="color:var(--sub)">（${g}G）</small>`); bt.style.flex="1"; bt.style.fontSize="14px"; bt.style.padding="8px 6px";
    bt.onclick=()=>{ if(rpgGold()<g){ toast("お金が足りない"); return; } rpgGold(-g); S.coin+=c; save(); casino(); toast(`コイン ◎${c} にかえた`); }; ex.appendChild(bt); });
  s.appendChild(ex);
  s.appendChild(tile("スロット","7が3つそろうと、ここだけの札","m004",slot));
  s.appendChild(tile("チンチロ","ピンゾロで勝つと、ここだけの札","m050",chin));
  s.appendChild(el("div","lbl","景品"));
  const info=el("div","info2","");
  const r=el("div","row"); r.style.gap="6px"; r.style.flexWrap="wrap";
  PRIZES.forEach(([cid,price])=>{ const w=el("div",""); w.style.cssText="display:flex;flex-direction:column;align-items:center;gap:6px";
    const c=cardEl(cid,"nb",52,68); w.appendChild(c);
    const p=el("div","",`<span style="color:var(--gold);font-size:13px">◎${price}</span>`); p.style.minHeight="30px"; w.appendChild(p);
    c.onclick=()=>{ info.innerHTML=desc(cid); r.querySelectorAll(".card").forEach(x=>x.classList.remove("target")); c.classList.add("target");
      r.querySelectorAll(".buy").forEach(x=>{ x.outerHTML=`<span style="color:var(--gold);font-size:13px">◎${x.dataset.p}</span>`; });
      const bt=el("button","btn gold buy",`交換 ◎${price}`); bt.dataset.p=price; bt.style.cssText+="font-size:12px;padding:5px 6px"; p.innerHTML=""; p.appendChild(bt);
      bt.onclick=()=>{ if(S.coin<price){ toast("コインが足りない"); return; } S.coin-=price; gain(cid); reveal(cid,"交換した！",casino); }; };
    r.appendChild(w); });
  s.appendChild(r); s.appendChild(info);
}
// スロット
const SYM=[["7",3],["鎧",3],["炎",5],["鴉",6],["雫",8]];
const PAY3={"7":1000,"鎧":300,"炎":120,"鴉":60,"雫":30}, PAY2={"7":60,"鎧":30,"炎":20,"鴉":16,"雫":13};
const SYMIMG={"鎧":["m004",1],"炎":["m007",2],"鴉":["m037",2],"雫":["m001",3]};
function symEl(k){ const d=el("div",""); d.style.cssText="width:100%;height:100%;display:flex;align-items:center;justify-content:center";
  if(k==="7"){ d.innerHTML='<span style="font-family:Avenir Next,system-ui;font-weight:900;font-size:64px;color:#ffd35a;text-shadow:0 3px 0 #8a4b10,0 0 12px #ffb347">7</span>'; }
  else { const [im,sc]=SYMIMG[k], [w,h]=IMG[im]; d.innerHTML=`<img src="../cards/img/c/${im}.png" style="width:${w*sc}px;height:${h*sc}px;image-rendering:pixelated">`; }
  return d; }
function pickSym(){ let r=Math.random()*25; for(const [k,w] of SYM){ if((r-=w)<0) return k; } return "雫"; }
let SL=null;
function slot(){
  const s=screen(); SL=SL||{busy:false,last:["7","鎧","炎"]};
  const bar=el("div","bar"); const b=el("button","btn back","✕"); b.onclick=()=>{ if(!SL.busy) casino(); }; bar.appendChild(el("div","title","スロット")); const ct=el("div","",coinTag()); bar.appendChild(ct); bar.appendChild(b); s.appendChild(bar);
  const mac=el("div","frame"); mac.style.cssText+="padding:14px;display:flex;gap:8px;justify-content:center;background:linear-gradient(#3a2430,#1d1418)";
  const reels=[0,1,2].map(i=>{ const r=el("div",""); r.style.cssText="width:104px;height:128px;background:linear-gradient(#f6ecd6,#d8c8a6);border:3px solid #5a3d2a;border-radius:6px;overflow:hidden;box-shadow:0 0 0 2px #000 inset"; r.appendChild(symEl(SL.last[i])); mac.appendChild(r); return r; });
  s.appendChild(mac);
  const res=el("div","info2",""); res.style.fontSize="18px"; res.style.color="var(--gold)"; s.appendChild(res);
  // 配当表
  const pt=el("div","frame"); pt.style.cssText+="padding:8px 12px;display:grid;grid-template-columns:auto 1fr auto 1fr;gap:4px 10px;align-items:center;font-size:13px";
  SYM.forEach(([k])=>{ const a=el("div",""); a.style.cssText="width:34px;height:34px"; const se=symEl(k); se.style.transform="scale(.42)"; se.style.transformOrigin="center"; a.appendChild(se);
    pt.appendChild(a); pt.appendChild(el("div","",`3つ　<b style="color:var(--gold)">◎${PAY3[k]}</b>`)); pt.appendChild(el("div","lbl","2つ")); pt.appendChild(el("div","",`<b>◎${PAY2[k]}</b>`)); });
  s.appendChild(pt);
  const sp=el("div",""); sp.style.flex="1"; s.appendChild(sp);
  const go=el("button","btn gold","回す（◎10）"); go.style.fontSize="20px"; go.style.padding="16px";
  const spin=()=>{ if(SL.busy) return; if(S.coin<10){ toast("コインが足りない"); return; }
    SL.busy=true; S.coin-=10; save(); ct.innerHTML=coinTag(); res.textContent="";
    const out=[pickSym(),pickSym(),pickSym()]; let t=0;
    const iv=setInterval(()=>{ t++; reels.forEach((r,i)=>{ if(t<8+i*6){ r.innerHTML=""; r.appendChild(symEl(SYM[(t+i*2)%5][0])); } else if(t===8+i*6){ r.innerHTML=""; r.appendChild(symEl(out[i])); r.animate([{transform:"translateY(-10px)"},{transform:"none"}],{duration:160}); } });
      if(t>=8+12){ clearInterval(iv); SL.last=out; finish(out); } },70);
  };
  const finish=(o)=>{ let win=0; if(o[0]===o[1]&&o[1]===o[2]) win=PAY3[o[0]]; else if(o[0]===o[1]) win=PAY2[o[0]];
    S.coin+=win; save(); ct.innerHTML=coinTag(); SL.busy=false;
    if(win){ res.textContent=`◎${win} 当たり！`; mac.animate([{filter:"brightness(1.6)"},{filter:"none"}],{duration:500,iterations:win>=300?4:1}); } else res.textContent="";
    if(o.join("")==="777"){ gain("m004"); reveal("m004","大当たり！",null); }
    else if(o.join("")==="鎧鎧鎧"&&!S.col.L05&&!(S.gotL||{}).L05){ S.gotL=S.gotL||{}; S.gotL.L05=1; gain("L05"); reveal("L05","限定の札！",null); } };
  go.onclick=spin; mac.onclick=spin;
  s.appendChild(go);
}
// チンチロ
function hand(d){ const a=d.slice().sort((x,y)=>x-y);
  if(a[0]===a[2]) return a[0]===1?{nm:"ピンゾロ",rk:100,m:5}:{nm:`${a[0]}のゾロ目`,rk:90+a[0],m:3};
  if(a.join("")==="456") return {nm:"シゴロ",rk:80,m:2};
  if(a.join("")==="123") return {nm:"ヒフミ",rk:-10,m:2};
  if(a[0]===a[1]) return {nm:`${a[2]}の目`,rk:a[2],m:1};
  if(a[1]===a[2]) return {nm:`${a[0]}の目`,rk:a[0],m:1};
  return null; }
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dieEl(v,size){ const d=el("div",""); d.style.cssText=`width:${size}px;height:${size}px;background:#fbf6ea;border-radius:${size*0.18}px;box-shadow:0 2px 0 #a99a80,0 0 0 1px #0004 inset;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:${size*0.12}px;gap:1px`;
  for(let i=0;i<9;i++){ const p=el("div",""); if(PIPS[v].includes(i)) p.style.cssText=`border-radius:50%;background:${v===1?"#d23":"#222"};width:${v===1?"100%":"78%"};height:${v===1?"100%":"78%"};margin:auto`; d.appendChild(p); } return d; }
let CH={bet:10};
function chin(){
  const s=screen(); CH.state=CH.state||"bet";
  const bar=el("div","bar"); const b=el("button","btn back","✕"); b.onclick=()=>{ if(CH.state==="bet"||CH.state==="done"){ CH.state="bet"; casino(); } }; bar.appendChild(el("div","title","チンチロ")); const ct=el("div","",coinTag()); bar.appendChild(ct); bar.appendChild(b); s.appendChild(bar);
  const dl=el("div","frame opp"); const w=el("div","who"); w.style.width="56px"; w.style.height="70px"; w.appendChild(who("099",[56,70])); dl.appendChild(w);
  const di=el("div","info"); di.appendChild(el("div","nm","壺振りのゲン")); const dh=el("div","sub",CH.dh?`親の目：${CH.dh}`:"親"); di.appendChild(dh); dl.appendChild(di); s.appendChild(dl);
  const bowl=el("div",""); bowl.style.cssText="margin:6px auto;width:300px;height:220px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,#5a3b2a 0%,#3a2418 55%,#1e120c 75%);box-shadow:0 0 0 6px #6b4a33,0 10px 20px #000a,inset 0 12px 30px #000c;display:flex;align-items:center;justify-content:center;gap:14px";
  const dice=CH.dice||[4,5,6]; dice.forEach(v=>bowl.appendChild(dieEl(v,52))); s.appendChild(bowl);
  const msg=el("div","info2",CH.msg||""); msg.style.fontSize="17px"; msg.style.color="var(--gold)"; s.appendChild(msg);
  const mh=el("div","info2",CH.ph?`こちらの目：${CH.ph}`:""); s.appendChild(mh);
  const sp=el("div",""); sp.style.flex="1"; s.appendChild(sp);
  const roll=(cb)=>{ let t=0; const iv=setInterval(()=>{ t++; const r=[1,2,3].map(()=>1+Math.floor(Math.random()*6)); bowl.innerHTML=""; r.forEach(v=>bowl.appendChild(dieEl(v,52))); if(t>=10){ clearInterval(iv); cb(r); } },60); };
  if(CH.state==="bet"){
    const r=el("div","row"); r.style.gap="8px"; [10,50,100].forEach(v=>{ const bt=el("button","btn"+(CH.bet===v?" gold":""),`◎${v}`); bt.style.flex="1"; bt.onclick=()=>{ CH.bet=v; chin(); }; r.appendChild(bt); }); s.appendChild(r);
    const go=el("button","btn gold","勝負"); go.style.fontSize="20px"; go.style.padding="14px";
    go.onclick=()=>{ if(S.coin<CH.bet*2){ toast("コインが足りない（賭けの2倍が要る）"); return; } CH.state="dealer"; CH.try=0; CH.dh=null; CH.ph=null; CH.msg="親が振る…"; chin(); dealerRoll(); };
    s.appendChild(go);
  } else if(CH.state==="player"){
    const go=el("button","btn gold",`振る（あと${3-CH.try}回）`); go.style.fontSize="20px"; go.style.padding="14px";
    const doRoll=()=>{ if(CH.rolling) return; CH.rolling=true; roll(r=>{ CH.rolling=false; CH.dice=r; CH.try++; const h=hand(r);
        if(h){ CH.ph=h.nm; CH.phv=h; if(h.nm==="シゴロ"){ S.shigoro=(S.shigoro||0)+1; save(); } settle(); if(h.nm==="シゴロ") setTimeout(()=>awards(),1200); } else if(CH.try>=3){ CH.ph="目なし"; CH.phv={nm:"目なし",rk:0,m:1}; settle(); } else { CH.msg="目なし…もう一度"; chin(); } }); };
    go.onclick=doRoll; bowl.onclick=doRoll; s.appendChild(go);
  } else if(CH.state==="done"){
    const go=el("button","btn gold","もう一勝負"); go.style.fontSize="20px"; go.style.padding="14px"; go.onclick=()=>{ CH.state="bet"; CH.msg=""; CH.dh=null; CH.ph=null; chin(); }; s.appendChild(go);
  }
  function dealerRoll(){ roll(r=>{ CH.dice=r; CH.try++; const h=hand(r);
    if(!h && CH.try<3){ chin(); setTimeout(dealerRoll,350); return; }
    CH.dhv=h||{nm:"目なし",rk:0,m:1}; CH.dh=CH.dhv.nm; CH.try=0;
    if(CH.dhv.rk>=80){ CH.state="done"; pay(-CH.bet*CH.dhv.m, `親の${CH.dh}。こちらの負け`); return; }
    if(CH.dhv.rk<0){ CH.state="done"; pay(CH.bet*2, "親のヒフミ。こちらの勝ち"); return; }
    if(CH.dhv.rk===0){ CH.state="done"; pay(CH.bet, "親の目なし。こちらの勝ち"); return; }
    CH.state="player"; CH.msg=`親は${CH.dh}。こちらの番`; chin(); }); }
  function settle(){ const p=CH.phv, d=CH.dhv; CH.state="done";
    if(p.rk<0) return pay(-CH.bet*2,"ヒフミ…倍払い");
    if(p.rk>d.rk){ pay(CH.bet*p.m, `${p.nm}！こちらの勝ち`); if(p.nm==="ピンゾロ"){ gain("m050"); setTimeout(()=>reveal("m050","ピンゾロ！",null),300); } return; }
    if(p.rk===d.rk) return pay(0,"引き分け");
    pay(-CH.bet*d.m,"こちらの負け"); }
  function pay(v,text){ S.coin=Math.max(0,S.coin+v); save(); CH.msg=text+(v?`（${v>0?"+":""}${v}）`:""); chin(); }
}

// ---------- 支度 ----------
let P=null; // 支度中の状態
function prep(k){
  const o=OPPS[k], st=S.op[k];
  const stage=rpgStage(), ok=c=>(LATE[c]||0)<=stage;
  // 相手の持ち札が5枚より少ないと、相手の番で止まってしまう。足りなければ補充し、それでも足りなければ弱い札を足す（「もう一勝負」から来ても同じ）
  if(st.pool.filter(ok).length<5){ restock(); save(); }
  const low=o.pool.filter(c=>ok(c)&&CARDS[c].r<=2).sort((a,b)=>CARDS[a].r-CARDS[b].r);
  for(let i=0;st.pool.filter(ok).length<5&&low.length;i++){ st.pool.push(low[i%low.length]); save(); }
  const opDeck=oppDeck(st.pool.filter(ok),o.cap,o.sig);
  let glow=null; // ごくまれに、伏せ札の中に光る札がまじる
  if(GLOWS.length&&Math.random()<0.04){ const idx=opDeck.findIndex(x=>x!==o.sig); if(idx>=0){ opDeck[idx]=GLOWS[Math.floor(Math.random()*GLOWS.length)]; glow=idx; } }
  let mine=(S.last[k]||[]).slice();
  const pool=owned();
  const can=(()=>{ const c=countOf(pool); for(const x of mine){ if(!c[x]) return false; c[x]--; } return mine.length===5 && rk(mine)<=o.cap; })();
  if(!can) mine=quickDeck(pool,o.cap);
  const loan=pool.length<5;
  if(loan){ mine=pool.slice(); while(mine.length<5) mine.push(cv("w_koromochi")); }
  P={k,op:opDeck,mine,target:null,loan,glow};
  drawPrep();
}
function quickDeck(pool,cap){ // 上限の中で強い5枚（数字の合計の大きい順に詰める）
  const p=pool.slice().sort((a,b)=>sum(CARDS[b].n)+CARDS[b].r*3-sum(CARDS[a].n)-CARDS[a].r*3), h=[]; let w=0;
  for(const c of p){ if(h.length>=5) break; const r=CARDS[c].r; if(w+r+(4-h.length)*1<=cap){ h.push(c); w+=r; } }
  return h;
}
function weight(mine){ return rk(mine); }
const KEEP=["w_iei","w_saomaou","w_shinin"].map(cv); // 物語でもらった形見の札：相手は狙わない（賭けで失わない）
function oppPick(){ // 相手も、こちらと同じく伏せた札から1枚をでたらめに選ぶ（勝負が始まるまで見せない）
  if(P.loan||PRACTICE) return null;
  const c=P.mine.filter(x=>!KEEP.includes(x)), a=c.length?c:P.mine; return a[Math.floor(Math.random()*a.length)];
}
function miniOrEmpty(cid,owner,lab,cls){
  const box=el("div",""); box.style.cssText="display:flex;flex-direction:column;align-items:center;gap:3px;width:64px";
  box.appendChild(el("div","lbl",lab));
  if(cid){ const c=cardEl(cid,owner,40,52); if(cls) c.classList.add(cls); box.appendChild(c); }
  else { const d=el("div",""); d.style.cssText="width:40px;height:52px;border:2px dashed #5a4a3e;border-radius:6px"; box.appendChild(d); }
  return box;
}
function drawPrep(){
  const o=OPPS[P.k], s=screen();
  const bar=el("div","bar"); const b=el("button","btn back","✕"); b.onclick=town;
  const t=el("div",""); t.style.cssText="display:flex;align-items:center;gap:8px"; const w=el("div",""); w.style.cssText="width:40px;height:44px;overflow:hidden"; w.appendChild(who(o.who,[40,60])); t.appendChild(w); t.appendChild(el("div","title",o.nm)); bar.appendChild(t); bar.appendChild(b); s.appendChild(bar);
  const say=(x)=>setTimeout(()=>{ const i=document.querySelector(".tray .info2"); if(i) i.innerHTML=desc(x); });
  // 相手（伏せたまま）
  const op=el("div","panel op");
  const oh=el("div","phead"); oh.appendChild(el("div","",`相手の手札`)); oh.appendChild(el("div","",`持ち札 ${S.op[P.k].pool.length}枚`)); op.appendChild(oh);
  const ready=P.mine.length===5;
  const or=el("div","row"); or.style.perspective="800px";
  const slots=P.op.map((cid,i)=>{ const slot=el("div",""); slot.style.cssText="width:58px;height:76px;position:relative";
    const bk=backEl(58,76); if(ready) bk.classList.add("lure"); slot.appendChild(bk);
    bk.onclick=()=>{ if(P.target!==null) return; if(P.mine.length<5){ toast("手札を5枚にする"); return; } choose(i,slot,bk); };
    or.appendChild(slot); return slot; });
  op.appendChild(or); s.appendChild(op);
  // 賭け
  const vs=el("div","vsband");
  const lb=el("div",""); lb.style.cssText="display:flex;flex-direction:column;align-items:center;gap:3px;width:64px"; lb.appendChild(el("div","lbl","指名")); const q=backEl(40,52); q.querySelector(".bk").innerHTML="<b>？</b>"; lb.appendChild(q); vs.appendChild(lb);
  const mlab=()=>vs.querySelector(".vsmid .lbl");
  const mid=el("div","vsmid"); mid.innerHTML=`<div class="vs">VS</div><div class="lbl">${P.loan?"貸し札：勝てば受け取る":PRACTICE?"賭けなしの練習":"勝った方が受け取る"}</div>`; vs.appendChild(mid);
  if(P.loan||PRACTICE) vs.appendChild(miniOrEmpty(null,"me","")); else { const rb=el("div",""); rb.style.cssText="display:flex;flex-direction:column;align-items:center;gap:3px;width:64px"; rb.appendChild(el("div","lbl","相手の指名")); const q2=backEl(40,52); q2.querySelector(".bk").innerHTML="<b>？</b>"; rb.appendChild(q2); vs.appendChild(rb); }
  s.appendChild(vs);
  // 自分の手札
  const me=el("div","panel me");
  const r=rk(P.mine);
  const mh=el("div","phead"); mh.appendChild(el("div","",`こちらの手札`));
  const meter=el("div","wmeter"); for(let i=0;i<o.cap;i++){ const d=el("i",""); if(i<r) d.className=r>o.cap?"over":"on"; meter.appendChild(d); } const wl=el("span","",`★${r}/${o.cap}`); meter.appendChild(wl); mh.appendChild(meter); me.appendChild(mh);
  const mr=el("div","row");
  P.mine.forEach((cid,i)=>{ const c=cardEl(cid,"me",62,80); c.onclick=()=>{ if(P.loan) return; P.mine.splice(i,1); drawPrep(); say(cid); }; mr.appendChild(c); });
  for(let i=P.mine.length;i<5;i++){ const e=el("div","slot"); mr.appendChild(e); }
  me.appendChild(mr); s.appendChild(me);
  // 手持ち
  const tray=el("div","tray");
  const left=countOf(owned()); P.mine.forEach(x=>{ if(left[x]) left[x]--; });
  const ids=Object.keys(S.col).sort(byCard).filter(id=>left[id]>0);
  const th=el("div","phead"); th.appendChild(el("div","",`手持ち`)); th.appendChild(el("div","lbl",`${ids.reduce((s,x)=>s+left[x],0)}枚`)); tray.appendChild(th);
  tray.appendChild(el("div","info2",""));
  const g=el("div","grid");
  ids.forEach(id=>{ const n=left[id]; const c=cardEl(id,"me",48,62,{count:n}); const heavy=r+CARDS[id].r>o.cap||P.mine.length>=5; if(heavy) c.style.opacity=".45";
    c.onclick=()=>{ say(id); if(P.loan) return; if(P.mine.length>=5){ toast("手札は5枚まで"); return; } if(r+CARDS[id].r>o.cap){ toast("重さの上限をこえる"); return; } P.mine.push(id); drawPrep(); say(id); };
    g.appendChild(c); });
  tray.appendChild(g); s.appendChild(tray);
  function choose(i,slot,bk){ // 伏せ札を1枚めくって確定。後戻りなし
    P.target=i; S.last[P.k]=P.mine.slice(); save();
    const cid=P.op[i], sig=cid===o.sig, gl=Boolean(CARDS[cid].glow); S.seen[cid]=1;
    document.querySelectorAll("button,.card").forEach(x=>{ x.style.pointerEvents="none"; });
    or.querySelectorAll(".back").forEach(x=>{ x.classList.remove("lure"); if(x!==bk) x.style.opacity=".35"; });
    bk.animate([{transform:"rotateY(0)"},{transform:"rotateY(90deg)"}],{duration:220,fill:"forwards"});
    setTimeout(()=>{ slot.innerHTML=""; const c=cardEl(cid,"op",58,76); slot.appendChild(c); c.animate([{transform:"rotateY(90deg)"},{transform:"rotateY(0) scale(1.2)"},{transform:"scale(1)"}],{duration:380});
      const m=cardEl(cid,"op",40,52); q.replaceWith(m);
      const lab=mlab();
      if(gl){ lab.innerHTML=`<span style="color:#e8f2ff;font-size:16px;text-shadow:0 0 8px #9cc4ff">光る札！</span>`; s.animate([{background:"#cfe0ff66"},{background:"transparent"}],{duration:500,iterations:4}); }
      else if(sig){ c.classList.add("target"); m.classList.add("target"); lab.innerHTML=`<span style="color:var(--gold);font-size:16px">看板の札！</span>`; s.animate([{background:"#e8c27a55"},{background:"transparent"}],{duration:700,iterations:2}); }
      else lab.textContent=`${CARDS[cid].nm}　${"★".repeat(CARDS[cid].r)}`;
      setTimeout(startMatch,gl?2600:sig?2200:1400); },230);
  }
}

// ---------- 音（札の卓と同じ音。RPGの曲はそのまま、ここでは効果音とジングルだけ鳴らす） ----------
const sndOn=()=>{ try{ return localStorage.getItem("rpgSnd")!=="0"; }catch(_){ return true; } };   // RPGの「音を消す」に合わせる
const SND={ se:n=>{ try{ if(sndOn()) window.FUDA_SND&&FUDA_SND.se(n); }catch(_){} }, jingle:n=>{ try{ if(sndOn()) window.FUDA_SND&&FUDA_SND.jingle(n); }catch(_){} } };
window.FX_SND=SND.se;   // 勝負の演出（fx.js）からも鳴らす

// ---------- 相手の考え（札の卓のCPUと同じ。相手の強さ depth 1〜3 ＝ よわい・ふつう・つよい） ----------
// こちらの手札は見えないので、こちらの持ち札から、見えていない札で何通りか想像して読む（覗き見で見えた札は、必ず入れる）
function cpuPool(){ const ex=countOf([...M.G.b.filter(x=>x).map(c=>c.cid)]); return owned().filter(x=>{ if(ex[x]){ ex[x]--; return false; } return true; }); }
function cpuHands(pool,m,n){ const kn=(M.cpuPeek||[]).filter(([i,c])=>M.G.h[0][i]===c).map(([,c])=>c).slice(0,m), out=[];
  for(let k=0;k<n;k++){ const p=pool.slice(); kn.forEach(c=>{ const j=p.indexOf(c); if(j>=0) p.splice(j,1); }); const h=kn.slice(); while(h.length<m&&p.length) h.push(p.splice(Math.floor(Math.random()*p.length),1)[0]); while(h.length<m) h.push(M.G.h[0].find(x=>x)); out.push(h); } return out; }
function cpuLv(){ return Math.max(0,Math.min(2,(OPPS[M.k].depth||1)-1)); }
function cpuMove(){
  const lv=cpuLv(); if(lv===2) return cpuMoveStrong();
  const depth=lv+1, mine=M.G.h[1], G={b:M.G.b,h:[M.G.h[0],mine],lost:M.G.lost,bar:M.G.bar};
  const ms=moves(G,1); if(lv===0&&Math.random()<0.35) return ms[Math.floor(Math.random()*ms.length)];
  const m=M.G.h[0].filter(x=>x).length, hands=cpuHands(cpuPool(),m,depth>1?3:1);
  let best=ms[0],bv=-1e9;
  for(const [i,c] of ms){ let v=0; for(const h of hands){ const g={b:G.b,h:[h,mine],lost:G.lost,bar:G.bar}; play(g,1,i,c,null); v+=search(g,0,depth-1,-1e9,1e9); } v=v/hands.length+Math.random()*(lv===0?3:0.6); if(v>bv){ bv=v; best=[i,c]; } }
  return best;
}
// つよい：終盤（空きマスが5つ以下）は最後まで読み切る。読み切れない先は「取った枚数」と「むき出しの辺が、ふつうの札に負ける見込み」で見る
const CPU_NB=[[-1,0,0],[0,1,1],[1,0,2],[0,-1,3]];
let CPU_BEAT=null;
function cpuBeat(){ if(CPU_BEAT) return CPU_BEAT; const A=[]; for(const k of Object.keys(CARDS)) for(const v of CARDS[k].n) A.push(v); CPU_BEAT=[]; for(let n=0;n<=12;n++) CPU_BEAT[n]=A.filter(v=>v>n).length/A.length; return CPU_BEAT; }
function cpuEval(G){ const B=cpuBeat(); let v=(cnt(G,1)-cnt(G,0))*10;
  G.b.forEach((c,i)=>{ if(!c) return; const y=Math.floor(i/3),x=i%3; let safe=1;
    for(const [dy,dx,mi] of CPU_NB){ const ny=y+dy,nx=x+dx; if(ny<0||ny>2||nx<0||nx>2||G.b[ny*3+nx]) continue; if(c.w&&c.w.includes(mi)) continue; safe*=1-B[Math.max(0,Math.min(12,c.n[mi]))]; }
    const risk=(1-safe)*(c.g?0.5:1)*5; v+= c.o===1? -risk : risk; });
  return v; }
function cpuMM(G,turn,d,a,b){
  if(G.b.every(x=>x)) return (score(G,1)-score(G,0))*100;
  if(d===0) return cpuEval(G);
  const ms=moves(G,turn); if(!ms.length) return cpuEval(G);
  let v=turn===1?-1e9:1e9;
  for(const [i,c] of ms){ const g={b:G.b,h:[G.h[0],G.h[1]],lost:G.lost,bar:G.bar}; play(g,turn,i,c,null); const x=cpuMM(g,1-turn,d-1,a,b);
    if(turn===1){ v=Math.max(v,x); a=Math.max(a,v); } else { v=Math.min(v,x); b=Math.min(b,v); } if(a>=b) break; }
  return v; }
function cpuMoveStrong(){
  const mine=M.G.h[1], G={b:M.G.b,h:[M.G.h[0],mine],lost:M.G.lost,bar:M.G.bar}, ms=moves(G,1);
  const m=M.G.h[0].filter(x=>x).length, empt=G.b.filter(x=>!x).length, depth=empt<=5?empt:3;
  const hands=cpuHands(cpuPool(),m,8);
  let best=ms[0],bv=-1e9;
  for(const [i,c] of ms){ let v=0; for(const h of hands){ const g={b:G.b,h:[h,mine],lost:G.lost,bar:G.bar}; play(g,1,i,c,null); v+=cpuMM(g,0,depth-1,-1e9,1e9); }
    v=v/hands.length+Math.random()*0.3; if(v>bv){ bv=v; best=[i,c]; } }
  return best;
}

// 札をさわる：押したまま動かすと、つまんで運べる（空いたマスで離すと置く）。動かさずに離すと、くわしく見る
// 運んでいる間は、置いたときの数字とスキルの名前を先に見せる（札の卓と同じ）
function dragOrTap(d,cid,canDrag,onDrop){
  d.classList.add("drag");
  d.addEventListener("pointerdown",e=>{
    e.preventDefault();
    const sx=e.clientX, sy=e.clientY; let ghost=null, over=null, ox=0, oy=0, pvAt=undefined;
    const clearHov=()=>document.querySelectorAll(".cell.hov,.cell.can").forEach(c=>c.classList.remove("hov","can"));
    const blocked=c=>!!(M&&M.G&&M.G.bar&&M.G.bar.s===0&&M.G.bar.c===c);   // 結界のマスには置けない
    const move=ev=>{
      if(!ghost){ if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<8||!canDrag()) return;
        clearTimeout(HOLD);
        const r=d.getBoundingClientRect(); ox=sx-r.left; oy=sy-r.top;
        ghost=d.cloneNode(true); ghost.classList.remove("sel"); ghost.style.cssText+=`;position:fixed;left:${r.left}px;top:${r.top}px;margin:0;z-index:50;pointer-events:none;transform:scale(1.1);box-shadow:0 10px 20px #000b`;
        document.body.appendChild(ghost); d.style.opacity=".25";
        document.querySelectorAll(".cell").forEach(c=>{ if(!c.querySelector(".card")&&!blocked(+c.dataset.i)) c.classList.add("can"); }); }
      ghost.style.left=(ev.clientX-ox)+"px"; ghost.style.top=(ev.clientY-oy)+"px";
      const t=document.elementFromPoint(ev.clientX,ev.clientY), cell=t&&t.closest(".cell");
      document.querySelectorAll(".cell.hov").forEach(c=>c.classList.remove("hov"));
      over=cell&&!cell.querySelector(".card")&&!blocked(+cell.dataset.i)?+cell.dataset.i:null; if(over!==null) cell.classList.add("hov");
      if(over!==pvAt){ pvAt=over; showPv(ghost,cid,over); }
    };
    const up=ev=>{ removeEventListener("pointermove",move); removeEventListener("pointerup",up); removeEventListener("pointercancel",up);
      if(ghost){ ghost.remove(); d.style.opacity=""; clearHov(); clearPvn(); if(over!==null&&ev.type==="pointerup") onDrop(over); return; }
      if(ev.type==="pointerup"&&!EAT){ clearTimeout(HOLD); detail(cid,d._st); }
    };
    addEventListener("pointermove",move); addEventListener("pointerup",up); addEventListener("pointercancel",up);
  });
}
function clearPvn(){ document.querySelectorAll(".pvn").forEach(e=>e.remove()); document.querySelectorAll(".n.pushed").forEach(e=>{ e.classList.remove("pushed"); e.style.transform=""; }); }
function showPv(ghost,cid,cell){
  const me=0, rg=(CARDS[cid].q||[]).includes("rage")?(M&&M.G&&M.G.lost||[0,0])[me]:0;
  if(window.FX&&FX.css) FX.css();
  const hand=CARDS[cid].n.map(v=>cl(v+rg)); let n=hand.slice(), tag="", hr=hand;   // hr：比べる元の数字（回転のときは、同じだけ回した手札の数字）
  if(cell!==null&&M&&M.G&&!(CARDS[cid].q||[]).includes("gamble")){ const info=[]; n=eff(cid,cell,M.G,me,false,info); const w=wb(M.G,cell,me); if(w){ n=n.map(v=>v+w); info.push(["ward",w]); }
    if((CARDS[cid].q||[]).includes("turn")){ const q=CARDS[cid].q, tie=q.includes("tie")||q.includes("king"), rev=q.includes("rev"); let best=n,bk=-1,br=0; for(let r=0;r<4;r++){ const m=[0,1,2,3].map(i=>n[(i-r+4)%4]); const k=countFlips(M.G,cell,me,m.map(v=>v-w),tie,rev); if(k>bk){ bk=k; best=m; br=r; } } if(br){ n=best; hr=[0,1,2,3].map(i=>hand[(i-br+4)%4]); info.push(["turn",1]); } }
    tag=info.filter(([k,v])=>v&&k!=="rage").map(([k])=>QK[k].nm).join("　"); }
  ghost.querySelectorAll(".n").forEach((e,i)=>{ const up=n[i]>hr[i]; e.innerHTML=N(n[i])+(up?`<i class="fxar pva up k${i}">↑</i>`:""); e.classList.toggle("pv",up); });
  if((CARDS[cid].q||[]).includes("wall")){ const mn=Math.min(...n), on=n.map(v=>v===mn); addShields(ghost,on,false); }
  // 指で隠れて見えないので、となりのマスの、こちら寄りのふちにも、その辺の数字を薄く見せる（盤の外を向く辺は出さない）
  clearPvn();
  if(cell!==null){ const cells=document.querySelectorAll(".board .cell"), y=Math.floor(cell/3), x=cell%3;
    [[0,-1,0,"bottom:3px;left:0;right:0"],[1,0,1,"left:4px;top:50%;transform:translateY(-50%)"],[2,1,0,"top:3px;left:0;right:0"],[3,0,-1,"right:4px;top:50%;transform:translateY(-50%)"]].forEach(([i,dy,dx,pos])=>{
      const ny=y+dy, nx=x+dx; if(ny<0||ny>2||nx<0||nx>2) return;
      const m=el("div","pvn"+(n[i]>hr[i]?" up":"")); m.innerHTML=N(n[i]); m.style.cssText=pos; cells[ny*3+nx].appendChild(m);
      const nb=cells[ny*3+nx].querySelector(".card"), fn=nb&&nb.querySelectorAll(".n")[(i+2)%4];
      if(fn){ const a=m.getBoundingClientRect(), b=fn.getBoundingClientRect();
        if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom){
          const dd=i===0?-(b.bottom-a.top+2):i===2?(a.bottom-b.top+2):i===1?(a.right-b.left+2):-(b.right-a.left+2);
          fn.classList.add("pushed"); fn.style.transform=(i===0||i===2)?`translateY(${dd}px)`:`translateX(${dd}px)`; } } }); }
  let t=ghost.querySelector(".pvtag"); if(!t){ t=el("div","pvtag"); ghost.appendChild(t); } t.textContent=tag; t.style.display=tag?"":"none";
}

// ---------- スキルの名前の明るさ（札の卓と同じ：暗い＝この先なにが起きても、二度と働かない） ----------
const ONPUT=["corner","center","edge","lone","pack","early","late","under","upset","rage","cheer","awe","gamble","seal","turn"];
const FULLFIGHT=["diag","chain","drain"];   // その札の「勝負」（置いたとき・号令・仇討ち）でしか働かない。追撃では働かない
let ANIM=null;   // 演出の途中：{cell:置いたマス, pre:置く前の盤}
function spent(c,cell,G){
  const q=CARDS[c.cid].q||[];
  if(ANIM&&ANIM.cell===cell) return q.filter(k=>(k==="guard"&&!c.g)||(k==="spite"&&!c.sp)||(k==="revive"&&!c.rv&&c.rb===undefined));   // 置いたばかり：その手が終わるまでは、使った一度きりのスキルだけ
  const B=ANIM?ANIM.pre:G.b, shut=adj(cell).every(([t])=>B[t]);
  return q.filter(k=>ONPUT.includes(k)
    ||(FULLFIGHT.includes(k)&&shut&&!has(c,"avenge"))
    ||(k==="pinch"&&!pinchOpen(cell,B))
    ||(k==="barrier"&&!(G.bar&&G.bar.f===cell))
    ||(k==="guard"&&!c.g)||(k==="spite"&&!c.sp)||(k==="revive"&&!c.rv&&c.rb===undefined)||k==="peek");
}
function pinchOpen(cell,B){ const y=Math.floor(cell/3), x=cell%3; return NB.some(([dy,dx])=>{ const fy=y+2*dy, fx=x+2*dx; return fy>=0&&fy<=2&&fx>=0&&fx<=2&&!B[fy*3+fx]; }); }
function waiting(c){ return c.rv&&c.rb!==undefined?["revive"]:[]; }
// 手札で、条件が二度とそろわないスキル（真ん中・角取り・縁取り・先駆け・挟撃・結界）
function handDim(cid,G,me){
  const q=CARDS[cid].q||[], d=[]; if(M.first===undefined) return d;
  const placed=G.h[me].filter(x=>!x).length, next=M.first===me?2*placed:2*placed+1;   // 自分が次に置くとき、盤にある札の数
  if(q.includes("early")&&next>=4) d.push("early");
  if(q.includes("center")&&G.b[4]) d.push("center");
  if(q.includes("corner")&&CORNER.every(i=>G.b[i])) d.push("corner");
  if(q.includes("edge")&&[1,3,5,7].every(i=>G.b[i])) d.push("edge");
  if(q.includes("pinch")&&!G.b[4]&&G.b.every((x,i)=>i===4||x)) d.push("pinch");
  if(q.includes("barrier")&&9-next-1<2) d.push("barrier");
  return d;
}

// ---------- 覗き見：手札に覗き見があれば、勝負が始まったところで相手の札が見える（1枚で2枚、2枚で4枚、3枚以上ですべて） ----------
const pkCnt=h=>Math.min(5,2*(h||[]).filter(c=>c&&CARDS[c]&&(CARDS[c].q||[]).includes("peek")).length);
function pkPick(hand,skip){ const ix=[0,1,2,3,4].filter(i=>i!==skip&&hand[i]); for(let i=ix.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [ix[i],ix[j]]=[ix[j],ix[i]]; } return ix.map(i=>[i,hand[i]]); }
const pkVis=()=>(M.pkIn||[]).slice(0,pkCnt(M.mineAll));
const pkDur=()=>500+160*Math.max(0,pkVis().length-1)+230;
function pkWill(){ return !!(M&&M.G&&!M.peekOn&&pkVis().length&&M.G.h[0].some(c=>c&&(CARDS[c].q||[]).includes("peek"))); }
function pkReveal(){ if(!pkWill()) return;
  if(window.FX&&FX.css) FX.css();
  M.G.h[0].forEach((c,hi)=>{ if(!c||!(CARDS[c].q||[]).includes("peek")) return;   // 覗き見の札すべてに、金の名前
    const hc=document.querySelector(`.handrow [data-hi="${hi}"]`); if(!hc) return;
    hc.classList.add("rgup","fxglow"); const t=el("div","fxlab",QK.peek.nm); hc.appendChild(t); setTimeout(()=>{ t.remove(); hc.classList.remove("fxglow"); },1300); });
  SND.se("chain");
  pkVis().forEach(([i],k)=>setTimeout(()=>{ const b=document.querySelector(`.oprow [data-slot="${i}"]`); if(b) b.classList.add("pkflipout"); },500+k*160));
  setTimeout(()=>{ M.peekOn=true; M.peekNew=true; SND.se("flip"); if(!M.busy) drawMatch(); },pkDur());
}

// ---------- 勝負の画面 ----------
let M=null;
function startMatch(){
  const k=P.k, first=Math.random()<0.5?0:1;
  M={k,G:{b:Array(9).fill(null),h:[P.mine.slice(),P.op.slice()],lost:[0,0]},turn:-1,busy:true,mineAll:P.mine.slice(),opAll:P.op.slice(),
     wager:(P.target===null||PRACTICE)?null:{take:P.op[P.target],give:P.loan?null:oppPick()},loan:P.loan,known:P.target};   // 貸し札のときは、こちらは何も失わない
  M.pkIn=pkPick(P.op,P.target);   // こちらの覗き見で見える札（指名してもう見えている札は外す）
  if(pkCnt(P.op)) M.cpuPeek=pkPick(P.mine).slice(0,pkCnt(P.op));   // 相手の覗き見：こちらの札を知ったうえで考える（こちらには分からない）
  drawMatch(); tossOnBoard(first);
}
function tossOnBoard(first){
  const bd=document.querySelector(".board"); const ov=el("div","toss");
  ov.innerHTML=`<div class="coinwrap"><div class="coin3d ${first?'red':'blue'}"><div class="cf blue">先</div><div class="cf red">後</div></div></div><div class="tosstx"></div>`;
  if(M.wager&&M.wager.give){ // 勝負が始まってから、相手の指名を見せる
    const nb=el("div",""); nb.style.cssText="display:flex;align-items:center;gap:8px;margin-top:10px;opacity:0;transition:opacity .4s";
    nb.appendChild(el("div","lbl","相手の指名")); nb.appendChild(cardEl(M.wager.give,"me",46,60)); ov.appendChild(nb);
    setTimeout(()=>{ nb.style.opacity="1"; },900);
  }
  bd.appendChild(ov); SND.se("coin");
  setTimeout(()=>{ ov.querySelector(".tosstx").textContent=first===0?"こちらの先攻":"相手の先攻"; ov.classList.add("done"); },1500);
  setTimeout(()=>{ ov.remove(); M.first=first; M.turn=first; M.busy=false; drawMatch();
    const pk=pkWill(); if(pk) pkReveal();
    if(first===1) setTimeout(aiTurn,pk?pkDur()+200:400); },2600);
}
function dims(){
  const H=$app.clientHeight, W=Math.min(440,$app.clientWidth);
  let ch=Math.min(150,(H-335)/3), cw=Math.round(ch/1.27);
  if(cw*3+24>W-20){ cw=Math.floor((W-44)/3); ch=Math.round(cw*1.27); }
  return {cw:Math.floor(cw),ch:Math.floor(ch)};
}
function drawMatch(fx,bo){ // bo：演出の途中の盤（無ければ今の盤）
  const o=OPPS[M.k], s=screen(); s.classList.add("match"); const G=bo?{b:bo,h:M.G.h,lost:M.G.lost}:M.G, D=dims(), me=0;
  const top=el("div","score opbar");
  const ow=el("div",""); ow.style.cssText="display:flex;align-items:center;gap:6px"; const w=el("div",""); w.style.cssText="width:32px;height:34px;overflow:hidden"; w.appendChild(who(o.who,[32,52])); ow.appendChild(w); ow.appendChild(el("div","",`<span style="font-size:14px">${o.nm}</span>`));
  top.appendChild(ow); top.appendChild(el("div","",`<b style="color:var(--opL)">${score(G,1)}</b>`)); s.appendChild(top);
  const or=el("div","row oprow"); or.style.minHeight="88px";   // 相手の手札も、自分の手札と同じ大きさ
  G.h[1].forEach((cid,i)=>{ if(!cid){ const e=el("div",""); e.style.cssText="width:64px;height:84px"; or.appendChild(e); return; }
    if(i===M.known){ const c=cardEl(cid,"op",64,84); c.classList.add("target"); c.onclick=()=>{ if(!EAT) detail(cid,c._st); }; or.appendChild(c); return; }   // 指名した札：はじめから見えている
    const pk=M.peekOn&&pkVis().find(([j])=>j===i);   // 覗き見で見えている札
    if(pk){ const c=cardEl(cid,"op",64,84); c.appendChild(el("div","pkb","覗")); if(M.peekNew&&!bo) c.classList.add("pkflipin"); c.onclick=()=>{ if(!EAT) detail(cid,c._st); }; or.appendChild(c); return; }
    const b=backEl(64,84); b.dataset.slot=i; or.appendChild(b); });
  if(!bo) M.peekNew=false;
  s.appendChild(or);
  const bd=el("div","frame board"); bd.style.gridTemplateColumns=`repeat(3,${D.cw}px)`;
  for(let i=0;i<9;i++){
    const ce=el("div","cell"); ce.style.width=D.cw+"px"; ce.style.height=D.ch+"px"; ce.dataset.i=i;
    const c=G.b[i];
    if(c){ const full=CARDS[c.cid].q||[]; const e=cardEl(c.cid,c.o===me?"me":"op",D.cw-4,D.ch-4,{n:c.n.map(v=>v+wb(G,i,c.o)),shield:c.g,q:full,sealed:full.length&&!c.q.length,w:c.w,dim:spent(c,i,G),wait:waiting(c)}); if(fx&&fx[i]) e.classList.add(fx[i]); e.onclick=()=>{ if(!EAT) detail(c.cid,e._st); }; ce.appendChild(e); }
    else if(!bo&&M.pend&&M.pend.cell===i){ const p=M.pend, w2=wb(M.G,i,me), e=cardEl(p.cid,"me",D.cw-4,D.ch-4,{n:eff(p.cid,i,M.G,me,false,[]).map(v=>v+w2)}); e.classList.add("pend"); e.appendChild(el("div","pendx","✕")); e.onclick=()=>{ if(M.pend!==p) return; M.pend=null; SND.se("tap"); drawMatch(); }; ce.appendChild(e); }   // 結界のマスを選んでいる間：置こうとした札（さわると置き直し）
    else if(!bo&&M.pend&&M.pend.cs.includes(i)){ const p=M.pend; ce.classList.add("barc"); ce.appendChild(el("div","barm pick",QK.barrier.nm)); ce.onclick=()=>{ if(M.pend!==p) return; myPlay(p.hi,p.cell,i); }; }   // 選べるマス
    else if(!bo&&G.bar&&G.bar.c===i) ce.appendChild(el("div","barm",QK.barrier.nm));   // 結界：相手が次の1手だけ置けないマス
    bd.appendChild(ce);
  }
  s.appendChild(bd);
  const tt=M.turn<0||M.over?"":!bo&&M.pend?"結界を張るマスを選ぶ":M.turn===me?"あなたの番":"相手の番", tb=el("div","turnbar "+(M.turn===me?"me":"op")+(!tt?" none":""),tt); if(M.turn===1) tb.classList.add("dots3"); s.appendChild(tb);
  const mr=el("div","row handrow"); mr.style.minHeight="88px";
  const canGo=()=>M&&M.G&&!M.busy&&!M.over&&M.turn===me&&!M.pend&&!document.querySelector(".veil");
  if(!bo){ const cur=(G.lost||[0,0])[me]; if(cur>(M.rageSeen||0)&&!M.rageT){ M.rageT=Date.now(); M.rageFrom=M.rageSeen||0; setTimeout(()=>{ if(M){ M.rageSeen=cur; M.rageT=0; } },1200); } }
  const dz=M.wager&&M.wager.give?G.h[0].findIndex(x=>x&&base(x)===M.wager.give):-1;   // 相手の指名：同じ札が2枚あっても、印は1枚だけ
  G.h[0].forEach((cid,i)=>{ if(!cid||(!bo&&M.pend&&M.pend.hi===i)){ const e=el("div",""); e.style.cssText="width:64px;height:84px"; mr.appendChild(e); return; }
    const rg=(CARDS[cid].q||[]).includes("rage")?(bo?(M.rageSeen||0):(G.lost||[0,0])[me]):0, c=cardEl(cid,"me",64,84,{...(rg?{n:CARDS[cid].n.map(v=>cl(v+rg))}:{}),dim:handDim(cid,G,me),hand:true});
    if(rg&&!bo&&M.rageT&&Date.now()-M.rageT<250){   // 怒りで上がった：札が少し浮き、数字が前の数から緑の新しい数へ上がる
      const up=rg-M.rageFrom, ns=c.querySelectorAll(".n"); ns.forEach((e,k)=>{ e.innerHTML=N(cl(CARDS[cid].n[k]+rg-up)); });
      c.classList.add("rgup"); SND.se("chain"); if(window.FX&&FX.css) FX.css(); const t=el("div","fxlab",QK.rage.nm); c.appendChild(t);
      setTimeout(()=>{ ns.forEach((e,k)=>{ e.innerHTML=N(cl(CARDS[cid].n[k]+rg)); if(window.FX&&FX.bumpN) FX.bumpN(e,k,1); }); },260);
      setTimeout(()=>{ t.remove(); c.classList.remove("rgup"); },1100); }
    if(i===dz) c.classList.add("danger"); if(canGo()) c.classList.add("ready");
    c.dataset.hi=i;
    dragOrTap(c,cid,canGo,cell=>{ if(canGo()&&!M.G.b[cell]&&!(M.G.bar&&M.G.bar.s===me&&M.G.bar.c===cell)&&M.G.h[me][i]===cid) place(i,cell); }); mr.appendChild(c); });
  s.appendChild(mr);
  const bt=el("div","score mebar"); bt.appendChild(el("div","lbl",M.wager?"賭けの勝負":"賭けなし")); bt.appendChild(el("div","",`<b style="color:var(--meL)">${score(G,me)}</b>`)); s.appendChild(bt);
}
function animate(ev,done,pre){ // 起きたことを、ひと場面ずつ見せる（fx.js）
  window.FX_ME=0;
  ev.forEach(e=>{ if(e.cell!==undefined&&M.G.b[e.cell]) S.seen[M.G.b[e.cell].cid]=1; });
  const put=ev.find(e=>e.t==="put"); ANIM=put&&pre?{cell:put.cell,pre}:null;   // この手の演出が終わるまで、置いた札の「置いたときのスキル」は明るいまま
  const m0=M; FX.run(ev,b=>{ if(M!==m0) return el("div","board"); drawMatch(null,b); return document.querySelector(".board"); },()=>{ ANIM=null; if(M!==m0) return; drawMatch(); done(); },pre);
}
// 結界の札を置いた：となりの空きマスから、結界を張るマスを選ぶ（置いたあとの空きが1マスだけのときは、選べない＝そのまま置く）
function barChoices(cell){ const G=M.G; if(G.b.filter(x=>!x).length-1<2) return []; return adj(cell).map(([t])=>t).filter(t=>!G.b[t]); }
function place(hi,cell){
  const cid=M.G.h[0][hi];
  if((CARDS[cid].q||[]).includes("barrier")){ const cs=barChoices(cell); if(cs.length){ M.pend={hi,cell,cid,cs}; SND.se("put"); drawMatch(); return; } }
  myPlay(hi,cell);
}
function myPlay(hi,cell,bar){ M.pend=null; M.busy=true; apply(0,hi,cell,bar); }
function aiTurn(){
  if(!M||M.over) return; M.busy=true; drawMatch(); const m0=M;
  setTimeout(()=>{ if(M!==m0||M.over) return; const [hi,cell]=cpuMove(); apply(1,hi,cell); },700);
}
function apply(side,hi,cell,bar){
  bar=typeof bar==="number"?bar:null;   // 結界を張るマス（相手は決まりの選び方で選ぶ）
  const ev=[], pre=M.G.b; play(M.G,side,hi,cell,ev,true,bar);
  animate(ev,()=>bravo(ev,side,()=>{ M.busy=false; const nx=1-side;
    if(M.G.b.every(x=>x)||!M.G.h[nx].some(x=>x)){ M.over=true; setTimeout(result,500); return; }   // 置ける札がない側の番になったら、そこで終わる
    M.turn=nx; drawMatch(); if(nx===1) aiTurn(); }),pre);
}
// ---------- 大量取り：1手で3枚以上ひっくり返したら、その手の勝負がすべて終わってから、大きく見せる（札の卓と同じ） ----------
const BRV=3;
function bravo(ev,mover,done){
  const c=[new Set(),new Set()]; ev.forEach(e=>{ if(e.t==="flip"&&(e.side===0||e.side===1)) c[e.side].add(e.cell); });
  c.forEach((s,sd)=>s.forEach(i=>{ if(!M||!M.G.b[i]||M.G.b[i].o!==sd) s.delete(i); }));
  const sd=c[mover].size>=c[1-mover].size?mover:1-mover, cells=[...c[sd]], n=cells.length, m0=M;
  if(n<BRV||!M){ done(); return; }
  const whoC=sd===0?"me":"op", tier=n>=5?3:n>=4?2:1, nm=sd===0?"あなた":OPPS[M.k].nm;
  const bd=document.querySelector(".board"), r=bd?bd.getBoundingClientRect():null, cy=r?r.top+r.height/2:innerHeight/2;
  const ov=el("div",`brv ${whoC} t${tier}`); ov.style.setProperty("--cy",cy+"px"); document.body.appendChild(ov);
  SND.se("brv"+Math.min(n,5));
  cells.forEach((i,k)=>setTimeout(()=>{ const x=document.querySelector(`.board .cell[data-i="${i}"] .card`); if(x) x.classList.add("brvc",whoC); },k*110));
  const t1=Math.min(n,5)*110+120, end=t1+(tier===1?1250:tier===2?1650:2000);
  setTimeout(()=>{ if(!ov.isConnected) return;
    ov.innerHTML=`<div class="ray"></div>${tier>1?'<div class="fl"></div>':""}<div class="in"><div class="tx">${n}枚取り<span class="ex">${"！".repeat(tier)}</span></div>${nm?`<div class="sub">${nm}</div>`:""}</div><div class="bp"></div>`;
    const col=whoC==="me"?["#7fb0ef","#bfe0ff","#fff"]:["#f08a7e","#ffc8bf","#fff"];
    burst(ov.querySelector(".bp"),tier===1?16:tier===2?30:44,tier===1?col:col.concat(["#ff5f5f","#5fe08a","#5fd0ff","#d07bff","#ffd35a"]));
    const sc=document.querySelector(".screen"); if(sc){ sc.classList.remove("shake","shake1"); void sc.offsetWidth; sc.classList.add(tier>1?"shake":"shake1"); setTimeout(()=>sc.classList.remove("shake","shake1"),600); } },t1);
  setTimeout(()=>ov.classList.add("out"),end);
  setTimeout(()=>{ ov.remove(); document.querySelectorAll(".brvc").forEach(x=>x.classList.remove("brvc","me","op")); if(M===m0&&M) done(); },end+300);
}
// 紙吹雪：まん中から外へ飛び散る小さな札
function burst(host,n,cols){ for(let k=0;k<n;k++){ const p=el("i","pt"), a=Math.random()*Math.PI*2, d=110+Math.random()*170;
  p.style.cssText=`--c:${cols[k%cols.length]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-40}px;--r:${Math.round(Math.random()*720-360)}deg;animation-delay:${Math.random()*.12}s`; host.appendChild(p); setTimeout(()=>p.remove(),1800); } }
// ---------- 勝ち負け：手札の星くらべ → 勝ち負け →（星が少ないほうが勝ったら）下克上 → 賭けた札（札の卓の見せ方＋RPGの賭け） ----------
// 下克上：勝った側の手札の星が、負けた側より4つ以上少ない。8つ以上なら大下克上
const GEKO=4, GEKO2=8;
const handStars=h=>(h||[]).reduce((a,c)=>a+(CARDS[c]?CARDS[c].r:0),0);
function result(){
  const st=S.op[M.k], me=score(M.G,0), op=score(M.G,1), win=me>op, draw=me===op;
  if(win){ st.won++; S.coin+=40; } else if(!draw) st.lost++;
  S.games=(S.games||0)+1; if(S.games%3===0) restock();
  let got=null,lost=null;
  if(M.wager&&!draw){
    if(win){ got=M.wager.take; const j=st.pool.indexOf(got); if(j>=0) st.pool.splice(j,1); S.col[got]=(S.col[got]||0)+1; S.seen[got]=1; }
    else if(M.wager.give){ lost=M.wager.give; if(S.col[lost]){ S.col[lost]--; if(!S.col[lost]) delete S.col[lost]; } st.pool.push(lost); }
  }
  save();
  drawMatch();
  const ms=handStars(M.mineAll), os=handStars(M.opAll); let geko=0, whoW="";
  if(!draw){ const ws=win?ms:os, ls=win?os:ms; geko=ls-ws>=GEKO2?2:ls-ws>=GEKO?1:0; whoW=win?"me":"op"; }
  const v=el("div","veil res anim"), T=[], at=(t,f)=>T.push(setTimeout(f,t));
  const x=el("div","rsx"), d=Math.abs(ms-os);
  x.innerHTML=`<div class="sd me"><div class="nm">あなたの手札</div><div class="sv"><i>★</i><b>${ms}</b></div></div>`
    +`<div class="mid">${d?`★${d}<br>の差`:"同じ星"}</div>`
    +`<div class="sd op"><div class="nm">${OPPS[M.k].nm}</div><div class="sv"><i>★</i><b>${os}</b></div></div>`;
  v.appendChild(x); const sv=x.querySelectorAll(".sv b");
  const badge=geko?el("div","gkb",geko===2?"大下克上":"下克上"):null; if(badge) v.appendChild(badge);
  const big=el("div","big"+(win?" win":draw?"":" lose"),win?"勝ち":draw?"引き分け":"負け"); v.appendChild(big);
  const sc=el("div","rsc",`<span style="color:var(--meL)">${me}</span>　対　<span style="color:var(--opL)">${op}</span>`+(win?`　<span style="color:var(--gold)">◎+40</span>`:"")); v.appendChild(sc);
  const bx=el("div","rsbtn");
  if(got||lost){ const c=cardEl(got||lost,got?"me":"op",104,136); c.classList.add("flip"); bx.appendChild(c); bx.appendChild(el("div","",got?`${CARDS[got].nm}を手に入れた！`:`${CARDS[lost].nm}を取られた…`)); }
  else if(draw&&M.wager) bx.appendChild(el("div","lbl","賭けた札は、どちらも動かない"));
  const r=el("div","row"); r.style.gap="10px";
  const a=el("button","btn gold","もう一勝負"); a.onclick=()=>prep(M.k);
  const b=el("button","btn","卓を離れる"); b.onclick=town;
  if(!PRACTICE) r.appendChild(a); r.appendChild(b); bx.appendChild(r); v.appendChild(bx);
  document.querySelector(".screen").appendChild(v);
  // はじめて結果を出すときの演出（画面をさわると、最後まで飛ばす）
  const tR=1550, tG=2500, tEnd=geko?4700:2350; let fin=false;
  [big,sc,bx].forEach(e=>e.classList.add("hide")); if(badge) badge.classList.add("hide");
  const done=()=>{ if(fin) return; fin=true; T.forEach(clearTimeout); v.classList.remove("anim"); v.querySelectorAll(".hide").forEach(e=>e.classList.remove("hide")); const gb=v.querySelector(".gkban"); if(gb) gb.remove(); sv[0].textContent=ms; sv[1].textContent=os; setTimeout(()=>awards(),400); };
  v.addEventListener("pointerdown",e=>{ if(!fin&&!e.target.closest("button")){ e.preventDefault(); done(); } });
  sv[0].textContent="0"; sv[1].textContent="0"; const NN=18;
  for(let k=1;k<=NN;k++) at(250+k*50,()=>{ sv[0].textContent=Math.round(ms*k/NN); sv[1].textContent=Math.round(os*k/NN); if(k%3===0) SND.se("tick"); });
  at(250+NN*50+60,()=>{ SND.se("starhit"); x.classList.add("set"); });
  at(tR,()=>{ big.classList.remove("hide"); big.classList.add("slam"); sc.classList.remove("hide"); sc.classList.add("fin");
    if(geko) SND.se("drum"); else SND.jingle(win?"win":draw?"draw":"lose");
    if(win&&!geko) burst(v,14,["#ffe08a","#f3d48a","#fff"]); });
  if(geko) at(tG,()=>{   // 下克上：光って、帯が回り、大きな字がどんと出る
    const gb=el("div","gkban"+(geko===2?" g2":"")), wsN=whoW==="me"?ms:os, lsN=whoW==="me"?os:ms;
    gb.innerHTML=`<div class="ray"></div><div class="fl"></div><div class="tx">${geko===2?"大下克上":"下克上"}</div>`
      +`<div class="sub ${whoW}">${whoW==="me"?"あなた":OPPS[M.k].nm}の${geko===2?"大":""}下克上！</div><div class="sub2">★${wsN} の手札で ★${lsN} の手札に勝った</div>`;
    v.appendChild(gb); burst(gb,geko===2?40:26,geko===2?["#ff5f5f","#ffd35a","#5fe08a","#5fd0ff","#d07bff","#fff"]:["#ffe08a","#ff8a5a","#fff","#ffcf5a"]);
    SND.se(geko===2?"gekokujo2":"gekokujo"); const s0=document.querySelector(".screen"); s0.classList.add("shake"); setTimeout(()=>s0.classList.remove("shake"),600);
    at(tEnd-450,()=>{ gb.classList.add("out"); if(badge){ badge.classList.remove("hide"); badge.classList.add("pop"); } }); });
  at(tEnd,done);
}
// 限定の札：条件を満たしたら、まだ持っていなければ渡す
function awards(){
  const won=k=>S.op[k].won, kinds=Object.keys(S.col).length, glows=GLOWS.filter(g=>S.col[g]).length;
  const rules=[["L09",(S.shigoro||0)>=3],["L10",OPPS.every((o,k)=>won(k)>=1)]].filter(([id])=>CARDS[id]); // 限定の札は、この世界のぶんを決めてから
  const due=rules.filter(([id,ok])=>ok&&!S.col[id]&&!S.gotL?.[id]).map(([id])=>id);
  if(!due.length) return;
  const id=due[0]; S.gotL=S.gotL||{}; S.gotL[id]=1; gain(id); reveal(id,"限定の札！",()=>awards());
}
// 札売り：5枚入りのパック（まぜ札）と、★1の1枚売り
const GIFT_ONLY=["w_kinkoro","w_gonzo"].map(cv); // 景品や物語でだけもらえる札は、パックに入れない
const PACK_PRICE=150, PACK_ODDS=[[1,50],[2,32],[3,13],[4,4.5],[5,0.5]];
function packPool(){ // 物語でもう出会った魔物と人物の札（形見・限定・光る札は入らない）
  const st=rpgStage();
  return Object.keys(CARDS).filter(id=>{ const c=CARDS[id]; return (c.k==="魔物"||c.k==="色違い")&&c.r>=1&&c.r<=5&&!c.glow&&!c.only&&!KEEP.includes(id)&&!GIFT_ONLY.includes(id)&&(LATE[id]||0)<=st; });
}
function rollPack(){ // 5枚。最後の1枚は★2以上
  const by={}; packPool().forEach(id=>(by[CARDS[id].r]=by[CARDS[id].r]||[]).push(id));
  const out=[];
  for(let i=0;i<5;i++){
    let r=1;
    for(let t=0;t<40;t++){ let x=Math.random()*100; r=1; for(const [rr,w] of PACK_ODDS){ if((x-=w)<0){ r=rr; break; } } if(by[r]&&(i<4||r>=2)) break; r=i<4?1:2; }
    const list=by[r]||by[1]; out.push(list[Math.floor(Math.random()*list.length)]);
  }
  return out;
}
let packCss=false;
function packStyle(){ if(packCss) return; packCss=true; const st=document.createElement("style"); st.textContent=`
.pack{position:relative;border-radius:8px;overflow:hidden;background:linear-gradient(155deg,#8e2a2a,#4a1420 55%,#2a0c16);box-shadow:0 0 0 2px #c79a52,0 0 0 4px #3a2418,0 6px 14px #0009;flex:none}
.pack::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,#ffffff00 0 14px,#ffffff14 14px 18px);}
.pack .shine{position:absolute;top:-40%;left:-60%;width:40%;height:180%;background:linear-gradient(90deg,#fff0,#fff6,#fff0);transform:rotate(20deg);animation:shine 2.6s ease-in-out infinite}
.pack .seal{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:46%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#f3d58a,#b88330);box-shadow:0 0 0 3px #6a4420,0 0 12px #f3d58a88;display:flex;align-items:center;justify-content:center;color:#5a3410;font-weight:900;letter-spacing:.05em}
.pack .ptx{position:absolute;left:0;right:0;bottom:8%;text-align:center;color:#ffe9b8;font-weight:800;letter-spacing:.2em;text-shadow:0 1px 0 #000}
.pack .crimp{position:absolute;left:0;right:0;height:7%;background:repeating-linear-gradient(90deg,#c79a52 0 4px,#8a6430 4px 8px)}
@keyframes shine{0%,40%{left:-60%}100%{left:140%}}
@keyframes wob{0%,100%{transform:rotate(0)}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
@keyframes breathe{0%,100%{box-shadow:0 0 0 2px #c79a52,0 0 0 4px #3a2418,0 0 10px #f3d58a55}50%{box-shadow:0 0 0 2px #c79a52,0 0 0 4px #3a2418,0 0 26px #f3d58acc}}
@keyframes tear{to{transform:translate(40px,-140px) rotate(28deg);opacity:0}}
@keyframes sink{to{transform:translateY(90px) scale(.9);opacity:0}}
@keyframes flyin{from{transform:translate(var(--fx),var(--fy)) scale(.4) rotate(var(--fr));opacity:0}to{transform:none;opacity:1}}
@keyframes rays{to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes ring{from{transform:translate(-50%,-50%) scale(.3);opacity:1}to{transform:translate(-50%,-50%) scale(2.2);opacity:0}}
@keyframes flash{from{opacity:.9}to{opacity:0}}
@keyframes hint{0%,100%{box-shadow:0 0 0 2px #0000}50%{box-shadow:0 0 14px 3px var(--hc)}}
@keyframes newtag{from{transform:translateX(-50%) scale(0)}70%{transform:translateX(-50%) scale(1.25)}to{transform:translateX(-50%) scale(1)}}
.pslot{position:relative;flex:none}
.pslot .back{animation:hint 1.1s ease-in-out infinite}
.rays{position:absolute;left:50%;top:50%;width:190%;aspect-ratio:1;border-radius:50%;pointer-events:none;background:repeating-conic-gradient(var(--rc) 0 8deg,#0000 8deg 20deg);-webkit-mask:radial-gradient(#000 20%,#0000 70%);mask:radial-gradient(#000 20%,#0000 70%);animation:rays 6s linear infinite;z-index:0}
.ring{position:absolute;left:50%;top:50%;width:100%;aspect-ratio:1;border-radius:50%;border:3px solid var(--rc);pointer-events:none;animation:ring .7s ease-out forwards;z-index:3}
.newt{position:absolute;left:50%;top:-12px;transform:translateX(-50%);background:#ff5b5b;color:#fff;font-size:10px;font-weight:800;padding:1px 6px;border-radius:8px;z-index:4;animation:newtag .35s ease-out;white-space:nowrap}
`; document.head.appendChild(st); }
function packEl(w,h){ const d=el("div","pack"); d.style.width=w+"px"; d.style.height=h+"px";
  d.innerHTML=`<div class="crimp" style="top:0"></div><div class="crimp" style="bottom:0"></div><div class="shine"></div><div class="seal" style="font-size:${Math.round(w*0.12)}px">心札</div><div class="ptx" style="font-size:${Math.max(10,Math.round(w*0.09))}px">五枚入り</div>`; return d; }
function shop(){
  packStyle();
  const s=screen();
  const bar=el("div","bar"); const b=el("button","btn back","✕"); b.onclick=town; bar.appendChild(el("div","title","札売り")); bar.appendChild(el("div","lbl",goldTag())); bar.appendChild(b); s.appendChild(bar);
  // パック
  const pk=el("div","frame"); pk.style.cssText+="display:flex;align-items:center;gap:14px;padding:12px";
  const pv=packEl(96,132); pk.appendChild(pv);
  const pr=el("div",""); pr.style.cssText="flex:1;display:flex;flex-direction:column;gap:6px;align-items:flex-start";
  pr.appendChild(el("div","nm","心札のパック")); pr.appendChild(el("div","sub","5枚入り。どれか1枚は★2より上"));
  const bt=el("button","btn gold",`${PACK_PRICE}G`); bt.style.cssText+="font-size:16px;padding:8px 18px";
  const buy=()=>{ if(rpgGold()<PACK_PRICE){ toast("お金が足りない"); return; } rpgGold(-PACK_PRICE); const got=rollPack(), was={}; got.forEach(id=>{ was[id]=S.col[id]||0; }); got.forEach(id=>gain(id)); packOpen(got,was); };
  bt.onclick=buy; pv.onclick=buy; pr.appendChild(bt); pk.appendChild(pr); s.appendChild(pk);
  // 1枚売り
  s.appendChild(el("div","lbl","1枚売り"));
  const g=el("div",""); g.style.cssText="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;justify-items:center";
  SHOP_CARDS.forEach(cid=>{ const w=el("div",""); w.style.cssText="display:flex;flex-direction:column;align-items:center;gap:4px";
    const c=cardEl(cid,"nb",60,78,{count:S.col[cid]||0}); w.appendChild(c);
    const bt=el("button","btn gold",`${SHOP_PRICE}G`); bt.style.cssText+="font-size:13px;padding:4px 8px;width:auto";
    bt.onclick=()=>{ if(rpgGold()<SHOP_PRICE){ toast("お金が足りない"); return; } rpgGold(-SHOP_PRICE); gain(cid); shop(); toast(`${CARDS[cid].nm}の札を買った`); };
    w.appendChild(bt); g.appendChild(w); });
  s.appendChild(g);
}
// パックを開ける：袋をタップ→破れて5枚が飛び出す→1枚ずつタップでめくる（★の高い札は、めくる前から光る）
function packOpen(got,was){
  packStyle();
  const s=screen();
  const bar=el("div","bar"); bar.appendChild(el("div","title","心札のパック")); bar.appendChild(el("div","lbl",goldTag())); s.appendChild(bar);
  const stage=el("div",""); stage.style.cssText="flex:1;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px";
  s.appendChild(stage);
  const flashEl=el("div",""); flashEl.style.cssText="position:absolute;inset:0;pointer-events:none;opacity:0;z-index:9"; s.appendChild(flashEl);
  const flash=(col,ms)=>{ flashEl.style.background=col; flashEl.animate([{opacity:.9},{opacity:0}],{duration:ms,easing:"ease-out"}); };
  const pw=Math.min(190,s.clientWidth*0.5), ph=Math.round(pw*1.38);
  const pack=packEl(pw,ph); pack.style.animation="breathe 1.4s ease-in-out infinite"; stage.appendChild(pack);
  let opened=false;
  pack.onclick=()=>{ if(opened) return; opened=true; pack.style.animation="wob .12s linear 3";
    setTimeout(()=>{ const top=el("div",""); top.style.cssText=`position:absolute;left:0;right:0;top:0;height:16%;background:inherit`;
      flash("#fff3d0",380); pack.style.animation="sink .5s ease-in forwards";
      const strip=el("div",""); const r=pack.getBoundingClientRect(), sr=s.getBoundingClientRect();
      strip.style.cssText=`position:absolute;left:${r.left-sr.left}px;top:${r.top-sr.top}px;width:${r.width}px;height:${r.height*0.16}px;background:linear-gradient(155deg,#8e2a2a,#5a1a22);box-shadow:0 0 0 2px #c79a52;border-radius:8px 8px 2px 2px;animation:tear .6s ease-out forwards;z-index:8`;
      s.appendChild(strip); setTimeout(()=>strip.remove(),650);
      setTimeout(()=>{ pack.remove(); deal(); },420); },380);
  };
  function deal(){
    const W=s.clientWidth-20, cw=Math.min(78,Math.floor((W-24)/5)), ch=Math.round(cw*1.3);
    const row=el("div","row"); row.style.cssText+=`gap:6px;margin-top:22px`; stage.appendChild(row);
    let left=got.length;
    const summary=el("div",""); summary.style.cssText="min-height:52px;display:flex;flex-direction:column;align-items:center;gap:8px"; stage.appendChild(summary);
    const big=el("div",""); big.style.cssText="min-height:200px;display:flex;align-items:center;justify-content:center;position:relative"; stage.insertBefore(big,row);
    got.forEach((cid,i)=>{
      const r=CARDS[cid].r, slot=el("div","pslot"); slot.style.cssText=`width:${cw}px;height:${ch}px`;
      const bk=backEl(cw,ch); if(r>=3) bk.style.setProperty("--hc",RARE[r]); else bk.style.animation="none";
      slot.appendChild(bk); row.appendChild(slot);
      slot.animate([{transform:`translate(${(2-i)*30}px,-160px) scale(.4) rotate(${(i-2)*25}deg)`,opacity:0},{transform:"none",opacity:1}],{duration:420,delay:i*110,easing:"cubic-bezier(.2,.8,.3,1.2)",fill:"backwards"});
      let done=false;
      slot.onclick=()=>{ if(done) return; done=true;
        bk.animate([{transform:"rotateY(0)"},{transform:"rotateY(90deg)"}],{duration:200,fill:"forwards"});
        setTimeout(()=>{ slot.innerHTML=""; const c=cardEl(cid,"me",cw,ch); c.style.position="relative"; c.style.zIndex="2"; slot.appendChild(c);
          c.animate([{transform:"rotateY(90deg)"},{transform:"rotateY(0) scale(1.15)"},{transform:"scale(1)"}],{duration:360});
          if(!was[cid]){ const n=el("div","newt","NEW"); slot.appendChild(n); }
          if(r>=3){ const rg=el("div","ring"); rg.style.setProperty("--rc",RARE[r]); slot.appendChild(rg); setTimeout(()=>rg.remove(),720); }
          // 大きく見せる（★4以上は光の筋と、画面の光）
          big.innerHTML=""; const bc=cardEl(cid,"me",130,170); bc.style.position="relative"; bc.style.zIndex="2";
          if(r>=4){ const ry=el("div","rays"); ry.style.setProperty("--rc",r>=5?"#ffe08a88":"#c99af088"); big.appendChild(ry); flash(r>=5?"#fff2b0":"#e9d6ff",r>=5?900:600); if(r>=5) s.animate([{transform:"translate(0,0)"},{transform:"translate(-4px,2px)"},{transform:"translate(4px,-2px)"},{transform:"translate(0,0)"}],{duration:260,iterations:2}); }
          big.appendChild(bc); bc.animate([{transform:"scale(.6)",opacity:0},{transform:"scale(1.08)",opacity:1},{transform:"scale(1)"}],{duration:420,easing:"ease-out"});
          const nm=el("div","",`${CARDS[cid].nm}　<span style="color:${RARE[r]}">${"★".repeat(r)}</span>`); nm.style.cssText="position:absolute;bottom:-26px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:14px;font-weight:700;z-index:3"; big.appendChild(nm);
          if(--left===0) setTimeout(finish,500);
        },200);
      };
    });
    function finish(){
      const r2=el("div","row"); r2.style.gap="10px";
      const a=el("button","btn gold",`もう1パック　${PACK_PRICE}G`); a.style.cssText+="width:auto;padding:10px 14px";
      a.onclick=()=>{ if(rpgGold()<PACK_PRICE){ toast("お金が足りない"); return; } rpgGold(-PACK_PRICE); const g2=rollPack(), w2={}; g2.forEach(id=>{ w2[id]=S.col[id]||0; }); g2.forEach(id=>gain(id)); packOpen(g2,w2); };
      const b=el("button","btn","もどる"); b.style.cssText+="width:auto;padding:10px 18px"; b.onclick=shop;
      r2.appendChild(a); r2.appendChild(b); summary.appendChild(r2);
    }
  }
}
load();
(()=>{ const q=new URLSearchParams(location.search), go=q.get("go"), k=+q.get("k");
  if(go==="duel"){ const st=S.op[k]; if(st.pool.length<5){ restock(); save(); } prep(k); }
  else if(go==="casino") casino(); else if(go==="book") collection(0); else if(go==="shop") shop(); else town(); })();
window.__S=()=>S; window.__M=()=>M;
