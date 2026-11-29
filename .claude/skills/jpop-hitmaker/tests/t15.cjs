// 2026-11-01：曲の長さ（3分半〜4分半）・タイトルがかぶらない・3案の傾向
const { chromium } = require('/opt/node-tools/node_modules/playwright/index.js');
const fs=require('fs');const RAW=fs.readFileSync(__dirname+'/billboard-1024.txt','utf8');
const FILE='file://'+process.argv[2];
const FAKE=(opt)=>{
  const KEY='fakedb';
  if(opt.seed&&!localStorage.getItem(KEY))localStorage.setItem(KEY,JSON.stringify({'data/users/u_test/old1':{kind:'song',title:'まえのタイトル',updatedAt:1}}));
  const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
  const save=o=>localStorage.setItem(KEY,JSON.stringify(o));const L=[];const notify=()=>L.forEach(f=>f());let n=0;
  const ref=(c,id)=>({id,set:async d=>{const o=load();o[c+'/'+id]=JSON.parse(JSON.stringify(d));save(o);notify();},delete:async()=>{const o=load();delete o[c+'/'+id];save(o);notify();}});
  const q=(c)=>({orderBy:()=>q(c),limit:()=>q(c),onSnapshot:(next)=>{const fire=()=>{const o=load();
      next({docs:Object.keys(o).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.split('/').pop(),data:()=>o[k]}))});};L.push(fire);setTimeout(fire,0);return()=>{};}});
  const db={collection:c=>Object.assign(q(c),{doc:id=>ref(c,id||('s'+(n++)))})};
  window.__prompts=[];
  const mkLines=(k)=>{const a=[{tag:'イントロ'}];for(let s=0;s<k;s++){if(s%6===0)a.push({tag:s===0?'Aメロ':(s%12===0?'サビ':'Bメロ')});a.push({text:'君と 歩く',sung:'きみと あるく'});}
    a.push({tag:'サビ'});a.push({text:opt.title||'光の 歌',sung:'ひかりの うた'});return a;};
  const sample=async(i,o)=>{window.__prompts.push(i);const t='7曲以上に共通していた特徴\n・BPM120〜160（9曲/20曲）\n・長調（12曲/20曲）\n・主語は君（8曲/20曲）';o&&o.onText&&o.onText({text:t,delta:t});return {text:t};};
  sample.json=async(i)=>{window.__prompts.push(i);
    if(i.includes('"titles"')){await new Promise(r=>setTimeout(r,opt.titleDelay||50));
      return {titles:['まえのタイトル','共犯','夏色のダイアリー','STARRY SIGNAL','また明日','月光行進','ココロドロップ','秘密のガーデン','HELLO RAIN','ゆびきりの夜']};}
    if(i.includes('"plans"'))return {plans:[{type:'明るく跳ねるバンドポップ',style:'band pop, 150 BPM, female vocal',note:'a'},{type:'ゆったりピアノの切ないバラード',style:'piano ballad, 78 BPM, female vocal',note:'b'},{type:'キラキラ打ち込みのダンスポップ',style:'dance pop, 126 BPM, female vocal',note:'c'}]};
    if(i.includes('"title"')){const long=i.includes('【大事】');return {title:'光の 歌',theme:'t',lines:mkLines(long?(opt.second||46):(opt.first||10))};}
    if(i.includes('"fixes"'))return {fixes:[]};
    return {};};
  window.claude={use:async nm=>({sample,db,user:{id:async()=>'u_test'}}[nm]||null)};
};
let ng=0;const chk=(n,ok)=>{if(!ok)ng++;console.log((ok?'OK ':'NG ')+n);};
(async()=>{
const b=await chromium.launch();
// A：長さが足りないと1回書き直してもらう／3案の傾向／タイトル候補
{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(FAKE,{seed:true});await p.goto(FILE);await p.waitForTimeout(600);
 await p.fill('#raw',RAW);await p.waitForTimeout(1600);
 const chips=await p.$$eval('#titleChips .chip',e=>e.map(x=>x.textContent));
 chk('タイトル候補がClaudeの新しい候補になる',chips.includes('夏色のダイアリー')&&chips.includes('STARRY SIGNAL'));
 chk('前に作った曲のタイトルは候補に出ない',!chips.includes('まえのタイトル'));
 chk('ヒット曲の曲名そのものは候補に出ない',!chips.includes('共犯'));
 chk('候補の説明に「Claudeが…考えた新しい候補」と出る',(await p.$eval('#bnote',e=>e.textContent)).includes('Claudeが今週のタイトルの型'));
 const tp=await p.evaluate(()=>window.__prompts.find(x=>x.includes('"titles"'))||'');
 chk('候補づくりのお願いに、前のタイトルを使わない決まりが入る',tp.includes('まえのタイトル')&&tp.includes('使わないこと'));
 await p.click('#runAll');await p.waitForTimeout(2500);
 const pr=await p.evaluate(()=>window.__prompts);
 const lp=pr.filter(x=>x.includes('"title"')&&x.includes('"lines"'));
 chk('作詞のお願いに「3分30秒〜4分30秒」「44〜60行」が入る',lp[0]&&lp[0].includes('3分30秒〜4分30秒')&&lp[0].includes('44〜60行'));
 chk('「3分に収まる」はどこにも残っていない',!pr.some(x=>x.includes('3分に収まる')));
 chk('おまかせの作詞にも前のタイトルを避ける決まりが入る',lp[0]&&lp[0].includes('まえのタイトル'));
 chk('歌詞が短い（10行）と、1回だけ長く書き直してもらう',lp.length===2&&lp[1].includes('【大事】前に作った歌詞は歌う行が'));
 const n=await p.evaluate(()=>sungCount($('sung').value));
 chk('書き直した長い歌詞（46行以上）が入る',n>=46);
 chk('作詞の進み具合に歌う行の数が出る',(await p.$eval('#f3',e=>e.innerText)).includes('歌う行 '+n+'行'));
 chk('NEON HEART の例はプロンプトから消えた',!pr.some(x=>x.includes('NEON HEART')));
 const pp=pr.find(x=>x.includes('"plans"'))||'';
 chk('Suno 3案のお願いに「傾向の名前」と「はっきり違う傾向」が入る',pp.includes('"type"')&&pp.includes('はっきり違う'));
 const sum=await p.$eval('#planSum',e=>e.innerText);
 chk('3番の上に「1案　○○／2案　○○／3案　○○」が出る',sum.includes('1案　明るく跳ねるバンドポップ')&&sum.includes('2案　ゆったりピアノの切ないバラード')&&sum.includes('3案　キラキラ打ち込みのダンスポップ'));
 chk('案のカードは3枚のまま',(await p.$$('#plans .plan')).length===3);
 chk('各カードの見出しにも傾向が出る',(await p.$$eval('#plans .plan .ph',e=>e.map(x=>x.textContent))).every((t,i)=>t.startsWith((i+1)+'案　')));
 const pkg=await p.$eval('#pkg',e=>e.value);
 chk('完成パッケージに使う案の傾向と3案の傾向が入る',pkg.includes('（1案　明るく跳ねるバンドポップ）')&&pkg.includes('（3案の傾向）'));
 chk('ページのエラーなし',errs.length===0);if(errs.length)console.log(errs);
 await p.close();}
// B：2回とも短いときは警告を出す（止まらない）
{const p=await b.newPage();await p.addInitScript(FAKE,{first:8,second:12});await p.goto(FILE);await p.waitForTimeout(600);
 await p.fill('#raw',RAW);await p.waitForTimeout(900);await p.click('#runAll');await p.waitForTimeout(2500);
 chk('2回とも短いと作詞に⚠️と案内が出る',(await p.$eval('#f3',e=>e.className+e.innerText)).includes('warn')&&(await p.$eval('#f3',e=>e.innerText)).includes('まだ短め'));
 chk('5番にも「歌う行が短め」と出る',(await p.$eval('#vsum',e=>e.innerText)).includes('短め'));
 chk('ジャケットまで最後まで進む',(await p.$eval('#f5',e=>e.className)).includes('done'));
 await p.close();}
// C：候補を選んだあとでClaudeの候補が届いても、選んだタイトルは消えない
{const p=await b.newPage();await p.addInitScript(FAKE,{titleDelay:1500});await p.goto(FILE);await p.waitForTimeout(600);
 await p.fill('#raw',RAW);await p.waitForTimeout(1000);
 const first=await p.$eval('#titleChips .chip:nth-child(2)',e=>e.textContent);await p.click('#titleChips .chip:nth-child(2)');
 await p.waitForTimeout(2200);
 const chips=await p.$$eval('#titleChips .chip',e=>e.map(x=>x.textContent));
 chk('Claudeの候補が届いても、選んだタイトルが残って選ばれたまま',chips.includes(first)&&(await p.$eval('#titleChips .chip.on',e=>e.textContent))===first&&chips.includes('夏色のダイアリー'));
 await p.close();}
// D：手動モード（PCファイル）：まとめプロンプトに長さと傾向。貼り戻しで傾向が読める
{const p=await b.newPage();await p.goto(FILE);await p.waitForTimeout(600);await p.fill('#raw',RAW);await p.waitForTimeout(800);
 const all=await p.evaluate(()=>buildAllInOne());
 chk('まとめプロンプトに「3分30秒〜4分30秒」と「傾向：」がある',all.includes('3分30秒〜4分30秒')&&all.includes('傾向：'));
 const ans=['===分析の表===','|x|','===共通点===','・BPM120（9曲/20曲）','===SUNO1===','傾向：明るいギターロック','rock, 160 BPM, female vocal','メモ：採用 BPM','===SUNO2===','傾向：しっとりR&B','r&b, 90 BPM, female vocal','メモ：採用 主語','===SUNO3===','city pop, 110 BPM, female vocal','メモ：採用 長調','===タイトル===','ひかり','===テーマ===','t','===歌詞===','[サビ]','ひかり','===SUNO用歌詞===','[Chorus]','ひかり','===おわり==='].join('\n');
 await p.fill('#gemAns',ans);await p.dispatchEvent('#gemAns','input');await p.waitForTimeout(800);
 const sum=await p.$eval('#planSum',e=>e.innerText).catch(()=>'');
 chk('貼り戻すと 1案・2案 に傾向の名前が出る',sum.includes('1案　明るいギターロック')&&sum.includes('2案　しっとりR&B'));
 chk('傾向の行はSunoのスタイル（英語）に混ざらない',await p.evaluate(()=>!cur.plans[0].style.includes('傾向')));
 chk('傾向がない案も、BPMと音の種類で名前の代わりを出す',sum.includes('3案　（名前なし）BPM 110'));
 chk('短い歌詞には「歌う行が短め」と出る',(await p.$eval('#vsum',e=>e.innerText)).includes('短め'));
 await p.close();}
// E：見出しの「Aメロ（2番）」も Verse 2 になる
{const p=await b.newPage();await p.goto(FILE);await p.waitForTimeout(400);
 const r=await p.evaluate(()=>toSunoLyrics('[Aメロ]\n君と\n[サビ]\nうた\n[Aメロ（2番）]\n空と\n[間奏]\n[Cメロ]\nあ\n[大サビ]\nい'));
 chk('「Aメロ（2番）」→[Verse 2]、間奏・Cメロ・大サビも英語タグ',r.includes('[Verse 2]')&&r.includes('[Instrumental]')&&r.includes('[Bridge]')&&r.includes('[Final Chorus]'));
 await p.close();}
await b.close();console.log('結果:',ng?ng+'件NG':'全部OK');process.exit(ng?1:0);
})();
