/* 酒馆仪表盘 · 悬浮球扩展（轻量版）
 * 装法：扩展 → 输入扩展程序的 Git URL → 填仓库地址 → 仅为我安装。
 * 交互：一颗球，点开 → 五颗小球围着它排成扇面 → 点某一颗 → 原地弹出小窗卡片
 *      → 小窗右上角 × 或再点一次球 → 收起。全程不遮屏、不跳页。
 * 数据：只读「当前角色当前聊天」最后一条含 <lx_data> 的消息，角色卡之间互不影响。
 */
/* 同一页面只允许挂一个实例：酒馆有时会把扩展再注入一次，重复挂会出现两层遮罩，点哪都不动 */
(function () {
  if (window.__lxExtReady) return;
  window.__lxExtReady = true;

  var HTML = '';
  /* 315KB 的组件文档放在函数里返回：不点开卡片就不实例化这个字符串 */
  function LX_HTML() {
    return "<!DOCTYPE html><html lang=\"zh-CN\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>酒馆组件包 · 预览</title><style>@import url(\"https://fontsapi.zeoseven.com/147/main/result.css\");html,body{margin:0;padding:0}html{height:100%}body{--ink:#4a4a55;--muted:#9a9aa8;--accent:#7fc8b6;--line:#78829624;--serif:\"JiangChengLvDongSong\",\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;--sans:\"Avenir Next\",\"Segoe UI\",\"PingFang SC\",sans-serif;min-height:100%;color:var(--ink);font-family:var(--serif);background:transparent;background-attachment:fixed}body.is-night{--ink:#e9e7f2;--muted:#a8a5bb;--accent:#93c8e0;--line:#e6e6ff1f;background:transparent}*{box-sizing:border-box}.brand .dot{font-family:var(--sans);font-size:9.5px;letter-spacing:.16em;color:var(--muted);display:block;margin-top:3px}.sec{margin-bottom:34px}.sec-stage{border-radius:22px;padding:6px 4px 2px;background:linear-gradient(180deg,#ffffff29,#ffffff0a);border:1px solid var(--line)}body[data-ph=\"dawn\"]{background:radial-gradient(60% 45% at 12% 8%,#ffd7b46b,transparent 68%),radial-gradient(55% 40% at 88% 20%,#c8dcd24c,transparent 70%),radial-gradient(70% 50% at 40% 96%,#f0beaa38,transparent 75%),linear-gradient(165deg,#fdfaf5,#f2f3ec 50%,#faf2ee 100%);background-attachment:fixed}body[data-ph=\"noon\"]{background:radial-gradient(60% 45% at 20% 4%,#ffffffb2,transparent 70%),radial-gradient(55% 40% at 82% 16%,#c8ebe147,transparent 72%),radial-gradient(70% 50% at 40% 96%,#96dcc833,transparent 75%),linear-gradient(165deg,#ffffff,#f0f8f5 50%,#fbf7f2 100%);background-attachment:fixed}body[data-ph=\"afternoon\"]{background:radial-gradient(60% 45% at 18% 6%,#ffe2be66,transparent 70%),radial-gradient(58% 42% at 86% 14%,#ffcdaa4c,transparent 72%),radial-gradient(70% 50% at 40% 96%,#ebc8af3d,transparent 75%),linear-gradient(165deg,#fdfaf4,#f8f2e6 50%,#f7efe8 100%);background-attachment:fixed}body[data-ph=\"dusk\"]{background:radial-gradient(65% 50% at 14% 6%,#ffbea066,transparent 70%),radial-gradient(60% 45% at 88% 22%,#f0968c57,transparent 72%),radial-gradient(75% 55% at 45% 98%,#786ea03d,transparent 76%),linear-gradient(165deg,#fbf1ea,#f6e3dc 46%,#efe2ea 100%);background-attachment:fixed}body[data-ph=\"night\"]{background:radial-gradient(60% 45% at 18% 6%,#5082964c,transparent 70%),radial-gradient(55% 40% at 84% 18%,#965a6e42,transparent 72%),radial-gradient(70% 50% at 40% 96%,#5a508c3d,transparent 75%),linear-gradient(165deg,#23283a,#171a26 50%,#241c25 100%);background-attachment:fixed}body[data-ph=\"deep\"]{background:radial-gradient(60% 45% at 18% 6%,#3c5a8242,transparent 70%),radial-gradient(55% 40% at 84% 18%,#5a3c6438,transparent 72%),radial-gradient(70% 50% at 40% 96%,#28285a47,transparent 75%),linear-gradient(165deg,#151826,#0f1119 50%,#17121b 100%);background-attachment:fixed}.lx-locked{overflow:hidden}.lx-fab{position:fixed;left:calc(100% - 42px);top:calc(100% - 54px);z-index:45;width:56px;height:56px;padding:0;border-radius:50%;border:1px solid #7fc8b685;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent;display:grid;place-items:center;transform:translate(-50%,-50%);background:radial-gradient(circle at 36% 28%,#ffffff,#e6f4ef 62%,#d3eae2);box-shadow:0 14px 30px -12px #12483c73,inset 0 1px 0 #fffffff2;transition:box-shadow .4s,transform .35s cubic-bezier(.2,.9,.2,1),opacity .3s}.lx-fab.is-grab{cursor:grabbing;box-shadow:0 20px 40px -12px #12483c8c,0 0 0 4px #7fc8b624}.lx-fab .sp{position:absolute;inset:6px;border-radius:50%;border:1px dashed #7fc8b680;animation:lxSpin 24s linear infinite}.lx-fab .sp i{position:absolute;top:-2px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#5da898d9;box-shadow:0 0 7px #7fc8b6e6}.lx-fab .core{font-family:var(--serif);font-size:11.5px;letter-spacing:.18em;color:#2b4f48;transform:translateX(.09em);transition:font-size .3s,color .3s}.lx-fab.is-open .core{font-size:19px;letter-spacing:0;color:#33635a}.lx-fab.is-away{opacity:0;pointer-events:none;transform:translate(-50%,-50%) scale(.8)}.lx-fab.is-edge-l,.lx-fab.is-edge-r{transform:translate(-50%,-50%) scale(.96);box-shadow:0 8px 20px -14px #12483c80,inset 0 1px 0 #ffffffeb}.lx-fab.is-edge-l .sp,.lx-fab.is-edge-r .sp{opacity:.68}.lx-fab.is-edge-l .core,.lx-fab.is-edge-r .core{font-size:10.5px;letter-spacing:.06em}body.is-night .lx-fab{background:radial-gradient(circle at 36% 28%,#3c524f,#1d2c2e);border-color:#93c8e066;box-shadow:0 14px 30px -12px #00000099,inset 0 1px 0 #ffffff14}body.is-night .lx-fab .core{color:#dfeae8}body.is-night .lx-fab .sp{border-color:#93c8e05c}@keyframes lxSpin{to{transform:rotate(360deg)}}.lx-ring{position:fixed;inset:0;z-index:44;pointer-events:none}.lx-track{position:absolute;border-radius:50%;border:1px dashed #7fc8b657;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(.72);transition:opacity .4s ease,transform .55s cubic-bezier(.2,.9,.2,1)}.lx-ring.is-open .lx-track{opacity:1;transform:translate(-50%,-50%) scale(1)}body.is-night .lx-track{border-color:#93c8e047}.lx-ring[hidden]{display:none}.lx-n{position:absolute;width:50px;height:50px;padding:0;border-radius:50%;pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid #7fc8b680;cursor:pointer;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle at 36% 28%,#fffffffc,#e4f4eff5);backdrop-filter:blur(7px) saturate(1.06);-webkit-backdrop-filter:blur(7px) saturate(1.06);box-shadow:0 8px 20px -8px #12483c66,0 0 0 1px #ffffff8c,inset 0 1px 0 #fffffff2;opacity:0;transform:translate(-50%,-50%) scale(.24);transition:transform .54s cubic-bezier(.18,.92,.24,1.04),opacity .32s ease,box-shadow .3s,background .3s}.lx-ring.is-open .lx-n{opacity:1;transform:translate(-50%,-50%) scale(1)}.lx-n:hover{box-shadow:0 14px 26px -12px #12483c80,0 0 0 4px #7fc8b624}.lx-n b{font-family:var(--serif);font-weight:400;font-size:13px;letter-spacing:.04em;color:#20514a;line-height:1}.lx-n em{font-family:var(--sans);font-style:normal;font-size:7.5px;letter-spacing:.02em;color:#5d716d;margin-top:3px}body.is-night .lx-n{background:radial-gradient(circle at 36% 28%,#3a4e4cfa,#212e30f5);border-color:#93c8e04c;box-shadow:0 10px 22px -12px #0000008c,inset 0 1px 0 #ffffff12}body.is-night .lx-n b{color:#d9e8e4}body.is-night .lx-n em{color:#adbeb9}.lx-card{position:fixed;z-index:46;width:min(92vw,384px);max-height:min(80vh,720px);--w-ink:#243734;--w-mut:#7d908c;--w-line:#7fc8b64c;display:flex;flex-direction:column;border-radius:20px;overflow:hidden;color:var(--w-ink);background:linear-gradient(168deg,#fdfffe,#edf7f3);box-shadow:0 28px 64px -26px #0c302880,0 0 0 1px #7fc8b64c,inset 0 1px 0 #ffffffe6;opacity:0;transform:scale(.95);transform-origin:60% 100%;transition:opacity .28s ease,transform .5s cubic-bezier(.2,.9,.2,1)}.lx-card[hidden]{display:none}.lx-card.is-open{opacity:1;transform:none}body.is-night .lx-card{--w-ink:#e6efec;--w-mut:#9db1ac;--w-line:#93c8e038;background:linear-gradient(168deg,#233130,#141f21);box-shadow:0 28px 64px -26px #0000009e,0 0 0 1px #93c8e038,inset 0 1px 0 #ffffff0f}.lx-card-bar{flex:0 0 auto;display:flex;align-items:center;gap:6px;height:34px;padding:0 7px;cursor:grab;touch-action:none;border-bottom:1px solid var(--w-line);background:linear-gradient(180deg,#ffffff8c,#ffffff00)}.lx-card-bar:active{cursor:grabbing}body.is-night .lx-card-bar{background:linear-gradient(180deg,#ffffff12,#ffffff00)}.lx-cb-idx{appearance:none;flex:0 0 auto;display:flex;align-items:center;gap:5px;padding:3px 8px;border-radius:999px;border:1px solid var(--w-line);background:#ffffff8c;cursor:pointer;font-family:inherit;transition:background .3s}.lx-cb-idx:hover{background:#7fc8b62e}.lx-cb-idx b{font-family:var(--serif);font-weight:400;font-size:11px;letter-spacing:.05em;color:#2c5750}.lx-cb-idx em{font-family:var(--sans);font-style:normal;font-size:7.5px;color:#80938f}body.is-night .lx-cb-idx{background:#ffffff12}body.is-night .lx-cb-idx b{color:#d9e8e4}.lx-cb-grip{flex:1;height:16px;pointer-events:none;background-image:radial-gradient(circle at 3px 3px,#7fc8b68c 1.1px,transparent 1.3px);background-size:9px 9px;background-position:50% 0;background-repeat:repeat-x;opacity:.65}.lx-cb-btn{appearance:none;flex:0 0 auto;width:24px;height:24px;padding:0;border-radius:50%;border:1px solid var(--w-line);background:#ffffff80;color:var(--w-mut);font-family:var(--sans);font-size:9px;cursor:pointer;transition:background .3s,color .3s}.lx-cb-btn:hover{background:#7fc8b62e;color:var(--w-ink)}.lx-cb-btn.is-x{font-family:var(--serif);font-size:13px;line-height:1}.lx-cb-btn.is-on{background:#7fc8b64c;color:var(--w-ink)}body.is-night .lx-cb-btn{background:#ffffff12}.lx-tline{flex:0 0 auto;display:flex;align-items:center;gap:7px;height:28px;padding:1px 13px 0;border-bottom:1px solid #7fc8b638;cursor:pointer;background:linear-gradient(180deg,#ffffff6b,#ffffff00)}.lx-tline[hidden]{display:none}.lx-tline::before{content:\"\";flex:0 0 auto;width:5px;height:5px;border-radius:50%;background:#7fc8b6;box-shadow:0 0 0 3px #7fc8b629}.lx-tline b{font-family:var(--serif);font-weight:400;font-size:11.5px;letter-spacing:.13em;color:#3d5651;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-tline em{flex:0 0 auto;margin-left:auto;font-style:normal;font-size:9.5px;letter-spacing:.05em;color:#8fa19d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:44%}body.is-night .lx-tline{background:linear-gradient(180deg,#ffffff0f,#ffffff00);border-bottom-color:#93c8e02e}body.is-night .lx-tline b{color:#dce9e5}body.is-night .lx-tline em{color:#93a8a4}.lx-status.tline-on .lx-st-meta{opacity:0;pointer-events:none}.lx-nowpop{position:absolute;z-index:8;left:9px;right:9px;top:72px;padding:10px 14px 11px;border-radius:13px;background:#fdfffeed;backdrop-filter:blur(16px) saturate(1.05);-webkit-backdrop-filter:blur(16px) saturate(1.05);box-shadow:0 14px 34px -18px #0c30286b,0 0 0 1px #7fc8b63d;opacity:0;transform:translateY(-5px);pointer-events:none;transition:opacity .26s,transform .3s}.lx-nowpop.is-on{opacity:1;transform:none;pointer-events:auto}.lx-nowpop[hidden]{display:none}.lx-np-t{font-family:var(--serif);font-weight:400;font-size:13.5px;letter-spacing:.14em;color:#2c5750}.lx-np-s{margin-top:5px;font-size:9.5px;letter-spacing:.05em;color:#7d908c;line-height:1.6}body.is-night .lx-nowpop{background:#1c2828e6;box-shadow:0 14px 34px -18px #00000099,0 0 0 1px #93c8e033}body.is-night .lx-np-t{color:#dce9e5}body.is-night .lx-np-s{color:#93a8a4}.lx-card-body{position:relative;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:8px 9px 12px}.lx-card-body .sec{display:none;margin:0}.lx-card-body .sec.is-on{display:block;animation:lxIn .5s cubic-bezier(.2,.85,.2,1)}@keyframes lxIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}.lx-card-body .sec-stage{background:none;border:0;box-shadow:none;padding:0;border-radius:0}.lx-fab:focus-visible,.lx-n:focus-visible,.lx-cb-idx:focus-visible,.lx-cb-btn:focus-visible{outline:1px solid #7fc8b6bf;outline-offset:3px}</style></head><body>\n<script>\n/* 楼层里（酒馆助手把这段渲染进 iframe）一切 fixed 定位都会错位，先打标记 */\n(function () {\ntry { if (window.top !== window.self) document.documentElement.classList.add('is-frame'); }\ncatch (e) { document.documentElement.classList.add('is-frame'); }\n})();\n</script>\n<template id=\"lxRaw\"></template><button class=\"lx-fab\" id=\"lxFab\" type=\"button\" aria-label=\"打开组件序号\"><span class=\"sp\"><i></i></span><span class=\"core\" id=\"lxFabCore\">组件</span></button><div class=\"lx-ring\" id=\"lxRing\" hidden><div class=\"lx-track\" id=\"lxTrack\"></div><button class=\"lx-n\" type=\"button\" data-goto=\"1\"><b>01</b><em>状态卡</em></button><button class=\"lx-n\" type=\"button\" data-goto=\"2\"><b>02</b><em>日历</em></button><button class=\"lx-n\" type=\"button\" data-goto=\"3\"><b>03</b><em>计划日记</em></button><button class=\"lx-n\" type=\"button\" data-goto=\"4\"><b>04</b><em>自由卡</em></button><button class=\"lx-n\" type=\"button\" data-goto=\"5\"><b>05</b><em>查手机</em></button></div><div class=\"lx-card\" id=\"lxCard\" hidden><div class=\"lx-card-bar\" id=\"lxCardBar\"><button class=\"lx-cb-idx\" id=\"lxCardIdx\" type=\"button\" aria-label=\"回到序号\"><b>01</b><em>状态卡</em></button><i class=\"lx-cb-grip\"></i><button class=\"lx-cb-btn is-x\" id=\"lxCardClose\" type=\"button\" aria-label=\"关上\">×</button></div><div class=\"lx-tline\" id=\"lxTline\" hidden><b id=\"lxTlineMain\">【第几日 · 什么时候】</b><em id=\"lxTlineSub\">【天气】</em></div><div class=\"lx-nowpop\" id=\"lxNowPop\" hidden><div class=\"lx-np-t\" id=\"lxNpT\">【第几日 · 什么时候】</div><div class=\"lx-np-s\" id=\"lxNpS\">【天气 · 季节 · 这是在哪儿】</div></div><div class=\"lx-card-body mes\" id=\"lxCardBody\"><section class=\"sec\" data-sec=\"1\"><div class=\"sec-stage\"><div class=\"lx-status\"><i class=\"lx-glow\"></i><i class=\"lx-sheen\"></i><div class=\"lx-sweep\"><span></span></div><canvas class=\"lx-fx\"></canvas><div class=\"lx-wx\"></div><div class=\"lx-data\" hidden>Time:\nWeather:\nSeason:</div><div class=\"lx-st-why\" hidden>好感度｜【正文里那件让好感变了的事】｜【ta 心里那句，第一人称】\n信任值｜【哪句话让 ta 松了一点防线】｜【ta 没说出来但确实想了】\n体力｜【这几天怎么被耗掉的】｜【ta 嘴上不承认的那句】\n欲望｜【什么把这个念头勾起来】｜【ta 想做的和不敢说的】</div><div class=\"lx-st-pop\" hidden aria-hidden=\"true\"><div class=\"lx-pop-card\"><div class=\"lx-pop-top\"><span class=\"lx-pop-lab\">好感度</span><button class=\"lx-pop-x\" type=\"button\" aria-label=\"关上\">×</button></div><div class=\"lx-pop-num\"><b>【62】</b><em>【+3】</em></div><div class=\"lx-pop-row\"><span class=\"lx-pop-k\">为什么变了</span><p class=\"lx-pop-v\">【正文里那件让 ta 变的事】</p></div><div class=\"lx-pop-row\"><span class=\"lx-pop-k\">ta 的想法</span><p class=\"lx-pop-v is-quote\">【ta 心里那句，第一人称】</p></div></div></div><div class=\"lx-st-flip\" tabindex=\"0\" role=\"group\" aria-label=\"角色状态卡，点一下翻到背面\"><div class=\"lx-st-face lx-st-face-front\"><div class=\"lx-st-head\"><div class=\"lx-st-ava\">首</div><div class=\"lx-st-id\"><div class=\"lx-st-name\">【角色名】</div><div class=\"lx-st-role\">【身份 / 一句话定义】</div></div><div class=\"lx-st-meta\" hidden><b></b><span></span><em>【节气 · 月相】</em></div></div><div class=\"lx-st-stats\"><button class=\"lx-stat\" type=\"button\" data-k=\"aff\" data-v=\"62\" data-d=\"+3\" aria-label=\"好感度，点开看这次为什么变\"><span class=\"lx-stat-top\"><span class=\"lx-stat-lab\">好感度</span><em class=\"lx-stat-d\">【+3】</em></span><span class=\"lx-stat-val\"><b>【62】</b></span><i class=\"lx-stat-bar\"><b></b></i></button><button class=\"lx-stat\" type=\"button\" data-k=\"trust\" data-v=\"48\" data-d=\"-1\" aria-label=\"信任值，点开看这次为什么变\"><span class=\"lx-stat-top\"><span class=\"lx-stat-lab\">信任值</span><em class=\"lx-stat-d\">【-1】</em></span><span class=\"lx-stat-val\"><b>【48】</b></span><i class=\"lx-stat-bar\"><b></b></i></button><button class=\"lx-stat\" type=\"button\" data-k=\"sta\" data-v=\"72\" data-d=\"+2\" aria-label=\"体力，点开看这次为什么变\"><span class=\"lx-stat-top\"><span class=\"lx-stat-lab\">体力</span><em class=\"lx-stat-d\">【+2】</em></span><span class=\"lx-stat-val\"><b>【72】</b></span><i class=\"lx-stat-bar\"><b></b></i></button><button class=\"lx-stat\" type=\"button\" data-k=\"des\" data-v=\"55\" data-d=\"+4\" aria-label=\"欲望，点开看这次为什么变\"><span class=\"lx-stat-top\"><span class=\"lx-stat-lab\">欲望</span><em class=\"lx-stat-d\">【+4】</em></span><span class=\"lx-stat-val\"><b>【55】</b></span><i class=\"lx-stat-bar\"><b></b></i></button><button class=\"lx-stat\" type=\"button\" data-k=\"fls\" data-v=\"40\" data-d=\"+6\" aria-label=\"心动，点开看这次为什么变\"><span class=\"lx-stat-top\"><span class=\"lx-stat-lab\">心动</span><em class=\"lx-stat-d\">【+6】</em></span><span class=\"lx-stat-val\"><b>【40】</b></span><i class=\"lx-stat-bar\"><b></b></i></button><button class=\"lx-stat\" type=\"button\" data-k=\"san\" data-v=\"68\" data-d=\"-8\" aria-label=\"理智，点开看这次为什么变\"><span class=\"lx-stat-top\"><span class=\"lx-stat-lab\">理智</span><em class=\"lx-stat-d\">【-8】</em></span><span class=\"lx-stat-val\"><b>【68】</b></span><i class=\"lx-stat-bar\"><b></b></i></button></div><div class=\"lx-st-field\"><span class=\"lx-st-lab\">没 说 出 口</span><div class=\"lx-st-hush\">【刚咽回去的那半句，越短越准】</div></div><div class=\"lx-st-wish\" role=\"button\" tabindex=\"0\" aria-label=\"点一下，翻到背面\"><div class=\"lx-st-wish-head\"><div class=\"lx-wish-labs\"><span class=\"lx-st-lab lx-wish-lab-front\">想做 但不敢做的事</span><span class=\"lx-st-lab lx-wish-lab-back\">真 正 的 原 因</span></div><span class=\"lx-st-wish-hint\">轻点翻面</span></div><i class=\"lx-wish-sheen\"></i><div class=\"lx-st-wish-body\"><div class=\"lx-st-wish-face\"><div class=\"lx-st-wish-txt\"><span class=\"lx-q\">“</span>【那件一直想做、却始终没做的事】<span class=\"lx-q\">”</span></div></div><div class=\"lx-st-wish-face lx-st-wish-back\"><div class=\"lx-st-wish-txt\">【真正拦着 ta 的原因】</div><div class=\"lx-st-wish-sub\">【连 ta 自己都不太敢承认的那半句】</div></div></div></div><div class=\"lx-st-face-hint\">轻点翻面 · 这一处</div></div><div class=\"lx-st-face lx-st-face-back\"><div class=\"lx-hr-head\"><div class=\"lx-hr-place\">【地点 · 这一处叫什么】</div><div class=\"lx-hr-time\">【第几日 · 什么时候】</div></div><div class=\"lx-hr-weather\"><span class=\"lx-hr-wk\">【天气】</span><span class=\"lx-hr-temp\">【温度】</span><span class=\"lx-hr-desc\">【风 / 潮 / 光】</span></div><div class=\"lx-hr-line\">【这一刻的光、声音、气味——一句话】</div><div class=\"lx-hr-foot\"><span>【周围 · 一句话】</span><span>【人声 · 一句话】</span><span>【气味 · 一句话】</span></div><div class=\"lx-hr-div\"></div><div class=\"lx-hr-field\"><span class=\"lx-hr-lab\">明 日</span><div class=\"lx-hr-tmw\"><span class=\"lx-hr-wk\">【明天的天气】</span><span class=\"lx-hr-temp\">【温度】</span><span class=\"lx-hr-desc\">【风向 / 要不要带伞】</span></div></div><div class=\"lx-hr-field\"><span class=\"lx-hr-lab\">历史上的今天</span><div class=\"lx-hr-his\">【某年的今天 · 那天发生过的一件事】</div><div class=\"lx-hr-his-sub\">【同一天的另一件小事，可以不写】</div></div><div class=\"lx-hr-note\"><span class=\"lx-hr-lab\">寄 语</span><div class=\"lx-hr-note-txt\">【就这一刻，AI 想对你说的一句话】</div><div class=\"lx-hr-note-sign\">—— 【署名 / 谁在说】</div></div><div class=\"lx-st-face-hint\">轻点翻回 · 角色</div></div></div></div></div></section><section class=\"sec\" data-sec=\"2\"><div class=\"sec-stage\"><div class=\"lx-cal\" data-mode=\"day\"><div class=\"lx-cal-head\"><span class=\"lx-cal-title\">十一月<em>2026</em></span><span class=\"lx-cal-meta\">共 <b>30</b> 天</span><button class=\"lx-cal-edit\" type=\"button\" aria-label=\"改这一天的标注\">改</button></div><div class=\"lx-cal-week\"><span class=\"lx-wk\">日</span><span class=\"lx-wk\">一</span><span class=\"lx-wk\">二</span><span class=\"lx-wk\">三</span><span class=\"lx-wk\">四</span><span class=\"lx-wk\">五</span><span class=\"lx-wk\">六</span></div><div class=\"lx-cal-grid\"></div><div class=\"lx-cal-editor\" hidden><div class=\"lx-ce-what\"><span class=\"lx-ce-date\">【日期】</span><i>·</i><b class=\"lx-ce-tip\">写下这天是什么</b></div><div class=\"lx-ce-kinds\"><button class=\"lx-ce-kind\" type=\"button\" data-k=\"fest\">节日</button><button class=\"lx-ce-kind\" type=\"button\" data-k=\"mem\">纪念</button><button class=\"lx-ce-kind\" type=\"button\" data-k=\"bday\">生日</button><button class=\"lx-ce-kind\" type=\"button\" data-k=\"none\">清掉</button></div><input class=\"lx-ce-input\" type=\"text\" maxlength=\"6\" placeholder=\"写个名字\" /><div class=\"lx-ce-acts\"><button class=\"lx-ce-act\" type=\"button\" data-do=\"save\">存下</button><button class=\"lx-ce-act is-dim\" type=\"button\" data-do=\"auto\">恢复自动</button><button class=\"lx-ce-act is-dim\" type=\"button\" data-do=\"close\">×</button></div></div><div class=\"lx-cal-foot\"><div class=\"lx-cal-l1\"><span class=\"lx-cal-today\">今天<b>—</b>—</span><span class=\"lx-cal-count\">已过 0 / 30</span></div><div class=\"lx-cal-cd\"><span class=\"lx-cd-lead\">距</span><span class=\"lx-cd-what\">【那个日子】</span><span class=\"lx-cd-lead\">还有</span><span class=\"lx-cd-num\">0</span><span class=\"lx-cd-lead\">天</span></div></div><div class=\"lx-cal-hint\">轻点 · 看这一周</div><div class=\"lx-cal-data\" hidden>11-05 立冬\n11-12 第一次见面的那天\n11-18 沈青禾的生日\n倒数 12-25 【那个日子】</div></div></div></section><section class=\"sec\" data-sec=\"3\"><div class=\"sec-stage\"><div class=\"lx-plan\" data-mode=\"day\"><i class=\"lx-glow\"></i><div class=\"lx-flip\" tabindex=\"0\" role=\"group\" aria-label=\"计划与日记，点一下翻面\"><div class=\"lx-face lx-face-front\"><div class=\"lx-pl-head\"><span class=\"lx-pl-lab\">计 划</span><span class=\"lx-pl-count\"><b>0</b><i>/</i><span>0</span></span></div><div class=\"lx-pl-list\"></div><div class=\"lx-face-hint\">轻点翻面 · 日记</div></div><div class=\"lx-face lx-face-back\"><div class=\"lx-dy-head\"><span class=\"lx-dy-lab\">日 记</span><span class=\"lx-dy-date\">【第三日 · 阴】</span></div><div class=\"lx-dy-body\"><div class=\"lx-dy-paper\"><p class=\"lx-dy-p\">【日记正文，不少于一百五十字。写这一天里 ta 看见的、忍住的、反复想起来的那件小事，写到具体的东西上，别写总结。】</p></div></div><div class=\"lx-dy-foot\"><span class=\"lx-dy-left\"><span class=\"lx-dy-word\">共 0 字</span><span class=\"lx-dy-hint\">轻点翻回</span></span><span class=\"lx-dy-sign\">—— 【ta】</span></div></div></div><div class=\"lx-pl-data\" hidden>Time: 【第三日 · 黄昏】\nSeason: 【秋】\n【已经办成的那件小事】 ·完成\n【正在做的，写到一半】 ·进行中\n【还没动手的一件小事】\n【想做，但排在很后面】</div><div class=\"lx-dy-data\" hidden>Date: 【第三日 · 阴】\n今天【地点】那边一直【天气】，【某一件很小的声响】一直没停。我把【手上的那件事】又做了一遍，走到一半停下来，才发现自己其实一直在等你回来把那句话说完。\n你走的时候没有回头，我站在原地数了很久的【某个声音】，数到【某个数字】就数不下去了。后来我把【某样东西】收进【某个地方】，跟自己说明天再拿出来。其实我知道，明天我大概还是会把它取出来，放在你一进门就会看见的地方。\n如果那时候你肯抬头看我一眼，我大概就什么都不问了。\n—— 【ta】</div></div></div></section><section class=\"sec\" data-sec=\"4\"><div class=\"sec-stage\"><div class=\"lx-free\" data-skin=\"glass\"><div class=\"lx-free-body\"><h2>【标题：这一段叫什么】</h2><p>【正文从这里开始。题材不限，一段通告、一则传闻、半页日记、一首短诗都行；要写多长写多长，壳会自己把它排齐。】</p><blockquote><p>【被引用的那一句话，原话就是这样。】</p><cite>——【说话的人】</cite></blockquote><p>里面可以随手混着用 <mark>高亮</mark>、<strong>重一点的字</strong>、<em>轻一点的字</em>、<small>小注</small>。</p><ul><li>【一条】</li><li>【再一条】</li></ul><table><tr><th>项目</th><th>时间</th></tr><tr><td>【某件事】</td><td>【某个时辰】</td></tr><tr><td>【另一件事】</td><td>【另一个时辰】</td></tr></table><figure><svg viewBox=\"0 0 200 70\" width=\"100%\" height=\"70\"><rect x=\"0\" y=\"0\" width=\"200\" height=\"70\" rx=\"10\" fill=\"rgba(127,200,182,.14)\"/><circle cx=\"36\" cy=\"35\" r=\"14\" fill=\"rgba(227,151,164,.5)\"/><path d=\"M60 48 L88 20 L116 48 Z\" fill=\"rgba(127,200,182,.42)\"/><line x1=\"130\" y1=\"46\" x2=\"182\" y2=\"46\" stroke=\"rgba(120,130,150,.35)\"/><line x1=\"130\" y1=\"34\" x2=\"172\" y2=\"34\" stroke=\"rgba(120,130,150,.2)\"/></svg><figcaption>【图注：这张图是什么】</figcaption></figure><details><summary>【展开看一条注】</summary><p>【注里的内容，不展开也读得下去。】</p></details><p><small>【日期 · 出处】</small></p></div></div></div></section><section class=\"sec\" data-sec=\"5\"><div class=\"sec-stage\"><div class=\"lx-ph\" data-mode=\"day\"><div class=\"lx-ph-frame\"><div class=\"lx-ph-screen\"><span class=\"lx-ph-island\"></span><div class=\"lx-ph-bar\"><button class=\"lx-ph-lockbtn\" type=\"button\" aria-label=\"锁屏\"></button><span class=\"lx-ph-time\">【21:04】</span><span class=\"lx-ph-icons\"><span class=\"lx-ph-sig\"><i></i><i></i><i></i><i></i></span><span class=\"lx-ph-bat\"></span></span></div><div class=\"lx-ph-tabs\"></div><div class=\"lx-ph-body\"></div><div class=\"ph-read\" role=\"button\" tabindex=\"0\" aria-label=\"书摘，点一下展开批注\"><div class=\"ph-read-head\"><span class=\"ph-read-lab\">在读</span><b>【书名】</b><i class=\"ph-read-au\">【作者】</i></div><p class=\"ph-read-q\">【摘的那一句】</p><div class=\"ph-read-prog\"><span class=\"ph-read-bar\"><b></b></span><span class=\"ph-read-meta\">读到 <b class=\"ph-read-pct\">【42%】</b><i>·</i>第 <b class=\"ph-read-times\">【3】</b> 次</span></div><div class=\"ph-read-note\"><span class=\"ph-read-note-lab\">批</span><p class=\"ph-read-note-txt\">【ta 在这句旁边写下的那行：先写了半句，又把那半句划掉，换成更轻的一句，墨迹在纸背面透出一小块，像把话咽回去时留下的】</p></div></div><div class=\"lx-ph-home\"><i></i></div><div class=\"ph-lock\"><div class=\"ph-lock-vitals\"><span class=\"lx-ph-sig\"><i></i><i></i><i></i><i></i></span><span class=\"lx-ph-bat\"></span><b class=\"ph-lock-pct\">72%</b></div><div class=\"ph-lock-clock\">【21:04】</div><div class=\"ph-lock-date\">【今天 · 星期几】</div><div class=\"ph-lock-wx\">【天气 · 温度】</div><div class=\"ph-lock-hero\"><span class=\"ph-lock-app\"><i></i>【消息 · 刚刚】</span><b>【置顶的那一条】</b><p>【通知里的正文，一两句就够，剩下的留在点开之后】</p></div><div class=\"ph-lock-stack\"></div><div class=\"ph-lock-foot\"><i></i>上滑解锁 · 轻点也行</div></div></div></div><div class=\"lx-ph-cap\">【ta 的手机】</div><div class=\"lx-ph-book\" hidden>【书名】｜【作者】\n【摘的那一句，两行以内最好】</div><div class=\"lx-ph-data\" hidden>[消息]\n【联系人】｜【最后那句没回的话】｜21:04｜未读\n【另一个人】｜【一句很短的话】｜昨天\n【家里人】｜【一句家常】｜周一\n【群名，随便叫】｜【群里最后那句没人接的话】｜上周｜群\n[通话]\n【联系人】｜未接｜00:32\n【另一个人】｜呼出｜12:08\n【家里人】｜接听｜09:12\n[备忘]\n# 【这一条叫什么】\n【备忘的正文，写到一半停住也行】\n【也许还有第二段，最后一句往往是没写完的】\n【日期】\n[相册]\n【某一天的日期】\n【某一天的日期】\n【某一天的日期】\n【某一天的日期】\n【某一天的日期】\n【某一天的日期】\n[足迹]\n【去了哪里】｜19:40\n【另一个地方】｜15:10\n【再一个】｜08:20\n[记录]\n【这笔钱去哪儿了】｜-128.00｜21:04｜!\n【这一笔是什么】｜-36.00｜18:20\n【谁转来的】｜+520.00｜昨天\n【一笔说不清的】｜-9.90｜周一\n[浏览]\n【搜过的词】｜21:03｜看了 4 条\n【另一个词，更短】｜昨天｜看了 【几条】\n【一个只搜了一次的词】｜周一｜看了 【一条】</div></div></div></section></div></div><style>.lx-status{--ink:#4a4a55;--muted:#9a9aa8;--accent:#7fc8b6;--accent-soft:#e6f3ef;--warm:#f3b8b0;--line:#78829624;--glass:#ffffff66;--glass-line:#ffffff94;--shadow:0 6px 22px #96aabe24;--ease:cubic-bezier(.32,.02,.22,1);--lx-beat:5.6s;--lx-morph:3.1s;--serif:\"JiangChengLvDongSong\",\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;--sans:\"Avenir Next\",\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",sans-serif;--sheen-x:50%;--sheen-y:0%;--sheen-a:.26;box-sizing:border-box;width:min(100%,340px);margin:.6em auto;padding:15px 16px 14px;position:relative;overflow:hidden;color:var(--ink);font-family:var(--serif);font-weight:400;background-color:var(--glass);backdrop-filter:blur(14px) saturate(1.5);-webkit-backdrop-filter:blur(14px) saturate(1.5);border:1px solid var(--glass-line);border-radius:18px;box-shadow:var(--shadow);transition:background-color .5s cubic-bezier(.4,0,.3,1) .75s,border-color .62s cubic-bezier(.4,0,.3,1) .8s,box-shadow 1.8s cubic-bezier(.4,0,.3,1) .7s,color .34s cubic-bezier(.4,0,.2,1) 1.34s;-webkit-tap-highlight-color:transparent;isolation:isolate}.lx-status *,.lx-status *::before,.lx-status *::after{box-sizing:border-box}@property --g1x{syntax:'<percentage>';inherits:false;initial-value:50%}@property --g1y{syntax:'<percentage>';inherits:false;initial-value:-10%}@property --g2x{syntax:'<percentage>';inherits:false;initial-value:50%}@property --g2y{syntax:'<percentage>';inherits:false;initial-value:4%}@property --g1c{syntax:'<color>';inherits:false;initial-value:#ffffff66}@property --g2c{syntax:'<color>';inherits:false;initial-value:#ffffff00}@property --s1c{syntax:'<color>';inherits:false;initial-value:#ffffff00}@property --s2c{syntax:'<color>';inherits:false;initial-value:#ffffff00}.lx-glow{position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:17px;background:radial-gradient(122% 94% at var(--g1x) var(--g1y),var(--g1c),transparent 63%),radial-gradient(104% 76% at var(--g2x) var(--g2y),var(--g2c),transparent 60%),radial-gradient(120% 96% at 8% 106%,var(--s1c),transparent 60%),radial-gradient(92% 64% at 92% 2%,var(--s2c),transparent 58%);transition:--g1x 2.6s cubic-bezier(.5,.02,.3,1),--g1y 2.6s cubic-bezier(.5,.02,.3,1),--g2x 2.6s cubic-bezier(.5,.02,.3,1),--g2y 2.6s cubic-bezier(.5,.02,.3,1),--g1c 2.9s cubic-bezier(.5,.02,.3,1) .05s,--g2c 2.9s cubic-bezier(.5,.02,.3,1) .1s,--s1c 2.95s cubic-bezier(.5,.02,.3,1) .08s,--s2c 2.95s cubic-bezier(.5,.02,.3,1) .08s}.lx-status .lx-glow{--g1x:50%;--g1y:-12%;--g1c:#ffffff70;--g2x:50%;--g2y:6%;--g2c:#ecf8ff1f}.lx-status.is-dawn .lx-glow{--g1x:6%;--g1y:-18%;--g1c:#ffdebc99;--g2x:50%;--g2y:-4%;--g2c:#fff6e83d}.lx-status.is-noon .lx-glow{--g1x:50%;--g1y:-26%;--g1c:#ffffffb8;--g2x:88%;--g2y:108%;--g2c:#a0dccd2e}.lx-status.is-afternoon .lx-glow{--g1x:100%;--g1y:-16%;--g1c:#ffe2ba8f;--g2x:10%;--g2y:96%;--g2c:#fff0de1f}.lx-status.is-dusk .lx-glow{--g1x:100%;--g1y:112%;--g1c:#f09e748c;--g2x:10%;--g2y:2%;--g2c:#ee96a024}.lx-status.is-night .lx-glow{--g1x:12%;--g1y:-8%;--g1c:#96c3e133;--g2x:84%;--g2y:86%;--g2c:#5a6ea01a}.lx-status.is-deep .lx-glow{--g1x:22%;--g1y:-12%;--g1c:#7891c329;--g2x:78%;--g2y:92%;--g2c:#3c46781a}.lx-status.is-spring .lx-glow{--s1c:#ffbcd24c;--s2c:#bae8c633}.lx-status.is-summer .lx-glow{--s1c:#96e8e242;--s2c:#f0e1a029}.lx-status.is-autumn .lx-glow{--s1c:#f6b87047;--s2c:#d78c6924}.lx-status.is-winter .lx-glow{--s1c:#c8dcf652;--s2c:#d6e0f02e}.lx-status.is-spring:not(.is-night){border-color:#ffc6d294}.lx-status.is-summer:not(.is-night){border-color:#aae2da99}.lx-status.is-autumn:not(.is-night){border-color:#ecc29694}.lx-status.is-winter:not(.is-night){border-color:#c8daf09e}.lx-status.is-night.is-spring{border-color:#ffc6d229}.lx-status.is-night.is-summer{border-color:#aae2da29}.lx-status.is-night.is-autumn{border-color:#ecc29629}.lx-status.is-night.is-winter{border-color:#c8daf02e}.lx-sheen{position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:17px;background:linear-gradient(118deg,#ffffff00 26%,rgba(255,255,255,var(--sheen-a)) 44%,#ffffff00 62%);background-size:260% 260%;background-position:var(--sheen-x) var(--sheen-y);transition:background-position 2.8s var(--ease)}.lx-sweep{position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:17px;overflow:hidden;opacity:0}.lx-sweep>span{display:block;position:absolute;top:-20%;bottom:-20%;left:0;width:64%;background:linear-gradient(100deg,#ffffff00 16%,#fff9e875 50%,#ffffff00 84%);transform:translateX(-130%) skewX(-12deg)}.lx-sweep.run{animation:lxSweepFade 3s ease-in-out 1}.lx-sweep.run>span{animation:lxSweepMove 3s cubic-bezier(.36,.04,.26,.96) 1}@keyframes lxSweepFade{0%{opacity:0}28%{opacity:.72}62%{opacity:.58}100%{opacity:0}}@keyframes lxSweepMove{0%{transform:translateX(-135%) skewX(-12deg)}100%{transform:translateX(240%) skewX(-12deg)}}.lx-status.is-star-burst::after{animation:lxStarUp 3.2s ease-in-out 1}@keyframes lxStarUp{0%{opacity:0}46%{opacity:.8}100%{opacity:.35}}.lx-status.is-deep.is-star-burst::after{animation-name:lxStarUpDeep}@keyframes lxStarUpDeep{0%{opacity:0}35%{opacity:1}100%{opacity:.6}}.lx-wx{position:absolute;inset:0;z-index:1;border-radius:17px;pointer-events:none;opacity:0;transition:opacity 1.05s cubic-bezier(.4,.02,.2,1)}.lx-status.is-wx-sun .lx-wx{opacity:1;background:radial-gradient(125% 95% at 86% -8%,#ffe0a257,#ffe0a21a 46%,#ffe0a200 72%)}.lx-status.is-wx-cloud .lx-wx{opacity:1;background:linear-gradient(178deg,#a8c0ce33 0%,#a8c0ce0f 42%,#ffffff00 70%)}.lx-status.is-wx-overcast .lx-wx{opacity:1;background:linear-gradient(178deg,#8c9cac52 0%,#92a2b229 46%,#92a2b20a 76%,#ffffff00 100%)}.lx-status.is-wx-rain .lx-wx,.lx-status.is-wx-shower .lx-wx{opacity:1;background:linear-gradient(178deg,#8aa8c038 0%,#94b2c814 52%,#7896b429 100%)}.lx-status.is-wx-heavyrain .lx-wx{opacity:1;background:linear-gradient(178deg,#6c8aa847 0%,#7694b02e 48%,#607e9e42 100%)}.lx-status.is-wx-storm .lx-wx{opacity:1;background:linear-gradient(178deg,#54647e57 0%,#60728c38 44%,#4e5e764c 100%)}.lx-status.is-wx-snow .lx-wx{opacity:1;background:linear-gradient(178deg,#cee0f042 0%,#d6e5f31f 55%,#ffffff38 100%)}.lx-status.is-wx-sleet .lx-wx{opacity:1;background:linear-gradient(178deg,#c8daec42 0%,#cedcec1f 55%,#e2ecf633 100%)}.lx-status.is-wx-hail .lx-wx{opacity:1;background:linear-gradient(178deg,#c4d6e842 0%,#d6e4f024 60%,#ffffff1a 100%)}.lx-status.is-wx-fog .lx-wx{opacity:1;background:radial-gradient(70% 40% at 30% 32%,#d6dce64c,#d6dce600 70%),radial-gradient(80% 46% at 74% 64%,#ccd4e042,#ccd4e000 72%)}.lx-status.is-wx-haze .lx-wx{opacity:1;background:linear-gradient(176deg,#c6ba9e4c 0%,#c6ba9e29 46%,#c6ba9e0f 78%,#ffffff00 100%)}.lx-status.is-wx-sand .lx-wx{opacity:1;background:linear-gradient(164deg,#bc98604c 0%,#c4a26a38 52%,#b28e564c 100%)}.lx-status.is-wx-wind .lx-wx{opacity:1;background:linear-gradient(200deg,#baced838,#baced80f 55%,#ffffff00 80%)}.lx-status.is-wx-rainbow .lx-wx{opacity:1;background:radial-gradient(90% 60% at 12% 10%,#f0a09624,#f0a09600 62%),radial-gradient(90% 66% at 18% 16%,#96c8ac1f,#96c8ac00 66%),linear-gradient(178deg,#ffeed629,#ffeed600 62%)}.lx-status.is-night.is-wx-rain .lx-wx,.lx-status.is-night.is-wx-shower .lx-wx{background:linear-gradient(178deg,#7898b433,#607e9e3d)}.lx-status.is-night.is-wx-heavyrain .lx-wx{background:linear-gradient(178deg,#5c7a9847,#4662804c)}.lx-status.is-night.is-wx-storm .lx-wx{background:linear-gradient(178deg,#3e4e6861,#303e5657)}.lx-status.is-night.is-wx-snow .lx-wx,.lx-status.is-night.is-wx-sleet .lx-wx{background:linear-gradient(178deg,#8ca8c433,#6c88a829)}.lx-status.is-night.is-wx-haze .lx-wx{background:linear-gradient(176deg,#968a7042,#786e5a29)}.lx-status.is-night.is-wx-sand .lx-wx{background:linear-gradient(164deg,#92744652,#70583838)}.lx-status.is-night.is-wx-sun .lx-wx{opacity:0}.lx-fx{position:absolute;inset:0;z-index:1;width:100%;height:100%;display:block;pointer-events:none;border-radius:17px;-webkit-mask-image:linear-gradient(180deg,#000 0,#000 calc(100% - 62px),rgba(0,0,0,.62) calc(100% - 26px),rgba(0,0,0,0) 100%);mask-image:linear-gradient(180deg,#000 0,#000 calc(100% - 62px),rgba(0,0,0,.62) calc(100% - 26px),rgba(0,0,0,0) 100%)}.lx-status>*:not(.lx-glow):not(.lx-season):not(.lx-sheen):not(.lx-sweep):not(.lx-fx):not(.lx-wx):not(.lx-st-pop){position:relative;z-index:2}.lx-status::after{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:17px;opacity:0;transition:opacity .9s ease;background:radial-gradient(circle at 14% 16%,#ffffffb2 0 1px,transparent 1.4px),radial-gradient(circle at 78% 11%,#ffffff8c 0 1px,transparent 1.3px),radial-gradient(circle at 57% 6%,#ffffff80 0 .8px,transparent 1.2px),radial-gradient(circle at 88% 33%,#ffffff66 0 .8px,transparent 1.2px)}.lx-status::before{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:17px;opacity:0;background:radial-gradient(126% 104% at 50% 122%,var(--wash-a),transparent 64%),radial-gradient(104% 92% at 50% -18%,var(--wash-b),transparent 68%);--wash-a:#78709857;--wash-b:#ffc49e33}.lx-status.wash-dim::before{--wash-a:#342852eb;--wash-b:#684c7694}.lx-status.wash-bright::before{--wash-a:#ffe4c2f2;--wash-b:#fff8e8c7}.lx-status{--veil:.82}.lx-status.is-shifting::before{animation:lxSkyShift var(--lx-morph) cubic-bezier(.38,.02,.3,1) both}@keyframes lxSkyShift{0%{opacity:0}14%{opacity:calc(var(--veil) * .64)}26%{opacity:var(--veil)}46%{opacity:calc(var(--veil) * .94)}64%{opacity:calc(var(--veil) * .34)}100%{opacity:0}}.lx-status.is-shifting{text-shadow:0 0 12px #ffffff29}.lx-status.is-shifting.is-night{text-shadow:0 0 14px #14162247}.lx-status.is-shifting .lx-glow{animation:lxBreath calc(var(--lx-morph) * 1.06) cubic-bezier(.42,.02,.3,1) both}@keyframes lxBreath{0%{transform:scale(1)}44%{transform:scale(1.035)}100%{transform:scale(1)}}.lx-status.is-dawn{--sheen-x:0%;--sheen-y:-10%;--sheen-a:.34;--ink:#504a52;--muted:#a29aa4;--accent:#96c6bb;--accent-soft:#eff0e9;--warm:#eda89b;--line:#96828226;--glass:#fff9f670;--glass-line:#ffffff9e;--shadow:0 6px 22px #b4a09629}.lx-status.is-noon{--sheen-x:52%;--sheen-y:2%;--sheen-a:.30;--ink:#454e50;--accent:#74c9b2;--accent-soft:#e4f4ee;--glass:#ffffff85;--glass-line:#ffffffbd;--shadow:0 8px 26px #8caaaf2e}.lx-status.is-afternoon{--sheen-x:100%;--sheen-y:26%;--sheen-a:.34;--ink:#4e484a;--accent:#94c4b1;--accent-soft:#eef1e9;--warm:#efb39c;--line:#967d7826;--glass:#fffcf475}.lx-status.is-dusk{--sheen-x:118%;--sheen-y:78%;--sheen-a:.38;--ink:#534a50;--muted:#a89aa0;--accent:#cfa39b;--accent-soft:#f7ece8;--warm:#e79b8b;--line:#a073732b;--glass:#ffeee775;--glass-line:#fffaf694;--shadow:0 6px 22px #b98c822e}.lx-status.is-night{--sheen-x:26%;--sheen-y:6%;--sheen-a:.12;--ink:#e9e7f2;--muted:#a8a5bb;--accent:#93c8e0;--accent-soft:#93c8e024;--warm:#d99aa8;--line:#e6e6ff1f;--glass:#1e2130cc;--glass-line:#ffffff1a;--shadow:0 6px 22px #00000042}.lx-status.is-night::after{opacity:.35}.lx-status.is-deep{--sheen-x:42%;--sheen-y:0%;--sheen-a:.07;--ink:#dcdbe8;--muted:#8e8ba2;--accent:#7fa9cf;--accent-soft:#7fa9cf1f;--warm:#c08695;--line:#dcdcff1a;--glass:#10121edb;--glass-line:#ffffff12;--shadow:0 6px 22px #00000057}.lx-status.is-deep::after{opacity:.6}.lx-st-flip{position:relative;z-index:2;perspective:1700px;transition:height .92s cubic-bezier(.45,.02,.3,1);cursor:pointer;outline:none;touch-action:manipulation}.lx-st-face{backface-visibility:hidden;-webkit-backface-visibility:hidden;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .98s cubic-bezier(.5,.03,.3,1),opacity .3s ease,visibility 0s linear .49s}.lx-st-face-front{position:relative;visibility:visible}.lx-st-face-back{position:absolute;top:0;left:0;width:100%;transform:rotateY(180deg);visibility:hidden}.lx-st-flip.is-turning .lx-st-face{animation:lxStTurn 1.05s cubic-bezier(.45,.02,.3,1) both}@keyframes lxStTurn{0%{opacity:1}34%{opacity:.5}60%{opacity:.5}100%{opacity:1}}.lx-st-flip.is-flipped .lx-st-face-front{transform:rotateY(-180deg);visibility:hidden}.lx-st-flip.is-flipped .lx-st-face-back{transform:rotateY(0deg);visibility:visible;transition-delay:0s,0s,0s}.lx-stat-top{display:flex;align-items:baseline;justify-content:space-between;gap:3px}.lx-stat-d{flex:0 0 auto;font-style:normal;font-family:var(--sans);font-size:7.2px;letter-spacing:.02em;color:var(--muted);opacity:.78;white-space:nowrap;transition:color .5s ease,opacity .5s ease}.lx-st-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 6px;margin-top:13px}.lx-stat{position:relative;display:block;width:100%;padding:7px 7px 8px 8px;text-align:left;font-family:var(--sans);color:var(--ink);background:#ffffff42;border:1px solid var(--line);border-radius:10px;cursor:pointer;outline:none;overflow:hidden;-webkit-tap-highlight-color:transparent;transition:background .55s ease,border-color .55s ease,box-shadow .45s ease,transform .3s var(--ease)}.lx-stat:hover{background:#ffffff6b;border-color:#7fc8b65c}.lx-stat:active{transform:scale(.985)}.lx-stat:focus-visible{box-shadow:0 0 0 1px var(--accent) inset}.lx-stat-lab{flex:1 1 auto;min-width:0;display:block;font-size:7.2px;letter-spacing:.08em;color:var(--muted);opacity:.82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-stat-val{display:block;margin-top:1px;font-family:var(--serif);font-size:14.5px;line-height:1.2;letter-spacing:.01em;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-stat.is-void .lx-stat-val b{color:var(--muted);opacity:.45;font-size:15px;letter-spacing:.12em}.lx-stat.is-void .lx-stat-bar{opacity:.3}.lx-stat-val b{font-weight:400}.lx-stat.is-up .lx-stat-d{color:var(--accent);opacity:.95}.lx-stat.is-down .lx-stat-d{color:var(--warm);opacity:.95}@media (max-width:340px).lx-st-stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.lx-stat-val{font-size:16px}.lx-stat-bar{display:block;height:2px;margin-top:7px;border-radius:2px;background:#78829621;overflow:hidden}.lx-stat-bar b{display:block;width:var(--v,50%);height:100%;border-radius:2px;background:linear-gradient(90deg,#7fc8b6e0,#7fc8b66b);transition:width 1s var(--ease),background .6s ease}.lx-stat[data-k=\"sta\"] .lx-stat-bar b{background:linear-gradient(90deg,#f3b8b0e6,#f3b8b06b)}.lx-stat[data-k=\"des\"] .lx-stat-bar b{background:linear-gradient(90deg,#c4aad6e0,#c4aad666)}.lx-stat[data-k=\"fls\"] .lx-stat-bar b{background:linear-gradient(90deg,#eda3b5e6,#eda3b56b)}.lx-stat[data-k=\"san\"] .lx-stat-bar b{background:linear-gradient(90deg,#8fb0c9e0,#8fb0c966)}.lx-st-pop{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;padding:16px 14px;background:#ffffff0f;backdrop-filter:blur(2.5px);-webkit-backdrop-filter:blur(2.5px);opacity:0;pointer-events:none;transition:opacity .32s ease}.lx-st-pop[hidden]{display:none}.lx-st-pop.is-open{opacity:1;pointer-events:auto}.lx-pop-card{width:100%;max-width:262px;padding:13px 14px 14px;border-radius:14px;background:#ffffffbd;border:1px solid var(--glass-line);box-shadow:0 12px 34px #788ca538;transform:translateY(7px) scale(.985);transition:transform .38s var(--ease)}.lx-st-pop.is-open .lx-pop-card{transform:none}.lx-status.is-night .lx-pop-card,.lx-status.is-deep .lx-pop-card{background:#262b3eed;border-color:#96afd229}.lx-pop-top{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.lx-pop-lab{font-family:var(--sans);font-size:9px;letter-spacing:.2em;color:var(--accent);opacity:.9}.lx-status.is-night .lx-pop-lab,.lx-status.is-deep .lx-pop-lab{color:var(--accent);opacity:1}.lx-pop-x{flex:0 0 auto;width:20px;height:20px;margin:-3px -4px 0 0;padding:0;border:0;border-radius:50%;background:transparent;font-family:var(--sans);font-size:12px;line-height:1;color:var(--muted);opacity:.6;cursor:pointer}.lx-pop-x:hover{opacity:.95}.lx-pop-num{display:flex;align-items:baseline;gap:6px;margin:2px 0 9px}.lx-pop-num b{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1;letter-spacing:.02em;color:var(--ink)}.lx-pop-num em{font-style:normal;font-family:var(--sans);font-size:10px;letter-spacing:.03em;color:var(--muted)}.lx-pop-num.is-up em{color:var(--accent)}.lx-pop-num.is-down em{color:var(--warm)}.lx-pop-row{margin-top:8px;padding-top:8px;border-top:1px dashed var(--line)}.lx-pop-k{display:block;font-family:var(--sans);font-size:7.6px;letter-spacing:.18em;color:var(--muted);opacity:.75}.lx-pop-v{margin:3px 0 0;font-size:11.5px;line-height:1.7;letter-spacing:.02em;color:var(--ink);opacity:.92}.lx-pop-v.is-quote{padding-left:8px;border-left:2px solid #f3b8b08c}.lx-st-face-hint{margin-top:11px;text-align:right;font-family:var(--sans);font-size:8.5px;letter-spacing:.16em;color:var(--muted);opacity:.55}.lx-hr-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--line)}.lx-hr-place{flex:1 1 auto;min-width:0;font-size:14px;letter-spacing:.1em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-hr-time{flex:0 0 auto;font-family:var(--sans);font-size:9.5px;letter-spacing:.1em;color:var(--accent)}.lx-hr-weather{display:flex;align-items:baseline;gap:8px;padding:11px 2px 0}.lx-hr-wk{font-size:12.5px;letter-spacing:.06em}.lx-hr-temp{font-family:var(--sans);font-size:10.5px;color:var(--accent)}.lx-hr-desc{margin-left:auto;font-family:var(--sans);font-size:9px;letter-spacing:.04em;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-hr-line{margin-top:10px;padding:2px 0 2px 11px;border-left:1px solid var(--line);font-size:12px;line-height:1.9;letter-spacing:.02em}.lx-hr-foot{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.lx-hr-foot>span{font-family:var(--sans);font-size:8.5px;letter-spacing:.06em;color:var(--muted);padding:3px 8px;border:1px dashed var(--line);border-radius:99px;white-space:nowrap}.lx-hr-div{margin-top:13px;border-top:1px solid var(--line);opacity:.9}.lx-hr-field{padding-top:11px}.lx-hr-lab{display:block;font-family:var(--sans);font-size:9px;letter-spacing:.2em;color:var(--accent);opacity:.9;margin-bottom:4px}.lx-hr-tmw{display:flex;align-items:baseline;gap:7px}.lx-hr-tmw .lx-hr-wk{font-size:11.5px;letter-spacing:.04em}.lx-hr-tmw .lx-hr-temp{font-family:var(--sans);font-size:10px;color:var(--accent)}.lx-hr-tmw .lx-hr-desc{margin-left:auto;font-family:var(--sans);font-size:8.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-hr-his{font-size:11px;line-height:1.85;letter-spacing:.02em;padding-left:9px;border-left:1px solid var(--line)}.lx-hr-his-sub{margin-top:3px;padding-left:9px;font-family:var(--sans);font-size:9px;line-height:1.7;letter-spacing:.02em;color:var(--muted)}.lx-hr-note{margin-top:13px;padding:10px 12px 11px;border-radius:12px;background:var(--accent-soft);border:1px solid var(--line)}.lx-hr-note .lx-hr-lab{margin-bottom:5px}.lx-hr-note-txt{font-size:11.5px;line-height:1.9;letter-spacing:.02em}.lx-hr-note-sign{margin-top:6px;text-align:right;font-family:var(--sans);font-size:8.5px;letter-spacing:.08em;color:var(--muted);opacity:.85}@media (prefers-reduced-motion:reduce).lx-st-face,.lx-st-flip,.lx-glow,.lx-sheen,.lx-status{transition-duration:.01ms !important}.lx-st-flip.is-turning .lx-st-face{animation:none !important}.lx-status.is-shifting::before{animation-duration:.01ms !important}.lx-sweep.run,.lx-sweep.run>span{animation:none !important}.lx-st-meta em{display:block;font-style:normal;margin-top:2px;font-size:8.5px;letter-spacing:.12em;color:var(--muted);opacity:.78}.lx-st-hush{padding-left:10px;border-left:1px solid var(--line);font-size:12px;line-height:1.85;letter-spacing:.02em;color:var(--muted)}.lx-st-head{display:flex;align-items:center;gap:11px;padding-bottom:12px;border-bottom:1px solid var(--line)}.lx-st-ava{flex:0 0 auto;width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:16px;letter-spacing:.04em;color:var(--accent);background:var(--accent-soft);border:1px dashed #7fc8b673}.lx-st-id{flex:1 1 auto;min-width:0}.lx-st-name{font-size:18px;line-height:1.25;letter-spacing:.12em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-st-role{margin-top:3px;font-family:var(--sans);font-size:10.5px;letter-spacing:.08em;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-st-meta{flex:0 0 auto;max-width:104px;text-align:right;font-family:var(--sans);font-size:9px;line-height:1.5;letter-spacing:.05em;color:var(--muted)}.lx-st-meta b{display:block;font-weight:400;font-size:10px;letter-spacing:.08em;color:var(--accent)}.lx-st-meta[hidden]{display:none}.lx-st-field{padding:11px 2px 0}.lx-st-lab{display:block;font-family:var(--sans);font-size:9.5px;letter-spacing:.22em;color:var(--accent);opacity:.9;margin-bottom:4px}.lx-st-moodline{display:flex;align-items:flex-start;gap:7px;font-size:12.5px;line-height:1.75;letter-spacing:.02em}.lx-st-moodline>i{flex:0 0 auto;width:5px;height:5px;margin-top:.62em;border-radius:50%;background:var(--warm)}.lx-st-wish{margin-top:14px;padding:10px 11px 10px;border-radius:12px;border-left:2px solid var(--warm);background:linear-gradient(90deg,#f3b8b024,transparent 78%);cursor:pointer;position:relative;transition:background .95s ease,border-color .95s ease,box-shadow .5s ease;-webkit-tap-highlight-color:transparent;outline:none}.lx-st-wish:hover{box-shadow:0 0 0 1px #f3b8b02e inset}.lx-st-wish:focus-visible{box-shadow:0 0 0 1px var(--warm) inset}.lx-st-wish-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:4px}.lx-st-wish-head .lx-st-lab{margin-bottom:0;color:var(--warm);opacity:.95}.lx-st-wish-hint{flex:0 0 auto;font-family:var(--sans);font-size:9px;letter-spacing:.12em;color:var(--muted);opacity:.55;transition:opacity .5s ease}.lx-st-wish.is-flip .lx-st-wish-hint{opacity:.8}.lx-st-wish-body{position:relative;overflow:hidden;min-height:58px;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 13%,#000 87%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 13%,#000 87%,transparent 100%)}.lx-st-wish-face{min-height:58px;display:flex;flex-direction:column;justify-content:center;transition:transform .72s cubic-bezier(.22,.6,.2,1),opacity .5s cubic-bezier(.4,0,.2,1)}.lx-st-wish-back{position:absolute;inset:0;opacity:1;transform:translateY(104%);pointer-events:none;transition:transform .78s cubic-bezier(.22,.6,.2,1) .04s,opacity .6s ease}.lx-st-wish.is-flip .lx-st-wish-face:not(.lx-st-wish-back){transform:translateY(-104%);opacity:0;transition-delay:0s}.lx-st-wish.is-flip .lx-st-wish-back{transform:translateY(0);pointer-events:auto;transition-delay:.1s,0s}.lx-st-wish.is-flip{border-left-color:var(--accent);background:linear-gradient(90deg,#7fc8b621,transparent 78%)}.lx-wish-labs{position:relative;flex:1 1 auto;height:15px}.lx-wish-labs .lx-st-lab{position:absolute;left:0;top:0;margin:0;line-height:15px}.lx-wish-labs .lx-wish-lab-back{opacity:0;color:var(--accent) !important}.lx-st-wish.is-flip .lx-wish-lab-front{animation:lxLabOut .72s steps(1,end) both}.lx-st-wish.is-flip .lx-wish-lab-back{animation:lxLabIn .72s steps(1,end) both}@keyframes lxLabOut{0%,48%{opacity:1}49%,100%{opacity:0}}@keyframes lxLabIn{0%,48%{opacity:0}49%,100%{opacity:.95}}.lx-st-wish:active{transform:scale(.995);transition:transform .18s ease}}.lx-st-wish-txt{font-size:12.5px;line-height:1.85;letter-spacing:.02em;margin:0}.lx-st-wish-txt .lx-q{color:var(--warm);opacity:.55}.lx-st-wish-sub{margin-top:5px;font-size:10.5px;line-height:1.7;letter-spacing:.02em;color:var(--muted)}.lx-status .lx-st-name,.lx-status .lx-st-role,.lx-status .lx-st-moodline,.lx-status .lx-st-wish-txt,.lx-status .lx-st-wish-sub,.lx-status .lx-st-lab,.lx-status .lx-st-meta,.lx-status .lx-st-meta em,.lx-status .lx-st-hush,.lx-status .lx-st-ava,.lx-status .lx-hr-place,.lx-status .lx-hr-time,.lx-status .lx-hr-wk,.lx-status .lx-hr-temp,.lx-status .lx-hr-desc,.lx-status .lx-hr-line,.lx-status .lx-hr-foot>span,.lx-status .lx-hr-lab,.lx-status .lx-hr-tmw .lx-hr-wk,.lx-status .lx-hr-tmw .lx-hr-temp,.lx-status .lx-hr-tmw .lx-hr-desc,.lx-status .lx-hr-his,.lx-status .lx-hr-his-sub,.lx-status .lx-hr-div,.lx-status .lx-hr-note,.lx-status .lx-hr-note-txt,.lx-status .lx-hr-note-sign,.lx-status .lx-st-face-hint{transition:color .34s cubic-bezier(.4,0,.2,1) 1.34s,background-color 1.9s var(--ease) .2s,border-color 1.9s var(--ease) .2s,opacity .9s var(--ease)}char_status,char_plan,char_diary,char_phone,char_book,status,plan,diary,phone,book{display:none !important}.lx-st-why{display:none !important}</style><style>.lx-cal{--ink:#4a4a55;--muted:#9a9aa8;--accent:#7fc8b6;--accent-soft:#e6f3ef;--accent-breath:#dcefe8;--pink:#e3939f;--gold:#d9a86b;--band:#e397a44c;--line:#78829624;--veil:#ffffff8c;--glass:#ffffff66;--glass-line:#ffffff94;--shadow:0 6px 22px #96aabe24;--ease:cubic-bezier(.32,.02,.22,1);--lx-beat:5.6s;--serif:\"JiangChengLvDongSong\",\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;--sans:\"Avenir Next\",\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",sans-serif;box-sizing:border-box;width:min(100%,340px);margin:.6em auto;padding:14px 13px 10px;position:relative;overflow:hidden;isolation:isolate;color:var(--ink);font-family:var(--serif);font-weight:400;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;background:var(--glass);backdrop-filter:blur(14px) saturate(1.5);-webkit-backdrop-filter:blur(14px) saturate(1.5);border:1px solid var(--glass-line);border-radius:18px;box-shadow:var(--shadow);transition:background-color 1.4s var(--ease),border-color 1.4s var(--ease),color 1.2s var(--ease)}.lx-cal *,.lx-cal *::before,.lx-cal *::after{box-sizing:border-box}.lx-cal::before{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:17px;background:linear-gradient(118deg,#ffffff00 24%,#ffffff33 42%,#ffffff00 60%)}.lx-cal::after{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:17px;opacity:0;background:radial-gradient(120% 90% at 50% 110%,var(--veil),transparent 70%)}.lx-cal.is-turn::after{animation:lxCalWash 1.5s var(--ease) both}@keyframes lxCalWash{0%{opacity:0}30%{opacity:.92}62%{opacity:.82}100%{opacity:0}}.lx-cal.is-night{--ink:#e9e7f2;--muted:#a8a5bb;--accent:#93c8e0;--accent-soft:#93c8e021;--accent-breath:#93c8e036;--pink:#d596a6;--gold:#c99b64;--band:#d596a638;--line:#e6e6ff1f;--veil:#141724e6;--glass:#1e2130cc;--glass-line:#ffffff1a;--shadow:0 6px 22px #00000042}.lx-cal-head{position:relative;z-index:2;display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:0 2px 9px;border-bottom:1px solid var(--line)}.lx-cal-title{display:flex;align-items:baseline;gap:7px;min-width:0;font-size:17px;letter-spacing:.18em;line-height:1.2;white-space:nowrap;transition:letter-spacing .5s var(--ease)}.lx-cal-title em{font-style:normal;font-family:var(--sans);font-size:9.5px;letter-spacing:.1em;color:var(--muted)}.lx-cal-meta{flex:0 0 auto;font-family:var(--sans);font-size:9px;letter-spacing:.08em;color:var(--muted);white-space:nowrap}.lx-cal-meta b{font-weight:400;color:var(--accent);font-size:10px}.lx-cal-week,.lx-cal-grid{position:relative;z-index:2;display:grid;grid-template-columns:repeat(var(--cal-cols,7),minmax(0,1fr))}.lx-cal-week{padding:9px 0 3px}.lx-wk{text-align:center;font-family:var(--sans);font-size:9px;letter-spacing:.1em;color:var(--muted);opacity:.8}.lx-cal-grid{row-gap:1px}.lx-c-day{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;min-height:45px;padding:3px 0 4px;border-radius:9px;transition:background-color .5s var(--ease),opacity .5s var(--ease)}.lx-c-num{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;font-family:var(--sans);font-size:11.5px;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:.01em;transition:color .5s var(--ease),background-color .5s var(--ease),opacity .5s var(--ease)}.lx-c-tag{position:relative;z-index:1;display:block;width:auto;max-width:100%;margin-top:1px;padding:0 1px;text-align:center;font-family:var(--sans);font-size:clamp(7px,2.1vw,8.2px);line-height:1.25;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--muted);opacity:.72;transition:color .5s var(--ease),opacity .5s var(--ease)}.lx-c-tag[data-k=\"fest\"]{color:var(--pink);opacity:.95}.lx-c-tag[data-k=\"mem\"]{color:var(--accent);opacity:.9}.lx-c-tag[data-k=\"bday\"]{color:var(--gold);opacity:.92}.lx-c-tag[data-k=\"solar\"]{color:var(--ink);opacity:.5}.lx-c-day.is-fest::before{content:\"\";position:absolute;z-index:0;left:0;right:0;top:5px;bottom:5px;border-radius:10px;pointer-events:none;opacity:.62;background:linear-gradient(90deg,#ffffff00 0%,var(--band) 26%,var(--band) 74%,#ffffff00 100%);filter:blur(1.4px);transition:opacity .5s var(--ease)}.lx-c-day.is-past.is-fest::before{opacity:.34}.lx-c-day.is-today{background:var(--accent-soft);animation:lxCalBeat var(--lx-beat) ease-in-out infinite}@keyframes lxCalBeat{0%,100%{background-color:var(--accent-soft)}50%{background-color:var(--accent-breath,var(--accent-soft))}}.lx-c-day.is-today .lx-c-num{color:var(--accent)}.lx-c-day.is-today .lx-c-tag{opacity:.95}.lx-c-day.is-past .lx-c-num{opacity:.74}.lx-c-day.is-past .lx-c-tag{opacity:.55}.lx-c-day.is-past .lx-c-num::after{content:\"\";position:absolute;left:1px;right:1px;top:50%;height:1px;background:currentColor;opacity:.34;transform:rotate(-24deg) scaleX(0);transform-origin:left center;transition:none}.lx-c-day.is-past .lx-c-num::after{transform:rotate(-24deg) scaleX(1)}.lx-c-day.is-just-past .lx-c-num{animation:lxCalDim .9s var(--ease) both}.lx-c-day.is-just-past .lx-c-num::after{animation:lxCalCross .9s cubic-bezier(.3,.02,.2,1) .1s both}@keyframes lxCalDim{0%{opacity:.9}100%{opacity:.4}}@keyframes lxCalCross{0%{transform:rotate(-24deg) scaleX(0);opacity:.26}100%{transform:rotate(-24deg) scaleX(1);opacity:.34}}.lx-c-day.is-other{opacity:.46}.lx-c-day.is-other .lx-c-num{font-size:10.5px}.lx-c-day.is-other.is-past .lx-c-num{opacity:1}.lx-c-day.is-other.is-past .lx-c-num::after{display:none}.lx-cal-grid.is-swap-out{animation:lxCalOut .42s var(--ease) both}@keyframes lxCalOut{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-5px)}}.lx-cal-grid.is-swap-in{animation:lxCalIn .62s cubic-bezier(.3,.02,.2,1) both}@keyframes lxCalIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}.lx-cal-grid.is-week{display:flex;flex-direction:column;gap:2px;padding-top:8px}.lx-wk-row{display:grid;grid-template-columns:22px 46px auto 1fr;align-items:center;gap:8px;padding:7px 7px;border-radius:10px;transition:background-color .5s var(--ease),opacity .5s var(--ease)}.lx-wk-dow{font-family:var(--sans);font-size:9.5px;letter-spacing:.04em;color:var(--muted);opacity:.8;text-align:center}.lx-wk-num{font-family:var(--sans);font-size:15px;line-height:1;font-variant-numeric:tabular-nums;letter-spacing:.01em;white-space:nowrap;color:var(--ink)}.lx-wk-num i{font-style:normal;font-size:8px;letter-spacing:.02em;color:var(--muted);margin-left:2px;vertical-align:2px}.lx-wk-tag{font-family:var(--sans);font-size:8px;letter-spacing:.02em;white-space:nowrap;color:var(--muted);opacity:.55;overflow:hidden;text-overflow:ellipsis}.lx-wk-tag[data-k=\"fest\"]{color:var(--pink);opacity:.95}.lx-wk-tag[data-k=\"mem\"]{color:var(--accent);opacity:.9}.lx-wk-tag[data-k=\"bday\"]{color:var(--gold);opacity:.95}.lx-wk-note{justify-self:end;max-width:100%;font-size:8.5px;letter-spacing:.02em;color:var(--muted);opacity:.62;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lx-wk-row.is-past{opacity:.45}.lx-wk-row.is-today{background:var(--accent-soft)}.lx-wk-row.is-today .lx-wk-num{color:var(--accent)}.lx-wk-row.is-today .lx-wk-note{opacity:.8}.lx-cal-edit{flex:0 0 auto;margin-left:8px;padding:2px 7px 3px;border:1px solid var(--line);border-radius:20px;background:transparent;font-family:var(--sans);font-size:8.5px;letter-spacing:.12em;color:var(--ink);opacity:.55;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .3s ease,border-color .3s ease,background-color .3s ease}.lx-cal-edit:hover,.lx-cal-edit.is-on{opacity:1;border-color:var(--accent);background:var(--accent-soft)}body.is-night .lx-cal .lx-cal-edit,.lx-cal.is-night .lx-cal-edit{border-color:#ffffff29}.lx-cal.is-editing .lx-c-day{cursor:pointer}.lx-cal.is-editing .lx-c-day:hover .lx-c-num{color:var(--accent)}.lx-cal.is-editing .lx-c-day.is-written::before{content:\"\";position:absolute;top:4px;right:4px;width:3px;height:3px;border-radius:50%;background:var(--accent);opacity:.8}.lx-c-day{position:relative}.lx-cal-editor{display:grid;grid-template-columns:1fr auto;gap:7px 8px;margin:6px 2px 2px;padding:9px 10px 8px;border-top:1px dashed var(--line);animation:lxCalEdIn .34s cubic-bezier(.2,.9,.2,1) both}@keyframes lxCalEdIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}.lx-cal-editor[hidden]{display:none}.lx-ce-what{grid-column:1 / -1;display:flex;align-items:center;gap:7px;font-family:var(--sans);font-size:9px;letter-spacing:.08em;color:var(--muted)}.lx-ce-what b{font-family:var(--serif);font-size:11.5px;font-weight:400;letter-spacing:.06em;color:var(--ink)}.lx-ce-kinds{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:5px}.lx-ce-kind{padding:3px 8px 4px;border:1px solid var(--line);border-radius:20px;background:transparent;font-family:var(--sans);font-size:8.5px;letter-spacing:.06em;color:var(--muted);cursor:pointer;transition:all .25s ease}.lx-ce-kind.is-on{color:var(--ink);border-color:var(--accent);background:var(--accent-soft)}.lx-ce-input{grid-column:1 / 2;min-width:0;padding:4px 1px 5px;border:0;border-bottom:1px solid var(--line);background:transparent;font-family:var(--serif);font-size:12px;letter-spacing:.06em;color:var(--ink);outline:none}.lx-ce-input::placeholder{color:var(--muted);opacity:.6}.lx-ce-input:focus{border-color:var(--accent)}.lx-ce-acts{grid-column:2 / 3;display:flex;align-items:center;gap:8px}.lx-ce-act{border:0;background:transparent;padding:2px 2px 3px;font-family:var(--sans);font-size:9px;letter-spacing:.1em;color:var(--accent);cursor:pointer}.lx-ce-act.is-dim{color:var(--muted);opacity:.75}.lx-cal-foot{position:relative;z-index:2;margin-top:8px;padding:8px 2px 0;border-top:1px solid var(--line);font-family:var(--sans);font-size:8.5px;letter-spacing:.06em;color:var(--muted)}.lx-cal-l1{display:flex;align-items:baseline;justify-content:space-between;gap:10px}.lx-cal-foot b{font-family:var(--serif);font-size:10.5px;font-weight:400;letter-spacing:.06em;color:var(--ink);margin:0 4px}.lx-cal-foot .lx-wd{opacity:.72}.lx-cal-count{flex:0 0 auto;opacity:.85;white-space:nowrap}.lx-cal-cd{margin-top:5px;padding-top:5px;display:flex;align-items:baseline;gap:1px;border-top:1px dashed var(--line);opacity:0;max-height:0;overflow:hidden;transition:opacity .5s var(--ease),max-height .5s var(--ease),padding-top .5s var(--ease),margin-top .5s var(--ease)}.lx-cal-cd.has{opacity:.9;max-height:22px}.lx-cal-cd .lx-cd-num{font-family:var(--sans);font-size:10px;color:var(--gold);letter-spacing:.02em;margin:0 3px}.lx-cal-cd .lx-cd-what{color:var(--ink);opacity:.68}.lx-cal-cd.is-today-line .lx-cd-num{color:var(--accent)}.lx-cal-hint{position:relative;z-index:2;margin-top:7px;text-align:center;font-family:var(--sans);font-size:8px;letter-spacing:.1em;color:var(--muted);opacity:.55}.lx-c-day.is-blank{visibility:hidden}.lx-cal-today:empty,.lx-cal-meta:empty,.lx-cal-count:empty{display:none}.lx-cal-grid.is-text{display:block;padding:22px 6px 12px;min-height:96px}.lx-cal-big{text-align:center;font-family:var(--serif);font-size:19px;line-height:1.55;letter-spacing:.06em;color:var(--ink);word-break:break-word}.lx-cal-grid.is-text::after{content:\"\";display:block;width:34px;height:1px;margin:14px auto 0;background:var(--line)}.lx-cal.is-altcal .lx-cal-hint{opacity:.55}.lx-c-day.is-open{background:#ffffff80}.lx-c-pop{position:absolute;z-index:12;min-width:88px;max-width:190px;padding:8px 11px 9px;border-radius:12px;background:#fffffff0;box-shadow:0 10px 26px #3c4b5f29,0 0 0 .5px #ffffffcc inset;backdrop-filter:blur(10px);font-family:var(--sans);font-size:10.5px;line-height:1.55;color:var(--ink);text-align:left;display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 7px;opacity:0;transform:translateY(3px) scale(.985);pointer-events:none;transition:opacity .26s var(--ease),transform .26s var(--ease);white-space:normal}.lx-c-pop.is-on{opacity:1;transform:none;pointer-events:auto}.lx-c-pop .p-item{display:inline-flex;align-items:baseline;gap:4px;max-width:168px}.lx-c-pop .p-item .p-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lx-c-pop .p-k{flex:none;font-size:7.4px;letter-spacing:.08em;color:var(--pink);border:.5px solid currentColor;border-radius:3px;padding:0 3px;line-height:1.5;opacity:.8;transform:translateY(-1px)}.lx-c-pop .p-k[data-k=\"mem\"]{color:var(--accent)}.lx-c-pop .p-k[data-k=\"bday\"]{color:var(--gold)}.lx-c-pop .p-k[data-k=\"solar\"]{color:var(--muted)}.lx-c-pop .p-t{min-width:0;word-break:break-word}.lx-cal-data{display:none}@media (prefers-reduced-motion:reduce).lx-cal,.lx-c-day,.lx-c-num,.lx-c-tag,.lx-cal-grid,.lx-wk-row,.lx-cal-cd{transition-duration:.01ms !important;animation:none !important}</style><style>html,body{margin:0;padding:0;background:transparent}.lx-plan{--ink:#4a4a55;--muted:#9a9aa8;--accent:#7fc8b6;--accent-soft:#e6f3ef;--warm:#f3b8b0;--line:#78829624;--glass:#ffffff6b;--glass-line:#ffffff99;--shadow:0 6px 22px #96aabe24;--ease:cubic-bezier(.32,.02,.22,1);--lx-beat:5.6s;--lx-morph:3.1s;--serif:\"JiangChengLvDongSong\",\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;--sans:\"Avenir Next\",\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",sans-serif;--veil:.72;box-sizing:border-box;width:min(100%,340px);margin:.6em auto;padding:13px 15px 10px;position:relative;overflow:hidden;isolation:isolate;color:var(--ink);font-family:var(--serif);font-weight:400;background-color:var(--glass);backdrop-filter:blur(14px) saturate(1.5);-webkit-backdrop-filter:blur(14px) saturate(1.5);border:1px solid var(--glass-line);border-radius:18px;box-shadow:var(--shadow);-webkit-tap-highlight-color:transparent;transition:background-color .5s cubic-bezier(.4,0,.3,1) .55s,border-color .6s cubic-bezier(.4,0,.3,1) .6s,box-shadow 1.6s cubic-bezier(.4,0,.3,1) .5s,color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-plan *,.lx-plan *::before,.lx-plan *::after{box-sizing:border-box}@property --g1x{syntax:'<percentage>';inherits:false;initial-value:50%}@property --g1y{syntax:'<percentage>';inherits:false;initial-value:-10%}@property --g2x{syntax:'<percentage>';inherits:false;initial-value:50%}@property --g2y{syntax:'<percentage>';inherits:false;initial-value:6%}@property --g1c{syntax:'<color>';inherits:false;initial-value:#ffffff70}@property --g2c{syntax:'<color>';inherits:false;initial-value:#ecf8ff1f}@property --s1c{syntax:'<color>';inherits:false;initial-value:#ffffff00}@property --s2c{syntax:'<color>';inherits:false;initial-value:#ffffff00}.lx-glow{position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:17px;background:radial-gradient(122% 94% at var(--g1x) var(--g1y),var(--g1c),transparent 63%),radial-gradient(104% 76% at var(--g2x) var(--g2y),var(--g2c),transparent 60%),radial-gradient(120% 96% at 8% 106%,var(--s1c),transparent 60%),radial-gradient(92% 64% at 92% 2%,var(--s2c),transparent 58%);transition:--g1x 2.3s cubic-bezier(.5,.02,.3,1),--g1y 2.3s cubic-bezier(.5,.02,.3,1),--g2x 2.3s cubic-bezier(.5,.02,.3,1),--g2y 2.3s cubic-bezier(.5,.02,.3,1),--g1c 2.5s cubic-bezier(.5,.02,.3,1) .05s,--g2c 2.5s cubic-bezier(.5,.02,.3,1) .1s,--s1c 2.6s cubic-bezier(.5,.02,.3,1) .08s,--s2c 2.6s cubic-bezier(.5,.02,.3,1) .08s}.lx-plan .lx-glow{--g1x:50%;--g1y:-12%;--g1c:#ffffff70;--g2x:50%;--g2y:6%;--g2c:#ecf8ff1f}.lx-plan.is-dawn .lx-glow{--g1x:6%;--g1y:-18%;--g1c:#ffdebc94;--g2x:56%;--g2y:-4%;--g2c:#fff6e838}.lx-plan.is-noon .lx-glow{--g1x:50%;--g1y:-26%;--g1c:#ffffff9e;--g2x:86%;--g2y:108%;--g2c:#a0dccd29}.lx-plan.is-afternoon .lx-glow{--g1x:100%;--g1y:-14%;--g1c:#ffe2ba85;--g2x:10%;--g2y:96%;--g2c:#fff0de1f}.lx-plan.is-dusk .lx-glow{--g1x:100%;--g1y:108%;--g1c:#f09e747a;--g2x:8%;--g2y:2%;--g2c:#ee96a01f}.lx-plan.is-night .lx-glow{--g1x:12%;--g1y:-8%;--g1c:#96c3e12e;--g2x:84%;--g2y:86%;--g2c:#5a6ea01a}.lx-plan.is-deep .lx-glow{--g1x:22%;--g1y:-12%;--g1c:#7891c324;--g2x:78%;--g2y:92%;--g2c:#3c46781a}.lx-plan.is-spring .lx-glow{--s1c:#ffbcd23d;--s2c:#bae8c629}.lx-plan.is-summer .lx-glow{--s1c:#96e8e233;--s2c:#f0e1a024}.lx-plan.is-autumn .lx-glow{--s1c:#f6b8703d;--s2c:#d78c691f}.lx-plan.is-winter .lx-glow{--s1c:#c8dcf642;--s2c:#d6e0f029}.lx-plan::before{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:17px;opacity:0;--wash-a:#78709857;--wash-b:#ffc49e33;background:radial-gradient(126% 104% at 50% 122%,var(--wash-a),transparent 64%),radial-gradient(104% 92% at 50% -18%,var(--wash-b),transparent 68%);transition:opacity .9s ease}.lx-plan.wash-dim::before{--wash-a:#342852eb;--wash-b:#684c7694}.lx-plan.wash-bright::before{--wash-a:#ffe4c2f2;--wash-b:#fff8e8c7}.lx-plan.is-shifting::before{animation:lxPlanSkyShift var(--lx-morph) cubic-bezier(.38,.02,.3,1) both}@keyframes lxPlanSkyShift{0%{opacity:0}15%{opacity:calc(var(--veil) * .66)}28%{opacity:var(--veil)}48%{opacity:calc(var(--veil) * .92)}66%{opacity:calc(var(--veil) * .30)}100%{opacity:0}}.lx-plan.is-shifting{text-shadow:0 0 12px #ffffff24}.lx-plan.is-shifting.is-night{text-shadow:0 0 14px #14162242}.lx-plan.is-shifting .lx-glow{animation:lxPlanBreath calc(var(--lx-morph) * 1.06) cubic-bezier(.42,.02,.3,1) both}@keyframes lxPlanBreath{0%{transform:scale(1)}46%{transform:scale(1.035)}100%{transform:scale(1)}}.lx-plan.is-dawn{--glass:#fff1e480;--glass-line:#ffe4cca8}.lx-plan.is-morning{--glass:#f0fcf77a;--glass-line:#e0f6ee9e}.lx-plan.is-noon{--glass:#fcfeff80;--glass-line:#e8f6fca8}.lx-plan.is-afternoon{--glass:#fff9ee7a;--glass-line:#fff0da99}.lx-plan.is-dusk{--glass:#ffeee780;--glass-line:#ffdcce99}.lx-plan.is-spring:not(.is-night){border-color:#ffc6d285}.lx-plan.is-summer:not(.is-night){border-color:#aae2da8a}.lx-plan.is-autumn:not(.is-night){border-color:#ecc29685}.lx-plan.is-winter:not(.is-night){border-color:#c8daf08f}.lx-plan.is-night.is-spring{border-color:#ffc6d224}.lx-plan.is-night.is-summer{border-color:#aae2da29}.lx-plan.is-night.is-autumn{border-color:#ecc29629}.lx-plan.is-night.is-winter{border-color:#c8daf02e}.lx-plan.is-night{--ink:#e9e7f2;--muted:#a8a5bb;--accent:#93c8e0;--accent-soft:#93c8e024;--line:#e6e6ff1f;--glass:#1e2130cc;--glass-line:#ffffff1a;--shadow:0 6px 22px #00000042}.lx-plan.is-deep{--ink:#e4e2ef;--muted:#9e9bb4;--accent:#8fbede;--accent-soft:#8fbede1f;--line:#e6e6ff1a;--glass:#10121edb;--glass-line:#ffffff14;--shadow:0 8px 26px #00000057}.lx-flip{position:relative;z-index:2;perspective:1700px;transition:height .92s cubic-bezier(.45,.02,.3,1);cursor:pointer;outline:none;touch-action:manipulation}.lx-face{backface-visibility:hidden;-webkit-backface-visibility:hidden;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .98s cubic-bezier(.5,.03,.3,1),opacity .3s ease,visibility 0s linear .49s}.lx-face-front{position:relative;visibility:visible}.lx-face-back{position:absolute;top:0;left:0;width:100%;transform:rotateY(180deg);visibility:hidden}.lx-flip.is-turning .lx-face{animation:lxPdfTurn 1.05s cubic-bezier(.45,.02,.3,1) both}@keyframes lxPdfTurn{0%{opacity:1}34%{opacity:.50}60%{opacity:.50}100%{opacity:1}}.lx-flip.is-flipped .lx-face-front{transform:rotateY(-180deg);visibility:hidden}.lx-flip.is-flipped .lx-face-back{transform:rotateY(0deg);visibility:visible;transition-delay:0s,0s,0s}.lx-face-hint{margin-top:10px;text-align:right;font-family:var(--sans);font-size:8.5px;letter-spacing:.16em;color:var(--muted);opacity:.55;transition:color .4s cubic-bezier(.4,0,.2,1) 1s,opacity .5s ease}.lx-pl-head{position:relative;z-index:1;display:flex;align-items:baseline;justify-content:space-between;padding-bottom:9px;border-bottom:1px solid var(--line);transition:border-color .5s cubic-bezier(.4,0,.2,1) .8s}.lx-pl-lab{font-family:var(--sans);font-size:9.5px;letter-spacing:.26em;color:var(--accent);opacity:.92;transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-pl-count{font-family:var(--sans);font-size:9px;letter-spacing:.08em;color:var(--muted);transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-pl-count b{font-weight:400;font-size:11px;color:var(--accent);transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-pl-count i{font-style:normal;opacity:.55;margin:0 2px}.lx-pl-list{position:relative;z-index:1;padding:7px 0 2px}.lx-pl-list::before{content:\"\";position:absolute;left:6px;top:15px;bottom:14px;width:1px;background:repeating-linear-gradient(to bottom,#78829638 0 3px,transparent 3px 7px);opacity:.9;transition:opacity .5s ease}.lx-plan.is-night .lx-pl-list::before{opacity:.55}.lx-pl-item{position:relative;display:flex;align-items:flex-start;gap:9px;padding:6px 0;transition:opacity .35s ease,padding .35s ease,max-height .4s ease}.lx-pl-dot{position:relative;flex:0 0 auto;width:13px;height:13px;margin-top:4px;border-radius:50%;border:1px solid #78829642;background:transparent;transition:background-color .45s var(--ease),border-color .45s var(--ease),transform .45s var(--ease)}.lx-pl-dot::after{content:\"\";position:absolute;left:3.2px;top:3.2px;width:5.4px;height:5.4px;border-left:1.2px solid var(--accent);border-bottom:1.2px solid var(--accent);opacity:0;transform:rotate(-45deg) scale(.7) translate(-.6px,-.6px);transform-origin:45% 55%;transition:opacity .4s ease,transform .5s cubic-bezier(.2,1.4,.4,1),border-color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-pl-txt{position:relative;display:inline-block;flex:0 1 auto;max-width:calc(100% - 4px);min-width:0;font-size:12px;line-height:1.8;letter-spacing:.02em;transition:color .5s ease,opacity .5s ease}.lx-pl-txt::after{content:\"\";position:absolute;left:0;right:0;top:52%;height:1px;background:currentColor;opacity:.38;transform:scaleX(0);transform-origin:left center;transition:transform .62s cubic-bezier(.3,.02,.2,1) .08s}.lx-pl-item.is-done .lx-pl-dot{background:var(--accent-soft);border-color:#7fc8b657}.lx-pl-item.is-done .lx-pl-dot::after{opacity:1;transform:rotate(-45deg) scale(1) translate(-.6px,-.6px)}.lx-pl-item.is-done .lx-pl-txt::after{transform:scaleX(1)}.lx-pl-item.is-done .lx-pl-txt{color:var(--muted);opacity:.82}.lx-pl-stamp{flex:0 0 auto;align-self:center;margin-left:8px;padding:1px 4px;font-family:var(--sans);font-size:8px;letter-spacing:.1em;color:var(--accent);border:1px solid #7fc8b675;border-radius:3px;transform:rotate(-7deg) scale(1.16);opacity:0;transition:opacity .34s ease,transform .5s cubic-bezier(.2,1.5,.4,1),color .4s cubic-bezier(.4,0,.2,1) 1s,border-color .4s cubic-bezier(.4,0,.2,1) 1s;white-space:nowrap}.lx-pl-item.is-done .lx-pl-stamp{opacity:.92;transform:rotate(-7deg) scale(1)}.lx-pl-item.is-doing .lx-pl-dot{border-color:#7fc8b680;background:var(--accent-soft)}.lx-pl-item.is-doing .lx-pl-dot::before{content:\"\";position:absolute;inset:3px;border-radius:50%;background:var(--accent);opacity:.7;animation:lxPlPulse calc(var(--lx-beat) * .46) ease-in-out infinite}@keyframes lxPlPulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:.95;transform:scale(1.12)}}.lx-pl-item.is-in{animation:lxPlIn .55s cubic-bezier(.3,.02,.2,1) both}@keyframes lxPlIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}.lx-pl-item.is-in .lx-pl-dot{animation:lxPlDotIn .6s cubic-bezier(.2,1.3,.4,1) both}@keyframes lxPlDotIn{from{transform:scale(.62);opacity:.4}to{transform:scale(1);opacity:1}}.lx-pl-empty{padding:9px 0 5px;font-size:11.5px;color:var(--muted);letter-spacing:.02em}.lx-dy-head{position:relative;z-index:1;display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:8px;border-bottom:1px solid var(--line);transition:border-color .5s cubic-bezier(.4,0,.2,1) .8s}.lx-dy-lab{flex:0 0 auto;font-family:var(--sans);font-size:9.5px;letter-spacing:.26em;color:var(--accent);opacity:.92;transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-dy-date{min-width:0;font-size:10px;letter-spacing:.04em;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-dy-body{position:relative;z-index:1;padding:11px 0 3px 13px}.lx-dy-body::before{content:\"\";position:absolute;left:3px;top:13px;bottom:6px;width:1px;background:linear-gradient(to bottom,#7fc8b600,#7fc8b657 18%,#7fc8b647 82%,#7fc8b600);opacity:.9;transition:background .8s var(--ease)}.lx-plan.is-night .lx-dy-body::before{background:linear-gradient(to bottom,#93c8e000,#93c8e047 18%,#93c8e038 82%,#93c8e000)}.lx-dy-paper{position:relative}.lx-dy-p{margin:0;font-size:12.5px;line-height:1.98;letter-spacing:.03em;text-align:justify;text-justify:inter-ideograph;text-indent:2em;hanging-punctuation:allow-end;transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-dy-p+.lx-dy-p{margin-top:1.98em}.lx-dy-seg{opacity:0;animation:lxDyInk .62s cubic-bezier(.25,.1,.25,1) both}@keyframes lxDyInk{from{opacity:0;filter:blur(1.6px)}to{opacity:1;filter:blur(0)}}.lx-dy-foot{position:relative;z-index:1;display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-top:8px;font-family:var(--sans)}.lx-dy-left{flex:0 0 auto;display:flex;align-items:baseline;gap:8px;min-width:0}.lx-dy-word{font-size:8.5px;letter-spacing:.1em;color:var(--muted);opacity:.9;transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-dy-word.is-short{color:var(--warm);opacity:.85}.lx-dy-hint{font-size:8px;letter-spacing:.08em;color:var(--muted);opacity:.42;transition:opacity .45s ease,color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-plan:hover .lx-dy-hint{opacity:.66}.lx-dy-sign{min-width:0;font-family:var(--serif);font-size:10.5px;letter-spacing:.06em;color:var(--muted);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.92;transition:color .4s cubic-bezier(.4,0,.2,1) 1s}.lx-dy-draft{padding:9px 0 4px;font-size:11.5px;color:var(--muted);letter-spacing:.02em}.lx-pl-data,.lx-dy-data{display:none}@media (prefers-reduced-motion:reduce).lx-plan,.lx-glow,.lx-flip,.lx-face,.lx-pl-item,.lx-pl-dot,.lx-pl-txt,.lx-pl-txt::after,.lx-pl-stamp,.lx-dy-seg{transition-duration:.01ms !important;animation:none !important}.lx-dy-seg{opacity:1}.lx-pl-item.is-doing .lx-pl-dot::before{animation:none}.lx-plan.is-shifting::before{animation-duration:.01ms !important}</style><style>.lx-free{--ink:#4a4a55;--muted:#9a9aa8;--accent:#7fc8b6;--glass:#ffffff6b;--glass-line:#ffffff99;--line:#78829629;--paper:#fffcf6b2;--shadow:0 6px 22px #96aabe21;--ease:cubic-bezier(.32,.02,.22,1);--lx-beat:5.6s;--serif:\"JiangChengLvDongSong\",\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;--sans:\"Avenir Next\",\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",sans-serif;--mono:\"SFMono-Regular\",\"JetBrains Mono\",\"Menlo\",\"Consolas\",monospace;box-sizing:border-box;width:min(100%,340px);margin:.7em auto;position:relative;overflow:hidden;isolation:isolate;color:var(--ink);font-family:var(--serif);font-weight:400;font-size:12.5px;line-height:2;letter-spacing:.045em;background:var(--glass);backdrop-filter:blur(14px) saturate(1.5);-webkit-backdrop-filter:blur(14px) saturate(1.5);border:1px solid var(--glass-line);border-radius:16px;box-shadow:var(--shadow);transition:background-color 1.5s var(--ease),border-color 1.5s var(--ease),color 1.2s var(--ease),box-shadow 1.2s var(--ease);overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent}.lx-free *,.lx-free *::before,.lx-free *::after{box-sizing:border-box}.lx-free::before{animation:lxFreeBeat var(--lx-beat) ease-in-out infinite;content:\"\";position:absolute;z-index:0;top:-76px;left:-56px;width:200px;height:200px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,var(--accent),transparent 66%);opacity:.14;filter:blur(8px);transition:background 1.6s var(--ease),opacity 1.2s var(--ease)}@keyframes lxFreeBeat{0%,100%{opacity:.12;transform:scale(1)}50%{opacity:.2;transform:scale(1.05)}}.lx-free.is-dawn{--accent:#a6c1da;--paper:#fafbfdbd}.lx-free.is-morning{--accent:#9ed2c2;--paper:#fdfefbbd}.lx-free.is-noon{--accent:#7fc8b6}.lx-free.is-afternoon{--accent:#b4cd9e;--paper:#fffef6c2}.lx-free.is-dusk{--accent:#d8a98b;--paper:#fff9f3c7}.lx-free.is-night{--accent:#94a9cf;--ink:#ece9f4;--muted:#a9a6bd;--line:#e8e8ff1f;--glass:#1e2130cc;--glass-line:#ffffff1a;--paper:#2c3042b8;--shadow:0 6px 22px #00000042}.lx-free.is-deep{--accent:#8b8fc0;--ink:#ece9f4;--muted:#a9a6bd;--line:#e8e8ff1f;--glass:#1a1c2ad6;--glass-line:#ffffff17;--paper:#26293abd;--shadow:0 6px 22px #0000004c}.lx-free.is-spring{--accent-shift:#f0c6d080}.lx-free.is-summer{--accent-shift:#bee2c880}.lx-free.is-autumn{--accent-shift:#e8caa280}.lx-free.is-winter{--accent-shift:#c2d4ec80}.lx-free[data-skin=\"glass\"]{padding:18px 17px 16px}.lx-free[data-skin=\"paper\"]{padding:22px 18px 18px;background:var(--paper);border-color:#ffffffbd;box-shadow:0 3px 14px #96a0af1f,inset 0 0 0 1px #ffffff57;border-radius:12px}.lx-free[data-skin=\"paper\"]::before{opacity:.1}.lx-free[data-skin=\"paper\"]::after{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:11px;opacity:.34;background-image:radial-gradient(#78829629 .5px,transparent .5px);background-size:4px 4px}.lx-free[data-skin=\"bare\"]{padding:4px 2px 6px;background:transparent;border:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;border-radius:0}.lx-free[data-skin=\"bare\"]::before{display:none}.lx-free[data-skin=\"plate\"]{padding:16px 16px 14px 18px;background:linear-gradient(90deg,#ffffff4c,#ffffff1a 40%,#ffffff00 78%);border:none;border-left:3px solid var(--accent);border-radius:4px 14px 14px 4px;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}.lx-free[data-skin=\"plate\"]::before{display:none}.lx-free.is-night[data-skin=\"plate\"]{background:linear-gradient(90deg,#ffffff12,#ffffff00 72%)}.lx-free-body{position:relative;z-index:1}.lx-free-body .tk{position:relative;margin:0 auto;padding:20px 18px 16px;background:#fdfdfb;color:#2e2e35;border-radius:3px;box-shadow:0 2px 12px #5a647824,0 0 0 1px #78829614;font-family:var(--mono);font-size:13px;line-height:1.95;letter-spacing:.02em;text-align:left}.lx-free-body .tk-h{font-family:var(--serif);font-size:19px;font-weight:500;letter-spacing:.24em;text-align:center;color:#1f1f24;line-height:1.5}.lx-free-body .tk-s{margin-top:6px;font-size:11px;letter-spacing:.16em;text-align:center;color:#8b8b95}.lx-free-body .tk-hr{height:1px;width:100%;margin:13px 0;opacity:1;border:0;background-image:repeating-linear-gradient(90deg,#484e5e70 0,#484e5e70 4px,transparent 4px,transparent 9px)}.lx-free-body .tk-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px}.lx-free-body .tk-row span{color:#575761}.lx-free-body .tk-row b{font-weight:500;color:#2b2b32}.lx-free-body .tk-total{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-size:14.5px;font-weight:600;color:#1f1f24}.lx-free-body .tk-note{margin-top:16px;font-size:11px;letter-spacing:.12em;text-align:center;color:#8b8b95}.lx-free-body .tk-stamp{position:absolute;top:16px;right:14px;padding:2px 6px;border:1px solid #96a0af80;border-radius:2px;font-size:8.5px;letter-spacing:.18em;color:#8c96a5e6;transform:rotate(-6deg)}.lx-free-body .fc-wm{overflow:hidden;background:#fff;color:#1f1f24;border-radius:11px;box-shadow:0 10px 26px #00000042}.lx-free-body .fc-wm-head{display:flex;justify-content:space-between;gap:10px;padding:9px 13px;background:#f2a24c;color:#fff;font-size:10px;letter-spacing:.1em}.lx-free-body .fc-wm-body{padding:11px 13px 12px}.lx-free-body .fc-wm-rider{display:flex;align-items:center;gap:9px;padding-bottom:10px;border-bottom:1px solid #eeeeef}.lx-free-body .fc-wm-ava{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#f7ead9;color:#a2763f;font-size:11px}.lx-free-body .fc-wm-rider b{display:block;font-size:12px;font-weight:500}.lx-free-body .fc-wm-rider i{display:block;margin-top:1px;font-style:normal;font-size:9px;letter-spacing:.06em;color:#8d8d94}.lx-free-body .fc-wm-eta{margin-left:auto;text-align:right;font-size:9px;letter-spacing:.06em;color:#8d8d94}.lx-free-body .fc-wm-eta b{font-family:var(--mono);font-size:14px;color:#e08b3a;font-weight:500}.lx-free-body .fc-kd{overflow:hidden;background:#fdfdfb;color:#1b1b1b;border:1px solid #e2ded4;border-radius:2px;box-shadow:0 10px 26px #0000003d;font-family:var(--mono);font-size:10.5px;line-height:1.8}.lx-free-body .fc-kd-head{display:flex;justify-content:space-between;gap:10px;padding:6px 10px;background:#23262d;color:#f0f0f2;font-size:9px;letter-spacing:.18em}.lx-free-body .fc-kd-zone{padding:8px 10px;border-bottom:1px dashed #b9b3a6}.lx-free-body .fc-kd-zone:last-child{border-bottom:none}.lx-free-body .fc-kd-tag{font-size:8px;letter-spacing:.16em;color:#8b8b90}.lx-free-body .fc-kd-big{font-size:12.5px;letter-spacing:.02em}.lx-free-body .fc-kd-addr{margin-top:2px;font-size:10px;color:#4a4a50}.lx-free-body .fc-kd-bars{height:22px;margin:8px 10px 4px;opacity:.9;background-image:repeating-linear-gradient(90deg,#1b1b1b 0,#1b1b1b 1.5px,transparent 1.5px,transparent 3px),repeating-linear-gradient(90deg,#1b1b1b 0,#1b1b1b 3px,transparent 3px,transparent 8px)}.lx-free-body .fc-kd-no{padding:0 10px 8px;font-size:9px;letter-spacing:.1em;color:#5d5d63}.lx-free-body .fc-qj{padding:18px 16px 15px;background:#262a33;color:#f2f3f6;border-radius:12px;box-shadow:0 12px 28px #00000052;text-align:center}.lx-free-body .fc-qj-tag{font-size:9px;letter-spacing:.22em;color:#9aa0ad}.lx-free-body .fc-qj-code{margin:8px 0 4px;font-family:var(--mono);font-size:34px;font-weight:600;letter-spacing:.16em;color:#fff;line-height:1.2}.lx-free-body .fc-qj-sub{font-size:10.5px;letter-spacing:.08em;color:#b9bec9}.lx-free-body .fc-qj-hr{height:1px;margin:13px 0 10px;background:#ffffff24}.lx-free-body .fc-qj-row{display:flex;justify-content:space-between;gap:10px;font-size:10px;letter-spacing:.04em;color:#a8adb8}.lx-free-body .fc-qj-row b{color:#e8eaef;font-weight:400}.lx-free-body .fc-cp{overflow:hidden;background:#fdf6f3;color:#3a231f;border-radius:4px;box-shadow:0 10px 26px #00000042}.lx-free-body .fc-cp-head{padding:5px 11px;background:#b8453c;color:#fff5f2;font-size:8.5px;letter-spacing:.2em}.lx-free-body .fc-cp-main{display:flex;align-items:center;gap:8px;padding:13px 12px 6px}.lx-free-body .fc-cp-main b{font-family:var(--serif);font-size:19px;font-weight:500;letter-spacing:.04em}.lx-free-body .fc-cp-main span{flex:1 1 auto;height:1px;background:#d9b6ae}.lx-free-body .fc-cp-grid{display:flex;gap:11px;padding:6px 12px 10px}.lx-free-body .fc-cp-grid>div{flex:1 1 0;min-width:0}.lx-free-body .fc-cp-grid i{display:block;font-style:normal;font-size:7.5px;letter-spacing:.1em;color:#9b8079}.lx-free-body .fc-cp-grid b{display:block;margin-top:1px;font-family:var(--mono);font-size:10.5px;font-weight:500}.lx-free-body .fc-cp-foot{display:flex;justify-content:space-between;gap:10px;padding:0 12px 10px;font-family:var(--mono);font-size:8px;letter-spacing:.08em;color:#9b8079}.lx-free-body .fc-sms{padding:12px 12px 14px;background:#eceef1;border-radius:12px;box-shadow:0 10px 26px #00000038}.lx-free-body .fc-sms-head{display:flex;justify-content:space-between;margin-bottom:8px;font-size:9px;letter-spacing:.06em;color:#8d919b}.lx-free-body .fc-sms-name{margin-bottom:7px;font-size:11.5px;letter-spacing:.04em;color:#3d414b}.lx-free-body .fc-sms-card{padding:10px 12px;background:#fff;border-radius:10px;box-shadow:0 1px 2px #0000000f}.lx-free-body .fc-sms-card p{margin:0;font-size:11px;line-height:1.9;text-align:left;color:#2a2d34}.lx-free-body .fc-call{overflow:hidden;background:#f7f7f8;border-radius:12px;box-shadow:0 10px 26px #00000038}.lx-free-body .fc-call-head{display:flex;justify-content:space-between;padding:9px 13px;background:#eaeaea;font-size:9px;letter-spacing:.1em;color:#7d818a}.lx-free-body .fc-call-row{display:flex;align-items:center;gap:8px;padding:9px 13px;border-bottom:1px solid #ededee;font-size:11px}.lx-free-body .fc-call-row:last-child{border-bottom:none}.lx-free-body .fc-call-ico{flex:0 0 auto;width:15px;text-align:center;font-size:10px;color:#6b9}.lx-free-body .fc-call-row b{flex:1 1 auto;font-weight:400;color:#2a2d34}.lx-free-body .fc-call-row i{font-style:normal;font-family:var(--mono);font-size:9px;color:#8d919b}.lx-free-body .fc-call-row.miss .fc-call-ico,.lx-free-body .fc-call-row.miss b{color:#c4584e}.lx-free-body .fc-pyq{overflow:hidden;background:#fff;border-radius:12px;box-shadow:0 10px 26px #0000003d}.lx-free-body .fc-pyq-head{display:flex;align-items:center;gap:8px;padding:11px 13px 8px}.lx-free-body .fc-pyq-ava{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:4px;background:#e6eef0;color:#5f8792;font-size:10px}.lx-free-body .fc-pyq-head b{font-size:11.5px;font-weight:500;color:#4a6b8a}.lx-free-body .fc-pyq-head i{margin-left:auto;font-style:normal;font-size:8.5px;color:#a5a9b0}.lx-free-body .fc-pyq-text{padding:0 13px 9px;font-size:11px;line-height:1.85;text-align:left;color:#2a2d34}.lx-free-body .fc-pyq-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:0 13px}.lx-free-body .fc-pyq-tile{position:relative;padding-top:100%;border-radius:3px;background:#e7eaec}.lx-free-body .fc-pyq-tile span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:8px;color:#9aa0a8}.lx-free-body .fc-pyq-foot{display:flex;justify-content:space-between;padding:9px 13px 11px;font-size:9px;color:#a5a9b0}.lx-free-body .fc-pyq-foot b{font-weight:400;color:#5a7fa0}.lx-free-body .fc-mp{padding:16px 16px 14px;background:#fbfbf9;color:#1e1e22;border-radius:4px;box-shadow:0 10px 26px #0000003d}.lx-free-body .fc-mp-name{font-family:var(--serif);font-size:19px;letter-spacing:.16em}.lx-free-body .fc-mp-job{margin-top:3px;font-size:10px;letter-spacing:.14em;color:#7d7d84}.lx-free-body .fc-mp-org{margin-top:12px;font-size:11px;letter-spacing:.06em;color:#3a3a40}.lx-free-body .fc-mp-hr{width:30px;height:1px;margin:10px 0 8px;background:#b9b9bd}.lx-free-body .fc-mp-line{font-family:var(--mono);font-size:9.5px;line-height:1.9;letter-spacing:.02em;color:#4a4a52}.lx-free-body .fc-id{display:flex;gap:11px;padding:13px;background:linear-gradient(135deg,#eef4f3,#fff 60%);color:#20232a;border:1px solid #e3e8e7;border-radius:10px;box-shadow:0 10px 26px #0000003d}.lx-free-body .fc-id-photo{flex:0 0 46px;height:58px;display:flex;align-items:center;justify-content:center;border-radius:4px;background:#dfe5e4;font-size:8px;color:#98a3a1}.lx-free-body .fc-id-main{flex:1 1 auto;min-width:0}.lx-free-body .fc-id-org{font-size:8.5px;letter-spacing:.16em;color:#7f8a89}.lx-free-body .fc-id-name{margin-top:4px;font-family:var(--serif);font-size:15px;letter-spacing:.1em}.lx-free-body .fc-id-meta{margin-top:3px;font-size:9.5px;letter-spacing:.04em;color:#5d6665}.lx-free-body .fc-id-bars{height:12px;margin-top:7px;opacity:.8;background-image:repeating-linear-gradient(90deg,#2b2b2b 0,#2b2b2b 1px,transparent 1px,transparent 2.5px)}.lx-free-body .fc-bill{padding:15px 15px 13px;background:#fff;color:#20232a;border-radius:6px;box-shadow:0 10px 26px #0000003d;font-family:var(--mono);font-size:11px;line-height:2}.lx-free-body .fc-bill-h{font-family:var(--serif);font-size:13.5px;letter-spacing:.12em}.lx-free-body .fc-bill-sub{margin-top:2px;font-size:9px;letter-spacing:.06em;color:#8b8b90}.lx-free-body .fc-bill .fc-row b.neg{color:#c4584e}.lx-free-body .fc-bill .fc-row b.pos{color:#4f8f7a}.lx-free-body .fc-fine{position:relative;padding:14px 15px 12px;background:#fffefb;color:#2a2320;border-top:3px solid #b8453c;border-radius:3px;box-shadow:0 10px 26px #00000042}.lx-free-body .fc-fine-h{text-align:center;font-family:var(--serif);font-size:14px;letter-spacing:.14em;color:#9c3a33}.lx-free-body .fc-fine-sub{margin-top:3px;text-align:center;font-size:8.5px;letter-spacing:.14em;color:#a89a94}.lx-free-body .fc-fine-body{margin-top:10px;font-size:10.5px;line-height:2;color:#3a3330}.lx-free-body .fc-fine-amt{display:flex;align-items:baseline;justify-content:space-between;margin-top:10px;padding-top:9px;padding-right:74px;border-top:1px dashed #d8cfc9;font-size:11px}.lx-free-body .fc-fine-amt b{font-family:var(--mono);font-size:15px;color:#b8453c}.lx-free-body .fc-fine-stamp{position:absolute;right:13px;bottom:12px;width:62px;height:62px;display:flex;align-items:center;justify-content:center;border:2px solid #b8453c6b;border-radius:50%;font-size:8.5px;letter-spacing:.1em;color:#b8453c9e;text-align:center;transform:rotate(-12deg)}.lx-free-body .fc-menu{padding:14px 15px 12px;background:#fdfbf5;color:#2a2620;border-radius:4px;box-shadow:0 10px 26px #00000038}.lx-free-body .fc-menu-h{text-align:center;font-family:var(--serif);font-size:14px;letter-spacing:.2em}.lx-free-body .fc-menu-sub{margin-top:2px;text-align:center;font-size:8.5px;letter-spacing:.16em;color:#a09783}.lx-free-body .fc-menu-list{margin-top:10px}.lx-free-body .fc-menu-item{display:flex;align-items:baseline;gap:6px;font-size:11px;line-height:2.05}.lx-free-body .fc-menu-item>span{flex:0 1 auto;white-space:nowrap}.lx-free-body .fc-menu-item>em{flex:1 1 auto;border-bottom:1px dotted #cfc7b6;transform:translateY(-3px)}.lx-free-body .fc-menu-item>b{flex:0 0 auto;font-family:var(--mono);font-size:10.5px;font-weight:500}.lx-free-body .fc-menu-item .hit{color:#b8752f}.lx-free-body .fc-menu-notes{margin-top:8px;font-size:8.5px;letter-spacing:.06em;color:#a09783}.lx-free-body .fc-music{overflow:hidden;padding:13px 14px 14px;background:linear-gradient(160deg,#2d3140,#1b1d26);color:#ececf1;border-radius:14px;box-shadow:0 12px 28px #00000057}.lx-free-body .fc-music-top{display:flex;justify-content:space-between;font-size:8.5px;letter-spacing:.16em;color:#8f95a8}.lx-free-body .fc-music-main{display:flex;align-items:center;gap:11px;margin-top:10px}.lx-free-body .fc-music-cover{flex:0 0 44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:linear-gradient(135deg,#7fc8b6,#8fa9d6);font-size:15px;color:#fff}.lx-free-body .fc-music-name{font-family:var(--serif);font-size:14px;letter-spacing:.08em}.lx-free-body .fc-music-singer{margin-top:2px;font-size:9px;letter-spacing:.08em;color:#a3a9bb}.lx-free-body .fc-music-bar{position:relative;height:3px;margin-top:12px;border-radius:2px;background:#ffffff29}.lx-free-body .fc-music-bar i{position:absolute;display:block;left:0;top:0;bottom:0;max-width:100%;border-radius:2px;background:#9fe0c9}.lx-free-body .fc-music-time{display:flex;justify-content:space-between;margin-top:5px;font-family:var(--mono);font-size:8px;color:#8f95a8}.lx-free-body .fc-play{padding:15px 16px 13px;background:#f7f4ec;color:#26241f;border-radius:3px;box-shadow:0 10px 26px #0000003d}.lx-free-body .fc-play-h{font-family:var(--serif);font-size:15px;letter-spacing:.14em}.lx-free-body .fc-play-sub{margin-top:3px;font-size:8.5px;letter-spacing:.16em;color:#8f8776}.lx-free-body .fc-play-list{margin-top:11px;padding-top:9px;border-top:1px solid #ddd5c4}.lx-free-body .fc-play-row{display:flex;gap:9px;font-size:10px;line-height:2.05}.lx-free-body .fc-play-row i{flex:0 0 42px;font-style:normal;font-family:var(--mono);font-size:9px;color:#8f8776}.lx-free-body .fc-play-row span{flex:1 1 auto;min-width:0}.lx-free-body .fc-play-foot{margin-top:9px;font-size:8.5px;letter-spacing:.06em;color:#8f8776}.lx-free-body .fc-post{position:relative;padding:15px;background:#fffdf6;color:#2c2a24;border-radius:2px;box-shadow:0 10px 26px #0000003d;background-image:repeating-linear-gradient(180deg,transparent 0,transparent 23px,#7878821f 23px,#7878821f 24px)}.lx-free-body .fc-post-stamp{position:absolute;top:11px;right:12px;width:40px;height:46px;display:flex;align-items:center;justify-content:center;border:1px dashed #b8453c80;border-radius:2px;font-size:7.5px;line-height:1.4;letter-spacing:.06em;color:#b8453cbf;text-align:center;transform:rotate(4deg)}.lx-free-body .fc-post-place{font-family:var(--serif);font-size:12px;letter-spacing:.16em;color:#6b6656}.lx-free-body .fc-post p{margin:0;font-family:var(--serif);font-size:12px;line-height:24px;letter-spacing:.04em;text-align:left;color:#33302a}.lx-free-body .fc-post-sign{margin-top:11px;text-align:right;font-family:var(--serif);font-size:11px;letter-spacing:.06em;color:#5c5749}.lx-free-body .fc-notice{padding:15px 16px 13px;background:#fffefa;color:#23221e;border-radius:2px;box-shadow:0 10px 26px #0000003d,inset 0 0 0 1px #7878781f}.lx-free-body .fc-notice-h{text-align:center;font-family:var(--serif);font-size:15px;letter-spacing:.2em;color:#2a2823}.lx-free-body .fc-notice-hr{width:34px;height:1px;margin:8px auto 9px;background:#b8453c;opacity:.7}.lx-free-body .fc-notice p{margin:0 0 6px;font-size:11px;line-height:2;letter-spacing:.02em;text-align:justify;color:#2f2d28}.lx-free-body .fc-notice-foot{display:flex;justify-content:space-between;margin-top:9px;padding-top:7px;border-top:1px dashed #ddd8cc;font-size:9px;letter-spacing:.06em;color:#7d7970}.lx-free[data-skin=\"bare\"]{overflow:visible}.lx-free-body .fc{position:relative;margin:0 auto;font-family:var(--sans)}.lx-free-body .fc-rc{background:#fffdf8;color:#1b1b1b;border-radius:3px;padding:19px 17px 14px;box-shadow:0 1px 0 #0000000f,0 12px 28px #0000004c;font-family:var(--mono);font-size:12.5px;line-height:1.95}.lx-free-body .fc-rc::after{content:\"\";position:absolute;left:0;right:0;bottom:-6px;height:6px;background:radial-gradient(circle at 5px 0,#fffdf8 0 5px,transparent 5.5px) repeat-x;background-size:10px 6px}.lx-free-body .fc-rc-h{text-align:center;font-family:var(--serif);font-size:15.5px;font-weight:500;letter-spacing:.18em;color:#1b1b1b}.lx-free-body .fc-rc-sub{margin-top:4px;text-align:center;font-size:10.5px;letter-spacing:.1em;color:#7d7d7d}.lx-free-body .fc-hr{border-top:1px dashed #cfcac0;margin:11px 0}.lx-free-body .fc-row{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:12px;line-height:2}.lx-free-body .fc-row span{min-width:0;color:#3a3a3a}.lx-free-body .fc-row b{flex:0 0 auto;font-weight:500;letter-spacing:.02em}.lx-free-body .fc-total{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:2px 0 3px;font-size:13.5px}.lx-free-body .fc-total b{font-weight:600}.lx-free-body .fc-foot{margin-top:6px;text-align:center;font-size:10.5px;letter-spacing:.08em;color:#8a8a8a}.lx-free-body .fc-stamp{position:absolute;top:14px;right:12px;padding:1px 5px;border:1px solid #b9b4a8;border-radius:2px;font-size:8px;letter-spacing:.16em;color:#8f8a7e;transform:rotate(-6deg)}.lx-free-body .fc-tk{display:flex;overflow:hidden;background:#fbfaf5;color:#17181a;border-radius:4px;box-shadow:0 12px 28px #0000004c}.lx-free-body .fc-tk-main{position:relative;flex:1 1 auto;min-width:0;padding:15px 15px 12px}.lx-free-body .fc-tk-top{display:flex;justify-content:space-between;gap:10px;font-family:var(--mono);font-size:8.5px;letter-spacing:.14em;color:#5d5d63}.lx-free-body .fc-tk-title{margin-top:9px;font-family:var(--serif);font-size:17px;letter-spacing:.1em;line-height:1.4}.lx-free-body .fc-tk-sub{margin-top:3px;font-size:10px;letter-spacing:.06em;color:#6d6d74}.lx-free-body .fc-tk-grid{display:flex;gap:13px;margin-top:11px}.lx-free-body .fc-tk-grid>div{flex:0 0 auto}.lx-free-body .fc-tk-grid i{display:block;font-style:normal;font-size:7.5px;letter-spacing:.12em;color:#8a8a90}.lx-free-body .fc-tk-grid b{display:block;margin-top:2px;font-family:var(--mono);font-size:12px;font-weight:500;letter-spacing:.02em}.lx-free-body .fc-bars{height:25px;margin-top:10px;opacity:.9;background-image:repeating-linear-gradient(90deg,#1b1b1b 0,#1b1b1b 1.5px,transparent 1.5px,transparent 3px),repeating-linear-gradient(90deg,#1b1b1b 0,#1b1b1b 3px,transparent 3px,transparent 7px)}.lx-free-body .fc-tk-no{margin-top:6px;font-family:var(--mono);font-size:8px;letter-spacing:.1em;color:#5d5d63}.lx-free-body .fc-tk-stub{flex:0 0 44px;display:flex;align-items:center;justify-content:center;border-left:1px dashed #c9c4b8;background:#f6f3ea;font-family:var(--serif);font-size:10.5px;letter-spacing:.2em;color:#7d7d84;writing-mode:vertical-rl}.lx-free-body .fc-ph{overflow:hidden;background:#f2f2f0;color:#16161a;border-radius:14px;box-shadow:0 12px 28px #0000004c}.lx-free-body .fc-ph-bar{display:flex;justify-content:space-between;padding:9px 14px 3px;background:#eaeae6;font-size:9.5px;letter-spacing:.04em;color:#3c3c42}.lx-free-body .fc-ph-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 14px 8px;background:#eaeae6;border-bottom:1px solid #d9d9d4;font-family:var(--serif);font-size:12px;letter-spacing:.08em}.lx-free-body .fc-ph-body{padding:10px 12px 13px}.lx-free-body .fc-ph-time{margin-bottom:8px;text-align:center;font-size:8.5px;color:#8d8d94}.lx-free-body .fc-bub{max-width:82%;margin-bottom:7px;padding:7px 10px;border-radius:9px;font-size:11px;line-height:1.75;text-align:left}.lx-free-body .fc-bub.l{margin-right:auto;background:#fff;box-shadow:0 1px 2px #0000000d}.lx-free-body .fc-bub.r{margin-left:auto;background:#a9e6b4}.lx-free-body .fc-photo{position:relative;margin:0 0 7px;padding-top:52%;border-radius:8px;background:#dedede}.lx-free-body .fc-photo span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:9px;letter-spacing:.1em;color:#9a9aa0}.lx-free-body .fc-ph-input{margin:0 12px 12px;padding:7px 12px;border:1px solid #e2e2de;border-radius:16px;background:#fff;font-size:9.5px;color:#a0a0a8}.lx-free-body .fc-bp{overflow:hidden;background:#fff;color:#15171b;border-radius:6px;box-shadow:0 12px 28px #00000057}.lx-free-body .fc-bp-head{display:flex;justify-content:space-between;gap:10px;padding:8px 13px;background:#22262e;color:#e8eaee;font-size:8px;letter-spacing:.2em}.lx-free-body .fc-bp-code{display:flex;align-items:flex-end;gap:10px;padding:12px 13px 6px}.lx-free-body .fc-bp-code>span{align-self:flex-end;padding-bottom:16px;color:#9aa0aa;font-size:12px}.lx-free-body .fc-bp-code b{display:block;font-family:var(--mono);font-size:25px;font-weight:500;line-height:1;letter-spacing:.02em}.lx-free-body .fc-bp-code i{display:block;margin-top:3px;font-style:normal;font-size:9px;letter-spacing:.1em;color:#6f727a}.lx-free-body .fc-bp-seat{margin-left:auto;padding-bottom:2px;text-align:right;font-size:9px;letter-spacing:.1em;color:#6f727a}.lx-free-body .fc-bp-grid{display:flex;padding:6px 13px 8px;border-top:1px solid #ececef}.lx-free-body .fc-bp-grid>div{flex:1 1 0;min-width:0}.lx-free-body .fc-bp-grid i{display:block;font-style:normal;font-size:7.5px;letter-spacing:.1em;color:#8b8e96}.lx-free-body .fc-bp-grid b{display:block;margin-top:2px;font-family:var(--mono);font-size:11px;font-weight:500;white-space:nowrap}.lx-free-body .fc-bars.is-dark{margin:0 13px 8px}.lx-free-body .fc-bp-note{padding:0 13px 10px;font-size:8.5px;letter-spacing:.06em;color:#8b8e96}.lx-free-body .fc-nt{padding:15px 14px 12px;background:#fbf0b8;color:#3c3218;border-radius:2px;box-shadow:inset 0 0 0 1px #ffffff57,0 10px 24px #0000003d;font-family:var(--serif);transform:rotate(-.4deg)}.lx-free-body .fc-nt-title{font-size:11.5px;letter-spacing:.1em;color:#7d6a2c}.lx-free-body .fc-nt p{margin:7px 0 0;font-size:12.5px;line-height:1.95;letter-spacing:.03em;text-align:left;color:#3c3218}.lx-free-body .fc-nt-sign{margin-top:9px;text-align:right;font-size:10.5px;letter-spacing:.04em;color:#7d6a2c}.lx-free-body .fc-dlg{overflow:hidden;padding:17px 17px 0;background:#fbfbfd;color:#1c1c22;border-radius:14px;box-shadow:0 14px 32px #0000004c;text-align:center}.lx-free-body .fc-dlg-ico{display:flex;align-items:center;justify-content:center;width:30px;height:30px;margin:0 auto 8px;border-radius:50%;background:#f4d4d4;color:#c05a5a;font-family:var(--sans);font-size:15px}.lx-free-body .fc-dlg-title{font-size:13.5px;font-weight:500;letter-spacing:.06em}.lx-free-body .fc-dlg p{margin:7px 0 0;font-size:11px;line-height:1.85;text-align:center;color:#55555e}.lx-free-body .fc-dlg-btns{display:flex;margin:14px -17px 0;border-top:1px solid #e3e3e8}.lx-free-body .fc-dlg-btns span,.lx-free-body .fc-dlg-btns b{flex:1 1 0;padding:11px 4px;font-size:12.5px;font-weight:400;letter-spacing:.04em}.lx-free-body .fc-dlg-btns span{border-right:1px solid #e3e3e8;color:#55555e}.lx-free-body .fc-dlg-btns b{color:#c0392b;font-weight:500}.lx-free.is-night .lx-free-body .fc-rc,.lx-free.is-night .lx-free-body .fc-tk,.lx-free.is-night .lx-free-body .fc-ph,.lx-free.is-night .lx-free-body .fc-bp,.lx-free.is-night .lx-free-body .fc-nt,.lx-free.is-night .lx-free-body .fc-dlg{filter:brightness(.94) saturate(.96)}.lx-free-body>:first-child{margin-top:0}.lx-free-body>:last-child{margin-bottom:0}.lx-free-body p{margin:0 0 .78em;font-size:12.5px;line-height:2;letter-spacing:.045em;text-align:justify;text-justify:inter-ideograph}.lx-free-body p:last-child{margin-bottom:0}.lx-free-body h1,.lx-free-body h2,.lx-free-body h3,.lx-free-body h4,.lx-free-body h5,.lx-free-body h6{margin:0 0 .62em;font-weight:400;line-height:1.55;letter-spacing:.12em;color:var(--ink)}.lx-free-body h1{font-size:17px;letter-spacing:.16em}.lx-free-body h2{font-size:15px;letter-spacing:.14em}.lx-free-body h3{font-size:13px;letter-spacing:.12em}.lx-free-body h4,.lx-free-body h5,.lx-free-body h6{font-size:11px;letter-spacing:.18em;color:var(--muted)}.lx-free-body h2:not(:first-child),.lx-free-body h3:not(:first-child){margin-top:1.25em}.lx-free-body strong,.lx-free-body b{font-weight:500;letter-spacing:.02em}.lx-free-body em,.lx-free-body i{font-style:normal;color:var(--muted);letter-spacing:.08em}.lx-free-body mark{color:inherit;padding:0 3px;border-radius:3px;background:#7fc8b62e;background:color-mix(in srgb,var(--accent) 22%,transparent)}.lx-free-body small{font-size:9.5px;letter-spacing:.1em;color:var(--muted)}.lx-free-body u{text-decoration-color:var(--accent);text-underline-offset:4px}.lx-free-body s{opacity:.5}.lx-free-body blockquote{margin:.9em 0 1em;padding:2px 0 2px 13px;border-left:2px solid var(--accent);font-size:11.5px;line-height:1.95;letter-spacing:.06em;color:var(--ink);opacity:.92}.lx-free-body blockquote p{margin:0 0 .4em;font-size:11.5px;text-align:left}.lx-free-body blockquote cite{display:block;margin-top:4px;font-style:normal;font-size:9px;letter-spacing:.12em;color:var(--muted);text-align:right}.lx-free-body ul,.lx-free-body ol{margin:.5em 0 .95em;padding:0;list-style:none}.lx-free-body ul li,.lx-free-body ol li{position:relative;padding-left:15px;margin:0 0 .35em;font-size:12px;line-height:1.95}.lx-free-body ul li::before{content:\"\";position:absolute;left:2px;top:.82em;width:5px;height:1px;background:var(--accent);opacity:.8}.lx-free-body ol{counter-reset:lxli}.lx-free-body ol li{counter-increment:lxli}.lx-free-body ol li::before{content:counter(lxli) \".\";position:absolute;left:0;top:0;font-family:var(--sans);font-size:9px;color:var(--accent);opacity:.85;letter-spacing:.04em}.lx-free-body ul ul{margin:.3em 0 .1em}.lx-free-body ul ul li::before{width:4px;height:4px;border-radius:50%;top:.78em;background:var(--muted);opacity:.45}.lx-free-body dl{margin:.6em 0 .9em}.lx-free-body dt{font-family:var(--sans);font-size:9px;letter-spacing:.14em;color:var(--muted);margin-top:.5em}.lx-free-body dd{margin:2px 0 0;font-size:11.5px;line-height:1.9}.lx-free-body table{width:100%;margin:.8em 0 1em;border-collapse:collapse;font-size:10px;line-height:1.7;letter-spacing:.02em;table-layout:fixed}.lx-free-body th{padding:0 6px 6px 0;text-align:left;font-family:var(--sans);font-weight:400;font-size:8.5px;letter-spacing:.12em;color:var(--muted);border-bottom:1px solid var(--line)}.lx-free-body td{padding:6px 6px 6px 0;vertical-align:top;border-bottom:1px solid var(--line);color:var(--ink)}.lx-free-body td:last-child,.lx-free-body th:last-child{padding-right:0}.lx-free-body hr{border:none;height:1px;width:36px;margin:1.3em auto;background:var(--accent);opacity:.5}.lx-free-body figure{margin:1em 0}.lx-free-body figure img,.lx-free-body img{display:block;width:100%;height:auto;border-radius:10px}.lx-free-body figcaption{margin-top:6px;font-size:9px;letter-spacing:.1em;color:var(--muted);text-align:center}.lx-free-body svg{max-width:100%;height:auto}.lx-free-body video,.lx-free-body iframe{width:100%;max-width:100%;border:none;border-radius:10px}.lx-free-body code{font-family:var(--mono);font-size:10px;letter-spacing:0;padding:1px 4px;border-radius:4px;background:#7fc8b624;color:var(--ink)}.lx-free-body pre{margin:.9em 0 1em;padding:10px 11px;overflow-x:auto;font-family:var(--mono);font-size:10px;line-height:1.8;letter-spacing:0;white-space:pre;color:var(--ink);background:#ffffff57;border:1px solid var(--line);border-radius:10px;-webkit-overflow-scrolling:touch}.lx-free.is-night .lx-free-body pre{background:#ffffff0d}.lx-free-body pre code{background:none;padding:0;border-radius:0}.lx-free-body kbd{font-family:var(--mono);font-size:9.5px;padding:1px 5px;border:1px solid var(--line);border-bottom-width:2px;border-radius:4px}.lx-free-body a{color:var(--ink);text-decoration:none;border-bottom:1px dotted var(--accent);padding-bottom:1px}.lx-free-body details{margin:.8em 0;padding:7px 10px;border:1px solid var(--line);border-radius:9px;font-size:11px;line-height:1.9}.lx-free-body summary{cursor:pointer;font-family:var(--sans);font-size:9px;letter-spacing:.12em;color:var(--accent);opacity:.9;outline:none}.lx-free-body details[open] summary{margin-bottom:6px}.lx-free-body .tag,.lx-free-body .chip,.lx-free-body .badge{display:inline-block;margin:0 4px 2px 0;padding:1px 7px;font-family:var(--sans);font-size:8.5px;letter-spacing:.1em;line-height:1.7;color:var(--accent);border:1px solid #7fc8b657;border-radius:999px}.lx-free-body .cols{column-count:2;column-gap:14px;column-rule:1px solid var(--line)}.lx-free-body>*{animation:lxFreeIn .72s var(--ease) both}.lx-free-body>*:nth-child(1){animation-delay:0ms}.lx-free-body>*:nth-child(2){animation-delay:70ms}.lx-free-body>*:nth-child(3){animation-delay:140ms}.lx-free-body>*:nth-child(4){animation-delay:205ms}.lx-free-body>*:nth-child(5){animation-delay:265ms}.lx-free-body>*:nth-child(n+6){animation-delay:320ms}@keyframes lxFreeIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce).lx-free{transition-duration:.01ms !important}.lx-free-body>*{animation:none !important}</style><style>.lx-ph{--ink:#3f4049;--muted:#9b9daa;--accent:#7fc8b6;--hot:#d98f8f;--line:#78829624;--screen:#fbfbf9;--card:#ffffffdb;--bezel:linear-gradient(160deg,#3a3d48,#23252d 55%,#2f323c);--frame-line:#ffffff24;--ease:cubic-bezier(.32,.02,.22,1);--lx-beat:5.6s;--lx-morph:3.1s;--serif:\"JiangChengLvDongSong\",\"Songti SC\",\"STSong\",\"Noto Serif SC\",serif;--sans:\"Avenir Next\",\"Segoe UI\",\"PingFang SC\",\"Hiragino Sans GB\",sans-serif;box-sizing:border-box;width:min(100%,320px);margin:.9em auto;font-family:var(--sans);font-weight:400;-webkit-tap-highlight-color:transparent}.lx-ph *,.lx-ph *::before,.lx-ph *::after{box-sizing:border-box}.lx-ph-frame{position:relative;padding:9px 9px 10px;border-radius:36px;background:var(--bezel);box-shadow:0 14px 34px #3c465a38,0 2px 0 #ffffff14 inset;transition:background var(--lx-morph) var(--ease),box-shadow calc(var(--lx-morph) * .8) var(--ease)}.lx-ph-frame::after{content:\"\";position:absolute;inset:0;border-radius:36px;pointer-events:none;box-shadow:inset 0 0 0 1px var(--frame-line)}.lx-ph-screen{position:relative;min-height:300px;overflow:hidden;border-radius:28px;background:var(--screen);box-shadow:inset 0 0 0 1px #0000000a;transition:background-color var(--lx-morph) var(--ease)}.lx-ph.is-night{--ink:#e7e5f0;--muted:#9c9ab0;--accent:#93c8e0;--hot:#d99a9a;--line:#ebebff1a;--screen:#191b25;--card:#ffffff0d;--bezel:linear-gradient(160deg,#2a2c35,#17181e 55%,#22242c);--frame-line:#ffffff1a;box-shadow:none}.lx-ph-bar{position:relative;display:flex;align-items:center;justify-content:space-between;padding:11px 16px 4px;font-size:9px;letter-spacing:.06em;color:var(--ink);opacity:.78}.lx-ph-time{font-size:10px;letter-spacing:.1em}.lx-ph-island{position:absolute;top:6px;left:50%;width:62px;height:15px;margin-left:-31px;border-radius:9px;background:#1b1c22}.lx-ph-icons{display:flex;align-items:center;gap:5px}.lx-ph-sig{display:flex;align-items:flex-end;gap:1.5px;height:8px}.lx-ph-sig i{width:2px;border-radius:1px;background:currentColor;opacity:.13;transition:opacity .55s ease}.lx-ph-sig i:nth-child(1){height:3px}.lx-ph-sig i:nth-child(2){height:4.5px}.lx-ph-sig i:nth-child(3){height:6px}.lx-ph-sig i:nth-child(4){height:7.5px}.lx-ph-sig i.is-on{opacity:.88}.lx-ph-bat{position:relative;width:17px;height:8px;border:1px solid currentColor;border-radius:2.5px;opacity:.8}.lx-ph-bat::before{content:\"\";position:absolute;left:1.5px;top:1.5px;bottom:1.5px;width:calc((100% - 3px) * var(--bat,72) / 100);border-radius:1.5px;background:currentColor;opacity:.9;transition:width .85s cubic-bezier(.4,.02,.2,1),background-color .6s ease}.lx-ph-bat::after{content:\"\";position:absolute;right:-3.5px;top:2px;width:2px;height:3px;border-radius:0 1px 1px 0;background:currentColor;opacity:.6}.lx-ph-bat.is-low{color:var(--hot);animation:lxPhBatLow 2.6s ease-in-out infinite}@keyframes lxPhBatLow{0%,100%{opacity:.55}50%{opacity:.95}}.lx-ph-bat.is-full{opacity:.95}.ph-lock-vitals{position:absolute;top:11px;right:15px;display:flex;align-items:center;gap:5px;font-family:var(--sans);font-size:8.5px;letter-spacing:.04em;color:var(--ink);opacity:.62}.ph-lock-vitals b{font-weight:400;font-size:8.5px}.ph-lock-vitals .lx-ph-bat{opacity:.9}.ph-lock-vitals .lx-ph-bat.is-low{opacity:1}.lx-ph-tabs{display:flex;gap:0;padding:6px 10px 0;overflow-x:auto;scrollbar-width:none}.lx-ph-tabs::-webkit-scrollbar{display:none}.lx-ph-tab{flex:1 0 auto;padding:8px 7px 9px;border:none;background:none;cursor:pointer;font-family:var(--sans);font-size:9.5px;letter-spacing:.06em;color:var(--muted);opacity:.7;position:relative;transition:color .4s var(--ease),opacity .4s var(--ease)}.lx-ph-tab::after{content:\"\";position:absolute;left:50%;bottom:2px;width:14px;height:1.5px;margin-left:-7px;border-radius:1px;background:var(--accent);opacity:0;transform:scaleX(.4);transition:opacity .45s var(--ease),transform .45s var(--ease)}.lx-ph-tab.is-on{color:var(--ink);opacity:1}.lx-ph-tab.is-on::after{opacity:.9;transform:scaleX(1)}.lx-ph-body{position:relative;min-height:246px;max-height:332px;overflow-y:auto;overflow-x:hidden;padding:6px 14px 10px;scrollbar-width:thin}.lx-ph-body::-webkit-scrollbar{width:3px}.lx-ph-body::-webkit-scrollbar-thumb{background:var(--line);border-radius:2px}.ph-read{position:relative;left:auto;right:auto;bottom:auto;z-index:2;margin:2px 2px 0;padding:8px 2px 4px;border-top:1px solid var(--line);transition:opacity .4s var(--ease),border-color var(--lx-morph) var(--ease)}.lx-ph.is-locked .ph-read{opacity:0}.ph-read-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:8.5px;letter-spacing:.12em;color:var(--muted)}.ph-read-lab{flex:0 0 auto;opacity:.72}.ph-read-head b{flex:1 1 auto;min-width:0;font-weight:400;font-size:9.5px;letter-spacing:.06em;color:var(--accent);opacity:.95;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.ph-read-au{flex:0 0 auto;font-style:normal;font-size:8.5px;color:var(--muted);opacity:.8;max-width:34%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.ph-read-q{margin:3px 0 0;font-family:var(--serif);font-size:10px;line-height:1.55;letter-spacing:.02em;color:var(--ink);opacity:.82;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ph-read-q::before{content:\"「\";opacity:.38}.ph-read-q::after{content:\"」\";opacity:.38}.ph-read-prog{display:flex;align-items:center;gap:7px;margin-top:5px;font-size:7.6px;letter-spacing:.04em;color:var(--muted)}.ph-read-bar{flex:1 1 auto;height:2px;border-radius:2px;background:#78829629;overflow:hidden}.ph-read-bar b{display:block;width:var(--pct,42%);height:100%;border-radius:2px;background:linear-gradient(90deg,#7fc8b6eb,#7fc8b666);transition:width 1s var(--ease),background .6s ease}.ph-read-bar[hidden]{display:none}.ph-read-meta{flex:0 0 auto;white-space:nowrap;opacity:.92}.ph-read-meta b{font-weight:400;color:var(--accent);opacity:.95}.ph-read-meta i{font-style:normal;margin:0 3px;opacity:.45}.ph-read-note{display:none;align-items:flex-start;gap:5px;margin-top:7px}.ph-read.is-open .ph-read-note{display:flex}.ph-read-note-lab{flex:0 0 auto;padding:1px 3px 2px;border:1px solid #7fc8b657;border-radius:3px;font-size:7px;letter-spacing:.08em;line-height:1.2;color:var(--accent);opacity:.85}.ph-read-note-txt{flex:1 1 auto;min-width:0;margin:0;padding-left:5px;border-left:1.5px solid #7fc8b64c;font-family:var(--serif);font-size:9px;line-height:1.55;letter-spacing:.01em;color:var(--ink);opacity:.80;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;transition:opacity .4s ease}.ph-read.is-open .ph-read-note-txt{-webkit-line-clamp:4;opacity:.92}.ph-read{cursor:pointer}.ph-read:focus-visible{outline:1px solid #7fc8b680;outline-offset:2px}.lx-ph-book{display:none}.lx-ph-body.is-in{animation:lxPhIn .5s var(--ease) both}@keyframes lxPhIn{from{opacity:0;transform:translateX(7px)}to{opacity:1;transform:none}}.lx-ph-appname{padding:2px 0 6px;font-family:var(--serif);font-size:12px;letter-spacing:.16em;color:var(--ink);opacity:.9}.ph-empty{margin:26px 0 30px;text-align:center;font-family:var(--sans);font-size:10.5px;letter-spacing:.08em;color:var(--muted);opacity:.48}.ph-more{margin:6px 0 2px;text-align:center;font-family:var(--sans);font-size:9px;letter-spacing:.06em;color:var(--muted);opacity:.55}.ph-row{display:flex;align-items:center;gap:11px;padding:11px 0 12px;border-bottom:1px solid var(--line)}.ph-row:last-child{border-bottom:none}.ph-ava{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:8px;font-family:var(--serif);font-size:10px;letter-spacing:.04em;color:#fff;background:linear-gradient(150deg,var(--accent),#7fc8b673);opacity:.9}.ph-ava.is-2{background:linear-gradient(150deg,#d9a98b,#d9a98b66)}.ph-ava.is-3{background:linear-gradient(150deg,#9aa8d0,#9aa8d066)}.ph-ava.is-4{background:linear-gradient(150deg,#c9a2b8,#c9a2b866)}.ph-ava.is-group{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;align-items:stretch;justify-items:stretch;gap:2px;padding:4px;background:#7fc8b61f;border:1px solid var(--line)}.ph-ava.is-group i{border-radius:3px;opacity:.85}.ph-ava.is-group i:nth-child(1){background:linear-gradient(150deg,#a9cfbf,#cfe4dc)}.ph-ava.is-group i:nth-child(2){background:linear-gradient(150deg,#d9a98b,#eed3c2)}.ph-ava.is-group i:nth-child(3){background:linear-gradient(150deg,#9aa8d0,#cfd6e8)}.ph-ava.is-group i:nth-child(4){background:linear-gradient(150deg,#c9a2b8,#e6cdd8)}.ph-main{flex:1 1 auto;min-width:0}.ph-main b{display:block;font-family:var(--serif);font-weight:400;font-size:11.5px;letter-spacing:.08em;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-main i{display:block;margin-top:3px;font-style:normal;font-size:9.4px;line-height:1.5;letter-spacing:.02em;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-row.is-unread .ph-main i{color:var(--ink);opacity:.75}.ph-side{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:8px;letter-spacing:.04em;color:var(--muted);opacity:.8}.ph-dot{width:5px;height:5px;border-radius:50%;background:var(--hot);opacity:.9}.ph-call{display:flex;align-items:baseline;gap:8px;padding:9px 0;border-bottom:1px solid var(--line);font-size:9.5px;color:var(--muted)}.ph-call:last-child{border-bottom:none}.ph-dir{flex:0 0 12px;font-size:10px;text-align:center}.ph-dir.out{color:var(--accent)}.ph-dir.in{color:var(--muted)}.ph-dir.miss{color:var(--hot)}.ph-call b{flex:1 1 auto;font-family:var(--serif);font-weight:400;font-size:11px;letter-spacing:.08em;color:var(--ink);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-call span{flex:0 0 auto;font-size:8px;opacity:.85;letter-spacing:.04em}.ph-note{margin-top:2px;padding:12px 13px 13px;border-radius:10px;background:var(--card);border:1px solid var(--line);box-shadow:0 2px 8px #78829612}.ph-note h4{margin:0 0 7px;font-family:var(--serif);font-weight:400;font-size:11.5px;letter-spacing:.1em;color:var(--ink)}.ph-note p{margin:0 0 5px;font-family:var(--serif);font-size:10.5px;line-height:1.95;letter-spacing:.04em;color:var(--ink);opacity:.92}.ph-note time{display:block;margin-top:9px;font-size:8px;letter-spacing:.08em;color:var(--muted);opacity:.8}.ph-album{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:2px}.ph-tile{position:relative;padding-top:100%;border-radius:6px;overflow:hidden;background:var(--card)}.ph-tile i{position:absolute;inset:0;opacity:.55}.ph-tile span{position:absolute;left:4px;bottom:3px;font-size:7px;letter-spacing:.02em;color:#fff;opacity:.95;text-shadow:0 1px 3px #28323c73}.ph-album-foot{margin-top:8px;font-size:8px;letter-spacing:.08em;color:var(--muted);opacity:.8;text-align:center}.ph-map{margin-top:2px;border-radius:10px;overflow:hidden;border:1px solid var(--line);background:var(--card)}.ph-map svg{display:block;width:100%;height:auto}.ph-place{display:flex;align-items:baseline;gap:8px;padding:7px 0 7px 2px;border-bottom:1px solid var(--line);font-size:9px;color:var(--muted)}.ph-place:last-child{border-bottom:none}.ph-pin{flex:0 0 auto;width:5px;height:5px;border-radius:50%;background:var(--accent);opacity:.9}.ph-place b{flex:1 1 auto;font-family:var(--serif);font-weight:400;font-size:10.5px;letter-spacing:.07em;color:var(--ink);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-bill{display:flex;align-items:baseline;gap:8px;padding:9px 0;border-bottom:1px solid var(--line);font-size:9px;color:var(--muted)}.ph-bill:last-child{border-bottom:none}.ph-bill b{flex:1 1 auto;font-family:var(--serif);font-weight:400;font-size:10.5px;letter-spacing:.06em;color:var(--ink);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-bill em{flex:0 0 auto;font-style:normal;font-size:10px;letter-spacing:.02em;color:var(--ink)}.ph-bill em.out{color:var(--muted)}.ph-bill.is-odd em{color:var(--hot)}.lx-ph-lockbtn{position:absolute;left:13px;top:12px;width:13px;height:13px;padding:0;border:none;background:none;cursor:pointer;color:var(--ink);opacity:.55;transition:opacity .3s var(--ease)}.lx-ph-lockbtn:active{opacity:.9}.lx-ph-lockbtn::before{content:\"\";position:absolute;left:2px;bottom:1px;width:9px;height:6px;border-radius:1.5px;background:currentColor;opacity:.8}.lx-ph-lockbtn::after{content:\"\";position:absolute;left:4.5px;top:0;width:4px;height:5px;border:1px solid currentColor;border-bottom:none;border-radius:3px 3px 0 0;opacity:.8}.ph-lock{--lock-a:#f4f8f3;--lock-b:#e7efe9;position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;align-items:center;padding:34px 16px 0;background:linear-gradient(172deg,var(--lock-a),var(--lock-b));opacity:0;transform:scale(1.045);pointer-events:none;transition:opacity .5s var(--ease),transform .55s var(--ease)}.lx-ph.is-night .ph-lock{--lock-a:#1e202a;--lock-b:#131419}.ph-lock.is-on{opacity:1;transform:none;pointer-events:auto}.lx-ph.is-locked .lx-ph-bar,.lx-ph.is-locked .lx-ph-tabs,.lx-ph.is-locked .lx-ph-body,.lx-ph.is-locked .lx-ph-home,.lx-ph.is-locked .ph-dt{opacity:0;pointer-events:none}.ph-lock-clock{font-family:var(--serif);font-size:40px;letter-spacing:.06em;color:var(--ink);line-height:1.1}.ph-lock-date{margin-top:4px;font-size:9px;letter-spacing:.1em;color:var(--ink);opacity:.72}.ph-lock-wx{margin-top:3px;font-size:8.5px;letter-spacing:.08em;color:var(--ink);opacity:.55}.ph-lock-hero{width:100%;margin-top:16px;padding:10px 12px 11px;border-radius:12px;background:var(--card);border:1px solid var(--line);box-shadow:0 4px 14px #3c465a14}.ph-lock-hero .ph-lock-app{display:flex;align-items:center;gap:5px;font-size:7.5px;letter-spacing:.09em;color:var(--muted);opacity:.9}.ph-lock-app i{width:4px;height:4px;border-radius:50%;background:var(--accent);animation:lxPhBreath var(--lx-beat) ease-in-out infinite}.ph-lock-hero b{display:block;margin-top:5px;font-family:var(--serif);font-weight:400;font-size:11px;letter-spacing:.06em;color:var(--ink)}.ph-lock-hero p{margin:4px 0 0;font-family:var(--serif);font-size:9.5px;line-height:1.8;letter-spacing:.03em;color:var(--ink);opacity:.78}.ph-lock-stack{width:100%;margin-top:8px;display:flex;flex-direction:column;gap:6px}.ph-lk-card{display:flex;align-items:baseline;gap:8px;padding:7px 11px;border-radius:10px;background:var(--card);border:1px solid var(--line);opacity:.82;transform-origin:center top}.ph-lk-card:nth-child(1){transform:scale(.965);opacity:.72}.ph-lk-card:nth-child(2){transform:scale(.982);opacity:.78}.ph-lk-card b{flex:0 0 auto;font-family:var(--serif);font-weight:400;font-size:9.5px;letter-spacing:.05em;color:var(--ink)}.ph-lk-card span{flex:1 1 auto;min-width:0;font-size:8.5px;letter-spacing:.02em;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-lock-foot{margin-top:auto;padding-bottom:16px;display:flex;flex-direction:column;align-items:center;gap:7px;font-size:8px;letter-spacing:.12em;color:var(--muted);opacity:.7}.ph-lock-foot i{width:46px;height:3px;border-radius:2px;background:currentColor;opacity:.4;animation:lxPhSlide var(--lx-beat) ease-in-out infinite}@keyframes lxPhBreath{0%,100%{opacity:.35;transform:scale(.86)}50%{opacity:1;transform:scale(1.12)}}@keyframes lxPhSlide{0%,100%{transform:translateY(0);opacity:.35}50%{transform:translateY(-3px);opacity:.6}}.ph-empty{padding:40px 0;text-align:center;font-size:9px;letter-spacing:.1em;color:var(--muted);opacity:.6}.lx-ph-home{height:20px;display:flex;align-items:center;justify-content:center}.lx-ph-home i{width:74px;height:3px;border-radius:2px;background:currentColor;opacity:.22;color:var(--ink)}.lx-ph-cap{margin-top:8px;text-align:center;font-family:var(--serif);font-size:9px;letter-spacing:.16em;color:var(--muted);opacity:.55}.ph-row,.ph-call,.ph-place,.ph-bill,.ph-wrow,.ph-note,.ph-tile{cursor:pointer;transition:background-color .3s var(--ease),opacity .3s var(--ease)}.ph-row,.ph-call,.ph-place,.ph-bill,.ph-wrow{margin:0 -6px;padding-left:6px;padding-right:6px;border-radius:7px}.ph-row:active,.ph-call:active,.ph-place:active,.ph-bill:active,.ph-wrow:active,.ph-note:active{background:#7fc8b61f}.ph-tile:active{opacity:.78}.ph-chev{flex:0 0 auto;font-size:9px;letter-spacing:0;color:var(--muted);opacity:.45}.ph-wrow{display:flex;align-items:center;gap:9px;padding:9px 6px;border-bottom:1px solid var(--line)}.ph-wrow:last-child{border-bottom:none}.ph-mag{position:relative;flex:0 0 12px;height:12px}.ph-mag::before{content:\"\";position:absolute;left:0;top:0;width:8px;height:8px;border:1px solid var(--muted);border-radius:50%;opacity:.75}.ph-mag::after{content:\"\";position:absolute;right:0;bottom:2px;width:5px;height:1px;background:var(--muted);transform:rotate(40deg);transform-origin:right center;opacity:.75}.ph-wrow .ph-main b{letter-spacing:.06em}.ph-dt{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;background:var(--screen);opacity:0;transform:translateX(16px);pointer-events:none;transition:opacity .46s var(--ease),transform .5s var(--ease)}.ph-dt.is-on{opacity:1;transform:none;pointer-events:auto}.lx-ph-island{z-index:6}.ph-dt-head{display:flex;align-items:center;gap:10px;padding:24px 15px 10px;border-bottom:1px solid var(--line)}.ph-dt-back{flex:0 0 auto;width:22px;height:22px;padding:0;border:1px solid var(--line);border-radius:50%;background:none;cursor:pointer;font-family:var(--sans);font-size:10px;line-height:1;color:var(--ink);opacity:.7;transition:opacity .3s var(--ease),background-color .3s var(--ease)}.ph-dt-back:active{opacity:1;background:#7fc8b624}.ph-dt-title{flex:1 1 auto;min-width:0;font-family:var(--serif);font-size:11px;letter-spacing:.12em;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph-dt-app{flex:0 0 auto;font-size:8px;letter-spacing:.08em;color:var(--muted);opacity:.8}.ph-dt-body{flex:1 1 auto;min-height:210px;max-height:none;overflow-y:auto;overflow-x:hidden;padding:12px 15px 22px;scrollbar-width:thin}.ph-dt-body::-webkit-scrollbar{width:3px}.ph-dt-body::-webkit-scrollbar-thumb{background:var(--line);border-radius:2px}.ph-dt-body.is-chat{display:flex;flex-direction:column}.ph-chatbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px;padding:8px 13px 9px;border:1px solid var(--line);border-radius:16px;font-size:9px;letter-spacing:.06em;color:var(--muted);opacity:.55}.ph-chatbar .ph-send{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:15px;height:15px;border-radius:50%;background:var(--accent);color:#fff;font-style:normal;font-size:8px;opacity:.9}.ph-dt-body.is-chat .ph-thread{margin-top:auto}.ph-dt-big{padding:8px 0 4px;font-family:var(--serif);font-size:21px;letter-spacing:.06em;color:var(--ink)}.ph-dt-big.is-hot{color:var(--hot)}.ph-kv{display:flex;align-items:baseline;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:9px}.ph-kv span{flex:0 0 42px;letter-spacing:.06em;color:var(--muted);opacity:.9}.ph-kv b{flex:1 1 auto;min-width:0;font-family:var(--serif);font-weight:400;font-size:10.5px;letter-spacing:.05em;color:var(--ink)}.ph-thread{display:flex;flex-direction:column;gap:10px;padding:8px 0 6px}.ph-bub{max-width:80%;padding:8px 11px;border-radius:11px;font-family:var(--serif);font-size:10.5px;line-height:1.95;letter-spacing:.03em;color:var(--ink)}.ph-bub .ph-from{display:block;margin-bottom:3px;font-family:var(--sans);font-size:7.5px;letter-spacing:.08em;color:var(--muted);opacity:.9}.ph-bub.l{align-self:flex-start;margin-right:auto;background:var(--card);border:1px solid var(--line)}.ph-bub.r{align-self:flex-end;margin-left:auto;background:#7fc8b629}.lx-ph.is-night .ph-bub.r{background:#93c8e021}.ph-thread.is-group{gap:6px}.ph-thread.is-group .ph-bub{padding:6px 9px;font-size:9.5px;line-height:1.75}.ph-dt-say{margin-top:12px;padding-left:9px;border-left:2px solid #7fc8b680;font-family:var(--serif);font-size:10px;line-height:1.95;letter-spacing:.04em;color:var(--ink);opacity:.82}.ph-shot{position:relative;padding-top:54%;margin-top:4px;border-radius:9px;overflow:hidden}.ph-shot i{position:absolute;inset:0;opacity:.6}.ph-shot span{position:absolute;left:8px;bottom:6px;font-size:7.5px;letter-spacing:.04em;color:#fff;text-shadow:0 1px 3px #28323c73}.ph-res{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line)}.ph-res b{font-family:var(--serif);font-weight:400;font-size:10.5px;letter-spacing:.05em;color:var(--ink)}.ph-res i{font-style:normal;font-size:8px;letter-spacing:.04em;color:var(--muted)}.ph-dt-note{margin-top:10px;font-size:8px;letter-spacing:.06em;color:var(--muted);opacity:.75;text-align:center}.lx-ph-data{display:none}@media (prefers-reduced-motion:reduce).lx-ph-body.is-in{animation:none !important}.lx-ph-frame,.lx-ph-screen{transition-duration:.01ms !important}body{position:relative;min-height:84px;padding:6px 8px 10px;-webkit-tap-highlight-color:transparent}.lx-fab{position:fixed;left:auto;top:auto}.lx-ring{position:fixed;inset:0}.lx-card{position:relative;left:auto;top:auto;margin:6px auto 0;width:100%;max-width:none;max-height:none;transform-origin:50% 0}.lx-card-body{overflow:visible;max-height:none;-webkit-overflow-scrolling:auto}body.lx-locked{overflow:visible}html.is-panel,html.is-panel body{height:100%;min-height:0;margin:0;padding:0;background:transparent;overflow:hidden}html.is-panel .lx-fab,html.is-panel .lx-ring{display:none!important}html.is-panel .lx-card{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;border-radius:0;box-shadow:none;opacity:1;transform:none;background:#fbfdfc}html.is-panel .lx-card-bar{display:none}html.is-panel body.is-night .lx-card{background:linear-gradient(168deg,#233130,#141f21)}html.is-panel body.is-night .lx-card-body{background:transparent}html.is-panel .lx-card-body{height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 4px 14px}html.is-panel .lx-tline{height:34px;padding:0 46px 0 16px;background:none;border-bottom-color:#7fc8b642}html.is-panel .lx-tline b{font-size:13px;letter-spacing:.18em}html.is-panel .lx-nowpop{top:44px;left:12px;right:12px}html.is-panel .lx-nowpop .lx-np-t{font-size:15px}html.is-host .lx-fab,html.is-host .lx-ring{display:none!important}html.is-orb-off .lx-fab,html.is-orb-off .lx-ring{display:none!important}html.is-orb-off body{min-height:0;padding:0}html.is-host .lx-card-bar{display:none}html.is-host body{min-height:100vh;display:flex;flex-direction:column;justify-content:center;background:#fbfdfc;padding:8px 8px 12px}html.is-host .lx-card{margin:0 auto;max-width:520px}.lx-cb-btn.is-back{font-size:15px}html.is-big,html.is-big body{height:100vh;min-height:0;margin:0;padding:0;overflow:hidden;background:#fbfdfc}html.is-big .lx-fab,html.is-big .lx-ring{display:none!important}html.is-big .lx-card{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border-radius:0;box-shadow:none;transform:none;opacity:1}html.is-big .lx-card-body{height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:14px;display:flex;flex-direction:column;justify-content:center}html.is-big .lx-cb-grip{opacity:.4}html.is-big body{background:#fff}html.is-frame body{display:block!important;min-height:0!important;height:auto!important;background:transparent!important;padding:0!important;overflow:visible!important}html.is-frame .lx-fab,html.is-frame .lx-ring{display:none!important}html.is-frame .lx-card{position:relative!important;inset:auto!important;left:auto!important;top:auto!important;width:100%!important;max-width:none!important;max-height:none;margin:0!important;border-radius:14px!important;opacity:1!important;transform:none!important;box-shadow:0 8px 22px -16px #0c302840,0 0 0 1px #7fc8b680!important}html.is-frame .lx-card[hidden]{display:none!important}html.is-frame .lx-card-body{max-height:none}html.is-frame.is-big .lx-card{position:relative!important;height:auto!important;inset:auto!important}.lx-frow{display:none}html.is-frame .lx-frow{display:flex!important;gap:5px;align-items:center;padding:2px 2px 6px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;font-family:var(--sans)}html.is-frame .lx-frow::-webkit-scrollbar{display:none}html.is-frame .lx-frow button{flex:0 0 auto;appearance:none;height:26px;padding:0 10px;border-radius:13px;border:1px solid #7fc8b685;background:#ffffffe8;color:#245749;font-family:var(--sans);font-size:10px;line-height:1;cursor:pointer;white-space:nowrap;box-shadow:0 4px 10px -8px #0c302860}html.is-frame .lx-frow button b{font-family:var(--sans);font-weight:600;font-size:9.5px;letter-spacing:.04em;margin-right:4px;color:#6ea99b}html.is-frame .lx-frow button.is-on{background:#7fc8b62e;border-color:#7fc8b6;color:#1f4a43}html.is-frame .lx-frow .lx-frow-x{padding:0 9px;color:#8aa39d}html.is-frame.is-host body{display:flex!important;flex-direction:column;justify-content:center;min-height:100%!important}html.is-frame.is-host .lx-frow{position:sticky;top:0;z-index:2;background:#f5f9f7}html.is-frame.is-host .lx-card{margin:auto 0!important}html.is-frame body{display:flex!important;flex-direction:column;justify-content:flex-start}html.is-frame .lx-card{margin:0 0 0 0!important}html.is-ext-panel body{min-height:100vh!important}html.is-ext-panel .lx-card{margin:auto 0!important}html.is-frame .lx-cb-btn#lxBigBtn{display:none!important}html.is-ext-panel .lx-frow{padding-top:calc(2px+env(safe-area-inset-top))}html.is-ext-panel .lx-frow{display:none!important}</style>\n<script>function lxFill(text) {\ntry { return _lxFill(text); } catch (e) { try { console.warn('lx data', e); } catch (q) {} return false; }\n}\n/* 外层 iframe 高度变了以后重算画布尺寸：不然 canvas 会被拉伸成一道糊掉的纹理 */\nwindow.lxReflow = function () {\n  var roots = document.querySelectorAll('.lx-status');\n  for (var i = 0; i < roots.length; i++) {\n    if (roots[i].__lxResize) { try { roots[i].__lxResize(); } catch (e) {} }\n  }\n  /* 翻牌卡的高度是按内容量出来的，字填完必须重算，否则内容会被 .lx-status 的 overflow 切掉 */\n  var flips = document.querySelectorAll('.lx-st-flip');\n  for (var j = 0; j < flips.length; j++) {\n    var fl = flips[j];\n    var f = fl.querySelector('.lx-st-face-front');\n    var b = fl.querySelector('.lx-st-face-back');\n    if (!f) continue;\n    var on = fl.classList.contains('is-flipped');\n    var h = on && b ? b.offsetHeight : f.offsetHeight;\n    if (h > 0) fl.style.height = h + 'px';\n  }\n};\n/* 换角色 / 换聊天时先把上一楼留下的字清干净，再填新的；新数据没写的字段就保持空白 */\nwindow.lxResetStatus = function () {\n  var b = document.getElementById('lxCardBody');\n  if (!b) return;\n  try { document.body.__lxFillFp = ''; } catch (e0) {}\n  var sels = ['.lx-st-name', '.lx-st-role', '.lx-st-ava', '.lx-st-hush', '.lx-st-moodline span',\n    '.lx-hr-place', '.lx-hr-time', '.lx-hr-line', '.lx-hr-note-txt', '.lx-hr-note-sign',\n    '.lx-st-wish-face:not(.lx-st-wish-back) .lx-st-wish-txt', '.lx-st-wish-back .lx-st-wish-txt',\n    '.lx-st-wish-back .lx-st-wish-sub'];\n  for (var i = 0; i < sels.length; i++) {\n    var els = b.querySelectorAll(sels[i]);\n    for (var j = 0; j < els.length; j++) els[j].textContent = '';\n  }\n  var wkids = b.querySelectorAll('.lx-hr-weather .lx-hr-wk, .lx-hr-weather .lx-hr-temp, .lx-hr-weather .lx-hr-desc');\n  for (var k = 0; k < wkids.length; k++) wkids[k].textContent = '';\n  var statv = b.querySelectorAll('.lx-stat-val b');\n  for (var m = 0; m < statv.length; m++) statv[m].textContent = '';\n  var ft = b.querySelectorAll('.lx-hr-foot span');\n  for (var n = 0; n < ft.length; n++) ft[n].textContent = '';\n};\nfunction _lxFill(text) {\nvar txt = String(text == null ? '' : text);\nif (!txt.trim()) return false;\nvar fp = txt.length + '|' + txt.slice(0, 40) + '|' + txt.slice(-40);\ntry { if (txt && document.body.__lxFillFp === fp) return true; } catch (e0) {}\nvar SEC = {}, cur = null;\n/* <ice>…</ice>（<free>/<custom_card> 同）：模型写的自定义实体卡，归到自由卡渲染 */\nvar iceHtml = '', iceRe = /<(?:ice|free|custom_card)\\s*>([\\s\\S]*?)<\\/(?:ice|free|custom_card)>/gi, im;\nwhile ((im = iceRe.exec(txt))) iceHtml += im[1];\n/* 壳块从原文里整段拿掉，免得后面按行切分时又把 <ice>/<style> 这些壳行重复灌进自由卡 */\ntxt = txt.replace(/<(?:ice|free|custom_card)\\s*>[\\s\\S]*?<\\/(?:ice|free|custom_card)>/gi, '');\nif (iceHtml.trim()) { SEC['自由'] = SEC['自由'] || []; SEC['自由'].push(iceHtml.trim()); }\ntxt.split(/\\r?\\n/).forEach(function (raw) {\nvar line = raw.replace(/^[\\s　]+|[\\s　]+$/, '');\nvar m = line.match(/^[\\[【]+(状态|计划|日记|手机|书摘|自由|日历)[\\]】]+(.*)$/);\nif (m) { cur = m[1]; SEC[cur] = SEC[cur] || []; if (m[2] && m[2].trim()) SEC[cur].push(m[2].trim()); return; }\nif (cur) SEC[cur].push(line);\n});\nfunction esc(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }\n/* 自由卡注入：把 <style> 抽到 iframe 头部生效，规则文本不留在卡片正文里；\n   顺手剥掉残留的 ice/free/custom_card 壳标签，避免标签当纯文本露出来 */\nfunction freeInject(fb, html) {\n  if (!fb) return;\n  var tmp = document.createElement('div');\n  tmp.innerHTML = String(html == null ? '' : html);\n  var wraps = tmp.querySelectorAll('ice, free, custom_card');\n  for (var wi = 0; wi < wraps.length; wi++) {\n    var w = wraps[wi];\n    while (w.firstChild) w.parentNode.insertBefore(w.firstChild, w);\n    w.parentNode.removeChild(w);\n  }\n  var styles = tmp.querySelectorAll('style');\n  if (styles.length) {\n    var head = document.head || document.getElementsByTagName('head')[0];\n    for (var si = 0; si < styles.length; si++) {\n      var copy = document.createElement('style');\n      copy.textContent = styles[si].textContent;\n      if (head) head.appendChild(copy);\n      styles[si].parentNode.removeChild(styles[si]);\n    }\n  }\n  fb.innerHTML = tmp.innerHTML;\n}\nfunction pad2(n) { return (n < 10 ? '0' : '') + n; }\nvar body = document.getElementById('lxCardBody');\nfunction putTag(tag, text) {\nvar has = !!(text && text.trim());\nvar el = body.querySelector(tag);\nif (!el) {\nif (!has) return;\nel = document.createElement(tag); el.style.display = 'none'; body.insertBefore(el, body.firstChild);\n}\nvar nv = has ? text : '';\nif (el.textContent !== nv) el.textContent = nv;   // 这一楼没写这一节，就把上一楼的内容清掉\n}\nvar FIELDS = [\n{ key: '名字', sel: '.lx-st-name' },\n{ key: '身份', sel: '.lx-st-role' },\n{ key: '字母', sel: '.lx-st-ava' },\n{ key: '心情', sel: '.lx-st-moodline span' },\n{ key: '没说出口', sel: '.lx-st-hush' },\n{ key: '想做', sel: '.lx-st-wish-face:not(.lx-st-wish-back) .lx-st-wish-txt', quote: true },\n{ key: '原因', sel: '.lx-st-wish-back .lx-st-wish-txt' },\n{ key: '原因补充', sel: '.lx-st-wish-back .lx-st-wish-sub' },\n{ key: '地点', sel: '.lx-hr-place' },\n{ key: '这一处时间', sel: '.lx-hr-time' },\n{ key: '天气', sel: '.lx-hr-weather .lx-hr-wk' },\n{ key: '温度', sel: '.lx-hr-weather .lx-hr-temp' },\n{ key: '风', sel: '.lx-hr-weather .lx-hr-desc' },\n{ key: '一句话', sel: '.lx-hr-line' },\n{ key: '周围', sel: '.lx-hr-foot span:nth-of-type(1)' },\n{ key: '人声', sel: '.lx-hr-foot span:nth-of-type(2)' },\n{ key: '气味', sel: '.lx-hr-foot span:nth-of-type(3)' },\n{ key: '明日天气', sel: '.lx-hr-tmw .lx-hr-wk' },\n{ key: '明日温度', sel: '.lx-hr-tmw .lx-hr-temp' },\n{ key: '明日备注', sel: '.lx-hr-tmw .lx-hr-desc' },\n{ key: '历史上的今天', sel: '.lx-hr-his' },\n{ key: '历史补充', sel: '.lx-hr-his-sub' },\n{ key: '寄语', sel: '.lx-hr-note-txt' },\n{ key: '署名', sel: '.lx-hr-note-sign', dash: true }\n];\nfunction isPh(s) {\nreturn s.length <= 26 && /一句话定义|越短越准|真正拦着|不太敢承认|一直想做|始终没做|这一处叫什么|这一刻的光|同一天的另一件|某年的今天|就说这句|谁在说|待补|留空|随便写|某某|写下这/.test(s);\n}\nfunction unwrap(v) {\nvar s = String(v == null ? '' : v).trim();\nvar m = s.match(/^【\\s*([^【】]{1,24})\\s*】$/);\nif (m) s = m[1];\nreturn isPh(s) ? '' : s;\n}\nfunction setField(f, v) {\nvar el = body.querySelector(f.sel);\nif (!el) return;\nv = unwrap(v);\nvar next = v ? (f.dash ? '—— ' + v : v) : '';\nif (f.quote) {\nif (el.__q !== next) { el.__q = next; el.innerHTML = next ? '<span class=\"lx-q\">“</span>' + esc(v) + '<span class=\"lx-q\">”</span>' : ''; }\nreturn;\n}\nif (el.textContent !== next) el.textContent = next;\n}\nvar name = '', phase = '', season = '', wx = '', clock = '', weekday = '', place = '', hasHrt = false;\nif (SEC['状态']) {\nvar dataLines = [], whyLines = [];\nSEC['状态'].forEach(function (line) {\nif (!line) return;\nif (line.charAt(0) === '#' || line.charAt(0) === '＃') { whyLines.push(line.slice(1).replace(/^[\\s　]+/, '')); return; }\nvar kv = line.match(/^([^：:｜|]{1,8})[：:]\\s*([\\s\\S]+)$/);\nif (kv) {\nvar k = kv[1].trim(), v = kv[2].trim(), hit = false;\nif (k === '名字') { name = unwrap(v); if (FIELDS.some(function (f) { return f.key === k; })) setField({ key: k, sel: '.lx-st-name' }, v); }\nif (k === '地点') place = unwrap(v);\nif (k === '这一处时间') hasHrt = true;\nfor (var i = 0; i < FIELDS.length; i++) if (FIELDS[i].key === k) { setField(FIELDS[i], v); hit = true; break; }\nif (hit) return;\n}\ndataLines.push(line);\n});\nputTag('char_status', dataLines.join('\\n'));\nputTag('char_plan', (SEC['计划'] || []).join('\\n'));\nputTag('char_diary', (SEC['日记'] || []).join('\\n'));\nputTag('char_phone', (SEC['手机'] || []).join('\\n'));\nputTag('char_book', (SEC['书摘'] || []).join('\\n'));\n(function () {\nvar st = body.querySelector('.lx-status');\nif (!st) return;\nvar hush = st.querySelector('.lx-st-hush');\nif (hush && !hush.textContent.trim()) (hush.closest('.lx-st-field') || hush).style.display = 'none';\nvar role = st.querySelector('.lx-st-role');\nif (role && !role.textContent.trim()) role.style.display = 'none';\nvar wish = st.querySelector('.lx-st-wish');\nif (wish) {\nvar front = wish.querySelector('.lx-st-wish-face:not(.lx-st-wish-back)');\nvar back = wish.querySelector('.lx-st-wish-back');\nvar ft = front && front.querySelector('.lx-st-wish-txt');\nif (ft && !ft.textContent.replace(/[\\s“”]/g, '')) front.style.display = 'none';\nif (back && !back.textContent.replace(/[\\s　]/g, '')) back.style.display = 'none';\nif (front && front.style.display === 'none' && (!back || back.style.display === 'none')) wish.style.display = 'none';\n}\n})();\nif (name) {\nvar cap = body.querySelector('.lx-ph-cap');\nif (cap) cap.textContent = unwrap(name) + '的手机';\nvar ph0 = body.querySelector('.lx-ph');\nif (ph0) ph0.setAttribute('data-name', name);\n}\nif (!/节气|月相/.test((SEC['状态'] || []).join(''))) {\nvar emEl = body.querySelector('.lx-st-meta em');\nif (emEl) emEl.style.display = 'none';\n}\nvar w = body.querySelector('.lx-status .lx-st-why');\nif (w && whyLines.length) w.textContent = whyLines.join('\\n');\nvar PW = [['deep', ['深夜', '半夜', '午夜', '凌晨', '子夜']], ['dawn', ['黎明', '拂晓', '破晓', '清晨', '日出', '晨']],\n['morning', ['上午', '早上', '早晨']], ['noon', ['正午', '中午', '晌午', '日中']],\n['afternoon', ['下午', '午后']], ['dusk', ['黄昏', '傍晚', '日落', '夕阳', '薄暮']],\n['night', ['夜晚', '夜里', '晚上', '入夜', '夜']]];\nvar SW = [['spring', ['春', '樱', '桃花', '柳', '新绿']], ['summer', ['夏', '蝉', '暑', '荷']],\n['autumn', ['秋', '落叶', '枫', '桂', '菊']], ['winter', ['冬', '霜', '雪', '寒', '冰']]];\nvar block = dataLines.join('\\n');\nvar tm = block.match(/(?:Time|时间)\\s*[:：]\\s*([^\\n｜|]+)/i);\nvar wm = block.match(/(?:Weather|天气)\\s*[:：]\\s*([^\\n｜|]+)/i);\nvar sm = block.match(/(?:Season|季节)\\s*[:：]\\s*([^\\n｜|]+)/i);\nvar tText = tm ? tm[1] : block;\nif (wm) wx = unwrap(wm[1]);\n/* 粒子看的是 data-weather 这个属性，而卡面显示的是上面这行字。\n   两边以前靠扩展分别去写，一旦有一边写了旧值，就会出现「写着晴、下着雨」。\n   这里让填字顺手把属性一起对齐，显示什么就下什么 */\n(function () {\nvar stR = body.querySelector('.lx-status');\nif (!stR) return;\nvar wv = wx || '';\nif (wv) {\nstR.setAttribute('data-weather', wv);\n/* 换卡时粒子最容易卡住：上一张卡的天气被缓存住了，属性即使变了也不会重开场景。\n每次重新填字就把天气缓存清空，让下一轮 apply 一定重画粒子 */\nstR.__lxWeather = null;\n}\n})();\nfor (var p = 0; p < PW.length && !phase; p++) for (var q = 0; q < PW[p][1].length; q++) if (tText.indexOf(PW[p][1][q]) >= 0) { phase = PW[p][0]; break; }\nvar sText = sm ? sm[1] : block;\nfor (var a = 0; a < SW.length && !season; a++) for (var b = 0; b < SW[a][1].length; b++) if (sText.indexOf(SW[a][1][b]) >= 0) { season = SW[a][0]; break; }\nvar cm = (block + '\\n' + (SEC['手机'] || []).join('\\n')).match(/(?:^|[^\\d])(\\d{1,2})\\s*[:：]\\s*(\\d{2})(?!\\d)/);\nif (cm) clock = pad2(+cm[1]) + ':' + cm[2];\nvar WK = ['日', '一', '二', '三', '四', '五', '六'];\nvar dt = new Date();\nvar todayRaw = '';\n(SEC['日历'] || []).forEach(function (l) {\nvar mt = String(l).match(/^(?:今天|日期|今日)\\s*[:：]\\s*(.+)$/);\nif (mt && !todayRaw) todayRaw = mt[1].trim();\n});\nvar calSysRaw = '';\n(SEC['日历'] || []).forEach(function (l) {\nvar ms2 = String(l).match(/^历法\\s*[:：]\\s*(.+)$/);\nif (ms2 && !calSysRaw) calSysRaw = ms2[1].trim();\n});\nvar calSrc = (SEC['日历'] || []).join(' ') || block;\nvar altNoGreg = /自定义|架空|星历|异界|题面|无历|文字/.test(calSysRaw);\nvar dm = calSrc.match(/(\\d{4})\\s*[-/年.]\\s*(\\d{1,2})\\s*[-/月.]\\s*(\\d{1,2})/);\nvar dm2 = calSrc.match(/(?:今天|日期|今日|DAY|Date)\\s*[:：]?\\s*(\\d{1,2})\\s*[-/月.]\\s*(\\d{1,2})(?!\\d)/i);\nvar dateStr = '';\nif (dm && !/自定义|架空|星历|异界/.test(calSysRaw)) dateStr = dm[1] + '-' + pad2(+dm[2]) + '-' + pad2(+dm[3]);\nelse if (dm2 && !altNoGreg) dateStr = dt.getFullYear() + '-' + pad2(+dm2[1]) + '-' + pad2(+dm2[2]);\nif (!dateStr && !altNoGreg) {\nvar allDates = txt.match(/20\\d{2}\\s*[-/.年]\\s*\\d{1,2}\\s*[-/.月]\\s*\\d{1,2}/g) || [];\nvar best = '';\nallDates.forEach(function (raw) {\nvar m = raw.match(/(20\\d{2})\\s*[-/.年]\\s*(\\d{1,2})\\s*[-/.月]\\s*(\\d{1,2})/);\nif (!m) return;\nvar v = m[1] + '-' + pad2(+m[2]) + '-' + pad2(+m[3]);\nif (v > best) best = v;\n});\nif (best) dateStr = best;\n}\nvar calLines = (SEC['日历'] || []).filter(function (l) { return l && !/^(今天|日期|今日)\\s*[:：]/.test(l); });\nif (calLines.length) {\nvar cdata = body.querySelector('.lx-cal-data');\nif (cdata) cdata.textContent = calLines.join('\\n');\n} else if ((SEC['日历'] || []).length) {\nvar cEl = body.querySelector('.lx-cal');\nif (cEl) cEl.setAttribute('data-auto', 'off');\nvar cdata2 = body.querySelector('.lx-cal-data');\nif (cdata2) cdata2.textContent = '';\n}\nif (dateStr) {\nvar calEl = body.querySelector('.lx-cal');\nif (calEl) calEl.setAttribute('data-today', dateStr);\nvar yn = dateStr.split('-').map(Number);\nvar d2 = new Date(yn[0], yn[1] - 1, yn[2]);\nif (!isNaN(d2.getTime())) weekday = '今天 · 星期' + WK[d2.getDay()];\n} else {\nweekday = '今天 · 星期' + WK[dt.getDay()];\nif (todayRaw) {\nvar calElT = body.querySelector('.lx-cal');\nif (calElT) calElT.setAttribute('data-today', todayRaw);\n}\n}\n(function () {\nvar d = '';\nvar calEl3 = body.querySelector('.lx-cal');\nif (calEl3) d = calEl3.getAttribute('data-today') || '';\nif (!d) {\nvar mx = txt.match(/20\\d{2}\\s*[-/.年]\\s*\\d{1,2}\\s*[-/.月]\\s*\\d{1,2}/g) || [];\nvar best = '';\nmx.forEach(function (raw) {\nvar m0 = raw.match(/(20\\d{2})\\s*[-/.年]\\s*(\\d{1,2})\\s*[-/.月]\\s*(\\d{1,2})/);\nif (!m0) return;\nvar v = m0[1] + '-' + pad2(+m0[2]) + '-' + pad2(+m0[3]);\nif (v > best) best = v;\n});\nd = best;\n}\nif (!d) {\nvar t0 = new Date();\nd = t0.getFullYear() + '-' + pad2(t0.getMonth() + 1) + '-' + pad2(t0.getDate());\n}\ndocument.body.setAttribute('data-date', d);\nvar sys = '';\nif (/农历|阴历|夏历|黄历/.test(calSysRaw)) sys = 'lunar';\nelse if (/自定义|架空|星历|异界/.test(calSysRaw)) sys = 'custom';\nelse if (/题面|无历|文字/.test(calSysRaw)) sys = 'text';\nelse if (dateStr) sys = 'greg';\nelse if (todayRaw) sys = 'text';\nelse sys = 'greg';\ndocument.body.setAttribute('data-cal', sys);\nvar calElS = body.querySelector('.lx-cal');\nif (calElS) calElS.setAttribute('data-cal', sys);\n})();\nvar ph = body.querySelector('.lx-ph');\nif (ph) {\nif (clock) ph.setAttribute('data-clock', clock);\nif (wx) ph.setAttribute('data-weather', wx);\nph.setAttribute('data-date', weekday);\n}\nif (phase) {\nvar night = phase === 'night' || phase === 'deep';\ndocument.body.classList.toggle('is-night', night);\nvar cal = body.querySelectorAll('.lx-cal');\nfor (var c = 0; c < cal.length; c++) cal[c].classList.toggle('is-night', night);\nvar live = body.querySelectorAll('.lx-free');\nfor (var l = 0; l < live.length; l++) live[l].setAttribute('data-phase', phase);\n}\nif (season) {\nvar lv = body.querySelectorAll('.lx-free');\nfor (var l2 = 0; l2 < lv.length; l2++) lv[l2].setAttribute('data-season', season);\n}\n(function () {\nif (!wx) return;\nvar tmW = wx.match(/(\\d{1,3})\\s*(?:°|℃|度)/);\nvar wName = tmW ? wx.replace(tmW[0], '').replace(/[\\s　,，、·]+$/, '') : wx;\nvar elWk = body.querySelector('.lx-hr-weather .lx-hr-wk');\nvar elTp = body.querySelector('.lx-hr-weather .lx-hr-temp');\nif (elWk && wName && /【/.test(elWk.textContent || '')) elWk.textContent = wName;\nif (elTp && tmW && /【/.test(elTp.textContent || '')) elTp.textContent = tmW[1] + '°';\n})();\nvar hrT = body.querySelector('.lx-hr-time');\nif (hrT && tm && !hasHrt) hrT.textContent = unwrap(tm[1]);\n(function () {\nvar tl = document.getElementById('lxTline');\nif (!tl) return;\nvar mainEl = document.getElementById('lxTlineMain');\nvar subEl = document.getElementById('lxTlineSub');\nvar pT = document.getElementById('lxNpT'), pS = document.getElementById('lxNpS');\nvar TV = { deep: '深夜', dawn: '黎明', morning: '上午', noon: '正午', afternoon: '午后', dusk: '黄昏', night: '夜里' };\nvar SV = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' };\nvar tv = tm ? unwrap(tm[1]) : '';\nif (!tv && dateStr) { var dn = dateStr.split('-'); tv = (+dn[1]) + ' 月 ' + (+dn[2]) + ' 日'; }\nif (!tv && phase) tv = TV[phase] || '';\nvar sts = body.querySelectorAll('.lx-status');\nif (!tv) {\ntl.setAttribute('hidden', '');\nfor (var si = 0; si < sts.length; si++) sts[si].classList.remove('tline-on');\nreturn;\n}\ntl.removeAttribute('hidden');\nfor (var sj = 0; sj < sts.length; sj++) sts[sj].classList.add('tline-on');\nif (mainEl) mainEl.textContent = tv;\nvar bits = [];\nif (wx) bits.push(wx);\nif (season && SV[season]) bits.push(SV[season]);\nvar popBits = bits.slice();\nif (place) popBits.push(place);\nif (subEl) {\nsubEl.textContent = bits.join(' · ');\nsubEl.style.display = bits.length ? '' : 'none';\n}\nif (pT) pT.textContent = tv;\nif (pS) pS.textContent = popBits.join(' · ') || tText || '';\nif (!bits.length) tl.setAttribute('data-flat', '1');\nelse tl.removeAttribute('data-flat');\n})();\n}\nvar plData = body.querySelector('.lx-pl-data');\nif (plData) plData.textContent = (SEC['计划'] || []).join('\\n');\nvar dyData = body.querySelector('.lx-dy-data');\nif (dyData) dyData.textContent = (SEC['日记'] || []).join('\\n');\nif (!(SEC['手机'] || []).join('').trim()) {\nvar phData = body.querySelector('.lx-ph-data');\nif (phData) phData.textContent = '';\n}\nif (SEC['自由']) {\nvar frLines = SEC['自由'].slice();\nif (frLines.length > 40) frLines = frLines.slice(0, 40);\nvar frRoot = body.querySelector('.lx-free');\nif (frLines.length && /^(skin|皮肤|壳)\\s*[：:]\\s*\\S/i.test(frLines[0])) {\nvar skinWord = frLines[0].split(/[：:]/)[1].trim();\nvar skinMap = { '无框': 'bare', '纸': 'paper', '纸片': 'paper', '玻璃': 'glass', '题签': 'plate' };\nvar skinVal = skinMap[skinWord] || skinWord;\nif (frRoot && /^(glass|paper|bare|plate)$/.test(skinVal)) frRoot.setAttribute('data-skin', skinVal);\nfrLines.shift();\n}\nvar fw = '';\nif (frLines.length && /^(款式|卡片|样式)\\s*[：:]\\s*\\S/i.test(frLines[0])) {\nfw = frLines.shift().split(/[：:]/).slice(1).join('：').trim();\n}\nvar fb = body.querySelector('.lx-free .lx-free-body');\nvar fcHtml = fw && window.lxFreeCard ? window.lxFreeCard(fw, frLines) : '';\nif (fcHtml) {\nif (frRoot) frRoot.setAttribute('data-skin', 'bare');\nfreeInject(fb, fcHtml);\n} else if (fb) {\nvar plain = frLines.filter(function (x) { return x && x.trim() && !/^<\\/?(?:ice|free|custom_card)\\s*>$/i.test(x.trim()); });\nif (plain.some(function (x) { return /<[a-z][^>]*>/i.test(x); })) {\nfreeInject(fb, plain.join('\\n'));\n} else {\nfb.innerHTML = plain.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');\n}\n}\n} else {\nvar fb0 = body.querySelector('.lx-free .lx-free-body');\nif (fb0) fb0.innerHTML = '';\n}\ntry { document.body.__lxFillFp = fp; } catch (e9) {}\nreturn true;\n}\nwindow.lxFill = lxFill;\n(function () {\nvar host = document.getElementById('lxRaw');\nvar raw = '';\ntry {\nraw = host ? String(host.innerHTML || (host.content && host.content.textContent) || '') : '';\n} catch (e) { raw = ''; }\nraw = raw.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '\"').replace(/&#39;/g, \"'\").replace(/&amp;/g, '&');\nvar __ok = false;\nif (raw.trim()) { try { __ok = window.lxFill(raw) !== false; } catch (e) { __ok = false; } }\n\n/* 卡头加一个「放大」按钮：不装扩展也能把卡片撑成一屏 */\n(function () {\nvar bar = document.getElementById('lxCardBar');\nif (!bar || document.getElementById('lxBigBtn')) return;\nvar b = document.createElement('button');\nb.id = 'lxBigBtn'; b.type = 'button'; b.className = 'lx-cb-btn';\nb.setAttribute('aria-label', '放大 / 还原');\nb.textContent = '\\u2922';\nb.addEventListener('click', function () {\nvar de = document.documentElement, big = de.classList.toggle('is-big');\nvar card = document.getElementById('lxCard');\nif (de.classList.contains('is-frame') && card) {\n   /* iframe 里 vh 不可信：直接按真机屏幕高度把卡片撑高，宿主会跟着把 iframe 拉高 */\n   var vh = (window.screen && screen.height ? screen.height : 780) * 0.92;\n   card.style.minHeight = big ? Math.min(Math.round(vh), 820) + 'px' : '';\n   if (big) card.style.maxHeight = '';\n}\ntry { if (big) window.scrollTo(0, 0); } catch (e) {}\n});\nvar x = document.getElementById('lxCardClose');\nif (x) bar.insertBefore(b, x); else bar.appendChild(b);\n})();\n\n/* 楼层模式：常驻页签条（关掉卡片后还有出口） */\n(function () {\nif (!document.documentElement.classList.contains('is-frame')) return;\nvar N = ['状态', '日历', '计划', '自由', '手机'];\nvar row = document.createElement('div');\nrow.className = 'lx-frow'; row.id = 'lxFRow';\nvar bs = [];\nfor (var i = 0; i < 5; i++) {\nvar btn = document.createElement('button');\nbtn.type = 'button';\nbtn.innerHTML = '<b>0' + (i + 1) + '</b>' + N[i];\nbtn.setAttribute('data-goto', String(i + 1));\nbtn.addEventListener('click', function () {\nvar n = parseInt(this.getAttribute('data-goto'), 10);\nvar t = document.querySelector('.lx-n[data-goto=\"' + n + '\"]');\nif (t) t.click(); else if (window.lxOpenCard) window.lxOpenCard(n);\nsync(n);\n});\nbs.push(btn); row.appendChild(btn);\n}\ndocument.body.insertBefore(row, document.body.firstChild);\nfunction sync(n) {\nfor (var i = 0; i < bs.length; i++) bs[i].classList[n === i + 1 ? 'add' : 'remove']('is-on');\n}\nsetTimeout(function () {\nvar orig = window.lxOpenCard;\nif (orig && !orig.__lxRow) {\nvar w = function (n) { try { orig(n); } catch (e) {} sync(n); };\nw.__lxRow = 1; window.lxOpenCard = w;\n}\n}, 0);\nwindow.addEventListener('message', function (e) {\nvar d = e.data;\nif (d && typeof d === 'object' && d.type === 'lx-open') sync(parseInt(d.card, 10) || 1);\n});\nsync(1);\nif (!__ok) { try { row.remove(); } catch (e) {} }\n})();\n\n/* 兜底：宿主若没把 iframe 拉高，就把卡片限高 + 内部滚动，保证内容看得全 */\n(function fitFrame() {\nif (!document.documentElement.classList.contains('is-frame')) return;\nfunction clamp() {\nvar card = document.getElementById('lxCard');\nif (!card || card.hasAttribute('hidden')) return;\nvar vh = window.innerHeight;\nif (!vh) return;\nif (document.body.scrollHeight > vh + 8) {\ncard.style.maxHeight = vh + 'px';\nvar bd = card.querySelector('.lx-card-body');\nif (bd) { bd.style.overflowY = 'auto'; bd.style.webkitOverflowScrolling = 'touch'; }\n} else if (!card.style.minHeight) { card.style.maxHeight = ''; }\n}\nsetTimeout(clamp, 2200);\nwindow.addEventListener('resize', function () { setTimeout(clamp, 60); });\n})();\n\n/* 楼层里默认把状态卡摊开，别只留一颗球压着正文 */\n(function tryOpen(k) {\nvar de = document.documentElement;\nif (!__ok) { var fb = document.getElementById('lxFab'); if (fb) fb.classList.add('is-away'); return; }\nif (de.classList.contains('is-panel') || de.classList.contains('is-host')) return;\nif (!window.lxOpenCard) { if (k < 30) setTimeout(function () { tryOpen(k + 1); }, 120); return; }\ntry { window.lxOpenCard(1); } catch (e) {}\n})(0);\nwindow.addEventListener('message', function (e) {\nvar d = e.data || {};\nif (d.type === 'lx-mode' && d.panel) {\ndocument.documentElement.classList.add('is-panel');\ndocument.body.classList.add('is-panel');\n}\nif (d.type === 'lx-data') {\nwindow.lxFill(d.text || '');\nif (d.card && window.lxOpenCard) window.lxOpenCard(d.card);\n}\nif (d.type === 'lx-open' && window.lxOpenCard) window.lxOpenCard(d.card || 1);\nif (d.type === 'lx-ping') {\ntry { parent.postMessage({ type: 'lx-pong', v: 1 }, '*'); } catch (e) {}\n}\nif (d.type === 'lx-orb-off') {\n      document.documentElement.classList.add('is-orb-off');\n      var g0 = document.querySelector('.lx-fab'); if (g0) g0.style.display = 'none';\n    }\n    if (d.type === 'lx-ext-panel') {\n      document.documentElement.classList.add('is-ext-panel');\n    }\n    if (d.type === 'lx-unpanel') {\n      document.documentElement.classList.remove('is-ext-panel');\n    }\n    if (d.type === 'lx-unhost') {\ndocument.documentElement.classList.remove('is-host');\n}\n    if (d.type === 'lx-host') {\ndocument.documentElement.classList.add('is-host');\nvar g = document.querySelector('.lx-fab'); if (g) g.style.display = 'none';\ntry { parent.postMessage({ type: 'lx-pong', v: 1, host: 1 }, '*'); } catch (e) {}\n}\n});\n})();\n</script>\n<script>(function () {\nvar PHASES = ['dawn', 'morning', 'noon', 'afternoon', 'dusk', 'night', 'deep'];\nvar SEASONS = ['spring', 'summer', 'autumn', 'winter'];\nvar WX_TYPES = ['sun', 'cloud', 'overcast', 'rain', 'shower', 'heavyrain', 'storm',\n'snow', 'sleet', 'hail', 'fog', 'haze', 'sand', 'wind', 'rainbow'];\nvar TIME_WORDS = [\n['deep', ['深夜', '半夜', '午夜', '凌晨', '子时', '丑时', '寅时', '三更', '四更', '五更']],\n['dawn', ['黎明', '拂晓', '破晓', '清晨', '日出', '卯时']],\n['morning', ['上午', '早上', '早晨', '辰时', '巳时']],\n['noon', ['正午', '中午', '午时', '晌午', '日中']],\n['afternoon', ['下午', '午后', '未时', '申时']],\n['dusk', ['黄昏', '日落', '夕阳', '薄暮', '日暮', '酉时', '傍晚']],\n['night', ['夜晚', '夜里', '晚上', '入夜', '戌时', '亥时', '掌灯']]\n];\nvar SEASON_WORDS = [\n['spring', ['春', '樱', '桃花', '柳', '嫩芽', '新绿', '花开', '梅雨']],\n['summer', ['夏', '蝉', '酷暑', '烈日', '炎', '荷', '暑']],\n['autumn', ['秋', '落叶', '枫', '稻', '桂花', '菊']],\n['winter', ['冬', '寒风', '霜', '结冰', '冰', '腊梅', '雪']]\n];\nvar SEASON_CN = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' };\nfunction norm(s) {\ns = String(s || '').replace(/\\s+/g, ' ').trim();\nvar m = s.match(/^【\\s*([^【】]{1,24})\\s*】$/);\nreturn m ? m[1] : s;\n}\nfunction phaseFromHour(h) {\nif (h >= 5 && h < 8) return 'dawn';\nif (h >= 8 && h < 11) return 'morning';\nif (h >= 11 && h < 14) return 'noon';\nif (h >= 14 && h < 17) return 'afternoon';\nif (h >= 17 && h < 19) return 'dusk';\nif (h >= 19 && h < 23) return 'night';\nreturn 'deep';\n}\nfunction phaseFromText(text) {\nvar s = norm(text);\nif (!s) return '';\nfor (var i = 0; i < TIME_WORDS.length; i++) {\nvar words = TIME_WORDS[i][1];\nfor (var j = 0; j < words.length; j++) {\nif (s.indexOf(words[j]) >= 0) return TIME_WORDS[i][0];\n}\n}\nvar clock = s.match(/(\\d{1,2})\\s*[:：]\\s*(\\d{2})/);\nif (clock) {\nvar hh = parseInt(clock[1], 10);\nif (hh >= 0 && hh <= 23) return phaseFromHour(hh);\n}\nvar dian = s.match(/(\\d{1,2})\\s*点/);\nif (dian) return phaseFromHour(parseInt(dian[1], 10) % 24);\nreturn '';\n}\nfunction fxFromText(text) {\nvar s = norm(text);\nif (!s) return 'none';\nif (/雷|闪电|打雷|雷暴/.test(s)) return 'storm';\nif (/暴雨|大雨|倾盆|豪雨/.test(s)) return 'heavyrain';\nif (/雨夹雪|冻雨|雨雪/.test(s)) return 'sleet';\nif (/冰雹|雹/.test(s)) return 'hail';\nif (/沙尘|扬沙|沙暴|浮尘/.test(s)) return 'sand';\nif (/霾|雾霾/.test(s)) return 'haze';\nif (/雾|大雾|浓雾/.test(s)) return 'fog';\nif (/彩虹|虹/.test(s)) return 'rainbow';\nif (/大风|狂风|台风|飓风|风大|起风|刮风|阵风/.test(s)) return 'wind';\nif (/雪|飘雪|风雪/.test(s)) return 'snow';\nif (/雨|阵雨|小雨|中雨|毛毛雨|细雨/.test(s)) return 'rain';\nif (/阴|阴沉/.test(s)) return 'overcast';\nif (/云|多云|少云/.test(s)) return 'cloud';\nif (/晴|晴朗|阳光|烈日|太阳/.test(s)) return 'sun';\nreturn 'none';\n}\nfunction seasonFromText(text) {\nvar s = norm(text);\nif (!s) return '';\nfor (var i = 0; i < SEASON_WORDS.length; i++) {\nvar words = SEASON_WORDS[i][1];\nfor (var j = 0; j < words.length; j++) {\nif (s.indexOf(words[j]) >= 0) return SEASON_WORDS[i][0];\n}\n}\nreturn '';\n}\nfunction readData(root) {\nvar out = { time: '', weather: '', season: '', raw: '' };\nvar dataEl = root.querySelector('.lx-data');\nvar raw = dataEl ? (dataEl.textContent || '') : '';\nvar stripped = raw.replace(/(Time|Weather|Season|时间|天气|季节)\\s*[:：]/gi, '').replace(/[\\s:：|]/g, '');\nif (!stripped) raw = '';\nif (!raw) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) {\nvar chat = document.querySelector('#chat');\nif (chat && chat.lastElementChild) mes = chat.lastElementChild;\n}\nif (mes) {\nvar tagEl = mes.querySelector('char_status, status');\nif (tagEl) {\nraw = tagEl.textContent || '';\n} else {\nvar html = (mes.innerHTML || '').replace(/<!--[\\s\\S]*?-->/g, '');\nvar mh = html.match(/<char_status[^>]*>([\\s\\S]*?)<\\/char_status>/i)\n|| html.match(/<status[^>]*>([\\s\\S]*?)<\\/status>/i);\nif (mh) raw = mh[1];\n}\nif (!raw) {\nvar txt = mes.textContent || '';\nvar mt = txt.match(/<char_status[^>]*>([\\s\\S]*?)<\\/char_status>/i)\n|| txt.match(/<status[^>]*>([\\s\\S]*?)<\\/status>/i);\nif (mt) raw = mt[1];\n}\n}\n}\nout.raw = raw;\nvar t = raw.match(/(?:Time|时间)\\s*[:：]\\s*([^\\n|｜]+)/i);\nvar w = raw.match(/(?:Weather|天气)\\s*[:：]\\s*([^\\n|｜]+)/i);\nvar se = raw.match(/(?:Season|季节)\\s*[:：]\\s*([^\\n|｜]+)/i);\nif (t) out.time = norm(t[1]);\nif (w) out.weather = norm(w[1]);\nif (se) out.season = norm(se[1]);\nif (!out.time) out.time = norm(root.getAttribute('data-time'));\nif (!out.weather) out.weather = norm(root.getAttribute('data-weather'));\nif (!out.season) out.season = norm(root.getAttribute('data-season'));\nreturn out;\n}\nvar PHASE_ORDER = ['dawn', 'morning', 'noon', 'afternoon', 'dusk', 'night', 'deep'];\nfunction firePhaseEvent(root, phase, prevPhase) {\nvar a = PHASE_ORDER.indexOf(prevPhase), b = PHASE_ORDER.indexOf(phase);\nroot.classList.remove('wash-dim', 'wash-bright');\nroot.classList.add((b >= a && a >= 0) ? 'wash-dim' : 'wash-bright');\nvar nightA = (prevPhase === 'night' || prevPhase === 'deep'), nightB = (phase === 'night' || phase === 'deep');\nvar span = Math.abs(b - a);\nroot.style.setProperty('--veil', (nightA !== nightB || span >= 3) ? '.72' : (span === 2 ? '.5' : '.3'));\nroot.classList.remove('is-shifting');\nvoid root.offsetWidth;\nroot.classList.add('is-shifting');\nclearTimeout(root.__lxShiftT);\nroot.__lxShiftT = setTimeout(function () { root.classList.remove('is-shifting'); }, 3350);\nvar sweep = root.querySelector('.lx-sweep');\nif (sweep) {\nsweep.classList.remove('run');\nvoid sweep.offsetWidth;\nsweep.classList.add('run');\nsetTimeout(function () { sweep.classList.remove('run'); }, 3100);\n}\nif (phase === 'night' || phase === 'deep') {\nroot.classList.remove('is-star-burst');\nvoid root.offsetWidth;\nroot.classList.add('is-star-burst');\nsetTimeout(function () { root.classList.remove('is-star-burst'); }, 2700);\n}\n}\nfunction apply(root) {\nvar prevPhase = root.__lxPhase || '';\nvar data = readData(root);\nvar fixed = root.getAttribute('data-phase');\nvar phase = phaseFromText(data.time) || (PHASES.indexOf(fixed) >= 0 ? fixed : '');\nif (!phase) {\nvar mode = root.getAttribute('data-mode');\nif (mode === 'day') phase = 'noon';\nelse if (mode === 'night') phase = 'deep';\n}\nif (!phase) phase = 'noon';\nvar weatherType = fxFromText(data.weather);\nvar season = seasonFromText(data.season);\nif (!season) {\nvar fixedSeason = root.getAttribute('data-season');\nif (SEASONS.indexOf(fixedSeason) >= 0) season = fixedSeason;\n}\nvar meta = root.querySelector('.lx-st-meta');\nif (meta) {\nvar b = meta.querySelector('b');\nvar sp = meta.querySelector('span');\nif (data.time || data.weather || data.season) {\nmeta.removeAttribute('hidden');\nif (b) { b.textContent = data.time || ''; b.style.display = data.time ? '' : 'none'; }\nif (sp) {\nvar bits = [];\nif (data.weather) bits.push(data.weather);\nif (season) bits.push(SEASON_CN[season]);\nelse if (data.season) bits.push(data.season);\nsp.textContent = bits.join(' · ');\n}\n} else {\nmeta.setAttribute('hidden', '');\n}\n}\nfor (var i = 0; i < PHASES.length; i++) root.classList.remove('is-' + PHASES[i]);\nroot.classList.add('is-' + phase);\nfor (var wq = 0; wq < WX_TYPES.length; wq++) root.classList.remove('is-wx-' + WX_TYPES[wq]);\nif (weatherType !== 'none') root.classList.add('is-wx-' + weatherType);\nroot.classList.toggle('is-night', phase === 'night' || phase === 'deep');\nroot.setAttribute('data-phase-now', phase);\nfor (var s2 = 0; s2 < SEASONS.length; s2++) root.classList.remove('is-' + SEASONS[s2]);\nif (season) root.classList.add('is-' + season);\nroot.setAttribute('data-season-now', season || '');\nroot.__lxPhase = phase;\nif (prevPhase && prevPhase !== phase) firePhaseEvent(root, phase, prevPhase);\nif (root.__lxWeather !== weatherType || root.__lxSeason !== season) {\nroot.__lxWeather = weatherType;\nroot.__lxSeason = season;\nstartScene(root, weatherType, season);\n}\n}\nfunction startScene(root, weather, season) {\nvar canvas = root.querySelector('.lx-fx');\nif (!canvas) return;\nvar ctx = canvas.getContext('2d');\nif (root.__lxRaf) { cancelAnimationFrame(root.__lxRaf); root.__lxRaf = null; }\nvar W = 1, H = 1;\nfunction resize() {\n/* 量画布自己，不量外层：小窗里画布是 fixed 铺满窗口的，跟卡片内容高度不一样 */\nvar r = canvas.getBoundingClientRect();\n/* 3x 屏上 bitmap 是 CSS 尺寸的 3 倍，粒子层根本看不出差别，却要多画 2.25 倍的像素 */\nvar dpr = Math.min(window.devicePixelRatio || 1, 2);\nif (r.width < 1 || r.height < 1) { r = root.getBoundingClientRect(); }\nvar bw = Math.max(1, Math.round(r.width * dpr));\nvar bh = Math.max(1, Math.round(r.height * dpr));\nif (bw !== canvas.width || bh !== canvas.height) {\ncanvas.width = bw; canvas.height = bh;\n}\nctx.setTransform(dpr, 0, 0, dpr, 0, 0);\nW = r.width; H = r.height;\n}\nresize();\nroot.__lxResize = resize;\nif (!root.__lxRo && window.ResizeObserver) {\nroot.__lxRo = new ResizeObserver(resize);\nroot.__lxRo.observe(root);\n}\nif (weather === 'none' && !season) { ctx.clearRect(0, 0, W, H); return; }\n/* 每帧给每个粒子现建 createRadialGradient 在手机上是最贵的一笔：\n   改成一次性把光晕画进离屏小图，之后只 drawImage + 调 globalAlpha */\nvar sprCache = {};\nfunction sprite(rgb, soft) {\nvar key = (soft ? 'b' : 'g') + rgb;\nvar c = sprCache[key];\nif (c) return c;\nc = document.createElement('canvas');\nc.width = 96; c.height = 96;\nvar g2 = c.getContext('2d');\nvar rg = g2.createRadialGradient(48, 48, 0, 48, 48, 48);\nif (soft) {\nrg.addColorStop(0, 'rgba(' + rgb + ',1)');\nrg.addColorStop(.45, 'rgba(' + rgb + ',.55)');\nrg.addColorStop(.75, 'rgba(' + rgb + ',.18)');\nrg.addColorStop(1, 'rgba(' + rgb + ',0)');\n} else {\nrg.addColorStop(0, 'rgba(' + rgb + ',1)');\nrg.addColorStop(1, 'rgba(' + rgb + ',0)');\n}\ng2.fillStyle = rg; g2.beginPath(); g2.arc(48, 48, 48, 0, 6.283); g2.fill();\nsprCache[key] = c;\nreturn c;\n}\nfunction blob(x, y, rx, ratio, rgb, alpha) {\nvar sp = sprite(rgb, true);\nctx.save();\nctx.globalAlpha = ctx.globalAlpha * alpha;\nctx.drawImage(sp, x - rx, y - rx * ratio, rx * 2, rx * 2 * ratio);\nctx.restore();\n}\nvar FILM = {\nsun:      [255, 222, 168, .07],\ncloud:    [168, 190, 204, .06],\novercast: [146, 162, 178, .12],\nrain:     [148, 178, 200, .07],\nshower:   [148, 178, 200, .06],\nheavyrain:[116, 146, 176, .13],\nstorm:    [86, 106, 132, .15],\nsnow:     [206, 222, 238, .10],\nsleet:    [204, 218, 234, .10],\nhail:     [212, 226, 240, .09],\nfog:      [200, 208, 218, .10],\nhaze:     [198, 188, 162, .13],\nsand:     [196, 162, 106, .17],\nwind:     [168, 190, 202, .05],\nrainbow:  [255, 220, 188, .05]\n};\nfunction wxFilm(night) {\nvar f = FILM[weather];\nif (!f) return;\nvar a = f[3] * (night ? .55 : 1);\nvar g = ctx.createLinearGradient(0, 0, 0, H);\ng.addColorStop(0, 'rgba(' + f[0] + ',' + f[1] + ',' + f[2] + ',' + (a * .8) + ')');\ng.addColorStop(.55, 'rgba(' + f[0] + ',' + f[1] + ',' + f[2] + ',' + a + ')');\ng.addColorStop(1, 'rgba(' + f[0] + ',' + f[1] + ',' + f[2] + ',' + (a * 1.2) + ')');\nctx.fillStyle = g; ctx.fillRect(0, 0, W, H);\n}\nvar wp = [];\nvar ap = [];\nvar splashes = [];\nfunction spawnW(p, init) {\nvar T = weather;\nif (T === 'snow' || (T === 'sleet' && Math.random() < .55)) {\np.kind = 'flk';\np.x = Math.random() * W; p.y = init ? Math.random() * H : -6;\np.z = .35 + Math.random() * .65;\np.r = ((T === 'sleet' ? 1.1 : 1.5) + Math.random() * (T === 'sleet' ? 1.4 : 2.1)) * (.55 + p.z * .65);\np.vy = (.2 + Math.random() * (T === 'snow' ? .55 : .4)) * (.5 + p.z * .85);\np.vx = (Math.random() - .5) * .45; p.sw = Math.random() * 6.28;\np.amp = .18 + Math.random() * .5; p.fr = .012 + Math.random() * .03;\np.o = (.52 + Math.random() * .4) * (.5 + p.z * .5); p.tw = Math.random() * 6.28;\n} else if (T === 'rain' || T === 'storm' || T === 'sleet' || T === 'shower') {\np.kind = 'drop';\np.x = Math.random() * W; p.y = init ? Math.random() * H : -16;\np.len = 9 + Math.random() * 13; p.vy = 3.8 + Math.random() * 4;\np.vx = -(1.0 + Math.random() * .6); p.o = .3 + Math.random() * .22;\np.z = .35 + Math.random() * .65;\np.vy *= .55 + p.z * .8; p.len *= .55 + p.z * .65; p.vx *= .6 + p.z * .5;\np.o *= .55 + p.z * .55; p.jit = Math.random() * .5;\nif (T === 'sleet') { p.len = 4 + Math.random() * 6; p.vy = 2.8 + Math.random() * 2.4; p.vx = -.7; }\n} else if (T === 'heavyrain') {\np.kind = 'drop';\np.x = Math.random() * W; p.y = init ? Math.random() * H : -24;\np.len = 16 + Math.random() * 20; p.vy = 6.5 + Math.random() * 4.5;\np.vx = -(1.8 + Math.random() * 1.3); p.o = .28 + Math.random() * .16;\np.z = .4 + Math.random() * .6;\np.vy *= .6 + p.z * .75; p.len *= .6 + p.z * .6; p.o *= .6 + p.z * .5;\n} else if (T === 'hail') {\np.kind = 'ice';\np.x = Math.random() * W; p.y = init ? Math.random() * H : -10;\np.z = .4 + Math.random() * .6;\np.r = (1.1 + Math.random() * 1.9) * (.6 + p.z * .6); p.vy = (2.4 + Math.random() * 2.2) * (.6 + p.z * .6);\np.vx = -.5 - Math.random() * .5; p.o = .5 + Math.random() * .35;\n} else if (T === 'sun') {\np.kind = 'dust';\np.x = Math.random() * W; p.y = init ? Math.random() * H : H + 4;\np.r = .8 + Math.random() * 1.8; p.vy = .12 + Math.random() * .26;\np.tw = Math.random() * 6.28; p.o = .16 + Math.random() * .26;\np.z = .4 + Math.random() * .6; p.fr = .02 + Math.random() * .04;\n} else if (T === 'cloud' || T === 'overcast') {\np.kind = 'cloud';\np.x = init ? Math.random() * W : -100;\np.y = T === 'overcast'\n? 2 + Math.random() * (H * .34)\n: 4 + Math.random() * (H * .46);\np.rx = (T === 'overcast' ? 52 : 26) + Math.random() * 30;\np.vx = (T === 'overcast' ? .07 : .11) + Math.random() * .13;\np.o = (T === 'overcast' ? .28 : .2) + Math.random() * .14;\np.lobes = [];\nvar n = T === 'overcast' ? 5 + Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 3);\nfor (var i = 0; i < n; i++) {\np.lobes.push({\ndx: (i - (n - 1) / 2) * p.rx * .5,\ndy: (Math.random() - .5) * p.rx * (T === 'overcast' ? .12 : .22),\nrx: p.rx * (.6 + Math.random() * .45),\na: p.o * (.55 + Math.random() * .55)\n});\n}\n} else if (T === 'fog' || T === 'haze') {\np.kind = 'fog';\np.x = init ? Math.random() * W : -220;\np.y = Math.random() * H;\np.rx = (T === 'haze' ? 110 : 80) + Math.random() * 90;\np.vx = .08 + Math.random() * .15;\np.o = (T === 'haze' ? .18 : .14) + Math.random() * .1;\np.bob = Math.random() * 6.28;\np.ratio = T === 'haze' ? .18 : .52;\n} else if (T === 'sand') {\np.kind = 'sand';\np.x = init ? Math.random() * W : -14;\np.y = Math.random() * H;\np.len = 3 + Math.random() * 8;\np.vx = 2.2 + Math.random() * 2.4;\np.vy = (Math.random() - .35) * .5;\np.o = .18 + Math.random() * .18;\n} else if (T === 'wind') {\np.kind = 'gust';\np.x = init ? Math.random() * W : -120;\np.y = 8 + Math.random() * H * .9;\np.len = 52 + Math.random() * 96;\np.amp = 4 + Math.random() * 10;\np.ph = Math.random() * 6.28;\np.vx = .9 + Math.random() * 1.6;\np.o = .26 + Math.random() * .24;\np.thick = 1.2 + Math.random() * 1.7;\n} else if (T === 'rainbow') {\np.kind = 'dew';\np.x = Math.random() * W; p.y = Math.random() * H;\np.r = .9 + Math.random() * 1.3;\np.tw = Math.random() * 6.28; p.o = .35 + Math.random() * .26;\n}\n}\nfunction spawnA(p, init) {\nif (season === 'spring') {\np.x = Math.random() * W; p.y = init ? Math.random() * H : -8;\np.r = 1.8 + Math.random() * 1.6;\np.vy = .35 + Math.random() * .5; p.vx = (Math.random() - .5) * .5;\np.rot = Math.random() * 6.28; p.spin = (Math.random() - .5) * .02;\np.sw = Math.random() * 6.28; p.o = .3 + Math.random() * .3;\n} else if (season === 'summer') {\np.x = Math.random() * W; p.y = Math.random() * H * .8 + H * .1;\np.r = .8 + Math.random() * 1.1;\np.vx = (Math.random() - .5) * .22; p.vy = (Math.random() - .5) * .18;\np.tw = Math.random() * 6.28; p.sp = .02 + Math.random() * .03;\np.o = .2 + Math.random() * .3;\n} else if (season === 'autumn') {\np.x = Math.random() * W; p.y = init ? Math.random() * H : -10;\np.r = 2.2 + Math.random() * 2;\np.vy = .35 + Math.random() * .45; p.vx = (Math.random() - .6) * .7;\np.rot = Math.random() * 6.28; p.spin = (Math.random() - .5) * .03;\np.sw = Math.random() * 6.28; p.o = .35 + Math.random() * .35;\np.hue = Math.random() < .5 ? '224,150,90' : '205,120,80';\n} else if (season === 'winter') {\np.x = Math.random() * W; p.y = init ? Math.random() * H : -6;\np.r = 1.4 + Math.random() * 1.8;\np.vy = .15 + Math.random() * .25; p.vx = (Math.random() - .5) * .22;\np.tw = Math.random() * 6.28; p.o = .18 + Math.random() * .28;\n}\n}\nvar WXN = { snow: 34, sleet: 38, rain: 78, shower: 62, heavyrain: 74, storm: 60, hail: 20,\nsun: 18, cloud: 5, overcast: 6, fog: 8, haze: 8, sand: 38, wind: 18, rainbow: 12 };\nvar NW = WXN[weather] || 0;\nif (weather !== 'none') for (var i = 0; i < NW; i++) { var w1 = {}; spawnW(w1, true); wp.push(w1); }\nvar NA = season === 'spring' ? 7 : season === 'autumn' ? 7 : season === 'summer' ? 6 : season === 'winter' ? 8 : 0;\nfor (var j = 0; j < NA; j++) { var a1 = {}; spawnA(a1, true); ap.push(a1); }\nvar flash = 0, born = Date.now();\nfunction windAt(t) { return Math.sin(t * .45) * .8 + Math.sin(t * 1.13) * .22 + Math.sin(t * .11) * .45; }\nfunction sunBeams() {\nctx.save();\nctx.translate(W * .86, -H * .06);\nctx.rotate(.42);\nfor (var b = 0; b < 3; b++) {\nvar off = b * 26 - 26;\nvar g = ctx.createLinearGradient(off, 0, off + 46, H * 1.1);\ng.addColorStop(0, 'rgba(255,226,170,.26)');\ng.addColorStop(.45, 'rgba(255,226,170,.12)');\ng.addColorStop(1, 'rgba(255,226,170,0)');\nctx.fillStyle = g;\nctx.beginPath();\nctx.moveTo(off - 9, 0);\nctx.lineTo(off + 9, 0);\nctx.lineTo(off + 52, H * 1.15);\nctx.lineTo(off + 26, H * 1.15);\nctx.closePath(); ctx.fill();\n}\nctx.restore();\n}\nfunction rainbowArc() {\nvar cx = W * .16, cy = H * .18, R = Math.max(W, H) * .95;\nvar bands = [[240,150,150],[242,196,140],[150,200,170],[140,182,214]];\nfor (var b = 0; b < bands.length; b++) {\nctx.beginPath();\nctx.arc(cx, cy, R - b * 7, -1.12, .32);\nctx.strokeStyle = 'rgba(' + bands[b].join(',') + ',.22)';\nctx.lineWidth = 7; ctx.stroke();\n}\n}\nvar syncTick = 0;\nfunction loop() {\nif (!root.__lxOnScreen) { root.__lxRaf = null; return; }\n/* 画布被压扁（卡片折叠、换卡中间态）时不画，否则粒子会被挤成一道糊纹 */\nif (canvas.clientHeight < 68) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); root.__lxRaf = requestAnimationFrame(loop); return; }\n/* 每隔约半秒比对一次 CSS 尺寸，防止 bitmap 和显示尺寸错位后一直糊着 */\nsyncTick++;\nif (syncTick % 30 === 0) {\n  var cw = canvas.clientWidth, ch = canvas.clientHeight;\n  if (cw > 1 && ch > 1 && (Math.abs(cw - W) > 1.5 || Math.abs(ch - H) > 1.5)) resize();\n}\nvar night = root.classList.contains('is-night');\nvar now = Date.now();\nvar fade = Math.min(1, (now - born) / 420);\nctx.globalAlpha = fade < 1 ? fade : 1;\nvar wind = windAt(now / 520);\nctx.clearRect(0, 0, W, H);\nwxFilm(night);\nif (weather === 'sun' && !night) sunBeams();          // 斜下来的三道光\nif (weather === 'rainbow') rainbowArc();              // 雨后那道弧\nif (weather === 'snow' || weather === 'sleet') {      // 落在底边的一层积雪\nvar acc = ctx.createLinearGradient(0, H - 34, 0, H);\nacc.addColorStop(0, 'rgba(255,255,255,0)');\nacc.addColorStop(.55, 'rgba(250,253,255,' + (night ? .10 : .16) + ')');\nacc.addColorStop(1, 'rgba(252,254,255,' + (night ? .20 : .34) + ')');\nctx.fillStyle = acc; ctx.fillRect(0, H - 34, W, 34);\n}\nif (weather === 'heavyrain' || weather === 'storm') { // 近处那层雨帘\nvar curt = ctx.createLinearGradient(0, H * .52, 0, H);\ncurt.addColorStop(0, 'rgba(150,180,206,0)');\ncurt.addColorStop(.55, night ? 'rgba(118,148,178,.07)' : 'rgba(132,162,190,.09)');\ncurt.addColorStop(1, night ? 'rgba(110,140,172,.15)' : 'rgba(126,156,184,.18)');\nctx.fillStyle = curt; ctx.fillRect(0, H * .55, W, H * .45);\n}\n/* 雨丝攒起来批量描：78 次 stroke + 78 次字符串拼 style，按透明度分档后只剩不到 10 次 */\nvar rseg = {};\nfor (var i = 0; i < wp.length; i++) {\nvar q = wp[i];\nif (q.kind === 'flk') {                              // 雪 / 雨夹雪里的雪\nq.sw += q.fr || .02; q.tw += .03;\nq.y += q.vy; q.x += q.vx + Math.sin(q.sw) * (q.amp || .35) + wind * .55 * (q.z || 1);\nvar oa = q.o * (.75 + .25 * Math.sin(q.tw));\nif (q.y > H - 48) oa *= Math.max(0, (H - q.y) / 48);\nctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283);\nctx.fillStyle = 'rgba(255,255,255,' + oa + ')';\nctx.strokeStyle = night ? 'rgba(170,190,215,' + (oa * .5) + ')' : 'rgba(140,160,185,' + (oa * .8) + ')';\nctx.lineWidth = .8;\nctx.fill(); ctx.stroke();\nif (q.y > H + 6 || q.x < -6 || q.x > W + 6) spawnW(q, false);\n} else if (q.kind === 'drop') {                      // 各级别的雨\nq.y += q.vy; q.x += q.vx + wind * .7 * (q.z || 1);\nvar eo = q.o;\n/* 落到底边前先淡出：不然雨丝会在卡片下沿上一排排堆成一堵墙 */\nif (q.y > H - 62) eo *= Math.max(0, (H - q.y) / 62);\nif (eo > .02) {\nvar bk = Math.round(eo * 10) || 1;\n(rseg[bk] || (rseg[bk] = [])).push(q.x, q.y, q.x + q.vx * 1.6, q.y + q.len);\n}\nif (q.y > H + 10) {\nif (splashes.length < (weather === 'heavyrain' ? 14 : 8) && Math.random() < .5) {\nsplashes.push({ x: q.x, y: H - 3 - Math.random() * 14, life: 1, big: weather === 'heavyrain' });\n}\nspawnW(q, false);\n}\n} else if (q.kind === 'ice') {                       // 冰雹：小硬点，落地砸一下\nq.y += q.vy; q.x += q.vx;\nctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283);\nctx.fillStyle = 'rgba(246,252,255,' + q.o + ')';\nctx.fill();\nctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + q.vx * 2.4, q.y - 5);\nctx.strokeStyle = 'rgba(226,240,250,' + (q.o * .35) + ')'; ctx.lineWidth = .7; ctx.stroke();\nif (q.y > H - 2) {\nsplashes.push({ x: q.x, y: H - 2, life: 1, big: true });\nspawnW(q, false);\n}\n} else if (q.kind === 'dust') {                      // 晴天的浮尘\nq.tw += q.fr || .04; q.y -= q.vy; q.x += Math.sin(q.tw * .7) * .12 + wind * .18;\nvar ob = q.o * (.55 + .45 * Math.sin(q.tw));\nvar dg = sprite('255,218,158', false), dr = q.r * 3;\nctx.save();\nctx.globalAlpha = ctx.globalAlpha * ob;\nctx.drawImage(dg, q.x - dr, q.y - dr, dr * 2, dr * 2);\nctx.restore();\nif (q.y < -6) spawnW(q, false);\n} else if (q.kind === 'cloud') {                     // 云 / 阴\nq.x += q.vx;\nvar rgbC = night ? '255,255,255' : '168,192,206';\nfor (var L = 0; L < q.lobes.length; L++) {\nvar lo = q.lobes[L];\nblob(q.x + lo.dx, q.y + lo.dy, lo.rx, weather === 'overcast' ? .26 : .45, rgbC, night ? lo.a * .9 : lo.a);\n}\nif (q.x > W + 100) spawnW(q, false);\n} else if (q.kind === 'fog') {                       // 雾 / 霾\nq.x += q.vx; q.bob += .01;\nvar rgbF = weather === 'haze'\n? (night ? '216,208,190' : '186,176,152')\n: (night ? '208,216,232' : '150,170,190');\nblob(q.x, q.y + Math.sin(q.bob) * (weather === 'haze' ? 3 : 7),\nq.rx, q.ratio, rgbF, night ? q.o * 1.2 : q.o * 1.7);\nif (q.x > W + 200) spawnW(q, false);\n} else if (q.kind === 'sand') {                      // 沙尘：横着飞的沙子\nq.x += q.vx; q.y += q.vy;\nif (q.y < -8) q.y = H + 8; if (q.y > H + 8) q.y = -8;\nctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x - q.len, q.y - q.len * .12);\nctx.strokeStyle = 'rgba(178,142,86,' + q.o + ')';\nctx.lineWidth = .9; ctx.stroke();\nif (q.x > W + 12) spawnW(q, false);\n} else if (q.kind === 'gust') {                      // 大风：一道一道的曲线\nq.x += q.vx; q.ph += .03;\nctx.beginPath();\nfor (var sgm = 0; sgm <= 12; sgm++) {\nvar t = sgm / 12;\nvar gx = q.x - q.len * t;\nvar gy = q.y + Math.sin(q.ph + t * 2.4) * q.amp * (1 - t * .5);\nif (sgm === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);\n}\nctx.strokeStyle = night ? 'rgba(196,214,232,' + q.o + ')' : 'rgba(150,176,192,' + q.o + ')';\nctx.lineWidth = q.thick; ctx.stroke();\nif (q.x - q.len > W + 20) spawnW(q, false);\n} else if (q.kind === 'dew') {                       // 彩虹旁的水汽\nq.tw += .03;\nvar od = q.o * (.5 + .5 * Math.sin(q.tw));\nctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283);\nctx.fillStyle = 'rgba(255,246,236,' + od + ')';\nctx.fill();\n}\n}\n/* 一次性把攒下的雨丝画掉 */\nfor (var rk in rseg) {\nvar seg = rseg[rk], ra = (+rk) / 10;\nif (!seg.length) continue;\nctx.beginPath();\nfor (var sn = 0; sn < seg.length; sn += 4) {\nctx.moveTo(seg[sn], seg[sn + 1]);\nctx.lineTo(seg[sn + 2], seg[sn + 3]);\n}\nctx.strokeStyle = night ? 'rgba(170,205,230,' + ra + ')' : 'rgba(115,150,180,' + (ra * 1.35) + ')';\nctx.lineWidth = weather === 'heavyrain' ? 1.8 : 1.15;\nctx.stroke();\n}\nfor (var sp = splashes.length - 1; sp >= 0; sp--) {\nvar s = splashes[sp];\ns.life -= .035;\nif (s.life <= 0) { splashes.splice(sp, 1); continue; }\nvar rad = (1 - s.life) * 7 + 1;\nctx.beginPath();\nctx.ellipse(s.x, s.y, rad, rad * .35, 0, 0, 6.283);\nctx.strokeStyle = 'rgba(150,180,205,' + (s.life * .2) + ')';\nctx.lineWidth = .8;\nctx.stroke();\n}\nfor (var k = 0; k < ap.length; k++) {\nvar p = ap[k];\nif (season === 'spring') {\np.sw += .025; p.rot += p.spin;\np.y += p.vy; p.x += p.vx + Math.sin(p.sw) * .45;\nctx.save();\nctx.translate(p.x, p.y); ctx.rotate(p.rot);\nctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 6.283);\nctx.fillStyle = 'rgba(248,190,205,' + p.o + ')'; ctx.fill();\nctx.restore();\nif (p.y > H + 8 || p.x < -10 || p.x > W + 10) spawnA(p, false);\n} else if (season === 'summer') {\np.tw += p.sp;\np.x += p.vx; p.y += p.vy;\nif (p.x < -4) p.x = W + 4; else if (p.x > W + 4) p.x = -4;\nif (p.y < -4) p.y = H + 4; else if (p.y > H + 4) p.y = -4;\nvar pulse = .55 + .45 * Math.sin(p.tw);\nif (night) {\nvar fg = sprite('240,235,170', false), fr = p.r * 4;\nctx.save();\nctx.globalAlpha = ctx.globalAlpha * Math.min(1, p.o * pulse);\nctx.drawImage(fg, p.x - fr, p.y - fr, fr * 2, fr * 2);\nctx.restore();\n} else {\nctx.beginPath(); ctx.arc(p.x, p.y, p.r * .8, 0, 6.283);\nctx.fillStyle = 'rgba(255,240,190,' + (p.o * .55 * pulse) + ')'; ctx.fill();\n}\n} else if (season === 'autumn') {\np.sw += .03; p.rot += p.spin;\np.y += p.vy; p.x += p.vx + Math.sin(p.sw) * .6;\nctx.save();\nctx.translate(p.x, p.y); ctx.rotate(p.rot);\nctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .45, 0, 0, 6.283);\nctx.fillStyle = 'rgba(' + p.hue + ',' + p.o + ')'; ctx.fill();\nctx.restore();\nif (p.y > H + 8 || p.x < -12 || p.x > W + 12) spawnA(p, false);\n} else if (season === 'winter') {\np.tw += .02;\np.y += p.vy; p.x += p.vx + Math.sin(p.tw) * .2;\nvar oc = p.o * (.6 + .4 * Math.sin(p.tw * 1.7));\nctx.save();\nctx.translate(p.x, p.y);\nctx.strokeStyle = 'rgba(220,235,250,' + oc + ')';\nctx.lineWidth = .7;\nfor (var a = 0; a < 3; a++) {\nvar ang = a * Math.PI / 3 + p.tw * .1;\nctx.beginPath();\nctx.moveTo(-Math.cos(ang) * p.r, -Math.sin(ang) * p.r);\nctx.lineTo(Math.cos(ang) * p.r, Math.sin(ang) * p.r);\nctx.stroke();\n}\nctx.restore();\nif (p.y > H + 6 || p.x < -6 || p.x > W + 6) spawnA(p, false);\n}\n}\nif (weather === 'storm') {\nif (flash > 0) {\nctx.fillStyle = 'rgba(255,255,255,' + (flash * .11) + ')';\nctx.fillRect(0, 0, W, H);\nflash -= .05;\n} else if (Math.random() < .005) flash = 1;\n}\nroot.__lxRaf = requestAnimationFrame(loop);\n}\n/* 关键：IntersectionObserver 只建一次，但它回调里要是直接用闭包里的 loop，\n   换过天气之后回屏点着的还是上一套粒子。把当前 loop 挂到 root 上，回调统一读它 */\nroot.__lxSceneLoop = loop;\nroot.__lxSceneWeather = weather;\nif (!root.__lxIo && window.IntersectionObserver) {\nroot.__lxOnScreen = true;\nroot.__lxIo = new IntersectionObserver(function (es) {\nroot.__lxOnScreen = es[0].isIntersecting;\nif (root.__lxOnScreen && !root.__lxRaf && root.__lxSceneLoop) root.__lxSceneLoop();   // 回到屏幕里再点火（点当前这套，不是上一套）\n}, { rootMargin: '160px' });\nroot.__lxIo.observe(root);\n}\nloop();\n}\nvar STAT_DEF = [\n{ k: 'aff',   name: '好感度', alias: ['好感度', '好感'] },\n{ k: 'trust', name: '信任值', alias: ['信任值', '信任'] },\n{ k: 'sta',   name: '体力',   alias: ['体力', '精力'] },\n{ k: 'des',   name: '欲望',   alias: ['欲望'] },\n{ k: 'fls',   name: '心动',   alias: ['心动', '心跳', '慌乱'] },\n{ k: 'san',   name: '理智',   alias: ['理智', '清醒', '定力'] }\n];\nfunction statusRaw(root) {\nvar parts = [];\nvar dataEl = root.querySelector('.lx-data');\nif (dataEl) parts.push(dataEl.textContent || '');\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) {\nvar chat = document.querySelector('#chat');\nif (chat && chat.lastElementChild) mes = chat.lastElementChild;\n}\nif (mes) {\nvar tagEl = mes.querySelector('char_status, status');\nif (tagEl) {\nparts.push(tagEl.textContent || '');\n} else {\nvar html = (mes.innerHTML || '').replace(/<!--[\\s\\S]*?-->/g, '');\nvar mh = html.match(/<char_status[^>]*>([\\s\\S]*?)<\\/char_status>/i)\n|| html.match(/<status[^>]*>([\\s\\S]*?)<\\/status>/i);\nif (mh) parts.push(mh[1]);\n}\n}\nreturn parts.join('\\n');\n}\nfunction statOf(raw, def) {\nvar out = { v: null, d: null, line: '' };\nvar line = '';\nvar NAMES = ['好感度', '好感', '信任值', '信任', '体力', '精力', '欲望', '心动', '心跳', '慌乱', '理智', '清醒', '定力'];\nfor (var i = 0; i < def.alias.length; i++) {\nvar re = new RegExp(def.alias[i] + '\\\\s*[:：]?\\\\s*([^\\\\n]*)');\nvar m = String(raw || '').match(re);\nif (!m) continue;\nvar cut = m[1].split(/[｜|]/)[0];\nfor (var j = 0; j < NAMES.length; j++) {\nvar idx = cut.indexOf(NAMES[j]);\nif (idx > 0) { cut = cut.slice(0, idx); break; }\n}\nline = cut;\nbreak;\n}\nout.line = norm(line);\nif (!out.line) return out;\nvar dm = out.line.match(/[（(]?\\s*([+\\-]\\s*\\d{1,2})\\s*[)）]?/);\nif (dm) out.d = parseInt(dm[1].replace(/\\s+/g, ''), 10);\nvar rest = dm ? out.line.replace(dm[0], '  ') : out.line;\nvar vm = rest.match(/\\d{1,3}/);\nif (vm) out.v = parseInt(vm[0], 10);\nreturn out;\n}\nfunction isPh(t) {\nvar s = String(t || '').replace(/【[^】]*】/g, '').replace(/[\\s　|｜:：,，。]/g, '');\nreturn s === '';\n}\nfunction readWhy(root) {\nvar out = {};\nvar els = root.querySelectorAll('.lx-st-why');\nif (!els.length) {\nvar mes0 = root.closest ? root.closest('.mes') : null;\nif (mes0) els = mes0.querySelectorAll('.lx-st-why');\n}\nvar lines = [];\nfor (var e = 0; e < els.length; e++) {\nlines = lines.concat(String(els[e].textContent || '').split('\\n'));\n}\nfor (var i = 0; i < lines.length; i++) {\nvar parts = lines[i].split(/[｜|]/);\nif (parts.length < 2) continue;\nvar name = norm(parts[0]);\nfor (var j = 0; j < STAT_DEF.length; j++) {\nvar d = STAT_DEF[j];\nif (d.name === name || d.alias.indexOf(name) >= 0) {\nvar whyT = norm(parts[1] || ''), thinkT = norm(parts[2] || '');\nif (!isPh(whyT) || !isPh(thinkT)) out[d.k] = { why: whyT, think: thinkT };\nbreak;\n}\n}\n}\nreturn out;\n}\nfunction applyStats(root) {\nvar cards = root.querySelectorAll('.lx-stat');\nif (!cards.length) return;\nvar raw = statusRaw(root);\nvar why = readWhy(root);\nroot.__lxStats = root.__lxStats || {};\nfor (var i = 0; i < cards.length; i++) {\nvar el = cards[i];\nvar k = el.getAttribute('data-k') || '';\nvar def = null;\nfor (var j = 0; j < STAT_DEF.length; j++) if (STAT_DEF[j].k === k) def = STAT_DEF[j];\nif (!def) continue;\nvar got = statOf(raw, def);\nvar base = parseInt(el.getAttribute('data-v') || '', 10);\nif (isNaN(base)) base = 0;\nvar v = got.v === null ? base : Math.max(0, Math.min(100, got.v));\nvar d = got.d;\nif (d === null && got.v === null) {\nvar dd = el.getAttribute('data-d');\nd = (dd === null || dd === '') ? null : parseInt(dd, 10);\nif (isNaN(d)) d = null;\n}\nvar valEl = el.querySelector('.lx-stat-val b');\nvar dEl = el.querySelector('.lx-stat-d');\nvar barEl = el.querySelector('.lx-stat-bar b');\nif (valEl) {\nif (got.v !== null) valEl.textContent = String(v);\nelse valEl.textContent = '—';            // 这一轮没给这个数，别拿模板的【…】顶上去\n}\nel.classList.toggle('is-void', got.v === null);\nif (dEl) {\nif (got.d === null) dEl.textContent = '';\nelse if (got.d === 0) dEl.textContent = '没变';\nelse dEl.textContent = (got.d > 0 ? '+' : '') + got.d;\n}\nif (barEl) barEl.style.setProperty('--v', v + '%');\nel.setAttribute('data-d', d === null ? '' : ((d > 0 ? '+' : '') + d));\nel.classList.toggle('is-up', d !== null && d > 0);\nel.classList.toggle('is-down', d !== null && d < 0);\nroot.__lxStats[k] = {\nname: def.name,\nv: v,\nd: d,\nwhy: (why[k] && why[k].why) || '',\nthink: (why[k] && why[k].think) || ''\n};\nel.setAttribute('aria-label', def.name + ' ' + v + (d === null ? '' : '，' + (d > 0 ? '+' : '') + d) + '，点开看这次为什么变');\n}\n}\nfunction closeStatPop(root) {\nif (!root) return;\nvar pop = root.querySelector('.lx-st-pop');\nif (!pop || pop.hidden) return;\npop.classList.remove('is-open');\npop.setAttribute('aria-hidden', 'true');\nroot.__lxPopKey = null;\nclearTimeout(root.__lxPopT);\nroot.__lxPopT = setTimeout(function () { pop.hidden = true; }, 340);\n}\nfunction openStatPop(root, k) {\nvar pop = root.querySelector('.lx-st-pop');\nif (!pop) return;\nvar st = root.__lxStats && root.__lxStats[k];\nif (!st) return;\nvar labEl = pop.querySelector('.lx-pop-lab');\nvar numEl = pop.querySelector('.lx-pop-num');\nvar bEl = pop.querySelector('.lx-pop-num b');\nvar emEl = pop.querySelector('.lx-pop-num em');\nvar whyEl = pop.querySelector('.lx-pop-v');\nvar thinkEl = pop.querySelectorAll('.lx-pop-v')[1];\nif (labEl) labEl.textContent = st.name;\nif (bEl) bEl.textContent = String(st.v);\nif (emEl) {\nif (st.d === null || st.d === 0) emEl.textContent = '这次没变';\nelse emEl.textContent = '（' + (st.d > 0 ? '+' : '') + st.d + '）';\n}\nif (numEl) {\nnumEl.classList.toggle('is-up', st.d !== null && st.d > 0);\nnumEl.classList.toggle('is-down', st.d !== null && st.d < 0);\n}\nif (whyEl && st.why) whyEl.textContent = st.why;\nif (thinkEl && st.think) thinkEl.textContent = st.think;\npop.hidden = false;\nvoid pop.offsetWidth;\npop.classList.add('is-open');\npop.setAttribute('aria-hidden', 'false');\nroot.__lxPopKey = k;\n}\nfunction flipHeight(root) {\nvar flip = root.querySelector('.lx-st-flip');\nif (!flip) return;\nvar f = flip.querySelector('.lx-st-face-front');\nvar b = flip.querySelector('.lx-st-face-back');\nvar on = flip.classList.contains('is-flipped');\nvar h = on ? b.offsetHeight : f.offsetHeight;\nif (h > 0) flip.style.height = h + 'px';\n}\nfunction toggleFace(root, force) {\ncloseStatPop(root);\nvar flip = root.querySelector('.lx-st-flip');\nif (!flip || !flip.querySelector('.lx-st-face-back')) return;\nvar f = flip.querySelector('.lx-st-face-front');\nvar b = flip.querySelector('.lx-st-face-back');\nvar on = (typeof force === 'boolean') ? force : !flip.classList.contains('is-flipped');\nflip.style.height = (flip.classList.contains('is-flipped') ? b.offsetHeight : f.offsetHeight) + 'px';\nflip.classList.toggle('is-flipped', on);\nflip.style.height = (on ? b.offsetHeight : f.offsetHeight) + 'px';\nflip.classList.remove('is-turning');\nvoid flip.offsetWidth;\nflip.classList.add('is-turning');\nclearTimeout(flip.__lxTurnT);\nflip.__lxTurnT = setTimeout(function () { flip.classList.remove('is-turning'); }, 1050);\nroot.setAttribute('aria-label', on ? '点一下，翻回角色' : '点一下，翻到背面 · 这一处');\n}\nfunction watchStatusTag(root) {\nif (!window.MutationObserver || root.__lxTagWatch) return;\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) return;\nvar q = false;\nvar snap = function () {\nvar t = statusRaw(root);\nvar es = root.querySelectorAll('.lx-st-why');\nfor (var e = 0; e < es.length; e++) t += '\\u0001' + (es[e].textContent || '');\nreturn t;\n};\nroot.__lxTagRaw = snap();\nroot.__lxTagWatch = new MutationObserver(function () {\nif (q) return;\nq = true;\nrequestAnimationFrame(function () {\nq = false;\nvar raw = snap();\nif (raw === root.__lxTagRaw) return;\nroot.__lxTagRaw = raw;\nboot(root);\n});\n});\nroot.__lxTagWatch.observe(mes, { childList: true, characterData: true, subtree: true });\n}\nfunction boot(only) {\nvar roots = only ? [only] : document.querySelectorAll('.lx-status');\nfor (var i = 0; i < roots.length; i++) {\napply(roots[i]);\napplyStats(roots[i]);\nvar stats = roots[i].querySelector('.lx-st-stats');\nif (stats && !stats.__lxStatsBound) {\nstats.__lxStatsBound = true;\nstats.addEventListener('click', function (ev) {\nvar btn = ev.target.closest('.lx-stat');\nif (!btn) return;\nev.preventDefault();\nev.stopPropagation();\nopenStatPop(this.closest('.lx-status'), btn.getAttribute('data-k'));\n});\nstats.addEventListener('keydown', function (ev) {\nif (ev.key !== 'Enter' && ev.key !== ' ') return;\nev.stopPropagation();\n});\n}\nvar pop = roots[i].querySelector('.lx-st-pop');\nif (pop && !pop.__lxPopBound) {\npop.__lxPopBound = true;\npop.addEventListener('click', function (ev) {\nev.stopPropagation();\nvar root = this.closest('.lx-status');\nif (ev.target.closest('.lx-pop-x') || !ev.target.closest('.lx-pop-card')) closeStatPop(root);\n});\n}\nvar flip = roots[i].querySelector('.lx-st-flip');\nif (flip && !flip.__lxFace) {\nflip.__lxFace = true;\nvar downX = 0, downY = 0;\nvar downMoved = false;\nflip.addEventListener('pointerdown', function (ev) {\ndownX = ev.clientX; downY = ev.clientY; downMoved = false;\n});\nflip.addEventListener('pointermove', function (ev) {\nif (Math.abs(ev.clientX - downX) > 8 || Math.abs(ev.clientY - downY) > 8) downMoved = true;\n});\nflip.addEventListener('click', function (ev) {\nif (ev.target.closest('.lx-st-wish')) return;   // 第三栏有自己的小翻面，别打架\nif (ev.target.closest('.lx-stat, .lx-st-pop')) return;   // 数值和浮层自己处理\nif (downMoved) { downMoved = false; return; }\nvar sel = window.getSelection && window.getSelection();\nif (sel && sel.toString().length > 1) return;\ntoggleFace(this.closest('.lx-status'));\n});\nflip.addEventListener('keydown', function (ev) {\nif (ev.key !== 'Enter' && ev.key !== ' ') return;\nif (ev.target.closest('.lx-st-wish')) return;\nif (ev.target.closest('.lx-stat, .lx-st-pop')) return;\nev.preventDefault();\ntoggleFace(this.closest('.lx-status'));\n});\n}\nvar wish = roots[i].querySelector('.lx-st-wish');\nif (wish && !wish.__lxFlip) {\nwish.__lxFlip = true;\nvar toggleWish = function (el) {\nvar on = el.classList.toggle('is-flip');\nvar hint = el.querySelector('.lx-st-wish-hint');\nif (hint) hint.textContent = on ? '轻点翻回' : '轻点翻面';\nel.setAttribute('aria-label', on ? '点一下，翻回正面' : '点一下，翻到背面');\n};\nwish.addEventListener('click', function () { toggleWish(this); });\nwish.addEventListener('keydown', function (ev) {\nif (ev.key === 'Enter' || ev.key === ' ') {\nev.preventDefault();\ntoggleWish(this);\n}\n});\n}\nif (!roots[i].__lxWatch && window.MutationObserver) {\nvar obs = new MutationObserver(function () { boot(roots[i]); });\nobs.observe(roots[i], { attributes: true, attributeFilter: ['data-phase', 'data-mode', 'data-time', 'data-weather', 'data-season'] });\nvar dataEl = roots[i].querySelector('.lx-data');\nif (dataEl) obs.observe(dataEl, { childList: true, characterData: true, subtree: true });\nroots[i].__lxWatch = obs;\n}\nwatchStatusTag(roots[i]);\nif (flip && !flip.__lxRo && window.ResizeObserver) {\nflip.__lxRo = new ResizeObserver(function () {\nif (flip.__lxT) cancelAnimationFrame(flip.__lxT);\nflip.__lxT = requestAnimationFrame(function () { var r = flip.closest('.lx-status'); if (r) flipHeight(r); });\n});\nflip.__lxRo.observe(flip.querySelector('.lx-st-face-front'));\nflip.__lxRo.observe(flip.querySelector('.lx-st-face-back'));\n}\nflipHeight(roots[i]);\n}\n}\ndocument.addEventListener('keydown', function (ev) {\nif (ev.key !== 'Escape') return;\nvar pops = document.querySelectorAll('.lx-st-pop.is-open');\nfor (var i = 0; i < pops.length; i++) {\nvar r = pops[i].closest('.lx-status');\nif (r) closeStatPop(r);\n}\n});\nboot();\nsetTimeout(boot, 80);\nif (document.fonts && document.fonts.ready) {\ndocument.fonts.ready.then(function () { boot(); });\n}\ndocument.addEventListener('visibilitychange', function () {\nif (!document.hidden) boot();\n});\nwindow.addEventListener('resize', function () {\nvar rs = document.querySelectorAll('.lx-status');\nfor (var k = 0; k < rs.length; k++) flipHeight(rs[k]);\n});\n})();\n</script>\n<script>(function () {\nvar WEEKDAY = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];\nvar WD1 = ['日', '一', '二', '三', '四', '五', '六'];\nvar MONTH_CN = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];\nfunction pad(n) { return n < 10 ? '0' + n : String(n); }\nvar CN_DAY = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',\n'十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',\n'廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];\nvar LUNAR_FEST = {\n'1-1': '春节', '1-15': '元宵', '2-2': '龙抬头', '3-3': '上巳',\n'5-5': '端午', '7-7': '七夕', '7-15': '中元', '8-15': '中秋',\n'9-9': '重阳', '10-1': '寒衣', '12-8': '腊八', '12-23': '小年'\n};\nvar MONTH_MAP = {\n'正月': 1, '一月': 1, '二月': 2, '三月': 3, '四月': 4, '五月': 5, '六月': 6,\n'七月': 7, '八月': 8, '九月': 9, '十月': 10, '冬月': 11, '十一月': 11,\n'腊月': 12, '十二月': 12\n};\nfunction escHTML(v) {\nreturn String(v == null ? '' : v)\n.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')\n.replace(/\"/g, '&quot;');\n}\nfunction addDays(d, n) {\nreturn new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);\n}\nvar _lunarFmt;\nfunction lunarApi() {\nif (_lunarFmt === undefined) {\ntry {\n_lunarFmt = new Intl.DateTimeFormat('zh-CN-u-ca-chinese',\n{ year: 'numeric', month: 'long', day: 'numeric' });\n} catch (e) { _lunarFmt = null; }\n}\nreturn _lunarFmt;\n}\nfunction lunarOf(date) {\nvar f = lunarApi();\nif (!f) return null;\ntry {\nvar ps = f.formatToParts(date), o = {};\nfor (var i = 0; i < ps.length; i++) o[ps[i].type] = ps[i].value;\nvar d = parseInt(o.day, 10);\nif (!d) {\nvar t = String(o.day || '').replace(/日/g, '');\nvar idx = CN_DAY.indexOf(t);\nd = idx >= 0 ? idx + 1 : 0;\n}\nif (d < 1 || d > 30) return null;\nreturn {\ny: o.yearName || '', m: o.month || '', d: d,\nleap: String(o.month || '').indexOf('闰') >= 0,\nyear: o.relatedYear || ''\n};\n} catch (e) { return null; }\n}\nfunction lunarMonthNum(m) {\nif (!m) return 0;\nreturn MONTH_MAP[String(m).replace(/闰/g, '')] || 0;\n}\nfunction cnDayName(n) { return CN_DAY[n - 1] || String(n); }\nfunction readCfg(root) {\nvar box = root.querySelector('.lx-cal-data');\nvar txt = box ? String(box.textContent || '') : '';\nif (root.__cfgSrc === txt && root.__cfg) return root.__cfg;\nvar c = { sys: '', era: '', year: '', months: null, days: 0, week: null, today: '', start: 1 };\nvar lines = txt.split(/\\r?\\n/);\nfor (var i = 0; i < lines.length; i++) {\nvar t = lines[i].replace(/^[\\s　]+|[\\s　]+$/g, '');\nif (!t) continue;\nvar m = t.match(/^(历法|纪元|年|月名|每月|星期|今天|起点)\\s*[:：]\\s*(.+)$/);\nif (!m) continue;\nvar k = m[1], v = m[2].replace(/^[\\s　]+|[\\s　]+$/g, '');\nif (k === '历法') {\nif (/农历|阴历|夏历|黄历/.test(v)) c.sys = 'lunar';\nelse if (/自定义|架空|星历|异界|原创/.test(v)) c.sys = 'custom';\nelse if (/题面|无历|文字/.test(v)) c.sys = 'text';\nelse c.sys = 'greg';\n} else if (k === '纪元') c.era = v;\nelse if (k === '年') c.year = v.replace(/[^\\d]/g, '');\nelse if (k === '月名') c.months = v.split(/[\\s,，、|｜/]+/).filter(function (x) { return x.length; });\nelse if (k === '每月') c.days = parseInt(v.replace(/[^\\d]/g, ''), 10) || 0;\nelse if (k === '星期') c.week = v.split(/[\\s,，、|｜/]+/).filter(function (x) { return x.length; });\nelse if (k === '今天') c.today = v;\nelse if (k === '起点') c.start = parseInt(v.replace(/[^\\d]/g, ''), 10) || 1;\n}\nroot.__cfgSrc = txt;\nroot.__cfg = c;\nreturn c;\n}\nfunction sysOf(root, t) {\nvar forced = (root.getAttribute('data-cal') || '').trim();\nif (forced === 'greg' || forced === 'lunar' || forced === 'custom' || forced === 'text') {\nif (forced === 'lunar' && !lunarApi()) return 'greg';\nreturn forced;\n}\nvar c = readCfg(root);\nif (c.sys) {\nif (c.sys === 'lunar' && !lunarApi()) return 'greg';\nreturn c.sys;\n}\nif (t.fixed) return 'greg';\nif (c.months && c.months.length && c.days) return 'custom';\nif (c.today) return 'text';\nvar raw = (root.getAttribute('data-today') || '').trim();\nif (raw && !/^\\d{4}\\s*[-/年.]/.test(raw)) return 'text';\nreturn 'greg';\n}\nfunction styleChrome(root, sys) {\nvar edit = root.querySelector('.lx-cal-edit');\nvar foot0 = root.querySelector('.lx-cal-foot');\nvar hint = root.querySelector('.lx-cal-hint');\nvar editable = (sys === 'greg');\nif (edit) edit.style.display = editable ? '' : 'none';\nif (foot0) foot0.style.display = '';\nif (hint) {\nif (sys === 'text') {\nhint.style.display = 'none';\n} else {\nhint.style.display = '';\nif (sys === 'lunar') hint.textContent = '农历 · 初一为月首';\nelse if (sys === 'custom') hint.textContent = '按正文的历法排';\nelse hint.textContent = '轻点 · 看这一周';\n}\n}\nroot.classList.toggle('is-altcal', sys !== 'greg');\n}\nfunction keyOf(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }\nfunction ym(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1); }\nfunction dayStart(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }\nfunction resolveToday(root) {\nvar a = (root.getAttribute('data-today') || '').trim();\nvar now = new Date();\nvar y = 0, mo = 0, dd = 0;\nvar m1 = a.match(/^(\\d{4})\\s*[-/年.]\\s*(\\d{1,2})\\s*[-/月.]\\s*(\\d{1,2})\\s*[日号]?$/);\nvar m2 = a.match(/^(\\d{4})\\s*[-/年.]\\s*(\\d{1,2})\\s*月?$/);\nvar m3 = a.match(/^(\\d{1,2})\\s*[-/月.]\\s*(\\d{1,2})\\s*[日号]?$/);\nif (m1) { y = +m1[1]; mo = +m1[2]; dd = +m1[3]; }\nelse if (m2) { y = +m2[1]; mo = +m2[2]; dd = 1; }\nelse if (m3) { y = now.getFullYear(); mo = +m3[1]; dd = +m3[2]; }\nif (y && mo >= 1 && mo <= 12 && dd >= 1 && dd <= 31) {\nvar dt = new Date(y, mo - 1, dd);\nif (!isNaN(dt.getTime())) return { date: dt, fixed: true };\n}\nreturn { date: new Date(), fixed: false };\n}\nfunction splitRows(str) {\nvar out = [];\nvar parts = String(str || '').split(/[｜|；;]/);\nfor (var i = 0; i < parts.length; i++) {\nvar row = parseRow(parts[i]);\nif (row) out.push(row);\n}\nreturn out;\n}\nfunction parseRow(raw) {\nvar t = String(raw || '').replace(/^[\\s　·:：]+|[\\s　]+$/g, '');\nif (!t) return null;\nif (/^(无|—|－|-|none|没有|无标注|未知)$/i.test(t)) return null;\nvar kind = 'mem';            // 没写明是什么日子，就按「纪念/事件」，别一律叫节日\nif (/(生日|诞辰|生辰)/.test(t)) kind = 'bday';\nelse if (/节气/.test(t)) kind = 'solar';\nelse if (/(春节|除夕|元宵|清明|端午|七夕|中秋|重阳|腊八|小年|守岁|圣诞|万圣|感恩节|复活节|元旦|新年|国庆|劳动节|儿童节|青年节|妇女节|教师节|护士节|母亲节|父亲节|情人节|光棍节|双十一|黑五|购物节|狂欢节|音乐节|电影节|庙会|灯会|花火|烟花大会)/.test(t)\n|| /(节$|节[\\s　·:：])/.test(t)) kind = 'fest';\nvar name = t.replace(/^(谁的)?(生日|诞辰|生辰|纪念日|纪念|忌日|节日|节气)[\\s　·:：、]*/i, '');\nname = name.replace(/[\\s　]+$/g, '');\nif (!name) return null;          // 只剩一个分类词，等于没说，扔掉\nreturn { kind: kind, text: name };\n}\nfunction readData(root) {\nvar out = { any: {}, monthly: {}, cd: null };\nvar box = root.querySelector('.lx-cal-data');\nif (!box) return out;\nvar lines = String(box.textContent || '').split(/\\r?\\n/);\nfor (var i = 0; i < lines.length; i++) {\nvar t = lines[i].replace(/^[\\s　]+|[\\s　]+$/g, '');\nif (!t) continue;\nif (/^(倒数|倒计时|距离|距|countdown)([:：　\\s]|$)/i.test(t)) {\nt = t.replace(/^(倒数|倒计时|距离|距|countdown)[:：　\\s]*/i, '');\nvar cm = t.match(/^(\\d{1,2})\\s*(?:[-/]|月)\\s*(\\d{1,2})\\s*日?\\s*[:：\\s]\\s*(.+)$/);\nif (cm) {\nout.cd = { m: parseInt(cm[1], 10), d: parseInt(cm[2], 10), label: cm[3].trim() };\ncontinue;\n}\n}\nvar m = t.match(/^(?:(\\d{1,2})\\s*(?:[-/月.])\\s*)?(\\d{1,2})\\s*日?\\s*[:：\\s]\\s*(.+)$/);\nif (!m) continue;\nvar mo = m[1] ? parseInt(m[1], 10) : 0;\nvar day = parseInt(m[2], 10);\nif (!day || day > 31) continue;\nvar rows = splitRows(m[3]);\nif (!rows.length) continue;\nvar bag;\nif (mo) {\nif (!out.monthly[mo + '-' + day]) out.monthly[mo + '-' + day] = [];\nbag = out.monthly[mo + '-' + day];\n} else {\nif (!out.any[day]) out.any[day] = [];\nbag = out.any[day];\n}\nfor (var k = 0; k < rows.length; k++) bag.push(rows[k]);\n}\nreturn out;\n}\nvar TAGS_KEY = 'lxCalTags';\nfunction readStore(root) {\nif (root.__lxTags) return root.__lxTags;\nvar m = {};\ntry {\nvar raw = window.localStorage.getItem(TAGS_KEY);\nif (raw) m = JSON.parse(raw) || {};\n} catch (e) { m = {}; }\nroot.__lxTags = m;\nreturn m;\n}\nfunction writeStore(root, m) {\nroot.__lxTags = m;\ntry { window.localStorage.setItem(TAGS_KEY, JSON.stringify(m)); } catch (e) {}\nvar all = document.querySelectorAll('.lx-cal');\nfor (var i = 0; i < all.length; i++) if (all[i] !== root) all[i].__lxTags = null;\n}\nfunction dateKey(ym, d) {\nreturn ym + '-' + (d < 10 ? '0' + d : String(d));\n}\nfunction pick(ov, mo, d) {\nvar a = ov.monthly[(mo + 1) + '-' + d];\nvar b = ov.any[d];\nif (a && b) return a.concat(b);\nreturn a || b || [];\n}\nfunction makeTag(rows) {\nif (!rows || !rows.length) return null;\nvar t = document.createElement('span');\nt.className = 'lx-c-tag';\nt.setAttribute('data-k', rows[0].kind);\nt.textContent = rows[0].text;\nreturn t;\n}\nfunction hidePop(root) {\nvar opened = root.querySelector('.lx-c-day.is-open');\nif (opened) opened.classList.remove('is-open');\nvar pop = root.querySelector('.lx-c-pop');\nif (!pop) return;\npop.classList.remove('is-on');\npop.__cell = null;\n}\nfunction showPop(root, cell) {\nvar rows = cell.__ev;\nif (!rows || !rows.length) return;\nvar pop = root.querySelector('.lx-c-pop');\nif (!pop) {\npop = document.createElement('div');\npop.className = 'lx-c-pop';\nroot.appendChild(pop);\n}\nif (pop.__cell === cell) { hidePop(root); return; }   // 再点一次收起来\nvar opened = root.querySelector('.lx-c-day.is-open');\nif (opened) opened.classList.remove('is-open');\ncell.classList.add('is-open');\nwhile (pop.firstChild) pop.removeChild(pop.firstChild);\nfor (var i = 0; i < rows.length; i++) {\nvar row = document.createElement('span');\nrow.className = 'p-item';\nvar k = document.createElement('span');\nk.className = 'p-k';\nk.setAttribute('data-k', rows[i].kind);\nk.textContent = ({ fest: '节日', mem: '纪念', bday: '生日', solar: '节气' })[rows[i].kind] || '日子';\nvar tx = document.createElement('span');\ntx.className = 'p-t';\ntx.textContent = rows[i].text;\nrow.appendChild(k);\nrow.appendChild(tx);\npop.appendChild(row);\n}\npop.style.left = '0px';\npop.style.top = '0px';\npop.classList.add('is-on');\nvar pr = root.getBoundingClientRect();\nvar cr = cell.getBoundingClientRect();\nvar pw = pop.offsetWidth, ph = pop.offsetHeight;\nvar left = cr.left - pr.left + cr.width / 2 - pw / 2;\nleft = Math.max(6, Math.min(left, pr.width - pw - 6));\nvar top = cr.bottom - pr.top + 3;\nif (top + ph > pr.height - 6) top = cr.top - pr.top - ph - 3;\nif (top < 6) top = 6;\npop.style.left = left + 'px';\npop.style.top = top + 'px';\npop.__cell = cell;\n}\nfunction buildLunar(root, t) {\nvar L = lunarOf(t.date);\nif (!L) { buildMonth(root, t); return; }\nvar first = addDays(t.date, -(L.d - 1));       // 这个农历月的初一\nvar len = 30;\nfor (var k = 1; k <= 31; k++) {\nvar Lk = lunarOf(addDays(first, k));\nif (!Lk || Lk.d === 1) { len = k; break; }\n}\nvar lead = first.getDay();\nvar grid = root.querySelector('.lx-cal-grid');\ngrid.className = 'lx-cal-grid';\ngrid.innerHTML = '';\nvar prev = lunarOf(addDays(first, -1));\nvar today = dayStart(t.date);\nvar pastCount = 0;\nfor (var i = 0; i < lead; i++) {\nvar c0 = document.createElement('div');\nc0.className = 'lx-c-day is-other is-past';\nvar n0 = document.createElement('span');\nn0.className = 'lx-c-num';\nn0.textContent = String((prev ? prev.d : 30) - (lead - 1 - i));\nc0.appendChild(n0);\ngrid.appendChild(c0);\n}\nvar total = Math.ceil((lead + len) / 7) * 7;\nfor (var j = 0; j < total - lead; j++) {\nvar cell = document.createElement('div');\ncell.className = 'lx-c-day';\nvar day = addDays(first, j);\nvar L3 = lunarOf(day) || { m: '', d: j + 1 };\nvar num = document.createElement('span');\nnum.className = 'lx-c-num';\nnum.textContent = String(L3.d);\ncell.appendChild(num);\nvar fest = LUNAR_FEST[lunarMonthNum(L3.m) + '-' + L3.d];\nif (fest) {\ncell.__ev = [{ kind: 'fest', text: fest }];\ncell.appendChild(makeTag(cell.__ev));\nif (j < len) cell.classList.add('is-fest');\n}\nif (j >= len) cell.classList.add('is-other');\nif (j < len && day < today) { cell.classList.add('is-past'); pastCount++; }\nif (keyOf(day) === keyOf(t.date)) {\ncell.classList.add('is-today');\ncell.setAttribute('data-d', String(L3.d));\n}\ngrid.appendChild(cell);\n}\nchromeAlt(root, t, {\ntitle: escHTML(L.m || '本月'),\nsub: (L.y ? L.y + ' 年' : ''),\ndays: len,\npast: pastCount,\ntodayText: (L.m || '') + cnDayName(L.d) + '<span class=\"lx-wd\" style=\"margin-left:.5em\">' + WEEKDAY[t.date.getDay()] + '</span>'\n});\n}\nfunction buildCustom(root, t) {\nvar c = readCfg(root);\nvar days = c.days > 0 ? c.days : 30;\nvar names = (c.week && c.week.length >= 3) ? c.week : null;\nvar cols = names ? names.length : 7;\nroot.style.setProperty('--cal-cols', String(cols));\nvar head = root.querySelector('.lx-cal-week');\nvar sig = names ? names.join('|') : 'default7';\nif (head.__sig !== sig) {\nif (names) {\nvar h = '';\nfor (var x = 0; x < names.length; x++) h += '<span class=\"lx-wk\">' + escHTML(names[x]) + '</span>';\nhead.innerHTML = h;\n} else {\nhead.innerHTML = '<span class=\"lx-wk\">一</span><span class=\"lx-wk\">二</span><span class=\"lx-wk\">三</span><span class=\"lx-wk\">四</span><span class=\"lx-wk\">五</span><span class=\"lx-wk\">六</span><span class=\"lx-wk\">七</span>';\n}\nhead.__sig = sig;\n}\nvar tv = (c.today || root.getAttribute('data-today') || '').trim();\nvar tm = tv.match(/(\\d{1,2})\\s*[-/月.]\\s*(\\d{1,2})/);\nvar curMo = tm ? parseInt(tm[1], 10) : 1;\nvar curD = tm ? parseInt(tm[2], 10) : 0;\nif (!tm) {\nvar only = tv.match(/^(\\d{1,2})\\s*日?$/);\nif (only) curD = parseInt(only[1], 10);\n}\nvar monthName = (c.months && c.months.length)\n? (c.months[Math.max(0, Math.min(c.months.length - 1, curMo - 1))] || ('第 ' + curMo + ' 月'))\n: ('第 ' + curMo + ' 月');\nvar start = ((c.start || 1) - 1) % cols;\nvar grid = root.querySelector('.lx-cal-grid');\ngrid.className = 'lx-cal-grid';\ngrid.innerHTML = '';\nvar total = Math.ceil((start + days) / cols) * cols;\nvar pastCount = 0;\nfor (var i = 0; i < total; i++) {\nvar cell = document.createElement('div');\ncell.className = 'lx-c-day';\nif (i < start || i >= start + days) {\ncell.className = 'lx-c-day is-blank';\ngrid.appendChild(cell);\ncontinue;\n}\nvar d = i - start + 1;\nvar num = document.createElement('span');\nnum.className = 'lx-c-num';\nnum.textContent = String(d);\ncell.appendChild(num);\ncell.setAttribute('data-d', String(d));\nif (curD && d < curD) { cell.classList.add('is-past'); pastCount++; }\nif (d === curD) cell.classList.add('is-today');\ngrid.appendChild(cell);\n}\nvar wkName = '';\nif (names && curD) wkName = names[(start + curD - 1) % cols] || '';\nchromeAlt(root, t, {\ntitle: escHTML(monthName),\nsub: (c.era ? escHTML(c.era) + ' ' : '') + (c.year ? escHTML(c.year) + ' 年' : ''),\ndays: days,\npast: pastCount,\ntodayText: curD ? (escHTML(monthName) + ' ' + curD + ' 日' + (wkName ? '<span class=\"lx-wd\">' + escHTML(wkName) + '</span>' : '')) : ''\n});\n}\nfunction buildText(root, t) {\nvar c = readCfg(root);\nvar raw = (root.getAttribute('data-today') || '').trim() || c.today || '';\nvar grid = root.querySelector('.lx-cal-grid');\ngrid.className = 'lx-cal-grid is-text';\ngrid.innerHTML = '<div class=\"lx-cal-big\">' + escHTML(raw || '此刻') + '</div>';\nvar wk = root.querySelector('.lx-cal-week');\nif (wk) wk.style.display = 'none';\nchromeAlt(root, t, {\ntitle: escHTML(c.era || '此刻'),\nsub: (c.year ? escHTML(c.year) + ' 年' : ''),\ndays: 0, past: 0, todayText: ''\n});\nvar foot = root.querySelector('.lx-cal-foot');\nvar cd = root.querySelector('.lx-cal-cd');\nif (foot) foot.style.display = (cd && cd.classList.contains('has')) ? '' : 'none';\n}\nfunction chromeAlt(root, t, info) {\nroot.querySelector('.lx-cal-title').innerHTML =\ninfo.title + (info.sub ? '<em>' + info.sub + '</em>' : '');\nroot.querySelector('.lx-cal-meta').innerHTML = info.days ? ('共 <b>' + info.days + '</b> 天') : '';\nroot.querySelector('.lx-cal-count').innerHTML = info.days ? ('已过 <b>' + info.past + '</b> / ' + info.days) : '';\nroot.querySelector('.lx-cal-today').innerHTML = info.todayText ? ('今天<b>' + info.todayText + '</b>') : '';\nsetCountdown(root, t.date);\n}\nfunction buildMonth(root, t) {\nvar ov = readData(root);\nvar y = t.date.getFullYear(), mo = t.date.getMonth();\nvar days = new Date(y, mo + 1, 0).getDate();\nvar first = new Date(y, mo, 1).getDay();\nvar todayD = t.date.getDate();\nvar prevDays = new Date(y, mo, 0).getDate();\nvar grid = root.querySelector('.lx-cal-grid');\ngrid.className = 'lx-cal-grid';\ngrid.innerHTML = '';\nvar total = Math.ceil((first + days) / 7) * 7;\nvar pastCount = 0;\nfor (var i = 0; i < total; i++) {\nvar cell = document.createElement('div');\ncell.className = 'lx-c-day';\nvar num = document.createElement('span');\nnum.className = 'lx-c-num';\nif (i < first) {                                   // 上个月尾巴\ncell.classList.add('is-other', 'is-past');\nnum.textContent = String(prevDays - first + 1 + i);\ncell.appendChild(num);\nvar dp = makeTag(pick(ov, mo === 0 ? 11 : mo - 1, prevDays - first + 1 + i));\nif (dp) cell.appendChild(dp);\n} else if (i < first + days) {                      // 本月\nvar d = i - first + 1;\nvar saved = readStore(root)[(y + '-' + pad(mo + 1)) + '-' + pad(d)];\nvar rows = saved ? (saved.t ? [{ kind: saved.k || 'fest', text: saved.t }] : []) : pick(ov, mo, d);\ncell.setAttribute('data-d', String(d));\nnum.textContent = String(d);\ncell.appendChild(num);\nvar dot = makeTag(rows);\nif (dot) cell.appendChild(dot);\nif (rows.length) cell.__ev = rows;\nif (saved) cell.classList.add('is-written');\nif (rows.length && rows[0].kind === 'fest') cell.classList.add('is-fest');\nif (d < todayD) { cell.classList.add('is-past'); pastCount++; }\nif (d === todayD) cell.classList.add('is-today');\n} else {                                           // 下个月开头\nvar nd = i - first - days + 1;\ncell.classList.add('is-other');\nnum.textContent = String(nd);\ncell.appendChild(num);\nvar dn = makeTag(pick(ov, mo === 11 ? 0 : mo + 1, nd));\nif (dn) cell.appendChild(dn);\n}\ngrid.appendChild(cell);\n}\nchromeMonth(root, t, days, pastCount);\nreturn pastCount;\n}\nfunction chromeMonth(root, t, days, pastCount) {\nvar mo = t.date.getMonth();\nroot.querySelector('.lx-cal-title').innerHTML = MONTH_CN[mo] + '月<em>' + t.date.getFullYear() + '</em>';\nroot.querySelector('.lx-cal-meta').innerHTML = '共 <b>' + days + '</b> 天';\nroot.querySelector('.lx-cal-count').innerHTML = '已过 <b>' + pastCount + '</b> / ' + days;\nsetToday(root, t.date);\nsetCountdown(root, t.date);\nroot.querySelector('.lx-cal-hint').textContent = '轻点 · 看这一周';\n}\nfunction buildWeek(root, t) {\nvar ov = readData(root);\nvar today = dayStart(t.date);\nvar start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());\nvar grid = root.querySelector('.lx-cal-grid');\ngrid.className = 'lx-cal-grid is-week';\ngrid.innerHTML = '';\nfor (var i = 0; i < 7; i++) {\nvar d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);\nvar row = document.createElement('div');\nrow.className = 'lx-wk-row';\nvar rows = pick(ov, d.getMonth(), d.getDate());\nvar kind = rows.length ? rows[0].kind : '';\nvar text = rows.length ? rows[0].text : '';\nif (d < today) row.classList.add('is-past');\nif (keyOf(d) === keyOf(today)) row.classList.add('is-today');\nvar dow = document.createElement('span');\ndow.className = 'lx-wk-dow';\ndow.textContent = WD1[d.getDay()];\nvar num = document.createElement('span');\nnum.className = 'lx-wk-num';\nnum.innerHTML = String(d.getDate()) +\n(d.getMonth() !== today.getMonth() ? '<i>' + (d.getMonth() + 1) + '月</i>' : '');\nvar tag = document.createElement('span');\ntag.className = 'lx-wk-tag';\nif (kind) tag.setAttribute('data-k', kind);\ntag.textContent = text;                 // 没写日子就留空，别用「无」糊格子\nvar note = document.createElement('span');\nnote.className = 'lx-wk-note';\nif (rows.length > 1) note.textContent = rows[1].text;\nrow.appendChild(dow); row.appendChild(num); row.appendChild(tag); row.appendChild(note);\ngrid.appendChild(row);\n}\nvar end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);\nroot.querySelector('.lx-cal-title').innerHTML = '这一周<em>' + (today.getMonth() + 1) + '月</em>';\nroot.querySelector('.lx-cal-meta').innerHTML =\n(start.getMonth() + 1) + '.' + pad(start.getDate()) + ' – ' + (end.getMonth() + 1) + '.' + pad(end.getDate());\nvar daysLeft = 7 - grid.querySelectorAll('.lx-wk-row.is-past').length;\nroot.querySelector('.lx-cal-count').innerHTML = '这一周 · 还剩 <b>' + daysLeft + '</b> 天';\nsetToday(root, t.date);\nsetCountdown(root, t.date);\nroot.querySelector('.lx-cal-hint').textContent = '轻点 · 回到整月';\nroot.querySelector('.lx-cal-week').style.display = 'none';\n}\nfunction setToday(root, date) {\nroot.querySelector('.lx-cal-today').innerHTML =\n'今天<b>' + (date.getMonth() + 1) + ' 月 ' + date.getDate() + ' 日</b>' +\n'<span class=\"lx-wd\">' + WEEKDAY[date.getDay()] + '</span>';\n}\nfunction setCountdown(root, today) {\nvar ov = readData(root);\nvar box = root.querySelector('.lx-cal-cd');\nif (!box) return;\nif (!ov.cd) { box.classList.remove('has'); return; }\nvar target = new Date(today.getFullYear(), ov.cd.m - 1, ov.cd.d);\nvar diff = Math.round((dayStart(target) - dayStart(today)) / 86400000);\nvar what = ov.cd.label || '';\nif (!what || /^【[^】]*】$/.test(what)) { box.classList.remove('has'); return; }\nif (diff > 0) {\nbox.className = 'lx-cal-cd has';\nbox.innerHTML = '<span class=\"lx-cd-lead\">距</span><span class=\"lx-cd-what\">' + what +\n'</span><span class=\"lx-cd-lead\">还有</span><span class=\"lx-cd-num\">' + diff +\n'</span><span class=\"lx-cd-lead\">天</span>';\n} else if (diff === 0) {\nbox.className = 'lx-cal-cd has is-today-line';\nbox.innerHTML = '<span class=\"lx-cd-lead\">就是今天 ·</span><span class=\"lx-cd-what\">' + what + '</span>';\n} else {\nbox.className = 'lx-cal-cd has';\nbox.innerHTML = '<span class=\"lx-cd-what\">' + what + '</span><span class=\"lx-cd-lead\">已过去</span>' +\n'<span class=\"lx-cd-num\">' + (-diff) + '</span><span class=\"lx-cd-lead\">天</span>';\n}\n}\nfunction paint(root) {\nvar dat = root.querySelector('.lx-cal-data');\nvar psig = [root.getAttribute('data-mode') || '', root.getAttribute('data-today') || '',\nroot.__view || 'month', root.clientWidth,\ndat ? String(dat.textContent || '').length + '|' + String(dat.textContent || '').slice(0, 24) + '|' + String(dat.textContent || '').slice(-24) : ''].join('~');\nif (root.__paintSig === psig && root.querySelector('.lx-cal-grid')) return;\nroot.__paintSig = psig;\nhidePop(root);\nvar t = resolveToday(root);\nroot.__view = root.__view || 'month';\nvar sys = sysOf(root, t);\nroot.setAttribute('data-cal', sys);          // 状态卡背面「历史上的今天」要靠它判断\nroot.style.setProperty('--cal-cols', '7');\nstyleChrome(root, sys);\nif (sys === 'lunar') {\nroot.__view = 'month';\nroot.querySelector('.lx-cal-week').style.display = '';\nbuildLunar(root, t);\n} else if (sys === 'custom') {\nroot.__view = 'month';\nroot.querySelector('.lx-cal-week').style.display = '';\nbuildCustom(root, t);\n} else if (sys === 'text') {\nroot.__view = 'month';\nbuildText(root, t);\n} else if (root.__view === 'week') {\nroot.querySelector('.lx-cal-week').style.display = '';\nbuildWeek(root, t);\n} else {\nroot.querySelector('.lx-cal-week').style.display = '';\nbuildMonth(root, t);\n}\nroot.setAttribute('data-month', ym(t.date));\nroot.__lxKey = keyOf(t.date);\nroot.__lxFixed = t.fixed;\nroot.__lxDay = t.date.getDate();\nroot.__sys = sys;\nreturn t;\n}\nfunction patchDay(root, t) {\nvar yest = root.querySelector('.lx-c-day[data-d=\"' + root.__lxDay + '\"]');\nif (yest) {\nyest.classList.remove('is-today');\nyest.classList.add('is-past', 'is-just-past');\nsetTimeout(function () { yest.classList.remove('is-just-past'); }, 1000);\n}\nvar nowCell = root.querySelector('.lx-c-day[data-d=\"' + t.date.getDate() + '\"]');\nif (nowCell) nowCell.classList.add('is-today');\nvar pastCount = root.querySelectorAll('.lx-c-day.is-past:not(.is-other)').length;\nvar total = root.querySelectorAll('.lx-c-day:not(.is-other)').length;\nroot.querySelector('.lx-cal-count').innerHTML = '已过 <b>' + pastCount + '</b> / ' + total;\nsetToday(root, t.date);\nsetCountdown(root, t.date);\nroot.__lxKey = keyOf(t.date);\nroot.__lxDay = t.date.getDate();\n}\nfunction swapPaint(root, cb) {\nvar grid = root.querySelector('.lx-cal-grid');\nroot.classList.add('is-turn');\ngrid.classList.add('is-swap-out');\nsetTimeout(function () {\n(cb || function () { paint(root); })();\ngrid.classList.remove('is-swap-out');\ngrid.classList.add('is-swap-in');\nsetTimeout(function () {\ngrid.classList.remove('is-swap-in');\nroot.classList.remove('is-turn');\n}, 700);\n}, 400);\n}\nfunction refresh(root) {\nif (root.__lxFixed) return;\nvar t = resolveToday(root);\nvar key = keyOf(t.date);\nif (key === root.__lxKey) return;\nvar sameMonth = root.getAttribute('data-month') === ym(t.date);\nif (root.__sys === 'greg' && sameMonth && root.__view === 'month') { patchDay(root, t); return; }\nif (root.__sys === 'greg' || root.__sys === undefined) { swapPaint(root); return; }\n}\nfunction toggleEdit(root) {\nvar on = root.classList.toggle('is-editing');\nvar btn = root.querySelector('.lx-cal-edit');\nvar hint = root.querySelector('.lx-cal-hint');\nif (btn) { btn.classList.toggle('is-on', on); btn.textContent = on ? '收起' : '改'; }\nif (hint) hint.textContent = on ? '点某一天就能改 · 再点「改」收起' : '轻点 · 看这一周';\ncloseEditor(root);\n}\nfunction closeEditor(root) {\nvar box = root.querySelector('.lx-cal-editor');\nif (box) { box.setAttribute('hidden', ''); box.__key = ''; }\nvar picked = root.querySelector('.lx-c-day.is-picked');\nif (picked) picked.classList.remove('is-picked');\n}\nfunction todayKindOf(root, mo, d) {\nvar rows = pick(readData(root), mo, d);\nreturn { kind: rows.length ? rows[0].kind : 'fest', text: rows.length ? rows[0].text : '' };\n}\nfunction paintKinds(root, kind) {\nvar box = root.querySelector('.lx-cal-editor');\nif (!box) return;\nvar ks = box.querySelectorAll('.lx-ce-kind');\nfor (var i = 0; i < ks.length; i++) {\nks[i].classList.toggle('is-on', ks[i].getAttribute('data-k') === kind);\n}\n}\nfunction openEditor(root, key) {\nvar box = root.querySelector('.lx-cal-editor');\nif (!box) return;\nvar p = key.split('-');\nvar mo = parseInt(p[1], 10) - 1, d = parseInt(p[2], 10);\nbox.__key = key;\nbox.removeAttribute('hidden');\nbox.querySelector('.lx-ce-date').textContent = (mo + 1) + ' 月 ' + d + ' 日';\nbox.querySelector('.lx-ce-tip').textContent = '写下这天是什么';\nvar saved = readStore(root)[key];\nvar kind = saved ? saved.k : todayKindOf(root, mo, d).kind;\nbox.__kind = kind;\nbox.querySelector('.lx-ce-input').value = (saved && saved.k !== 'none' && saved.t) ? saved.t : '';\npaintKinds(root, kind);\nvar days = root.querySelectorAll('.lx-c-day');\nfor (var i = 0; i < days.length; i++) {\ndays[i].classList.toggle('is-picked', days[i].getAttribute('data-d') === String(d));\n}\n}\nfunction saveEditor(root) {\nvar box = root.querySelector('.lx-cal-editor');\nif (!box || !box.__key) return;\nvar kind = box.__kind || 'fest';\nvar text = (box.querySelector('.lx-ce-input').value || '').trim();\nvar m = readStore(root);\nm[box.__key] = (kind === 'none' || !text) ? { k: 'none', t: '' } : { k: kind, t: text };\nwriteStore(root, m);\ncloseEditor(root);\npaint(root);\n}\nfunction resetEditor(root) {\nvar box = root.querySelector('.lx-cal-editor');\nif (!box || !box.__key) return;\nvar m = readStore(root);\ndelete m[box.__key];\nwriteStore(root, m);\ncloseEditor(root);\npaint(root);\n}\nfunction toggleView(root) {\nif (root.__busy) return;\nif (root.__sys && root.__sys !== 'greg') return;\nroot.__busy = true;\nswapPaint(root, function () {\nroot.__view = root.__view === 'week' ? 'month' : 'week';\npaint(root);\n});\nsetTimeout(function () { root.__busy = false; }, 1100);\n}\nfunction boot() {\nvar roots = document.querySelectorAll('.lx-cal');\nfor (var i = 0; i < roots.length; i++) {\nvar root = roots[i];\nroot.classList.toggle('is-night', root.getAttribute('data-mode') === 'night');\nif (!root.__ready) {\nroot.__view = 'month';\nroot.__ready = true;\npaint(root);\n} else if (!root.__lxFixed) {\nrefresh(root);\n}\nif (!root.__watch && window.MutationObserver) {\nvar data = root.querySelector('.lx-cal-data');\nif (data) {\nvar q = false;\nroot.__watch = new MutationObserver(function () {\nif (q || root.__busy) return;\nq = true;\nrequestAnimationFrame(function () { q = false; if (!root.__busy) paint(root); });\n});\nroot.__watch.observe(data, { childList: true, characterData: true, subtree: true });\n}\nif (!root.__attr) {\nroot.__attr = new MutationObserver(function () {\nroot.classList.toggle('is-night', root.getAttribute('data-mode') === 'night');\npaint(root);\n});\nroot.__attr.observe(root, { attributes: true, attributeFilter: ['data-mode', 'data-today'] });\n}\n}\nif (!root.__click) {\nroot.__click = true;\nroot.addEventListener('click', function (e) {\nif (e.target.closest('a, input, button')) return;\nif (root.classList.contains('is-editing')) {\nvar cell = e.target.closest('.lx-c-day');\nvar dd = cell && cell.getAttribute('data-d');\nif (dd) {\nvar t = resolveToday(root).date;\nhidePop(root);\nopenEditor(root, keyOf(new Date(t.getFullYear(), t.getMonth(), parseInt(dd, 10))));\n}\nreturn;   // 编辑态点空处不切周视图\n}\nvar hitCell = e.target.closest('.lx-c-day');\nif (hitCell && hitCell.__ev && hitCell.__ev.length) { showPop(root, hitCell); return; }\nhidePop(root);\ntoggleView(root);\n});\n}\nif (!root.__editBound) {\nroot.__editBound = true;\nvar editBtn = root.querySelector('.lx-cal-edit');\nif (editBtn) editBtn.addEventListener('click', function (e) {\ne.stopPropagation();\ntoggleEdit(root);\n});\nvar ed = root.querySelector('.lx-cal-editor');\nif (ed) {\ned.addEventListener('click', function (e) {\ne.stopPropagation();\nvar kindBtn = e.target.closest('.lx-ce-kind');\nif (kindBtn) {\ned.__kind = kindBtn.getAttribute('data-k');\npaintKinds(root, ed.__kind);\nreturn;\n}\nvar act = e.target.closest('.lx-ce-act');\nif (!act) return;\nvar what = act.getAttribute('data-do');\nif (what === 'save') saveEditor(root);\nelse if (what === 'auto') resetEditor(root);\nelse closeEditor(root);\n});\n}\n}\nif (!root.__lxFixed && root.__sys === 'greg') armMidnight(root);\n}\n}\nfunction armMidnight(root) {\nif (root.__lxTimer) clearTimeout(root.__lxTimer);\nvar now = new Date();\nvar next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 3);\nvar ms = Math.max(1500, next.getTime() - now.getTime());\nroot.__lxTimer = setTimeout(function () {\nrefresh(root);\narmMidnight(root);\n}, ms);\n}\nboot();\nsetTimeout(boot, 120);\nif (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);\nsetInterval(function () {\nif (document.hidden) return;\nvar roots = document.querySelectorAll('.lx-cal');\nfor (var i = 0; i < roots.length; i++) if (!roots[i].__lxFixed) refresh(roots[i]);\n}, 60000);\ndocument.addEventListener('visibilitychange', function () {\nif (document.visibilityState !== 'visible') return;\nvar roots = document.querySelectorAll('.lx-cal');\nfor (var i = 0; i < roots.length; i++) if (!roots[i].__lxFixed) refresh(roots[i]);\n});\n})();\n</script>\n<script>(function () {\nvar MIN_WORDS = 150;\nvar DONE_HEAD = /^(?:[\\[\\(【]\\s*(?:x|X|✓|√|✔|done|完成|已办)\\s*[\\]\\)】]|(?:x|X|✓|√|✔)\\s+|(?:done|完成|已办)\\s*[·:：])/;\nvar DONE_TAIL = /(?:[（(\\[【]\\s*(?:完成|已办|已完成|done)\\s*[)\\]】）]|[·:：]\\s*(?:完成|已办|已完成|done))\\s*$/;\nvar DOING_HEAD = /^(?:[\\[\\(【]\\s*(?:>|进行中|doing)\\s*[\\]\\)】]|(?:进行中|doing)\\s*[·:：])/;\nvar DOING_TAIL = /(?:[（(\\[【]\\s*(?:进行中|doing)\\s*[)\\]】）]|[·:：]\\s*(?:进行中|doing))\\s*$/;\nvar PHASES = ['dawn', 'morning', 'noon', 'afternoon', 'dusk', 'night', 'deep'];\nvar PHASE_ORDER = PHASES.slice();\nvar SEASONS = ['spring', 'summer', 'autumn', 'winter'];\nvar TIME_WORDS = [\n['deep', ['深夜', '半夜', '午夜', '凌晨', '子时', '丑时', '寅时', '三更', '四更', '五更']],\n['dawn', ['黎明', '拂晓', '破晓', '清晨', '日出', '卯时']],\n['morning', ['上午', '早上', '早晨', '辰时', '巳时']],\n['noon', ['正午', '中午', '午时', '晌午', '日中']],\n['afternoon', ['下午', '午后', '未时', '申时']],\n['dusk', ['黄昏', '日落', '夕阳', '薄暮', '日暮', '酉时', '傍晚']],\n['night', ['夜晚', '夜里', '晚上', '入夜', '戌时', '亥时', '掌灯']]\n];\nvar SEASON_WORDS = [\n['spring', ['春', '樱', '桃花', '柳', '嫩芽', '新绿', '花开', '梅雨']],\n['summer', ['夏', '蝉', '酷暑', '烈日', '炎', '荷', '暑']],\n['autumn', ['秋', '落叶', '枫', '稻', '桂花', '菊']],\n['winter', ['冬', '寒风', '霜', '结冰', '冰', '腊梅', '雪']]\n];\nfunction norm(s) {\ns = String(s || '').replace(/\\s+/g, ' ').trim();\nvar m = s.match(/^【\\s*([^【】]{1,24})\\s*】$/);\nreturn m ? m[1] : s;\n}\nfunction phaseFromHour(h) {\nif (h >= 5 && h < 8) return 'dawn';\nif (h >= 8 && h < 11) return 'morning';\nif (h >= 11 && h < 14) return 'noon';\nif (h >= 14 && h < 17) return 'afternoon';\nif (h >= 17 && h < 19) return 'dusk';\nif (h >= 19 && h < 23) return 'night';\nreturn 'deep';\n}\nfunction phaseFromText(text) {\nvar s = norm(text);\nif (!s) return '';\nfor (var i = 0; i < TIME_WORDS.length; i++) {\nvar words = TIME_WORDS[i][1];\nfor (var j = 0; j < words.length; j++) {\nif (s.indexOf(words[j]) >= 0) return TIME_WORDS[i][0];\n}\n}\nvar clock = s.match(/(\\d{1,2})\\s*[:：]\\s*(\\d{2})/);\nif (clock) {\nvar hh = parseInt(clock[1], 10);\nif (hh >= 0 && hh <= 23) return phaseFromHour(hh);\n}\nvar dian = s.match(/(\\d{1,2})\\s*点/);\nif (dian) return phaseFromHour(parseInt(dian[1], 10) % 24);\nreturn '';\n}\nfunction seasonFromText(text) {\nvar s = norm(text);\nif (!s) return '';\nfor (var i = 0; i < SEASON_WORDS.length; i++) {\nvar words = SEASON_WORDS[i][1];\nfor (var j = 0; j < words.length; j++) {\nif (s.indexOf(words[j]) >= 0) return SEASON_WORDS[i][0];\n}\n}\nreturn '';\n}\nfunction extText(root, names) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) return '';\nvar i, j;\nfor (i = 0; i < names.length; i++) {\nvar el = mes.querySelector(names[i]);\nif (el && el.textContent.replace(/\\s/g, '')) return el.textContent;\n}\nvar html = mes.innerHTML || '';\nfor (j = 0; j < names.length; j++) {\nvar m = html.match(new RegExp('<' + names[j] + '[^>]*>([\\\\s\\\\S]*?)<\\\\/' + names[j] + '>', 'i'));\nif (m && m[1] && m[1].replace(/\\s/g, '')) return m[1];\n}\nreturn '';\n}\nfunction readText(sel, root, attrs) {\nvar ext = extText(root, sel === '.lx-dy-data' ? ['char_diary', 'diary'] : ['char_plan', 'plan']);\nif (ext) return ext;\nvar box = root.querySelector(sel);\nif (box && box.textContent.replace(/\\s/g, '')) return box.textContent;\nif (attrs) {\nfor (var i = 0; i < attrs.length; i++) {\nvar v = root.getAttribute(attrs[i]);\nif (v) return v;\n}\n}\nreturn '';\n}\nfunction readMeta(root) {\nvar out = { time: '', season: '' };\nvar raw = readText('.lx-pl-data', root, ['data-time']);\nvar t = raw.match(/(?:Time|时间)\\s*[:：]\\s*([^\\n|｜]+)/i);\nvar se = raw.match(/(?:Season|季节)\\s*[:：]\\s*([^\\n|｜]+)/i);\nif (t) out.time = norm(t[1]);\nif (se) out.season = norm(se[1]);\nif (!out.time || !out.season) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) {\nvar chat = document.querySelector('#chat');\nif (chat && chat.lastElementChild) mes = chat.lastElementChild;\n}\nvar tag = mes ? mes.querySelector('char_status, status') : null;\nif (tag) {\nvar txt = tag.textContent || '';\nif (!out.time) {\nvar t2 = txt.match(/(?:Time|时间)\\s*[:：]\\s*([^\\n|｜]+)/i);\nif (t2) out.time = norm(t2[1]);\n}\nif (!out.season) {\nvar s2 = txt.match(/(?:Season|季节)\\s*[:：]\\s*([^\\n|｜]+)/i);\nif (s2) out.season = norm(s2[1]);\n}\n}\n}\nif (!out.time) out.time = norm(root.getAttribute('data-time'));\nif (!out.season) out.season = norm(root.getAttribute('data-season'));\nreturn out;\n}\nfunction apply(root) {\nvar prev = root.__lxPhase || '';\nvar meta = readMeta(root);\nvar fixed = root.getAttribute('data-phase-now') || root.getAttribute('data-phase');\nvar phase = (PHASES.indexOf(fixed) >= 0) ? fixed : phaseFromText(meta.time);\nif (!phase) {\nvar mode = root.getAttribute('data-mode');\nif (mode === 'night') phase = 'deep';\nelse if (mode === 'day') phase = 'noon';\n}\nif (!phase) phase = 'noon';\nvar fs = root.getAttribute('data-season-now') || root.getAttribute('data-season');\nvar season = (SEASONS.indexOf(fs) >= 0) ? fs : seasonFromText(meta.season);\nfor (var i = 0; i < PHASES.length; i++) root.classList.remove('is-' + PHASES[i]);\nroot.classList.add('is-' + phase);\nroot.classList.toggle('is-night', phase === 'night' || phase === 'deep');\nroot.setAttribute('data-phase-cur', phase);\nfor (var k = 0; k < SEASONS.length; k++) root.classList.remove('is-' + SEASONS[k]);\nif (season) root.classList.add('is-' + season);\nroot.setAttribute('data-season-cur', season || '');\nroot.__lxPhase = phase;\nif (prev && prev !== phase) shift(root, phase, prev);\n}\nfunction shift(root, phase, prev) {\nvar a = PHASE_ORDER.indexOf(prev), b = PHASE_ORDER.indexOf(phase);\nroot.classList.remove('wash-dim', 'wash-bright');\nroot.classList.add(b >= a ? 'wash-dim' : 'wash-bright');\nvar nightA = prev === 'night' || prev === 'deep';\nvar nightB = phase === 'night' || phase === 'deep';\nvar span = Math.abs(b - a);\nroot.style.setProperty('--veil', (nightA !== nightB || span >= 3) ? '.7' : (span === 2 ? '.48' : '.3'));\nroot.classList.remove('is-shifting');\nvoid root.offsetWidth;\nroot.classList.add('is-shifting');\nclearTimeout(root.__lxShiftT);\nroot.__lxShiftT = setTimeout(function () { root.classList.remove('is-shifting'); }, 2900);\n}\nfunction clean(line) {\nreturn String(line || '')\n.replace(/^[\\s>*•·\\-–—]+/, '')\n.replace(/[\\s*]+$/, '')\n.trim();\n}\nfunction parsePlan(text) {\nvar out = [];\nvar lines = String(text || '').split(/\\r?\\n/);\nfor (var i = 0; i < lines.length; i++) {\nvar raw = clean(lines[i]);\nif (!raw) continue;\nif (/^(?:时间|地点|天气|季节|计划|计划列表|Time|Weather|Season)\\s*[:：]/i.test(raw)) continue;\nvar state = 'todo';\nif (DONE_HEAD.test(raw) || DONE_TAIL.test(raw)) state = 'done';\nelse if (DOING_HEAD.test(raw) || DOING_TAIL.test(raw)) state = 'doing';\nvar body = raw\n.replace(DONE_HEAD, '').replace(DOING_HEAD, '')\n.replace(DONE_TAIL, '').replace(DOING_TAIL, '')\n.trim();\nif (!body) body = raw.replace(DONE_TAIL, '').replace(DOING_TAIL, '').trim();\nif (!body) body = raw.replace(DONE_HEAD, '').replace(DOING_HEAD, '').trim();\nif (!body) continue;\nout.push({ text: body, state: state });\n}\nreturn out;\n}\nfunction makeRow(item) {\nvar row = document.createElement('div');\nrow.className = 'lx-pl-item';\nrow.innerHTML = '<span class=\"lx-pl-dot\"></span><span class=\"lx-pl-txt\"></span><span class=\"lx-pl-stamp\">已办</span>';\nrow.querySelector('.lx-pl-txt').textContent = item.text;\nreturn row;\n}\nfunction setState(row, state) {\nrow.classList.toggle('is-done', state === 'done');\nrow.classList.toggle('is-doing', state === 'doing');\nrow.setAttribute('aria-label', (state === 'done' ? '已完成：' : state === 'doing' ? '进行中：' : '待办：') + row.querySelector('.lx-pl-txt').textContent);\n}\nfunction renderPlan(root) {\nvar list = root.querySelector('.lx-pl-list');\nif (!list) return;\nvar items = parsePlan(readText('.lx-pl-data', root, ['data-plan']));\nvar oldMap = root.__lxRows || {};\nvar empty = root.querySelector('.lx-pl-empty');\nif (!items.length) {\nvar rs = list.querySelectorAll('.lx-pl-item');\nfor (var z = 0; z < rs.length; z++) rs[z].parentNode.removeChild(rs[z]);\nif (!empty) {\nempty = document.createElement('div');\nempty.className = 'lx-pl-empty';\nempty.textContent = '【ta 还没想好要做什么】';\nlist.appendChild(empty);\n}\nroot.querySelector('.lx-pl-count b').textContent = '0';\nroot.querySelector('.lx-pl-count span').textContent = '0';\nroot.__lxRows = {};\nreturn;\n}\nif (empty && empty.parentNode) empty.parentNode.removeChild(empty);\nvar seen = {}, keys = [];\nfor (var i = 0; i < items.length; i++) {\nvar t = items[i].text;\nseen[t] = (seen[t] || 0) + 1;\nkeys.push(t + '#' + seen[t]);\n}\nfor (var kk in oldMap) oldMap[kk].__lxTaken = false;\nvar used = {};\nfor (var j = 0; j < items.length; j++) {\nvar it = items[j];\nvar key = keys[j];\nvar row = oldMap[key];\nvar isNew = false;\nif (!row) {\nrow = makeRow(it);\nisNew = true;\n}\nrow.__lxKey = key;\nrow.__lxTaken = true;\nused[key] = row;\nsetState(row, it.state);\nvar txt = row.querySelector('.lx-pl-txt');\nif (txt.textContent !== it.text) txt.textContent = it.text;\nif (row.style.maxHeight) {\nrow.style.maxHeight = '';\nrow.style.padding = '';\nrow.style.opacity = '';\nrow.style.overflow = '';\n}\nlist.appendChild(row);\nif (isNew) {\nrow.classList.remove('is-in');\nvoid row.offsetWidth;\nrow.style.animationDelay = (j * 70) + 'ms';\nrow.classList.add('is-in');\n(function (r, d) {\nsetTimeout(function () {\nr.classList.remove('is-in');\nr.style.animationDelay = '';\n}, 700 + d);\n})(row, j * 70);\n}\n}\nfor (var k in oldMap) {\nvar old = oldMap[k];\nif (old.__lxTaken || !old.parentNode) continue;\nif (used[old.__lxKey]) continue;\nold.style.maxHeight = old.offsetHeight + 'px';\nold.style.overflow = 'hidden';\nvoid old.offsetHeight;\nold.classList.add('is-out');\nold.style.maxHeight = '0px';\nold.style.padding = '0px';\nold.style.opacity = '0';\n(function (r) {\nsetTimeout(function () {\nif (r.parentNode) r.parentNode.removeChild(r);\nsizeFlip(root);\n}, 430);\n})(old);\n}\nvar doneCount = 0;\nfor (var d = 0; d < items.length; d++) if (items[d].state === 'done') doneCount++;\nroot.querySelector('.lx-pl-count b').textContent = String(doneCount);\nroot.querySelector('.lx-pl-count span').textContent = String(items.length);\nroot.__lxRows = used;\n}\nfunction splitSentences(text) {\nvar out = [], buf = '';\nfor (var i = 0; i < text.length; i++) {\nbuf += text[i];\nif (/[。！？…；]/.test(text[i])) {\nvar next = text[i + 1];\nif (next && /[”’」』]/.test(next)) continue;\nif (/[。！？…]/.test(text[i]) && text[i] === text[i - 1]) continue;\nout.push(buf);\nbuf = '';\n}\n}\nif (buf.trim()) out.push(buf);\nreturn out.length ? out : [text];\n}\nfunction countWords(text) {\nreturn String(text || '').replace(/[\\s\\u3000]/g, '').length;\n}\nfunction parseDiary(text) {\nvar lines = String(text || '').replace(/\\r/g, '').split('\\n');\nvar date = '', sign = '', paras = [], cur = [];\nfor (var i = 0; i < lines.length; i++) {\nvar t = lines[i].replace(/^[\\s　]+|[\\s　]+$/g, '');\nif (!t) {\nif (cur.length) { paras.push(cur.join('')); cur = []; }\ncontinue;\n}\nvar m = t.match(/^(?:Date|日期)\\s*[:：]\\s*(.*)$/i);\nif (m && !date) { date = m[1]; continue; }\nvar s = t.match(/^(?:——|—|--)\\s*(.+)$/);\nif (s) { sign = s[1]; continue; }\ncur.push(t);\n}\nif (cur.length) paras.push(cur.join(''));\nreturn { date: date, sign: sign, paras: paras };\n}\nfunction renderDiary(root) {\nvar paper = root.querySelector('.lx-dy-paper');\nif (!paper) return;\nvar data = parseDiary(readText('.lx-dy-data', root, ['data-diary']));\npaper.innerHTML = '';\nvar totalText = '';\nif (!data.paras.length) {\nvar d = document.createElement('div');\nd.className = 'lx-dy-draft';\nd.textContent = '【这一天还没写下来】';\npaper.appendChild(d);\n} else {\nfor (var i = 0; i < data.paras.length; i++) {\nvar p = document.createElement('p');\np.className = 'lx-dy-p';\nvar segs = splitSentences(data.paras[i]);\nfor (var j = 0; j < segs.length; j++) {\nvar sp = document.createElement('span');\nsp.className = 'lx-dy-seg';\nsp.textContent = segs[j];\np.appendChild(sp);\n}\npaper.appendChild(p);\ntotalText += data.paras[i];\n}\n}\nvar dateEl = root.querySelector('.lx-dy-date');\nif (dateEl) {\ndateEl.textContent = data.date || '';\ndateEl.style.display = data.date ? '' : 'none';\n}\nvar signEl = root.querySelector('.lx-dy-sign');\nif (signEl) {\nsignEl.textContent = data.sign ? '—— ' + data.sign : '';\nsignEl.style.display = data.sign ? '' : 'none';\n}\nvar wordEl = root.querySelector('.lx-dy-word');\nvar n = countWords(totalText);\nif (wordEl) {\nvar short = n > 0 && n < MIN_WORDS;\nwordEl.textContent = '共 ' + n + ' 字' + (short ? ' · 略短' : '');\nwordEl.classList.toggle('is-short', short);\n}\nroot.__lxInked = false;\nif (root.querySelector('.lx-flip').classList.contains('is-flipped')) ink(root);\n}\nfunction ink(root) {\nvar segs = root.querySelectorAll('.lx-dy-seg');\nfor (var i = 0; i < segs.length; i++) {\nsegs[i].style.animation = 'none';\nvoid segs[i].offsetWidth;\nsegs[i].style.animation = '';\nsegs[i].style.animationDelay = Math.min(i * 78, 1400) + 'ms';\n}\nroot.__lxInked = true;\n}\nfunction sizeFlip(root) {\nvar flip = root.querySelector('.lx-flip');\nif (!flip) return;\nvar on = flip.classList.contains('is-flipped');\nvar face = flip.querySelector(on ? '.lx-face-back' : '.lx-face-front');\nif (!face) return;\nvar h = face.offsetHeight;\nif (h > 0) flip.style.height = h + 'px';\n}\nfunction toggleFace(root) {\nvar flip = root.querySelector('.lx-flip');\nif (!flip) return;\nvar front = flip.querySelector('.lx-face-front');\nvar back = flip.querySelector('.lx-face-back');\nvar on = !flip.classList.contains('is-flipped');\nflip.style.height = flip.classList.contains('is-flipped') ? back.offsetHeight + 'px' : front.offsetHeight + 'px';\nflip.classList.toggle('is-flipped', on);\nsizeFlip(root);\nflip.classList.remove('is-turning');\nvoid flip.offsetWidth;\nflip.classList.add('is-turning');\nclearTimeout(flip.__lxTurnT);\nflip.__lxTurnT = setTimeout(function () { flip.classList.remove('is-turning'); }, 1050);\nroot.setAttribute('aria-label', on ? '日记，点一下翻回计划' : '计划，点一下翻到日记');\nif (on) setTimeout(function () { ink(root); }, 60);\n}\nfunction render(root) {\nrenderPlan(root);\nrenderDiary(root);\nsizeFlip(root);\n}\nfunction bind(root) {\nroot.classList.toggle('is-night', root.getAttribute('data-mode') === 'night');\nif (!root.__lxWatch && window.MutationObserver) {\nvar pl = root.querySelector('.lx-pl-data');\nvar dy = root.querySelector('.lx-dy-data');\nvar q = false;\nvar ob = function () {\nif (q) return;\nq = true;\nrequestAnimationFrame(function () { q = false; apply(root); render(root); });\n};\nif (pl) { root.__lxWatchPl = new MutationObserver(ob); root.__lxWatchPl.observe(pl, { childList: true, characterData: true, subtree: true }); }\nif (dy) { root.__lxWatchDy = new MutationObserver(ob); root.__lxWatchDy.observe(dy, { childList: true, characterData: true, subtree: true }); }\nvar queued = false;\nroot.__lxAttrWatch = new MutationObserver(function () {\nif (queued) return;\nqueued = true;\nrequestAnimationFrame(function () {\nqueued = false;\nroot.classList.toggle('is-night', root.getAttribute('data-mode') === 'night');\napply(root);\nrender(root);\n});\n});\nroot.__lxAttrWatch.observe(root, { attributes: true, attributeFilter: ['data-mode', 'data-phase', 'data-phase-now', 'data-time', 'data-season', 'data-season-now', 'data-plan', 'data-diary'] });\nvar mes = root.closest ? root.closest('.mes') : null;\nif (mes) {\nvar qt = false;\nvar snap = function () {\nreturn readText('.lx-pl-data', root, []) + '\\u0001' + readText('.lx-dy-data', root, []);\n};\nroot.__lxTagRaw = snap();\nroot.__lxTagWatch = new MutationObserver(function () {\nif (qt) return;\nqt = true;\nrequestAnimationFrame(function () {\nqt = false;\nvar now = snap();\nif (now === root.__lxTagRaw) return;\nroot.__lxTagRaw = now;\napply(root);\nrender(root);\n});\n});\nroot.__lxTagWatch.observe(mes, { childList: true, characterData: true, subtree: true });\n}\n}\nif (!root.__lxRO && window.ResizeObserver) {\nvar flip = root.querySelector('.lx-flip');\nif (flip) {\nroot.__lxRO = new ResizeObserver(function () { sizeFlip(root); });\nroot.__lxRO.observe(flip.querySelector('.lx-face-front'));\nroot.__lxRO.observe(flip.querySelector('.lx-face-back'));\n}\n}\nvar flipEl = root.querySelector('.lx-flip');\nif (flipEl && !flipEl.__lxTap) {\nflipEl.__lxTap = true;\nvar dx = 0, dy2 = 0;\nflipEl.addEventListener('pointerdown', function (ev) { dx = ev.clientX; dy2 = ev.clientY; });\nflipEl.addEventListener('click', function (ev) {\nif (Math.abs(ev.clientX - dx) > 6 || Math.abs(ev.clientY - dy2) > 6) return;\nvar sel = window.getSelection && window.getSelection();\nif (sel && sel.toString().length > 1) return;\ntoggleFace(this.closest('.lx-plan'));\n});\nflipEl.addEventListener('keydown', function (ev) {\nif (ev.key !== 'Enter' && ev.key !== ' ') return;\nev.preventDefault();\ntoggleFace(this.closest('.lx-plan'));\n});\n}\n}\nfunction boot() {\nvar roots = document.querySelectorAll('.lx-plan');\nfor (var i = 0; i < roots.length; i++) {\nbind(roots[i]);\napply(roots[i]);\nrender(roots[i]);\n}\n}\nboot();\nsetTimeout(boot, 90);\nif (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);\nwindow.addEventListener('resize', function () {\nvar rs = document.querySelectorAll('.lx-plan');\nfor (var k = 0; k < rs.length; k++) sizeFlip(rs[k]);\n});\n})();\n</script>\n<script>(function () {\nvar PHASES = ['dawn', 'morning', 'noon', 'afternoon', 'dusk', 'night', 'deep'];\nvar SEASONS = ['spring', 'summer', 'autumn', 'winter'];\n(function () {\nvar ALIAS = {\n'小票': 'rc', '收据': 'rc', '账单小票': 'rc', '发票': 'rc', '消费单': 'rc',\n'票根': 'tk', '票': 'tk', '门票': 'tk', '电影票': 'tk',\n'截图': 'ph', '手机': 'ph', '聊天': 'ph', '对话截图': 'ph', '消息': 'ph',\n'登机牌': 'bp', '机票': 'bp', '航班': 'bp',\n'便签': 'nt', '便条': 'nt', '便利贴': 'nt', '纸条': 'nt', '留言': 'nt',\n'弹窗': 'dlg', '提示': 'dlg', '对话框': 'dlg', '系统提示': 'dlg',\n'外卖': 'wm', '外卖单': 'wm', '美团': 'wm', '配送': 'wm', '骑手': 'wm',\n'快递': 'kd', '快递单': 'kd', '面单': 'kd', '包裹': 'kd', '运单': 'kd', '寄件': 'kd',\n'取件码': 'qj', '取件': 'qj', '快递柜': 'qj', '柜码': 'qj',\n'车票': 'cp', '火车票': 'cp', '高铁票': 'cp', '地铁票': 'cp', '船票': 'cp', '车次': 'cp',\n'短信': 'sms', '验证码': 'sms', '通知短信': 'sms',\n'通话': 'call', '通话记录': 'call', '来电': 'call', '去电': 'call',\n'朋友圈': 'pyq', '动态': 'pyq', '九宫格': 'pyq',\n'名片': 'mp', '商务卡': 'mp',\n'卡证': 'id', '工牌': 'id', '学生证': 'id', '证件': 'id', '会员卡': 'id', '门禁卡': 'id', '工作证': 'id',\n'账单': 'bill', '工资条': 'bill', '对账单': 'bill', '明细': 'bill', '流水': 'bill',\n'罚单': 'fine', '告知单': 'fine', '处分单': 'fine', '违规单': 'fine',\n'菜单': 'menu', '价目': 'menu', '菜单牌': 'menu', '酒单': 'menu', '价目表': 'menu',\n'音乐': 'music', '播放器': 'music', '歌曲': 'music', '在听': 'music',\n'节目单': 'play', '曲目单': 'play', '演出单': 'play',\n'明信片': 'post', '信': 'post', '信纸': 'post', '信件': 'post',\n'告示': 'notice', '通知': 'notice', '公告': 'notice', '招聘': 'notice', '启事': 'notice'\n};\nvar MULTI = { '行': 1, '品': 1, '项目': 1, '明细': 1, '条目': 1, '正文': 1, '对话': 1, '行文': 1, '场次': 1, '曲目': 1, '菜': 1 };\nvar HEAD = { '款式': 1, '应用': 1, '对方': 1, '群名': 1, '对象': 1, '时间': 1, '钟点': 1, '信号': 1, '状态': 1, '输入框': 1, '占位': 1, '照片': 1, '图片': 1, '照片位置': 1 };\nfunction esc(s) {\nreturn String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')\n.replace(/>/g, '&gt;').replace(/\"/g, '&quot;');\n}\nfunction money(v) {\nv = String(v == null ? '' : v).trim();\nif (!v) return '';\nif (/^[¥￥$]/.test(v)) return v;\nif (/^[-+]?\\d+(\\.\\d+)?$/.test(v)) {\nvar n = +v;\nreturn (n < 0 ? '-¥' : '¥') + Math.abs(n).toFixed(2);\n}\nreturn v;\n}\nfunction seg(v) {\nvar a = String(v == null ? '' : v).split(/｜|\\|/), i;\nfor (i = 0; i < a.length; i++) a[i] = a[i].trim();\nreturn a;\n}\nfunction parse(lines) {\nvar kv = {}, arr = {}, seq = [], i, L, m, k, v;\nfor (i = 0; i < lines.length; i++) {\nL = String(lines[i] == null ? '' : lines[i]).replace(/^\\s+|\\s+$/g, '').replace(/^[-*·•]\\s*/, '');\nif (!L) continue;\nm = L.match(/^([^：:]{1,10})[：:]\\s*(.*)$/);\nif (!m) { seq.push({ k: '', v: L }); (arr['正文'] = arr['正文'] || []).push(L); continue; }\nk = m[1].replace(/\\s/g, ''); v = m[2].replace(/^\\s+|\\s+$/g, '');\nseq.push({ k: k, v: v });\nif (MULTI[k]) (arr[k] = arr[k] || []).push(v);\nelse if (kv[k] == null || kv[k] === '') kv[k] = v;\n}\nreturn { kv: kv, arr: arr, seq: seq };\n}\nfunction g(p) {\nfor (var i = 1; i < arguments.length; i++) {\nvar k = arguments[i];\nif (p.kv[k] != null && p.kv[k] !== '') return p.kv[k];\nif (p.arr[k] && p.arr[k].length) return p.arr[k].join(' ');\n}\nreturn '';\n}\nfunction list(p, keys) {\nfor (var i = 0; i < keys.length; i++) if (p.arr[keys[i]] && p.arr[keys[i]].length) return p.arr[keys[i]];\nreturn [];\n}\nfunction lines(p, keys) {\nvar out = [], i, o;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || keys.test(o.k)) out.push(o.v);\n}\nreturn out;\n}\nfunction rowsOf(items, cls) {\nvar out = '', i, s;\nfor (i = 0; i < items.length; i++) {\ns = seg(items[i]);\nout += '<div class=\"fc-row ' + (cls || '') + '\"><span>' + esc(s[0]) + '</span><b>' + esc(money(s[1])) + '</b></div>';\n}\nreturn out;\n}\nvar BUILD = {\nrc: function (p) {\nvar items = list(p, ['行', '品', '项目', '明细', '条目']), rows = rowsOf(items, '');\nvar tot = g(p, '合计', '实付', '总计', '金额'), totH = '', s;\nif (tot) {\ns = seg(tot);\ntotH = '<div class=\"fc-hr\"></div><div class=\"fc-total\"><span>' + esc(s[0]) + '</span><b>' + esc(money(s[1])) + '</b></div>';\n}\nvar stamp = g(p, '戳', '印章', '标记'), sub = g(p, '副行', '副标题', '地址', '柜台');\nreturn '<div class=\"fc fc-rc\">' + (stamp ? '<div class=\"fc-stamp\">' + esc(stamp) + '</div>' : '') +\n'<div class=\"fc-rc-h\">' + esc(g(p, '抬头', '店名', '标题', '名目')) + '</div>' +\n(sub ? '<div class=\"fc-rc-sub\">' + esc(sub) + '</div>' : '') +\n'<div class=\"fc-hr\"></div>' +\n(g(p, '单号', '订单号', '编号') ? '<div class=\"fc-row\"><span>订单号</span><b>' + esc(g(p, '单号', '订单号', '编号')) + '</b></div>' : '') +\n(g(p, '时间', '下单时间', '日期') ? '<div class=\"fc-row\"><span>时间</span><b>' + esc(g(p, '时间', '下单时间', '日期')) + '</b></div>' : '') +\n(rows ? '<div class=\"fc-hr\"></div>' + rows : '') + totH +\n(g(p, '脚注', '备注', '尾注', '寄语') ? '<div class=\"fc-foot\">' + esc(g(p, '脚注', '备注', '尾注', '寄语')) + '</div>' : '') +\n'</div>';\n},\ntk: function (p) {\nvar cells = '', i, v, def = [['日期', ['日期', '日']], ['时间', ['时间', '时刻', '场次']], ['座位', ['座位', '坐席']]];\nfor (i = 0; i < def.length; i++) {\nv = g(p, def[i][1][0], def[i][1][1]);\nif (v) cells += '<div><i>' + def[i][0] + '</i><b>' + esc(v) + '</b></div>';\n}\nvar no = g(p, '编号', '票号', '单号'), marks = g(p, '条形码', '码') !== '无';\nvar sub = g(p, '副行', '副标题', '场次说明', '厅');\nreturn '<div class=\"fc fc-tk\"><div class=\"fc-tk-main\">' +\n'<div class=\"fc-tk-top\"><span>' + esc(g(p, '抬头', '票头', '类型') || 'ADMIT ONE') + '</span>' +\n(no ? '<span>' + esc(no) + '</span>' : '') + '</div>' +\n'<div class=\"fc-tk-title\">' + esc(g(p, '标题', '剧目', '名目', '活动')) + '</div>' +\n(sub ? '<div class=\"fc-tk-sub\">' + esc(sub) + '</div>' : '') +\n(cells ? '<div class=\"fc-tk-grid\">' + cells + '</div>' : '') +\n(marks ? '<div class=\"fc-bars\"></div>' : '') +\n(g(p, '票面码', '底码') ? '<div class=\"fc-tk-no\">' + esc(g(p, '票面码', '底码')) + '</div>' : '') +\n'</div><div class=\"fc-tk-stub\"><span>' + esc(g(p, '存根', '副券') || '存根') + '</span></div></div>';\n},\nph: function (p) {\nvar out = '', i, o, s, side, bubN = 0, placed = false;\nvar photo = g(p, '照片', '图片');\nvar photoH = photo ? '<div class=\"fc-photo\"><span>' + esc(photo) + '</span></div>' : '';\nvar pos = parseInt(g(p, '照片位置'), 10);\nif (isNaN(pos)) pos = 1;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || o.k === '正文' || o.k === '行文' || o.k === '对话') {\nif (!o.k) { out += '<div class=\"fc-bub l\">' + esc(o.v) + '</div>'; bubN++; }\nelse {\ns = seg(o.v);\nif (s.length > 1 && /^(左|右|我|你|他|她|对方|系统|时间)$/.test(s[0])) {\nif (/^(系统|时间)$/.test(s[0])) out += '<div class=\"fc-ph-time\">' + esc(s.slice(1).join('｜')) + '</div>';\nelse { side = /^(右|我|他)$/.test(s[0]) ? 'r' : 'l'; out += '<div class=\"fc-bub ' + side + '\">' + esc(s.slice(1).join('｜')) + '</div>'; bubN++; }\n} else { out += '<div class=\"fc-bub l\">' + esc(o.v) + '</div>'; bubN++; }\n}\n} else if (HEAD[o.k]) continue;\nelse if (/^(右|我|他)$/.test(o.k)) { out += '<div class=\"fc-bub r\">' + esc(o.v) + '</div>'; bubN++; }\nelse if (/^(左|你|她|对方)$/.test(o.k)) { out += '<div class=\"fc-bub l\">' + esc(o.v) + '</div>'; bubN++; }\nelse if (/^(系统|时间轴|分隔)$/.test(o.k)) out += '<div class=\"fc-ph-time\">' + esc(o.v) + '</div>';\nif (bubN === pos && photoH && !placed) { out += photoH; placed = true; }\n}\nif (photoH && !placed) out = photoH + out;\nreturn '<div class=\"fc fc-ph\">' +\n'<div class=\"fc-ph-bar\"><span>' + esc(g(p, '时间', '钟点') || '11:21') + '</span><span>' + esc(g(p, '信号', '状态') || '5G') + '</span></div>' +\n'<div class=\"fc-ph-head\"><span>‹ ' + esc(g(p, '应用', '对方', '群名', '对象') || '消息') + '</span><span>⋯</span></div>' +\n'<div class=\"fc-ph-body\">' + out + '</div>' +\n'<div class=\"fc-ph-input\">' + esc(g(p, '输入框', '占位') || '发消息') + '</div></div>';\n},\nbp: function (p) {\nvar f = seg(g(p, '出发', '起点') || ' '), a = seg(g(p, '到达', '终点') || ' ');\nvar cells = '', i, v, def = [['航班', ['航班', '班次']], ['登机', ['登机', '登机时间']], ['登机口', ['登机口', '口']], ['日期', ['日期', '日']]];\nfor (i = 0; i < def.length; i++) {\nv = g(p, def[i][1][0], def[i][1][1]);\nif (v) cells += '<div><i>' + def[i][0] + '</i><b>' + esc(v) + '</b></div>';\n}\nreturn '<div class=\"fc fc-bp\">' +\n'<div class=\"fc-bp-head\"><span>' + esc(g(p, '抬头', '票头') || 'BOARDING PASS') + '</span><span>' + esc(g(p, '舱位', '等级') || '经济舱') + '</span></div>' +\n'<div class=\"fc-bp-code\"><div><b>' + esc(f[0] || '—') + '</b><i>' + esc(f[1] || '') + '</i></div>' +\n'<span>→</span><div><b>' + esc(a[0] || '—') + '</b><i>' + esc(a[1] || '') + '</i></div>' +\n'<div class=\"fc-bp-seat\">座位 ' + esc(g(p, '座位') || '—') + '</div></div>' +\n(cells ? '<div class=\"fc-bp-grid\">' + cells + '</div>' : '') +\n'<div class=\"fc-bars is-dark\"></div>' +\n(g(p, '备注', '脚注', '序号') ? '<div class=\"fc-bp-note\">' + esc(g(p, '备注', '脚注', '序号')) + '</div>' : '') +\n'</div>';\n},\nnt: function (p) {\nvar body = '', i, o;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || /^(正文|条目|行|行文)$/.test(o.k)) body += '<p>' + esc(o.v) + '</p>';\n}\nreturn '<div class=\"fc fc-nt\">' +\n(g(p, '标题', '头') ? '<div class=\"fc-nt-title\">' + esc(g(p, '标题', '头')) + '</div>' : '') + body +\n(g(p, '署名', '落款') ? '<div class=\"fc-nt-sign\">' + esc(g(p, '署名', '落款')) + '</div>' : '') + '</div>';\n},\ndlg: function (p) {\nvar body = '', i, o;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || /^(正文|条目|说明|行)$/.test(o.k)) body += '<p>' + esc(o.v) + '</p>';\n}\nvar b = seg(g(p, '按钮', '操作') || '取消｜确定');\nreturn '<div class=\"fc fc-dlg\">' +\n'<div class=\"fc-dlg-ico\">' + esc(g(p, '图标', '符') || '!') + '</div>' +\n'<div class=\"fc-dlg-title\">' + esc(g(p, '标题', '名目')) + '</div>' + body +\n'<div class=\"fc-dlg-btns\"><span>' + esc(b[0]) + '</span><b>' + esc(b[1] || '确定') + '</b></div></div>';\n},\nwm: function (p) {\nvar items = list(p, ['行', '品', '项目', '明细']), rows = rowsOf(items, '');\nvar tot = seg(g(p, '合计', '实付', '总计') || '');\nvar rider = g(p, '骑手', '配送员', '名字');\nreturn '<div class=\"fc fc-wm\">' +\n'<div class=\"fc-wm-head\"><span>' + esc(g(p, '抬头', '平台') || '外卖') + '</span><span>' + esc(g(p, '状态', '进度') || '配送中') + '</span></div>' +\n'<div class=\"fc-wm-body\">' +\n'<div class=\"fc-wm-rider\"><div class=\"fc-wm-ava\">骑</div><div><b>' + esc(rider || '骑手') + '</b>' +\n(g(p, '骑手备注', '备注', '留言') ? '<i>' + esc(g(p, '骑手备注', '备注', '留言')) + '</i>' : '') + '</div>' +\n'<div class=\"fc-wm-eta\">预计送达<b>' + esc(g(p, '送达', '预计送达', '时间') || '—') + '</b></div></div>' +\n(rows ? rows : '') +\n(tot[0] ? '<div class=\"fc-hr\"></div><div class=\"fc-total\"><span>' + esc(tot[0]) + '</span><b>' + esc(money(tot[1])) + '</b></div>' : '') +\n(g(p, '地址', '送达至') ? '<div class=\"fc-foot\">' + esc(g(p, '地址', '送达至')) + '</div>' : '') +\n'</div></div>';\n},\nkd: function (p) {\nvar from = seg(g(p, '寄件', '寄件人') || ' '), to = seg(g(p, '收件', '收件人') || ' ');\nreturn '<div class=\"fc fc-kd\">' +\n'<div class=\"fc-kd-head\"><span>' + esc(g(p, '抬头', '快递公司') || '快递') + '</span><span>' + esc(g(p, '单号', '运单号') || '') + '</span></div>' +\n'<div class=\"fc-kd-zone\"><div class=\"fc-kd-tag\">收</div><div class=\"fc-kd-big\">' + esc(to[0] || '') + '　' + esc(to[1] || '') + '</div>' +\n(g(p, '收件地址', '地址') ? '<div class=\"fc-kd-addr\">' + esc(g(p, '收件地址', '地址')) + '</div>' : '') + '</div>' +\n'<div class=\"fc-kd-zone\"><div class=\"fc-kd-tag\">寄</div><div class=\"fc-kd-big\">' + esc(from[0] || '') + '　' + esc(from[1] || '') + '</div>' +\n(g(p, '寄件地址') ? '<div class=\"fc-kd-addr\">' + esc(g(p, '寄件地址')) + '</div>' : '') + '</div>' +\n'<div class=\"fc-kd-bars\"></div>' +\n'<div class=\"fc-kd-no\">' + esc(g(p, '单号', '运单号') || '') + (g(p, '物品') ? ' · ' + esc(g(p, '物品')) : '') + (g(p, '备注', '提示') ? ' · ' + esc(g(p, '备注', '提示')) : '') + '</div></div>';\n},\nqj: function (p) {\nvar out = '';\nvar hasSite = !!(g(p, '驿站', '站点'));\nvar defs = [['柜位', ['柜号', '柜位']], [hasSite ? '地址' : '驿站', hasSite ? ['地址', '位置'] : ['驿站', '站点']], ['时间', ['时间', '入库时间']]];\nfor (var i = 0; i < defs.length; i++) {\nvar v = g(p, defs[i][1][0], defs[i][1][1]);\nif (v) out += '<div class=\"fc-qj-row\"><span>' + defs[i][0] + '</span><b>' + esc(v) + '</b></div>';\n}\nreturn '<div class=\"fc fc-qj\">' +\n'<div class=\"fc-qj-tag\">' + esc(g(p, '抬头', '标签') || '取件码') + '</div>' +\n'<div class=\"fc-qj-code\">' + esc(g(p, '码', '取件码', '编号')) + '</div>' +\n'<div class=\"fc-qj-sub\">' + esc(g(p, '驿站', '站点', '地址') || '') + '</div>' +\n(out ? '<div class=\"fc-qj-hr\"></div>' + out : '') +\n(g(p, '备注', '提示') ? '<div class=\"fc-qj-hr\"></div><div class=\"fc-qj-row\"><span>' + esc(g(p, '备注', '提示')) + '</span></div>' : '') +\n'</div>';\n},\ncp: function (p) {\nvar cells = '', i, v, def = [['车次', ['车次', '班次']], ['日期', ['日期', '日']], ['开点', ['开点', '时间']], ['座位', ['座位', '铺位']], ['席别', ['席别', '舱位']]];\nfor (i = 0; i < def.length; i++) {\nv = g(p, def[i][1][0], def[i][1][1]);\nif (v) cells += '<div><i>' + def[i][0] + '</i><b>' + esc(v) + '</b></div>';\n}\nreturn '<div class=\"fc fc-cp\">' +\n'<div class=\"fc-cp-head\">' + esc(g(p, '抬头', '票头') || '中国铁路') + '　' + esc(g(p, '席别', '舱位') || '') + '</div>' +\n'<div class=\"fc-cp-main\"><b>' + esc(g(p, '出发', '起点') || '—') + '</b><span></span><b>' + esc(g(p, '到达', '终点') || '—') + '</b></div>' +\n(cells ? '<div class=\"fc-cp-grid\">' + cells + '</div>' : '') +\n'<div class=\"fc-cp-foot\"><span>' + esc(g(p, '票价') ? '¥' + g(p, '票价') : '') + '</span><span>' + esc(g(p, '票号', '检票口') || '') + '</span></div></div>';\n},\nsms: function (p) {\nvar body = '', i, o;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || /^(正文|内容|条目|行)$/.test(o.k)) body += '<p>' + esc(o.v) + '</p>';\n}\nreturn '<div class=\"fc fc-sms\">' +\n'<div class=\"fc-sms-head\"><span>' + esc(g(p, '号码', '发件人') || '') + '</span><span>' + esc(g(p, '时间', '日期') || '') + '</span></div>' +\n(g(p, '名字', '抬头', '标题') ? '<div class=\"fc-sms-name\">' + esc(g(p, '名字', '抬头', '标题')) + '</div>' : '') +\n'<div class=\"fc-sms-card\">' + body + '</div></div>';\n},\ncall: function (p) {\nvar items = list(p, ['行', '记录', '条目', '明细']), out = '', i, s, kind, cls, ico;\nfor (i = 0; i < items.length; i++) {\ns = seg(items[i]);\nkind = s[2] || s[3] || '';\ncls = /未接|拒接|miss/i.test(s.join(' ')) ? 'miss' : '';\nico = cls ? '✕' : '↗';\nout += '<div class=\"fc-call-row ' + cls + '\"><span class=\"fc-call-ico\">' + ico + '</span><b>' + esc(s[1] || s[0]) + '</b>' +\n'<i>' + esc((s[2] || '') + (s[3] ? ' · ' + s[3] : '')) + '</i></div>';\n}\nreturn '<div class=\"fc fc-call\">' +\n'<div class=\"fc-call-head\"><span>' + esc(g(p, '抬头', '标题') || '通话记录') + '</span><span>' + esc(g(p, '日期', '时间') || '') + '</span></div>' +\nout + '</div>';\n},\npyq: function (p) {\nvar text = g(p, '正文', '文案', '文字');\nvar n = parseInt(g(p, '图', '图片数'), 10);\nif (isNaN(n)) n = g(p, '图') ? 3 : 0;\nvar tiles = '', i;\nfor (i = 0; i < Math.min(n, 9); i++) tiles += '<div class=\"fc-pyq-tile\"><span>图</span></div>';\nreturn '<div class=\"fc fc-pyq\">' +\n'<div class=\"fc-pyq-head\"><div class=\"fc-pyq-ava\">' + esc(g(p, '字母', '头像') || '·') + '</div><b>' + esc(g(p, '名字', '发布者', '抬头') || '') + '</b><i>' + esc(g(p, '时间') || '') + '</i></div>' +\n(text ? '<div class=\"fc-pyq-text\">' + esc(text) + '</div>' : '') +\n(tiles ? '<div class=\"fc-pyq-grid\">' + tiles + '</div>' : '') +\n'<div class=\"fc-pyq-foot\"><span>' + esc(g(p, '赞', '点赞') || '') + '</span><b>' + esc(g(p, '评论') || '') + '</b></div></div>';\n},\nmp: function (p) {\nvar linesH = '', def = [['电话', ['电话', '手机']], ['邮箱', ['邮箱', '邮件']], ['地址', ['地址', '地点']]];\nfor (var i = 0; i < def.length; i++) {\nvar v = g(p, def[i][1][0], def[i][1][1]);\nif (v) linesH += esc(v) + '<br>';\n}\nreturn '<div class=\"fc fc-mp\">' +\n'<div class=\"fc-mp-name\">' + esc(g(p, '名字', '姓名', '抬头')) + '</div>' +\n(g(p, '职位', '职务') ? '<div class=\"fc-mp-job\">' + esc(g(p, '职位', '职务')) + '</div>' : '') +\n(g(p, '公司', '单位') ? '<div class=\"fc-mp-org\">' + esc(g(p, '公司', '单位')) + '</div>' : '') +\n'<div class=\"fc-mp-hr\"></div>' +\n'<div class=\"fc-mp-line\">' + linesH + '</div></div>';\n},\nid: function (p) {\nreturn '<div class=\"fc fc-id\">' +\n'<div class=\"fc-id-photo\">' + esc(g(p, '照片', '图') || '照片') + '</div>' +\n'<div class=\"fc-id-main\">' +\n(g(p, '单位', '公司', '学校') ? '<div class=\"fc-id-org\">' + esc(g(p, '单位', '公司', '学校')) + '</div>' : '') +\n'<div class=\"fc-id-name\">' + esc(g(p, '名字', '姓名', '抬头')) + '</div>' +\n'<div class=\"fc-id-meta\">' + esc([g(p, '编号', '工号', '学号'), g(p, '职位', '部门'), g(p, '有效期')].filter(function (x) { return x; }).join(' · ')) + '</div>' +\n'<div class=\"fc-id-bars\"></div></div></div>';\n},\nbill: function (p) {\nvar items = list(p, ['行', '项目', '明细', '条目']), rows = '', i, s, cls;\nfor (i = 0; i < items.length; i++) {\ns = seg(items[i]);\ncls = /^-/.test(s[1] || '') ? 'neg' : (/^\\+/.test(s[1] || '') ? 'pos' : '');\nrows += '<div class=\"fc-row\"><span>' + esc(s[0]) + '</span><b class=\"' + cls + '\">' + esc(money(s[1])) + '</b></div>';\n}\nvar tot = seg(g(p, '合计', '小计', '总计', '实发') || '');\nreturn '<div class=\"fc fc-bill\">' +\n'<div class=\"fc-bill-h\">' + esc(g(p, '抬头', '标题', '名目') || '账单') + '</div>' +\n(g(p, '副行', '周期', '时间') ? '<div class=\"fc-bill-sub\">' + esc(g(p, '副行', '周期', '时间')) + '</div>' : '') +\n'<div class=\"fc-hr\"></div>' + rows +\n(tot[0] ? '<div class=\"fc-hr\"></div><div class=\"fc-total\"><span>' + esc(tot[0]) + '</span><b>' + esc(money(tot[1])) + '</b></div>' : '') +\n(g(p, '脚注', '备注') ? '<div class=\"fc-foot\">' + esc(g(p, '脚注', '备注')) + '</div>' : '') + '</div>';\n},\nfine: function (p) {\nvar body = lines(p, /^(正文|条目|事由|行|内容)$/).map(function (x) { return esc(x); }).join('<br>');\nreturn '<div class=\"fc fc-fine\">' +\n'<div class=\"fc-fine-h\">' + esc(g(p, '抬头', '标题') || '违规告知单') + '</div>' +\n(g(p, '编号', '单号') ? '<div class=\"fc-fine-sub\">' + esc(g(p, '编号', '单号')) + '</div>' : '') +\n(body ? '<div class=\"fc-fine-body\">' + body + '</div>' : '') +\n'<div class=\"fc-fine-amt\"><span>' + esc(g(p, '金额标签') || '罚款') + '</span><b>' + esc(money(g(p, '金额', '罚款'))) + '</b></div>' +\n(g(p, '日期', '落款') ? '<div class=\"fc-foot\">' + esc(g(p, '日期', '落款')) + '</div>' : '') +\n(g(p, '印章', '戳') ? '<div class=\"fc-fine-stamp\">' + esc(g(p, '印章', '戳')) + '</div>' : '') + '</div>';\n},\nmenu: function (p) {\nvar items = list(p, ['行', '菜', '项目', '品', '条目']), out = '', i, s, hit, name;\nfor (i = 0; i < items.length; i++) {\ns = seg(items[i]);\nname = s[0];\nhit = /^(★|招牌|推荐)/.test(name);\nout += '<div class=\"fc-menu-item\"><span class=\"' + (hit ? 'hit' : '') + '\">' + esc(name) + '</span><em></em><b>' + esc(money(s[1])) + '</b></div>';\n}\nreturn '<div class=\"fc fc-menu\">' +\n'<div class=\"fc-menu-h\">' + esc(g(p, '抬头', '店名', '标题')) + '</div>' +\n(g(p, '副行', '副标题') ? '<div class=\"fc-menu-sub\">' + esc(g(p, '副行', '副标题')) + '</div>' : '') +\n'<div class=\"fc-menu-list\">' + out + '</div>' +\n(g(p, '备注', '脚注') ? '<div class=\"fc-menu-notes\">' + esc(g(p, '备注', '脚注')) + '</div>' : '') + '</div>';\n},\nmusic: function (p) {\nvar cur = g(p, '进度', '当前'), total = g(p, '总长', '时长'), pct = 0;\nif (cur && !total) { var ps = seg(cur); if (ps.length > 1) { cur = ps[0]; total = ps[1]; } }\nif (cur && total) {\nvar a = cur.split(':'), b = total.split(':');\nvar x = (+a[0]) * 60 + (+a[1] || 0), y = (+b[0]) * 60 + (+b[1] || 0);\nif (y > 0) pct = Math.max(2, Math.min(100, Math.round(x / y * 100)));\n}\nreturn '<div class=\"fc fc-music\">' +\n'<div class=\"fc-music-top\"><span>' + esc(g(p, '状态', '标签') || '正在播放') + '</span><span>' + esc(g(p, '专辑', '来源') || '') + '</span></div>' +\n'<div class=\"fc-music-main\"><div class=\"fc-music-cover\">' + esc(g(p, '符', '图标') || '♪') + '</div>' +\n'<div><div class=\"fc-music-name\">' + esc(g(p, '歌名', '标题', '名字')) + '</div>' +\n'<div class=\"fc-music-singer\">' + esc(g(p, '歌手', '演唱', '艺人')) + '</div></div></div>' +\n'<div class=\"fc-music-bar\"><i style=\"width:' + pct + '%\"></i></div>' +\n'<div class=\"fc-music-time\"><span>' + esc(cur || '') + '</span><span>' + esc(total || '') + '</span></div></div>';\n},\nplay: function (p) {\nvar items = list(p, ['场次', '曲目', '行', '条目', '项目']), out = '', i, s;\nfor (i = 0; i < items.length; i++) {\ns = seg(items[i]);\nout += '<div class=\"fc-play-row\"><i>' + esc(s[0]) + '</i><span>' + esc(s[1] || '') + '</span></div>';\n}\nreturn '<div class=\"fc fc-play\">' +\n'<div class=\"fc-play-h\">' + esc(g(p, '标题', '抬头', '剧名')) + '</div>' +\n'<div class=\"fc-play-sub\">' + esc(g(p, '副行', '副标题') || 'PROGRAMME') + '</div>' +\n'<div class=\"fc-play-list\">' + out + '</div>' +\n(g(p, '地点', '场地', '脚注') ? '<div class=\"fc-play-foot\">' + esc(g(p, '地点', '场地', '脚注')) + (g(p, '时间') ? ' · ' + esc(g(p, '时间')) : '') + '</div>' : '') + '</div>';\n},\npost: function (p) {\nvar body = '', i, o;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || /^(正文|内容|行|条目)$/.test(o.k)) body += '<p>' + esc(o.v) + '</p>';\n}\nreturn '<div class=\"fc fc-post\">' +\n(g(p, '邮戳', '邮票') ? '<div class=\"fc-post-stamp\">' + esc(g(p, '邮戳', '邮票')) + '</div>' : '') +\n(g(p, '地名', '地点', '抬头') ? '<div class=\"fc-post-place\">' + esc(g(p, '地名', '地点', '抬头')) + '</div>' : '') +\nbody +\n(g(p, '署名', '落款', '写的人') ? '<div class=\"fc-post-sign\">' + esc(g(p, '署名', '落款', '写的人')) + '</div>' : '') + '</div>';\n},\nnotice: function (p) {\nvar body = '', i, o;\nfor (i = 0; i < p.seq.length; i++) {\no = p.seq[i];\nif (!o.k || /^(正文|内容|条目|行|说明)$/.test(o.k)) body += '<p>' + esc(o.v) + '</p>';\n}\nreturn '<div class=\"fc fc-notice\">' +\n'<div class=\"fc-notice-h\">' + esc(g(p, '标题', '抬头')) + '</div>' +\n'<div class=\"fc-notice-hr\"></div>' + body +\n'<div class=\"fc-notice-foot\"><span>' + esc(g(p, '落款', '单位', '署名') || '') + '</span><span>' + esc(g(p, '日期', '时间') || '') + '</span></div></div>';\n}\n};\nwindow.lxFreeCard = function (word, linesArr) {\nvar k = String(word || '').replace(/[（(].*?[)）]/g, '').replace(/[^\\u4e00-\\u9fa5A-Za-z]/g, '').trim();\nvar style = ALIAS[k];\nif (!style) return '';\ntry { return BUILD[style](parse(linesArr || [])); } catch (e) { return ''; }\n};\n})();\nfunction setTone(root) {\nvar tone = (root.getAttribute('data-tone') || '').trim();\nvar se = (root.getAttribute('data-season-now') || root.getAttribute('data-season') || '').trim();\nif (!tone) tone = root.getAttribute('data-phase-now') || root.getAttribute('data-phase') || '';\nif (!tone) tone = root.__lxTone || 'noon';\nroot.__lxTone = tone;\nfor (var i = 0; i < PHASES.length; i++) root.classList.remove('is-' + PHASES[i]);\nfor (var j = 0; j < SEASONS.length; j++) root.classList.remove('is-' + SEASONS[j]);\nif (PHASES.indexOf(tone) !== -1) root.classList.add('is-' + tone);\nif (SEASONS.indexOf(se) !== -1) root.classList.add('is-' + se);\n}\nfunction boot() {\nvar roots = document.querySelectorAll('.lx-free');\nfor (var i = 0; i < roots.length; i++) {\nvar root = roots[i];\nsetTone(root);\nif (!root.__attrWatch && window.MutationObserver) {\nroot.__attrWatch = new MutationObserver(function () { setTone(root); });\nroot.__attrWatch.observe(root, {\nattributes: true,\nattributeFilter: ['data-tone', 'data-skin', 'data-phase-now', 'data-phase', 'data-season-now', 'data-season']\n});\n}\n}\n}\nboot();\nsetTimeout(boot, 120);\nif (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);\n})();\n</script>\n<script>(function () {\nvar APPS = [\n{ key: 'msg', name: '消息', label: '消息' },\n{ key: 'call', name: '通话', label: '通话' },\n{ key: 'note', name: '备忘', label: '备忘' },\n{ key: 'album', name: '相册', label: '相册' },\n{ key: 'place', name: '足迹', label: '足迹' },\n{ key: 'bill', name: '记录', label: '记录' },\n{ key: 'web', name: '浏览', label: '浏览' }\n];\nvar KEYS = { '消息': 'msg', '聊天': 'msg', 'msg': 'msg',\n'通话': 'call', '电话': 'call', 'call': 'call',\n'备忘': 'note', '备忘录': 'note', 'note': 'note',\n'相册': 'album', '照片': 'album', 'album': 'album',\n'足迹': 'place', '地图': 'place', 'place': 'place',\n'书摘': 'book', 'book': 'book',\n'记录': 'bill', '账单': 'bill', 'bill': 'bill',\n'浏览': 'web', '搜索': 'web', '搜索记录': 'web', '上网': 'web', 'web': 'web' };\nvar TILE = ['linear-gradient(150deg,#cfe4dc,#a9cfbf)', 'linear-gradient(150deg,#e8d5d1,#cfaeab)',\n'linear-gradient(150deg,#d6dcea,#adb6ce)', 'linear-gradient(150deg,#e5dcc6,#cdbf9f)',\n'linear-gradient(150deg,#d8d2e2,#b9afc9)', 'linear-gradient(150deg,#cfe0e6,#a8c3cc)'];\nfunction splitLine(line) {\nreturn line.split(/[｜|]/).map(function (x) { return x.trim(); });\n}\nfunction phoneRaw(root) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (mes) {\nvar t = mes.querySelector('char_phone, phone');\nif (t && String(t.textContent || '').replace(/\\s/g, '')) return String(t.textContent || '');\n/* 兜底要把整楼 HTML 序列化一遍，很贵；先看纯文本里有没有这个标签名，没有就直接跳过 */\nvar plain = String(mes.textContent || '');\nif (plain.indexOf('char_phone') >= 0 || plain.indexOf('<phone') >= 0) {\nvar html = mes.innerHTML || '';\nvar m = html.match(/<char_phone[^>]*>([\\s\\S]*?)<\\/char_phone>/i)\n|| html.match(/<phone[^>]*>([\\s\\S]*?)<\\/phone>/i);\nif (m && m[1] && m[1].replace(/\\s/g, '')) return m[1];\n}\n}\nvar box = root.querySelector('.lx-ph-data');\nreturn box ? String(box.textContent || '') : '';\n}\nfunction parse(root, rawIn) {\nvar raw = rawIn == null ? phoneRaw(root) : rawIn;\nvar out = { msg: [], call: [], note: [], album: [], place: [], bill: [], web: [], book: [] };\nvar cur = null;\nraw.split(/\\r?\\n/).forEach(function (line) {\nvar t = line.replace(/^[\\s　]+|[\\s　]+$/g, '');\nvar m = t.match(/^[\\[［【]([^\\]］】]+)[\\]］】]\\s*([\\s\\S]*)$/);\nif (m) {\nvar k = KEYS[m[1].trim()];\nif (k) { cur = k; var rest = m[2].trim(); if (rest) out[cur].push(rest); return; }\n}\nif (!cur || !t) return;\nout[cur].push(t);\n});\nreturn out;\n}\nfunction dataFor(root) {\nvar raw = phoneRaw(root);\nvar sig = raw.length + '|' + raw.slice(0, 24) + '|' + raw.slice(-24);\nif (root.__lxDataSig === sig && root.__lxData) return root.__lxData;\nroot.__lxDataSig = sig;\nroot.__lxData = parse(root, raw);\nreturn root.__lxData;\n}\nfunction el(tag, cls, text) {\nvar n = document.createElement(tag);\nif (cls) n.className = cls;\nif (text != null) n.textContent = text;\nreturn n;\n}\nfunction initial(name) {\nvar s = String(name || '').replace(/【|】/g, '').trim();\nreturn s ? s.slice(0, 1) : '·';\n}\nfunction renderMsg(host, rows) {\nrows.forEach(function (line, i) {\nvar c = splitLine(line);\nvar unread = /未读|unread/i.test(c[3] || '') || /未读/.test(line);\nvar group = /群/.test(c[3] || '');\nvar r = el('div', 'ph-row is-tap' + (unread ? ' is-unread' : ''));\nr.__key = 'msg';\nr.__c = { name: plain(c[0]) || '', text: plain(c[1]) || '', time: c[2] || '', unread: unread, group: group,\nthread: c.slice(4), members: (c[3] || '').replace(/^群\\s*[·•\\-]?\\s*/, ''), tail: '' };\nvar ava;\nif (group) {\nava = el('span', 'ph-ava is-group');\nfor (var q = 0; q < 4; q++) ava.appendChild(el('i'));\n} else {\nava = el('span', 'ph-ava' + (i % 4 ? ' is-' + ((i % 4) + 1) : ''), initial(plain(c[0])));\n}\nvar main = el('span', 'ph-main');\nmain.appendChild(el('b', '', plain(c[0]) || ''));\nmain.appendChild(el('i', '', c[1] || '【一句话】'));\nvar side = el('span', 'ph-side');\nside.appendChild(el('time', '', c[2] || ''));\nif (unread) side.appendChild(el('em', 'ph-dot'));\nr.appendChild(ava); r.appendChild(main); r.appendChild(side);\nr.appendChild(el('span', 'ph-chev', '›'));\nhost.appendChild(r);\n});\n}\nfunction renderCall(host, rows) {\nrows.forEach(function (line) {\nvar c = splitLine(line);\nvar kind = /未接|miss/.test(c[1] || '') ? 'miss' : (/接听|in|来电/.test(c[1] || '') ? 'in' : 'out');\nvar sym = kind === 'miss' ? '!' : (kind === 'in' ? '↙' : '↗');\nvar r = el('div', 'ph-call is-tap');\nr.__key = 'call';\nr.__c = { name: plain(c[0]) || '', kind: kind, len: c[2] || '', nth: c[3] || '', said: c[4] || '' };\nr.appendChild(el('span', 'ph-dir ' + kind, sym));\nr.appendChild(el('b', '', plain(c[0]) || ''));\nr.appendChild(el('span', '', (kind === 'miss' ? '未接 · ' : '') + (c[2] || '')));\nr.appendChild(el('span', 'ph-chev', '›'));\nhost.appendChild(r);\n});\n}\nfunction renderNote(host, rows) {\nvar title = '', date = '', body = [], where = '';\nrows.forEach(function (line) {\nvar t = line.replace(/^#+\\s*/, '');\nif (/^#/.test(line)) { title = t; return; }\nif (!title) { title = t; return; }\nif (/^(写在|记在|存到)[:：]/.test(t)) { where = t.replace(/^(写在|记在|存到)[:：]\\s*/, ''); return; }\nif (/^【[^】]*日期[^】]*】$|^\\d{4}[./-]\\d{1,2}[./-]\\d{1,2}$|^【[^】]{0,12}】$/.test(t) && body.length > 0) { date = t; return; }\nbody.push(t);\n});\nif (!body.length) body = ['【备忘的正文】'];\nvar card = el('div', 'ph-note is-tap');\ncard.__key = 'note';\ncard.__c = { title: title || '【这一条叫什么】', body: body, date: date, where: where };\ncard.appendChild(el('h4', '', title || '【这一条叫什么】'));\nbody.forEach(function (p) { card.appendChild(el('p', '', p)); });\nif (date) card.appendChild(el('time', '', date));\nhost.appendChild(card);\n}\nfunction renderAlbum(host, rows) {\nvar caps = rows.length ? rows : ['【某一天的日期】', '【另一天】', '【某一天】', '【某一天】', '【某一天】', '【某一天】'];\nvar grid = el('div', 'ph-album');\ncaps.slice(0, 12).forEach(function (cap, i) {\nvar tile = el('div', 'ph-tile is-tap');\ntile.__key = 'album';\nvar capParts = splitLine(cap);\ntile.__c = { date: (capParts[0] || '').replace(/[｜|].*/, ''), what: capParts[1] || '', why: capParts[2] || '', tone: TILE[i % TILE.length] };\nvar bg = el('i');\nbg.style.background = TILE[i % TILE.length];\ntile.appendChild(bg);\ntile.appendChild(el('span', '', cap.replace(/[｜|].*/, '')));\ngrid.appendChild(tile);\n});\nhost.appendChild(grid);\nvar foot = el('div', 'ph-album-foot');\nfoot.textContent = '【共 ' + caps.length + ' 张 · 最近一张 ' + (caps[0] || '').replace(/[｜|].*/, '') + '】';\nhost.appendChild(foot);\n}\nfunction mapNode() {\nvar map = el('div', 'ph-map');\nmap.innerHTML = '<svg viewBox=\"0 0 240 110\" preserveAspectRatio=\"none\">' +\n'<rect width=\"240\" height=\"110\" fill=\"rgba(127,200,182,.05)\"/>' +\n'<path d=\"M0 34 L240 26\" stroke=\"rgba(120,130,150,.16)\" stroke-width=\"1\"/>' +\n'<path d=\"M0 78 L240 88\" stroke=\"rgba(120,130,150,.16)\" stroke-width=\"1\"/>' +\n'<path d=\"M76 0 L70 110\" stroke=\"rgba(120,130,150,.16)\" stroke-width=\"1\"/>' +\n'<path d=\"M168 0 L174 110\" stroke=\"rgba(120,130,150,.16)\" stroke-width=\"1\"/>' +\n'<path d=\"M44 84 C 86 66, 104 46, 132 52 S 186 34, 206 40\" fill=\"none\" stroke=\"rgba(127,200,182,.75)\" stroke-width=\"1.6\" stroke-dasharray=\"4 4\"/>' +\n'<circle cx=\"44\" cy=\"84\" r=\"4.5\" fill=\"#7fc8b6\"/><circle cx=\"44\" cy=\"84\" r=\"8\" fill=\"rgba(127,200,182,.2)\"/>' +\n'<circle cx=\"132\" cy=\"52\" r=\"3.2\" fill=\"#7fc8b6\" opacity=\".8\"/>' +\n'<circle cx=\"206\" cy=\"40\" r=\"4.5\" fill=\"#d98f8f\"/><circle cx=\"206\" cy=\"40\" r=\"8.5\" fill=\"rgba(217,143,143,.16)\"/>' +\n'</svg>';\nreturn map;\n}\nfunction renderPlace(host, rows) {\nhost.appendChild(mapNode());\nrows.forEach(function (line) {\nvar c = splitLine(line);\nvar r = el('div', 'ph-place is-tap');\nr.__key = 'place';\nr.__c = { name: plain(c[0]) || '', time: c[1] || '',\nspan: (c[2] || '').replace(/^待了\\s*/, ''),\nwith: (c[3] || '').replace(/^和谁\\s*/, ''),\nsaid: (c[4] || '').replace(/^[\"“「]|[\"”」]$/g, '') };\nr.appendChild(el('span', 'ph-pin'));\nr.appendChild(el('b', '', plain(c[0]) || ''));\nr.appendChild(el('span', '', c[1] || ''));\nr.appendChild(el('span', 'ph-chev', '›'));\nhost.appendChild(r);\n});\n}\nfunction renderBill(host, rows) {\nrows.forEach(function (line) {\nvar c = splitLine(line);\nvar odd = /!|！/.test(c[3] || '');\nvar amount = (c[1] || '');\nvar r = el('div', 'ph-bill is-tap' + (odd ? ' is-odd' : ''));\nr.__key = 'bill';\nvar how = /^[!！]$/.test(c[3] || '') ? '' : (c[3] || '');\nvar why = /^(为什么买|为什么花|为什么|因为|原因)[:：]\\s*/.test(c[4] || '')\n? String(c[4]).replace(/^(为什么买|为什么花|为什么|因为|原因)[:：]\\s*/, '')\n: (/扫码|现金|银行卡|信用卡|微信|支付宝|花呗|转账|付款|刷卡/.test(c[4] || '') ? '' : (c[4] || ''));\nif (!how && why) { how = c[4]; why = ''; }\nvar note = c[5] || (/^[!！]$/.test(c[3] || '') ? (c[4] || '') : '');\nif (note === why) note = '';\nr.__c = { name: plain(c[0]) || '', amount: amount, time: c[2] || '', odd: odd,\nhow: how, why: plain(why), note: note };\nr.appendChild(el('b', '', plain(c[0]) || ''));\nvar em = el('em', amount.charAt(0) === '+' ? 'in' : 'out', amount);\nr.appendChild(em);\nr.appendChild(el('span', '', c[2] || ''));\nr.appendChild(el('span', 'ph-chev', '›'));\nhost.appendChild(r);\n});\n}\nfunction renderWeb(host, rows) {\nrows.forEach(function (line) {\nvar c = splitLine(line);\nvar r = el('div', 'ph-wrow is-tap');\nr.__key = 'web';\nvar pref = /^(为什么搜|为什么|因为|原因)[:：]\\s*/.test(c[4] || '');\nvar why = pref ? String(c[4]).replace(/^(为什么搜|为什么|因为|原因)[:：]\\s*/, '') : '';\nvar start = 4;\nif (!why && c.length >= 6 && !/@/.test(c[4] || '') && String(c[4]).length <= 30) {\nwhy = String(c[4]).replace(/^(为什么搜|为什么|因为|原因)[:：]\\s*/, '');\n}\nif (why && !/@/.test(why)) start = 5; else if (why) why = '';\nr.__c = { q: plain(c[0]) || '', time: c[1] || '', n: plain(c[2]) || '',\ndel: (c[3] || '').replace(/^删掉的?\\s*/, ''), why: why, res: c.slice(start), pages: '' };\nr.appendChild(el('span', 'ph-mag'));\nvar main = el('span', 'ph-main');\nmain.appendChild(el('b', '', r.__c.q));\nif (r.__c.n) main.appendChild(el('i', '', r.__c.n));\nr.appendChild(main);\nvar side = el('span', 'ph-side');\nside.appendChild(el('time', '', r.__c.time));\nr.appendChild(side);\nr.appendChild(el('span', 'ph-chev', '›'));\nhost.appendChild(r);\n});\n}\nvar RENDER = { msg: renderMsg, call: renderCall, note: renderNote, album: renderAlbum,\nplace: renderPlace, bill: renderBill, web: renderWeb };\nvar DETAIL = {\nmsg: function (body, c) {\nvar th = el('div', 'ph-thread');\nif (c.group) th.classList.add('is-group');\nvar thread = (c.thread || []).map(function (l) {\nvar m = l.match(/^([^：:]{1,12})[：:]\\s*([\\s\\S]+)$/);\nreturn m ? { who: m[1].trim(), txt: m[2].trim() } : { who: '', txt: l };\n}).filter(function (it) { return it.txt && !/^【[^【】]*】$/.test(it.txt.trim()); });\nif (thread.length) {\nthread.forEach(function (it) {\nvar right = /^(ta|TA|他|她|我|我这边)$/.test(it.who);\nbub(th, right ? 'r' : 'l', (c.group && !right) ? it.who : '', it.txt);\n});\n} else if (plain(c.text)) {\nbub(th, 'r', '', plain(c.text));\n}\nif (th.children.length) body.appendChild(th);\nvar meta = [];\nif (c.group && plain(c.members)) meta.push(plain(c.members));\nif (plain(c.time)) meta.push(plain(c.time));\nif (meta.length) body.appendChild(el('div', 'ph-dt-note', meta.join(' · ')));\nif (plain(c.tail)) body.appendChild(el('div', 'ph-dt-say', plain(c.tail)));\nvar bar = el('div', 'ph-chatbar');\nbar.appendChild(el('span', '', '说点什么…'));\nbar.appendChild(el('i', 'ph-send', '↑'));\nbody.appendChild(bar);\n},\ncall: function (body, c) {\nvar miss = c.kind === 'miss';\nbody.appendChild(el('div', 'ph-dt-big' + (miss ? ' is-hot' : ''), miss ? '未接' : (c.len || '00:00')));\nkv(body, [['对方', plain(c.name)],\n['类型', miss ? '未接来电' : (c.kind === 'in' ? '接听' : '呼出')],\n['时长', c.len],\n['今天第', String(c.nth || '').replace(/^今天第\\s*/, '')]]);\nif (plain(c.said)) body.appendChild(el('div', 'ph-dt-say', plain(c.said)));\n},\nnote: function (body, c) {\nvar card = el('div', 'ph-note');\n(c.body || []).filter(function (p) { return plain(p); }).forEach(function (p) {\ncard.appendChild(el('p', '', p));\n});\nif (c.date) card.appendChild(el('time', '', c.date));\nbody.appendChild(card);\nif (plain(c.where)) body.appendChild(el('div', 'ph-dt-say', '写在 ' + plain(c.where)));\n},\nalbum: function (body, c) {\nvar shot = el('div', 'ph-shot');\nvar bg = el('i');\nbg.style.background = c.tone || TILE[0];\nshot.appendChild(bg);\nshot.appendChild(el('span', '', c.date || ''));\nbody.appendChild(shot);\nkv(body, [['拍于', c.date], ['拍的是', c.what], ['为什么留', c.why]]);\n},\nplace: function (body, c) {\nbody.appendChild(mapNode());\nbody.appendChild(el('div', 'ph-dt-big', plain(c.name) || '这一处'));\nkv(body, [['到的时', c.time], ['待了', c.span], ['和谁', c.with]]);\nif (plain(c.said)) body.appendChild(el('div', 'ph-dt-say', plain(c.said)));\n},\nbill: function (body, c) {\nbody.appendChild(el('div', 'ph-dt-big' + (c.odd ? ' is-hot' : ''), c.amount || '0.00'));\nkv(body, [['这一笔', c.name], ['时间', c.time], ['怎么付的', c.how], ['为什么买', c.why]]);\nif (plain(c.note)) body.appendChild(el('div', 'ph-dt-say', plain(c.note)));\n},\nweb: function (body, c) {\nkv(body, [['为什么搜', c.why],\n['搜于', c.time],\n['看了', String(c.n || '').replace(/^看了\\s*/, '')],\n['删掉的', c.del]]);\nvar res = (c.res || []).filter(function (x) { return x && plain(x); });\nif (res.length) {\nres.slice(0, 4).forEach(function (line, i) {\nvar parts = line.split('@');\nvar r = el('div', 'ph-res');\nr.appendChild(el('b', '', parts[0] || ''));\nr.appendChild(el('i', '', parts[1] || ('【站点 · ' + (c.q || '') + '】')));\nif (i === res.length - 1) r.classList.add('is-last');\nbody.appendChild(r);\n});\n}\nif (c.pages) body.appendChild(el('div', 'ph-dt-note', '一共翻了 ' + c.pages + '，最后停在这一条'));\n}\n};\nfunction bub(host, side, who, text) {\nvar b = el('div', 'ph-bub ' + side);\nif (who) b.appendChild(el('span', 'ph-from', who));\nb.appendChild(document.createTextNode(text));\nhost.appendChild(b);\n}\nfunction plain(v) {\nvar s = String(v == null ? '' : v).replace(/^[\\s　]*【/, '').replace(/】[\\s　]*$/, '').trim();\nreturn s.length <= 26 && /一句话定义|越短越准|真正拦着|不太敢承认|一直想做|始终没做|这一处叫什么|这一刻的光|同一天的另一件|某年的今天|就说这句|谁在说|待补|留空|随便写|某某|写下这/.test(s) ? '' : s;\n}\nfunction kv(host, rows) {\nrows.forEach(function (pair) {\nvar v = plain(pair[1]);\nif (!v) return;\nvar r = el('div', 'ph-kv');\nr.appendChild(el('span', '', pair[0]));\nr.appendChild(el('b', '', v));\nhost.appendChild(r);\n});\n}\nvar KEY_GLYPH = { msg: '消息', call: '通话', note: '备忘', album: '相册', place: '足迹', bill: '记录', web: '浏览' };\nvar EMPTY = { msg: '手机里还没有一条消息', call: '还没有通话', note: '备忘是空的',\nalbum: '相册里还没有照片', place: '还没去过哪儿', bill: '还没有一笔账',\nweb: '还没有搜过什么' };\nfunction openDetail(root, key, c) {\nvar screen = root.querySelector('.lx-ph-screen');\nvar lay = root.querySelector('.ph-dt');\nif (!lay) {\nlay = el('div', 'ph-dt');\nlay.innerHTML = '<div class=\"ph-dt-head\"><button class=\"ph-dt-back\" type=\"button\">←</button>' +\n'<span class=\"ph-dt-title\"></span><span class=\"ph-dt-app\"></span></div><div class=\"ph-dt-body\"></div>';\nscreen.appendChild(lay);\nlay.querySelector('.ph-dt-back').addEventListener('click', function () { closeDetail(root); });\n}\nc = c || {};\nlay.querySelector('.ph-dt-title').textContent = plain(c.title || c.q || c.name || c.date) || '这一条';\nlay.querySelector('.ph-dt-app').textContent = KEY_GLYPH[key] || '消息';\nvar body = lay.querySelector('.ph-dt-body');\nbody.className = 'ph-dt-body' + (key === 'msg' ? ' is-chat' : '');\nbody.innerHTML = '';\n(DETAIL[key] || DETAIL.msg)(body, c);\nbody.scrollTop = 0;\nvoid lay.offsetWidth;\nlay.classList.add('is-on');\n}\nfunction closeDetail(root) {\nvar lay = root.querySelector('.ph-dt');\nif (lay) lay.classList.remove('is-on');\n}\nfunction paintTabs(root, active) {\nvar tabs = root.querySelector('.lx-ph-tabs');\nvar data = dataFor(root);\ntabs.innerHTML = '';\nAPPS.forEach(function (app) {\nvar b = el('button', 'lx-ph-tab' + (app.key === active ? ' is-on' : ''), app.label);\nb.type = 'button';\nb.setAttribute('data-app', app.key);\nif ((data[app.key] || []).length) b.classList.add('has');\ntabs.appendChild(b);\n});\n}\nfunction goto(root, key, force) {\nroot.__lxApp = key;\ncloseDetail(root);\nvar data0 = dataFor(root);\nif (!force && root.__lxDrawSig === key + '|' + root.__lxDataSig) return;\nroot.__lxDrawSig = key + '|' + root.__lxDataSig;\npaintTabs(root, key);\nvar body = root.querySelector('.lx-ph-body');\nbody.innerHTML = '';\nvar data = dataFor(root);\nvar app = APPS.filter(function (a) { return a.key === key; })[0] || APPS[0];\nvar all = data[key] || [], n = all.length;\nbody.appendChild(el('div', 'lx-ph-appname', app.name + (n ? ' · ' + n : '')));\nif (!n) body.appendChild(el('div', 'ph-empty', EMPTY[key] || '这里还是空的'));\nelse {\nRENDER[key](body, all.slice(0, 12), root);\nif (n > 12) body.appendChild(el('div', 'ph-more', '还有 ' + (n - 12) + ' 条，没翻出来'));\n}\nbody.classList.remove('is-in');\nvoid body.offsetWidth;\nbody.classList.add('is-in');\nbody.scrollTop = 0;\n}\nvar CLOCK = { dawn: '05:48', morning: '09:12', noon: '12:20', afternoon: '15:40',\ndusk: '18:26', night: '21:04', deep: '01:37' };\nfunction momentText(root) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) {\nvar chat = document.querySelector('#chat');\nif (chat && chat.lastElementChild) mes = chat.lastElementChild;\n}\nif (!mes) return { time: '', season: '' };\nvar tag = mes.querySelector('char_status, status');\nvar txt = tag ? (tag.textContent || '') : (mes.textContent || '');\nvar t = txt.match(/(?:Time|时间)\\s*[:：]\\s*([^\\n|｜]+)/i);\nvar se = txt.match(/(?:Season|季节)\\s*[:：]\\s*([^\\n|｜]+)/i);\nreturn { time: t ? t[1].trim() : '', season: se ? se[1].trim() : '' };\n}\nfunction statusRaw(root) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes) {\nvar chat = document.querySelector('#chat');\nif (chat && chat.lastElementChild) mes = chat.lastElementChild;\n}\nvar tag = mes ? mes.querySelector('char_status, status') : null;\nvar t = tag ? (tag.textContent || '') : '';\nif (!t) {\nvar box = root.querySelector('.lx-ph-data');\nt = box ? (box.textContent || '') : '';\n}\nreturn String(t || '');\n}\nfunction readVitals(root) {\nvar txt = statusRaw(root);\nvar bat = null, sig = null;\nvar mb = txt.match(/(?:体力|电量|精力|体能)\\s*[:：]\\s*([0-9]{1,3})\\s*(?:%|％)?/);\nif (mb) bat = parseInt(mb[1], 10);\nif (bat == null) {\nvar batRules = [\n[/昏迷|不省人事|高烧|发着烧|重伤|失血|倒下/, 5],\n[/精疲力尽|筋疲力尽|虚脱|透支|撑不住|累到|快垮|没睡|通宵/, 18],\n[/很累|好累|太累|疲惫|困得|困了|乏力|没力气|倦得/, 38],\n[/有点累|有些累|稍微累|累了|乏了|倦/, 55],\n[/满血|生龙活虎|精力旺盛|元气满满/, 97],\n[/精神|充沛|神采|有劲|清醒|轻松/, 89],\n[/还好|正常|一般|尚可|还行|如常/, 74]\n];\nfor (var i = 0; i < batRules.length; i++) {\nif (batRules[i][0].test(txt)) { bat = batRules[i][1]; break; }\n}\n}\nvar ms = txt.match(/(?:信号|想说话|聊天欲)\\s*[:：]\\s*([1-4])/);\nif (ms) sig = parseInt(ms[1], 10);\nif (sig == null) {\nvar sigRules = [\n[/不想说话|不想理|懒得回|回避|失联|关机|冷下来|恼|生气|难过|低落|失落|委屈|烦/, 1],\n[/敷衍|冷淡|心不在焉|走神|淡淡的|闷|兴致不高/, 2],\n[/开心|高兴|雀跃|兴奋|期待|笑着|眼睛亮|话很多/, 4],\n[/平静|温和|安稳|在听|专注|认真|耐心/, 3]\n];\nfor (var j = 0; j < sigRules.length; j++) {\nif (sigRules[j][0].test(txt)) { sig = sigRules[j][1]; break; }\n}\n}\nif (bat == null) bat = 72;      // 什么都没写：中间偏上，不抢戏\nif (sig == null) sig = 3;\nreturn {\nbat: Math.max(0, Math.min(100, bat)),\nsig: Math.max(1, Math.min(4, sig))\n};\n}\nfunction applyVitals(root) {\nvar v = readVitals(root);\nroot.style.setProperty('--bat', v.bat);\nvar bats = root.querySelectorAll('.lx-ph-bat');\nfor (var i = 0; i < bats.length; i++) {\nbats[i].classList.toggle('is-low', v.bat <= 20);\nbats[i].classList.toggle('is-full', v.bat >= 92);\nbats[i].setAttribute('title', '体力 ' + v.bat + '%');\nbats[i].setAttribute('aria-label', '体力 ' + v.bat + '%');\n}\nvar pcts = root.querySelectorAll('.ph-lock-pct');\nfor (var k = 0; k < pcts.length; k++) pcts[k].textContent = v.bat + '%';\nvar sigs = root.querySelectorAll('.lx-ph-sig');\nfor (var m = 0; m < sigs.length; m++) {\nvar bars = sigs[m].children;\nfor (var n = 0; n < bars.length; n++) {\nbars[n].classList.toggle('is-on', n < v.sig);\n}\nsigs[m].setAttribute('title', '想不想说话 ' + v.sig + '/4');\n}\nroot.__lxVital = v;\nreturn v;\n}\nfunction phaseFromText(t) {\nif (!t) return '';\nif (/深夜|凌晨|午夜|子时|丑时|0[1-3]:/.test(t)) return 'deep';\nif (/黎明|清晨|卯时|日出|0[5-6]:/.test(t)) return 'dawn';\nif (/上午|辰时|巳时|0[7-9]:|10:/.test(t)) return 'morning';\nif (/正午|中午|午时|1[12]:/.test(t)) return 'noon';\nif (/下午|未时|申时|1[3-6]:/.test(t)) return 'afternoon';\nif (/黄昏|傍晚|日落|酉时|1[7-8]:/.test(t)) return 'dusk';\nif (/夜晚|晚上|戌时|亥时|19:|2[0-2]:/.test(t)) return 'night';\nreturn '';\n}\nfunction currentPhase(root) {\nvar p = root.getAttribute('data-phase-now') || root.getAttribute('data-tone') || '';\nif (CLOCK[p]) return p;\nreturn phaseFromText(momentText(root).time);\n}\nfunction setClock(root) {\nvar phase = currentPhase(root);\nvar fixed = (root.getAttribute('data-clock') || '').trim();\nvar text = fixed || CLOCK[phase] || '';\nvar el = root.querySelector('.lx-ph-time');\nvar lk = root.querySelector('.ph-lock-clock');\nif (el && text) el.textContent = text;\nif (lk && text) lk.textContent = text;\nvar date = root.querySelector('.ph-lock-date');\nif (date) date.textContent = (root.getAttribute('data-date') || '').trim() || '【今天 · 星期几】';\nvar wx = root.querySelector('.ph-lock-wx');\nif (wx) wx.textContent = (root.getAttribute('data-weather') || '').trim() || '【天气 · 温度】';\n}\nfunction setTone(root) {\nsetClock(root);\nvar phase = currentPhase(root);\nvar night = root.getAttribute('data-mode') === 'night'\n|| phase === 'night' || phase === 'deep';\nroot.classList.toggle('is-night', night);\n}\nfunction isPlaceholder(text) {\nreturn !String(text || '')\n.replace(/【[^】]*】/g, '')\n.replace(/[\\s　｜|·:：]/g, '').length;\n}\nfunction readBook(root) {\nvar raw = '';\nvar box = root.querySelector('.lx-ph-book');\nif (box) raw = String(box.textContent || '');\nif (isPlaceholder(raw)) raw = '';\nif (!raw) {\nvar mes = root.closest ? root.closest('.mes') : null;\nvar tag = mes ? mes.querySelector('char_book, book') : null;\nif (tag) raw = String(tag.textContent || '');\nif (isPlaceholder(raw)) raw = '';\n}\nif (!raw) {\nvar d = dataFor(root);\nraw = (d.book || []).join('\\n');\n}\nvar out = {\ntitle: '【书名】', au: '【作者】', q: '【摘的那一句】',\npct: null, times: null, note: null\n};\nvar lines = raw.split(/\\r?\\n/)\n.map(function (l) { return l.replace(/^[\\s　]+|[\\s　]+$/g, ''); })\n.filter(Boolean);\nif (!lines.length) return out;\nvar isMeta = function (l) {\nreturn /\\d+\\s*%/.test(l) || /读\\s*到/.test(l) || /第\\s*\\d+\\s*次/.test(l)\n|| /^[\\[【]?\\s*批\\s*注/.test(l) || /进度|读了几次/.test(l);\n};\nif (!isMeta(lines[0])) {\nvar h = splitLine(lines.shift());\nout.title = h[0] || out.title;\nout.au = h[1] || out.au;\n}\nvar qParts = [];\nfor (var i = 0; i < lines.length; i++) {\nvar l = lines[i];\nvar nm = l.match(/^[\\[【]?\\s*批\\s*注[\\]】]?\\s*(?:[:：｜|]\\s*)?(.*)$/);\nif (nm) {\nif (nm[1].trim()) out.note = nm[1].trim();\ncontinue;\n}\nvar pm = l.match(/(\\d{1,3})\\s*%/);\nvar rm = l.match(/读\\s*到\\s*(\\d{1,3})/);\nvar tm = l.match(/第\\s*(\\d{1,3})\\s*次/) || l.match(/读[过看了]?\\s*(\\d{1,3})\\s*次/);\nif (pm) out.pct = String(Math.min(100, parseInt(pm[1], 10)));\nelse if (rm) out.pct = String(Math.min(100, parseInt(rm[1], 10)));\nif (tm) out.times = String(parseInt(tm[1], 10));\nif (pm || rm || tm || /进度|读了几次/.test(l)) continue;   // 这一行是进度，不进摘句\nqParts.push(l);\n}\nif (qParts.length) out.q = qParts.join(' ');\nreturn out;\n}\nfunction renderBook(root) {\nvar host = root.querySelector('.ph-read');\nif (!host) return;\nvar b = readBook(root);\nvar head = host.querySelector('.ph-read-head b');\nvar au = host.querySelector('.ph-read-au');\nvar q = host.querySelector('.ph-read-q');\nvar bar = host.querySelector('.ph-read-bar');\nvar barIn = host.querySelector('.ph-read-bar b');\nvar pct = host.querySelector('.ph-read-pct');\nvar times = host.querySelector('.ph-read-times');\nvar note = host.querySelector('.ph-read-note');\nvar noteTxt = host.querySelector('.ph-read-note-txt');\nif (head) { head.textContent = b.title; head.title = b.title; }\nif (au) { au.textContent = b.au; au.title = b.au; }\nif (q) { q.textContent = b.q; q.title = b.q; }\nif (b.pct !== null) {\nif (pct) pct.textContent = b.pct + '%';\nif (barIn) barIn.style.setProperty('--pct', b.pct + '%');\nif (bar) bar.hidden = false;\n} else if (barIn) {\nbarIn.style.setProperty('--pct', '42%');\n}\nif (times) {\ntimes.textContent = b.times !== null ? b.times : '【3】';\n}\nif (noteTxt) {\nnoteTxt.textContent = b.note !== null ? b.note : '【ta 在这句旁边写下的那行：先写了半句，又把那半句划掉，换成更轻的一句，墨迹在纸背面透出一小块，像把话咽回去时留下的】';\nnoteTxt.title = noteTxt.textContent;\n}\nif (note) note.hidden = false;\n}\nfunction pokeBook(root, tag) {\nvar txt = String(tag.textContent || '');\nif (txt === root.__lxBookRaw) return;\nroot.__lxBookRaw = txt;\nrenderBook(root);\n}\nfunction watchBook(root) {\nvar mes = root.closest ? root.closest('.mes') : null;\nif (!mes || !window.MutationObserver) return;\nvar tag = mes.querySelector('char_book, book');\nif (tag) {\nif (!root.__watchCb) {\nroot.__watchCb = new MutationObserver(function () { pokeBook(root, tag); });\nroot.__watchCb.observe(tag, { childList: true, characterData: true, subtree: true });\n}\npokeBook(root, tag);\nreturn;\n}\nif (root.__watchMes) return;\nvar to = null;\nroot.__watchMes = new MutationObserver(function () {\nif (to) return;\nto = setTimeout(function () {\nto = null;\nvar t = mes.querySelector('char_book, book');\nif (!t) return;\nroot.__watchMes.disconnect();\nroot.__watchMes = null;\nroot.__watchCb = null;   // 重新挂到真的那一块上\nwatchBook(root);\n}, 200);\n});\nroot.__watchMes.observe(mes, { childList: true, subtree: true });\n}\nfunction renderLock(root) {\nvar lock = root.querySelector('.ph-lock');\nif (!lock) return;\nvar data = dataFor(root);\nvar hero = lock.querySelector('.ph-lock-hero');\nvar first = (data.msg || [])[0] ? splitLine((data.msg || [])[0]) : [];\nvar side = hero.querySelector('.ph-lock-app');\nside.innerHTML = '<i></i>消息 · ' + ((first[2] || '') || '刚刚');\nhero.querySelector('b').textContent = plain(first[0]) || '';\nhero.querySelector('p').textContent = plain(first[1]) || '';\nvar stack = lock.querySelector('.ph-lock-stack');\nstack.innerHTML = '';\nvar rows = [];\nvar second = (data.msg || [])[1];\nif (second) { var x = splitLine(second); rows.push([plain(x[0]), plain(x[1])]); }\nvar note = (data.note || []).filter(function (l) { return /^#/.test(l); })[0];\nif (note) rows.push(['备忘', note.replace(/^#+\\s*/, '')]);\nvar bill = (data.bill || []).filter(function (l) { return /!|！/.test(l); })[0] || (data.bill || [])[0];\nif (bill) { var y = splitLine(bill); rows.push(['记录', ((y[1] || '') + ' · ' + plain(y[0])).replace(/^\\s*·\\s*/, '')]); }\nif (rows.length < 2) {\nvar call = (data.call || [])[0];\nif (call) { var z = splitLine(call); rows.push(['通话', plain(z[0]) + ' · ' + ((z[1] || '') === 'miss' ? '未接' : (z[1] || ''))]); }\n}\nrows.slice(0, 3).forEach(function (r) {\nvar d = el('div', 'ph-lk-card');\nd.appendChild(el('b', '', plain(r[0]) || ''));\nd.appendChild(el('span', '', plain(r[1]) || ''));\nstack.appendChild(d);\n});\n}\nfunction openLock(root) {\nrenderLock(root);\nsetClock(root);\nroot.classList.add('is-locked');\nvar lock = root.querySelector('.ph-lock');\nif (lock) lock.classList.add('is-on');\n}\nfunction closeLock(root) {\nroot.classList.remove('is-locked');\nvar lock = root.querySelector('.ph-lock');\nif (lock) lock.classList.remove('is-on');\n}\nfunction boot() {\nvar roots = document.querySelectorAll('.lx-ph');\nfor (var i = 0; i < roots.length; i++) {\nvar root = roots[i];\nsetTone(root);\nrenderBook(root);   // 每轮都重画：正文一换，进度 / 次数 / 批注就跟着换\nif (!root.__ready) {\nroot.__ready = true;\nroot.__lxData = dataFor(root);\ngoto(root, 'msg');\napplyVitals(root);\nvar rd = root.querySelector('.ph-read');\nif (rd && !rd.__lxMore) {\nrd.__lxMore = true;\nrd.addEventListener('click', function () { this.classList.toggle('is-open'); });\nrd.addEventListener('keydown', function (ev) {\nif (ev.key !== 'Enter' && ev.key !== ' ') return;\nev.preventDefault();\nthis.classList.toggle('is-open');\n});\n}\nif (!root.__vitalTimer) {\nroot.__vitalTimer = setInterval(function () {\nif (document.hidden) return;\nvar raw = statusRaw(root);\nif (raw !== root.__vitalRaw) {\nroot.__vitalRaw = raw;\napplyVitals(root);\n}\n}, 3500);\n}\n}\nif (!root.__click) {\nroot.__click = true;\nroot.querySelector('.lx-ph-lockbtn').addEventListener('click', function (e) {\ne.stopPropagation();\nopenLock(root);\n});\nroot.querySelector('.ph-lock').addEventListener('click', function () { closeLock(root); });\nroot.querySelector('.lx-ph-home').addEventListener('click', function () { openLock(root); });\nroot.querySelector('.lx-ph-body').addEventListener('click', function (e) {\nvar t = e.target.closest('.is-tap');\nif (!t || !t.__c) return;\nopenDetail(root, t.__key || root.__lxApp || 'msg', t.__c);\n});\nroot.querySelector('.lx-ph-tabs').addEventListener('click', function (e) {\nvar t = e.target.closest('.lx-ph-tab');\nif (!t) return;\ngoto(root, t.getAttribute('data-app'));\n});\nif (root.getAttribute('data-lock') !== 'off') openLock(root);\n}\nwatchBook(root);\nif (!root.__watch && window.MutationObserver) {\nvar box = root.querySelector('.lx-ph-data');\nif (box) {\nvar q = false;\nroot.__watch = new MutationObserver(function () {\nif (q) return;\nq = true;\nrequestAnimationFrame(function () {\nq = false;\ndataFor(root);\ngoto(root, root.__lxApp || 'msg');\nrenderLock(root);\nrenderBook(root);\napplyVitals(root);\n});\n});\nroot.__watch.observe(box, { childList: true, characterData: true, subtree: true });\n}\nvar mes0 = root.closest ? root.closest('.mes') : null;\nif (mes0 && !root.__lxTagWatch) {\nvar qq = false;\nroot.__lxTagRaw = phoneRaw(root);\nroot.__lxTagWatch = new MutationObserver(function () {\nif (qq) return;\nqq = true;\nrequestAnimationFrame(function () {\nqq = false;\nvar raw = phoneRaw(root);\nif (raw === root.__lxTagRaw) return;\nroot.__lxTagRaw = raw;\ndataFor(root);\ngoto(root, root.__lxApp || 'msg');\nrenderLock(root);\nrenderBook(root);\napplyVitals(root);\n});\n});\nroot.__lxTagWatch.observe(mes0, { childList: true, characterData: true, subtree: true });\n}\nvar bk = root.querySelector('.lx-ph-book');\nif (bk) {\nvar qb = false;\nroot.__watchBk = new MutationObserver(function () {\nif (qb) return;\nqb = true;\nrequestAnimationFrame(function () { qb = false; renderBook(root); });\n});\nroot.__watchBk.observe(bk, { childList: true, characterData: true, subtree: true });\n}\nroot.__attr = new MutationObserver(function () { setTone(root); renderBook(root); });\nroot.__attr.observe(root, { attributes: true, attributeFilter: ['data-mode', 'data-tone', 'data-phase-now', 'data-clock'] });\n}\n}\n}\nboot();\nsetTimeout(boot, 100);\nif (document.fonts && document.fonts.ready) document.fonts.ready.then(boot);\n})();\n</script>\n<script>(function () {\nvar stage = document.body;\nvar fab = document.getElementById('lxFab');\nvar fabCore = document.getElementById('lxFabCore');\nvar ring = document.getElementById('lxRing');\nvar track = document.getElementById('lxTrack');\nvar nodes = [].slice.call(document.querySelectorAll('.lx-n'));\nvar card = document.getElementById('lxCard');\nvar cardIdx = document.getElementById('lxCardIdx');\nvar cardClose = document.getElementById('lxCardClose');\nvar cardBody = document.getElementById('lxCardBody');\nvar tline = document.getElementById('lxTline');\nvar nowPop = document.getElementById('lxNowPop');\nvar secs = [].slice.call(cardBody.querySelectorAll('.sec'));\nvar NAMES = { 1: '状态卡', 2: '日历', 3: '计划日记', 4: '自由卡', 5: '查手机' };\nvar R = 96, ANG = [10, 50, 90, 130, 170];\nvar ringOpen = false, cardOpen = false, cur = 0;\nfunction W() { return window.innerWidth; }\nfunction clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }\nvar fabPos = { x: 0, y: 36, edge: null };\nvar EDGE_IN = 9;        // 贴边后圆心离屏边多远（留一小弯看得见）\nvar EDGE_SNAP = 22;     // 松手时圆心离边少于这个就吸进去\nfunction resetFab() { fabPos.x = Math.round(W() * 0.78); fabPos.y = 36; fabPos.edge = null; }\nresetFab();\ntry {\nvar saved = JSON.parse(localStorage.getItem('lxFabPos2') || 'null');\nif (saved && typeof saved.x === 'number' && typeof saved.y === 'number') {\nfabPos = { x: saved.x, y: saved.y, edge: saved.edge || null };\n}\n} catch (err) {}\nfunction saveFab() {\ntry { localStorage.setItem('lxFabPos2', JSON.stringify({ x: fabPos.x, y: fabPos.y, edge: fabPos.edge })); } catch (err) {}\n}\nfunction syncH() {\nif (document.documentElement.classList.contains('is-host') && !document.documentElement.classList.contains('is-panel')) {\nstage.style.minHeight = '0px';\nreturn;\n}\nif (cardOpen) return;\nvar need = fabPos.y + 46;\nif (ringOpen) need = Math.max(need, fabPos.y + R + 52);\nstage.style.minHeight = Math.max(84, Math.round(need)) + 'px';\n}\nfunction placeFab() {\nvar x = fabPos.x, y = fabPos.y;\nif (fabPos.edge === 'l') x = EDGE_IN;\nelse if (fabPos.edge === 'r') x = W() - EDGE_IN;\nfab.style.left = Math.round(x) + 'px';\nfab.style.top = Math.round(y) + 'px';\nfab.classList.toggle('is-edge-l', fabPos.edge === 'l');\nfab.classList.toggle('is-edge-r', fabPos.edge === 'r');\n}\nfunction snapFab() {\nif (fabPos.x <= EDGE_SNAP) { fabPos.x = EDGE_IN; fabPos.edge = 'l'; }\nelse if (fabPos.x >= W() - EDGE_SNAP) { fabPos.x = W() - EDGE_IN; fabPos.edge = 'r'; }\nelse { fabPos.edge = null; }\nplaceFab();\nsaveFab();\nsyncH();\n}\nfunction popOutFab() {\nif (!fabPos.edge) return;\nvar side = fabPos.edge;\nfabPos.edge = null;\nfabPos.x = side === 'l' ? 38 : W() - 38;\nplaceFab();\nsaveFab();\n}\nplaceFab(); syncH();\nfunction layoutRing() {\ntrack.style.width = track.style.height = (R * 2) + 'px';\ntrack.style.left = Math.round(fabPos.x) + 'px';\ntrack.style.top = Math.round(fabPos.y) + 'px';\nfor (var i = 0; i < nodes.length; i++) {\nvar a = ANG[i] * Math.PI / 180;\nnodes[i].style.left = Math.round(fabPos.x + Math.cos(a) * R) + 'px';\nnodes[i].style.top = Math.round(fabPos.y + Math.sin(a) * R) + 'px';\nnodes[i].style.transitionDelay = ringOpen ? (i * 38) + 'ms' : '0ms';\n}\n}\nfunction openRing() {\nif (cardOpen) return;\npopOutFab();\nvar pad = R + 42;\nvar nx = clamp(fabPos.x, pad, Math.max(pad, W() - pad));\nif (nx !== fabPos.x) {\nfabPos.x = nx;\nfab.style.transition = 'left .46s cubic-bezier(.2,.9,.2,1), top .46s cubic-bezier(.2,.9,.2,1)';\nplaceFab();\nsetTimeout(function () { fab.style.transition = ''; }, 480);\nsaveFab();\n}\nringOpen = true;\nring.hidden = false;\nlayoutRing();\nsyncH();\nfab.classList.add('is-open');\nfabCore.textContent = '×';\nrequestAnimationFrame(function () { requestAnimationFrame(function () { ring.classList.add('is-open'); }); });\n}\nfunction closeRing() {\nif (!ringOpen) return;\nringOpen = false;\nring.classList.remove('is-open');\nfab.classList.remove('is-open');\nfabCore.textContent = '组件';\nsyncH();\nsetTimeout(function () { if (!ringOpen && !cardOpen) ring.hidden = true; }, 400);\n}\nfunction openCard(n) {\ncloseRing();\nif (nowPop && !nowPop.hidden) { nowPop.classList.remove('is-on'); nowPop.hidden = true; }\ncur = n;\nfor (var i = 0; i < secs.length; i++) secs[i].classList.toggle('is-on', +secs[i].getAttribute('data-sec') === n);\ncardIdx.querySelector('b').textContent = '0' + n;\ncardIdx.querySelector('em').textContent = NAMES[n];\ncard.hidden = false;\nstage.classList.add('is-card');\nstage.style.minHeight = '';\ncardOpen = true;\ncardBody.scrollTop = 0;\nmarkPanelTabs();\nfab.classList.add('is-away');\nrequestAnimationFrame(function () { card.classList.add('is-open'); });\nwatchBack();\n}\nfunction closeCard(keepRing) {\nif (!cardOpen) return;\nwatchBack();\ncardOpen = false;\ncard.classList.remove('is-open');\nfab.classList.remove('is-away');\nstage.classList.remove('is-card');\nvar busy = document.documentElement.classList.contains('is-panel') || document.documentElement.classList.contains('is-host');\nif (keepRing !== false && !busy) openRing();\nsetTimeout(function () {\nif (cardOpen) return;\ncard.hidden = true;\nfor (var i = 0; i < secs.length; i++) secs[i].classList.remove('is-on');\ncur = 0;\nsyncH();\n}, 320);\n}\nvar fp = null;\nfab.addEventListener('pointerdown', function (e) {\nif (e.button !== undefined && e.button !== 0) return;\nvar wasEdge = fabPos.edge;\nif (wasEdge) popOutFab();\nfp = { id: e.pointerId, x0: e.clientX, y0: e.clientY, ox: fabPos.x, oy: fabPos.y, moved: false, fromEdge: wasEdge,\noffX: fabPos.x - e.clientX, offY: fabPos.y - e.clientY };\ntry { fab.setPointerCapture(e.pointerId); } catch (err) {}\nfab.classList.add('is-grab');\n});\nfab.addEventListener('pointermove', function (e) {\nif (!fp || e.pointerId !== fp.id) return;\nvar dx = e.clientX - fp.x0, dy = e.clientY - fp.y0;\nif (!fp.moved && Math.abs(dx) + Math.abs(dy) > 6) { fp.moved = true; if (ringOpen) closeRing(); }\nif (fp.moved) {\nvar scr = (window.screen && (screen.availHeight || screen.height)) || 800;\nvar limitY = Math.max(fp.oy, scr - 46);\nfabPos.edge = null;\nfabPos.x = clamp(e.clientX + fp.offX, 0, W());\nfabPos.y = clamp(e.clientY + fp.offY, 30, limitY);\nplaceFab();\nsyncH();\nif (ringOpen) layoutRing();\n}\n});\nfunction endFab(e) {\nif (!fp || (e && e.pointerId !== fp.id)) return;\nvar moved = fp.moved, wasEdge = fp.fromEdge; fp = null;\nfab.classList.remove('is-grab');\nif (moved) { snapFab(); if (ringOpen) layoutRing(); }\nelse if (ringOpen) closeRing();\nelse if (wasEdge) openRing();       // 贴在边上点一下：弹回来 + 摊开序号\nelse openRing();\n}\nfab.addEventListener('pointerup', endFab);\nfab.addEventListener('pointercancel', function () { fp = null; fab.classList.remove('is-grab'); });\nfab.addEventListener('dblclick', function (e) {\ne.preventDefault();\nresetFab();\nplaceFab();\nsyncH();\nsaveFab();\nif (ringOpen) layoutRing();\n});\nfor (var n = 0; n < nodes.length; n++) {\nnodes[n].addEventListener('click', function () { openCard(+this.getAttribute('data-goto')); });\n}\nif (tline && nowPop) {\nvar popTimer = null;\nfunction popClose() {\nnowPop.classList.remove('is-on');\npopTimer = setTimeout(function () { nowPop.hidden = true; }, 260);\n}\ntline.addEventListener('click', function (e) {\ne.stopPropagation();\nif (tline.getAttribute('data-flat')) return;\nif (nowPop.hidden) {\nif (popTimer) { clearTimeout(popTimer); popTimer = null; }\nnowPop.hidden = false;\nrequestAnimationFrame(function () { nowPop.classList.add('is-on'); });\n} else popClose();\n});\nnowPop.addEventListener('click', popClose);\ndocument.addEventListener('click', function (e) {\nif (nowPop.hidden) return;\nif (tline.contains(e.target) || nowPop.contains(e.target)) return;\npopClose();\n});\n}\nfunction cardDepth() {\ntry { return window.lxCardDepth ? (+window.lxCardDepth(cur) || 0) : 0; } catch (e) { return 0; }\n}\nfunction stepBack() {\ntry { return window.lxCardBack ? !!window.lxCardBack(cur) : false; } catch (e) { return false; }\n}\nfunction backOr(done) {\nif (cardDepth() > 0 && stepBack()) { paintBack(); return; }\ndone();\n}\nfunction paintBack() {\nvar d = cardDepth() > 0;\nif (cardClose && cardClose.textContent !== (d ? '←' : '×')) {\ncardClose.textContent = d ? '←' : '×';\ncardClose.setAttribute('aria-label', d ? '退一层' : '关上');\n}\nif (cardClose) cardClose.classList.toggle('is-back', d);\nif (panelClose) {\nif (panelClose.textContent !== (d ? '←' : '×')) panelClose.textContent = d ? '←' : '×';\npanelClose.classList.toggle('is-back', d);\n}\n}\nfunction watchBack() { paintBack(); }\nfunction peekBack() { setTimeout(paintBack, 60); }\ndocument.addEventListener('click', peekBack, true);\ndocument.addEventListener('pointerup', peekBack, true);\nwindow.lxOpenCard = openCard;\nwindow.lxCardNow = function () { return cur || 0; };\nvar __oc = openCard;\nwindow.lxOpenCard = function (n) { __oc(n); markPanelTabs(); };\nwindow.lxCloseCard = closeCard;\ndocument.addEventListener('pointerdown', function (e) {\nif (!ringOpen) return;\nvar t = e.target;\nif (t && t.closest && (t.closest('.lx-n') || t.closest('.lx-fab') || t.closest('.lx-card') || t.closest('#lxPTabs'))) return;\ncloseRing();\n}, true);\ncardIdx.addEventListener('click', function () { backOr(closeCard); });\ncardClose.addEventListener('click', function () { backOr(closeCard); });\nvar HOSTW = null, FRAME = null;\ntry {\nif (window.parent && window.parent !== window) {\nvar hd0 = window.parent.document;\ntry { FRAME = window.frameElement; } catch (e) { FRAME = null; }\nif (hd0 && hd0.body && FRAME && !(FRAME.classList && FRAME.classList.contains('lx-panel-frame'))) HOSTW = window.parent;\n}\n} catch (e) { HOSTW = null; }\nfunction lxPanel(on) {\nif (on) {\ndocument.documentElement.classList.add('is-panel');\ndocument.body.classList.add('is-panel');\nbuildPanelUI();\nif (!cardOpen) openCard(cur || 1);\n} else {\ndocument.documentElement.classList.remove('is-panel');\ndocument.body.classList.remove('is-panel');\ncloseCard(false);\nif (panelUI) { panelUI.remove(); panelUI = null; }\nif (panelClose) { panelClose.remove(); panelClose = null; }\n}\n}\nvar panelUI = null, panelClose = null;\nfunction buildPanelUI() {\nif (panelUI) return;\nvar css = document.getElementById('lxPanelCss');\nif (!css) {\ncss = document.createElement('style');\ncss.id = 'lxPanelCss';\ncss.textContent =\n'#lxPTabs{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;gap:0;padding:6px 8px calc(6px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(250,253,252,0),rgba(250,253,252,.92) 34%,#fafdfc);border-top:1px solid rgba(120,130,150,.12)}' +\n'#lxPTabs button{flex:1 1 0;min-width:0;padding:9px 2px 8px;border:0;background:none;font:400 11px/1.4 var(--serif);letter-spacing:.1em;color:#8e8e9c;position:relative}' +\n'#lxPTabs button.is-on{color:#2b4f48}' +\n'#lxPTabs button.is-on::after{content:\"\";position:absolute;left:50%;bottom:2px;width:16px;height:1.5px;margin-left:-8px;border-radius:1px;background:#7fc8b6}' +\n'#lxPClose{position:fixed;right:10px;top:calc(8px + env(safe-area-inset-top));z-index:61;width:34px;height:34px;padding:0;border:1px solid rgba(120,130,150,.2);border-radius:50%;background:rgba(255,255,255,.86);color:#5f6a72;font:400 16px/32px var(--sans);text-align:center;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +\n'#lxPClose.is-back{font-size:15px;line-height:32px}' +\n'html.is-host:not(.is-panel) body{min-height:0!important;padding:0!important;overflow:hidden}' +\n'html.is-panel.is-host body{display:flex;align-items:center;justify-content:center;padding:0 0 62px;box-sizing:border-box}' +'html.is-panel.is-host .lx-card{position:relative!important;inset:auto!important;width:calc(100% - 22px)!important;height:auto!important;max-height:78vh!important;border-radius:24px!important;display:flex!important;flex-direction:column!important;overflow:hidden!important;box-shadow:0 26px 60px -30px rgba(20,50,45,.45),0 0 0 1px rgba(120,140,150,.12)!important}' +'html.is-panel.is-host .lx-card-body{flex:1 1 auto!important;min-height:0!important;height:auto!important;max-height:none!important;overflow-y:auto!important;padding:6px 10px 14px!important}' +\n'html.is-host .lx-fab,html.is-host .lx-ring{display:none!important}';\ndocument.head.appendChild(css);\n}\npanelUI = document.createElement('div');\npanelUI.id = 'lxPTabs';\npanelUI.innerHTML = '<button data-n=\"1\">状态</button><button data-n=\"2\">日历</button><button data-n=\"3\">计划</button><button data-n=\"4\">自由</button><button data-n=\"5\">查手机</button>';\npanelUI.addEventListener('click', function (e) {\nvar b = e.target.closest('button[data-n]');\nif (!b) return;\nopenCard(+b.getAttribute('data-n'));\n});\ndocument.body.appendChild(panelUI);\npanelClose = document.createElement('button');\npanelClose.id = 'lxPClose';\npanelClose.type = 'button';\npanelClose.textContent = '×';\npanelClose.addEventListener('click', function () {\nbackOr(function () {\nif (HOSTW) HOSTW.postMessage({ __lx: 'close' }, '*');\nelse lxPanel(false);\n});\n});\ndocument.body.appendChild(panelClose);\nmarkPanelTabs();\n}\nfunction markPanelTabs() {\nif (!panelUI) return;\nvar bs = panelUI.querySelectorAll('button');\nfor (var i = 0; i < bs.length; i++) bs[i].classList.toggle('is-on', +bs[i].getAttribute('data-n') === cur);\n}\nwindow.lxPanel = lxPanel;\n/* 旧的内嵌浮球已移除：楼层里的球统一由「悬浮球·脚本库版.js」挂在酒馆页面上 */\nwindow.addEventListener('resize', function () {\nif (!fabPos.edge) fabPos.x = clamp(fabPos.x, 0, W());\nplaceFab();\nsyncH();\nif (ringOpen) layoutRing();\n});\n})();\n(function () {\nfunction one(s) { return document.querySelector(s); }\nfunction on(q) { return !!(q && q.classList && q.classList.contains('is-on')); }\nwindow.lxCardDepth = function (n) {\nif (n === 5) return on(one('.ph-dt')) ? 1 : 0;\nif (n === 2) {\nvar e = one('.lx-cal-editor');\nif (e && !e.hasAttribute('hidden')) return 1;\nvar c = one('.lx-cal');\nif (c && c.classList.contains('is-editing')) return 1;\nif (on(one('.lx-c-pop'))) return 1;\n}\nreturn 0;\n};\nwindow.lxCardBack = function (n) {\nif (n === 5 && on(one('.ph-dt'))) {\nvar b = one('.ph-dt-back');\nif (b) { b.click(); return true; }\n}\nif (n === 2) {\nvar e = one('.lx-cal-editor');\nif (e && !e.hasAttribute('hidden')) {\nvar x = e.querySelector('.lx-ce-act[data-do=\"close\"]');\nif (x) { x.click(); return true; }\n}\nvar c = one('.lx-cal');\nif (c && c.classList.contains('is-editing')) {\nvar ed = one('.lx-cal-edit');\nif (ed) { ed.click(); return true; }\n}\nif (on(one('.lx-c-pop'))) {\nvar cell = one('.lx-c-day.is-open');\nif (cell) { cell.click(); return true; }\n}\n}\nreturn false;\n};\n})();\n</script>\n<script>(function () {\nvar HIST=HISTP(\"1-1=1823 · 匈牙利诗人裴多菲出生|1927 · 诺贝尔经济学奖得主弗农·史密斯出生;1-2=1860 · 奥本勒维耶宣布发现了“祝融星”|1920 · 美国科幻小说作家艾萨克·阿西莫夫出生;1-3=1823 · 英国工程师罗伯特·怀特黑德出生|1892 · 英国作家约翰·罗纳德·瑞尔·托尔金出生;1-4=1643 · “物理学之父”、发现和阐述三大运动定律的艾萨…|1940 · 诺贝尔物理学奖得主约瑟夫森出生;1-5=1922 · 南极探险家欧内斯特·沙克尔顿逝世|1933 · 金门大桥在旧金山湾开工;1-6=1838 · 美国人塞缪尔·莫尔斯首次公开示范电报|1852 · 布莱叶点字法的发明者布莱叶逝世;1-7=1991 · 林莉获我国第一个世界游泳冠军;1-8=1037 · 中国宋代诗人苏轼出生;1-9=1959 · 诺贝尔和平奖得主里戈贝尔塔门楚出生|1998 · 诺贝尔化学奖得主福井谦一逝世;1-10=1926 · 中国报刊出版家英敛之逝世|1945 · 德国解剖学家冈瑟·冯·哈根斯出生;1-11=1569 · 英格兰首次发行彩票|1787 · 天王星的两颗卫星被发现;1-12=1976 · 英国侦探小说作家阿加莎·克里斯蒂逝世|2005 · 美国成功发射彗星探测飞船深度撞击号;1-13=1864 · 诺贝尔物理学奖获得者威廉·维恩出生|1908 · 中、英、德签订《津浦铁路借款合同》;1-14=1875 · 诺贝尔和平奖得主阿尔贝特·施韦泽出生|1925 · 日本剧作家剧作家，记者，电影制作人，电影演员…;1-15=1759 · 大英博物馆正式对公众开放|1891 · 苏联诗人曼德尔施塔姆出生;1-16=1838 · 德国哲学家弗朗兹·布伦塔诺出生|1885 · 中国作家、鲁迅之弟周作人出生于浙江绍兴;1-17=1786 · 法国天文学家梅尚发现了恩克彗星|1911 · 诺贝尔经济学奖得主乔治·斯蒂格勒出生;1-18=1902 · 慈禧太后第一次撤帘露面，公开召见各国驻华使节|1992 · 邓小平南方视察，发表著名的“南方谈话”;1-19=1736 · 瓦特蒸汽机的发明者瓦特出生;1-21=1911 · 美国首次提出癌肿瘤是病毒所致|1954 · 核动力潜艇“鹦鹉螺”号下水;1-22=1788 · 英国诗人、《唐璜》的作者乔治·戈登·拜伦出生|2009 · 中国著名武侠小说作家梁羽生逝世;1-23=1907 · 获得诺贝尔物理学奖的汤川秀树出生|1957 · 世界上第一台醉酒呼吸分析仪在瑞典使用;1-24=1791 · 法国雕塑家法尔科内逝世;1-25=1759 · 18世纪著名苏格兰诗人罗伯特·彭斯出生|1874 · 英国小说家、戏剧家毛姆出生;1-26=1210 · 中国著名爱国诗人陆游逝世|1953 · 美国索尔克博士制成小儿麻痹症免疫新疫苗;1-27=1756 · 奥地利作曲家、“音乐神童”莫扎特出生|1832 · 英国作家、数学家路易斯·卡罗出生;1-28=1887 · 波兰钢琴家阿图尔·鲁宾斯坦出生|1939 · 爱尔兰诗人、剧作家威廉·巴特勒·叶芝逝世;1-29=1859 · 哈佛大学天文台的首任台长威廉·邦德逝世|1916 · 德军首次动用飞艇袭击巴黎;1-30=1595 · 威廉·莎士比亚的《罗密欧与朱丽叶》首演|1946 · 联合国大会在伦敦召开首次会议;1-31=1870 · 美国大都会艺术博物馆建立|1958 · 美国发射第一颗人造地球卫星探险者一号;2-1=1894 · 奥斯卡最佳导演奖得主约翰·福特出生|2012 · 诺贝尔文学奖得主维斯瓦娃·辛波丝卡逝世;2-2=1901 · 立陶宛小提琴家亚莎·海菲兹出生|1977 · 世界杯主题曲《Wakawaka》演唱者夏奇拉…;2-3=1468 · 西方铅活字印刷术发明人古登堡逝世|1899 · 中国著名小说家、戏剧家、杰出语言大师老舍出生;2-4=1894 · 萨克斯风发明者阿道夫·萨克斯逝世|1906 · 冥王星的发现者克莱德·威廉·汤博出生;2-6=1903 · 世界著名钢琴家克劳迪奥·阿劳出生;2-7=1812 · 英国小说家查尔斯·狄更斯出生;2-8=1828 · 法国科幻小说先驱儒勒·凡尔纳出生|1918 · 赫里克发表第一张记录心脏功能的心电图;2-9=1846 · 德国汽车工程师威廉·迈巴赫出生|1881 · 俄国作家陀思妥耶夫斯基逝世;2-10=1837 · 俄国诗人普希金逝世|1890 · 俄罗斯小说家帕斯捷尔纳克出生;2-11=1847 · 美国发明家爱迪生出生|1908 · 爱迪生获得发明电影放映机专利权;2-12=1924 · 考古学家打开古埃及法老图坦卡蒙的石棺|712 · 唐朝诗人杜甫出生;2-13=1910 · 晶体管的发明者威廉·肖克利出生|1928 · 英国医学家弗莱明在一次意外的实验中发现青霉素;2-14=1876 · 亚历山大·贝尔获得电话的专利|1946 · 世界上第一台电子多用途计算机诞生;2-15=1874 · 英国南极探险家欧内斯特·沙克尔顿出生|1950 · 香港电影导演徐克出生;2-16=1956 · 波兰著名钢琴家约瑟夫·霍夫曼逝世;2-18=1745 · 意大利发明家亚历山德罗·伏特出生|1885 · 《哈克贝利·费恩历险记》在美国出版;2-19=1865 · 楼兰古城发现者斯文·赫定出生|1951 · 1947年诺贝尔文学奖得主纪德逝世;2-20=1877 · 著名芭蕾舞剧《天鹅湖》在莫斯科大剧院首演|1907 · 诺贝尔化学奖得主亨利·莫瓦桑逝世;2-21=1804 · 世界上第一台蒸汽机车亮相|1832 · 英国探险远征队发现了格陵兰岛;2-22=1788 · 德国哲学家亚瑟·叔本华出生|1875 · 法国画家让-巴蒂斯·卡米耶·柯洛逝世;2-23=1455 · 约翰·古腾堡用活字印刷机第一次印刷了《圣经》;2-24=1942 · 美国之音正式开播|303 · 戴克里先发布首个逼害基督徒的法令;2-25=1715 · 中国小说家蒲松龄逝世|1917 · 英国小说家安东尼·伯吉斯出生;2-26=1808 · 法国雕塑家奥诺雷·杜米埃出生|1913 · 严珊珊成为中国第一位电影女演员;2-27=1902 · 美国小说家斯坦贝克出生|1932 · 美国好莱坞著名电影演员伊丽莎白·泰勒出生;2-28=1999 · 中国著名诗人、作家、世纪老人冰心逝世;3-1=1892 · 日本短篇小说巨匠芥川龙之介出生|1909 · 人类首次到达北极;3-2=1930 · 英国著名小说家劳伦斯在法国逝世|1969 · 协和式飞机首次飞行;3-3=1847 · 美国发明家、电话发明人亚历山大·贝尔出生|1901 · 斯文·赫定发现了消失了两千多年的楼兰古国遗址;3-4=1852 · 俄国著名作家果戈理逝世|1925 · 法国音乐家，指挥家保罗·莫里哀出生;3-5=1827 · 电池发明者亚历山德罗·伏特逝世;3-6=1475 · 意大利雕塑家、“文艺复兴三杰”之一的米开朗基…|1806 · 英国女诗人伊丽莎白·芭蕾特·布朗宁出生;3-7=1979 · 旅行者1号发现木星是带有光环的行星|1988 · 中国发射成功一颗实用通信地球卫星;3-8=1952 · 人类第一次成功地使用机械心脏;3-9=1851 · 电流磁效应的发现者汉斯·奥斯特逝世;3-10=1876 · 贝尔发明电话|1924 · 中国武侠小说作家金庸出生;3-11=1928 · 中国著名评剧及小品演员赵丽蓉出生;3-12=1929 · 可口可乐的发明者阿萨·坎德勒逝世|1999 · 世界著名小提琴演奏家梅纽因逝世;3-13=1781 · 英国天文学家威廉·赫歇尔宣布发现了天王星|1996 · 波兰电影大师基耶斯洛夫斯基逝世;3-14=1932 · 柯达相机发明者伊斯曼逝世|1983 · 石油输出国组织成员首次同意削减石油价格;3-15=1493 · 哥伦布第一次出航“发现新大陆”后返回西班牙|1937 · 美国小说作家洛夫克拉夫特逝世;3-16=1926 · 戈达德在马萨诸塞州发射了世界上第一枚液体火箭;3-17=1901 · 电影音乐制作大师阿尔弗雷德·纽曼出生|1912 · 梅兰芳首演京剧《木兰从军》;3-18=1910 · 第一架水上飞机试飞成功;3-19=1932 · 澳大利亚悉尼港湾大桥举行通车典礼|2008 · 英国科幻小说家亚瑟·查理斯·克拉克逝世;3-20=1915 · 世界著名钢琴演奏师斯维亚托斯拉夫·里赫特出生|罗马诗人奥维德出生;3-21=1685 · 德国作曲家巴赫出生|1762 · 法国天文学家拉卡伊逝世;3-22=1832 · 德国诗人歌德逝世|1990 · 美国雅芳公司首次将传销引入中国内地市场;3-23=1842 · 法国著名作家、小说《红与黑》作者司汤达逝世|19046 · 美国奥斯卡影后琼·克劳馥出生;3-24=1776 · 英国钟表匠，经纬仪发明者约翰·哈里森逝世|1993 · 苏梅克-列维九号彗星被发现;3-25=1947 · 英国钢琴摇滚乐手埃尔顿·约翰出生;3-26=1874 · 美国诗人罗伯特·弗罗斯特出生于美国旧金山|1892 · 美国著名诗人沃尔特·惠特曼逝世;3-27=1845 · 首届诺贝尔物理学奖得主伦琴出生|2007 · 2008北京奥运会奖牌样式发布;3-28=1802 · 德国天文学家奥伯斯发现智神星|1871 · 社会主义的早期实验巴黎公社正式建立，影响广大…;3-29=1853 · 英国发明家汤姆森出生|1912 · 英国极地探险家罗伯特·斯科特逝世;3-30=1844 · 法国诗人保尔·魏尔伦出生|1981 · 美国《读者文摘》的创刊人德威特·华莱士逝世;3-31=1855 · 英国小说家《简·爱》的作者夏洛蒂·勃朗特逝世|1889 · 埃菲尔铁塔建成;4-3=1916 · 中国卫星测量、控制技术的奠基人之一陈芳允出生|1933 · 人类驾驶飞机首次成功飞越世界最高峰珠穆朗玛峰;4-4=1814 · 拿破仑第一次退位|1974 · 地图四色定理研究成功者丁西林逝世;4-5=1803 · 贝多芬创作的《D大调第二交响曲》首次公演|1997 · 美国诗人艾伦·金斯伯格逝世;4-6=1878 · 德国诗人埃里希·米萨姆出生|1890 · 荷兰飞机设计师安东尼·福克出生;4-8=1896 · 交通大学(西安交通大学和上海交通大学的前身)…|1946 · 香港电影演员、导演黄百鸣出生;4-9=1821 · 法国著名诗人波德莱尔出生|1952 · 中国现代文学家、诗人、考古学家郭沫若接受斯大…;4-10=1813 · 拉格朗日中值定理发现者、法国数学家拉格朗日逝世;4-11=1971 · 中国现代数学家陈建功逝世|教育家孔子逝世;4-12=1840 · 法国小说家爱弥尔·左拉出生|1924 · 诺贝尔文学奖获得者泰戈尔来华讲学并访问中国;4-13=1906 · 诺贝尔文学奖获得者贝克特出生;4-14=1894 · 托马斯·爱迪生展示了其新发明活动电影放映机|1930 · 俄罗斯著名诗人马雅可夫斯基逝世;4-15=1755 · 第一部正式的英文辞典《约翰逊字典》出版|1765 · 俄国诗人罗蒙诺索夫逝世;4-17=1971 · 香港教育家、银行家林子丰逝世|1985 · 中国戏剧教育家、作家李伯钊逝世;4-18=1949 · 美国数学家、普林斯顿大学教授费弗曼出生于美国…|1995 · 中科院院士王玺研究超导体实验成功;4-19=1947 · 美国著名钢琴家默里·佩拉希亚出生;4-20=1862 · 巴斯德首次完成巴氏消毒法测试|1949 · 世界保卫和平大会第一次会议开幕;4-21=1882 · 诺贝尔物理学奖得主布里奇曼出生|1965 · 1947年的诺贝尔物理学奖得主阿普尔顿逝世;4-22=1898 · 严复译著《天演论》出版，提出“物竞天择，适者…|1993 · 东北大学复校，张学良为名誉校长;4-23=1902 · 诺贝尔文学奖获得者拉克斯内斯出生;4-24=1800 · 美国国会图书馆成立|1845 · 瑞士诗人施皮特勒出生;4-25=1719 · 丹尼尔·笛福的《鲁宾逊漂流记》出版|1900 · 诺贝尔物理学奖得主沃尔夫冈·泡利出生;4-26=1911 · 中国清华大学建校;4-27=1791 · 美国发明家塞缪尔·莫尔斯出生|1972 · 阿波罗16号月球考察成功;4-28=1908 · 德国商人奥斯卡·辛德勒出生;4-30=1777 · 德国数学家高斯出生|1979 · 中国天文学家戴文赛逝世;5-1=1994 · 巴西一级方程式赛车车手埃尔顿·塞纳逝世|2008 · 世界最长的跨海大桥之一的中国杭州湾跨海大桥通车;5-2=1945 · 中国第一部新歌剧《白毛女》上演;5-3=1492 · 意大利航海家哥伦布发现牙买加|1707 · 英国小说家亨利·菲尔丁出生;5-4=1825 · 英国生物学家赫胥黎出生|1997 · 中国教育家、作家、翻译家李霁野逝世;5-5=1996 · 中国现代诗人、文学家艾青逝世;5-6=1862 · 美国作家、哲学家，超验主义代表人物亨利·戴维…;5-7=1812 · 英国诗人和编剧罗勃特·勃朗宁出生|1861 · 印度诗人拉宾德拉纳特·泰戈尔出生;5-8=1654 · 德国马德堡市进行马德堡半球实验|1880 · 法国批判现实主义小说家居斯塔夫·福楼拜逝世;5-9=1805 · 德国诗人、戏曲家弗里德里希·席勒逝世;5-10=1961 · 香港电影导演李力持出生;5-11=1904 · 西班牙超现实主义画家萨尔瓦多·达利出生|1916 · 西班牙作家卡米洛·何塞·塞拉出生;5-12=1949 · 第一次柏林危机结束;5-13=1840 · 法国19世纪著名的现实主义小说家阿尔封斯·都…|1857 · 诺贝尔生理学或医学奖得主，英国医生罗纳德·罗…;5-14=1876 · 著名画家陈半丁出生;5-15=1918 · 鲁迅发表小说《狂人日记》;5-16=1941 · 《解放日报》在延安创刊|1958 · 美国第二通讯社合众国际社建成;5-17=1846 · 阿道夫·萨克斯为萨克斯管取得发明专利|1865 · 《国际电报公约》签订，国际电报联盟成立;5-18=1895 · 中国通俗小说家张恨水出生;5-19=1762 · 德国哲学家费希特出生;5-20=325 · 第一次尼西亚公会议举行;5-21=1860 · 荷兰病理学家、心电图发明者威廉·埃因托芬出生|1884 · 美国自由女神像安装竣工;5-22=1859 · 侦探小说作家阿瑟·柯南·道尔出生;5-23=1908 · 1972年诺贝尔物理学奖得主约翰·巴丁出生;5-24=1844 · 萨缪尔·摩尔斯试验成功世界上第一份电报|1883 · 美国悬索桥纽约布鲁克林大桥通车;5-25=1865 · 荷兰物理学家塞曼出生;5-26=1896 · 美国记者查尔斯·道创造的股票指数道琼斯指数首…;5-27=1905 · 马相伯创立复旦大学前身复旦公学|1919 · 美国海军NC-4型水上飞机首次横渡大西洋成功;5-28=1787 · 德国音乐家列奥波尔得·莫扎特逝世|1998 · 中国核物理学家赵忠尧逝世;5-29=1866 · 中国晚清小说家吴趼人出生;5-30=1975 · 中国第一次发现古生代地层油田;5-31=1819 · 美国著名诗人沃尔特·惠特曼出生|1984 · 南疆铁路全线通车;6-1=1831 · 詹姆斯·克拉克·罗斯发现北磁极|1979 · 诺贝尔医学奖得主福斯曼去世;6-2=1840 · 英国诗人托马斯·哈代出生|1896 · 马可尼获得他发明的无线电技术的专利;6-3=1965 · 爱德华·怀特执行美国首次太空行走任务;6-4=1916 · 诺贝尔生理医学奖得主罗伯·佛契哥特出生|1990 · 美国首次实行安乐死;6-5=1819 · 发现海王星的约翰·柯西·亚当斯出生|1910 · 短篇小说大师欧·亨利去世;6-6=1683 · 英国牛津大学阿什莫尔博物馆建立|1799 · 俄国诗人、现实主义奠基人普希金诞生;6-7=1914 · 第一艘货船通过巴拿马运河|1956 · 中国运动员陈镜开打破最轻量级挺举世界纪录;6-8=1916 · DNA双螺旋结构的发现者之一克里克出生;6-9=1881 · 唐山至胥各庄运煤铁路建成|1894 · 唐老鸭在迪士尼动画片中首次亮相;6-10=1904 · 中国建筑师、诗人林徽因出生于浙江杭州|1907 · 卢米埃尔兄弟发明彩色照片制作工艺;6-11=2013 · 神舟十号飞船发射升空;6-12=1978 · 中国现代著名作家、诗人郭沫若逝世;6-13=1865 · 爱尔兰诗人威廉·巴特勒·叶芝出生|1905 · 中国近现代著名作曲家、钢琴家冼星海出生;6-14=1736 · 库仑定律发现者查利·奥古斯丁·库仑出生|1868 · 人类血型发现者卡尔·兰德施泰纳出生;6-15=1667 · 人类历史上首次输血治疗在法国进行|1889 · 罗马尼亚诗人米哈伊·艾米内斯库逝世;6-16=1977 · 火箭专家冯·布劳恩去世|2012 · 神舟九号飞船发射;6-17=1882 · 俄国音乐家斯特拉文斯基出生;6-18=1845 · 法国生物学家诺奖得主拉韦朗出生|1929 · 德国哲学家尤尔根·哈贝马斯出生;6-19=1909 · 日本小说家太宰治出生|1985 · 考古学家夏鼐逝世;6-20=1990 · 亚洲最大汽车试验场在襄樊建成|2005 · 诺贝尔物理学奖得奖者杰克·基尔比去世;6-21=2009 · 历史上首次太阳在夏至日直射北回归线中点;6-23=1881 · 细胞学说的创始人施莱登逝世|1889 · 俄罗斯女诗人阿赫玛托娃出生;6-24=1901 · 毕加索作品首次在巴黎展出|1991 · 中国首座脉冲反应堆建成;6-25=1903 · 英国作家、《1984》作者乔治·奥威尔出生|1907 · 德国物理学家延森出生;6-26=1824 · 热力学温标的发明者威廉·汤姆森出生|1943 · 血型的发现者兰德施泰纳去世;6-27=1970 · 美国首次使用新式C前5银河运输机|战国时期楚国诗人屈原逝世;6-28=1902 · 美国国会通过议案决定开凿巴拿马运河|2008 · 北京奥运会主场馆鸟巢竣工;6-29=1900 · 诺贝尔奖金基金会成立|2001 · 青藏铁路开工典礼举行;6-30=1953 · 中国第一次全国人口普查|1958 · 中国第一座实验性重水型原子反应堆并正式运转;7-1=1646 · 德国科学家、发现了微积分的莱布尼茨出生|1911 · 波兰化学家C.丰克发现维生素并命名;7-2=1704 · 清代戏曲作家、诗人洪昇逝世|1961 · 美国小说家海明威逝世;7-3=1876 · 中国第一条铁路淞沪铁路正式通车运营|1898 · 京师大学堂成立;7-4=1804 · 美国著名小说家霍桑出生;7-5=1687 · 牛顿发表《自然哲学的数学原理》|1893 · 《辞海》出版的主编舒新城出生;7-6=1962 · 美国小说家福克纳逝世;7-7=1967 · 英国电影演员费雯·丽去世;7-8=1822 · 英国浪漫主义诗人珀西·比希·雪莱逝世|1986 · 中国国内卫星通信网建成;7-10=1929 · 张学良武力接管中东铁路中苏断绝外交|1932 · 安全剃刀发明人坎普·吉列去世;7-11=1962 · 人造卫星首次播送全球电视|1979 · 美国“天空实验室”烧毁;7-12=1854 · 科达照相机发明者乔治·伊士曼出生|1904 · 智利诗人聂鲁达诞辰;7-13=1930 · 第一届世界杯在乌拉圭开幕|1954 · 玻璃纸发明人布兰德伯格逝世;7-14=1966 · 美国男演员马修·福克斯出生|2010 · 古典音乐指挥家查尔斯·马克拉斯爵士逝世;7-15=1606 · 荷兰画家伦勃朗出生|1904 · 俄国作家安东·巴甫洛维奇·契诃夫逝世;7-16=1872 · 挪威极地探险家罗尔德·亚孟森出生|1935 · 中国电影业奠基者之一郑正秋逝世;7-17=1976 · 第21届奥运会在蒙特利尔举行;7-18=1955 · 第一座迪士尼乐园正式向公众开放|1980 · 印度发射人造地球卫星成功;7-19=1893 · 苏联诗人马雅可夫斯基诞生于格鲁吉亚库塔伊斯省…|1952 · 第15届奥运会在芬兰赫尔辛基举行;7-20=1864 · 瑞典诗人卡尔费尔特诞生在达拉那省南部一个农民…|1969 · 人类实现首次登月;7-21=1796 · 苏格兰诗人罗伯特·彭斯逝世，他的诗歌歌颂了故…|1970 · 埃及阿斯旺水坝竣工;7-22=1888 · 1952年诺贝尔医学奖获得者瓦克斯曼诞生|1949 · 电影配乐作曲家、钢琴家亚伦·孟肯出生;7-23=1888 · 美国著名侦探小说家雷蒙德·钱德勒出生|1921 · 中国共产党第一次全国代表大会召开;7-24=1828 · 世界第一台打字机诞生;7-25=1946 · 比基尼泳装首次亮相|1992 · 巴塞罗那奥运会开幕;7-26=1954 · 中国首批国产飞机试飞;7-27=1841 · 俄国著名的浪漫派诗人莱蒙托夫逝世|1958 · 包兰铁路通车;7-28=1914 · 第一次世界大战开始|2004 · 黄河站是中国在北极建立的第一个科学考察站;7-29=1948 · 伦敦奥运会开幕|1983 · 葛洲坝二江水电站建成;7-30=1818 · 英国小说家、《呼啸山庄》作者艾米莉·勃朗特出生|1932 · 中国首次参加奥运会;7-31=1886 · 匈牙利作曲家、“钢琴之王”李斯特逝世|1891 · 爱迪生申请到电影摄影机的专利权;8-1=1774 · 约瑟夫·普里斯特利发现氧气|1997 · 苏联钢琴家里赫特逝世;8-2=1892 · 华纳兄弟电影公司创办人杰克·华纳出生|1922 · 电话发明者亚历山大·贝尔在加拿大去世;8-3=1492 · 哥伦布首次远航|1860 · 苏格兰发明家威廉·肯尼迪·迪克森出生;8-4=1941 · 中国现代著名小说家许地山去世|1996 · 第26届亚特兰大奥运会在美国亚特兰大落下帷幕;8-5=1930 · 首个登月的宇航员尼尔·奥尔登·阿姆斯特朗出生|1987 · 我国第一次为国外提供卫星搭载服务;8-6=1881 · 发明青霉素的弗莱明出生|1932 · 威尼斯国际电影节创办;8-7=1661 · 清初小说戏剧评论家金圣叹逝世|1941 · 印度诗人泰戈尔逝世;8-8=1901 · 美国物理学家欧内斯特·劳伦斯出生|1902 · 英国物理学家、量子力学奠基人之一保罗·狄拉克…;8-9=1962 · 诺贝尔文学奖得主赫尔曼·黑塞逝世|2001 · 中国首次利用机器人进行远程脑外科手术;8-10=1990 · 麦哲伦号太空探测器进入金星轨道|1991 · 首次世界华商大会在新加坡首都新加坡举行;8-12=1887 · 诺贝尔物理学奖得主埃尔温·薛定谔出生|1908 · “t型”福特牌汽车问世;8-13=1899 · 美国著名电影导演希区柯克诞生|1912 · 人类首次发现癌细胞;8-14=1992 · 长征二号火箭发射澳星成功|1997 · 美国和南非科学家发现最早的人类足迹;8-15=1771 · 英国著名历史小说家司各特出生|1896 · 诺贝尔生物或医学奖得主格蒂·科里出生;8-16=1743 · 拳击冠军杰克·布劳顿首次制定了拳击规则|1832 · 心理学实验室的创立者威廉·冯特出生;8-17=1978 · 三名美国人驾驶气球首次横渡大西洋|1982 · 中美发表《八一七公报》;8-18=1868 · 法国天文学家皮埃尔·让森首次发现氦元素|1922 · 法国小说家阿兰·罗布-格里耶出生;8-19=1871 · 美国飞机设计师奥维尔·莱特诞生|1985 · 北回归线标志塔在广州落成;8-20=1913 · 诺贝尔生理或医学奖得主罗杰·斯佩里出生|1936 · 诺贝尔化学奖得主白川英树出生;8-21=1609 · 人类第一架天文望远镜诞生|1999 · 世界集邮展览在北京开幕，首次在中国举办;8-22=1647 · 压力锅、离心泵的发明者丹尼斯·帕平出生|1989 · 第一个海王星光环被发现;8-23=1960 · 美国音乐家奥斯卡·汉默斯坦二世逝世;8-24=1966 · 中国现代小说家老舍在北京投湖自尽|2006 · 冥王星降级至矮行星;8-25=1960 · 1960年罗马奥运会开幕;8-26=1973 · 中国第一台百万次计算机试制成功|1974 · 联合制碱技术的发明者侯德榜逝世;8-27=1875 · 镓元素被发现|1910 · 爱迪生发明有声电影;8-28=1749 · 德国诗人歌德出生|1878 · 诺贝尔生理医学奖得主乔治·惠普尔出生;8-29=1831 · 法拉第发现电磁感应定律|1885 · 第一辆摩托车在德国问世;8-30=1956 · 毛泽东发表“球籍论”|1958 · 中国第一座原子反应堆回旋加速器开始运转;8-31=1920 · 德国实验心理学创始人威廉·冯特逝世|1998 · 朝鲜宣布发射首颗卫星“光明星1号”;9-1=1985 · 美国和法国发现泰坦尼克号号残骸;9-2=1919 · 著名诗人郭小川出生|1992 · 美国基因学家芭芭拉·麦克林托克逝世;9-3=1905 · 正电子的发现者卡尔·大卫·安德森出生|1966 · 中国考古学家和古文字学家陈梦家逝世;9-4=1905 · 中国第一条自主建设的干线铁路京张铁路开工|1934 · 诺贝尔经济学奖获得者克莱夫·格兰杰出生;9-5=1972 · 慕尼黑奥运会发生慕尼黑惨案|1997 · 诺贝尔和平奖获得者特蕾莎修女逝世;9-6=1892 · 英国物理学家爱德华·阿普尔顿出生|2007 · 意大利歌唱家鲁契亚诺·帕瓦罗蒂逝世;9-7=1860 · 美国素人画家摩西奶奶出生|1994 · 摄影家吴印咸逝世;9-8=1944 · 二战中，德国向英国首次发射V2火箭;9-9=1892 · 木卫五被发现|1922 · 粤汉铁路工人罢工;9-10=1892 · 美国物理学家阿瑟·康普顿出生|1983 · 瑞士物理学家费利克斯·布洛赫逝世;9-11=1862 · 美国著名短篇小说作家欧·亨利出生;9-12=1875 · 日本首位电影巨星尾上松之助出生|1981 · 意大利诗人埃乌杰尼奥·蒙塔莱逝世;9-13=1876 · 美国小说家舍伍德·安德森出生;9-14=1851 · 美国小说家库珀逝世|1959 · 北京火车站建成;9-15=1929 · 美国物理学家默里·盖尔曼出生|1969 · 香港演员袁洁莹出生;9-16=1932 · 诺贝尔生理或医学奖得主罗纳德·罗斯逝世;9-17=1935 · 美国小说作家肯·克西出生;9-19=1936 · 四届奥运会铁饼金牌得主阿尔弗雷德·厄特出生|1957 · 美国进行第一次地下核试验;9-20=1842 · 杜瓦瓶发明人詹姆斯·杜瓦出生|1946 · 首届戛纳国际电影节在法国戛纳举行;9-21=1866 · 英国小说家赫伯特·乔治·威尔斯出生|1985 · 武侠小说家古龙逝世;9-24=1852 · 蒸汽机推进的飞艇试飞成功|1930 · 美国登月宇航员约翰·杨出生;9-25=1644 · 光速发现者奥勒·罗默出生|1982 · 大卫·斯洛文斯基发现了第28个梅森素数;9-26=1889 · 德国著名哲学家马丁·海德格尔出生;9-27=1917 · 法国印象派画家埃德加·德加逝世|1971 · 中国内地演员李亚鹏出生;9-28=1934 · 法国电影演员碧姬·芭铎出生|2008 · 中国神舟七号载人航天飞船成功着陆;9-29=1899 · 圆珠笔发明人拉迪斯洛·比罗出生|1915 · 美国实现首次横贯大陆的无线电电话电话通话;9-30=1955 · 美国知名电影演员詹姆斯·迪恩逝世;10-1=1903 · 美国钢琴家弗拉基米尔·霍洛维茨出生|2000 · 悉尼奥运会闭幕;10-2=1852 · 诺贝尔化学奖得主威廉·拉姆塞出生|1909 · 中国第一条自主建设铁路京张铁路正式通车;10-3=1897 · 法国作家阿拉贡出生|1903 · 台湾画家蓝荫鼎出生;10-4=1918 · 日本诺贝尔化学奖得主福井谦一出生|1957 · 人类第一次成功发射人造卫星“卫星一号”;10-6=1937 · 诺贝尔生理医学奖得主马里奥·卡佩奇出生|1987 · 亚洲最大的图书馆—中国国家图书馆开馆;10-7=1986 · 美国发现最古老的恐龙化石;10-8=1905 · 中国现当代杰出诗人臧克家出生|1998 · 哈勃空间望远镜发现迄今最遥远的星系;10-9=1604 · 开普勒超新星首次被人发现|1974 · 德国商人奥斯卡·辛德勒逝世;10-10=1846 · 海王星的卫星海卫一被发现|1896 · 中国现代诗人萧三出生;10-11=1968 · 阿波罗7号发射升空，美国实现第一次三人太空任务|2012 · 莫言获诺贝尔文学奖;10-12=1968 · 1968年墨西哥城奥运会正式开幕|2005 · 中国自主研制的神舟六号飞船成功发射;10-13=1773 · 首次发现具有螺旋结构的星系M51;10-14=1927 · 英国男演员罗杰·摩尔出生;10-15=1923 · 意大利著名短篇小说家伊塔洛·卡尔维诺出生|1957 · 中国第一座跨长江大桥——武汉长江大桥通车;10-16=1846 · 人类首次公开使用乙醚止痛;10-17=1849 · 波兰钢琴演奏家肖邦逝世|1968 · 日本作家川端康成获诺贝尔文学奖;10-18=1931 · 美国发明家托马斯·阿尔瓦·爱迪生逝世|1954 · 德州仪器公司发布第一台晶体管收音机;10-19=1862 · 法国电影先驱奥奥古斯特·吕米埃出生|1943 · 人类首次成功分离出链霉素;10-20=1548 · 玻利维亚首都拉巴斯建成|1854 · 法国诗人阿尔蒂尔·兰波出生;10-21=1520 · 麦哲伦发现麦哲伦海峡|1833 · 瑞典化学家阿尔弗雷德·诺贝尔出生;10-22=1811 · 匈牙利钢琴家李斯特出生|1883 · 美国纽约大都会歌剧院首演;10-23=1942 · 美国作家和影视导演迈克尔·克莱顿出生;10-24=1923 · 张作霖创办的东北大学正式开学;10-25=1825 · 伊利运河落成|1931 · 美国纽约乔治·华盛顿大桥通车;10-27=1782 · 意大利音乐家尼科罗·帕格尼尼出生|1921 · 中国近代启蒙思想家、翻译家和教育家严复逝世;10-28=1886 · 自由女神像揭幕仪式|1965 · 美国圣路易弧形拱门竣工;10-29=1888 · 关于苏伊士运河的《君士坦丁堡公约》签订;10-31=1795 · 英国诗人约翰·济慈出生|1958 · 巴斯特尔纳克拒绝接受诺贝尔奖;11-1=1907 · 上海电影制片厂导演吴永刚出生;11-2=1815 · 英国数学家乔治·布尔出生|1980 · 韩国女演员金素妍出生;11-3=1954 · 中国台湾电影演员林青霞出生|1964 · 蓝田人头盖骨发现;11-4=1950 · 活跃于20世纪30年代至50年代的电影演员李…;11-5=1948 · 美国物理学家威廉·丹尼尔·菲利普斯出生|1971 · 香港演员及歌手梁汉文出生;11-6=1814 · 萨克斯风发明者阿道夫·萨克斯出生|1861 · 篮球运动的发明者詹姆斯·奈史密斯出生;11-7=1910 · 俄国伟大作家列夫·托尔斯泰逝世;11-8=1895 · 德国物理学家威廉·康拉德·伦琴首次发现X射线;11-9=1994 · 德国科学家发现新的元素𫟼;11-11=1918 · 第一次世界大战结束;11-13=1868 · 意大利歌剧作曲家罗西尼逝世;11-14=1840 · 法国印象派画家莫奈出生|1912 · 美籍华裔结构工程师林同炎出生;11-15=2002 · 柏林奥运会男子马拉松金牌得主孙基祯逝世;11-16=1904 · 约翰·弗莱明发明真空管|1957 · 中国运载火箭技术研究院在北京成立;11-17=1869 · 贯通地中海与红海的苏伊士运河正式通航|1917 · 法国雕塑家罗丹逝世;11-18=1906 · 美国科学家乔治·沃尔德出生|1922 · 法国作家普鲁斯特逝世;11-19=1907 · 香港电影制作者邵逸夫出生|1931 · 中国诗人徐志摩逝世;11-20=1764 · 德国数学家哥德巴赫逝世|1910 · 俄国伟大作家列夫·托尔斯泰逝世;11-21=1783 · 孟格菲兄弟进行了第一次载人热气球飞行|1877 · 爱迪生宣布发明留声机;11-22=1819 · 英国小说家乔治·艾略特出生|1902 · 尚未完工的纽约威廉斯堡大桥起火;11-23=1954 · 英国工程师罗斯·布朗出生;11-24=1993 · 中国物理学家周培源逝世|2004 · 香港填词人、作家黄沾逝世;11-25=1950 · 丹麦作家延森逝世|727 · 唐代杰出的天文学家僧一行逝世;11-26=1855 · 波兰诗人亚当·密茨凯维奇逝世|1965 · 法国发射该国的第一枚人造卫星;11-27=1895 · 法国作家小仲马逝世;11-28=1694 · 日本江户时代诗人松尾芭蕉逝世|1829 · 俄国钢琴家安东·鲁宾斯坦出生;11-29=1924 · 意大利歌剧作曲家贾科莫·普契尼逝世|1973 · 中国甘肃发现完整剑齿象化石;11-30=1937 · 英国电影导演雷德利·斯科特出生;12-1=1716 · 法国雕塑家法尔科内出生|1878 · 美国白宫由电话发明人贝尔亲自安装首部电话;12-2=1929 · 北京周口店发现北京猿人头盖骨|1942 · 美国建立了世界上第一座核反应堆;12-3=1784 · 英格兰作家、文学评论家和诗人塞缪尔·约翰逊逝世|1877 · 近代文学家、国学大师、考古学家王国维出生;12-4=1931 · 巴金完成长篇小说《家》|1960 · 奥运射击冠军王义夫出生;12-5=1492 · 欧洲航海家哥伦布率领船队首次在海地岛登陆;12-6=1877 · 《华盛顿邮报》开始出版|1877 · 发明大王爱迪生展出世界上第一台留声机;12-7=1896 · 中国现代小说家、散文家郁达夫出生;12-8=1765 · 美国轧棉机的发明者伊莱·惠特尼出生|1861 · 法国早期电影艺术家梅里爱出生;12-9=1608 · 英国作家、诗人约翰·弥尔顿出生|1968 · 世界上第一只鼠标面世;12-10=1830 · 美国女诗人艾米莉·狄金森出生|1896 · 阿尔弗雷德·贝恩哈德·诺贝尔逝世;12-11=1754 · 清代小说家吴敬梓逝世|1981 · 中国首次举办托福考试;12-12=1642 · 荷兰航海家亚伯·塔斯曼发现新西兰;12-13=1797 · 德国诗人和散文家海因里希·海涅出生|2009 · 美国诺贝尔经济学奖第一人萨缪尔森逝世;12-14=2017 · 著名作家、诗人余光中先生逝世;12-15=1852 · 天然放射性的发现者亨利·贝克勒尔出生|1901 · 马可尼发明无线电;12-16=1775 · 英国著名女性小说家简·奥斯丁出生|1890 · 人类第一次利用血清注射治疗疾病获得成功;12-17=1891 · 现代著名学者、诗人胡适出生|1902 · 京师大学堂正式开学;12-18=1987 · 我国制成第一部完全国产化机器人;12-19=1742 · 瑞典著名化学家舍勒出生|1898 · 中国作家、文学史家郑振铎出生;12-20=1967 · 电影演员关宏达逝世|1968 · 美国小说家约翰·斯坦贝克逝世;12-21=1908 · 阿拉伯国家最早创办的大学——开罗大学成立|1954 · 我国首次提出“实现四个现代化”;12-22=1808 · 贝多芬第五交响曲在维也纳剧院首演|1858 · 意大利歌剧作家吉亚卡摩·普契尼出生;12-23=1903 · 图书馆学家、目录学家钱亚新出生|1972 · 苏联著名飞机设计师安德烈·图波列夫逝世;12-24=1935 · 著名女作家萧红出版《生死场》轰动上海文坛;12-25=1758 · 哈雷彗星第一次在人们预言的时间里出现|1949 · 美国奥斯卡影后西席·斯贝西克出生;12-26=1898 · 居里夫人发现镭|1916 · 蔡元培就任国立北京大学校长;12-27=1943 · 台湾电影制片人徐立功出生;12-28=1945 · 美国小说家德莱塞逝世|1990 · 新中国第一位女电影导演王苹逝世;12-29=1968 · 南京长江大桥正式建成通车;12-30=1948 · 美国细胞生物学家兰迪·谢克曼出生|2002 · 我国成功发射“神舟四号飞船”;12-31=1869 · 法国画家、野兽派创始人亨利·马蒂斯出生|2010 · 中国著名作家史铁生逝世;1-20=1259 · 英格兰议会首次举行会议|1876 · 波兰著名钢琴家约瑟夫·霍夫曼出生;2-17=1856 · 德国诗人海涅逝世;4-1=1873 · 俄国著名钢琴家拉赫马尼诺夫出生|1906 · 中国京汉铁路全线通车;4-2=1872 · 美国科学家、电报发明者莫尔斯逝世;4-7=1770 · 英国诗人华兹华斯出生|1805 · 贝多芬的《第三交响曲》在维也纳剧院首次公演;4-16=1867 · 飞机设计师维尔伯·莱特出生|1889 · 出演著名电影《摩登时代》的英国电影艺术家卓别…;4-29=1980 · 电影悬念大师阿尔弗雷德·希区柯克逝世;6-22=1988 · 中国著名小说家萧军去世;7-9=1905 · 中国第一部影片《定军山》开始拍摄|1956 · 著名电影演员汤姆·汉克斯出生;8-11=1945 · 中国第一次使用“解放军”名称;9-18=1924 · 中国国民党发表《北伐宣言》;9-23=1831 · 法拉第发明发电机|1879 · 第一个助听器被发明出来;10-5=1713 · 法国哲学家狄德罗出生|1897 · 中国土壤化学家虞宏正出生;10-26=1953 · 香港电影之父黎民伟逝世;10-30=1945 · 中国近代著名作曲家、钢琴家冼星海逝世;11-12=1840 · 法国著名法国雕塑艺术家奥古斯特·罗丹出生;2-29=1892 · 日本短篇小说巨匠芥川龙之介出生|1909 · 人类首次到达北极\");function HISTP(s){var o={},t=s.split(\";\");for(var i=0;i<t.length;i++){var p=t[i],j=p.indexOf(\"=\");if(j<0)continue;o[p.slice(0,j)]=p.slice(j+1).split(\"|\");}return o}\nvar LFEST = { '1-1': '春节', '1-15': '元宵', '2-2': '龙抬头', '3-3': '上巳',\n'5-5': '端午', '7-7': '七夕', '7-15': '中元', '8-15': '中秋',\n'9-9': '重阳', '10-1': '寒衣', '12-8': '腊八', '12-23': '小年' };\nvar LMONTH = { '正月': 1, '一月': 1, '二月': 2, '三月': 3, '四月': 4, '五月': 5, '六月': 6,\n'七月': 7, '八月': 8, '九月': 9, '十月': 10, '冬月': 11, '十一月': 11,\n'腊月': 12, '十二月': 12 };\nvar _lf2;\nfunction moonOf(date) {\nif (_lf2 === undefined) {\ntry { _lf2 = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', { month: 'long', day: 'numeric' }); }\ncatch (e) { _lf2 = null; }\n}\nif (!_lf2) return null;\ntry {\nvar ps = _lf2.formatToParts(date), o = {};\nfor (var i = 0; i < ps.length; i++) o[ps[i].type] = ps[i].value;\nvar d = parseInt(o.day, 10);\nif (!d) return null;\nreturn { m: LMONTH[String(o.month || '').replace(/闰/g, '')] || 0, mt: o.month || '', d: d };\n} catch (e) { return null; }\n}\nfunction phaseName(d) {\nif (d === 1) return '新月';\nif (d < 7) return '娥眉月';\nif (d <= 8) return '上弦月';\nif (d < 15) return '盈凸月';\nif (d === 15) return '满月';\nif (d <= 21) return '亏凸月';\nif (d <= 23) return '下弦月';\nif (d <= 29) return '残月';\nreturn '晦月';\n}\nfunction dayDate() {\nvar dd = document.body.getAttribute('data-date') || '';\nvar m = dd.match(/(\\d{4})-(\\d{2})-(\\d{2})/);\nif (m) return new Date(+m[1], +m[2] - 1, +m[3]);\nreturn new Date();\n}\nfunction dayKey() {\nvar dd = document.body.getAttribute('data-date') || '';\nvar m = dd.match(/(\\d{4})-(\\d{2})-(\\d{2})/);\nif (m) return (+m[2]) + '-' + (+m[3]);\nvar t = new Date();\nreturn (t.getMonth() + 1) + '-' + t.getDate();\n}\nfunction paint() {\nvar sys = document.body.getAttribute('data-cal') || 'greg';\nvar items = [], labText = '历史上的今天';\nif (sys === 'lunar') {\nlabText = '农历这一天';\nvar mo = moonOf(dayDate());\nif (mo) {\nvar fest = LFEST[mo.m + '-' + mo.d];\nitems = [mo.mt + ' · ' + (fest || phaseName(mo.d))];\n}\n} else if (sys === 'greg') {\nitems = (HIST[dayKey()] || []).slice(0, 2);\n}\nvar faces = document.querySelectorAll('.lx-status');\nfor (var f = 0; f < faces.length; f++) {\nvar face = faces[f];\nvar his = face.querySelector('.lx-hr-his');\nvar sub = face.querySelector('.lx-hr-his-sub');\nif (!his) continue;\nvar lab = his.parentNode.querySelector('.lx-hr-lab');\nvar ai = (his.textContent || '').trim();\nvar isDef = ai.indexOf('【') >= 0 || ai.indexOf('某年的今天') >= 0 || ai.indexOf('同一天的另一件') >= 0;\nvar mine = his.getAttribute('data-hx');\nvar mineSys = his.getAttribute('data-hxs');\nif (ai && !isDef && !(mine && ai === mine && mineSys === sys)) {\nif (sub) sub.style.display = '';\ncontinue;\n}\nif (!items.length) {\nhis.style.display = 'none';\nif (sub) sub.style.display = 'none';\nif (lab) lab.style.display = 'none';\ncontinue;\n}\nhis.style.display = '';\nif (lab) {\nlab.style.display = '';\nif (lab.textContent.trim() !== labText) lab.textContent = labText;\n}\nif (his.textContent.trim() !== items[0]) {\nhis.textContent = items[0];\nhis.setAttribute('data-hx', items[0]);\nhis.setAttribute('data-hxs', sys);\n}\nif (sub) {\nif (items[1]) {\nsub.style.display = '';\nif (sub.textContent.trim() !== items[1]) {\nsub.textContent = items[1];\nsub.setAttribute('data-hx', items[1]);\nsub.setAttribute('data-hxs', sys);\n}\n} else {\nsub.style.display = 'none';\n}\n}\n}\n}\npaint();\nsetTimeout(paint, 120);\nsetTimeout(paint, 600);\ndocument.addEventListener('visibilitychange', function () {\nif (document.visibilityState === 'visible') paint();\n});\ntry {\nnew MutationObserver(paint).observe(document.body, { attributes: true, attributeFilter: ['data-date'] });\n} catch (e) {}\nwindow.addEventListener('resize', function () { setTimeout(paint, 60); });\n})();\n</script>\n</body></html>\n";
  }

  function htmlDoc() {
    if (!HTML) HTML = LX_HTML();
    return HTML;
  }

  var VER = '2.9.5';
  var KEY = 'lxExtOrbPos8';
  var NAMES = { 1: '状态卡', 2: '日历', 3: '计划日记', 4: '自由卡', 5: '查手机', 6: '设置' };

  /* 全局开关（设置球里控制） */
  var SKEY = 'lxExtSet7';
  var SET = { wx: 1, clean: 1, anim: 1, tips: 1, warm: 1, upd: 1, hide: {} };
  try {
    var _sr = JSON.parse(localStorage.getItem(SKEY) || '{}');
    for (var _sk in SET) if (_sr[_sk] === 0 || _sr[_sk] === 1) SET[_sk] = _sr[_sk];
    if (_sr.hide && typeof _sr.hide === 'object') {
      for (var _hn = 2; _hn <= 6; _hn++) if (_sr.hide[_hn] === 1) SET.hide[_hn] = 1;
    }
  } catch (e0) {}
  function isHide(n) { return !!n && SET.hide && SET.hide[n] === 1; }
  function saveSet() { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) {} }
  function applySet() { try { document.body.classList.toggle('lxExtNoAnim', !SET.anim); } catch (e) {} }

  var ICONS = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="9" width="34" height="30" rx="7"/><path d="M14 19h13M14 27h19"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="11" width="34" height="30" rx="7"/><path d="M7 20h34M17 7v7M31 7v7"/><circle cx="17" cy="28" r="2" fill="#2c5750" stroke="none"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="7" width="28" height="34" rx="5"/><path d="M17 7v34"/><path d="M23 17h10M23 25h10M23 33h6"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 10h30v20l-10 8H9z"/><path d="M29 38v-8h10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="6" width="20" height="36" rx="6"/><path d="M20 11h8"/><circle cx="24" cy="35" r="2" fill="#2c5750" stroke="none"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 38s-14-9-14-18a7.5 7.5 0 0 1 14-4 7.5 7.5 0 0 1 14 4c0 9-14 18-14 18z"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 8l4.6 10.2 11 1.2-8.3 7.4 2 10.9L24 32.3l-9.3 5.4 2-10.9L8.4 19.4l11-1.2z"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M32 8a16 16 0 1 0 8 30 13 13 0 0 1-8-30z"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="13" width="32" height="22" rx="5"/><path d="M10 16l14 10 14-10"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 36l2-9L31 10l7 7-17 17z"/><path d="M17 15l7 7"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 13c-4-3-9-4-14-3v25c5-1 10 0 14 3 4-3 9-4 14-3V10c-5-1-10 0-14 3z"/><path d="M24 13v25"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" stroke="#2c5750" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="19" r="3"/><circle cx="24" cy="15.5" r="3"/><circle cx="31" cy="19" r="3"/><path d="M24 24c5 0 8.5 4.5 8.5 8.2 0 3-3.4 5-8.5 5s-8.5-2-8.5-5c0-3.7 3.5-8.2 8.5-8.2z"/></svg>'
  ];

  var MKEY = 'lxExtOrbMeta6';
  function cutc(s, n) { var a = []; s = String(s == null ? '' : s); for (var i = 0; i < s.length; i++) { var c = s.charAt(i); a.push(c); if (a.length >= n) break; } return a.join(''); }
  function metaDefaults() { var o = {}; o[0] = { i: '', n: '组件', img: '' }; for (var k = 1; k <= 6; k++) o[k] = { i: '0' + k, n: NAMES[k], img: '' }; return o; }
  function loadMeta() {
    var d = metaDefaults();
    try {
      var raw = localStorage.getItem(MKEY); if (!raw) return d;
      var got = JSON.parse(raw); if (!got) return d;
      for (var k2 = 0; k2 <= 6; k2++) {
        var g = got[k2]; if (!g) continue;
        if (typeof g.i === 'string' && g.i.trim()) d[k2].i = cutc(g.i.trim(), 2);
        if (typeof g.n === 'string' && g.n.trim()) d[k2].n = cutc(g.n.trim(), 6);
        if (typeof g.img === 'string' && g.img.indexOf('data:image/') === 0 && g.img.length < 400000) d[k2].img = g.img;
      }
    } catch (e) {}
    return d;
  }
  var META = loadMeta();
  function saveMeta() { try { localStorage.setItem(MKEY, JSON.stringify(META)); } catch (e) {} }
  function NM(n) { return (META[n] && META[n].n) || (n === 0 ? '组件' : NAMES[n]); }
  function NI(n) { return n === 0 ? '' : ((META[n] && META[n].i) || ('0' + n)); }
  function MI(n) { return (META[n] && META[n].img) || ''; }
  function isChipImg(img) { return !!img && img.indexOf('data:image/svg') === 0; }
  var HEAD_H = 40;
  var SZ = { orb: 52, node: 41, R: 88 };
  function calcSizes() {
    var m = Math.min(W(), H());
    SZ.node = Math.round(clamp(m * 0.104, 36, 44));
    SZ.orb = Math.round(clamp(m * 0.134, 46, 56));
    SZ.R = Math.round(SZ.node * 2.16);
    var de = document.documentElement;
    de.style.setProperty('--lxO', SZ.orb + 'px');
    de.style.setProperty('--lxN', SZ.node + 'px');
  }

  var orb = null, fan = null, card = null, iframe = null;
  var cur = 1, open = false, fanOn = false, tipTimer = null;
  var drag = null, pos = { x: 0, y: 0, edge: null }, geo = { top: 14, cap: 400, left: 12, w: 300 };
  var cardDrag = null, cardPos = null, frameBuilt = false, frameReady = false, needPolish = true;
  var lp = null, lpUsed = 0, lpAt = 0, sheet = null, editN = 0, editImg = '';

  function W() { return window.innerWidth; }
  function H() { return window.innerHeight; }
  /* 刘海 / 底部横条：env() 只有真实设备会给值，桌面端是 0 */
  var INS = { t: 0, r: 0, b: 0, l: 0 };
  function readInsets() {
    try {
      var d = document.createElement('div');
      d.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;' +
        'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);';
      document.body.appendChild(d);
      var cs = getComputedStyle(d);
      INS.t = parseFloat(cs.paddingTop) || 0;
      INS.r = parseFloat(cs.paddingRight) || 0;
      INS.b = parseFloat(cs.paddingBottom) || 0;
      INS.l = parseFloat(cs.paddingLeft) || 0;
      d.parentNode.removeChild(d);
    } catch (e) {}
  }
  function safeTop() { return INS.t + 6; }
  function safeBottom() { return INS.b + 6; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }

  /* ---------------- 样式 ---------------- */
  var CSS = [
    '#chat .mes_text .lx-src,.mes_text .lx-src{display:none!important;height:0;overflow:hidden;}',
    /* 球 */
    '#lxExtOrb{position:fixed;left:0;top:0;z-index:2147483600;width:var(--lxO,52px);height:var(--lxO,52px);padding:0;border-radius:50%;',
    'border:1px solid rgba(127,200,182,.6);touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer;',
    'display:grid;place-items:center;transform:translate(-50%,-50%);',
    'background:radial-gradient(circle at 36% 28%,rgba(255,255,255,.97),rgba(230,244,239,.88) 62%,rgba(212,235,227,.8));',
    '-webkit-backdrop-filter:blur(9px) saturate(1.12);backdrop-filter:blur(9px) saturate(1.12);',
    'box-shadow:0 12px 26px -12px rgba(18,72,60,.42),inset 0 1px 0 rgba(255,255,255,.95);',
    'transition:box-shadow .35s,transform .3s cubic-bezier(.2,.9,.2,1),opacity .28s;}',
    '#lxExtOrb .sp{position:absolute;inset:calc(var(--lxO,52px)*.11);border-radius:50%;border:1px dashed rgba(127,200,182,.5);animation:lxExtSpin 30s linear infinite;transition:opacity .3s;}',
    '#lxExtOrb .sp i{position:absolute;top:-2px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:rgba(93,168,152,.85);box-shadow:0 0 7px rgba(127,200,182,.9);}',
    '@keyframes lxExtSpin{to{transform:rotate(360deg)}}',
    '#lxExtOrb .core{font-family:"JiangChengLvDongSong","Songti SC","STSong","Noto Serif SC",serif;font-size:calc(var(--lxO,52px)*.22);letter-spacing:.18em;color:#2b4f48;transform:translateX(.09em);white-space:nowrap;line-height:1;}',
    '#lxExtOrb.is-grab{box-shadow:0 18px 34px -12px rgba(18,72,60,.55),0 0 0 4px rgba(127,200,182,.14);}',
    '#lxExtOrb.is-on{box-shadow:0 12px 26px -10px rgba(18,72,60,.5),0 0 0 3px rgba(127,200,182,.18),inset 0 1px 0 #fff;}',
    '#lxExtOrb.is-on .sp{opacity:.3;}',

    /* 扇面 */
    '#lxExtFan{position:fixed;inset:0;z-index:2147483550;display:none;pointer-events:none;}',
    '#lxExtFan.is-on{display:block;}',
    '#lxExtFan svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .3s;}',
    '#lxExtFan.is-on svg{opacity:1;}',
    '.lxExtN{position:absolute;width:var(--lxN,41px);height:var(--lxN,41px);margin:0;padding:0;border-radius:50%;pointer-events:auto;cursor:pointer;',
    'border:1px solid rgba(127,200,182,.48);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;',
    '-webkit-tap-highlight-color:transparent;',
    'background:radial-gradient(circle at 38% 30%,rgba(255,255,255,.98),rgba(236,247,243,.95) 68%,rgba(220,239,232,.88));',
    'box-shadow:0 10px 22px -14px rgba(18,72,60,.45),inset 0 1px 0 rgba(255,255,255,.95);',
    'opacity:0;transform:translate(-50%,-50%) scale(.3);',
    'transition:transform .34s cubic-bezier(.2,.9,.2,1),opacity .26s,box-shadow .25s;}',
    '.lxExtN.is-in{opacity:1;transform:translate(-50%,-50%) scale(1);}',
    '.lxExtN:active{box-shadow:0 12px 24px -14px rgba(18,72,60,.6),0 0 0 4px rgba(127,200,182,.22),inset 0 1px 0 #fff;}',
    '.lxExtN b{font-family:"JiangChengLvDongSong","Songti SC",serif;font-weight:400;font-size:calc(var(--lxN,41px)*.34);line-height:1;color:#2c5750;letter-spacing:.03em;}',
    '.lxExtN em{font-style:normal;font-family:-apple-system,"PingFang SC",sans-serif;font-size:calc(var(--lxN,41px)*.20);line-height:1;color:#78958f;letter-spacing:.03em;transform:scale(.95);}',

    /* 小窗 */
    '#lxExtCard{position:fixed;z-index:2147483560;display:none;flex-direction:column;overflow:hidden;contain:layout paint;',
    'border-radius:18px;border:1px solid rgba(127,200,182,.4);background:#fdfefd;',
    'box-shadow:0 20px 44px -20px rgba(12,48,40,.42),0 0 0 1px rgba(255,255,255,.7) inset;',
    'opacity:0;transform:translateY(10px) scale(.986);transform-origin:50% 100%;',
    'transition:opacity .22s,transform .3s cubic-bezier(.2,.9,.2,1);}',
    '#lxExtCard.is-on{display:flex;opacity:1;transform:none;}',
    '#lxExtCard::after{content:"";position:absolute;left:0;right:0;bottom:0;height:24px;pointer-events:none;border-radius:0 0 17px 17px;',
    'background:linear-gradient(180deg,rgba(251,253,252,0),rgba(251,253,252,.55) 55%,rgba(251,253,252,.92));}',
    '#lxExtHead{flex:0 0 auto;height:40px;display:flex;align-items:center;gap:7px;padding:0 7px 0 10px;cursor:grab;touch-action:none;',
    'border-bottom:1px solid rgba(127,200,182,.26);background:linear-gradient(180deg,#ffffff,#f3faf7);}',
    '#lxExtHead b{flex:0 0 auto;font-family:"JiangChengLvDongSong","Songti SC",serif;font-weight:400;font-size:10.5px;letter-spacing:.06em;color:#2c5750;',
    'background:rgba(127,200,182,.15);border:1px solid rgba(127,200,182,.4);border-radius:999px;padding:2px 6px;line-height:1.3;}',
    '#lxExtHead .t{flex:1 1 auto;min-width:0;font-family:"JiangChengLvDongSong","Songti SC",serif;font-size:12px;letter-spacing:.13em;color:#2b4f48;',
    'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '#lxExtHead .g{flex:0 0 auto;width:16px;height:14px;pointer-events:none;opacity:.45;',
    'background-image:radial-gradient(circle at 3px 3px,rgba(127,200,182,.85) 1.1px,transparent 1.3px);background-size:8px 6px;background-position:50% 50%;}',
    '#lxExtX2{flex:0 0 auto;width:26px;height:26px;padding:0;border-radius:50%;border:1px solid rgba(127,200,182,.4);',
    'background:rgba(255,255,255,.9);color:#5b7d77;font-family:"Songti SC",serif;font-size:14px;line-height:1;cursor:pointer;',
    '-webkit-tap-highlight-color:transparent;display:flex;align-items:center;justify-content:center;}',
    '#lxExtBody{display:block;width:100%;flex:1 1 auto;border:0;margin:0;padding:0;background:transparent;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}',

    /* 旧版（2.0）残留：一律不显示，避免又冒出整屏磨砂环形 */
    '#lxExtRing,#lxExtMask,#lxExtArc,#lxExtX,#lxExtPClose{display:none!important;visibility:hidden!important;}',
    '#lxExtPanel{display:none!important;visibility:hidden!important;}',

    '#lxExtEmpty{position:absolute;left:0;right:0;top:40px;bottom:0;display:none;flex-direction:column;align-items:center;',
    'justify-content:center;gap:8px;padding:0 26px 10px;text-align:center;background:#fdfefd;z-index:3;}',
    '#lxExtEmpty.is-on{display:flex;}',
    '#lxExtLoad{position:absolute;left:0;right:0;top:40px;bottom:0;display:flex;align-items:center;justify-content:center;gap:5px;pointer-events:none;background:transparent;}',
    '#lxExtLoad i{width:6px;height:6px;border-radius:50%;background:rgba(127,200,182,.9);animation:lxbl 1.05s infinite ease-in-out;}',
    '#lxExtLoad i:nth-child(2){animation-delay:.16s;}',
    '#lxExtLoad i:nth-child(3){animation-delay:.32s;}',
    '@keyframes lxbl{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}',
    '#lxExtEmpty b{font-family:"JiangChengLvDongSong","Songti SC",serif;font-weight:400;font-size:14px;letter-spacing:.14em;color:#2b4f48;}',
    '#lxExtEmpty i{display:block;width:26px;height:1px;background:rgba(127,200,182,.6);}',
    '#lxExtEmpty p{margin:0;font:11.5px/1.85 -apple-system,"PingFang SC",sans-serif;color:#7d928d;letter-spacing:.02em;}',
    '#lxExtEmpty p b2{color:#2c5750;}',

    /* 提示 */
    '#lxExtTip{position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:2147483601;max-width:76vw;padding:7px 13px;',
    'border-radius:11px;background:rgba(28,46,43,.92);color:#eaf5f1;font:12px/1.5 -apple-system,"PingFang SC",sans-serif;display:none;}',
    '#lxExtScrim{position:fixed;inset:0;z-index:2147483610;background:rgba(10,30,26,.10);opacity:0;pointer-events:none;transition:opacity .22s;}',
    '#lxExtScrim.is-on{opacity:1;pointer-events:auto;}',
    '#lxExtSet{box-sizing:border-box;position:fixed;left:50%;bottom:0;transform:translate(-50%,112%);width:min(360px,calc(100vw - 22px));z-index:2147483620;background:#fdfffe;border-radius:18px 18px 0 0;box-shadow:0 -10px 34px -20px rgba(16,60,52,.5);padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));font-family:-apple-system,"PingFang SC",sans-serif;color:#22463f;transition:transform .3s cubic-bezier(.22,1,.36,1);}',
    '#lxExtSet.is-on{transform:translate(-50%,0);}',
    '#lxExtSet h4{margin:0 0 12px;font-size:13px;font-weight:600;letter-spacing:.02em;display:flex;align-items:center;gap:8px;}',
    '#lxExtSet #lxSetGo{margin-left:auto;border:1px solid #e2eee9;background:#f7fbf9;color:#5a827a;font-size:11.5px;font-weight:400;border-radius:9px;padding:5px 9px;letter-spacing:0;flex:0 0 auto;}',
    '#lxExtSet .pv{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:#eaf5f1;border:1px solid #cfe6de;font-size:11px;color:#2c5750;flex:0 0 auto;}',
    '#lxExtSet .row{display:flex;align-items:center;gap:9px;margin:9px 0;}',
    '#lxExtSet label{font-size:11px;color:#78958f;width:32px;flex:0 0 auto;}',
    '#lxExtSet input{box-sizing:border-box;flex:1 1 auto;min-width:0;border:1px solid #dbe9e4;background:#fff;border-radius:10px;padding:9px 10px;font-size:13px;color:#22463f;outline:none;-webkit-appearance:none;}',
    '#lxExtSet input:focus{border-color:#8fc9b9;box-shadow:0 0 0 3px rgba(143,201,185,.16);}',
    '#lxExtSet .eg{display:flex;flex-wrap:wrap;gap:5px;margin:2px 0 2px;}',
    '#lxExtSet .eg button{box-sizing:border-box;border:1px solid #dfeae6;background:#fff;border-radius:9px;min-width:33px;height:30px;font-size:12.5px;color:#2c5750;padding:0 5px;}',
    '#lxExtSet .eg button.on{background:#e6f3ee;border-color:#8fc9b9;}',
    '#lxExtSet .hintline{font-size:10.5px;color:#93aca6;margin:5px 0 0;}',
    '#lxExtSet .btns{display:flex;gap:8px;margin-top:13px;}',
    '#lxExtSet .btns button{box-sizing:border-box;border:0;border-radius:11px;padding:11px 0;font-size:13px;}',
    '#lxExtSet .ok{flex:1 1 auto;background:#2c5750;color:#fff;}',
    '#lxExtSet .no{flex:0 0 74px;background:#eef3f1;color:#4d6f68;}',
    '#lxExtSet .rs{flex:0 0 62px;background:#eef3f1;color:#4d6f68;}',
    '.lxExtN.has-img{padding:0;overflow:hidden;border-color:rgba(127,200,182,.42);}',
    '.lxExtN.has-img b{display:block;width:100%;height:100%;border-radius:50%;background-size:cover;background-position:center;background-repeat:no-repeat;box-shadow:inset 0 0 0 1px rgba(255,255,255,.6);}',
    '.lxExtN.has-img em{display:none;}',
    '#lxExtOrb .core.has-img{display:block;width:100%;height:100%;border-radius:50%;background-size:cover;background-position:center;background-repeat:no-repeat;}',
    '#lxExtSet .ig{display:flex;gap:7px;overflow-x:auto;padding:2px 0 4px;margin:2px 0 0;-webkit-overflow-scrolling:touch;}',
    '#lxExtSet .ig::-webkit-scrollbar{display:none;}',
    '#lxExtSet .ig button{flex:0 0 auto;box-sizing:border-box;width:42px;height:42px;border:1px solid #e2ece8;border-radius:12px;background-color:#fff;background-position:center;background-size:23px 23px;background-repeat:no-repeat;padding:0;}',
    '#lxExtSet .ig button.on{border-color:#8fc9b9;background-color:#eef7f3;box-shadow:0 0 0 2px rgba(143,201,185,.18) inset;}',
    '#lxExtSet .cap{font-size:10.5px;color:#8ba49e;margin:10px 0 0;letter-spacing:.02em;}',
    '#lxExtSet .prow{flex:1 1 auto;display:flex;gap:6px;}',
    '#lxExtSet .mini{box-sizing:border-box;flex:0 0 auto;border:1px solid #dfeae6;background:#fff;border-radius:9px;height:32px;font-size:11.5px;color:#2c5750;padding:0 10px;}',
    '#lxExtSet .mini.is-off{opacity:.42;}',
    '#lxExtSet .pv.has-img{background-size:cover;background-position:center;border-color:#8fc9b9;}',
    '.lxExtN.has-img.is-free{background:none;border-color:transparent;box-shadow:none;overflow:visible;padding:0;}',
    '.lxExtN.has-img.is-free b{position:absolute;left:50%;top:50%;width:114%;height:114%;transform:translate(-50%,-50%);background-size:contain;background-position:center;background-repeat:no-repeat;border-radius:0;box-shadow:none;}',
    '#lxExtOrb.is-free .core{position:absolute;left:50%;top:50%;width:100%;height:100%;transform:translate(-50%,-50%);}',
    '#lxExtOrb.has-img.is-free{background:none;border-color:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;}',
    '#lxExtOrb.is-free .sp{display:none;}',
    '#lxExtOrb.is-free .core{background-size:contain;background-position:center;background-repeat:no-repeat;border-radius:0;}',
    '#lxExtSet .pv.is-free{background-color:transparent;border-color:transparent;background-size:contain;background-position:center;background-repeat:no-repeat;}',
    '#lxExtSet .pv.is-free.has-img{background-color:transparent;}',
    '#lxCrop{position:fixed;inset:0;z-index:2147483640;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(12,26,23,.86);}',
    '#lxCrop.is-on{display:flex;}',
    '#lxCrop .cw{position:relative;overflow:hidden;border-radius:14px;box-shadow:0 0 0 1px rgba(255,255,255,.5),0 10px 30px rgba(0,0,0,.35);background:#eef4f2;touch-action:none;}',
    '#lxCrop .cw img{position:absolute;left:0;top:0;user-select:none;-webkit-user-drag:none;pointer-events:none;}',
    '#lxCrop .cw:before{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);}',
    '#lxCrop .cw .gr{position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(255,255,255,.28),rgba(255,255,255,.28)) center/1px 100% no-repeat,linear-gradient(rgba(255,255,255,.28),rgba(255,255,255,.28)) center/100% 1px no-repeat;opacity:.7;}',
    '#lxCrop .ct{color:#e9f3ef;font:12.5px/1.6 -apple-system,"PingFang SC",sans-serif;text-align:center;max-width:80vw;}',
    '#lxCrop .cb{display:flex;gap:9px;}',
    '#lxCrop .cb button{border:0;border-radius:12px;padding:10px 18px;font-size:13px;}',
    '#lxCrop .cb .ok{background:#8fc9b9;color:#14332c;}',
    '#lxCrop .cb .no{background:rgba(255,255,255,.16);color:#e9f3ef;}',
    '#lxCrop .cb .all{background:rgba(255,255,255,.16);color:#e9f3ef;}',
    '#lxExtMask{position:fixed;inset:0;z-index:2147483626;background:rgba(10,30,26,.14);opacity:0;pointer-events:none;transition:opacity .2s;}',
    '#lxExtMask.is-on{opacity:1;pointer-events:auto;}',
    '#lxExtSetP{position:fixed;left:50%;bottom:0;width:min(382px,calc(100vw - 14px));max-height:86vh;z-index:2147483628;display:flex;flex-direction:column;background:#fdfffe;border-radius:20px 20px 0 0;box-shadow:0 -10px 34px rgba(12,40,34,.18);transform:translate(-50%,105%);transition:transform .26s cubic-bezier(.3,1,.3,1);font:13px/1.45 -apple-system,"PingFang SC",sans-serif;color:#31423f;}',
    '#lxExtSetP.is-on{transform:translate(-50%,0);}',
    '#lxExtSetP .hd{display:flex;align-items:center;gap:8px;padding:14px 16px 6px;}',
    '#lxExtSetP .hd b{font-size:15px;font-weight:600;}',
    '#lxExtSetP .hd em{font-style:normal;font-size:10.5px;color:#8aa8a2;flex:1;}',
    '#lxExtSetP .hd .x{border:0;background:#f1f7f4;color:#4c6d66;width:27px;height:27px;border-radius:50%;font-size:15px;line-height:1;}',
    '#lxExtSetP .bd{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:2px 16px 6px;}',
    '#lxExtSetP .grp{font-size:10.5px;color:#89a39d;letter-spacing:.1em;margin:13px 0 2px;}',
    '#lxExtSetP .row2{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid #eef4f1;}',
    '#lxExtSetP .row2 .t{font-size:13px;}',
    '#lxExtSetP .row2 .s{font-size:10.5px;color:#93aaa5;margin-top:3px;line-height:1.3;}',
    '#lxExtSetP .sw{flex:0 0 auto;width:46px;height:27px;border-radius:14px;background:#e5eeea;position:relative;transition:background .18s;}',
    '#lxExtSetP .sw i{position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.14);transition:left .18s;}',
    '#lxExtSetP .sw.on{background:#8fc9b9;}',
    '#lxExtSetP .sw.on i{left:22px;}',
    '#lxExtSetP .ballrow{display:flex;align-items:center;gap:9px;padding:8px 0;border-bottom:1px dashed #eef4f1;}',
    '#lxExtSetP .ballrow .ic{width:32px;height:32px;border-radius:50%;background:#f2f8f5 center/contain no-repeat;display:flex;align-items:center;justify-content:center;font-size:11px;color:#2f5952;flex:0 0 auto;border:1px solid #e6f0ec;overflow:hidden;}',
    '#lxExtSetP .ballrow .ic.is-free{background-color:transparent;border-color:transparent;}',
    '#lxExtSetP .ballrow .nm{flex:1;font-size:12.5px;}',
    '#lxExtSetP .ballrow .nm i{display:block;font-style:normal;font-size:10px;color:#93aaa5;margin-top:2px;}',
    '#lxExtSetP .sw.sm{width:40px;height:24px;border-radius:12px;}',
    '#lxExtSetP .sw.sm i{top:3px;left:3px;width:18px;height:18px;}',
    '#lxExtSetP .sw.sm.on i{left:19px;}',
    '#lxExtSetP .ballrow.is-off .ic,#lxExtSetP .ballrow.is-off .nm{opacity:.42;}',
    '#lxExtSetP .ballrow button{border:1px solid #deece7;background:#fff;color:#527a72;font-size:11px;border-radius:9px;padding:5px 9px;}',
    '#lxExtSetP .ft{padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px));display:flex;gap:8px;}',
    '#lxExtSetP .ft button{flex:1;border:0;border-radius:12px;padding:11px;font-size:12.5px;background:#f1f7f4;color:#4c6d66;}',
    '#lxExtSetP .ft .rs{background:#fff4f1;color:#a5593f;}',
    'body.lxExtNoAnim #lxExtOrb .sp{animation:none!important;}',
    'body.lxExtNoAnim .lxExtN,body.lxExtNoAnim #lxExtOrb,body.lxExtNoAnim #lxExtCard,body.lxExtNoAnim #lxExtFan,body.lxExtNoAnim #lxExtSetP{transition:none!important;}'
  ].join('');

  /* iframe 内部（把整张卡压成一张窄卡，去掉卡头/页签/外壳） */
  var MINI = [
    'html.is-frame.is-ext-mini,html.is-frame.is-ext-mini body{height:auto!important;min-height:0!important;max-height:none!important;',
    'overflow-x:hidden!important;background:transparent!important;}',
    'html.is-frame.is-ext-mini body{padding:0!important;display:block!important;overscroll-behavior:contain;}',
    'html.is-frame.is-ext-mini .lx-fab,html.is-frame.is-ext-mini .lx-ring,html.is-frame.is-ext-mini .lx-frow,',
    'html.is-frame.is-ext-mini .lx-card-bar,html.is-frame.is-ext-mini .lx-tline,html.is-frame.is-ext-mini .lx-nowpop{display:none!important;}',
    'html.is-frame.is-ext-mini .lx-card{position:static!important;inset:auto!important;left:auto!important;top:auto!important;',
    'width:100%!important;max-width:none!important;min-height:0!important;height:auto!important;max-height:none!important;',
    'margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;',
    'opacity:1!important;transform:none!important;overflow:visible!important;display:block!important;}',
    'html.is-frame.is-ext-mini .lx-card-body{height:auto!important;max-height:none!important;min-height:0!important;',
    'overflow:visible!important;padding:6px 6px 16px!important;}',
    'html.is-frame.is-ext-mini .lx-card-body .sec-stage{padding:0!important;}',
    'html.is-frame.is-ext-mini .lx-st-head{gap:9px!important;padding-bottom:10px!important;}',
    'html.is-frame.is-ext-mini .lx-st-ava{width:34px!important;height:34px!important;font-size:13px!important;}',
    'html.is-frame.is-ext-mini .lx-st-name{font-size:15px!important;letter-spacing:.05em!important;line-height:1.3!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;}',
    'html.is-frame.is-ext-mini .lx-st-role{font-size:10px!important;letter-spacing:.04em!important;line-height:1.45!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;}',
    'html.is-frame.is-ext-mini .lx-st-stats{gap:6px!important;margin-top:10px!important;}',
    'html.is-frame.is-ext-mini .lx-st-wish-body{-webkit-mask-image:none!important;mask-image:none!important;min-height:0!important;}',
    'html.is-frame.is-ext-mini .lx-st-wish-face{min-height:0!important;justify-content:flex-start!important;}',
    'html.is-frame.is-ext-mini .lx-st-wish-txt{font-size:11.8px!important;line-height:1.8!important;}',
    'html.is-frame.is-ext-mini .lx-st-wish-sub{font-size:10px!important;line-height:1.65!important;}',
    'html.is-frame.is-ext-mini .lx-st-wish{margin-top:11px!important;padding:9px 10px!important;}',
    'html.is-frame.is-ext-mini .lx-st-face-hint{display:none!important;}',
    'html.is-frame.is-ext-mini .lx-st-hush{font-size:11.5px!important;line-height:1.8!important;}',
    'html.is-frame.is-ext-mini .lx-st-field{padding-top:9px!important;}',
    'html.is-frame.is-ext-mini .lx-ph{width:min(100%,300px)!important;margin:2px auto 0!important;}',
    'html.is-frame.is-ext-mini .lx-ph-tab{font-size:10px!important;padding:6px 7px 7px!important;}',
    'html.is-frame.is-ext-mini .lx-ph-body{max-height:none!important;min-height:0!important;padding:6px 13px 4px!important;overflow:visible!important;}',
    'html.is-frame.is-ext-mini .ph-row{padding:10px 0!important;gap:10px!important;}',
    'html.is-frame.is-ext-mini .ph-ava{width:30px!important;height:30px!important;font-size:11px!important;}',
    'html.is-frame.is-ext-mini .lx-ph-screen{min-height:0!important;}',
    'html.is-frame.is-ext-mini .ph-read{position:static!important;left:auto!important;right:auto!important;bottom:auto!important;margin:10px 2px 0!important;background:transparent!important;}',
    'html.is-frame.is-ext-mini .ph-read-q{font-size:11.5px!important;line-height:1.75!important;}',
    'html.is-frame.is-ext-mini .lx-ph-frame{padding:7px 7px 8px!important;border-radius:28px!important;}',
    'html.is-frame.is-ext-mini .lx-ph-screen{min-height:240px!important;height:auto!important;}',
    'html.is-frame.is-ext-mini .lx-ph-body{max-height:none!important;height:auto!important;}',
    'html.is-frame.is-ext-mini .lx-ph-cap{display:none!important;}',
  ].join('');

  function css() {
    if (document.getElementById('lxExtCss')) return;
    var s = document.createElement('style');
    s.id = 'lxExtCss'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------------- 数据（只取当前角色当前聊天） ---------------- */
  function ctx() { try { return SillyTavern.getContext(); } catch (e) { return null; } }
  var TAGRE = /[\[【](状态|计划|日记|手机|书摘|自由|日历)[\]】]/;

  /* 兼容另一套 RP 模板：状态写在 <title> 的 [Tag|值] 标签和 <seeds> 当前状态里，
     没有 <lx_data> / [状态] 段时，从这些标签合成状态卡字段 */
  function titleFallback(s) {
    var out = [];
    function tag(k) {
      var re = new RegExp('\\[\\s*' + k + '\\s*\\|([^\\]]*)\\]', 'i');
      var mm = re.exec(s);
      return mm ? mm[1].trim() : '';
    }
    var rel = tag('Relation'), loc = tag('Loc'), time = tag('Time'), wx = tag('Weather'), quote = tag('Quote');
    var rels = rel.split(/[｜|]/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (rels[0]) out.push('名字：' + rels[0]);
    if (loc) out.push('地点：' + loc.replace(/[｜|]/g, ' · '));
    if (time) out.push('这一处时间：' + time);
    if (wx) out.push('天气：' + wx);
    var st = /当前状态\s*[:：]\s*"([^"]*)"/.exec(s) || /当前状态\s*[:：]\s*([^\n\r]+)/.exec(s);
    if (st && st[1]) out.push('心情：' + st[1].trim());
    if (quote) out.push('寄语：' + quote);
    return out.length ? '[状态]\n' + out.join('\n') : '';
  }

  /* 宽松取值：正常标签 / 只有闭合标签 / 完全没标签（靠 [状态][计划] 分段）都能接 */
  function extractData(raw) {
    var s = String(raw || '');
    if (!s.trim()) return '';
    s = s.replace(/```[a-zA-Z]*/g, '');
    /* 模型把自定义实体卡写进 <ice>…</ice>（也兼容 <free>/<custom_card>）：
       它不在 [自由] 段里，老逻辑会直接丢；这里先整块抓出来，最后并到自由卡 */
    var iceHtml = '', iceRe = /<(?:ice|free|custom_card)\s*>([\s\S]*?)<\/(?:ice|free|custom_card)>/gi, im;
    while ((im = iceRe.exec(s))) iceHtml += im[1];
    /* 壳块从原文整段拿掉，避免后面分段解析时又把 ice 壳行重复并进自由卡 */
    s = s.replace(/<(?:ice|free|custom_card)\s*>[\s\S]*?<\/(?:ice|free|custom_card)>/gi, '');
    /* 2.9.0 起数据段被搬进了隐藏 div（原文做过 HTML 转义、换行写成 &#10;），
       这里先把壳剥掉、实体还原，否则读到的是 "&#10;" 一串，解析直接就空了 */
    s = s.replace(/<div[^>]*class="lx-src"[^>]*>/gi, '').replace(/<\/div>/gi, '');
    s = s.replace(/&#10;/g, '\n').replace(/&#9;/g, '\t').replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
    var open = /<\s*lx_data\s*>/i.exec(s);
    var close = s.search(/<\s*\/\s*lx_data\s*>/i);
    var start = open ? open.index + open[0].length : -1;
    var end = close >= 0 ? close : s.length;
    var cut = '';
    if (start >= 0 && end > start) cut = s.slice(start, end);
    else if (close >= 0) cut = s.slice(0, close);          /* 开头那一截被吃掉 */
    var m = TAGRE.exec(cut);
    if (m) {
      cut = cut.slice(m.index);
    } else {
      var m2 = TAGRE.exec(s);
      if (m2) {
        cut = s.slice(m2.index, end);
      } else {
        /* 没有 [状态][计划] 这类分段标签也行：只要有 2 行以上「字段：值」就认，
           补一个 [状态] 头，组件才知道这些字段归哪一节 */
        var kv = cut.match(/[^\n\r：:]{1,10}[：:]/g) || [];
        if (kv.length < 2) cut = '';
        else cut = '[状态]\n' + cut;
      }
    }
    if (!cut.trim()) cut = titleFallback(s);
    if (!cut.trim()) return '';
    if (iceHtml.trim()) cut = cut + '\n[自由]\n' + iceHtml.trim();
    return cut.replace(/[\[\u3010](状态|计划|日记|手机|书摘|自由|日历)[\]\u3011]/g, '[$1]')
      .replace(/<\s*\/\s*lx_data\s*>/ig, '')
      .replace(/\s+$/, '')
      .replace(/^[\r\n]+/, '');
  }

  function msgRaw(m) {
    if (!m) return '';
    if (m.extra && typeof m.extra.lxRaw === 'string' && m.extra.lxRaw) return m.extra.lxRaw;
    return m.mes || '';
  }

  function lastData() {
    var c = ctx();
    if (!c || !c.chat) return cachedData();
    for (var i = c.chat.length - 1; i >= 0; i--) {
      var m = c.chat[i];
      if (!m || m.is_system) continue;
      var got = extractData(msgRaw(m));
      if (got) return got;
    }
    /* 删楼删到没有数据的旧楼（开场白/用户话）：退回上次成功的数据，
       卡片不会一下子空掉，重启之后也还在 */
    return cachedData();
  }

  var CACHE_KEY = 'lxExtLastData9';
  function cacheData(d) {
    try { if (d) localStorage.setItem(CACHE_KEY, d); } catch (e) {}
  }
  function cachedData() {
    try { return localStorage.getItem(CACHE_KEY) || ''; } catch (e) { return ''; }
  }

  function tip(msg) {
    if (!SET.tips) return;
    var e = document.getElementById('lxExtTip');
    if (!e) { e = el('div'); e.id = 'lxExtTip'; document.body.appendChild(e); }
    e.textContent = msg; e.style.display = 'block';
    clearTimeout(tipTimer);
    tipTimer = setTimeout(function () { e.style.display = 'none'; }, 2600);
  }

  /* ---------------- 位置 ---------------- */
  function load() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && typeof v.x === 'number') { pos.x = v.x; pos.y = v.y; pos.edge = v.edge || null; return true; }
    } catch (e) {}
    return false;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) {} }
  function realX() { return pos.edge === 'l' ? 32 : (pos.edge === 'r' ? W() - 32 : clamp(pos.x, 30, W() - 30)); }
  function realY() { return clamp(pos.y, INS.t + 34, H() - INS.b - 34); }
  var posQ = 0, placeQ = 0;
  function posRaf() {
    if (posQ) return;
    posQ = (window.requestAnimationFrame || setTimeout)(function () { posQ = 0; try { applyPos(); } catch (e) {} }, 16);
  }
  function placeRaf() {
    if (placeQ) return;
    placeQ = (window.requestAnimationFrame || setTimeout)(function () { placeQ = 0; try { place(); } catch (e) {} }, 16);
  }

  function applyPos() {
    if (!orb) return;
    orb.style.left = Math.round(realX()) + 'px';
    orb.style.top = Math.round(realY()) + 'px';
  }
  function snap() {
    if (pos.x <= 46) pos.edge = 'l';
    else if (pos.x >= W() - 46) pos.edge = 'r';
    else pos.edge = null;
    applyPos(); save();
  }

  /* ---------------- 扇面 ---------------- */
  function buildFan() {
    if (fan) return;
    fan = el('div'); fan.id = 'lxExtFan';
    fan.innerHTML = '<svg></svg>';
    document.body.appendChild(fan);
    for (var n = 1; n <= 6; n++) {
      var b = el('button', 'lxExtN');
      b.type = 'button';
      b.setAttribute('data-n', String(n));
      b.innerHTML = '<b></b><em></em>';
      paintNode(b, n);
      (function (num) {
        b.addEventListener('click', function (e) {
          e.stopPropagation(); e.preventDefault();
          if (lpUsed === num && Date.now() - lpAt < 450) return;
          openCard(num);
        });
        var sx = 0, sy = 0;
        b.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; clearTimeout(lp); lp = setTimeout(function () { lp = null; lpUsed = num; lpAt = Date.now(); openEdit(num); }, 620); });
        b.addEventListener('pointermove', function (e) { if (lp && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) { clearTimeout(lp); lp = null; } });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
          b.addEventListener(t, function () { if (lp) { clearTimeout(lp); lp = null; } });
        });
        b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      })(n);
      fan.appendChild(b);
    }
  }

  function paintNode(b, n) {
    var bb = b.querySelector('b'), em = b.querySelector('em');
    var ic = NI(n), nm = NM(n), img = MI(n);
    if (bb) {
      if (img) {
        b.classList.add('has-img');
        b.classList.toggle('is-free', !isChipImg(img));
        bb.textContent = ''; bb.style.backgroundImage = 'url(' + img + ')';
        bb.style.backgroundSize = isChipImg(img) ? 'cover' : 'contain';
      } else {
        b.classList.remove('is-free');
        b.classList.remove('has-img');
        bb.style.backgroundImage = 'none';
        bb.textContent = ic;
        bb.style.fontSize = ic.length > 1 ? 'calc(var(--lxN,41px)*.30)' : 'calc(var(--lxN,41px)*.40)';
      }
    }
    if (em) {
      em.textContent = nm;
      em.style.fontSize = nm.length > 3 ? 'calc(var(--lxN,41px)*.15)' : 'calc(var(--lxN,41px)*.20)';
    }
  }

  function paintBadge(el2, n) {
    if (!el2) return;
    var img = MI(n);
    if (img) {
      el2.textContent = '';
      el2.style.backgroundImage = 'url(' + img + ')';
      el2.style.backgroundSize = isChipImg(img) ? 'cover' : 'contain';
      el2.style.backgroundPosition = 'center';
      el2.style.width = '20px'; el2.style.height = '20px';
      el2.style.borderRadius = '50%';
      el2.style.flex = '0 0 auto';
      el2.style.fontSize = '0';
    } else {
      el2.style.backgroundImage = 'none';
      el2.style.width = ''; el2.style.height = '';
      el2.style.borderRadius = ''; el2.style.fontSize = '';
      el2.textContent = NI(n);
    }
  }

  function paintOrb() {
    if (!orb) return;
    var core = orb.querySelector('.core'); if (!core) return;
    var img = MI(0), nm = NM(0);
    if (img) {
      core.classList.add('has-img'); core.textContent = '';
      core.style.backgroundImage = 'url(' + img + ')';
      core.style.backgroundSize = isChipImg(img) ? 'cover' : 'contain';
      core.style.fontSize = '0';
      orb.classList.add('has-img');
      orb.classList.toggle('is-free', !isChipImg(img));
    } else {
      orb.classList.remove('has-img'); orb.classList.remove('is-free');
      core.classList.remove('has-img');
      core.style.backgroundImage = 'none';
      core.textContent = nm;
      core.style.fontSize = nm.length >= 4 ? 'calc(var(--lxO,52px)*.155)' : (nm.length === 3 ? 'calc(var(--lxO,52px)*.185)' : '');
    }
  }

  function paintNodes() {
    if (!fan) return;
    var nodes = fan.querySelectorAll('.lxExtN');
    for (var i = 0; i < nodes.length; i++) paintNode(nodes[i], Number(nodes[i].getAttribute('data-n')));
  }

  /* ---------------- 改球（名称 / 图标） ---------------- */
  function fitSheet() {
    if (!sheet) return;
    var vv = window.visualViewport;
    if (!vv) return;
    var kb = Math.max(0, Math.round(window.innerHeight - vv.height));
    sheet.style.bottom = (sheet.classList.contains('is-on') ? kb : 0) + 'px';
  }

  /* ---------------- 选图后自己裁 ---------------- */
  var cropEl = null, cropIm = null, cropJpg = false, cropBase = 1, cropZoom = 1,
    cropOX = 0, cropOY = 0, cropF = 240, cropPts = {}, cropD0 = 0, cropZ0 = 1;

  function buildCrop() {
    if (cropEl) return;
    cropEl = el('div'); cropEl.id = 'lxCrop';
    cropEl.innerHTML = '<div class="cw"><img alt=""><span class="gr"></span></div>' +
      '<div class="ct">拖动图片摆位置 · 两指捏合缩放<br>方框里就是球上显示的范围</div>' +
      '<div class="cb"><button class="no" type="button">取消</button>' +
      '<button class="all" type="button">整张保留</button>' +
      '<button class="ok" type="button">就用这块</button></div>';
    document.body.appendChild(cropEl);
    var cw = cropEl.querySelector('.cw');
    cw.addEventListener('pointerdown', function (e) {
      cropPts[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { cw.setPointerCapture(e.pointerId); } catch (e0) {}
      var ids = Object.keys(cropPts);
      if (ids.length === 2) {
        var a = cropPts[ids[0]], b = cropPts[ids[1]];
        cropD0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; cropZ0 = cropZoom;
      }
    });
    cw.addEventListener('pointermove', function (e) {
      if (!cropPts[e.pointerId]) return;
      var prev = cropPts[e.pointerId];
      var ids = Object.keys(cropPts);
      if (ids.length >= 2) {
        cropPts[e.pointerId] = { x: e.clientX, y: e.clientY };
        var a = cropPts[ids[0]], b = cropPts[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        cropZoom = Math.min(4.5, Math.max(1, cropZ0 * (d / cropD0)));
        placeCrop();
        return;
      }
      cropOX += e.clientX - prev.x; cropOY += e.clientY - prev.y;
      cropPts[e.pointerId] = { x: e.clientX, y: e.clientY };
      placeCrop();
    });
    function up(e) { delete cropPts[e.pointerId]; }
    cw.addEventListener('pointerup', up); cw.addEventListener('pointercancel', up);
    cropEl.querySelector('.no').addEventListener('click', closeCrop);
    cropEl.querySelector('.all').addEventListener('click', function () { cropPick(true); });
    cropEl.querySelector('.ok').addEventListener('click', function () { cropPick(false); });
  }

  function openCrop(im, jpg) {
    buildCrop();
    cropIm = im; cropJpg = !!jpg;
    cropZoom = 1; cropOX = 0; cropOY = 0; cropPts = {};
    cropF = Math.round(Math.min(252, Math.max(170, Math.min(W() - 56, H() - 250))));
    cropBase = Math.max(cropF / im.width, cropF / im.height);
    var cw = cropEl.querySelector('.cw');
    cw.style.width = cropF + 'px'; cw.style.height = cropF + 'px';
    cropEl.querySelector('img').src = im.src;
    placeCrop();
    cropEl.classList.add('is-on');
  }

  function placeCrop() {
    if (!cropEl || !cropIm) return;
    var dw = Math.round(cropIm.width * cropBase * cropZoom);
    var dh = Math.round(cropIm.height * cropBase * cropZoom);
    var lx = Math.max(0, (dw - cropF) / 2), ly = Math.max(0, (dh - cropF) / 2);
    cropOX = Math.min(lx, Math.max(-lx, cropOX));
    cropOY = Math.min(ly, Math.max(-ly, cropOY));
    var img = cropEl.querySelector('img');
    img.style.width = dw + 'px'; img.style.height = dh + 'px';
    img.style.left = Math.round((cropF - dw) / 2 + cropOX) + 'px';
    img.style.top = Math.round((cropF - dh) / 2 + cropOY) + 'px';
  }

  function cropPick(full) {
    if (!cropIm) return;
    var iw = cropIm.width, ih = cropIm.height, url = '';
    try {
      var img = cropEl.querySelector('img');
      var dw = parseFloat(img.style.width), dh = parseFloat(img.style.height);
      var left = parseFloat(img.style.left), top = parseFloat(img.style.top);
      var caps = document.createElement('canvas');
      var g = caps.getContext('2d');
      if (full) {
        var MAXL = 168, sc = Math.min(1, MAXL / Math.max(iw, ih));
        caps.width = Math.max(1, Math.round(iw * sc));
        caps.height = Math.max(1, Math.round(ih * sc));
        if (cropJpg) { g.fillStyle = '#fff'; g.fillRect(0, 0, caps.width, caps.height); }
        g.drawImage(cropIm, 0, 0, caps.width, caps.height);
      } else {
        var sx = (-left) * iw / dw, sy = (-top) * ih / dh;
        var sw = cropF * iw / dw, sh = cropF * ih / dh;
        if (sx < 0) { sw += sx; sx = 0; }
        if (sy < 0) { sh += sy; sy = 0; }
        if (sx + sw > iw) sw = iw - sx;
        if (sy + sh > ih) sh = ih - sy;
        var S = 168;
        caps.width = S; caps.height = S;
        if (cropJpg) { g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); }
        g.drawImage(cropIm, sx, sy, Math.max(1, sw), Math.max(1, sh), 0, 0, S, S);
      }
      url = caps.toDataURL('image/png');
      if (url.length > 130000) {
        var c2 = document.createElement('canvas');
        c2.width = caps.width; c2.height = caps.height;
        var g2 = c2.getContext('2d');
        g2.fillStyle = '#fff'; g2.fillRect(0, 0, c2.width, c2.height);
        g2.drawImage(caps, 0, 0);
        url = c2.toDataURL('image/jpeg', 0.86);
        if (url.length > 130000) url = c2.toDataURL('image/jpeg', 0.72);
      }
    } catch (e1) { url = ''; }
    if (!url) { tip('这张图处理不了'); return; }
    editImg = url;
    syncPreview();
    closeCrop();
    tip(full ? '整张已放入' : '已裁好，点保存生效');
  }

  function closeCrop() {
    if (cropEl) cropEl.classList.remove('is-on');
    cropPts = {};
  }

  function buildEdit() {
    if (sheet) return;
    sheet = el('div'); sheet.id = 'lxExtSet';
    sheet.innerHTML = '<h4><span class="pv" id="lxSetPv"></span><span id="lxSetT">改这颗球</span>' +
      '<button type="button" id="lxSetGo">设置 ›</button></h4>' +
      '<div class="row"><label>名称</label><input id="lxSetName" type="text" maxlength="12" placeholder="最多 6 个字" autocomplete="off"></div>' +
      '<div class="row" id="lxSetRowIcon"><label>字符</label><input id="lxSetIcon" type="text" maxlength="4" placeholder="1~2 个字符，也可用 emoji" autocomplete="off"></div>' +
      '<div class="eg" id="lxSetEg"></div>' +
      '<p class="cap">自制图标（点一下就用）</p>' +
      '<div class="ig" id="lxSetIg"></div>' +
      '<div class="row"><label>图片</label><div class="prow"><button type="button" class="mini" id="lxSetPick">从相册选图</button><button type="button" class="mini" id="lxSetClr">清空</button></div></div>' +
      '<input type="file" id="lxSetFile" accept="image/*" style="display:none">' +
      '<p class="hintline" id="lxSetHint">长按这颗球随时改；选完图会先让你自己拖动、缩放，挑哪块就裁哪块；透明底 PNG 最合适。</p>' +
      '<div class="btns"><button type="button" class="rs" id="lxSetRs">恢复</button><button type="button" class="no" id="lxSetNo">取消</button><button type="button" class="ok" id="lxSetOk">保存</button></div>';
    document.body.appendChild(sheet);

    var scrim = el('div'); scrim.id = 'lxExtScrim'; document.body.appendChild(scrim);
    scrim.addEventListener('click', function () { closeSheet(); });

    var eg = sheet.querySelector('#lxSetEg');
    ['01', '02', '03', '04', '05', '♥', '✦', '☾'].forEach(function (c) {
      var b = el('button'); b.type = 'button'; b.textContent = c;
      b.addEventListener('click', function () {
        sheet.querySelector('#lxSetIcon').value = c; editImg = ''; syncPreview();
      });
      eg.appendChild(b);
    });

    var ig = sheet.querySelector('#lxSetIg');
    ICONS.forEach(function (raw) {
      var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(raw);
      var b = el('button'); b.type = 'button';
      b.style.backgroundImage = 'url(' + url + ')';
      b.setAttribute('data-ic', url);
      b.addEventListener('click', function () { editImg = url; syncPreview(); });
      ig.appendChild(b);
    });
    sheet.querySelector('#lxSetName').addEventListener('input', syncPreview);
    sheet.querySelector('#lxSetIcon').addEventListener('input', function () { editImg = ''; syncPreview(); });
    sheet.querySelector('#lxSetName').addEventListener('focus', function () { setTimeout(fitSheet, 60); });
    sheet.querySelector('#lxSetIcon').addEventListener('focus', function () { setTimeout(fitSheet, 60); });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', fitSheet);
      window.visualViewport.addEventListener('scroll', fitSheet);
    }
    sheet.querySelector('#lxSetPick').addEventListener('click', function () {
      sheet.querySelector('#lxSetFile').value = '';
      sheet.querySelector('#lxSetFile').click();
    });
    sheet.querySelector('#lxSetClr').addEventListener('click', function () {
      editImg = ''; syncPreview(); tip('已清空图片');
    });
    sheet.querySelector('#lxSetFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0]; try { e.target.value = ''; } catch (e0) {}
      if (!f) return;
      if (f.size > 16 * 1024 * 1024) { tip('这张太大了，换一张吧'); return; }
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () { openCrop(im, /jpe?g/i.test(f.type || '') || /\.(jpg|jpeg)$/i.test(f.name || '')); };
        im.onerror = function () { tip('这张图读不出来'); };
        im.src = fr.result;
      };
      fr.onerror = function () { tip('这张图读不出来'); };
      fr.readAsDataURL(f);
    });
    sheet.querySelector('#lxSetGo').addEventListener('click', function () {
      closeSheet();
      setTimeout(function () { openSettings(); }, 140);
    });
    sheet.querySelector('#lxSetOk').addEventListener('click', function () {
      var ic = cutc(sheet.querySelector('#lxSetIcon').value.trim(), 2) || ('0' + editN);
      var nm = cutc(sheet.querySelector('#lxSetName').value.trim(), editN === 0 ? 4 : 6) || (editN === 0 ? '组件' : NAMES[editN]);
      META[editN] = { i: ic, n: nm, img: editImg }; saveMeta(); paintNodes(); paintOrb();
      if (typeof cur !== 'undefined' && cur === editN && card) paintBadge(card.querySelector('#lxExtHead b'), cur);
      closeSheet(); tip(editImg ? '已保存 · 图片图标' : '已保存 · ' + nm);
    });
    sheet.querySelector('#lxSetNo').addEventListener('click', closeSheet);
    sheet.querySelector('#lxSetRs').addEventListener('click', function () {
      var d = metaDefaults()[editN]; META[editN] = { i: d.i, n: d.n, img: '' }; saveMeta();
      editImg = '';
      sheet.querySelector('#lxSetName').value = d.n; sheet.querySelector('#lxSetIcon').value = d.i;
      paintNodes(); paintOrb(); syncPreview(); tip('已恢复默认');
    });
  }

  function syncPreview() {
    if (!sheet) return;
    var ic = cutc(sheet.querySelector('#lxSetIcon').value.trim(), 2) || ('0' + editN);
    var nm = cutc(sheet.querySelector('#lxSetName').value.trim(), editN === 0 ? 4 : 6) || (editN === 0 ? '组件' : NAMES[editN]);
    var pv = sheet.querySelector('#lxSetPv');
    if (pv) {
      if (editImg) { pv.textContent = ''; pv.style.backgroundImage = 'url(' + editImg + ')'; pv.classList.add('has-img'); pv.classList.toggle('is-free', !isChipImg(editImg)); }
      else { pv.style.backgroundImage = 'none'; pv.textContent = ic; pv.classList.remove('has-img', 'is-free'); }
    }
    var clr = sheet.querySelector('#lxSetClr');
    if (clr) { clr.classList.toggle('is-off', !editImg); }
    var t = sheet.querySelector('#lxSetT'); if (t) t.textContent = (editN === 0 ? '改大球 · ' : '') + nm;
    var bs = sheet.querySelectorAll('#lxSetEg button');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', !editImg && bs[i].textContent === ic);
    var ibs = sheet.querySelectorAll('#lxSetIg button');
    for (var j = 0; j < ibs.length; j++) ibs[j].classList.toggle('on', !!editImg && ibs[j].getAttribute('data-ic') === editImg);
  }

  function openEdit(n) {
    editN = n;
    buildEdit();
    var d = META[n] || metaDefaults()[n];
    var ttl = sheet.querySelector('#lxSetT'); if (ttl) ttl.textContent = (n === 0 ? '改大球' : '改这颗球');
    var rIcon = sheet.querySelector('#lxSetRowIcon'), eGrp = sheet.querySelector('#lxSetEg');
    if (rIcon) rIcon.style.display = n === 0 ? 'none' : '';
    if (eGrp) eGrp.style.display = n === 0 ? 'none' : '';
    var lbl = sheet.querySelector('#lxSetName').previousElementSibling;
    if (lbl) lbl.textContent = n === 0 ? '文字' : '名称';
    var hnt = sheet.querySelector('#lxSetHint');
    if (hnt) hnt.textContent = n === 0 ? ('当前 · 扩展 ' + VER + ' · 文字最多 4 个字') : '长按这颗球随时改；选完图会先让你自己拖动、缩放，挑哪块就裁哪块；透明底 PNG 最合适。';
    sheet.querySelector('#lxSetName').value = d.n;
    sheet.querySelector('#lxSetIcon').value = d.i;
    editImg = d.img || '';
    syncPreview();
    document.getElementById('lxExtScrim').classList.add('is-on');
    sheet.style.bottom = '0px';
    sheet.classList.add('is-on');
    fitSheet();
  }

  function closeSheet() {
    if (!sheet) return;
    sheet.classList.remove('is-on');
    var sc = document.getElementById('lxExtScrim'); if (sc) sc.classList.remove('is-on');
    try { sheet.querySelectorAll('input').forEach(function (i) { i.blur(); }); } catch (e) {}
    sheet.style.bottom = '0px';
    if (fanOn) paintNodes();
  }

  function layoutFan() {
    if (!fan) return;
    var x = realX(), y = realY(), w = W(), h = H();
    var all = fan.querySelectorAll('.lxExtN'), vis = [], free = 0;
    for (var q = 0; q < all.length; q++) {
      var nn = parseInt(all[q].getAttribute('data-n'), 10);
      if (isHide(nn)) { all[q].style.display = 'none'; continue; }
      if (all[q].style.display === 'none') all[q].style.display = '';
      if (all[q].classList.contains('is-free')) free++;
      vis.push(all[q]);
    }
    var CNT = vis.length, svg = fan.querySelector('svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    var oldPath = svg.firstChild;
    if (!CNT) {
      if (oldPath && oldPath.parentNode) oldPath.parentNode.removeChild(oldPath);
      return;
    }
    var center = Math.atan2(h * 0.45 - y, w / 2 - x) * 180 / Math.PI;
    var R = SZ.R * (free ? 1.24 : 1.08);
    var SPREAD = Math.min(34, Math.max(23, Math.round(2 * Math.asin(Math.min(1, (SZ.node + 4) / (2 * R))) * 180 / Math.PI)));
    var HALF = SPREAD * (CNT - 1) / 2;
    var MAR = Math.round(SZ.node / 2) + 8 + (free ? Math.round(SZ.node * .1) : 0), rn = SZ.node / 2;
    function make(base) {
      var pts = [], cost = 0;
      for (var i = 0; i < CNT; i++) {
        var a = (base - HALF + i * SPREAD) * Math.PI / 180;
        var nx = x + R * Math.cos(a), ny = y + R * Math.sin(a);
        var ox = Math.max(0, MAR - (nx - rn)) + Math.max(0, (nx + rn) - (w - MAR));
        var oy = Math.max(0, MAR - (ny - rn)) + Math.max(0, (ny + rn) - (h - MAR));
        cost += ox * ox + oy * oy;
        pts.push([nx, ny]);
      }
      return { cost: cost, pts: pts };
    }
    /* 先试默认朝向，不撞边就直接用，省一圈扫描 */
    var best = center, bestPts, r0 = make(center);
    if (r0.cost === 0) bestPts = r0.pts;
    else {
      var gap = 1e9;
      for (var off = -180; off < 180; off += 4) {
        var rr = make(center + off);
        if (rr.cost < gap) { gap = rr.cost; best = center + off; bestPts = rr.pts; }
      }
    }
    for (var j = 0; j < CNT; j++) {
      vis[j].style.left = Math.round(bestPts[j][0]) + 'px';
      vis[j].style.top = Math.round(bestPts[j][1]) + 'px';
      vis[j].style.transitionDelay = (j * 26) + 'ms';
    }
    var NS = 'http://www.w3.org/2000/svg', p2 = oldPath && oldPath.tagName && oldPath.tagName.toLowerCase() === 'path' ? oldPath : null;
    if (CNT < 2) { if (p2 && p2.parentNode) p2.parentNode.removeChild(p2); return; }
    var pts2 = '', steps = 44, ar = R + 24, SPAN = HALF + 12;
    for (var s2 = 0; s2 <= steps; s2++) {
      var t = (best - SPAN + (SPAN * 2 * s2 / steps)) * Math.PI / 180;
      pts2 += (s2 === 0 ? 'M' : 'L') + (x + ar * Math.cos(t)).toFixed(1) + ' ' + (y + ar * Math.sin(t)).toFixed(1) + ' ';
    }
    if (!p2) {
      p2 = document.createElementNS(NS, 'path');
      p2.setAttribute('fill', 'none');
      p2.setAttribute('stroke', 'rgba(127,200,182,.72)');
      p2.setAttribute('stroke-width', '1.2');
      p2.setAttribute('stroke-dasharray', '3 7');
      svg.appendChild(p2);
    }
    p2.setAttribute('d', pts2.trim());
  }

  function openFan() {
    buildFan();
    var cnt = 0, ns0 = fan.querySelectorAll('.lxExtN');
    for (var c0 = 0; c0 < ns0.length; c0++) if (!isHide(parseInt(ns0[c0].getAttribute('data-n'), 10))) cnt++;
    if (!cnt) { tip('小分球都关起来了，去设置里开一颗'); openSettings(); return; }
    fanOn = true;
    fan.classList.add('is-on');
    orb.classList.add('is-on');
    var nodes = fan.querySelectorAll('.lxExtN');
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.remove('is-in');
    layoutFan();
    setTimeout(function () {
      var ns = fan.querySelectorAll('.lxExtN');
      for (var j = 0; j < ns.length; j++) ns[j].classList.add('is-in');
    }, 30);
  }

  function closeFan() {
    if (!fanOn) return;
    fanOn = false;
    if (fan) {
      var nodes = fan.querySelectorAll('.lxExtN');
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.remove('is-in');
      fan.classList.remove('is-on');
    }
    if (!open) orb.classList.remove('is-on');
  }

  /* ---------------- 小窗 ---------------- */
  function buildCard() {
    if (card) return;
    card = el('div'); card.id = 'lxExtCard';
    card.innerHTML = '<div id="lxExtHead"><b>01</b><span class="t">状态卡</span><i class="g"></i>' +
      '<button id="lxExtX2" type="button" aria-label="收起">×</button></div>';
    document.body.appendChild(card);
    card.querySelector('#lxExtX2').addEventListener('click', function (e) {
      e.stopPropagation(); closeCard();
    });

    /* iframe 留到第一次打开卡再建：315KB 的组件不用在启动时解析，低端机进聊天更顺 */
    frameBuilt = false;
    var ld = el('div'); ld.id = 'lxExtLoad';
    ld.innerHTML = '<i></i><i></i><i></i>';
    card.appendChild(ld);
    bindCardDrag();
    var emp = el('div'); emp.id = 'lxExtEmpty';
    emp.innerHTML = '<b>还没有数据</b><i></i><p>聊天里还没出现数据段。<br>让 AI 回复一次带状态的内容，这里就会自动长出来。</p>';
    card.appendChild(emp);
  }

  function ensureFrame() {
    if (frameBuilt && iframe && iframe.parentNode) return true;
    if (!card) return false;
    frameBuilt = true;
    iframe = el('iframe'); iframe.id = 'lxExtBody';
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('scrolling', 'yes');
    iframe.srcdoc = htmlDoc();
    iframe.addEventListener('load', function () {
      frameReady = true;
      showLoad(false);
      inject();
      lastFeed = ''; lastFeedCard = 0;   /* 新 iframe 是空的，必须真填一次 */
      if (open) { showEmpty(!lastData()); feed(cur); pump(); }
      else if (SET.warm) setTimeout(warmCards, 60);
    });
    card.insertBefore(iframe, card.querySelector('#lxExtEmpty'));
    return true;
  }

  /* 空闲预热：窗口没开的时候，把每张卡都先画一遍。
     首绘才是真贵的那一步（日历要建整月格子），预热过之后点开基本就是 0 成本 */
  var warmed = false;
  function warmCards() {
    if (warmed || open || document.hidden) return;
    var w = null;
    try { w = iframe && iframe.contentWindow; } catch (e) { w = null; }
    if (!w || !w.lxOpenCard) return;
    warmed = true;
    /* 卡平时是 display:none，隐藏状态下浏览器根本不做布局，预热等于白跑。
       所以临时把它摆到屏幕外、透明、不挡手，预热完再原样收回去 */
    var oldCss = card.style.cssText;
    card.style.display = 'flex';
    card.style.visibility = 'hidden';
    card.style.opacity = '0';
    card.style.pointerEvents = 'none';
    card.style.left = '-9999px';
    card.style.top = '0';
    function done() {
      try { card.style.cssText = oldCss; } catch (e) {}
    }
    var d = lastData();
    try {
      if (d && w.lxFill) { inject(); if (w.lxResetStatus) w.lxResetStatus(); w.lxFill(d); }
    } catch (e) {}
    var seq = [2, 5, 3, 4, 1], i = 0;
    (function step() {
      if (open) { done(); return; }          // 用户自己点开了，立刻把样式还回去
      if (i >= seq.length) {
        try { if (w.lxOpenCard) w.lxOpenCard(cur || 1); } catch (e) {}
        done();
        return;
      }
      var n = seq[i++];
      try { w.lxOpenCard(n); } catch (e) {}
      setTimeout(step, 100);
    })();
  }

  function showLoad(on) {
    var l = card && card.querySelector('#lxExtLoad');
    if (l) l.style.display = on ? '' : 'none';
  }

  function showEmpty(on) {
    var e = card && card.querySelector('#lxExtEmpty');
    if (e) e.classList[on ? 'add' : 'remove']('is-on');
    if (iframe) iframe.style.visibility = on ? 'hidden' : '';
    if (card) {
      if (on) { card.style.height = '198px'; if (iframe) iframe.style.height = '1px'; }
      else { card.style.removeProperty('height'); }
    }
  }

  function inject() {
    var doc = null;
    try { doc = iframe.contentWindow.document; } catch (e) { return false; }
    if (!doc || !doc.documentElement) return false;
    doc.documentElement.classList.add('is-frame');
    doc.documentElement.classList.add('is-ext-mini');
    if (doc.getElementById('lxExtMiniCss')) return true;
    var s = doc.createElement('style');
    s.id = 'lxExtMiniCss';
    s.textContent = MINI;
    (doc.body || doc.head || doc.documentElement).appendChild(s);
    return true;
  }

  var lastFeed = '', lastFeedCard = 0;
  function feed(n) {
    if (!iframe) return false;
    var w = null;
    try { w = iframe.contentWindow; } catch (e) { w = null; }
    if (!w || !w.lxFill) return false;
    var d = lastData();
    /* 删楼删到没有数据的旧楼（开场白、用户话）时不要清空：卡片保持上一次的内容，
       总比「内容直接没了」好。只有一次都没填过才显示空态 */
    if (!d) { showEmpty(false); return false; }
    showEmpty(false);
    var want = n || cur;
    /* 数据没变（同一条回复里翻卡 / 重复触发）：只补卡号，不重填不重排 */
    if (d === lastFeed) {
      lastFeedCard = want;
      try { if (w.lxCardNow && w.lxCardNow() !== want) w.lxOpenCard(want); } catch (e) {}
      return true;
    }
    lastFeed = d; lastFeedCard = want;
    cacheData(d);
    needPolish = true;
    try {
      if (w.lxResetStatus) w.lxResetStatus();
      w.lxFill(d);
      scene(d);
      if (w.lxOpenCard) w.lxOpenCard(want);
    } catch (e) { return false; }
    /* 天气字段解析依赖填字后的 DOM，补一次就够；卡号只在组件自己跑偏时才补 */
    setTimeout(function () {
      if (!open) return;
      try { scene(d); } catch (e) {}
      try {
        if (cur === want && w.lxCardNow && w.lxCardNow() !== want) w.lxOpenCard(want);
      } catch (e) {}
    }, 260);
    return true;
  }

  /* 时间 / 天气 / 季节：把原始数据回写给状态卡，触发组件自己的天气粒子 */
  var PH_TABLE = [['deep', ['深夜', '半夜', '午夜', '凌晨', '子夜', '夜深']],
    ['dawn', ['黎明', '拂晓', '破晓', '清晨', '日出', '晨光']],
    ['morning', ['上午', '早上', '早晨', '清早']],
    ['noon', ['正午', '中午', '晌午', '日中']],
    ['afternoon', ['下午', '午后']],
    ['dusk', ['黄昏', '傍晚', '日落', '夕阳', '薄暮']],
    ['night', ['夜晚', '夜里', '晚上', '入夜', '深夜前', '夜']]];
  var SE_TABLE = [['spring', ['春', '樱', '桃花', '柳', '新绿']],
    ['summer', ['夏', '蝉', '暑', '荷']],
    ['autumn', ['秋', '落叶', '枫', '桂', '菊']],
    ['winter', ['冬', '霜', '雪', '寒', '冰']]];
  var SE_CN = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' };

  function pickPhase(text) {
    if (!text) return '';
    for (var i = 0; i < PH_TABLE.length; i++) {
      var ws = PH_TABLE[i][1];
      for (var j = 0; j < ws.length; j++) if (text.indexOf(ws[j]) >= 0) return PH_TABLE[i][0];
    }
    return '';
  }
  function monthSeason() {
    var m = new Date().getMonth() + 1;
    if (m >= 3 && m <= 5) return 'spring';
    if (m >= 6 && m <= 8) return 'summer';
    if (m >= 9 && m <= 11) return 'autumn';
    return 'winter';
  }
  function scene(raw) {
    if (!iframe || !raw) return;
    var doc = null;
    try { doc = iframe.contentWindow.document; } catch (e) { return; }
    if (!doc) return;
    var root = doc.querySelector('.lx-status') || doc.querySelector('.lx-card');
    if (!root) return;
    function grab(re) {
      var m = raw.match(re);
      return m ? String(m[1]).replace(/[\s　]+/g, '').replace(/^[|｜]+|[|｜]+$/g, '') : '';
    }
    var tT = grab(/(?:这一处时间|时间|Time)\s*[:：]\s*([^\n｜|]+)/i);
    var wxT = grab(/(?:天气|Weather)\s*[:：]\s*([^\n｜|]+)/i);
    if (!SET.wx) wxT = '';
    var seT = grab(/(?:季节|Season)\s*[:：]\s*([^\n｜|]+)/i);
    var phase = pickPhase(tT);
    if (!phase) phase = pickPhase(wxT);
    var season = '';
    for (var i = 0; i < SE_TABLE.length && !season; i++) {
      var ws = SE_TABLE[i][1];
      for (var j = 0; j < ws.length; j++) {
        if ((seT && seT.indexOf(ws[j]) >= 0) || (!seT && (tT + wxT + raw).indexOf(ws[j]) >= 0)) { season = SE_TABLE[i][0]; break; }
      }
    }
    if (!season) season = monthSeason();
    var PH_WORD = { deep: '深夜', dawn: '黎明', morning: '上午', noon: '正午', afternoon: '午后', dusk: '黄昏', night: '夜里' };
    var wantW = wxT, wantS = SE_CN[season] || '', wantP = phase, wantT = tT || (phase ? PH_WORD[phase] : '');
    if (root.getAttribute('data-weather') === wantW && root.getAttribute('data-season') === wantS &&
        root.getAttribute('data-phase') === (wantP || '') && root.getAttribute('data-time') === wantT) return;
    root.setAttribute('data-weather', wxT);
    root.setAttribute('data-season', SE_CN[season] || '');
    if (phase) root.setAttribute('data-phase', phase);
    root.setAttribute('data-time', tT || (phase ? PH_WORD[phase] : ''));
  }

  function place() {
    var h = H(), ey = realY(), land = W() > h;
    var w = land ? Math.min(Math.round(W() * 0.62), 372) : Math.min(Math.round(W() * 0.86), 360);
    if (W() < 340) w = Math.min(w, W() - 24);
    if (cardPos) {
      geo.w = Math.round(w);
      card.style.width = geo.w + 'px';
      card.style.top = clamp(cardPos.t, safeTop(), Math.max(safeTop(), H() - INS.b - 120)) + 'px';
      card.style.left = clamp(cardPos.l, INS.l + 8, Math.max(INS.l + 8, W() - geo.w - INS.r - 8)) + 'px';
      var tt = parseFloat(card.style.top) || safeTop();
      geo.cap = Math.min(Math.max(160, h - tt - safeBottom()), Math.round(h * 0.82), land ? 620 : 640);
      card.style.maxHeight = geo.cap + 'px';
      geo.top = parseFloat(card.style.top) || 8;
      return;
    }
    var top, cap;
    var st = safeTop(), sb = safeBottom();
    var aboveH = ey - 68 - st, belowTop = ey + 68, belowH = h - belowTop - sb;
    var minNeed = h < 620 ? 240 : 300;
    if (ey > h * 0.5 && aboveH >= minNeed) { top = st; cap = aboveH; }
    else if (belowH >= minNeed) { top = belowTop; cap = belowH; }
    else { top = st; cap = h - st - sb; }
    cap = Math.min(cap, Math.round(h * 0.8), land ? 560 : 620);
    var left = land ? Math.round(Math.max(INS.l + 8, Math.min(ey > h * 0.5 ? 14 : W() - w - 14, (W() - w) / 2)))
                    : Math.round((W() - w - INS.l + INS.r) / 2);
    left = clamp(left, INS.l + 8, Math.max(INS.l + 8, W() - w - INS.r - 8));
    geo = { top: top, cap: cap, left: left, w: Math.round(w) };
    card.style.left = geo.left + 'px';
    card.style.width = geo.w + 'px';
    card.style.top = top + 'px';
    card.style.maxHeight = cap + 'px';
  }

  /* 六项数值这一楼没写就藏起来，别留一排“—” */
  function polish() {
    var d = null;
    try { d = iframe.contentWindow.document; } catch (e) { return; }
    if (!d) return;
    var btns = d.querySelectorAll('.lx-stat'), shown = 0;
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i].querySelector('.lx-stat-val b');
      var v = b ? String(b.textContent).trim() : '';
      var empty = !v || v === '—' || v === '-' || v === '–' || v === '【  】';
      btns[i].style.display = empty ? 'none' : '';
      if (!empty) shown++;
    }
    var wrap = d.querySelector('.lx-st-stats');
    if (wrap) wrap.style.display = shown ? '' : 'none';
  }

  var lastReflow = 0, hCache = {};
  function measure() {
    if (!open || !iframe || !card) return;
    var empEl = card.querySelector('#lxExtEmpty');
    if (empEl && empEl.classList.contains('is-on')) { iframe.style.height = '198px'; return; }
    if (needPolish) { polish(); needPolish = false; }
    var doc = null;
    try { doc = iframe.contentWindow.document; } catch (e) { return; }
    if (!doc || !doc.body) return;
    var box = doc.querySelector('.lx-card') || doc.body;
    var hh = Math.max(90, Math.round(box.getBoundingClientRect().height) + 6);
    var maxIfr = Math.max(90, geo.cap - HEAD_H);
    var vh = Math.min(hh, maxIfr);
    var px = Math.round(vh) + 'px';
    hCache[cur] = px;   /* 下次开同一张卡直接拿这个高度，不用先 120px 再跳一下 */
    if (iframe.style.height !== px) iframe.style.height = px;
    /* 每次都让组件重算：内容变高但被上限卡住时高度字符串没变，光靠“变了才重算”会漏，
       翻牌卡的高度就停在旧值，底下的字会被裁掉 */
    var now = Date.now();
    if (now - lastReflow > 120) {
      lastReflow = now;
      try { if (iframe.contentWindow.lxReflow) iframe.contentWindow.lxReflow(); } catch (e2) {}
    }
  }

  function pump() {
    if (!open) return;
    /* 以前 6 次 measure（每次都跨 iframe 量尺寸 + 触发组件 reflow），
       收敛到 3 次：一次起步、一次等首帧字排完、一次兜底（图片加载由 iframe 内 ResizeObserver 接住） */
    var ts = [0, 240, 1500];
    for (var i = 0; i < ts.length; i++) setTimeout(function () { if (open) measure(); }, ts[i]);
  }

  /* ---------------- 第 6 颗球：设置 ---------------- */
  var setP = null, setMask = null, setOpen = false;

  function buildSettings() {
    if (setP) return;
    setMask = el('div'); setMask.id = 'lxExtMask';
    setMask.addEventListener('click', closeSettings);
    document.body.appendChild(setMask);
    setP = el('div'); setP.id = 'lxExtSetP';
    setP.innerHTML = '<div class="hd"><b>设置</b><em>v' + VER + '</em><button class="x" type="button">×</button></div>' +
      '<div class="bd"></div><div class="ft"><button class="rs" type="button">全部恢复默认</button></div>';
    document.body.appendChild(setP);
    setP.querySelector('.x').addEventListener('click', closeSettings);
    setP.querySelector('.rs').addEventListener('click', function () {
      META = metaDefaults(); saveMeta();
      SET = { wx: 1, clean: 1, anim: 1, tips: 1, warm: 1, upd: 1, hide: {} }; saveSet(); applySet();
      try { paintNodes(); paintOrb(); } catch (e) {}
      renderSettings(); tip('已恢复默认');
    });
    setP.addEventListener('click', function (e) {
      var t = e.target, hit = null;
      while (t && t !== setP) {
        if (t.classList && t.classList.contains('sw')) { hit = t; break; }
        if (t.classList && t.classList.contains('ballrow')) { hit = t; break; }
        if (t.id === 'lxUpB') { hit = t; break; }
        if (t.id === 'lxPause') { hit = t; break; }
        t = t.parentNode;
      }
      if (!hit) return;
      if (hit.classList && hit.classList.contains('sw')) {
        if (hit.getAttribute('data-h')) return toggleHide(parseInt(hit.getAttribute('data-h'), 10), hit);
        return toggleSet(hit.getAttribute('data-k'), hit);
      }
      if (hit.classList && hit.classList.contains('ballrow')) {
        var num = parseInt(hit.getAttribute('data-n'), 10);
        closeSettings();
        setTimeout(function () { openEdit(num); }, 140);
        return;
      }
      if (hit.id === 'lxUpB') return manualCheck();
      if (hit.id === 'lxPause') {
        try { localStorage.setItem('lxExtOff', '1'); } catch (e9) {}
        tip('已暂停 · 重新进酒馆就不加载了');
        return;
      }
    });
    renderSettings();
  }

  function renderSettings() {
    if (!setP) return;
    var bd = setP.querySelector('.bd');
    var SW = [
      ['wx', '天气粒子', '雨丝、雪花、雾层跟着聊天里的天气变'],
      ['clean', '自动隐藏数据段', '正文里的 &lt;lx_data&gt; 只收进球里；关掉后新消息会原样露出'],
      ['anim', '界面动效', '球心转圈、扇面弹出、面板滑入'],
      ['tips', '操作提示', '保存、出错时在球下方闪一行小字'],
      ['warm', '空闲预热', '启动后先静默备好卡片，第一次点更快'],
      ['upd', '自动检查新版', '后台每 18 秒查一次仓库；怕打扰就关着，用下面手动检查']
    ];
    var h = '<div class="grp">显示</div>';
    for (var i = 0; i < SW.length; i++) {
      h += '<div class="row2"><div><div class="t">' + SW[i][1] + '</div><div class="s">' + SW[i][2] + '</div></div>' +
        '<div class="sw' + (SET[SW[i][0]] ? ' on' : '') + '" data-k="' + SW[i][0] + '"><i></i></div></div>';
    }
    h += '<div class="grp">板块开关 · 关掉的那颗不会出现在扇面里</div>';
    for (var n = 0; n <= 6; n++) {
      var img = MI(n), nm = NM(n), ic = NI(n), off = isHide(n);
      var pv = img
        ? '<span class="ic' + (isChipImg(img) ? '' : ' is-free') + '" style="background-image:url(' + img + ')"></span>'
        : '<span class="ic">' + (n === 0 ? '主' : ic) + '</span>';
      h += '<div class="ballrow' + (off ? ' is-off' : '') + '" data-n="' + n + '">' + pv +
        '<div class="nm">' + nm + '<i>' + (n === 0 ? '主球 · 一直显示' : '0' + n + ' · 点名字可改') + '</i></div>' +
        (n ? '<div class="sw sm' + (off ? '' : ' on') + '" data-h="' + n + '"><i></i></div>' : '') +
        '<button type="button">改</button></div>';
    }
    h += '<div class="grp">兜底</div><div class="row2"><div><div class="t">暂停悬浮球</div>' +
      '<div class="s">下次进入酒馆不再加载它。想恢复：地址末尾加 ?lxext=on 再进一次</div></div>' +
      '<button id="lxPause" type="button" style="border:1px solid #f0d3c7;background:#fff7f4;border-radius:9px;padding:7px 11px;font-size:11.5px;color:#a4593f">暂停</button></div>';
    h += '<div class="grp">版本</div>' +
      '<div class="row2"><div><div class="t">酒馆仪表盘 v' + VER + '</div>' +
      '<div class="s" id="lxUpSrc">' + updSrcText() + '</div>' +
      '<div class="s" id="lxUpT">点「检查」看看仓库有没有新版</div></div>' +
      '<button id="lxUpB" type="button" style="border:1px solid #deece7;background:#fff;border-radius:9px;padding:7px 11px;font-size:11.5px;color:#527a72">检查</button></div>';
    bd.innerHTML = h;
  }

  function openSettings() {
    buildSettings();
    renderSettings();
    setOpen = true;
    setMask.classList.add('is-on');
    setP.classList.add('is-on');
  }
  function closeSettings() {
    setOpen = false;
    if (setMask) setMask.classList.remove('is-on');
    if (setP) setP.classList.remove('is-on');
  }

  function toggleSet(k, node) {
    if (!k) return;
    SET[k] = SET[k] ? 0 : 1;
    saveSet();
    if (node) node.classList.toggle('on', !!SET[k]);
    if (k === 'anim') applySet();
    if (k === 'wx') { try { var d = lastData(); if (d) scene(d); } catch (e) {} }
    if (k === 'clean' && SET[k]) { try { cleanBodies(); } catch (e) {} }
    tip(SET[k] ? '已打开' : '已关掉');
  }

  function toggleHide(n, node) {
    if (!n) return;
    if (!SET.hide) SET.hide = {};
    SET.hide[n] = SET.hide[n] ? 0 : 1;
    saveSet();
    if (node) node.classList.toggle('on', !SET.hide[n]);
    var row = setP && setP.querySelector('.ballrow[data-n="' + n + '"]');
    if (row) row.classList.toggle('is-off', !!SET.hide[n]);
    try { paintNodes(); } catch (e) {}
    if (fan) layoutFan();
    tip(SET.hide[n] ? ('0' + n + ' 已收起') : ('0' + n + ' 回来了'));
  }

  function updSrcText() {
    if (!manDir) return '仓库发了新版，这里会提示';
    return '更新源 ' + manDir.replace(/^.*third-party\//, '').replace(/\/$/, '');
  }

  function setPullBtn(b) {
    if (!b) return;
    b.textContent = '拉取更新';
    b.onclick = function () {
      b.textContent = '拉取中…'; b.disabled = true;
      pullUpdate(function (ok, why) {
        b.disabled = false;
        if (ok) {
          var t0 = setP && setP.querySelector('#lxUpT');
          if (t0) t0.textContent = '已拉到最新 · 正在重载';
          b.textContent = '拉取中…';
          setTimeout(hardReload, 800);
        }
        else { b.textContent = '拉取更新'; var t2 = setP && setP.querySelector('#lxUpT'); if (t2) t2.textContent = '拉取失败（' + (why || '') + '）· 去扩展列表手动 Update'; }
      });
    };
  }

  function setRefreshBtn(b) {
    if (!b) return;
    b.textContent = '刷新';
    b.onclick = function () { hardReload(); };
  }

  function manualCheck() {
    var t = setP && setP.querySelector('#lxUpT');
    var src = setP && setP.querySelector('#lxUpSrc');
    var b = setP && setP.querySelector('#lxUpB');
    if (t) t.textContent = '正在查…';
    if (b && b.textContent === '刷新') b.textContent = '检查';
    checkNew().then(function (r) {
      if (src) src.textContent = updSrcText();
      if (!t) return;
      if (!r) { t.textContent = '这次没查成'; return; }
      if (r.ver && newer(r.ver, VER)) { t.textContent = '发现新版 v' + r.ver + '，点右边刷新'; setRefreshBtn(b); }
      else if (r.sig) { t.textContent = '本机文件已更新，点右边刷新'; setRefreshBtn(b); }
      else if (r.remote && newer(r.remote, VER)) {
        t.textContent = '仓库已是 v' + r.remote + '，本机还是 v' + VER + ' · 点右边「拉取更新」';
        setPullBtn(b);
      } else if (!r.dir) t.textContent = '没认出扩展地址，这次查不了';
      else t.textContent = '已是最新 v' + VER;
    });
  }

  function openCard(n) {
    if (n === 6) { closeFan(); openSettings(); return; }
    if (isHide(n)) { closeFan(); openSettings(); return; }
    cur = n || 1;
    closeFan();
    buildCard();
    ensureFrame();
    open = true;
    if (iframe) iframe.style.height = hCache[cur] || '120px';
    var h = card.querySelector('#lxExtHead');
    paintBadge(h.querySelector('b'), cur);
    h.querySelector('.t').textContent = NM(cur);
    place();
    card.classList.add('is-on');
    orb.classList.add('is-on');
    setTimeout(function () {
      try {
        var win = iframe.contentWindow, doc = win.document;
        if (!doc.body || win.__lxRO) return;
        win.__lxRO = new win.ResizeObserver(function () { measure(); });
        win.__lxRO.observe(doc.body);
        if (doc.querySelector('.lx-card')) win.__lxRO.observe(doc.querySelector('.lx-card'));
      } catch (e) {}
    }, 200);
    showLoad(!frameReady);
    inject(); showEmpty(!lastData()); feed(cur);
    pump();

  }

  function onResize() {
    readInsets();
    if (pos) { pos.x = clamp(pos.x, 18, W() - 18); applyPos(); }
    if (fanOn) layoutFan();
    if (open) { if (cardPos) { cardPos = null; } place(); pump(); }
    if (newPill) newPill.style.top = 'calc(env(safe-area-inset-top, 0px) + 10px)';
  }

  function bindCardDrag() {
    var head = card.querySelector('#lxExtHead');
    function pt(ev) {
      var t = ev.touches && ev.touches[0] ? ev.touches[0] : (ev.changedTouches && ev.changedTouches[0] ? ev.changedTouches[0] : ev);
      return { x: t.clientX || 0, y: t.clientY || 0 };
    }
    var lastTouch = 0;
    function down(ev) {
      if (ev.target && ev.target.id === 'lxExtX2') return;
      if (ev.type === 'touchstart') lastTouch = Date.now();
      else if (Date.now() - lastTouch < 700) return;
      var r = card.getBoundingClientRect(), q = pt(ev);
      cardDrag = { sx: q.x, sy: q.y, ol: r.left, ot: r.top, moved: false };
      head.style.cursor = 'grabbing';
      if (ev.cancelable) ev.preventDefault();
    }
    function move(ev) {
      if (!cardDrag) return;
      var q = pt(ev), dx = q.x - cardDrag.sx, dy = q.y - cardDrag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 8) cardDrag.moved = true;
      if (!cardDrag.moved) return;
      cardPos = { l: cardDrag.ol + dx, t: cardDrag.ot + dy };
      placeRaf();
      if (ev.cancelable) ev.preventDefault();
    }
    function up() {
      if (!cardDrag) return;
      cardDrag = null;
      head.style.cursor = 'grab';
      if (cardPos) {
        cardPos.l = clamp(cardPos.l, 8, Math.max(8, W() - geo.w - 8));
        cardPos.t = clamp(cardPos.t, 8, Math.max(8, H() - 90));
        place();
      }
    }
    head.addEventListener('touchstart', down, { passive: false });
    head.addEventListener('touchmove', move, { passive: false });
    head.addEventListener('touchend', up);
    head.addEventListener('touchcancel', up);
    head.addEventListener('mousedown', function (e) { e.preventDefault(); down(e); });
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  }

  function closeCard(quiet) {
    open = false;
    if (card) card.classList.remove('is-on');
    if (iframe && iframe.style.height) iframe.style.height = '';
    if (quiet) orb.classList.remove('is-on');
    else setTimeout(function () { if (!open) openFan(); }, 40);
  }

  function toggle() {
    if (open) closeCard(true);
    else if (fanOn) closeFan();
    else openFan();
  }

  /* ---------------- 球 ---------------- */
  function build() {
    css();
    calcSizes();
    if (orb && orb.isConnected) return;
    orb = el('button'); orb.id = 'lxExtOrb'; orb.type = 'button';
    try { orb.setAttribute('data-lxv', VER); } catch (e0) {}
    orb.setAttribute('aria-label', '仪表盘');
    orb.innerHTML = '<i class="sp"><i></i></i><span class="core">组件</span>';
    document.body.appendChild(orb);
    paintOrb();
    if (!load()) { pos.x = W() - 32; pos.y = H() - 100; pos.edge = 'r'; }
    applyPos();
    bind();
    window.addEventListener('resize', calcSizes);
  }

  function bind() {
    function pt(ev) {
      var t = ev.touches && ev.touches[0] ? ev.touches[0] : (ev.changedTouches && ev.changedTouches[0] ? ev.changedTouches[0] : ev);
      return { x: t.clientX || 0, y: t.clientY || 0 };
    }
    var lastTouch = 0;
    function down(ev) {
      if (ev.type === 'touchstart') lastTouch = Date.now();
      else if (Date.now() - lastTouch < 700) return false;
      var q = pt(ev);
      drag = { sx: q.x, sy: q.y, ox: realX(), oy: realY(), t: Date.now(), moved: false };
      orb.classList.add('is-grab');
      if (ev.cancelable) ev.preventDefault();
      return false;
    }
    function move(ev) {
      if (!drag) return;
      var q = pt(ev), dx = q.x - drag.sx, dy = q.y - drag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 6) {
        if (!drag.moved) { drag.moved = true; closeFan(); }
      }
      if (!drag.moved) return;
      pos.x = clamp(drag.ox + dx, 30, W() - 30);
      pos.y = clamp(drag.oy + dy, 34, H() - 34);
      pos.edge = null;
      posRaf();
      if (ev.cancelable) ev.preventDefault();
      return false;
    }
    function up() {
      if (!drag) return;
      var dt = Date.now() - drag.t, moved = drag.moved;
      drag = null;
      orb.classList.remove('is-grab');
      if (!moved && dt >= 640) { tip('扩展 ' + VER + ' · 已运行'); openEdit(0); return; }
      if (!moved) toggle();
      else { snap(); if (open) { place(); pump(); } }
    }
    orb.addEventListener('touchstart', down, { passive: false });
    orb.addEventListener('touchmove', move, { passive: false });
    orb.addEventListener('touchend', up);
    orb.addEventListener('touchcancel', function () { drag = null; orb.classList.remove('is-grab'); });
    orb.addEventListener('mousedown', function (e) { e.preventDefault(); down(e); });
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    window.addEventListener('resize', function () {
      applyPos(); if (fanOn) layoutFan();
      if (open) { place(); measure(); }
    });
    document.addEventListener('keydown', function (e) {
      { if (open) closeCard(true); else closeFan(); }
    });
  }


  /* ---------------- 把正文里的数据段抠掉（纯 DOM，不用正则规则） ---------------- */
  var cleanTimer = null, cleanBusy = false;

  var SEC = '状态|计划|日记|手机|书摘|自由|日历|记录|浏览|通话|账单|相册|地图|消息|音乐|备忘|便签|日程|任务|作息|名片|支付|聊天|朋友圈';
  var SECRE = new RegExp('[\\[【](' + SEC + ')[\\]】]');
  var BRE = /[\[【][^\[\]【】\n]{1,10}[\]】]/;
  var KEYRE = /(名字|身份|好感度|信任度|体力|欲望|心动|理智|款式|标题|署名|批注|地点|天气|温度|读到|次数|为什么搜|为什么买|条目|金额|时间|看了|删掉|来源)\s*[:： ]/;

  function countOf(txt, re) {
    var g = new RegExp(re.source, 'g');
    var arr = txt.match(g);
    return arr ? arr.length : 0;
  }
  function uniqOf(txt, re) {
    var g = new RegExp(re.source, 'g'), arr = txt.match(g), o = {}, c = 0;
    if (arr) for (var i = 0; i < arr.length; i++) { if (!o[arr[i]]) { o[arr[i]] = 1; c++; } }
    return c;
  }

  function cutRanges(el, ranges) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null, false);
    var nodes = [], brs = [], off = 0, n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === 3) {
        var nv = n.nodeValue;
        if (nv == null) continue;
        nodes.push([n, off, off + nv.length]);
        off += nv.length;
      } else if (n.tagName === 'BR') {
        brs.push([n, off]);
      }
    }
    var from = ranges[0][0], to = ranges[ranges.length - 1][1];
    for (var k = 0; k < nodes.length; k++) {
      var node = nodes[k][0], s0 = nodes[k][1], e0 = nodes[k][2], keep = '';
      if (node.nodeValue == null) continue;
      if (e0 <= from || s0 >= to) continue;
      for (var i = s0; i < e0; i++) {
        var hit = false;
        for (var r = 0; r < ranges.length; r++) {
          if (i >= ranges[r][0] && i < ranges[r][1]) { hit = true; break; }
        }
        if (!hit) keep += node.nodeValue.charAt(i - s0);
      }
      if (keep !== node.nodeValue) node.nodeValue = keep;
    }
    /* 换行在酒馆里是 <br>，只抠字不抠它，末尾就留一大段空白 —— 落在数据区里的 <br> 一并删掉 */
    for (var b = 0; b < brs.length; b++) {
      if (brs[b][1] >= from) { try { brs[b][0].parentNode.removeChild(brs[b][0]); } catch (e) {} }
    }
  }

  function tidy(el) {
    var ps = el.querySelectorAll('p');
    for (var i = ps.length - 1; i >= 0; i--) {
      var e = ps[i];
      if (!e.children.length && !e.textContent.trim()) {
        try { e.parentNode.removeChild(e); } catch (err) {}
      }
    }
    var inner = el.textContent.replace(/[\s\u200b]/g, '');
    var mes = el.closest ? el.closest('.mes') : null;
    if (!inner && !el.querySelector('img,canvas,svg,video')) {
      el.setAttribute('data-lx-hidden', '1');
      if (mes) { mes.setAttribute('data-lx-mes-hidden', '1'); mes.style.setProperty('display', 'none', 'important'); }
    } else if (mes && mes.getAttribute('data-lx-mes-hidden') === '1') {
      mes.removeAttribute('data-lx-mes-hidden'); mes.style.removeProperty('display');
    }
  }

  /* 只处理「确实是数据块」的情形，宁漏不误杀 */
  function findRanges(t) {
    var ranges = [], m, re;
    if (t.indexOf('lx_data') < 0 && !SECRE.test(t) && !BRE.test(t)) return ranges;
    /* 1) 有开标签：到最近的闭标签，没有就吃到结尾 */
    if (/<\s*lx_data\s*>/i.test(t)) {
      re = /<\s*lx_data\s*>[\s\S]*?(?:<\s*\/\s*lx_data\s*>|$)/gi;
      var mm = t.match(re) || [];
      var idx = 0;
      for (var i = 0; i < mm.length; i++) {
        idx = t.indexOf(mm[i], idx);
        if (idx < 0) break;
        ranges.push([idx, idx + mm[i].length]);
        idx += mm[i].length;
      }
    }
    /* 2) 只有闭标签：这一楼基本就是数据尾巴 */
    if (!ranges.length && /<\s*\/\s*lx_data\s*>/i.test(t)) {
      var cm = /<\s*\/\s*lx_data\s*>/i.exec(t);
      ranges.push([0, cm.index + cm[0].length]);
    }
    /* 3) 完全无标签：识别到内置分段标签（手机/书摘/浏览/记录/足迹…）就直接认；
       只有 BRE 裸标记时，才退回到「2 键值对 + 1 种标记」的宽松门槛 */
    if (!ranges.length) {
      var sm = SECRE.exec(t), bm = BRE.exec(t);
      var st = sm ? sm.index : (bm ? bm.index : -1);
      var tail = st >= 0 ? t.slice(st) : '';
      var strong = !!sm;
      if (st >= 0 && (strong || (countOf(tail, KEYRE) >= 2 && uniqOf(tail, BRE) >= 1))) ranges.push([st, t.length]);
    }
    return ranges;
  }

  function escH(x) {
    /* 换行换成 &#10;：HTML 里看不见，但 textContent 读回来还是 \n，
       扩展自己解析数据时不会因为丢了换行而解析错 */
    return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '&#10;');
  }
  function getCtx() {
    try { return (window.SillyTavern && SillyTavern.getContext) ? SillyTavern.getContext() : null; } catch (e) { return null; }
  }
  function saveSoft() {
    var c0 = null;
    try { c0 = getCtx(); } catch (e) {}
    var tries = [
      function () { return typeof saveChatDebounced === 'function' ? saveChatDebounced() : null; },
      function () { return c0 && typeof c0.saveChatDebounced === 'function' ? c0.saveChatDebounced() : null; },
      function () { return typeof saveChat === 'function' ? saveChat() : null; },
      function () { return c0 && typeof c0.saveChat === 'function' ? c0.saveChat() : null; }
    ];
    for (var i = 0; i < tries.length; i++) {
      try { if (tries[i]() != null) return; } catch (e) {}
    }
  }

  /* 关键：把数据段从「消息本体」里换成一个 display:none 的 div。
     这样不管酒馆怎么重绘、大退重进、暂停、换卡，存档里这一楼本身就没有正文数据了，
     DOM 侧再怎么晚到也不会漏；同时原文还留在 div 里，量数据/仪表盘照样读得到。 */
  function persistHide(el) {
    try {
      var mid = parseInt(el.getAttribute('mesid') || el.getAttribute('data-mesid') || '', 10);
      var c = ctx(), msg = null;
      if (mid >= 0 && c && c.chat) msg = c.chat[mid];
      /* 兜底：id 取不到 / 与楼位对不上时，按正文前缀在聊天数组里找回这一楼。
         以前这里直接返回 null，消息本体就一直留着数据段，下次重绘整段漏在正文。 */
      if (!msg && c && c.chat) {
        var pref = String(el.textContent || '').replace(/\s+/g, '').slice(0, 16);
        if (pref) {
          for (var fi = 0; fi < c.chat.length; fi++) {
            var fm = c.chat[fi];
            if (fm && String(fm.mes || '').replace(/\s+/g, '').indexOf(pref) === 0) { msg = fm; break; }
          }
        }
      }
      if (!msg) return null;
      msg.extra = msg.extra || {};
      if (typeof msg.extra.lxRaw === 'string' && msg.extra.lxRaw) {
        /* 兼容早期只存了原文、没把 mes 清干净的楼：重跑时再补剪一次 */
        var src0 = String(msg.mes || '');
        var rr0 = findRanges(src0);
        if (rr0.length) {
          var a0 = rr0[0][0], b0 = rr0[rr0.length - 1][1];
          msg.mes = (src0.slice(0, a0) + src0.slice(b0)).replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
          saveSoft();
        }
        return msg.extra.lxRaw;
      }

      var src = String(msg.mes || '');
      /* 兼容 2.9.0 写进去的隐藏 div：把原文捞出来、把壳从 mes 里删掉 */
      if (src.indexOf('class="lx-src"') >= 0) {
        var raw0 = '';
        src = src.replace(/<div[^>]*class="lx-src"[^>]*>([\s\S]*?)<\/div>/gi, function (all, inner) {
          raw0 += inner;
          return '';
        });
        raw0 = unesc(raw0);
        msg.mes = src.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
        msg.extra.lxRaw = raw0;
        saveSoft();
        return raw0;
      }

      var rr = findRanges(src);
      if (!rr.length) return null;
      var s0 = rr[0][0], e0 = rr[rr.length - 1][1];
      var raw = src.slice(s0, e0);
      /* 自定义实体卡 <ice>…</ice> 在数据段之前，别跟着一起丢，一并存进 lxRaw */
      var ice = '', ir = /<(?:ice|free|custom_card)\s*>([\s\S]*?)<\/(?:ice|free|custom_card)>/gi, im;
      while ((im = ir.exec(src))) ice += im[1];
      /* 直接把数据段从消息本体里删掉：正文、存档、发给模型的上下文里都不会再有它 */
      msg.mes = (src.slice(0, s0) + src.slice(e0)).replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
      msg.extra.lxRaw = (ice.trim() ? '<ice>' + ice.trim() + '</ice>\n' : '') + raw;
      msg.extra.lxHidden = 1;
      saveSoft();
      return raw;
    } catch (e) { return null; }
  }

  function unesc(x) {
    return String(x).replace(/&#10;/g, '\n').replace(/&#9;/g, '\t')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  }

  function stripOne(el) {
    /* 2.9.0 写进去的隐藏 div：把原文搬进 extra.lxRaw，再从 DOM 和消息里删掉 */
    var srcDiv = el.querySelector ? el.querySelector('.lx-src') : null;
    if (srcDiv) {
      var raw1 = persistHide(el);
      if (raw1 != null) { try { srcDiv.parentNode.removeChild(srcDiv); } catch (e) {} }
      return;
    }
    var t = el.textContent || '';
    if (t.length > 120000) return;
    var ranges = findRanges(t);
    if (!ranges.length) {
      if (el.getAttribute('data-lx-hidden') === '1') {
        el.style.removeProperty('display');
        el.removeAttribute('data-lx-hidden');
      }
      return;
    }
    var hid = persistHide(el);
    /* 存档楼位没对上、原文没存下来时，绝不能再剪 DOM：否则正文被掏空又找不回来 */
    if (hid == null) return;
    cutRanges(el, ranges);
    tidy(el);
  }

  var cleanAgain = false, cleanResume = 0;
  function cleanBodies(list) {
    if (!SET.clean) return;
    if (cleanBusy) { cleanAgain = true; return; }
    cleanBusy = true;
    var t0 = Date.now(), more = false, i = 0;
    try {
      /* 只扫 .mes，一次覆盖整楼；按「内容长度」判断是否处理过，
         流式追加/重绘（长度变了）会立刻重扫，不会被误跳过。
         有 list（抖动里新冒出来的那些楼）就只扫它们，长聊天不再整页重扫。 */
      var els = (list && list.length) ? list : document.querySelectorAll('.mes');
      var from = (list && list.length) ? 0 : cleanResume;
      if (from >= els.length) from = 0;
      for (i = from; i < els.length; i++) {
        /* 40ms 预算到了不能就这么算了：长聊天（几十楼）里排在后面的楼会被永远漏掉，
           必须记下断点、下一轮接着扫 */
        if (Date.now() - t0 > 40) { more = true; break; }
        var e = els[i];
        if (!e || !e.isConnected) continue;
        var t = e.textContent || '';
        var len = String(t.length);
        /* 备忘记的是「清理之后」的长度，不是清理之前的。
           以前记清理前的长度，结果流式被中断、酒馆把这一楼按原文（含数据块）重绘回来时，
           长度又正好等于那个旧值 → 被当成「扫过了」直接跳过，数据就整段漏在正文里。
           双保险：就算长度对得上，只要正文里仍有可识别的数据段，照样重扫一遍。 */
        if (e.getAttribute('data-lx-len') === len && e.getAttribute('data-lx-clean') === '1' && !findRanges(t).length) continue;
        try { stripOne(e); } catch (e2) {}
        e.setAttribute('data-lx-len', String(((e.textContent || '') || '').length));
        e.setAttribute('data-lx-clean', '1');
      }
      cleanResume = (list && list.length) ? 0 : (more ? i : 0);
    } catch (e) { cleanResume = 0; }
    cleanBusy = false;
    if (more) setTimeout(function () { try { cleanBodies(); } catch (e) {} }, 60);
    if (cleanAgain) { cleanAgain = false; setTimeout(function () { try { cleanBodies(); } catch (e) {} }, 40); }
  }

  var pendingEls = [];
  function scheduleClean(ms) {
    pendingEls = [];
    clearTimeout(cleanTimer);
    cleanTimer = setTimeout(function () { cleanBodies(); }, ms == null ? 300 : ms);
  }

  function scheduleCleanList(els, ms) {
    for (var i = 0; i < els.length; i++) if (pendingEls.indexOf(els[i]) < 0) pendingEls.push(els[i]);
    if (pendingEls.length > 60) pendingEls = pendingEls.slice(-20);
    clearTimeout(cleanTimer);
    cleanTimer = setTimeout(function () {
      var l = pendingEls; pendingEls = [];
      cleanBodies(l);
    }, ms);
  }

  var mo = null, watchTries = 0;
  function watchBodies() {
    if (typeof MutationObserver === 'undefined') return;
    var root = document.getElementById('chat');
    if (!root) { if (watchTries++ < 30) setTimeout(watchBodies, 800); return; }
    if (mo) { try { mo.disconnect(); } catch (e) {} }
    mo = new MutationObserver(function (recs) {
      /* 只挑「新出现 / 文字变了」的楼去清理，别的楼一律跳过 */
      var hot = [], i, k;
      if (recs.length > 80) return scheduleClean(320);
      for (i = 0; i < recs.length; i++) {
        var r = recs[i];
        if (r.type === 'characterData') {
          var pe = r.target && r.target.parentElement;
          var m1 = pe && pe.closest ? pe.closest('.mes') : null;
          if (m1) hot.push(m1);
          continue;
        }
        for (k = 0; k < r.addedNodes.length; k++) {
          var n = r.addedNodes[k];
          if (n.nodeType === 1) {
            var m2 = n.closest ? n.closest('.mes') : null;
            if (m2) hot.push(m2);
            if (n.querySelectorAll) {
              var sub = n.querySelectorAll('.mes');
              for (var j = 0; j < sub.length; j++) hot.push(sub[j]);
            }
          } else if (n.parentElement) {
            var m3 = n.parentElement.closest ? n.parentElement.closest('.mes') : null;
            if (m3) hot.push(m3);
          }
        }
      }
      if (!hot.length) return scheduleClean(320);
      scheduleCleanList(hot, 120);
    });
    mo.observe(root, { childList: true, subtree: true });
    /* 冷启动（尤其大退重进）这一楼是按存档原文重画的，数据段落全在，
       所以多补几轮，别指望一次就扫完 */
    scheduleClean(350);
    [900, 1800, 3200].forEach(function (t) { setTimeout(function () { try { cleanBodies(); } catch (e) {} }, t); });
    /* 先照顾「眼前这一楼」：冷启动时最新一楼最可能带数据，别等整页扫到它 */
    [120, 600].forEach(function (t) {
      setTimeout(function () {
        try {
          var ms = document.querySelectorAll('.mes');
          var tail = [];
          for (var i = Math.max(0, ms.length - 3); i < ms.length; i++) tail.push(ms[i]);
          if (tail.length) cleanBodies(tail);
        } catch (e) {}
      }, t);
    });
  }

  /* ---------------- 兜底：自己往酒馆里注册一条隐藏正则 ---------------- */
  var REGEX_NAME = '酒馆仪表盘 · 藏数据（扩展自动）';
  function ensureRegex() {
    var c = ctx();
    if (!c) return;
    if (!SET.clean) return;
    try {
      var st = c.extensionSettings;
      if (!st) return;
      var arr = st.regex;
      if (!arr) { arr = st.regex = []; }
      var has = false;
      for (var i = 0; i < arr.length; i++) {
        var it = arr[i];
        if (!it) continue;
        if (it.scriptName === REGEX_NAME) { has = true; break; }
        /* 已经有别的正则也在藏 lx_data 的话，就不再重复添加 */
        if (typeof it.findRegex === 'string' && it.findRegex.indexOf('lx_data') >= 0 && !it.replaceString) { has = true; break; }
      }
      if (!has) {
        arr.push({
          id: 'lx-' + String(Date.now()) + '-' + Math.floor(Math.random() * 9999),
          scriptName: REGEX_NAME,
          findRegex: '/<\\s*lx_data\\s*>[\\s\\S]*?(<\\s*\\/\\s*lx_data\\s*>|$)/g',
          replaceString: '',
          trimStrings: [],
          placement: [2],
          disabled: false,
          markdownOnly: true,
          promptOnly: false,
          runOnEdit: true,
          substituteRegex: false,
          minDepth: 0,
          maxDepth: 0
        });
      }
      /* 确保是启用状态 */
      for (var j = 0; j < arr.length; j++) {
        if (arr[j] && arr[j].scriptName === REGEX_NAME) arr[j].disabled = false;
      }
      if (typeof c.saveSettingsDebounced === 'function') c.saveSettingsDebounced();
      if (typeof c.saveSettings === 'function') c.saveSettings();
    } catch (e) {}
  }

  var diagEl = null;
  function diag(text, act) {
    if (!diagEl) {
      diagEl = el('div'); diagEl.id = 'lxExtDiag';
      diagEl.style.cssText = [
        'position:fixed', 'z-index:2147483606', 'left:50%', 'top:calc(env(safe-area-inset-top, 0px) + 10px)',
        'transform:translateX(-50%)', 'max-width:86vw', 'padding:8px 13px', 'border-radius:13px',
        'background:#fff6f2', 'border:1px solid #f0c3b2', 'color:#8d4a34',
        'font:12.5px/1.5 -apple-system,"PingFang SC",sans-serif', 'box-shadow:0 6px 18px #00000026'
      ].join(';');
      document.body.appendChild(diagEl);
    }
    diagEl.textContent = text;
    diagEl.style.display = 'block';
    diagEl.onclick = function () { (act || hardReload)(); };
  }

  function selfCheck() {
    try {
      if (open || fanOn) return;
      var all = Array.prototype.slice.call(document.querySelectorAll('#lxExtOrb'));
      var mine = null;
      for (var x1 = 0; x1 < all.length; x1++) if (all[x1].getAttribute('data-lxv') === VER) mine = all[x1];
      if (mine) {
        for (var x2 = 0; x2 < all.length; x2++) if (all[x2] !== mine && all[x2].parentNode) all[x2].parentNode.removeChild(all[x2]);
      }
      var o = mine || (all.length ? all[0] : null);
      if (!o) { diag('球没画出来 · 点我重载'); return; }
      var r = o.getBoundingClientRect();
      if (!r.width || r.left < -40 || r.top < -40 || r.left > W() + 40 || r.top > H() + 40) {
        try { pos = { x: W() - 30, y: H() - 96 }; applyPos(); } catch (e1) {}
        r = o.getBoundingClientRect();
      }
      function hit() {
        var pt = document.elementFromPoint(Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2));
        return pt && (o === pt || o.contains(pt));
      }
      if (hit()) { if (diagEl) diagEl.style.display = 'none'; return; }
      /* 有东西盖着：先把可能残留的浮层收掉再试一次 */
      try { closeSettings(); closeCrop(); } catch (e2) {}
      var sc0 = document.getElementById('lxExtScrim'); if (sc0) sc0.classList.remove('is-on');
      var mk0 = document.getElementById('lxExtMask'); if (mk0) mk0.classList.remove('is-on');
      if (card) card.classList.remove('is-on');
      if (fan) fan.classList.remove('is-on');
      open = false; fanOn = false;
      if (hit()) return;
      /* 还是被盖着：静默重试下一轮，不再弹“被挡住”的提醒 */
    } catch (e3) {}
  }

  function boot() {
    /* 同一个扩展被装了两份时，酒馆会把它注册两次，两份脚本会各自建球、各自塞样式，
       结果就是两个实例互相拉扯（卡面写晴、粒子还挂着上一轮的雨）。
       这里加个全局闸：先到的那个跑，后来的直接让路 */
    if (window.__lxExtAlive) return;
    window.__lxExtAlive = true;
    try {
      var qs = String(location.search || '') + String(location.hash || '');
      if (/lxext=off/i.test(qs)) { try { localStorage.setItem('lxExtOff', '1'); } catch (e6) {} }
      if (/lxext=on/i.test(qs)) { try { localStorage.removeItem('lxExtOff'); } catch (e7) {} }
      if (localStorage.getItem('lxExtOff') === '1') { try { window.__lxSkip = 1; } catch (e0b) {} return; }
    } catch (e8) {}
    try { bootCore(); } catch (e) {
      try { diag('初始化出错：' + (e && e.message ? e.message : e), hardReload); } catch (e2) {}
    }
    setTimeout(selfCheck, 1400);
    setTimeout(selfCheck, 4000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) setTimeout(selfCheck, 700); });
  }

  function bootCore() {
    readInsets();
    applySet();
    build();
    watchBodies();
    /* 兜底心跳：不管酒馆什么时候把整楼按原文重画回来，隔几秒补扫一轮，
       覆盖「思考前暂停 / 中断生成 / 删楼重绘」等没命中事件的场景 */
    setInterval(function () { if (!document.hidden) { try { cleanBodies(); } catch (e) {} } }, 6000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) scheduleClean(150); });
    window.addEventListener('focus', function () { scheduleClean(150); });
    setTimeout(ensureRegex, 900);
    /* 空闲时先把 iframe 解析好，第一次点卡就不用等 315KB */
    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 2400); };
    idle(function () {
      if (document.hidden || frameBuilt || !SET.warm) return;
      try { buildCard(); ensureFrame(); } catch (e) {}
    }, { timeout: 6000 });
    window.addEventListener('error', function (ev) {
      try {
        if (ev && ev.message) {
          var loc = '';
          if (ev.filename) loc = ev.filename.split('/').pop();
          if (ev.lineno) loc += (loc ? ':' : '') + ev.lineno;
          diag('出错：' + ev.message + (loc ? '  · ' + loc : ''), hardReload);
        }
      } catch (e5) {}
    });
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', function () { setTimeout(onResize, 260); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 一个心跳干几件事：球被页面清掉就补建；聊天指纹变了就收卡。少几个定时器少几次唤醒。 */
  var sig0 = null, tick = 0;
  var t = setInterval(function () {
    if (document.hidden) return;
    tick++;
    if (!document.getElementById('lxExtOrb')) { orb = null; build(); }
    if (tick % 2) return;
    var c = ctx();
    if (!c || !c.chat) return;
    var m0 = c.chat[0] || {}, mL = c.chat[c.chat.length - 1] || {};
    var sig = String(c.characterId || c.character_name || '') + '|' + String(c.chat.length) + '|' +
      String((m0.mes || '').slice(0, 24)) + '|' + String((mL.mes || '')).slice(0, 12);
    if (sig0 === null) { sig0 = sig; return; }
    if (sig !== sig0) { sig0 = sig; closeCard(true); closeFan(); }
  }, 1600);
  setTimeout(function () { clearInterval(t); }, 26000);

  /* 换角色 / 换聊天：立刻收起，避免上一张卡的数据残留 */
  setTimeout(function () {
    var c = ctx();
    if (!c || !c.eventSource || !c.event_types) return;
    var ev = c.event_types;
    if (ev.CHAT_CHANGED) c.eventSource.on(ev.CHAT_CHANGED, function () {
      /* 换角色 / 换聊天：上一张卡的数据整份作废，别让新卡沿用旧天气 */
      lastFeed = ''; lastFeedCard = 0;
      closeCard(true); closeFan(); scheduleClean(80);
      setTimeout(function () { if (open) feed(cur); }, 320);
    });
    if (ev.MESSAGE_RECEIVED) c.eventSource.on(ev.MESSAGE_RECEIVED, function () {
      scheduleClean(60);
      if (open) setTimeout(function () { feed(cur); pump(); }, 500);
    });
    /* 停生成 / 生成结束 / 重绘 / 编辑 / 滑动：这几下都可能让整楼按原文重画一遍，
       重画之后的本子里数据段落就又回来了，必须补一轮清理 */
    var REDRAW = ['GENERATION_STOPPED', 'GENERATION_ENDED', 'GENERATION_AFTER_COMMANDS',
      'CHARACTER_MESSAGE_RENDERED', 'MESSAGE_EDITED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED'];
    var redrawClean = function () {
      var ts = [0, 40, 120, 300, 600, 1200, 2200];
      for (var i = 0; i < ts.length; i++) setTimeout(function () { try { cleanBodies(); } catch (e) {} }, ts[i]);
      if (open) setTimeout(function () { feed(cur); pump(); }, 520);
    };
    for (var ri = 0; ri < REDRAW.length; ri++) {
      if (ev[REDRAW[ri]]) c.eventSource.on(ev[REDRAW[ri]], redrawClean);
    }
  }, 500);

  /* ---------- 版本热更：扩展列表点完 Update，这里点一下刷新就生效，不用大退 ---------- */
  var SELF_SRC = (function () {
    try {
      var cs = document.currentScript;
      if (cs && cs.src) return cs.src;
      var all = document.querySelectorAll('script[src]');
      for (var i = all.length - 1; i >= 0; i--) {
        if (/\/index\.js(\?|$)/.test(all[i].src)) return all[i].src;
      }
    } catch (e) {}
    return '';
  })();

  var newPill = null, seenVer = '';

  /* 绕过 WebView 缓存的强刷：清掉 Cache Storage，再换带时间戳的地址重进 */
  /* 直接请酒馆自己 git pull 这个扩展，再原地重载 —— 不用退出 App */
  function pullUpdate(onDone) {
    var dir = manDir || '';
    var m = dir.match(/extensions\/(.+)$/);
    var name = m ? m[1].replace(/\/$/, '') : ('third-party/' + (dir ? '' : 'lx-dashboard'));
    if (!m) name = 'third-party/lx-dashboard';
    function done(ok, why) {
      if (typeof onDone === 'function') onDone(ok, why);
      else {
        tip(ok ? '已拉取到最新 · 正在重载' : ('拉取失败：' + why));
        if (ok) setTimeout(hardReload, 500);
      }
    }
    fetch('/csrf-token', { cache: 'no-store' }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (t) {
      var tk = t && t.token ? t.token : '';
      var body = JSON.stringify({ extensionName: name });
      return fetch('/api/extensions/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': tk },
        body: body
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return 'ok';
      });
    }).then(function () { done(true); })
      .catch(function (e) {
        var msg = e && e.message ? e.message : '网络不通';
        if (/404/.test(msg)) msg = '这版酒馆没有更新接口，去扩展列表手动 Update';
        done(false, msg);
      });
  }

  function hardReload() {
    try {
      if (window.caches && caches.keys) {
        caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); });
      }
    } catch (e4) {}
    try { location.reload(); } catch (e) {}
  }

  function buildPill() {
    if (newPill) return;
    newPill = document.createElement('div');
    newPill.id = 'lxExtNew';
    newPill.style.cssText = [
      'position:fixed', 'z-index:2147483590',
      'left:50%', 'top:calc(env(safe-area-inset-top, 0px) + 10px)', 'transform:translateX(-50%)',
      'padding:7px 12px', 'border-radius:14px',
      'background:#ffffff', 'border:1px solid #7fc8b666',
      'box-shadow:0 6px 18px #00000026',
      'font:400 12px/1 -apple-system,"PingFang SC",sans-serif',
      'color:#3c4a4d', 'letter-spacing:.02em', 'white-space:nowrap',
      'cursor:pointer', '-webkit-tap-highlight-color:transparent', 'display:none'
    ].join(';');
    newPill.addEventListener('click', function () {
      if (typeof newPill.__act === 'function') newPill.__act();
      else hardReload();
    });
    document.body.appendChild(newPill);
  }

  function showNew(v) {
    if (seenVer === v && newPill && newPill.style.display !== 'none') return;
    seenVer = v;
    buildPill();
    newPill.textContent = '新版 ' + v + ' · 点我刷新';
    newPill.__act = hardReload;
    newPill.style.display = '';
  }

  function showNewRemote(v) {
    if (seenVer === 'remote' + v && newPill && newPill.style.display !== 'none') return;
    seenVer = 'remote' + v;
    buildPill();
    newPill.textContent = '仓库已有 v' + v + ' · 点我更新';
    newPill.__act = function () { pullUpdate(); };
    newPill.style.display = '';
  }

  function showNewSig() {
    if (seenVer === 'sigfile' && newPill && newPill.style.display !== 'none') return;
    seenVer = 'sigfile';
    buildPill();
    newPill.textContent = '扩展文件已更新 · 点我刷新';
    newPill.__act = hardReload;
    newPill.style.display = '';
  }

  /* ---------------- 找扩展真实地址 + 查新版 ---------------- */
  var MURL_KEY = 'lxExtManDir7', SIG_KEY = 'lxExtSig7';
  var manDir = '', manSig = null, checking = false, lastCheck = 0, pending = null;

  try {
    manDir = localStorage.getItem(MURL_KEY) || '';
    manSig = JSON.parse(localStorage.getItem(SIG_KEY) || 'null');
  } catch (e0) {}

  function candDirs() {
    var out = [], seen = {};
    function add(d) {
      if (!d) return;
      if (d.charAt(d.length - 1) !== '/') d += '/';
      if (seen[d] || !/\/|http/.test(d)) return;
      seen[d] = 1; out.push(d);
    }
    var all = [], tags = document.getElementsByTagName('script'), i;
    if (SELF_SRC) all.push(SELF_SRC);
    for (i = 0; i < tags.length; i++) if (tags[i].src) all.push(tags[i].src);
    for (i = 0; i < all.length; i++) {
      var u = all[i];
      try { u = decodeURIComponent(u); } catch (e1) {}
      var m = u.match(/[?&]path=([^&]+)/);
      if (m) u = m[1];
      u = u.replace(/[?#].*$/, '');
      if (!/\.js$/i.test(u)) continue;
      add(u.replace(/[^/]*$/, ''));
    }
    add('/scripts/extensions/third-party/lx-dashboard/');
    add('/scripts/extensions/third-party/酒馆仪表盘/');
    /* 扩展目录优先（third-party 里的），其余兜底最多 2 个，避免瞎试探把加载拖慢 */
    var pref = [], rest = [];
    for (i = 0; i < out.length; i++) (/third-party|extensions/i.test(out[i]) ? pref : rest).push(out[i]);
    var fin = pref.concat(rest.slice(-2));
    if (manDir) {
      for (i = fin.length - 1; i >= 0; i--) if (fin[i] === manDir) fin.splice(i, 1);
      fin.push(manDir);
    }
    return fin.slice(0, 4);
  }

  function probeDir(dir) {
    return fetch(dir + 'manifest.json?lx=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function sigDir(dir) {
    return fetch(dir + 'index.js?lx=' + Date.now(), { method: 'HEAD', cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) return '';
        return (r.headers.get('last-modified') || '') + '|' + (r.headers.get('content-length') || '');
      }).catch(function () { return ''; });
  }

  function newer(a, b) {
    if (!a || !b) return false;
    var x = String(a).split('.'), y = String(b).split('.');
    for (var i = 0; i < 3; i++) {
      var p1 = parseInt(x[i] || '0', 10) || 0, p2 = parseInt(y[i] || '0', 10) || 0;
      if (p1 !== p2) return p1 > p2;
    }
    return false;
  }

  var GH_MAN = 'https://raw.githubusercontent.com/Doris475/lx-dashboard/main/manifest.json';
  var CD_MAN = 'https://cdn.jsdelivr.net/gh/Doris475/lx-dashboard@main/manifest.json';
  var remoteVer = '';

  function probeRemote() {
    return fetch(GH_MAN + '?lx=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () {
        return fetch(CD_MAN + '?lx=' + Date.now(), { cache: 'no-store' })
          .then(function (r) { return r.ok ? r.json() : null; })
          .catch(function () { return null; });
      })
      .then(function (m) { return m && m.version ? String(m.version) : ''; })
      .catch(function () { return ''; });
  }

  function checkNew() {
    if (checking) return pending || Promise.resolve(null);
    checking = true; lastCheck = Date.now();
    var dirs = candDirs(), i = 0, bestVer = '', bestDir = '';

    pending = new Promise(function (resolve) {
      function finish(dir, ver, sigChanged, remote) {
        checking = false; pending = null;
        if (dir) { manDir = dir; try { localStorage.setItem(MURL_KEY, dir); } catch (e2) {} }
        if (ver) showNew(ver);
        else if (remote) showNewRemote(remote);
        else if (sigChanged) showNewSig();
        resolve({ dir: dir || manDir || '', ver: ver || '', sig: !!sigChanged, remote: remote || '', local: VER });
      }
      function step() {
        if (i >= dirs.length) return afterLocal();
        var d = dirs[i++];
        probeDir(d).then(function (m) {
          if (!m || !m.version) return step();
          var v = String(m.version);
          if (newer(v, bestVer) || !bestVer) { bestVer = v; bestDir = d; }
          step();
        }).catch(function () { step(); });
      }
      function afterLocal() {
        /* 本机任何一个目录的版本比当前跑的高 → 文件确实换了 */
        if (bestVer && newer(bestVer, VER)) return finish(bestDir, bestVer, false, '');
        /* 本机文件没换：看看 GitHub 上有没有新版 */
        probeRemote().then(function (rv) {
          remoteVer = rv || '';
          if (rv && newer(rv, VER)) return finish(bestDir || manDir, '', false, rv);
          sigDir(bestDir || dirs[0] || '').then(function (sig) {
            var changed = false;
            var dd = bestDir || dirs[0] || '';
            if (sig && manSig && manSig.dir === dd && manSig.sig && manSig.sig !== sig) changed = true;
            if (sig) {
              manSig = { dir: dd, sig: sig };
              try { localStorage.setItem(SIG_KEY, JSON.stringify(manSig)); } catch (e3) {}
            }
            finish(dd, '', changed, '');
          });
        });
      }
      step();
    });
    return pending;
  }

  /* 自动查版本：10 分钟一次就够了；切回前台 / 重新聚焦时最多 5 分钟补查一次，不再每 18 秒去 probe 一遍 GitHub */
  var AUTO_MS = 600000, AUTO_GAP = 300000;
  function autoCheck(force) {
    try {
      if (document.hidden) return;
      if (!SET.upd) return;
      if (!force && lastCheck && Date.now() - lastCheck < AUTO_GAP) return;
      checkNew();
    } catch (e) {}
  }

  setTimeout(function () { autoCheck(true); }, 4000);
  setInterval(function () { autoCheck(); }, AUTO_MS);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) setTimeout(function () { autoCheck(); }, 800);
  });
  window.addEventListener('focus', function () { autoCheck(); });

  window.lxExt = {
    clean: cleanBodies,
    fan: openFan, closeFan: closeFan, card: openCard, close: closeCard,
    refresh: function () { if (open) { feed(cur); pump(); } }, data: lastData,
    diag: diag, selfCheck: selfCheck,
    reset: function () {
      try {
        localStorage.removeItem(MKEY); localStorage.removeItem(SKEY);
        localStorage.removeItem(KEY); localStorage.removeItem(MURL_KEY); localStorage.removeItem(SIG_KEY);
      } catch (e) {}
      hardReload();
    },
    check: function () { return checkNew(); }, dir: function () { return manDir; }, pull: pullUpdate,
    sig: function () { return manSig; }
  };
})();
