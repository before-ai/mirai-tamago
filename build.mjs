// タイプ別ページ(16枚)・全タイプ一覧と相性表・sitemap.xml を docs/ に書き出す。
// 使い方: node build.mjs
// キャラの絵・名前・相性の式は docs/index.html を正とし、ここでは読むだけ。
// このファイルにあるのは、タイプ別ページだけで使う文章(あるある・得意・注意)。
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT=dirname(fileURLToPath(import.meta.url));
const SITE='https://before-ai.github.io/mirai-tamago/';
const src=readFileSync(join(ROOT,'docs/index.html'),'utf8');
const body='//'+src.split('//<logic>')[1].split('const app=document')[0];
const {T,KEYS,AX,C,Y,EYES,RK,RANKS,life,compat,flip}=new Function(body+';return {T,KEYS,AX,C,Y,EYES,RK,RANKS,life,compat,flip}')();

// a=あるある(2つ。1つ目は index.html の a を使う), g=得意なこと, w=気をつけたいこと
const X={
pomun:{a:['初対面の人に、なぜか道を聞かれる','お土産を配る係に、いつのまにかなっている'],g:'場の空気をやわらげること。いるだけで会議が荒れない。',w:'みんなにいい顔をして、自分の予定が後回しになりがち。'},
koro:{a:['ふとんの中で立てた計画が、いちばん壮大','好きなものの話になると、急に起きる'],g:'自分のペースを崩さないこと。周りが慌てても平常運転。',w:'心地よさを優先して、チャンスを寝過ごすことがある。'},
puu:{a:['「とりあえず集まろう」が口ぐせ','写真フォルダが、人の笑顔でいっぱい'],g:'人を巻き込むこと。思いつきが、気づけばイベントになる。',w:'盛り上げすぎて、翌日は空気が抜けている。'},
chiro:{a:['説明書は読まずに、まず触る','飽きるのも、人より3倍速い'],g:'走り出しの速さ。誰よりも先に試して、先に結果を出す。',w:'全力で走るので、電池切れが突然くる。'},
mofu:{a:['返信が早すぎて、相手が驚く','「あれどうなった?」と聞かれる前に終わらせている'],g:'任されたことを確実に届けること。信頼がたまっていく。',w:'引き受けすぎて、自分の荷物がいちばん重くなる。'},
chokin:{a:['レシートは、とりあえず取っておく','安いからではなく、「得だから」買う'],g:'ムダを見つけること。同じ結果を、少ない出費で出す。',w:'ためることが目的になって、使いどきを逃しがち。'},
peke:{a:['地図アプリを開くのは、いつも自分','「で、どうする?」と最初に言う'],g:'行き先を決めて、人を配置すること。チームで遠くまで行ける。',w:'進むのが速くて、後ろがついてきているか見落とす。'},
pipi:{a:['比較サイトを3つ見てから買う','参加するかどうかは、勝ち目を見てから決める'],g:'狙いを絞ること。少ない手数で大きな成果を取る。',w:'外しそうな勝負を避けすぎて、打席が減る。'},
manmo:{a:['集合写真では、だいたい後ろの端にいる','10年前の友だちと、いまも普通に会っている'],g:'長く続けること。時間がたつほど存在が大きくなる。',w:'動き出しが遅く、最初の印象で損をしやすい。'},
kara:{a:['同じ店の同じメニューを、何年も頼んでいる','道具は、買い替えずに直して使う'],g:'積み重ねること。地味な練習を、誰も見ていなくても続ける。',w:'殻にこもって、助けを呼ぶのが遅れる。'},
rai:{a:['「やればできる」と言われ続けて、いまに至る','スイッチが入ると、朝まで止まらない'],g:'ここ一番の爆発力。追い込まれるほど強い。',w:'起きるまでが長い。目覚ましは早めに。'},
noboryu:{a:['遠回りした道のりを、わりと気に入っている','「もうだめだ」と言った翌週に、新しいことを始める'],g:'落ちてからの立ち上がり。経験がぜんぶ材料になる。',w:'ひとりで抱えて、泥の時期を長引かせがち。'},
tsumiki:{a:['持ち物リストに、予備の予備が入っている','「念のため」が口ぐせ'],g:'段取り。崩れない土台を、みんなのために組む。',w:'予定外のことが起きると、一瞬かたまる。'},
lamp:{a:['調べものを始めると、別のことまで詳しくなっている','発言は少ないが、言うと場が静かになる'],g:'考え抜くこと。時間をかけた分だけ、答えが深い。',w:'考えているうちに、締め切りが先に来る。'},
shinobin:{a:['会議では黙っていて、終わってから核心を言う','「実は前から準備していた」がよくある'],g:'機を待つこと。出るべき場面を外さない。',w:'隠れるのが上手すぎて、いることを忘れられる。'},
pon:{a:['自己紹介の内容が、会うたびに変わる','履歴書の職種欄が、にぎやか'],g:'変わること。合わないと思ったら、すぐ別の形になれる。',w:'化け直しが多くて、積み上げが見えにくい。'}
};

const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const ic=(k,size,rank)=>`<span class="ic" style="background:${C[k].t};width:${size}px;height:${size}px"><svg width="${Math.round(size*.86)}" height="${Math.round(size*.86)}" viewBox="0 0 120 120" aria-hidden="true">${C[k].s.replace('EYES',EYES)}${rank?RK[rank].o:''}</svg></span>`;
const base=(a,b)=>compat({key:a,h:0},{key:b,h:0}); // 型どうしの相性のめやす(実際の結果ではここに0〜4%が足される)
const tier=p=>p>=85?['t4','最強コンビ']:p>=65?['t3','いい感じ']:p>=45?['t2','ふつう']:['t1','水と油'];
const chips=key=>key.split('').map((c,i)=>`<span class="chip">${c===AX[i][0]?AX[i][2]:AX[i][3]}</span>`).join('');

function page({path,title,desc,main}){
const up=path.includes('/')?'../':'';
return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:site_name" content="ミライのたまご診断">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}og.png">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&display=swap">
<link rel="stylesheet" href="${up}types/style.css">
</head>
<body>
<main class="wrap">
${main}
<p class="small center">この診断はエンタメです。実際の未来や性格を判定するものではありません。</p>
</main>
</body>
</html>
`;
}

function graph(key){
const r=life(key,'B',1234);
const W=320,H=170,l=12,t=30,bm=H-46,x=a=>l+(W-l*2)*a/80,y=v=>t+(bm-t)*(1-v/100);
const d=r.pts.map((p,i)=>(i?'L':'M')+x(p[0]).toFixed(1)+' '+y(p[1]).toFixed(1)).join('');
const ticks=[0,20,40,60,80].map(a=>`<text class="g-t" x="${x(a)}" y="${H-6}" text-anchor="${a===0?'start':a===80?'end':'middle'}">${a}${a===80?'歳':''}</text>`).join('');
return `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="0歳から80歳までの人生グラフの例。花が開くのは${r.bloom}歳ごろ"><line class="g-mid" x1="${l}" x2="${W-l}" y1="${y(50)}" y2="${y(50)}"/><path class="g-area" d="${d} L${x(80)} ${bm} L${x(0)} ${bm} Z"/><path class="g-line" d="${d}"/>${ticks}</svg>`;
}

function shape(key){
const [late,adv,solo,calc]=key.split('').map((c,i)=>c===AX[i][1]);
return (late?'花が開くのは30代の後半から50代。それまでは助走です。':'20代から30歳ごろには、もう花が開いています。')
+(adv?'浮き沈みは激しいけれど、山は高い。':'大きな波は少なく、じわじわ積み上げる。')
+(solo?'ひとりの時間に力をためるタイプ。':'人に囲まれているときが、いちばん強い。')
+(calc?'損をしない道を選ぶので、大きくは転びません。':'火がつくと一気に進むぶん、燃え尽きに注意。');
}

function typePage(key){
const k=T[key],c=C[k],x=X[k],name=Y[k]+'たまご';
const others=KEYS.filter(o=>o!==key).map(o=>({o,k:T[o],p:base(key,o)})).sort((a,b)=>b.p-a.p);
const row=e=>`<li><a class="who" href="${e.k}.html">${ic(e.k,56)}<span><b>${C[e.k].n}</b><span class="small">${tier(e.p)[1]}</span></span><span class="pct">${e.p}%</span></a></li>`;
const ranks=RANKS.map(r=>`<li>${ic(k,58,r)}<span class="small">${r}</span><span class="rn">${RK[r].p}</span></li>`).join('');
const main=`<nav class="top"><a href="./">← 全16タイプ</a><a href="../">診断する</a></nav>
<header class="card hero">
${ic(k,150)}
<p class="tag">#${name}</p>
<h1>${c.n}</h1>
<div class="chips">${chips(key)}</div>
<p class="sub">${c.d}。</p>
</header>
<section class="card"><h2>${name}あるある</h2>
<ul class="aru">${[c.a,...x.a].map(a=>`<li>${a}</li>`).join('')}</ul></section>
<section class="card"><h2>得意なこと</h2><p>${x.g}</p>
<h2 class="gap">気をつけたいこと</h2><p>${x.w}</p></section>
<section class="card"><h2>人生グラフの形</h2>
${graph(key)}
<p>${shape(key)}</p>
<p class="small">ランクBの例です。山や谷の年齢は、答え方で一人ずつ変わります。</p></section>
<section class="card"><h2>将来ランクで変わる姿</h2>
<ul class="ranks">${ranks}</ul>
<p class="small">同じ${name}でも、将来ランク(S〜D)で最後の姿が変わります。</p></section>
<section class="card"><h2>相性がいい相手</h2><ul class="list">${others.slice(0,3).map(row).join('')}</ul>
<h2 class="gap">相性がむずかしい相手</h2><ul class="list">${others.slice(-3).reverse().map(row).join('')}</ul>
<p class="small">生き方(安定・冒険)と原動力(情熱・計算)が同じで、咲く時期と人づきあいが違うほど高くなります。</p>
<a class="more" href="./#aisho">全16タイプの相性表 →</a></section>
<a class="btn" href="../">自分のたまごを孵す(20問・約2分)</a>`;
return page({path:`types/${k}.html`,title:`${c.n}(${name})の性格・あるある・相性|ミライのたまご診断`,
desc:`${c.n}は「${chips(key).replace(/<[^>]+>/g,' ').trim().split(/\s+/).join('・')}」のタイプ。${c.d}。あるある、得意なこと、人生グラフ、相性のいい相手をまとめました。`,main});
}

function indexPage(){
const cards=KEYS.map(key=>{const k=T[key];return `<li><a class="tcard" href="${k}.html">${ic(k,84)}<b>${C[k].n}</b><span class="tag">#${Y[k]}たまご</span><span class="small">${C[k].d}</span></a></li>`}).join('');
const head=KEYS.map(key=>`<th scope="col"><a href="${T[key]}.html" title="${C[T[key]].n}">${ic(T[key],30)}<span class="vh">${C[T[key]].n}</span></a></th>`).join('');
const rows=KEYS.map(a=>`<tr><th scope="row"><a href="${T[a]}.html">${ic(T[a],30)}<span>${Y[T[a]]}</span></a></th>${KEYS.map(b=>{const p=base(a,b);return `<td class="${tier(p)[0]}">${p}</td>`}).join('')}</tr>`).join('\n');
const main=`<nav class="top"><a href="../">← ミライのたまご診断</a><a href="#aisho">相性表</a></nav>
<header class="hero plain"><h1>全16タイプ</h1>
<p class="sub">たまごから生まれる16の生き物。あなたは何たまご?</p></header>
<ul class="grid">${cards}</ul>
<a class="btn" href="../">自分のたまごを孵す(20問・約2分)</a>
<section class="card" id="aisho"><h2>相性表</h2>
<p class="small">数字は相性のめやす(%)。横にスクロールできます。実際の結果では、ここに0〜4%が足されます。</p>
<div class="scroll" tabindex="0" role="region" aria-label="16タイプの相性表"><table>
<thead><tr><td></td>${head}</tr></thead>
<tbody>
${rows}
</tbody></table></div>
<p class="legend"><span class="t4">85〜 最強コンビ</span><span class="t3">65〜 いい感じ</span><span class="t2">45〜 ふつう</span><span class="t1">〜44 水と油</span></p>
<p class="small">生き方(安定・冒険)と原動力(情熱・計算)が同じで、咲く時期と人づきあいが違うほど高くなります。</p></section>`;
return page({path:'types/',title:'全16タイプ一覧と相性表|ミライのたまご診断',desc:'ミライのたまご診断で生まれる16タイプの生き物の一覧と、16×16の相性表。タイプごとの性格・あるある・人生グラフも読めます。',main});
}

mkdirSync(join(ROOT,'docs/types'),{recursive:true});
writeFileSync(join(ROOT,'docs/types/index.html'),indexPage());
KEYS.forEach(key=>writeFileSync(join(ROOT,`docs/types/${T[key]}.html`),typePage(key)));
const urls=['','types/',...KEYS.map(key=>`types/${T[key]}.html`)];
writeFileSync(join(ROOT,'docs/sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`書き出し: types/index.html + ${KEYS.length} タイプ + sitemap.xml(${urls.length} URL)`);
