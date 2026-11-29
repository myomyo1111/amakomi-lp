// 2026-11-29：タイトルを自分で指定できる
const { chromium } = require('/opt/node-tools/node_modules/playwright/index.js');
const fs=require('fs');const RAW=fs.readFileSync(__dirname+'/billboard-1024.txt','utf8');
const FILE='file://'+process.argv[2];
const FAKE=()=>{
  const KEY='fakedb';const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
  const save=o=>localStorage.setItem(KEY,JSON.stringify(o));const L=[];const notify=()=>L.forEach(f=>f());let n=0;
  const ref=(c,id)=>({id,set:async d=>{const o=load();o[c+'/'+id]=JSON.parse(JSON.stringify(d));save(o);notify();},
    delete:async()=>{const o=load();o[c+'/'+id]=undefined;save(JSON.parse(JSON.stringify(o)));notify();}});
  const q=(c)=>({orderBy:()=>q(c),limit:()=>q(c),onSnapshot:(next)=>{const fire=()=>{const o=load();
      next({docs:Object.keys(o).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.split('/').pop(),data:()=>o[k]}))});};L.push(fire);setTimeout(fire,0);return()=>{};}});
  const db={collection:c=>Object.assign(q(c),{doc:id=>ref(c,id||('s'+(n++)))})};
  window.__prompts=[];
  const sample=async(i,o)=>{window.__prompts.push(i);const t='7曲以上に共通していた特徴\n・BPM120〜160（9曲/20曲）\n・長調（12曲/20曲）\n・主語は君（8曲/20曲）';o&&o.onText&&o.onText({text:t,delta:t});return {text:t};};
  sample.json=async(i)=>{window.__prompts.push(i);
    if(i.includes('"titles"')){await new Promise(r=>setTimeout(r,300));return {titles:['夏色のダイアリー','STARRY SIGNAL','また明日','月光行進']};}
    if(i.includes('"plans"'))return {plans:[{type:'明るいバンドポップ',style:'band pop, 150 BPM, female vocal',note:'a'}]};
    if(i.includes('"title"')){const m=i.match(/曲のタイトルは「([^」]+)」で決まっています/);const t=m?m[1]:'光の 歌';
      const a=[{tag:'Aメロ'}];for(let k=0;k<44;k++)a.push({text:'君と 歩く',sung:'きみと あるく'});a.push({tag:'サビ'});a.push({text:t,sung:'ほしふる やくそく'});
      return {title:'CLAUDE TITLE',theme:'t',lines:a};}
    if(i.includes('"fixes"'))return {fixes:[]};
    return {};};
  window.claude={use:async nm=>({sample,db,user:{id:async()=>'u_test'}}[nm]||null)};
};
let ng=0;const chk=(n,ok)=>{if(!ok)ng++;console.log((ok?'OK ':'NG ')+n);};
(async()=>{
const b=await chromium.launch();
{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(FAKE);await p.goto(FILE);await p.waitForTimeout(600);
 const modes=await p.$$eval('#titleModeChips .chip',e=>e.map(x=>x.textContent));
 chk('1番のタイトルに「✏️ 自分で指定する」がある',modes.includes('✏️ 自分で指定する')&&modes.length===3);
 chk('はじめは書く欄が隠れている',!(await p.isVisible('#ownTitle')));
 await p.fill('#raw',RAW);await p.waitForTimeout(500);
 await p.click('#titleModeChips .chip:nth-child(3)');
 chk('「自分で指定する」を押すと1番に書く欄が出る',await p.isVisible('#ownTitle'));
 await p.click('#runAll');await p.waitForTimeout(400);
 chk('タイトルが空のまま⚡を押すと、作り始めずに「書いてね」と出る',(await p.evaluate(()=>window.__prompts.filter(x=>x.includes('データアナリスト')).length))===0&&(await p.$eval('#toast',e=>e.textContent)).includes('タイトルを書いてね'));
 await p.fill('#ownTitle','星降る約束');await p.waitForTimeout(200);
 chk('書いたタイトルが「作詞に使うタイトル」に出る',(await p.$eval('#titleNow',e=>e.innerText)).includes('「星降る約束」'));
 chk('4番の欄にも同じタイトルが入る',(await p.$eval('#customTitle',e=>e.value))==='星降る約束');
 chk('4番の大きなタイトル表示も変わる',(await p.$eval('#banner',e=>e.textContent)).includes('星降る約束'));
 await p.waitForTimeout(800);
 chk('Claudeの候補が届いても、作るタイトルは書いたまま',await p.evaluate(()=>getTitle())==='星降る約束');
 chk('候補のボタンは選ばれた色にならない（書いたタイトルを使う）',(await p.$$('#titleChips .chip.on')).length===0);
 await p.click('#runAll');await p.waitForTimeout(2500);
 const pr=await p.evaluate(()=>window.__prompts);const lp=pr.find(x=>x.includes('"lines"'))||'';
 chk('作詞のお願いに「タイトルは「星降る約束」で決まっています」が入る',lp.includes('曲のタイトルは「星降る約束」で決まっています'));
 chk('作詞のあともタイトルは「星降る約束」のまま（Claudeの案で上書きしない）',await p.evaluate(()=>getTitle())==='星降る約束');
 chk('歌詞にタイトルが入っている',(await p.$eval('#orig',e=>e.value)).includes('星降る約束'));
 chk('ジャケット指示文にタイトルが入る',(await p.$eval('#jacketOut',e=>e.value)).includes('曲タイトル「星降る約束」'));
 chk('完成パッケージのタイトルも同じ',(await p.$eval('#pkg',e=>e.value)).includes('♪ 星降る約束'));
 await p.waitForTimeout(500);
 const id=await p.evaluate(()=>cur.id);await p.click('#newSong');await p.waitForTimeout(400);
 chk('新しい曲をはじめると、書く欄は空になる',(await p.$eval('#ownTitle',e=>e.value))==='');
 await p.evaluate(id=>openSong(id),id);await p.waitForTimeout(400);
 chk('保存した曲を開くと、書いたタイトルと「自分で指定する」が戻る',(await p.$eval('#ownTitle',e=>e.value))==='星降る約束'&&(await p.$eval('#titleModeChips .chip.on',e=>e.textContent))==='✏️ 自分で指定する');
 await p.click('#titleModeChips .chip:nth-child(1)');
 chk('「おまかせ」に戻すと書いたタイトルは消えて、欄も隠れる',(await p.$eval('#customTitle',e=>e.value))===''&&!(await p.isVisible('#ownTitle')));
 await p.fill('#customTitle','風のうた');await p.waitForTimeout(200);
 chk('4番の欄に書くと、1番も「自分で指定する」になって同じタイトルが入る',(await p.$eval('#titleModeChips .chip.on',e=>e.textContent))==='✏️ 自分で指定する'&&(await p.$eval('#ownTitle',e=>e.value))==='風のうた');
 const c=await p.$eval('#titleChips .chip:nth-child(2)',e=>e.textContent);await p.click('#titleChips .chip:nth-child(2)');
 chk('候補を押すと「4番の候補から選ぶ」になり、その候補で作る',(await p.$eval('#titleModeChips .chip.on',e=>e.textContent))==='4番の候補から選ぶ'&&await p.evaluate(()=>getTitle())===c&&(await p.$eval('#ownTitle',e=>e.value))==='');
 chk('ページのエラーなし',errs.length===0);if(errs.length)console.log(errs);
 await p.close();}
// 手動モード（PCファイル）でも指定したタイトルが使われる
{const p=await b.newPage();await p.goto(FILE);await p.waitForTimeout(500);await p.fill('#raw',RAW);await p.waitForTimeout(500);
 await p.click('#titleModeChips .chip:nth-child(3)');await p.fill('#ownTitle','星降る約束');
 const all=await p.evaluate(()=>buildAllInOne());
 chk('まとめプロンプトに「タイトルは「星降る約束」で決まっています」',all.includes('曲のタイトルは「星降る約束」で決まっています'));
 await p.fill('#gemAns',['===タイトル===','ちがうタイトル','===歌詞===','[サビ]','星降る約束','===SUNO用歌詞===','[Chorus]','ほしふる やくそく','===おわり==='].join('\n'));
 await p.dispatchEvent('#gemAns','input');await p.waitForTimeout(600);
 chk('Geminiが別のタイトルを書いてきても、指定したタイトルのまま',await p.evaluate(()=>getTitle())==='星降る約束');
 await p.close();}
await b.close();console.log('結果:',ng?ng+'件NG':'全部OK');process.exit(ng?1:0);
})();
