window.LIVE_TOOLS_VER="20270103015855";
/* ===== メンバー版：利用キーの確認（くるちゃむ配信ツール） ===== */
(function(){
  window.__ltMember=true;
  const PUB={"kty":"EC","x":"7_ySLAViSUlMCNmdl4WHp-22VSK_PDbhWGC4Xis9rpI","y":"PZtZZwIQLmSS41pWklFOL4BP-62CzWMlCno__Zwiaos","crv":"P-256"};
  const KEY="liveTools.license",SEEN="liveTools.license.seen";
  const stream=/[?&]stream=1/.test(location.search)||!!window.obsstudio;
  /* ===== 体験版（HPから「さわってみる」）：1分だけ。TikFinity・OBSにはつながらない ===== */
  const DEMO=/[?&]demo=1/.test(location.search)&&!stream&&!/[?&]lk=/.test(location.search);
  const HP_URL="https://claude.ai/artifact/3dg14YV6oeAokXJ7P2om4H",DEMO_SEC=60;
  if(DEMO){window.__ltDemo=true;const RWS=window.WebSocket;
    const W=function(u,p){if(/^wss?:\/\/(localhost|127\.|\[::1\]|0\.0\.0\.0)/i.test(String(u))){const f=new EventTarget();f.readyState=3;f.url=String(u);f.send=()=>{};f.close=()=>{};
        setTimeout(()=>{const e=new Event("error"),c=new Event("close");try{f.onerror&&f.onerror(e)}catch(x){}try{f.onclose&&f.onclose(c)}catch(x){}f.dispatchEvent(e);f.dispatchEvent(c)},80);return f}
      return p===undefined?new RWS(u):new RWS(u,p)};
    W.CONNECTING=0;W.OPEN=1;W.CLOSING=2;W.CLOSED=3;W.prototype=RWS.prototype;window.WebSocket=W}
  function demoRun(){const K="liveTools.demo."+location.pathname.split("/").pop();let st=0;try{st=+localStorage.getItem(K)||0}catch(e){}
    const now=Date.now();if(!(st&&now-st<DEMO_SEC*1000))st=now;try{localStorage.setItem(K,String(st))}catch(e){}
    const css=document.createElement("style");css.textContent=`#ltDemoBar{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:2147483646;display:flex;gap:10px;align-items:center;background:linear-gradient(180deg,#ffe48f,#d08f17);color:#2a1800;border-radius:999px;padding:8px 16px;font:800 14px/1.2 'Noto Sans JP',system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5);white-space:nowrap;max-width:96vw;overflow:hidden;text-overflow:ellipsis}
#ltDemoBar b{font-size:18px;min-width:3.2em;text-align:right}#ltDemoBar a{color:#2a1800}
#ltDemoMark{position:fixed;inset:0;z-index:2147483645;pointer-events:none;display:grid;place-items:center;overflow:hidden}
#ltDemoMark span{transform:rotate(-24deg);font:900 clamp(60px,14vw,200px)/1 'Noto Sans JP',system-ui,sans-serif;color:rgba(255,224,138,.13);letter-spacing:.1em;white-space:nowrap;text-shadow:0 0 2px rgba(0,0,0,.3)}
#ltDemoEnd{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(8,6,12,.94);color:#f4efe2;font:16px/1.7 'Noto Sans JP',system-ui,sans-serif;padding:20px;text-align:center}
#ltDemoEnd div{max-width:460px;background:#15111d;border:2px solid #e8bb4f;border-radius:18px;padding:24px}#ltDemoEnd b{display:block;font-size:22px;color:#ffe08a;margin-bottom:8px}`;document.head.appendChild(css);
    const bar=document.createElement("div");bar.id="ltDemoBar";bar.setAttribute("role","status");bar.innerHTML=`体験版　残り<b id="ltDemoT"></b>　配信では使えません（ギフト・TikFinityにはつながりません）`;
    const mk=document.createElement("div");mk.id="ltDemoMark";mk.innerHTML="<span>体験版</span>";document.body.append(mk,bar);
    const t=document.getElementById("ltDemoT");
    const tick=()=>{const left=Math.max(0,Math.ceil((st+DEMO_SEC*1000-Date.now())/1000));t.textContent=left+"秒";if(left<=0){clearInterval(iv);end()}};const iv=setInterval(tick,250);tick();
    function end(){try{localStorage.removeItem(K)}catch(e){}const e=document.createElement("div");e.id="ltDemoEnd";e.setAttribute("role","alertdialog");
      e.innerHTML=`<div><b>体験は1分までです</b><p>一度元の画面に戻ります。</p><p style="font-size:14px;color:#cbbf9f">配信で使うには、申し込みが必要です。</p></div>`;document.body.appendChild(e);
      document.querySelectorAll("audio,video").forEach(m=>{try{m.pause()}catch(x){}});
      setTimeout(()=>{try{if(window.opener){window.close()}}catch(x){}setTimeout(()=>{location.replace(HP_URL+"#tools")},400)},3000)}}
  const b64u=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((s.length+3)%4)),c=>c.charCodeAt(0));
  const day=t=>{const d=new Date(t);return `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()}`};
  async function check(k){
    k=String(k||"").replace(/[\s\u200b-\u200f\ufeff]+/g,"");
    const [p,s]=k.split(".");if(!p||!s)return{err:"キーの形がちがいます。届いたキーをそのまま貼り付けてください"};
    if(!window.crypto||!crypto.subtle)return{err:"このブラウザではキーを確認できません（Chromeで開いてください）"};
    let good=false,d=null;
    try{const pk=await crypto.subtle.importKey("jwk",PUB,{name:"ECDSA",namedCurve:"P-256"},false,["verify"]);
      good=await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},pk,b64u(s),new TextEncoder().encode(p));
      d=JSON.parse(new TextDecoder().decode(b64u(p)))}catch(e){good=false}
    if(!good||!d||!d.e)return{err:"このキーは使えません"};
    const now=Date.now();let seen=0;try{seen=+localStorage.getItem(SEEN)||0}catch(e){}
    if(now<seen-864e5)return{err:"パソコンの日付がずれています。日付を正しくしてから開き直してください",d};
    if(now>d.e)return{err:`このキーの期限が切れています（${day(d.e)}まで）。今月分のキーをもらってください`,d};
    try{localStorage.setItem(SEEN,String(Math.max(seen,now)))}catch(e){}
    return{ok:true,d}}
  function show(msg,canType){
    let el=document.getElementById("ltLock");
    if(!el){el=document.createElement("div");el.id="ltLock";
      el.style.cssText="position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(8,6,12,.96);color:#f4efe2;font:16px/1.6 'Noto Sans JP',system-ui,sans-serif;padding:20px";
      (document.body||document.documentElement).appendChild(el)}
    el.innerHTML="";const box=document.createElement("div");box.style.cssText="max-width:460px;width:100%;background:#15111d;border:1px solid #3d3550;border-radius:16px;padding:20px";
    const h=document.createElement("b");h.textContent="chamuchamu配信ツール（メンバー版）";h.style.cssText="display:block;font-size:18px;color:#ffe08a;margin-bottom:8px";box.append(h);
    const p=document.createElement("p");p.textContent=msg;p.style.margin="0 0 12px";box.append(p);
    if(canType){const ta=document.createElement("textarea");ta.placeholder="ここに利用キーを貼り付け";ta.style.cssText="width:100%;min-height:90px;border-radius:10px;border:1px solid #3d3550;background:#0c0a11;color:#fff;padding:10px;font:13px monospace";
      const b=document.createElement("button");b.type="button";b.textContent="キーを登録する";b.style.cssText="margin-top:10px;min-height:46px;width:100%;border:0;border-radius:12px;background:linear-gradient(180deg,#ffe08a,#c88a1c);color:#251600;font-weight:800;font-size:16px;cursor:pointer";
      const out=document.createElement("p");out.style.cssText="margin:8px 0 0;color:#ff9aa8;font-size:14px";
      b.onclick=async()=>{const r=await check(ta.value);if(r.ok){try{localStorage.setItem(KEY,ta.value.replace(/\s+/g,""))}catch(e){}location.reload()}else out.textContent=r.err};
      box.append(ta,b,out)}
    el.append(box)}
  function mark(d){ // small "licensed to" line on control pages: a copy shared with others shows whose it is
    if(stream)return;const m=document.createElement("div");m.textContent=`ライセンス：${d.n}（@${d.t}）・${day(d.e)}まで`;
    m.style.cssText="position:fixed;right:8px;bottom:6px;z-index:99999;font:11px system-ui;color:rgba(255,255,255,.45);pointer-events:none";document.body.appendChild(m)}

  /* ===== ダイヤの記録：このツールを使っている間に受け取ったギフトのダイヤを数える ===== */
  // くるちゃむの公開カギ（中身を開けられるのは、くるちゃむの管理画面だけ）
  const OWNER_DH={"kty": "EC", "crv": "P-256", "x": "-LAEB5s-2w-vC_zD9aIMrLrc-IwkVXl53_J53G8I61Y", "y": "QZDm6YnbDM_sF_LcP4UU7QcQCWlRbR8xh_-WFEkBtdU"},UPT="chamu2u_afc69ba8c4469f259ea2",DNT="chamu2d_4e66e861b121edd530dc";
  const DKEY="liveTools.dia.v1",SEENK="liveTools.dia.seen";
  const jst=()=>{const d=new Date(Date.now()+9*36e5);return{m:`${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}`,day:d.getUTCDate()}};
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
  let hk=null;async function hmac(str){if(!hk){const b=new Uint8Array(await sharedBits());const t=new TextEncoder().encode("rec");const u=new Uint8Array(b.length+t.length);u.set(b);u.set(t,b.length);hk=await crypto.subtle.importKey("raw",await crypto.subtle.digest("SHA-256",u),{name:"HMAC",hash:"SHA-256"},false,["sign"])}return hex(await crypto.subtle.sign("HMAC",hk,new TextEncoder().encode(str)))}
  const body=r=>JSON.stringify([r.id,r.m,r.d,r.g,(r.days||[]).join(","),r.t?1:0]);
  const prevMonth=()=>{const d=new Date(Date.now()+9*36e5);d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-1);return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}`};
  async function load(month){let all={};try{all=JSON.parse(localStorage.getItem(DKEY))||{}}catch(e){}
    const m=month||jst().m;let r=all[m];
    if(r){const ok=r.h===await hmac(body(r));if(!ok){r.t=1}}   // edited by hand → marked
    if(!r||r.id!==window.__ltLicId)r={id:window.__ltLicId,m,d:0,g:0,days:[],t:r&&r.id!==window.__ltLicId&&r.d?0:(r?r.t:0)};
    return{all,r}}
  let chain=Promise.resolve();
  function add(dia){chain=chain.then(async()=>{const {all,r}=await load();const {m,day}=jst();
    r.d+=dia;r.g+=1;if(!r.days.includes(day))r.days.push(day);r.h=await hmac(body(r));all[m]=r;
    try{localStorage.setItem(DKEY,JSON.stringify(all))}catch(e){}window.dispatchEvent(new CustomEvent("ltDia",{detail:r}))}).catch(()=>{})}
  function seen(key){// the same gift reaching several open tool pages counts once
    let a=[];try{a=JSON.parse(localStorage.getItem(SEENK))||[]}catch(e){}const now=Date.now();a=a.filter(x=>now-x[1]<6e5);
    if(a.some(x=>x[0]===key))return true;a.push([key,now]);if(a.length>400)a=a.slice(-400);try{localStorage.setItem(SEENK,JSON.stringify(a))}catch(e){}return false}
  const streak=new Map();
  function commit(uid,gid,cnt,per,stamp){const key=`${uid}|${gid}|${cnt}|${stamp}`;if(seen(key))return;const dia=per*cnt;if(dia>0)add(dia)}
  window.__ltCount=d=>{for(const it of(Array.isArray(d)?d:[d])){const ev=String(it.event||it.type||"").toLowerCase(),x=it.data||it;
      if(ev!=="gift"&&!(x&&x.giftName&&!ev))continue;
      const per=+(x.diamondCount||x.gift?.diamond_count||x.giftDetails?.diamondCount||0);if(!per)continue;
      const uid=String(x.uniqueId||x.userId||x.nickname||"?"),gid=String(x.giftId||x.giftName||x.gift?.name||"?"),cnt=Math.max(1,+(x.repeatCount||1));
      const stamp=String(x.groupId||x.msgId||Math.floor((+x.createTime||Date.now())/60000));
      const sk=uid+"|"+gid;
      if(+x.giftType===1&&!x.repeatEnd){const o=streak.get(sk);if(o)clearTimeout(o.t);
        streak.set(sk,{cnt,t:setTimeout(()=>{streak.delete(sk);commit(uid,gid,cnt,per,stamp)},5000)});continue}
      const o=streak.get(sk);if(o){clearTimeout(o.t);streak.delete(sk)}
      commit(uid,gid,cnt,per,stamp)}};
  /* the monthly report the member sends; only the admin page can check it */
  /* 報告：今月の数字＋利用キー（くるちゃむが本物か確かめる）を、くるちゃむにしか開けない形で */
  async function reportCode(month){const {r}=await load(month);const L=window.__ltLicD||{};
    return seal({k:"rep",p:{id:r.id,m:r.m,d:r.d,g:r.g,days:r.days.length,t:r.t?1:0,at:Date.now()},lk:window.__ltLK||"",n:L.n||"",tk:L.t||"",aid:myAid()})}
  const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  /* ===== くるちゃむの集計画面へ、今月のダイヤ数を自動で送る（ツール一覧を開いている間） =====
     中身は暗号化して送るので、途中の人には読めない。報告コードと同じ署名つき。 */
  let lastSent="",lastAt=0,pushT=0;
  async function pushNow(d,force){try{const {r}=await load();const sig=r.d+"|"+r.g;
      if(!force&&sig===lastSent&&Date.now()-lastAt<5*60e3)return;
      const ok=await sendRaw(await reportCode());pushSt(ok);if(ok){lastSent=sig;lastAt=Date.now()}}catch(e){lastErr=String(e&&e.message||e);pushSt(false)}}
  function startPush(d){const isHub=/(^|\/)(index\.html)?$/.test(location.pathname)||/index\.html$/i.test(location.pathname);if(!isHub&&!stream)return;   // the tool list, and every OBS/LIVE Studio page
    setTimeout(()=>pushNow(d,true),3000);setInterval(()=>pushNow(d,false),60e3);
    addEventListener("ltDia",()=>{clearTimeout(pushT);pushT=setTimeout(()=>pushNow(d,false),8000)})}
  function hubCard(){const isHub=/(^|\/)(index\.html)?$/.test(location.pathname)||/index\.html$/i.test(location.pathname);if(!isHub||stream)return;
    const c=document.createElement("section");c.id="ltDiaCard";c.style.cssText="max-width:1180px;margin:14px auto;padding:16px 18px;border:2px solid #e8bb4f;border-radius:16px;background:#1d1408;color:#f4efe2;font:15px/1.6 'Noto Sans JP',system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:14px;align-items:center";
    c.innerHTML=`<div style="flex:1 1 260px"><b style="color:#ffe08a;font-size:16px">今月ツールで受け取ったダイヤ</b><div id="ltDiaNum" style="font:900 34px/1.1 system-ui;color:#fff">…</div><div id="ltDiaSub" style="font-size:13px;color:#cbbf9f">OBSに入れて配信するだけで、ダイヤ数は自動で記録・送信されます</div></div>
      <div style="display:grid;gap:6px"><button id="ltStart" type="button" style="min-height:48px;padding:0 18px;border:0;border-radius:12px;background:#7ef0a8;color:#062a14;font-weight:900;font-size:15px;cursor:pointer">▶ 配信を始める</button><span id="ltRun" style="font-size:13px;color:#ff9aa8">まだ始めていません（ツールは動きません）</span><span id="ltConn" style="font-size:13px;color:#ff9aa8">TikFinity：未接続</span><span id="ltPush" style="font-size:13px;color:#cbbf9f">くるちゃむへの送信：準備中</span><button id="ltRepPrev" type="button" style="display:none;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:linear-gradient(180deg,#ffe08a,#c88a1c);color:#251600;font-weight:800;cursor:pointer">先月の報告コードをコピー</button><button id="ltRep" type="button" style="min-height:40px;padding:0 14px;border:1px solid #6a5420;border-radius:12px;background:transparent;color:#ffe08a;font-weight:700;cursor:pointer">今月の途中経過をコピー</button><span id="ltRepMsg" style="font-size:12px;color:#9ff0c0"></span></div>`;
    const main=document.querySelector("main")||document.body;main.parentNode.insertBefore(c,main);
    const show=r=>{$q("ltDiaNum").textContent=(r.d||0).toLocaleString("ja-JP")+" ダイヤ";$q("ltDiaSub").textContent=`ギフト${r.g||0}回・配信した日${(r.days||[]).length}日${r.t?"・記録が書き換えられています":""}（ダイヤ数は配信中に自動でくるちゃむに届きます）`};
    load().then(x=>show(x.r));addEventListener("ltDia",e=>show(e.detail));
    if((window.__ltLicD||{}).p!=="buy"){const L=window.__ltLicD||{},pmL=prevMonth(),joined=L.m&&L.m>=jst().m&&!L.prev;let paidPrev=null;try{paidPrev=JSON.parse(localStorage.getItem(PAIDK+pmL)||"null")}catch(e){}
      const box=document.createElement("div");box.id="ltPayCard";box.style.cssText="flex:1 1 100%";
      let hadPrev={};try{hadPrev=JSON.parse(localStorage.getItem(DKEY))||{}}catch(e){}
      if(hadPrev[pmL]&&hadPrev[pmL].id===(L.id||L.t)){box.innerHTML=payBox({m:pmL,id:L.id||L.t});payWire(box,{m:pmL,id:L.id||L.t},window.__ltLK)}
      else{const due=dueOf(jst().m,L.id||L.t);box.innerHTML=`<div style="font-size:13px;color:#cbbf9f">今月分の見込み：<b style="color:#fff">${due.total.toLocaleString("ja-JP")}円</b>（月額3,500円＋歩合${due.share.toLocaleString("ja-JP")}円）。来月1日〜5日にここに金額が出るので、払って「支払った」を押してください</div>`}
      c.appendChild(box)}
    const pm=prevMonth();let pall={};try{pall=JSON.parse(localStorage.getItem(DKEY))||{}}catch(e){}
    if(pall[pm]&&pall[pm].id===window.__ltLicId)$q("ltRepPrev").style.display="";
    $q("ltRepPrev").onclick=async()=>{const code=await reportCode(pm);try{await navigator.clipboard.writeText(code);$q("ltRepMsg").textContent="先月の報告コードをコピーしました。くるちゃむにDMで送ってください"}catch(e){prompt("この報告コードを送ってください",code)}};
    $q("ltRep").onclick=async()=>{const code=await reportCode();try{await navigator.clipboard.writeText(code);$q("ltRepMsg").textContent="コピーしました。くるちゃむにDMで送ってください"}catch(e){prompt("この報告コードを送ってください",code)}};
    // the hub listens to TikFinity itself, so gifts are counted whichever tools are open
    let ws=null,retry=0,live=false,dir=null,dirOk=false,started=false;
    const run=(t,c)=>{$q("ltRun").textContent=t;$q("ltRun").style.color=c||"#ff9aa8"};
    async function beat(){if(!started||!live)return;const t=Date.now();try{localStorage.setItem(HBK,String(t))}catch(e){}
      let fok=false,sok=false;
      if(dir&&dirOk){try{const lv=await dir.getDirectoryHandle("live",{create:true});const fh=await lv.getFileHandle(HBFILE+".js",{create:true});const w=await fh.createWritable();await w.write("window.__ltHB&&window.__ltHB("+JSON.stringify({t})+");");await w.close();fok=true}catch(e){}}
      // also tell チャムチャムサーバー (if it is running): works even when Windows does not let Chrome write into the folder
      try{const r=await fetch("http://localhost:8765/hb",{method:"POST",body:JSON.stringify({t})});sok=r.ok}catch(e){}
      run("配信中：OBSに入れたツールがギフトに反応します","#9ff0c0")}   // the tool list no longer has to reach the OBS pages
    setInterval(beat,3000);
    $q("ltStart").onclick=async()=>{started=true;run("配信中：OBSに入れたツールがギフトに反応します","#9ff0c0");$q("ltStart").textContent="✓ 配信中";beat();return;try{
      if(!dir)dir=await idbDir();
      if(dir&&(await dir.queryPermission({mode:"readwrite"}))!=="granted")dirOk=(await dir.requestPermission({mode:"readwrite"}))==="granted";else if(dir)dirOk=true;
      if(!dirOk){if(!window.showDirectoryPicker){run("このブラウザでは使えません。Chromeで開いてください");return}
        const h=await window.showDirectoryPicker({id:"haishin",mode:"readwrite",startIn:"desktop"});let ok=true;try{await h.getFileHandle("gifts.js")}catch(e){ok=false}
        if(!ok){run("このフォルダではありません。「chamuchamu配信ツール」フォルダを選んでください");return}dir=h;dirOk=true;await putDir(h)}
      started=true;run("配信中：OBSに入れたツールがギフトに反応します","#9ff0c0");$q("ltStart").textContent="✓ 配信中";beat()}catch(e){if(e&&e.name!=="AbortError")run("始められませんでした（"+(e.message||e)+"）")}};
    const conn=()=>{try{ws=new WebSocket("ws://localhost:21213/")}catch(e){return}
      ws.onopen=()=>{retry=0;live=true;$q("ltConn").textContent="TikFinity：接続中（数えています）";$q("ltConn").style.color="#9ff0c0"};
      ws.onmessage=()=>{};ws.onclose=()=>{live=false;$q("ltConn").textContent="TikFinity：未接続（TikFinityを起動してください）";$q("ltConn").style.color="#ff9aa8";setTimeout(conn,Math.min(15000,2000*++retry))}};conn()}

  /* ===== ツール一覧が開いていないとツールが動かない仕組み（閉じてダイヤを数えさせない対策） =====
     ツール一覧（index.html）が3秒ごとに「動いてる合図」を書く。Chromeの画面は localStorage、
     OBS・LIVE Studioの画面は live/_hb.js を読む。15秒合図がなければ、ギフトやコメントを受け取らない。 */
  const HBK="liveTools.hb",HBFILE="_hb";
  const isHub=/(^|\/)index\.html$/i.test(location.pathname)||/\/$/.test(location.pathname);
  window.__ltHBok=true;let lastHB=0;
  const fresh=t=>t&&Math.abs(Date.now()-t)<15000;
  function hbNote(show){if(isHub)return;let n=document.getElementById("ltHbNote");
    if(!show){if(n)n.remove();return}
    if(!n){n=document.createElement("div");n.id="ltHbNote";n.style.cssText=stream?"position:fixed;left:8px;bottom:8px;z-index:2147483646;background:rgba(0,0,0,.75);color:#ffe08a;border-radius:8px;padding:4px 10px;font:12px system-ui":"position:fixed;left:50%;top:44px;transform:translateX(-50%);z-index:2147483646;background:#5a1020;color:#fff;border:2px solid #ff9aa8;border-radius:12px;padding:10px 16px;font:700 14px system-ui;max-width:92vw;text-align:center";
      n.textContent=stream?"ツール一覧が開いていません（chamuchamu配信ツール）":"ツールを使うには、ツール一覧（index.html）を開いて「配信を始める」を押してください。開いている間だけ動きます。";
      (document.body||document.documentElement).appendChild(n)}}
  function hbLoop(){
    window.__ltHBok=true;return;   // 2026-12: the OBS/LIVE Studio pages now count and report the diamonds themselves, so the tool list no longer has to stay open
    if(isHub)return;
    if(stream&&location.protocol!=="https:"){window.__ltHB=o=>{if(o&&o.t)lastHB=o.t};let el=null;
      let el2=null;
      const poll=()=>{if(el)el.remove();el=document.createElement("script");el.src="live/"+HBFILE+".js?"+Date.now();el.onerror=()=>{};document.head.appendChild(el);
        if(el2)el2.remove();el2=document.createElement("script");el2.src="http://localhost:8765/hb.js?"+Date.now();el2.onerror=()=>{};document.head.appendChild(el2)};poll();setInterval(poll,3000)}
    const check=()=>{let t=lastHB;if(!stream){try{t=+localStorage.getItem(HBK)||0}catch(e){}}const ok=fresh(t);window.__ltHBok=ok;hbNote(window.__ltLicOK&&!ok)};
    setTimeout(()=>{check();setInterval(check,2000)},stream?3500:300)}
  const idbDir=()=>new Promise(res=>{try{const q=indexedDB.open("liveTools.dir",1);q.onupgradeneeded=()=>q.result.createObjectStore("h");q.onsuccess=()=>{const g=q.result.transaction("h").objectStore("h").get("dir");g.onsuccess=()=>res(g.result||null);g.onerror=()=>res(null)};q.onerror=()=>res(null)}catch(e){res(null)}});
  const putDir=h=>new Promise(res=>{try{const q=indexedDB.open("liveTools.dir",1);q.onupgradeneeded=()=>q.result.createObjectStore("h");q.onsuccess=()=>{const t=q.result.transaction("h","readwrite");t.objectStore("h").put(h,"dir");t.oncomplete=res;t.onerror=res};q.onerror=res}catch(e){res()}});
  const $q=id=>document.getElementById(id);
  /* ===== ntfy.sh を使った自動のやりとり（中身は暗号化） =====
     UP：メンバー → くるちゃむ（申し込み・ダイヤ数）　DOWN：くるちゃむ → メンバー（利用キー） */
  const UP="https://ntfy.sh/"+UPT,DOWN="https://ntfy.sh/"+DNT;
  const isHubPage=()=>/(^|\/)(index\.html)?$/i.test(location.pathname)||/index\.html$/i.test(location.pathname);
  /* このブラウザ専用のカギ（初めて開いたときに作る）＋くるちゃむの公開カギ → 2人だけが開ける合いカギ */
  const b64=u8=>{let s="";for(const x of new Uint8Array(u8))s+=String.fromCharCode(x);return btoa(s)},unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  let dh=null;async function myDH(){if(dh)return dh;let j=null;try{j=JSON.parse(localStorage.getItem("liveTools.dh")||"null")}catch(e){}
    let priv,pub;if(j&&j.d){priv=await crypto.subtle.importKey("jwk",j,{name:"ECDH",namedCurve:"P-256"},false,["deriveKey","deriveBits"]);pub={kty:j.kty,crv:j.crv,x:j.x,y:j.y}}
    else{const k=await crypto.subtle.generateKey({name:"ECDH",namedCurve:"P-256"},true,["deriveKey","deriveBits"]);const pj=await crypto.subtle.exportKey("jwk",k.privateKey);try{localStorage.setItem("liveTools.dh",JSON.stringify(pj))}catch(e){}priv=k.privateKey;pub={kty:pj.kty,crv:pj.crv,x:pj.x,y:pj.y}}
    const op=await crypto.subtle.importKey("jwk",OWNER_DH,{name:"ECDH",namedCurve:"P-256"},false,[]);
    const bits=await crypto.subtle.deriveBits({name:"ECDH",public:op},priv,256);
    const aes=await crypto.subtle.importKey("raw",await crypto.subtle.digest("SHA-256",bits),"AES-GCM",false,["encrypt","decrypt"]);
    const to=b64(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(pub.x+pub.y))).slice(0,16);
    return dh={pub,bits,aes,to}}
  async function sharedBits(){return (await myDH()).bits}
  async function seal(o){const k=await myDH();const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},k.aes,new TextEncoder().encode(JSON.stringify(o)));
    return "C2."+btoa(JSON.stringify({x:k.pub.x,y:k.pub.y,iv:b64(iv),ct:b64(ct)}))}
  // messages for me: from kuruchamu (addressed to my key), or my own that I sent
  async function unseal(m){if(!m||!m.startsWith("C2."))return null;try{const e=JSON.parse(atob(m.slice(3)));const k=await myDH();
    if(!(e.to===k.to||(e.x===k.pub.x&&e.y===k.pub.y)))return null;
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(e.iv)},k.aes,unb64(e.ct))))}catch(e){return null}}
  let lastErr="";
  // 1) normal POST  2) if the browser blocks it, the same message as a plain GET link (ntfy's /publish?message=) that needs no permission from the server
  async function sendUp(o){return sendRaw(await seal(o))}
  async function sendRaw(msg){
    try{const r=await fetch(UP,{method:"POST",body:msg});if(r.ok){lastErr="";return true}lastErr="サーバーの返事 "+r.status}catch(e){lastErr=String(e&&e.message||e)}
    try{await fetch(UP+"/publish?message="+encodeURIComponent(msg),{mode:"no-cors",cache:"no-store"});lastErr="";return true}catch(e){lastErr+=" / "+String(e&&e.message||e)}
    try{await new Promise((res,rej)=>{const im=new Image();im.onload=im.onerror=()=>res();setTimeout(res,4000);im.src=UP+"/publish?message="+encodeURIComponent(msg)+"&_="+Date.now()})}catch(e){}
    return false}
  function pushSt(ok){const el=document.getElementById("ltPush");if(!el)return;const d=new Date();const hm=`${d.getHours()}:${String(d.getMinutes()).padStart(2,"0")}`;
    el.textContent=ok?`くるちゃむへの送信：✓ ${hm} に送りました`:`くるちゃむへの送信：✗ 送れていません（${lastErr||"不明"}）`;el.style.color=ok?"#9ff0c0":"#ff9aa8"}
  async function readDown(){const out=[];try{const r=await fetch(DOWN+"/json?poll=1&since=12h",{cache:"no-store"});if(!r.ok)return out;
    for(const line of (await r.text()).split("\n")){if(!line.trim())continue;let j;try{j=JSON.parse(line)}catch(e){continue}if(j.event!=="message")continue;const o=await unseal(j.message);if(o)out.push(o)}}catch(e){}return out}
  const AIDK="liveTools.aid",APPK="liveTools.app";
  const myAid=()=>{let a="";try{a=localStorage.getItem(AIDK)||""}catch(e){}if(!a){a=Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{localStorage.setItem(AIDK,a)}catch(e){}}return a};
  /* 新しい利用キーが届いていないか見る（申し込みの承認・毎月の更新）。届いたら自動で登録 */
  let syncing=false;const PAYK="liveTools.pay",BILLK="liveTools.bill",PREK="liveTools.pre.";
  const getBill=()=>{try{return JSON.parse(localStorage.getItem(BILLK)||"null")}catch(e){return null}};
  async function keySync(cur){if(syncing)return;syncing=true;try{
      const id=cur&&(cur.id||cur.t),aid=myAid();let best=null;
      for(const o of await readDown()){if(o.k==="bill"&&o.m&&!window.__ltLicOK){try{if(o.pay)localStorage.setItem(PAYK,JSON.stringify(o.pay));const old=JSON.parse(localStorage.getItem(BILLK)||"null");if(!old||old.at<o.at)localStorage.setItem(BILLK,JSON.stringify({m:o.m,amt:+o.amt||3500,at:+o.at||Date.now()}))}catch(e){}continue}
        if(o.k!=="key"||!o.key)continue;if(o.pay)try{localStorage.setItem(PAYK,JSON.stringify(o.pay))}catch(e){}   // only messages addressed to this browser's key can be opened at all
        const x=await check(o.key);if(x.ok&&(!best||x.d.e>best.d.e))best={...x,key:o.key}}
      if(best&&(!cur||best.d.e>cur.e||!window.__ltLicOK)){
        try{localStorage.setItem(KEY,best.key);localStorage.removeItem(BILLK)}catch(e){}
        if(!window.__ltLicOK){location.reload();return}
        // the key in use runs out soon: switch to the new one when it does
        const left=cur.e-Date.now();if(left<864e5)setTimeout(()=>location.reload(),Math.max(1000,left+1000))}
    }finally{syncing=false}}
  setInterval(()=>{if(window.__ltLicOK||isHubPage())keySync(window.__ltLicD||null)},30*60e3);

  const css=`#ltWiz{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(8,6,12,.97);color:#f4efe2;font:16px/1.6 'Noto Sans JP',system-ui,sans-serif;padding:16px;overflow:auto}
#ltWiz .bx{max-width:520px;width:100%;background:#15111d;border:1px solid #3d3550;border-radius:18px;padding:22px}
#ltWiz .st{font-size:13px;color:#cbbf9f;margin:0 0 4px}#ltWiz h2{margin:0 0 10px;font-size:22px;color:#ffe08a}
#ltWiz p{margin:0 0 12px}#ltWiz label{display:block;font-size:13px;color:#cbbf9f;margin:10px 0 4px}
#ltWiz input[type=text],#ltWiz select,#ltWiz textarea{width:100%;min-height:46px;border-radius:10px;border:1px solid #3d3550;background:#0c0a11;color:#fff;padding:8px 10px;font:16px system-ui}
#ltWiz textarea{min-height:70px}#ltWiz .ck{display:flex;gap:8px;align-items:flex-start;font-size:14px;color:#f4efe2;margin:10px 0 0}#ltWiz .ck input{width:20px;height:20px;flex:none;margin-top:2px}
#ltWiz .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}#ltWiz button{min-height:50px;padding:0 20px;border-radius:12px;border:0;font:800 16px system-ui;cursor:pointer}
#ltWiz .go{flex:1;background:linear-gradient(180deg,#ffe08a,#c88a1c);color:#251600}#ltWiz .sub{background:#2a2338;color:#f4efe2}
#ltWiz .er{color:#ff9aa8;font-size:14px;min-height:1em;margin:8px 0 0}#ltWiz .ok{color:#7ef0a8}#ltWiz .big{font-size:40px;text-align:center;margin:6px 0}
#ltWiz .dots{display:flex;gap:6px;margin:0 0 12px}#ltWiz .dots i{flex:1;height:5px;border-radius:9px;background:#3d3550}#ltWiz .dots i.on{background:#ffe08a}
#ltWiz code{display:block;background:#0c0a11;border:1px dashed #6b5a2a;border-radius:10px;padding:8px;font-size:12px;word-break:break-all;margin:6px 0}`;
  function wizBox(){let el=document.getElementById("ltWiz");if(!el){const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);el=document.createElement("div");el.id="ltWiz";document.body.appendChild(el)}return el}
  const escH=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const dots=(n,i)=>`<div class="dots">${Array.from({length:n},(_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>`;
  /* 申し込み → 承認待ち（キーが届くと自動で使えるようになる） */
  /* ===== 毎月の支払い：金額は自動で計算、払ったら「支払った」を押すだけ ===== */
  const PAIDK="liveTools.paid.";
  function dueOf(month,id){let all={};try{all=JSON.parse(localStorage.getItem(DKEY))||{}}catch(e){}const r=all[month];const d=r&&(!id||r.id===id)?+r.d||0:0;const share=Math.floor(d*.6*.2);let pre=false;try{pre=!!localStorage.getItem(PREK+month)}catch(e){}return{d,share,pre,total:(pre?0:3500)+share}}
  function payBox(L){if(!L||!L.m)return"";const due=L.first?{d:0,share:0,total:L.amt}:dueOf(L.m,L.id||L.t);let p={};try{p=JSON.parse(localStorage.getItem(PAYK))||{}}catch(e){}let done=null;try{done=JSON.parse(localStorage.getItem(PAIDK+(L.first?"first":L.m))||"null")}catch(e){}
    const mm=L.m.replace("-","年")+"月";
    return`<div style="border:2px solid #e8bb4f;border-radius:14px;padding:12px;margin:10px 0;background:#1d1408"><b style="color:#ffe08a">${L.first?"初月分のお支払い（先払い）":mm+"分のお支払い"}</b>
      <div style="font:900 30px/1.2 system-ui;color:#fff">${due.total.toLocaleString("ja-JP")}円</div><div style="font-size:13px;color:#cbbf9f">${L.first?"今月の月額です。歩合（配信収益の20%）は来月はじめに請求されます":due.pre?"月額は先払い済み。歩合"+due.share.toLocaleString("ja-JP")+"円":"月額3,500円＋歩合"+due.share.toLocaleString("ja-JP")+"円"}${L.first?"":"（"+due.d.toLocaleString("ja-JP")+"ダイヤ×0.6×20%）"}</div>
      ${p.bank?`<p style="margin:8px 0 0;font-size:14px;white-space:pre-wrap"><b>銀行振込</b>
${escH(p.bank)}</p>`:""}${p.paypay?`<p style="margin:6px 0 0;font-size:14px"><b>PayPay</b>：${escH(p.paypay)}</p>`:""}
      ${!p.bank&&!p.paypay?`<p style="margin:8px 0 0;font-size:14px;color:#cbbf9f">振込先は、くるちゃむのTikTok（@kuruchamu0001）のDMで聞いてください</p>`:""}
      ${done?`<p style="margin:8px 0 0;color:#9ff0c0;font-weight:700">支払いを報告しました（${new Date(done.at).toLocaleDateString("ja-JP")}）。くるちゃむが入金を確かめると、次の月のキーが自動で届いて使えるようになります</p>`:
      `<label style="display:block;font-size:13px;color:#cbbf9f;margin:10px 0 4px" for="ltPayName">振込・送金したときの名前</label><input id="ltPayName" type="text" style="width:100%;min-height:44px;border-radius:10px;border:1px solid #3d3550;background:#0c0a11;color:#fff;padding:0 10px;font:16px system-ui">
      <button id="ltPayDone" type="button" style="margin-top:10px;min-height:48px;width:100%;border:0;border-radius:12px;background:linear-gradient(180deg,#ffe08a,#c88a1c);color:#251600;font-weight:900;font-size:16px;cursor:pointer">払ったら押す：支払った</button><p id="ltPayMsg" style="margin:6px 0 0;font-size:13px;color:#ff9aa8"></p>`}</div>`}
  function payWire(root,L,lk){const b=root.querySelector("#ltPayDone");if(!b||!L)return;b.onclick=async()=>{const name=root.querySelector("#ltPayName").value.trim();if(!name){root.querySelector("#ltPayMsg").textContent="振込・送金したときの名前を入れてください";return}
      b.disabled=true;b.textContent="送っています…";const due=dueOf(L.m,L.id||L.t);
      const due2=L.first?{total:L.amt,d:0}:due;const ok=await sendUp(L.first?{k:"pay",first:1,m:L.m,amt:L.amt,d:0,name,lk:"",aid:myAid(),at:Date.now()}:{k:"pay",m:L.m,amt:due2.total,d:due2.d,name,lk:lk||window.__ltLK||"",aid:myAid(),at:Date.now()});
      if(!ok){b.disabled=false;b.textContent="払ったら押す：支払った";root.querySelector("#ltPayMsg").textContent="送れませんでした。インターネットを確かめて、もう一度押してください";return}
      try{localStorage.setItem(PAIDK+(L.first?"first":L.m),JSON.stringify({at:Date.now(),name}));if(L.first)localStorage.setItem(PREK+L.m,"1")}catch(e){}
      root.querySelector("#ltPayMsg").style.color="#9ff0c0";root.querySelector("#ltPayMsg").textContent="報告しました。くるちゃむが入金を確かめると、自動で使えるようになります";b.textContent="報告しました"}}
  function wizard(bad){const el=wizBox();let app=null;try{app=JSON.parse(localStorage.getItem(APPK)||"null")}catch(e){}
    if(bad&&bad.d){wait(true);return}   // had a key that ran out: wait for the new month's key
    if(app)wait(false);else form();
    function form(){el.innerHTML=`<div class="bx">${dots(2,0)}<p class="st">ステップ 1 / 2</p><h2>申し込み</h2><p>入力して「送る」を押すと、くるちゃむに届きます。プランを選んで、先に代金を払ってから送ってください。くるちゃむが入金を確かめると、この画面のまま自動で使えるようになります。</p>
      <div role="radiogroup" aria-label="プラン" style="display:grid;gap:8px;margin:0 0 10px">
        <label class="ck" style="border:1px solid #3d3550;border-radius:12px;padding:10px;margin:0"><input type="radio" name="wPl" value="month"${/[?&]plan=buy/.test(location.search)?"":" checked"}><span><b>月額プラン</b>：月額3,500円＋配信収益の20%。最初に初月分3,500円を払い、2ヶ月目からは毎月はじめに画面に出る金額を払います</span></label>
        <label class="ck" style="border:1px solid #3d3550;border-radius:12px;padding:10px;margin:0"><input type="radio" name="wPl" value="buy"${/[?&]plan=buy/.test(location.search)?" checked":""}><span><b>買い切りプラン</b>：38,999円を1回払うだけ。毎月の支払いも歩合もなし</span></label></div>
      ${(()=>{let p={};try{p=JSON.parse(localStorage.getItem(PAYK))||{}}catch(e){}const pp=p.paypay||"darumadaruma";return`<div style="border:2px solid #e8bb4f;border-radius:14px;padding:12px;margin:0 0 6px;background:#1d1408"><b style="color:#ffe08a" id="wPayH">初月分のお支払い（先払い）</b><div style="font:900 30px/1.2 system-ui;color:#fff" id="wPayAmt">3,500円</div>
      <p style="margin:6px 0 0;font-size:14px"><b>PayPay</b>：${escH(pp)}</p>${p.bank?`<p style="margin:6px 0 0;font-size:14px;white-space:pre-wrap"><b>銀行振込</b>
${escH(p.bank)}</p>`:""}<p style="margin:6px 0 0;font-size:13px;color:#cbbf9f" id="wPayNote">歩合（配信収益の20%）は来月はじめにツールの画面で請求されます</p></div>`})()}
      <label for="wN">お名前（配信者名）</label><input id="wN" type="text" autocomplete="nickname">
      <label for="wT">TikTok ID（@のあと）</label><input id="wT" type="text" placeholder="例：kuruchamu0001" autocomplete="off">
      <label for="wA">事務所</label><select id="wA"><option value="">選んでください</option><option>くるちゃむの事務所に所属している</option><option>ほかの事務所に所属している</option><option>事務所には入っていない</option></select>
      <label for="wS">使う配信ソフト</label><select id="wS"><option>OBS</option><option>TikTok LIVE Studio</option><option>両方</option></select>
      <label for="wP">PayPay・振込で払ったときの名前</label><input id="wP" type="text" autocomplete="off">
      <label for="wM">ひとこと（なくてもOK）</label><textarea id="wM"></textarea>
      <label class="ck"><input id="wY" type="checkbox"><span id="wYt">初月分3,500円を払いました</span></label>
      <label class="ck"><input id="wR" type="checkbox">選んだプランの料金と利用規約に同意します</label>
      <label class="ck"><input id="wG" type="checkbox">18歳以上です／または18歳未満で、保護者の同意をもらっています</label>
      <p class="er" id="wE"></p><div class="row"><button class="go" id="wGo" type="button">送る</button></div>
      <div class="row"><button class="sub" id="wHave" type="button">利用キーを持っている</button></div></div>`;
      el.querySelector("#wHave").onclick=paste;
      const plan=()=>(el.querySelector("input[name=wPl]:checked")||{}).value==="buy"?"buy":"month";
      el.querySelectorAll("input[name=wPl]").forEach(r=>r.onchange=()=>{const b=plan()==="buy";el.querySelector("#wPayH").textContent=b?"買い切りプランのお支払い":"初月分のお支払い（先払い）";el.querySelector("#wPayAmt").textContent=b?"38,999円":"3,500円";
        el.querySelector("#wPayNote").textContent=b?"1回払えばずっと使えます。毎月の支払い・歩合はありません":"歩合（配信収益の20%）は来月はじめにツールの画面で請求されます";el.querySelector("#wYt").textContent=b?"38,999円を払いました":"初月分3,500円を払いました"});{const r0=el.querySelector("input[name=wPl]:checked");if(r0&&r0.value==="buy")r0.onchange()}
      el.querySelector("#wGo").onclick=async()=>{const v=i=>el.querySelector(i).value.trim();const name=v("#wN"),tt=v("#wT").replace(/^@/,""),ag=v("#wA");
        const er=!name?"お名前を入れてください":!/^[A-Za-z0-9_.]{2,24}$/.test(tt)?"TikTok IDを英数字で入れてください":!ag?"事務所を選んでください":!v("#wP")?"払ったときの名前を入れてください":!el.querySelector("#wY").checked?"代金を払ってから送ってください":!el.querySelector("#wR").checked?"料金と利用のきまりへの同意が必要です":!el.querySelector("#wG").checked?"年齢の確認にチェックしてください":"";
        el.querySelector("#wE").textContent=er;if(er)return;const b=el.querySelector("#wGo");b.disabled=true;b.textContent="送っています…";
        const a={aid:myAid(),name,tiktok:tt,agency:ag,soft:v("#wS"),msg:v("#wM").slice(0,300),plan:plan(),payName:v("#wP").slice(0,40),payAmt:plan()==="buy"?38999:3500,at:Date.now()};
        if(!(await sendUp({k:"app",app:a}))){b.disabled=false;b.textContent="送る";el.querySelector("#wE").textContent="送れませんでした。インターネットにつながっているか確かめて、もう一度押してください";return}
        try{localStorage.setItem(APPK,JSON.stringify(a));if(a.plan!=="buy")localStorage.setItem(PREK+jst().m,"1")}catch(e){}wait(false)}}
    function wait(renew){let a=app;try{a=JSON.parse(localStorage.getItem(APPK)||"null")||a}catch(e){}const bill=renew?null:getBill();el.dataset.bill=bill?"1":"";
      el.innerHTML=`<div class="bx">${dots(2,1)}<p class="st">ステップ 2 / 2</p><h2>${renew?"先月分の支払いをお願いします":bill?"承認されました！初月分を払ってください":"確認を待っています"}</h2>
      <div class="big">${bill?"🎉":"⏳"}</div><p>${renew?"先月分の支払いがまだのため止まっています。下の金額を払って「支払った」を押すと、くるちゃむが入金を確かめたあと、自動でまた使えるようになります。":bill?"下の金額を払って「支払った」を押してください。くるちゃむが入金を確かめると、この画面が自動で切り替わって使えるようになります。":"申し込みと支払いの報告を受け付けました。くるちゃむが入金を確かめると、この画面が自動で切り替わって使えるようになります。"}</p>${renew?payBox(bad&&bad.d):bill?payBox({m:bill.m,first:true,amt:bill.amt}):""}
      <p style="font-size:14px;color:#cbbf9f">この画面は開いたままでも、閉じてもOKです。閉じた場合は、あとで「★まずここを開く」を開き直してください。</p>
      ${a&&!renew?`<p style="font-size:13px;color:#cbbf9f">申し込んだ内容：${escH(a.name)}（@${escH(a.tiktok)}）</p>`:""}
      <p class="er ok" id="wSt">確認中…</p><div class="row">${renew||bill?"":`<button class="sub" id="wRe" type="button">入力しなおす</button>`}<button class="sub" id="wHave" type="button">利用キーを持っている</button></div>
      ${a&&!renew&&!bill?`<div class="row"><button class="sub" id="wCode" type="button" style="min-height:40px;font-size:13px">半日たっても変わらないとき：申し込みコードをコピー</button></div><p class="er" id="wCodeSt" style="color:#cbbf9f"></p>`:""}</div>`;
      el.querySelector("#wHave").onclick=paste;if(renew)payWire(el,bad&&bad.d,window.__ltLKstored||"");else if(bill)payWire(el,{m:bill.m,first:true,amt:bill.amt},"");
      const wc=el.querySelector("#wCode");if(wc)wc.onclick=async()=>{const code=await seal({k:"app",app:a});let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch(e){}
        el.querySelector("#wCodeSt").textContent=ok?"コピーしました。くるちゃむにTikTokのDMで送ってください。承認されたら利用キーが届くので「利用キーを持っている」から貼ってください":"コピーできませんでした";
        if(!ok){const t=document.createElement("textarea");t.value=code;t.style.cssText="width:100%;min-height:70px;margin-top:6px";wc.after(t);t.select()}};
      const re=el.querySelector("#wRe");if(re)re.onclick=()=>{try{localStorage.removeItem(APPK)}catch(e){}app=null;form()};
      const tick=async()=>{const s=el.querySelector("#wSt");if(!s)return;await keySync(bad&&bad.d||null);if(!renew&&!el.dataset.bill&&getBill()){clearInterval(t1);el.dispatchEvent(new Event("ltgone"));wait(false);return}const d=new Date();s.textContent=`まだです（${d.getHours()}:${String(d.getMinutes()).padStart(2,"0")} に確認）`};
      tick();const t1=setInterval(tick,20000);
      // send the application again now and then, in case it was missed
      if(a&&!renew&&!bill&&!window.__ltAgain){window.__ltAgain=1;const again=()=>sendUp({k:"app",app:{...a,again:Date.now()}});setTimeout(again,3000);setInterval(again,10*60e3)}
      el.addEventListener("ltgone",()=>clearInterval(t1),{once:true})}
    function paste(){el.innerHTML=`<div class="bx"><h2>利用キーを貼る</h2><p>くるちゃむから届いた利用キーを貼り付けてください。</p><textarea id="wK" placeholder="ここに利用キー"></textarea><p class="er" id="wE"></p>
      <div class="row"><button class="go" id="wOk" type="button">登録する</button><button class="sub" id="wBack" type="button">戻る</button></div></div>`;
      el.querySelector("#wBack").onclick=()=>{app?wait(false):form()};
      el.querySelector("#wOk").onclick=async()=>{const k=el.querySelector("#wK").value.replace(/\s+/g,"");const r=await check(k);if(!r.ok){el.querySelector("#wE").textContent=r.err;return}try{localStorage.setItem(KEY,k)}catch(e){}location.reload()}}}
  /* キーが使えるようになった最初の1回：はじめの準備を1つずつ */
  function setupWizard(){const el=wizBox();let i=0;
    const S=[
      ["承認されました！","🎉","これでツールが使えます。配信で使えるようになるまで、あと3つだけ準備します。","はじめる"],
      ["TikFinityを入れましたか？","①",`ギフトやコメントを受け取るアプリです（無料）。まだの人は、下のボタンからダウンロードして入れてください。<br><a href="https://tikfinity.zerody.one/" target="_blank" rel="noopener" style="color:#ffe08a">TikFinityのページを開く</a>`,"入れた・次へ"],
      ["TikFinityを開いて、TikTokにログインしましたか？","②",`<span id="wTf">TikFinityとのつながりを確認しています…</span>`,"できた・次へ"],
      ["OBSに入れましょう","③","この画面のあと、下の「OBS・LIVE Studioに入れる」で使うツールの「OBS用」を押してコピー → OBSの「ソース」の＋ →「ブラウザ」→ URLに貼る → 幅1080・高さ1920 →「OK」。","わかった・次へ"],
      ["準備完了！","✅","あとはTikFinityを開いて配信するだけで、ギフトで動きます。この画面は閉じてもOKです。","とじる"]];
    let tf=null;
    const draw=()=>{const [h,ic,t,btn]=S[i];el.innerHTML=`<div class="bx">${dots(S.length,i)}<h2>${h}</h2><div class="big">${ic}</div><p>${t}</p><div class="row"><button class="go" id="wNx" type="button">${btn}</button>${i>0&&i<S.length-1?`<button class="sub" id="wBk" type="button">戻る</button>`:""}</div>${i<S.length-1?`<div class="row"><button class="sub" id="wSk" type="button" style="min-height:40px;font-size:13px">あとでやる</button></div>`:""}</div>`;
      el.querySelector("#wNx").onclick=()=>{if(i<S.length-1){i++;draw()}else finish()};const bk=el.querySelector("#wBk");if(bk)bk.onclick=()=>{i--;draw()};const sk=el.querySelector("#wSk");if(sk)sk.onclick=finish;
      if(i===2){try{tf&&tf.close()}catch(e){}try{tf=new WebSocket("ws://localhost:21213/");const w=()=>el.querySelector("#wTf");tf.onopen=()=>{const x=w();if(x){x.innerHTML="<b style='color:#7ef0a8'>✓ TikFinityとつながりました</b>"}};tf.onerror=()=>{const x=w();if(x)x.innerHTML="まだつながっていません。TikFinityを開いて、TikTokのIDでログインしてください（つながると自動でここが変わります）";setTimeout(()=>{if(i===2)draw()},4000)}}catch(e){}}};
    const finish=()=>{try{tf&&tf.close()}catch(e){}try{localStorage.setItem("liveTools.setupDone","1")}catch(e){}el.remove();const o=document.getElementById("obsBox");if(o&&i>=3){o.open=true;o.scrollIntoView({behavior:"smooth"})}};
    draw()}
  window.__ltSetup=setupWizard;
  /* ===== くるちゃむに届いているか確認する。届かないときはギフトを受け取らない（数えずに使えないように） ===== */
  let reachAt=0;
  async function readUpMine(since){const aid=myAid();try{const r=await fetch(UP+"/json?poll=1&since="+Math.floor(since/1000),{cache:"no-store"});if(!r.ok)return false;
      for(const line of (await r.text()).split("\n")){if(!line.trim())continue;let j;try{j=JSON.parse(line)}catch(e){continue}if(j.event!=="message")continue;const o=await unseal(j.message);if(o&&o.aid===aid)return true}}catch(e){}return false}
  function gateNote(on){let n=document.getElementById("ltGate");if(!on){if(n)n.remove();return}
    if(!n){n=document.createElement("div");n.id="ltGate";n.style.cssText=stream?"position:fixed;left:8px;bottom:8px;z-index:2147483646;background:rgba(90,16,32,.92);color:#fff;border-radius:8px;padding:6px 12px;font:13px system-ui":"position:fixed;left:50%;top:44px;transform:translateX(-50%);z-index:2147483646;background:#5a1020;color:#fff;border:2px solid #ff9aa8;border-radius:12px;padding:10px 14px;font:14px system-ui;max-width:92vw";
      n.textContent="くるちゃむにダイヤ数が届いていないため、ギフトに反応しません（インターネットを確認してください）";(document.body||document.documentElement).appendChild(n)}}
  async function verifyReach(d){const t0=Date.now()-60e3;await pushNow(d,true);
    for(let i=0;i<6;i++){await new Promise(r=>setTimeout(r,5000));if(await readUpMine(t0)){reachAt=Date.now();break}}
    const ok=Date.now()-reachAt<20*60e3;window.__ltHBok=ok;gateNote(!ok);pushSt(ok)}
  function startGate(d){window.__ltHBok=true;verifyReach(d);setInterval(()=>verifyReach(d),5*60e3)}
  window.__ltLicOK=false;
  window.__ltLicReady=(async()=>{
    const m=location.search.match(/[?&]lk=([A-Za-z0-9_\-.]+)/);let stored="";try{stored=localStorage.getItem(KEY)||""}catch(e){}
    const cands=[m&&m[1],stored].filter((x,i,a)=>x&&a.indexOf(x)===i);
    const go=()=>new Promise(r=>document.body?r():addEventListener("DOMContentLoaded",r,{once:true}));
    if(DEMO){await go();window.__ltLicOK=true;window.__ltHBok=true;window.__ltLicD={n:"体験版",t:"demo",id:"demo",e:Date.now()+DEMO_SEC*1000};demoRun();return true}
    if(!cands.length){await go();if(isHubPage()&&!stream){keySync(null);wizard(null);return false}
      show(stream?"利用キーが登録されていません。ツールの画面でリンクを作り直してください":"ツール一覧（★まずここを開く）から始めてください。",false);return false}
    let r=null,k="";for(const c of cands){const x=await check(c);if(!r||(x.ok&&(!r.ok||x.d.e>r.d.e))){r=x;k=c}}
    await go();
    if(!r.ok){window.__ltLKstored=k;keySync(r.d||null);if(isHubPage()&&!stream){wizard(r);return false}show(r.err,!stream);return false}
    // a newer valid key from a link replaces an older one; an invalid one never overwrites a good one
    try{if(k!==stored){const old=stored?await check(stored):null;if(!old||!old.ok||(r.d.e>=old.d.e))localStorage.setItem(KEY,k)}}catch(e){}
    window.__ltLicOK=true;window.__ltLicD=r.d;window.__ltLK=k;window.__ltLicId=r.d.id||r.d.t;mark(r.d);hubCard();startPush(r.d);hbLoop();keySync(r.d);if(r.d.p!=="buy")startGate(r.d);
    if(isHubPage()&&!stream){let done=false;try{done=localStorage.getItem("liveTools.setupDone")==="1"}catch(e){}if(!done)setupWizard()}
    if(!stream&&r.d.e-Date.now()<5*864e5){const w=document.createElement("div");w.textContent=`利用キーの期限が近いです（${day(r.d.e)}まで）`;w.style.cssText="position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:99999;background:#5a3a00;color:#ffe08a;border-radius:10px;padding:6px 12px;font:13px system-ui";document.body.appendChild(w)}
    return true})();
})();

/* 配信ツール共通：ギフトの選択リスト
   - 設定画面の「ギフト名」欄を選択式にする
   - TikTok LIVEで実際に届いたギフトを覚えて、選択肢のいちばん上に出す */
(function(){
  const KNOWN=[
    ["Rose","バラ",1],
    ["TikTok","TikTok",1],
    ["GG","GG",1],
    ["Ice Cream Cone","アイスクリーム",1],
    ["Heart Me","ハートミー",1],
    ["Squirrel","リス",1],
    ["Tennis","テニス",1],
    ["Garden Gnome","庭の小人",1],
    ["Flame Heart","炎のハート",1],
    ["Lightning Bolt","稲妻",1],
    ["Alien Peace Sign","宇宙人ピース",1],
    ["Love Letter","ラブレター",1],
    ["Daisies","デイジー",1],
    ["Football","サッカーボール",1],
    ["Mini Speaker","ミニスピーカー",1],
    ["Coffee","コーヒー",1],
    ["Weights","ダンベル",1],
    ["Chocolate","チョコレート",1],
    ["Cloud Bread","クラウドブレッド",1],
    ["Basketball","バスケットボール",1],
    ["Love You So Much","大好き",1],
    ["Go Popular","Go Popular",1],
    ["Finger Heart","指ハート",5],
    ["Panda","パンダ",5],
    ["Mic","マイク",5],
    ["Hi","Hi",5],
    ["Duckling","アヒルの子",5],
    ["Chic","Chic",5],
    ["Cotton's Shell","コットンの貝",5],
    ["Pink Shoes","ピンクの靴",5],
    ["Crocodile","ワニ",5],
    ["Dog Bone","骨",5],
    ["Rosa","ローザ",10],
    ["Fire","炎",5],
    ["Big Love","ビッグラブ",5],
    ["Guacamole","ワカモレ",6],
    ["Hand Wave","手をふる",9],
    ["Lollipop","ペロペロキャンディ",10],
    ["Gamepad","ゲームパッド",10],
    ["Heart","ハート",10],
    ["Balloons","風船",10],
    ["Chicken Leg","チキン",10],
    ["Pretzel","プレッツェル",10],
    ["Marvin the Monkey","サルのマーヴィン",10],
    ["Maxwell","マクスウェル",10],
    ["Stars Snap","スターズスナップ",10],
    ["This is Fire","これは熱い",10],
    ["Tiny Dinosaur","ちびザウルス",10],
    ["Accept this Rose","バラを受け取って",15],
    ["Raccoon","アライグマ",15],
    ["Baby Fox","子ギツネ",20],
    ["Perfume","香水",20],
    ["Applause","拍手",25],
    ["Love Bang","ラブバン",25],
    ["Doughnut","ドーナツ",30],
    ["Capybara","カピバラ",30],
    ["Mirror","鏡",30],
    ["I Love You","アイラブユー",49],
    ["Butterfly","チョウ",88],
    ["Ruby Red","ルビーレッド",88],
    ["Little Crown","小さな王冠",99],
    ["Cap","キャップ",99],
    ["Origami","折り紙",99],
    ["My Favorite","お気に入り",99],
    ["Hat and Mustache","帽子とヒゲ",99],
    ["Paper Crane","折り鶴",99],
    ["Hand Hearts","ハンドハート",100],
    ["Confetti","紙吹雪",100],
    ["Bear Love","クマのラブ",100],
    ["Musical Notes","音符",169],
    ["Witch's Hat","魔女の帽子",177],
    ["Sunglasses","サングラス",199],
    ["Hearts","ハートいっぱい",199],
    ["Love You","ラブユー",199],
    ["Pug","パグ",199],
    ["Puppy Love","子犬のラブ",199],
    ["Sending Positivity","ポジティブを送る",199],
    ["Padlock and Key","南京錠と鍵",199],
    ["Travel Trolley","スーツケース",199],
    ["Ski Goggles","スキーゴーグル",199],
    ["Garland Headpiece","花かんむり",199],
    ["The Passion Rose","情熱のバラ",199],
    ["Corgi","コーギー",299],
    ["Boxing Gloves","ボクシンググローブ",299],
    ["Rock 'n' Roll","ロックンロール",299],
    ["Superpower","スーパーパワー",299],
    ["Dash","ダッシュ",299],
    ["Elephant Trunk","ゾウの鼻",299],
    ["Duck","アヒル",299],
    ["Bridal Veil","ベール",299],
    ["Campfire","キャンプファイヤー",388],
    ["Singing Frogs","歌うカエル",398],
    ["Flower Flight","花の飛行",399],
    ["Swing","ブランコ",399],
    ["Sweet Dreams","スイートドリーム",399],
    ["Gamer Cyber Mask","ゲーマーマスク",399],
    ["Forever Rosa","永遠のローザ",399],
    ["Cotton the Seal","アザラシのコットン",399],
    ["Necklace","ネックレス",400],
    ["Across the Board","全員集合",450],
    ["Magic Potion","魔法の薬",499],
    ["Coral","サンゴ",499],
    ["Money Rain","マネーレイン",500],
    ["Spaghetti Kiss","スパゲッティキス",500],
    ["Gardening","ガーデニング",500],
    ["Ice Machine","アイスマシン",538],
    ["Record Player","レコードプレーヤー",600],
    ["TikTok Trophy","TikTokトロフィー",699],
    ["Goose","ガチョウ",699],
    ["Love Balloon","ラブバルーン",699],
    ["Swan","白鳥",699],
    ["Shoes","靴",700],
    ["Pearl","真珠",800],
    ["Train","電車",899],
    ["Badminton","バドミントン",999],
    ["Travel with You","一緒に旅へ",999],
    ["Galaxy","ギャラクシー",1000],
    ["Disco Ball","ミラーボール",1000],
    ["Gerry the Giraffe","キリンのジェリー",1000],
    ["The Magic Lamp","魔法のランプ",1000],
    ["Mirror Flower","鏡の花",1000],
    ["Gold Mine","金鉱",1000],
    ["Watermelon Love","スイカのラブ",1000],
    ["Diamond Tree","ダイヤの木",1088],
    ["Fireworks","花火",1088],
    ["Counting Sheep","羊を数える",1200],
    ["Take a Drive","ドライブ",1200],
    ["Gaming Chair","ゲーミングチェア",1200],
    ["Bombom Car","ボンボンカー",1288],
    ["Streamer Setup","配信セット",1400],
    ["Diamond Crown","ダイヤの王冠",1499],
    ["Champion","チャンピオン",1500],
    ["Diamond Ring","ダイヤの指輪",1500],
    ["Chasing the Dream","夢を追いかけて",1500],
    ["Flower Arrangement","フラワーアレンジ",1500],
    ["Drinking Time","乾杯タイム",1777],
    ["Tree House","ツリーハウス",1799],
    ["Fast Boat","スピードボート",1888],
    ["Airship","飛行船",1999],
    ["Magic Album","魔法のアルバム",1999],
    ["Diving Whale","クジラ",2150],
    ["Mermaid","マーメイド",2988],
    ["Meteor Shower","流星群",3000],
    ["Ferris Wheel","観覧車",3000],
    ["Sakura Train","桜の電車",3999],
    ["Leon the Kitten","子猫のレオン",4888],
    ["Sports Car","スポーツカー",4999],
    ["Diamond Gun","ダイヤの銃",5000],
    ["Wolf","オオカミ",5500],
    ["Airplane","飛行機",6000],
    ["Sunset","夕焼け",10000],
    ["Interstellar","インターステラー",10000],
    ["Eagle","ワシ",10999],
    ["Planet","惑星",15000],
    ["Amusement Park","遊園地",17000],
    ["Diamond Flight","ダイヤモンドフライト",18000],
    ["Fantasy Castle","ファンタジー城",20000],
    ["Cruise Ship","クルーズ船",20000],
    ["Rose Train","バラの電車",25000],
    ["Lion","ライオン",29999],
    ["Leon and Lion","レオンとライオン",34000],
    ["TikTok Stars","TikTokスターズ",39999],
    ["TikTok Universe","TikTokユニバース",44999]
  ];
  /* 背景「透明」のとき：ページの暗い下地も消して、本当に透ける状態にする（OBSで配信に重ねる用） */
  {const st=document.createElement("style");st.textContent="html.lt-clear,html.lt-clear body{background:transparent!important}html.lt-clear{color-scheme:normal!important}";document.head.appendChild(st);
   const sync=()=>{if(!document.body)return;document.documentElement.classList.toggle("lt-clear",document.body.classList.contains("bg-clear"))};
   const start=()=>{sync();new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["class"]})};
   if(document.body)start();else document.addEventListener("DOMContentLoaded",start)}
  /* ギフト一覧（画像つき）を読み込む：gift_imgs/index.js */
  if(!window.GIFT_CATALOG&&document.readyState==="loading")document.write('<script src="gift_imgs/index.js"><\/script>');
  const CAT=()=>window.GIFT_CATALOG||[];
  const SRC=f=>f?((window.GIFT_DATA||{})[f]||"gift_imgs/"+f):"";
  /* 選択肢：画像つき一覧 ＋ 一覧にない有名ギフト。value はTikTokの英語名がわかればそれ、なければ日本語名 */
  function LIST(){const c=CAT(),ens=new Set(c.map(x=>String(x[3]||"").toLowerCase()).filter(Boolean)),jas=new Set(c.map(x=>x[0]));
    return[...c.map(([j,co,f,e])=>({v:e||j,j,c:co,f,e})),...KNOWN.filter(k=>!ens.has(k[0].toLowerCase())&&!jas.has(k[1])).map(([e,j,co])=>({v:e,j,c:co,f:"",e}))]}
  function find(name){const n=String(name||"").trim().toLowerCase();if(!n)return null;return LIST().find(x=>x.v.toLowerCase()===n||x.j.toLowerCase()===n||(x.e&&x.e.toLowerCase()===n))||null}
  const SKEY="liveTools.seenGifts";
  const seen=()=>{try{return JSON.parse(localStorage.getItem(SKEY))||{}}catch(e){return{}}};
  function remember(name,coins,pic){if(!name)return;const s=seen(),k=String(name).trim();const o=s[k]||{};s[k]={c:coins||o.c||0,p:pic||o.p||"",t:Date.now()};try{localStorage.setItem(SKEY,JSON.stringify(s))}catch(e){}}

  /* TikTok LIVEから届いたギフトを覚える（各ツールのWebSocketを横から見るだけ） */
  const W=window.WebSocket;
  if(W&&!W.__giftTap){
    /* 届いたギフト名（多くは英語）を、このツールで設定してあるギフト名に合わせる。
       一覧の日本語名で選んだギフトは、コイン数が同じものが設定の中に1つだけなら同じギフトとみなし、次からはすぐわかるように覚える */
    const AKEY="liveTools.giftAlias";
    const aliases=()=>{try{return JSON.parse(localStorage.getItem(AKEY))||{}}catch(e){return{}}};
    const TOOLKEY={"quiz.html":"quizShow.v1","doors-gift.html":"doorGift.v1","doors.html":"doorGame.v1","tower.html":"towerRoulette.v2","plinko.html":"giftDropper.v2","pachinko.html":"pachinko.v1","blocks.html":"blocks.v1","slot.html":"slot.v1","overlay.html":"giftOverlay.v1","soundboard.html":"soundBoard.v2","noujiru.html":"noujiru.v1"}[(location.pathname.split("/").pop()||"").toLowerCase()];
    function configured(){const out=new Set();let s=null;try{s=JSON.parse(localStorage.getItem(TOOLKEY))}catch(e){}
      (function walk(o){if(!o||typeof o!=="object")return;for(const k in o){const v=o[k];if(typeof v==="string"&&/^(gift|gL|gR)$/.test(k)&&v.trim())out.add(v.trim());else if(typeof v==="object")walk(v)}})(s);return[...out]}
    function resolve(name,coins){
      const n=String(name||"").trim();if(!n||!TOOLKEY)return n;const cfg=configured(),lc=n.toLowerCase();
      if(cfg.some(g=>g.toLowerCase()===lc))return n;
      const al=aliases()[lc];if(al&&cfg.includes(al))return al;
      let f=find(n);if(f&&coins&&f.c&&f.c!==coins)f=null;   // a different gift with the same name ("Love you" 1 coin vs "Love You" 199)
      if(f){const hit=cfg.find(g=>{const x=find(g);return x&&x===f});if(hit)return hit}
      // close names at the same price: "Love you" is the gift set as 大好き ("Love You So Much")
      if(coins){const near=cfg.filter(g=>{const x=find(g);if(!x||x.c!==coins)return false;const e=String(x.v||"").toLowerCase();return e&&(e.startsWith(lc)||lc.startsWith(e))});
        if(near.length===1){const A=aliases();A[lc]=near[0];try{localStorage.setItem(AKEY,JSON.stringify(A))}catch(e){}return near[0]}}
      if(coins){const cand=cfg.filter(g=>{const x=find(g);return x&&!x.e&&x.c===coins});
        if(cand.length===1){const A=aliases();A[lc]=cand[0];try{localStorage.setItem(AKEY,JSON.stringify(A))}catch(e){}return cand[0]}}
      return n;
    }
    function rewrite(raw){let d;try{d=JSON.parse(raw)}catch(e){return raw}let ch=false;
      for(const it of(Array.isArray(d)?d:[d])){const ev=String(it.event||it.type||"").toLowerCase(),x=it.data||it;
        if(ev!=="gift"&&!(x&&x.giftName&&!ev))continue;const nm=x.giftName||x.gift?.name||x.giftDetails?.giftName||"";
        const r=resolve(nm,x.diamondCount||x.gift?.diamond_count||x.giftDetails?.diamondCount||0);
        if(r!==nm){x.giftName=r;if(x.gift)x.gift.name=r;if(x.giftDetails)x.giftDetails.giftName=r;ch=true}}
      return ch?JSON.stringify(d):raw}
    const Tap=function(u,p){const ws=p===undefined?new W(u):new W(u,p);
      let userFn=null;
      Object.defineProperty(ws,"onmessage",{configurable:true,get:()=>userFn,set:fn=>{userFn=fn}});
      ws.addEventListener("message",m=>{if(window.__ltMember&&(!window.__ltLicOK||!window.__ltHBok))return;if(typeof userFn==="function")userFn.call(ws,{data:typeof m.data==="string"?rewrite(m.data):m.data,origin:m.origin,target:ws})});
      ws.addEventListener("message",m=>{let d;try{d=JSON.parse(m.data)}catch(e){return}if(window.__ltCount&&window.__ltLicOK)try{window.__ltCount(d)}catch(e){}
        for(const it of(Array.isArray(d)?d:[d])){const ev=String(it.event||it.type||"").toLowerCase(),x=it.data||it;
          if(ev==="gift"||(!ev&&x.giftName))remember(x.giftName||x.gift?.name||x.giftDetails?.giftName||"",x.diamondCount||x.gift?.diamond_count||x.giftDetails?.diamondCount||0,x.giftPictureUrl||x.gift?.image?.url_list?.[0]||"")}});
      return ws};
    Tap.prototype=W.prototype;["CONNECTING","OPEN","CLOSING","CLOSED"].forEach(k=>Tap[k]=W[k]);Tap.__giftTap=true;
    window.WebSocket=Tap;
  }

  const norm=s=>String(s||"").trim().toLowerCase();
  function options(cur){
    const s=seen(),seenNames=Object.keys(s).sort((a,b)=>(s[a].c||0)-(s[b].c||0));
    const L=LIST(),known=new Set(L.map(k=>norm(k.v)));
    let h=`<option value="">（ギフトを選ぶ）</option>`;
    if(seenNames.length)h+=`<optgroup label="配信で実際に届いたギフト（確実）">`+seenNames.map(n=>{const k=find(n);return`<option value="${esc(n)}">${esc(k&&k.j!==n?k.j+" — "+n:n)}${s[n].c?`（${s[n].c}コイン）`:""}</option>`}).join("")+`</optgroup>`;
    const TIERS=[["1コイン",1,1],["2〜99コイン",2,99],["100〜999コイン",100,999],["1000〜9999コイン",1000,9999],["10000コイン以上",10000,1e9]];
    const used=new Set();
    for(const [lab,lo,hi] of TIERS){const g=L.filter(k=>k.c>=lo&&k.c<=hi&&!used.has(norm(k.v))).sort((a,b)=>a.c-b.c||a.j.localeCompare(b.j,"ja"));g.forEach(k=>used.add(norm(k.v)));if(g.length)h+=`<optgroup label="${lab}">`+g.map(k=>`<option value="${esc(k.v)}">${esc(k.j)}${k.e&&k.e!==k.j?" — "+esc(k.e):""}（${k.c}コイン）</option>`).join("")+`</optgroup>`}
    const all=new Set([...seenNames.map(norm),...known]);
    if(cur&&!all.has(norm(cur)))h+=`<optgroup label="いま入っている名前"><option value="${esc(cur)}">${esc(cur)}</option></optgroup>`;
    h+=`<option value="__other">その他（英語名を自分で入力）</option>`;
    return h;
  }
  function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  /* ===== ギフトを選ぶ：名前で検索できるリスト（画像つき） ===== */
  const kana=s=>String(s||"").toLowerCase().replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60)).replace(/[\s　・、。!！?？〜~ー\-]/g,"");
  let POP=null,popFor=null;
  function css(){if(document.getElementById("gpCss"))return;const st=document.createElement("style");st.id="gpCss";st.textContent=`
.gpBtn{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:4px 10px;border-radius:10px;border:1px solid #362f48;background:#16131f;color:inherit;font:inherit;font-size:15px;text-align:left;cursor:pointer}
.gpBtn img{width:30px;height:30px;object-fit:contain;flex:0 0 auto}.gpBtn span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gpBtn small{opacity:.7;font-size:12px;white-space:nowrap}.gpBtn .ph{opacity:.6}
.gpBtn::after{content:"▾";opacity:.6}
#gpPop{position:fixed;z-index:95;width:min(94vw,380px);max-height:min(70vh,520px);display:flex;flex-direction:column;background:#14111b;color:#f4efe2;border:1px solid #4a4060;border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.6);font:14px/1.4 "Noto Sans JP",system-ui,sans-serif}
#gpPop input{margin:10px;min-height:44px;padding:0 12px;border-radius:10px;border:1px solid #4a4060;background:#1f1b29;color:#fff;font-size:16px}
#gpList{overflow:auto;padding:0 6px 8px}
#gpList h4{margin:8px 6px 4px;font-size:12px;color:#a29cb0;font-weight:700}
#gpList button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:4px 8px;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
#gpList button:hover,#gpList button.on{background:#2a2438}
#gpList img{width:34px;height:34px;object-fit:contain;flex:0 0 auto}#gpList i{width:34px;flex:0 0 auto}
#gpList b{flex:1;font-weight:700}#gpList small{color:#ffd84d;white-space:nowrap}#gpList em{display:block;font-style:normal;font-size:11px;color:#a29cb0;font-weight:400}
#gpList .none{padding:14px;color:#a29cb0}`;document.head.append(st)}
  function closePop(){if(POP){POP.remove();POP=null;popFor=null}}
  function choose(inp,v){inp.value=v;inp.dispatchEvent(new Event("input",{bubbles:true}));inp.dispatchEvent(new Event("change",{bubbles:true}));
    const k=find(v);if(k){const row=inp.closest("[data-i]");const lab=row?row.querySelector('input[data-k="label"]'):document.getElementById(inp.id+"l");
      if(lab){lab.value=k.j;lab.dispatchEvent(new Event("input",{bubbles:true}))}}
    closePop();inp.__gpPaint&&inp.__gpPaint();inp.__gpBtn&&inp.__gpBtn.focus()}
  function openPop(inp,btn){
    if(popFor===inp){closePop();return}closePop();css();popFor=inp;
    POP=document.createElement("div");POP.id="gpPop";POP.setAttribute("role","dialog");POP.setAttribute("aria-label","ギフトを選ぶ");
    POP.innerHTML='<input type="search" placeholder="ギフト名で検索（例：ばら、ライオン、Rose）" aria-label="ギフト名で検索" autocomplete="off"><div id="gpList" role="listbox"></div>';
    document.body.append(POP);
    const r=btn.getBoundingClientRect(),ph=Math.min(innerHeight*.7,520),below=innerHeight-r.bottom>ph||r.top<ph;
    POP.style.left=Math.max(8,Math.min(r.left,innerWidth-POP.offsetWidth-8))+"px";
    POP.style.top=(below?Math.min(r.bottom+4,innerHeight-POP.offsetHeight-8):Math.max(8,r.top-POP.offsetHeight-4))+"px";
    const q=POP.querySelector("input"),list=POP.querySelector("#gpList");
    const s=seen(),L=LIST().slice().sort((a,b)=>a.c-b.c||a.j.localeCompare(b.j,"ja"));
    const row=(v,j,c,f,sub)=>`<button type="button" role="option" data-v="${esc(v)}">${f?`<img src="${esc(f)}" alt="" loading="lazy">`:"<i></i>"}<b>${esc(j)}${sub?`<em>${esc(sub)}</em>`:""}</b>${c?`<small>${c}コイン</small>`:""}</button>`;
    function render(){const t=kana(q.value);let h="";
      const seenN=Object.keys(s).filter(n=>!t||kana(n).includes(t)||kana((find(n)||{}).j).includes(t));
      if(seenN.length&&!t)h+=`<h4>配信で実際に届いたギフト</h4>`+seenN.map(n=>{const f=find(n);return row(n,f?f.j:n,s[n].c||(f&&f.c),f&&f.f?SRC(f.f):s[n].p,f&&f.j!==n?n:"")}).join("");
      const hit=L.filter(k=>!t||kana(k.j).includes(t)||kana(k.v).includes(t)||(k.e&&kana(k.e).includes(t)));
      if(hit.length)h+=`<h4>${t?`見つかったギフト（${hit.length}個）`:"すべてのギフト（コインが安い順）"}</h4>`+hit.map(k=>row(k.v,k.j,k.c,SRC(k.f),k.e&&k.e!==k.j?k.e:"")).join("");
      if(q.value.trim()&&!hit.some(k=>kana(k.j)===t||kana(k.v)===t))h+=`<h4>一覧にない名前</h4>`+row(q.value.trim(),`「${q.value.trim()}」をそのまま使う`,0,"","TikTokの英語名をそのまま入れるとき");
      list.innerHTML=h||'<p class="none">見つかりませんでした</p>';
      const cur=list.querySelector(`[data-v="${CSS.escape(inp.value)}"]`);(cur||list.querySelector("button"))?.classList.add("on");
      if(cur&&!t)cur.scrollIntoView({block:"center"})}
    render();q.addEventListener("input",render);
    q.addEventListener("keydown",e=>{const bs=[...list.querySelectorAll("button")],i=bs.findIndex(b=>b.classList.contains("on"));
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const n=bs[Math.max(0,Math.min(bs.length-1,i+(e.key==="ArrowDown"?1:-1)))];if(n){bs.forEach(b=>b.classList.remove("on"));n.classList.add("on");n.scrollIntoView({block:"nearest"})}}
      else if(e.key==="Enter"){e.preventDefault();if(bs[i])choose(inp,bs[i].dataset.v)}else if(e.key==="Escape"){closePop();btn.focus()}});
    list.addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b)choose(inp,b.dataset.v)});
    setTimeout(()=>q.focus(),0);
  }
  document.addEventListener("pointerdown",e=>{if(POP&&!POP.contains(e.target)&&!(popFor&&popFor.__gpBtn&&popFor.__gpBtn.contains(e.target)))closePop()},true);
  function upgrade(inp){
    if(inp.dataset.giftUp)return;inp.dataset.giftUp="1";css();
    const btn=document.createElement("button");btn.type="button";btn.className="gpBtn";
    if(inp.labels&&inp.labels[0]){const id="gp_"+(inp.id||Math.random().toString(36).slice(2));btn.id=id;inp.labels[0].htmlFor=id}
    const paint=()=>{const f=find(inp.value);btn.innerHTML=inp.value?`${f&&f.f?`<img src="${esc(SRC(f.f))}" alt="">`:""}<span>${esc(f?f.j:inp.value)}</span>${f?`<small>${f.c}コイン</small>`:""}`:'<span class="ph">ギフトを選ぶ（名前で検索）</span>';btn.setAttribute("aria-label","ギフト："+(f?f.j:inp.value||"未選択")+"（押すと選べます）")};
    inp.__gpPaint=paint;inp.__gpBtn=btn;paint();
    inp.style.display="none";inp.after(btn);
    btn.addEventListener("click",()=>openPop(inp,btn));
  }
  function scan(){document.querySelectorAll('input[data-k="gift"],input#gL,input#gR').forEach(upgrade)}
  function start(){scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
    /* URLに ?stream=1 が付いていたら最初から配信モード（OBS用） */
    if(/[?&]stream=1/.test(location.search)){document.body.classList.add("stream");setTimeout(()=>dispatchEvent(new Event("resize")),50);setTimeout(()=>dispatchEvent(new Event("resize")),600)}}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
  const TOOLKEY_ALL={"money.html":"moneyJar.v1","omikuji.html":"omikuji.v1","amida.html":"amida.v1","pekari.html":"pekari.v1","tower-fx.html":"towerFx.v1","comment.html":"commentRead.v1","quiz.html":"quizShow.v1","doors-gift.html":"doorGift.v1","doors.html":"doorGame.v1","tower.html":"towerRoulette.v2","plinko.html":"giftDropper.v2","pachinko.html":"pachinko.v1","blocks.html":"blocks.v1","slot.html":"slot.v1","overlay.html":"giftOverlay.v1","noujiru.html":"noujiru.v1"};
  /* ===== OBS用リンク（設定をリンクの中に入れる） ===== */
  const DESK="file:///C:/Users/PC_User/Desktop/"+encodeURIComponent("配信ツール")+"/";
  function enc(o){const b=new TextEncoder().encode(JSON.stringify(o));let s="";for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
  function dec(t){const s=atob(t.replace(/-/g,"+").replace(/_/g,"/"));const b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return JSON.parse(new TextDecoder().decode(b))}
  function cfgFromUrl(){try{const m=location.hash.match(/cfg=([A-Za-z0-9_-]+)/);return m?dec(m[1]):null}catch(e){return null}}
  function makeLink(file,obj,name,opt){obj={...obj,__t:Date.now()};const [f,q]=String(file).split("?");const here=location.href.split(/[?#]/)[0].replace(/[^/]*$/,"")+f;const base=location.protocol==="https:"&&/github\.io$/.test(location.hostname)?here:opt&&opt.http?"http://localhost:8765/"+f:location.protocol==="file:"?here:DESK+f;
    return base+"?"+(q?q+"&":"")+"stream=1"+(window.__ltLK?"&lk="+window.__ltLK:"")+(name?"&set="+encodeURIComponent(name):"")+"#cfg="+enc(obj)}
  function linkUI(o){
    const box=document.createElement("div");box.style.cssText="margin-top:14px;padding:12px;border-radius:14px;border:2px dashed rgba(160,140,200,.6)";
    box.innerHTML=`<p style="margin:0 0 8px;font-weight:800;font-size:15px">${o.title||"OBS用リンク"}</p>
      ${o.note?`<p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#ffb347">${o.note}</p>`:""}<p style="margin:0 0 10px;font-size:13px;opacity:.8">今の設定（選んでいるセット）をまるごと入れたリンクを作ります。OBSで「ブラウザ」ソースを追加して、URLに貼るだけでこの設定で開きます。セットごとに別のリンクを作れば、イベントを使い分けられます。</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button type="button" class="btn sm" data-a="make">OBS用リンクを作る</button><button type="button" class="btn sm" data-a="copy" disabled>コピー</button><span data-a="st" style="font-size:13px;font-weight:800"></span></div>
      <textarea data-a="out" readonly rows="3" style="margin-top:8px;width:100%;font:12px/1.4 monospace;border-radius:10px;padding:8px;display:none" aria-label="OBS用リンク"></textarea>
      <p data-a="how" style="display:none;margin:8px 0 0;font-size:12px;opacity:.85">OBSの設定：幅 1080・高さ 1920、「OBSで音声を制御する」にチェック。リンクを作り直したら、OBSのURLも貼り替えてください。</p>`;
    o.anchor.after(box);
    const q=s=>box.querySelector(`[data-a="${s}"]`);
    q("make").onclick=()=>{const name=o.name?o.name():"";const url=makeLink(o.file,o.get(),name);const t=q("out");t.value=url;t.style.display="";q("how").style.display="";q("copy").disabled=false;q("st").textContent=name?`「${name}」のリンクを作りました`:"今の設定のリンクを作りました"};
    q("copy").onclick=async()=>{const t=q("out");let ok=false;try{await navigator.clipboard.writeText(t.value);ok=true}catch(e){try{t.select();ok=document.execCommand("copy")}catch(e2){}}q("st").textContent=ok?"コピーしました！OBSのURL欄に貼ってください":"コピーできませんでした。上の文字を全部選んでコピーしてください"};
  }

  /* ===== OBS連動：管理画面（Chrome）で押したボタンを、OBSの中のツールでも押す =====
     OBSの「WebSocketサーバー」経由で、OBSのブラウザソースにイベントを送る */
  const IN_OBS=!!window.obsstudio;
  const myFile=(location.pathname.split("/").pop()||"").toLowerCase();
  const mySet=(()=>{const m=location.search.match(/[?&]set=([^&#]*)/);return m?decodeURIComponent(m[1]):""})();
  function selOf(b){if(b.id)return"#"+CSS.escape(b.id);const a=[...b.attributes].find(x=>x.name.startsWith("data-"));const p=b.parentElement&&b.parentElement.closest("[id]");return a?`${p?"#"+CSS.escape(p.id)+" ":""}[${a.name}="${CSS.escape(a.value)}"]`:null}
  if(IN_OBS){
    addEventListener("liveTools",e=>{const d=e.detail||{};if(String(d.file||"").toLowerCase()!==myFile)return;if(d.set&&mySet&&d.set!==mySet)return;
      if(d.kind==="click"){const el=document.querySelector(d.sel);if(el)el.click()}
      else if(d.kind==="live"&&d.cfg){if(d.v&&d.v===window.__ltLastV)return;window.__ltLastV=d.v;dispatchEvent(new CustomEvent("liveToolsLive",{detail:d.cfg}))}
      else if(d.kind==="cfg"&&d.cfg){const base=location.href.split("#")[0];location.replace(base+"#cfg="+d.cfg);location.reload()}});
  }else if(myFile&&myFile!=="index.html"){
    const RK="liveTools.obsRemote";let R={port:4455,pass:"",on:false,local:false};try{R={...R,...JSON.parse(localStorage.getItem(RK))}}catch(e){}
    const saveR=()=>{try{localStorage.setItem(RK,JSON.stringify(R))}catch(e){}};
    let ws=null,ready=false,rid=0,retryT=null;
    const sha=async s=>btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))));
    function setUI(){const b=document.getElementById("obsPill");if(!b)return;b.textContent=ready?"OBS連動中":R.on?"OBSにつないでいます…":"OBS連動：オフ";b.dataset.on=ready?"1":""}
    function connect(){
      if(ws)try{ws.close()}catch(e){}ready=false;setUI();if(!R.on)return;
      try{ws=new WebSocket("ws://127.0.0.1:"+(+R.port||4455))}catch(e){return}
      ws.onmessage=async m=>{let d;try{d=JSON.parse(m.data)}catch(e){return}
        if(d.op===0){const au=d.d&&d.d.authentication;const msg={op:1,d:{rpcVersion:1}};
          if(au){if(!R.pass){note("OBSのWebSocketにパスワードが設定されています。パスワードを入れてください");return}msg.d.authentication=await sha(await sha(R.pass+au.salt)+au.challenge)}
          ws.send(JSON.stringify(msg))}
        else if(d.op===2){ready=true;setUI();note("OBSとつながりました");autoRefresh().then(()=>setTimeout(()=>window.__ltPushNow&&window.__ltPushNow(),3500))}
        else if(d.op===7){const q=pend.get(d.d.requestId);if(q){pend.delete(d.d.requestId);q(d.d)}}};
      ws.onclose=e=>{const was=ready;ready=false;ws=null;setUI();if(e.code===4009)note("パスワードがちがいます");else if(R.on){if(!was)note("OBSにつながりません。OBSの「ツール」→「WebSocketサーバー設定」で「有効にする」を確認してください");clearTimeout(retryT);retryT=setTimeout(connect,5000)}};
    }
    const pend=new Map();
    function req(type,data){return new Promise(res=>{if(!ready)return res(null);const id="lr"+(++rid);pend.set(id,res);ws.send(JSON.stringify({op:6,d:{requestType:type,requestId:id,requestData:data||{}}}));setTimeout(()=>{if(pend.has(id)){pend.delete(id);res(null)}},4000)})}
    // reload the OBS browser sources that show these tools (so a new version is picked up without re-adding the link)
    async function refreshSources(all){const l=await req("GetInputList",{inputKind:"browser_source"});const list=l?.responseData?.inputs||[];let n=0;
      for(const it of list){const s=await req("GetInputSettings",{inputName:it.inputName});const st=s?.responseData?.inputSettings||{};const u=decodeURIComponent(String(st.url||"")+" "+String(st.local_file||""));
        if(/配信ツール|haishin/i.test(u)&&(all||u.toLowerCase().includes(myFile))){await req("PressInputPropertiesButton",{inputName:it.inputName,propertyName:"refreshnocache"});n++}}return n}
    async function autoRefresh(){return;try{const V=window.LIVE_TOOLS_VER||"";const K="liveTools.obsVer."+myFile;if(localStorage.getItem(K)===V)return;const n=await refreshSources(false);localStorage.setItem(K,V);if(n)toast(`OBSの配信画面を新しくしました（${n}個）`)}catch(e){}}
    window.__obsRefresh=refreshSources;
    // add this tool's stream page to the current OBS scene (if it isn't there yet)
    window.__obsAddSource=async(name)=>{if(!ready)return"noconn";const url=location.href.split(/[?#]/)[0]+"?stream=1"+(window.__ltLK?"&lk="+window.__ltLK:"");
      const l=await req("GetInputList",{inputKind:"browser_source"});for(const it of(l?.responseData?.inputs||[])){const s=await req("GetInputSettings",{inputName:it.inputName});if(String(s?.responseData?.inputSettings?.url||"").split("?")[0]===url.split("?")[0])return"exists"}
      const sc=await req("GetCurrentProgramScene");const scene=sc?.responseData?.currentProgramSceneName||sc?.responseData?.sceneName;if(!scene)return"noscene";
      const r=await req("CreateInput",{sceneName:scene,inputName:name,inputKind:"browser_source",inputSettings:{is_local_file:false,url,width:1080,height:1920,reroute_audio:false,shutdown:false}});
      return r?.requestStatus?.result?"added":"fail:"+(r?.requestStatus?.comment||"")};
    function send(data){if(!ready)return false;ws.send(JSON.stringify({op:6,d:{requestType:"CallVendorRequest",requestId:"lt"+(++rid),requestData:{vendorName:"obs-browser",requestType:"emit_event",requestData:{event_name:"liveTools",event_data:data}}}}));return true}
    function note(t){const n=document.getElementById("obsNote");if(n)n.textContent=t}
    function toast(t){let e=document.getElementById("obsToast");if(!e){e=document.createElement("div");e.id="obsToast";e.setAttribute("role","status");e.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:80;padding:10px 18px;border-radius:999px;background:#1f8a5a;color:#fff;font:800 14px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.4);transition:opacity .3s;opacity:0;pointer-events:none";document.body.append(e)}e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,1600)}
    const curSet=()=>{const s=document.getElementById("psel");return s?s.value:""};
    /* ボタンを押したらOBSにも送る */
    document.addEventListener("click",e=>{
      if(!ready)return;const b=e.target.closest("button");if(!b||!b.closest(".below")||b.closest("#set"))return;
      const sel=selOf(b);if(!sel)return;
      if(send({kind:"click",file:myFile,set:curSet(),sel})){toast("OBSでも押しました ✓");if(!R.local){e.preventDefault();e.stopImmediatePropagation()}}
    },true);
    function ui(){
      const pill=document.createElement("button");pill.id="obsPill";pill.type="button";
      pill.style.cssText="position:fixed;left:12px;bottom:12px;z-index:70;min-height:44px;padding:0 16px;border-radius:999px;border:2px solid #888;background:#1b1822;color:#fff;font:800 14px system-ui,sans-serif;cursor:pointer";
      const st=document.createElement("style");st.textContent='#obsPill[data-on="1"]{background:#1f8a5a!important;border-color:#6ff0a0!important}body.stream #obsPill,body.stream #obsPanel{display:none!important}';document.head.append(st);
      const pan=document.createElement("div");pan.id="obsPanel";pan.hidden=true;pan.setAttribute("role","dialog");pan.setAttribute("aria-label","OBS連動");
      pan.style.cssText="position:fixed;left:12px;bottom:66px;z-index:71;width:min(92vw,360px);padding:16px;border-radius:16px;background:#14111b;color:#f4efe2;border:1px solid #3d3550;box-shadow:0 12px 40px rgba(0,0,0,.6);font:14px/1.5 system-ui,sans-serif";
      pan.innerHTML=`<b style="font-size:16px">OBS連動</b>
        <p style="margin:6px 0 10px;opacity:.85">ここで押した「スタート」や「テスト」などのボタンが、OBSの中の同じツールでも押されます。</p>
        <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="obsOn"> OBSとつなぐ</label>
        <label style="display:block;font-size:12px;opacity:.8">ポート</label><input id="obsPort" type="number" style="width:100%;min-height:40px;margin-bottom:8px;border-radius:8px;border:1px solid #3d3550;background:#1f1b29;color:#fff;padding:0 8px">
        <button type="button" id="obsPaste" style="width:100%;min-height:48px;margin:2px 0 10px;border-radius:12px;border:1px solid #6ff0a0;background:#1f8a5a;color:#fff;font-weight:900;font-size:15px;cursor:pointer">コピーしたパスワードを貼ってつなぐ</button>
        <label style="display:block;font-size:12px;opacity:.8">パスワード（OBSの「接続情報を表示」のもの）</label><div style="display:flex;gap:6px;margin-bottom:8px"><input id="obsPass" type="password" autocomplete="off" style="flex:1;min-width:0;min-height:40px;border-radius:8px;border:1px solid #3d3550;background:#1f1b29;color:#fff;padding:0 8px"><button type="button" id="obsPassClr" style="min-height:40px;padding:0 12px;border-radius:8px;border:1px solid #6b3a48;background:#2a1418;color:#ffb3c0;font-weight:800;cursor:pointer">全部消す</button></div>
        <label style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="checkbox" id="obsLocal"> このページでも同じように動かす</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="obsReload" style="min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #6ff0a0;background:#1f8a5a;color:#fff;font-weight:800;cursor:pointer">OBSの画面を読み込み直す</button><button type="button" id="obsSendCfg" style="min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #ffd76a;background:#e8bb4f;color:#251600;font-weight:800;cursor:pointer">今の設定をOBSに送る</button><button type="button" id="obsClose" style="min-height:40px;padding:0 12px;border-radius:10px;border:1px solid #3d3550;background:#1f1b29;color:#fff;cursor:pointer">閉じる</button></div>
        <p id="obsNote" role="status" style="margin:10px 0 0;font-size:13px;color:#ffd98a"></p>`;
      document.body.append(pill,pan);
      const $=i=>document.getElementById(i);
      $("obsOn").checked=R.on;$("obsPort").value=R.port;$("obsPass").value=R.pass;$("obsLocal").checked=R.local;
      pill.onclick=()=>{pan.hidden=!pan.hidden};$("obsClose").onclick=()=>pan.hidden=true;
      $("obsOn").onchange=e=>{R.on=e.target.checked;saveR();note(R.on?"":"オフにしました");connect()};
      $("obsPort").onchange=e=>{R.port=+e.target.value||4455;saveR();connect()};
      $("obsPass").onchange=e=>{R.pass=e.target.value;saveR();connect()};
      $("obsPassClr").onclick=()=>{$("obsPass").value="";R.pass="";saveR();try{ws&&ws.close()}catch(_){}note("パスワードを消しました。もう一度貼ってください");$("obsPass").focus()};
      $("obsLocal").onchange=e=>{R.local=e.target.checked;saveR()};
      $("obsPaste").onclick=async()=>{let t="";try{t=(await navigator.clipboard.readText()||"").trim()}catch(e){}
        if(!t){note("貼り付けできませんでした。パスワードの欄をクリックして Ctrl+V で貼ってください");$("obsPass").focus();return}
        R.pass=t;R.on=true;$("obsPass").value=t;$("obsOn").checked=true;saveR();note("つないでいます…");connect()};
      $("obsReload").onclick=async()=>{if(!ready){note("先にOBSとつないでください");return}const n=await refreshSources(false);setTimeout(()=>window.__ltPushNow&&window.__ltPushNow(),3500);note(n?`OBSの中のこのツール（${n}個）を読み込み直しました`:"OBSの中にこのツールが見つかりませんでした")};
      $("obsSendCfg").onclick=()=>{if(!ready){note("先にOBSとつないでください");return}
        let cur={};const KEYS={"money.html":"moneyJar.v1","omikuji.html":"omikuji.v1","amida.html":"amida.v1","pekari.html":"pekari.v1","tower-fx.html":"towerFx.v1","comment.html":"commentRead.v1","quiz.html":"quizShow.v1","doors-gift.html":"doorGift.v1","doors.html":"doorGame.v1","tower.html":"towerRoulette.v2","plinko.html":"giftDropper.v2","pachinko.html":"pachinko.v1","blocks.html":"blocks.v1","slot.html":"slot.v1","overlay.html":"giftOverlay.v1","noujiru.html":"noujiru.v1"};
        try{cur=JSON.parse(localStorage.getItem(KEYS[myFile]))||{}}catch(e){}
        const o={};for(const k in cur)if(!["stat","count","counts","boardImg","key","preset"].includes(k))o[k]=cur[k];
        send({kind:"cfg",file:myFile,set:curSet(),cfg:enc(o)});note("今の設定をOBSに送りました（OBS側のツールが読み込み直します）")};
      setUI();
    }
    /* 設定をOBSにそのまま送る（読み込み直しなし）。つながっていなければ false */
    window.__obsPush=cfg=>send({kind:"live",file:myFile,set:curSet(),cfg});
    window.__obsPushV=(cfg,v)=>send({kind:"live",file:myFile,set:curSet(),cfg,v});
    window.__obsReady=()=>ready;
    const go=()=>{ui();if(R.on)connect();else if(/[?&]obs=1/.test(location.search)){const p=document.getElementById("obsPanel");if(p)p.hidden=false}};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
  }
  /* ===== リアルタイム反映：管理画面で変えた設定が、配信画面（OBS・LIVE Studio）にそのまま反映される =====
     1) OBS連動がつながっていれば、OBSのWebSocketで送る
     2) 「配信ツール」フォルダを選んでおけば、live/○○.js に書き出して、配信画面が1秒ごとに読む（どの配信アプリでも使える） */
  {
    const FILE=(location.pathname.split("/").pop()||"").toLowerCase(),TK=TOOLKEY_ALL[FILE],NAME=FILE.replace(/\.html$/,"");
    const STREAM=/[?&]stream=1/.test(location.search);
    const SET=(()=>{const m=location.search.match(/[?&]set=([^&#]*)/);return m?decodeURIComponent(m[1]):""})();
    const SKIP=["stat","count","counts","key","preset"];
    let lastV=null;
    const apply=o=>{if(!o||o.v===lastV||o.v===window.__ltLastV)return;lastV=o.v;window.__ltLastV=o.v;if(o.set&&SET&&o.set!==SET)return;
      if(o.test){if(o.at&&Date.now()-o.at<15000)dispatchEvent(new CustomEvent("liveToolsTest",{detail:o.test}));return}   // a test button pressed on the control page
      dispatchEvent(new CustomEvent("liveToolsLive",{detail:o.cfg}))};
    const MEM="liveTools.last."+FILE+"|"+SET;
    if(TK&&STREAM){
      // remember the last settings sent from the control page, but never let them override a NEWER link
      addEventListener("liveToolsLive",e=>{try{if(e.detail&&!e.detail.sb&&!e.__replay)localStorage.setItem(MEM,JSON.stringify({__at:Date.now(),cfg:e.detail}))}catch(_){}});
      setTimeout(()=>{try{let m=JSON.parse(localStorage.getItem(MEM)||"null");if(!m)return;const at=m.__at||0;if(m.cfg)m=m.cfg;
        const u=cfgFromUrl(),ut=u&&u.__t||0;if(u&&(!at||at<ut))return;   // the link was made after: the link wins
        const ev=new CustomEvent("liveToolsLive",{detail:m});ev.__replay=true;dispatchEvent(ev)}catch(_){}},900);
    }
    if(TK&&STREAM){
      // 配信画面：live/○○.js を1秒ごとに読みに行く
      window.__liveCfg=apply;
      addEventListener("liveTools",e=>{const d=e.detail||{};if(d.kind==="live"&&d.v&&String(d.file||"").toLowerCase()===FILE)lastV=d.v});
      let el=null,el2=null;const add=src=>{const s=document.createElement("script");s.src=src;s.onerror=()=>{};document.head.appendChild(s);return s};
      const poll=()=>{if(el)el.remove();el=add("live/"+NAME+".js?"+Date.now());
        if(location.protocol==="file:"){if(el2)el2.remove();el2=add("http://localhost:8765/live/"+NAME+".js?"+Date.now())}};   // also from チャムチャムサーバー
      if(location.protocol!=="https:"){setTimeout(poll,800);setInterval(poll,1000)}
    }else if(TK&&!window.obsstudio){
      // 管理画面：設定が保存されたら送る
      const DB="liveTools.dir";let dir=null,dirOk=false;const NET=location.port==="8765"&&location.protocol.startsWith("http");let netOk=false;
      const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore("h");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
      const getH=async()=>{const d=await idb();return new Promise(res=>{const r=d.transaction("h").objectStore("h").get("dir");r.onsuccess=()=>res(r.result||null);r.onerror=()=>res(null)})};
      const putH=async h=>{const d=await idb();return new Promise(res=>{const t=d.transaction("h","readwrite");t.objectStore("h").put(h,"dir");t.oncomplete=res;t.onerror=res})};
      let T=0,pending=null;
      function cur(){let s={};try{s=JSON.parse(localStorage.getItem(TK))||{}}catch(e){}const o={};for(const k in s)if(!SKIP.includes(k))o[k]=s[k];return o}
      const curSet=()=>{const s=document.getElementById("psel");return s?s.value:""};
      async function push(){const v=Date.now()+"-"+Math.random().toString(36).slice(2,6),cfg=cur(),set=curSet();let any=false;
        if(window.__obsReady&&window.__obsReady()){window.__obsPush&&window.__obsPushV?window.__obsPushV(cfg,v):window.__obsPush(cfg);any=true}
        if(NET){try{const r=await fetch("/live/"+NAME,{method:"POST",body:JSON.stringify({v,set,cfg})});if(r.ok){any=true;netOk=true;paint("オン：Windowsの配信画面にすぐ反映されます","ok")}else throw 0}catch(e){netOk=false;paint("Windowsのサーバーにつながりません（黒い画面が開いているか確認）","ng")}}
        if(dir&&dirOk){try{const live=await dir.getDirectoryHandle("live",{create:true});const fh=await live.getFileHandle(NAME+".js",{create:true});const w=await fh.createWritable();
          await w.write("window.__liveCfg&&window.__liveCfg("+JSON.stringify({v,set,cfg})+");");await w.close();any=true}catch(e){dirOk=false;paint("書き込めませんでした。もう一度「オンにする」を押してください","ng")}}
        if(any)flash()}
      window.__ltPushNow=push;
      // テストボタン：配信画面（OBS・LIVE Studio）でも同じテストを動かす
      window.__ltSendTest=async test=>{const v=Date.now()+"-t"+Math.random().toString(36).slice(2,6),o={v,set:curSet(),test,at:Date.now()};const body=JSON.stringify(o);let any=false;
        const url=NET?"/live/"+NAME:location.protocol==="file:"?"http://localhost:8765/live/"+NAME:null;
        if(url)try{const r=await fetch(url,{method:"POST",body});if(r.ok)any=true}catch(e){}
        if(dir&&dirOk)try{const live=await dir.getDirectoryHandle("live",{create:true});const fh=await live.getFileHandle(NAME+".js",{create:true});const w=await fh.createWritable();
          await w.write("window.__liveCfg&&window.__liveCfg("+body+");");await w.close();any=true}catch(e){}
        return any};
      const orig=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){orig.call(this,k,v);if(this===localStorage&&k===TK){clearTimeout(T);T=setTimeout(push,250)}};
      // 表示（各ツールの「OBS用リンク」の下）
      let box=null;
      function paint(t,c){const s=box&&box.querySelector("[data-l=st]");if(s){s.textContent=t;s.style.color=c==="ng"?"#ff9aa8":c==="ok"?"#7ef0a8":""}
        const fc=document.getElementById("ltLiveCard");if(fc){fc.dataset.on=dirOk?"1":"";fc.querySelector("b").textContent=dirOk?"リアルタイム反映：オン":"リアルタイム反映：オフ";fc.querySelector("button").textContent=dirOk?"✓":dir?"オンにする":"オンにする（最初だけ）";fc.querySelector("button").hidden=dirOk}
        const b=box&&box.querySelector("[data-l=go]");if(b)b.textContent=dirOk?"フォルダを選び直す":dir?"リアルタイム反映をオンにする":"「配信ツール」フォルダを選んでオンにする"}
      function flash(){const s=box&&box.querySelector("[data-l=dot]");if(s){s.style.opacity=1;clearTimeout(s._t);s._t=setTimeout(()=>s.style.opacity=.25,500)}}
      async function choose(){
        try{
          if(dir&&!dirOk&&(await dir.requestPermission({mode:"readwrite"}))==="granted"){dirOk=true;paint("オン：設定を変えると配信画面にすぐ反映されます","ok");push();return}
          if(!window.showDirectoryPicker){paint("このブラウザでは使えません（PCのChromeかEdgeで開いてください）","ng");return}
          const h=await window.showDirectoryPicker({id:"haishin",mode:"readwrite",startIn:"desktop"});
          let ok=true;try{await h.getFileHandle("gifts.js")}catch(e){ok=false}
          if(!ok){paint("このフォルダではありません。デスクトップの「配信ツール」フォルダを選んでください","ng");return}
          dir=h;dirOk=true;await putH(h);paint("オン：設定を変えると配信画面にすぐ反映されます","ok");push();
        }catch(e){if(e&&e.name!=="AbortError")paint("フォルダを使えませんでした（"+(e.message||e)+"）","ng")}}
      function mount(){
        const a=document.querySelector("#psave");if(!a||box)return;
        box=document.createElement("div");box.style.cssText="margin-top:14px;padding:12px;border-radius:14px;border:2px solid rgba(126,240,168,.45);background:rgba(126,240,168,.06)";
        box.innerHTML=`<p style="margin:0 0 6px;font-weight:800;font-size:15px"><span data-l="dot" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#7ef0a8;opacity:.25;margin-right:6px;vertical-align:middle;transition:opacity .3s"></span>リアルタイム反映</p>
          <p style="margin:0 0 10px;font-size:13px;opacity:.85">オンにすると、ここで設定を変えるたびに、OBSやLIVE Studioに入れた配信画面へすぐ反映されます。リンクの貼り直しはいりません（最初に1回だけ、配信アプリ側で配信画面を再読み込みしてください）。</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button type="button" class="btn sm" data-l="go"></button><span data-l="st" style="font-size:13px;font-weight:800"></span></div>
          <p style="margin:8px 0 0;font-size:12px;opacity:.7">このページを、PCの「配信ツール」フォルダから開いているときに使えます。OBS連動がつながっていれば、それだけでもOBSには反映されます。</p>`;
        const anchor=a.parentElement.nextElementSibling&&a.parentElement.nextElementSibling.querySelector&&a.parentElement.nextElementSibling.querySelector('[data-a="make"]')?a.parentElement.nextElementSibling:a.parentElement;
        anchor.after(box);box.querySelector("[data-l=go]").onclick=choose;
        if(location.protocol==="file:"){const fc=document.createElement("div");fc.id="ltLiveCard";fc.setAttribute("role","status");
          fc.innerHTML='<b></b><button type="button"></button>';
          const st=document.createElement("style");st.textContent='#ltLiveCard{position:fixed;right:12px;bottom:12px;z-index:70;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 14px;border-radius:999px;background:#1b1822;border:2px solid #e8bb4f;color:#fff;font:800 13px system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.45)}#ltLiveCard button{min-height:36px;padding:0 14px;border-radius:999px;border:0;background:#e8bb4f;color:#251600;font:900 13px system-ui,sans-serif;cursor:pointer}#ltLiveCard[data-on="1"]{border-color:#6ff0a0;padding:8px 14px}body.stream #ltLiveCard{display:none!important}';
          document.head.append(st);document.body.append(fc);fc.querySelector("button").onclick=choose}
        if(NET){box.querySelector("[data-l=go]").style.display="none";paint(netOk?"オン：Windowsの配信画面にすぐ反映されます":"Macから操作中：設定を変えるとWindowsの配信画面にすぐ反映されます","ok");return}
        if(location.protocol!=="file:"){paint("ここ（Claudeのページ）では使えません。PCの「配信ツール」フォルダから開いてください","ng");return}
        paint(dirOk?"オン：設定を変えると配信画面にすぐ反映されます":dir?"ボタンを押すとオンになります（ブラウザを開き直すたびに1回）":"オフ",dirOk?"ok":"")}
      (async()=>{try{dir=await getH();if(dir&&(await dir.queryPermission({mode:"readwrite"}))==="granted")dirOk=true}catch(e){dir=null}
        const go=()=>{mount();if(!box)setTimeout(mount,500)};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(go,50));else setTimeout(go,50)})();
    }
  }
  /* ===== 設定のバックアップ：全部のツールの設定とセットを1つのファイルに書き出し／読み込み（別のPC・Mac・ブラウザへ移せる） ===== */
  {
    const PRE=["giftDropper.","moneyJar.","amida.","pekari.","towerFx.","commentRead.","towerRoulette.","doorGame.","doorGift.","quizShow.","giftOverlay.","soundBoard.","noujiru.","liveTools.giftAlias","liveTools.obsRemote"];
    const SKIP=/\.flight|obsVer|\.last\./;
    const pick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(PRE.some(p=>k.startsWith(p))&&!SKIP.test(k))o[k]=localStorage.getItem(k)}return o};
    window.__ltExport=()=>{const data={app:"配信ツール",ver:1,at:new Date().toISOString(),items:pick()};const b=new Blob([JSON.stringify(data,null,1)],{type:"application/json"});
      const a=document.createElement("a");a.href=URL.createObjectURL(b);const d=new Date();a.download=`配信ツール設定_${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}.json`;document.body.append(a);a.click();a.remove();return Object.keys(data.items).length};
    window.__ltImport=file=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{try{const d=JSON.parse(fr.result);if(!d||!d.items)throw new Error("配信ツールの設定ファイルではありません");let n=0;for(const [k,v] of Object.entries(d.items))if(PRE.some(p=>k.startsWith(p))){localStorage.setItem(k,v);n++}res(n)}catch(e){rej(e)}};fr.onerror=()=>rej(fr.error);fr.readAsText(file)});
    // automatic copy in the 配信ツール folder when the folder is allowed (relay), so nothing is ever lost
    async function autoBackup(){try{if(location.protocol!=="file:")return;const q=indexedDB.open("liveTools.dir",1);q.onupgradeneeded=()=>q.result.createObjectStore("h");
      q.onsuccess=async()=>{try{const g=q.result.transaction("h").objectStore("h").get("dir");g.onsuccess=async()=>{const dir=g.result;if(!dir||(await dir.queryPermission({mode:"readwrite"}))!=="granted")return;
        const fh=await dir.getFileHandle("設定のバックアップ.json",{create:true});const w=await fh.createWritable();await w.write(JSON.stringify({app:"配信ツール",ver:1,at:new Date().toISOString(),items:pick()}));await w.close()}}catch(e){}}}catch(e){}}
    setInterval(autoBackup,60000);setTimeout(autoBackup,5000);
    // opened from the チャムチャム server (Mac): the first time, take the Windows settings from its automatic backup
    if(location.port==="8765"&&location.protocol.startsWith("http")&&!/[?&]stream=1/.test(location.search)){
      window.__ltPullWin=async(force)=>{try{const r=await fetch("/"+encodeURIComponent("設定のバックアップ.json"),{cache:"no-store"});if(!r.ok)return -1;const d=await r.json();if(!d||!d.items)return -1;let n=0;
        for(const [k,v] of Object.entries(d.items))if(PRE.some(p=>k.startsWith(p))&&(force||localStorage.getItem(k)==null)){localStorage.setItem(k,v);n++}return n}catch(e){return -1}};
      try{if(!localStorage.getItem("liveTools.pulledWin")){window.__ltPullWin(false).then(n=>{try{localStorage.setItem("liveTools.pulledWin","1")}catch(e){}if(n>0)location.reload()})}}catch(e){}
    }
    function mountBk(){if(/[?&]stream=1/.test(location.search)||window.obsstudio||document.getElementById("ltBackup"))return;
      const host=document.querySelector("#psave")?.parentElement||document.getElementById("hubBackup");if(!host)return;
      const d=document.createElement("div");d.id="ltBackup";d.style.cssText="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;font-size:13px";
      d.innerHTML='<button type="button" class="btn sm" data-b="ex">⬇ 全部の設定を書き出す</button><label class="btn sm" style="cursor:pointer;display:inline-flex;align-items:center">⬆ 設定を読み込む<input type="file" accept=".json,application/json" hidden></label><span data-b="st" style="opacity:.85"></span>';
      host.after(d);const st=d.querySelector("[data-b=st]");
      d.querySelector("[data-b=ex]").onclick=()=>{const n=window.__ltExport();st.textContent=`書き出しました（${n}件）。別のPCやMacでは「読み込む」で戻せます`};
      d.querySelector("input").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const n=await window.__ltImport(f);st.textContent=`${n}件の設定を戻しました。読み込み直します…`;setTimeout(()=>location.reload(),900)}catch(err){st.textContent="読み込めませんでした："+(err.message||err)}}}
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(mountBk,80));else setTimeout(mountBk,80);
  }
  /* ===== ツールが新しくなったら、OBS・LIVE Studioに置いてある配信画面も自動で新しくする =====
     version.js をときどき読んで、版が変わっていたら、ギフトが落ち着いていて演出中でない時に読み込み直す（玉は消えない） */
  {
    const STREAM=/[?&]stream=1/.test(location.search)||!!window.obsstudio;
    let lastMsg=Date.now();
    const OWS=window.WebSocket;
    if(OWS&&!OWS.__ltWatch){const W=function(...a){const s=new OWS(...a);try{s.addEventListener("message",()=>{lastMsg=Date.now()})}catch(e){}return s};W.prototype=OWS.prototype;Object.assign(W,OWS);W.__ltWatch=true;try{window.WebSocket=W}catch(e){}}
    let want=null,wantAt=0;
    window.__ltVerNow=v=>{if(v&&v!==window.LIVE_TOOLS_VER){if(want!==v)wantAt=Date.now();want=v}};
    function poll(){const el=document.createElement("script");el.src="version.js?"+Date.now();el.onload=el.onerror=()=>el.remove();document.head.appendChild(el)}
    function tryReload(){if(!want)return;const late=Date.now()-wantAt>90000,quiet=Date.now()-lastMsg>4000||late,busy=window.__ltBusy&&window.__ltBusy()&&Date.now()-wantAt<180000;
      if(STREAM){if(quiet&&!busy){let tried="";try{tried=sessionStorage.getItem("liveTools.reloadedFor."+location.pathname+location.search)||""}catch(e){}if(tried===want)return;try{sessionStorage.setItem("liveTools.reloadedFor."+location.pathname+location.search,want)}catch(e){}location.reload()}}   // at most one reload per new version
      else if(!document.getElementById("ltNewVer")&&document.body){const b=document.createElement("button");b.id="ltNewVer";b.type="button";b.textContent="新しいバージョンがあります（押して更新）";
        b.style.cssText="position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:95;min-height:40px;padding:0 16px;border-radius:999px;border:2px solid #6ff0a0;background:#1f8a5a;color:#fff;font:800 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.4)";
        b.onclick=()=>location.reload();document.body.append(b)}}
    if(location.protocol==="file:"||/github\.io$/.test(location.hostname)){setTimeout(poll,4000);setInterval(poll,20000);setInterval(tryReload,5000)}
  }
  window.LiveGifts={KNOWN,find,LIST,img:n=>{const f=find(n);return f&&f.f?SRC(f.f):""},seen,remember,cfgFromUrl,makeLink,linkUI,obsPush:c=>window.__obsPush?window.__obsPush(c):false,same:(a,b)=>{a=String(a||"").trim();b=String(b||"").trim();if(!a||!b)return false;if(a.toLowerCase()===b.toLowerCase())return true;const x=find(a),y=find(b);return !!(x&&y&&(x===y||(x.j&&x.j===y.j)||(x.e&&x.e===y.e)))},obsAdd:n=>window.__obsAddSource?window.__obsAddSource(n):Promise.resolve("noconn"),obsReady:()=>window.__obsReady?window.__obsReady():false};
})();
