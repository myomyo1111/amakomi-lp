// 2026-12-06：ビルボードのデータをちがう欄に貼っても、1番の欄に移して進める
const { chromium } = require('/opt/node-tools/node_modules/playwright/index.js');
const fs=require('fs');const RAW=fs.readFileSync(__dirname+'/billboard-1024.txt','utf8');
const FILE='file://'+process.argv[2];
let ng=0;const chk=(n,ok)=>{if(!ok)ng++;console.log((ok?'OK ':'NG ')+n);};
(async()=>{
const b=await chromium.launch();
// PCファイル（手動モード）：⚡のすぐ下の「Geminiの答え」に貼ってしまった
{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(FILE);await p.waitForTimeout(600);
 await p.fill('#gemAns',RAW);await p.dispatchEvent('#gemAns','input');await p.waitForTimeout(1200);
 chk('「Geminiの答え」に貼ったビルボードのデータが1番の欄に移る',(await p.$eval('#raw',e=>e.value)).includes('愛MUST BE')&&(await p.$eval('#gemAns',e=>e.value))==='');
 chk('移したことを知らせる',(await p.$eval('#toast',e=>e.textContent)).includes('1番の欄に移したよ'));
 chk('上位20曲を読み取った表示が出る',(await p.$eval('#report',e=>e.innerText)).includes('上位20曲'));
 chk('歌詞やSuno案に変なものが入らない',(await p.$eval('#orig',e=>e.value))===''&&(await p.evaluate(()=>cur.plans.length))===0);
 chk('ページのエラーなし',errs.length===0);if(errs.length)console.log(errs);
 await p.close();}
// 2番の欄に貼ってから⚡
{const p=await b.newPage();await p.goto(FILE);await p.waitForTimeout(600);
 await p.fill('#analysis',RAW);
 await p.click('#runAll');await p.waitForTimeout(600);
 chk('2番に貼って⚡を押しても、1番に移して先に進む（手動ならまとめプロンプトをコピー）',(await p.$eval('#raw',e=>e.value)).includes('愛MUST BE')&&(await p.$eval('#analysis',e=>e.value))===''&&(await p.$eval('#flow',e=>e.innerText)).includes('1番の欄に移したよ')&&(await p.$eval('#flow',e=>e.innerText)).includes('まとめプロンプトをコピーしたよ'));
 await p.close();}
// どこにも貼っていないときは、1番の欄を光らせて教える
{const p=await b.newPage();await p.goto(FILE);await p.waitForTimeout(600);
 await p.click('#runAll');await p.waitForTimeout(400);
 chk('空のまま⚡：どこに貼るかを教える',(await p.$eval('#toast',e=>e.textContent)).includes('1番のいちばん上の欄'));
 chk('空のまま⚡：1番の欄に飛んで光る',await p.evaluate(()=>document.activeElement&&document.activeElement.id==='raw'&&$('raw').style.borderColor!==''));
 await p.close();}
// ふつうのGeminiの答え（見出しつき）は今までどおり読む
{const p=await b.newPage();await p.goto(FILE);await p.waitForTimeout(600);await p.fill('#raw',RAW);await p.waitForTimeout(600);
 await p.fill('#gemAns',['===共通点===','・BPM120（9曲/20曲）','===SUNO1===','傾向：明るいギターロック','rock, 160 BPM, female vocal','===タイトル===','ひかり','===歌詞===','[サビ]','ひかり','===SUNO用歌詞===','[Chorus]','ひかり','===おわり==='].join('\n'));
 await p.dispatchEvent('#gemAns','input');await p.waitForTimeout(1200);
 chk('ふつうのGeminiの答えは、今までどおりそれぞれの欄に入る',(await p.$eval('#analysis',e=>e.value)).includes('BPM120')&&(await p.evaluate(()=>cur.plans.length))===1);
 chk('歌詞の数字の行（1〜2行）では、ビルボードと間違えない',await p.evaluate(()=>!looksBillboard('[サビ]\n1\n2\nひかり')));
 await p.close();}
await b.close();console.log('結果:',ng?ng+'件NG':'全部OK');process.exit(ng?1:0);
})();
