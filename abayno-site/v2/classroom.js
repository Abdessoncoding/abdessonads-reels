/* Abayno live classroom: 1-to-1 video, screen share, shared whiteboard, chat, timer.
   Video goes directly between the two people (WebRTC). Signalling uses a private Supabase Realtime channel
   that only the lesson's teacher, student (and parent) can join. Nothing is recorded. */
(function(){
var T={en:{ready:'Ready to join?',check:'Check your camera and microphone before you go in.',join:'Join lesson',joining:'Joining…',cam:'Camera',mic:'Microphone',
 waitT:'Waiting for your student to join…',waitS:'Waiting for your teacher to join…',conn:'Connecting…',live:'Live',left:'left the lesson',joined:'joined',
 share:'Share screen',stop:'Stop sharing',board:'Whiteboard',chat:'Chat',leave:'Leave',end:'End lesson',clear:'Clear',send:'Send',type:'Type a message…',
 noaccess:'This lesson is not available to you.',early:'The classroom opens 15 minutes before the lesson.',over:'This lesson has ended.',opens:'Opens at',
 nodev:'Camera or microphone is blocked. Allow them in your browser settings, or join with audio only.',audioOnly:'Join without camera',
 fail:'The video connection could not be made. Try another network (Wi‑Fi or mobile data) or reload.',retry:'Reconnect',
 ended:'Lesson ended. Thank you!',back:'Back to my account',mins:'min left',endedMsg:'Mark this lesson as taught?',safe:'Chat is saved and checked for safety. Phone numbers and outside contacts are blocked.',
 you:'You',pen:'Pen',erase:'Eraser',full:'Full screen',notRec:'This lesson is not recorded.'},
 ar:{ready:'جاهز للدخول؟',check:'تأكّد من الكاميرا والميكروفون قبل الدخول.',join:'ادخل الدرس',joining:'جارٍ الدخول…',cam:'الكاميرا',mic:'الميكروفون',
 waitT:'بانتظار دخول الطالب…',waitS:'بانتظار دخول المعلّم…',conn:'جارٍ الاتصال…',live:'مباشر',left:'غادر الدرس',joined:'دخل',
 share:'مشاركة الشاشة',stop:'إيقاف المشاركة',board:'السبّورة',chat:'المحادثة',leave:'خروج',end:'إنهاء الدرس',clear:'مسح',send:'إرسال',type:'اكتب رسالة…',
 noaccess:'هذا الدرس غير متاح لك.',early:'يفتح الفصل قبل الدرس بـ 15 دقيقة.',over:'انتهى هذا الدرس.',opens:'يفتح عند',
 nodev:'الكاميرا أو الميكروفون محجوبان. اسمح بهما من إعدادات المتصفح أو ادخل بالصوت فقط.',audioOnly:'الدخول بدون كاميرا',
 fail:'تعذّر الاتصال بالفيديو. جرّب شبكة أخرى أو أعد تحميل الصفحة.',retry:'إعادة الاتصال',
 ended:'انتهى الدرس. شكراً لك!',back:'العودة إلى حسابي',mins:'دقيقة متبقية',endedMsg:'هل تريد تسجيل الدرس كمكتمل؟',safe:'المحادثة محفوظة ومراقبة للأمان. أرقام الهواتف ووسائل التواصل الخارجية محجوبة.',
 you:'أنت',pen:'قلم',erase:'ممحاة',full:'ملء الشاشة',notRec:'هذا الدرس غير مسجّل.'}};
var P={mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',micoff:'<path d="M15 9.3V6a3 3 0 0 0-5.7-1.3M9 9v2a3 3 0 0 0 5 2.2M5 11a7 7 0 0 0 11.5 5.4M19 11a7 7 0 0 1-.6 2.8M12 18v3M3 3l18 18"/>',cam:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',camoff:'<path d="M16 16v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h2m5 0h5a1 1 0 0 1 1 1v3.3l1 1L22 8v8M2 2l20 20"/>',screen:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 10l3-3 3 3M12 7v7"/>',board:'<path d="M3 21l3-1 11-11-2-2L4 18zM14 6l2-2 4 4-2 2"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',leave:'<path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M15 17l5-5-5-5M20 12H9"/>',full:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>'};
function I(n){return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+P[n]+'</svg>'}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var BLOCK=/(\+?\d[\d\s\-().]{6,}\d)|(@[a-z0-9-]+\.)|(https?:\/\/|www\.)|(whats\s*app|telegram|instagram|snapchat|wa\.me|واتس|تلغرام|سناب|انستا)/i;

function start(root,bid,sb,lang){
 var L=T[lang==='ar'?'ar':'en'],S={sb:sb,bid:bid,me:null,info:null,pc:null,ch:null,local:null,screen:null,camOn:true,micOn:true,polite:false,making:false,ignore:false,peer:false,tmr:null,conv:null,ended:false,ice:null};
 root.innerHTML='<div class="cl-wrap"><div class="cl-load"><div class="boot0"><div><svg viewBox="0 0 40 40"></svg><p>…</p></div></div></div></div>';
 Promise.all([sb.auth.getSession(),sb.rpc('class_info',{p_booking:bid}),sb.from('site_settings').select('value').eq('key','rtc').maybeSingle()]).then(function(r){
  var s=r[0].data.session;S.info=r[1].data;S.ice=(r[2].data&&r[2].data.value&&r[2].data.value.iceServers)||[{urls:'stun:stun.l.google.com:19302'}];
  if(!s){location.hash='#login';return}
  S.me=s.user;
  if(!S.info){return msg(L.noaccess)}
  var st=new Date(S.info.starts_at).getTime(),en=st+S.info.duration_min*60000,now=Date.now();
  if(now<st-15*60000)return msg(L.early+'<br><b>'+L.opens+' '+new Date(st-15*60000).toLocaleString(lang==='ar'?'ar':'en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</b>');
  if(now>en+60*60000)return msg(L.over);
  S.polite=S.me.id===S.info.student_id; S.role=S.info.me_role;
  lobby();
 });
 function msg(h){root.innerHTML='<div class="cl-wrap"><div class="cl-card"><h2>'+E(L.ready.replace('?',''))+'</h2><p>'+h+'</p><a class="btn" href="#account">'+L.back+'</a></div></div>'}
 function lobby(){var i=S.info;
  root.innerHTML='<div class="cl-wrap"><div class="cl-lobby"><div class="cl-prev"><video id="clpv" autoplay playsinline muted></video><div class="cl-pvbar"><button class="cl-b on" id="lbm" title="'+L.mic+'">'+I('mic')+'</button><button class="cl-b on" id="lbc" title="'+L.cam+'">'+I('cam')+'</button></div></div>'+
  '<div class="cl-side"><span class="cl-tag">'+E(i.subject||'Lesson')+'</span><h2>'+L.ready+'</h2><p class="mut">'+E(i.teacher)+' · '+E(i.student)+'<br>'+new Date(i.starts_at).toLocaleString(lang==='ar'?'ar':'en-GB',{weekday:'long',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+i.duration_min+' min</p><p class="mut sm">'+L.check+'</p>'+
  '<label>'+L.cam+'<select id="lcs"></select></label><label>'+L.mic+'<select id="lms"></select></label><div class="cl-err" id="lerr"></div><button class="btn" id="ljoin">'+L.join+'</button><p class="mut sm">🔒 '+L.notRec+'</p></div></div></div>';
  getMedia(true,true).then(fillDevices).catch(function(){document.getElementById('lerr').innerHTML=L.nodev+' <button class="btn o s" id="laud">'+L.audioOnly+'</button>';var a=document.getElementById('laud');a.onclick=function(){getMedia(false,true).then(function(){S.camOn=false;fillDevices()}).catch(function(){})}});
  document.getElementById('lbm').onclick=function(){S.micOn=!S.micOn;this.classList.toggle('on',S.micOn);this.innerHTML=I(S.micOn?'mic':'micoff');tracks()};
  document.getElementById('lbc').onclick=function(){S.camOn=!S.camOn;this.classList.toggle('on',S.camOn);this.innerHTML=I(S.camOn?'cam':'camoff');tracks()};
  document.getElementById('lcs').onchange=function(){getMedia({deviceId:{exact:this.value}},S.local&&S.local.getAudioTracks().length?{deviceId:{exact:document.getElementById('lms').value}}:true)};
  document.getElementById('lms').onchange=function(){getMedia(S.camOn?{deviceId:{exact:document.getElementById('lcs').value}}:false,{deviceId:{exact:this.value}})};
  document.getElementById('ljoin').onclick=function(){this.disabled=true;this.textContent=L.joining;room()};
 }
 function getMedia(v,a){if(S.local)S.local.getTracks().forEach(function(t){t.stop()});
  return navigator.mediaDevices.getUserMedia({video:v?(v===true?{width:{ideal:1280},height:{ideal:720}}:v):false,audio:a?(a===true?{echoCancellation:true,noiseSuppression:true}:a):false}).then(function(ms){S.local=ms;var pv=document.getElementById('clpv')||document.getElementById('cllocal');if(pv)pv.srcObject=ms;tracks();replaceSenders();return ms})}
 function fillDevices(){navigator.mediaDevices.enumerateDevices().then(function(d){var cs=document.getElementById('lcs'),ms=document.getElementById('lms');if(!cs)return;
  cs.innerHTML=d.filter(function(x){return x.kind==='videoinput'}).map(function(x,i){return '<option value="'+x.deviceId+'">'+E(x.label||(L.cam+' '+(i+1)))+'</option>'}).join('');
  ms.innerHTML=d.filter(function(x){return x.kind==='audioinput'}).map(function(x,i){return '<option value="'+x.deviceId+'">'+E(x.label||(L.mic+' '+(i+1)))+'</option>'}).join('')})}
 function tracks(){if(!S.local)return;S.local.getAudioTracks().forEach(function(t){t.enabled=S.micOn});S.local.getVideoTracks().forEach(function(t){t.enabled=S.camOn});if(S.ch)S.ch.send({type:'broadcast',event:'state',payload:{from:S.me.id,mic:S.micOn,cam:S.camOn}})}
 function replaceSenders(){if(!S.pc||!S.local)return;S.local.getTracks().forEach(function(t){var s=S.pc.getSenders().find(function(x){return x.track&&x.track.kind===t.kind});if(s&&!(t.kind==='video'&&S.screen))s.replaceTrack(t);else if(!s)S.pc.addTrack(t,S.local)})}

 /* ---------- room ---------- */
 function room(){var i=S.info,other=S.role==='teacher'?i.student:i.teacher;
  root.innerHTML='<div class="cl-room" id="clroom"><div class="cl-top"><div><b>'+E(i.subject||'Lesson')+'</b><span class="mut"> · '+E(i.teacher)+' & '+E(i.student)+'</span></div><span class="cl-live" id="cllive">'+L.conn+'</span><span class="cl-time" id="cltime"></span></div>'+
  '<div class="cl-main"><div class="cl-stage" id="clstage"><video id="clremote" autoplay playsinline></video><div class="cl-wait" id="clwait"><div class="cl-av">'+E((other||'?').trim().charAt(0).toUpperCase())+'</div><p>'+(S.role==='teacher'?L.waitT:L.waitS)+'</p></div><div class="cl-rname" id="clrname">'+E(other)+'<span id="clrmic"></span></div>'+
  '<div class="cl-me"><video id="cllocal" autoplay playsinline muted></video><span>'+L.you+'</span></div>'+
  '<div class="cl-wb" id="clwb" hidden><div class="cl-wbt"><button data-col="#6A4CF0" class="on" style="--c:#6A4CF0"></button><button data-col="#E5484D" style="--c:#E5484D"></button><button data-col="#1FA971" style="--c:#1FA971"></button><button data-col="#111B3C" style="--c:#111B3C"></button><button data-er>'+L.erase+'</button><button data-clr>'+L.clear+'</button></div><canvas id="clcv"></canvas></div></div>'+
  '<aside class="cl-chat" id="clchat" hidden><div class="cl-ch"><b>'+L.chat+'</b><button class="cl-x" data-close-chat>'+I('x')+'</button></div><div class="cl-msgs" id="clmsgs"></div><p class="cl-safe">'+L.safe+'</p><form id="clf"><input id="clin" placeholder="'+L.type+'" maxlength="2000" autocomplete="off"><button class="btn s">'+L.send+'</button></form></aside></div>'+
  '<div class="cl-bar"><button class="cl-b on" id="cbm" title="'+L.mic+'">'+I(S.micOn?'mic':'micoff')+'</button><button class="cl-b on" id="cbc" title="'+L.cam+'">'+I(S.camOn?'cam':'camoff')+'</button><button class="cl-b" id="cbs" title="'+L.share+'">'+I('screen')+'</button><button class="cl-b" id="cbw" title="'+L.board+'">'+I('board')+'</button><button class="cl-b" id="cbt" title="'+L.chat+'">'+I('chat')+'<i id="clunread" hidden></i></button><button class="cl-b" id="cbf" title="'+L.full+'">'+I('full')+'</button><button class="cl-b red" id="cbl" title="'+L.leave+'">'+I('leave')+'</button></div></div>';
  document.getElementById('cllocal').srcObject=S.local;
  document.getElementById('cbm').classList.toggle('on',S.micOn);document.getElementById('cbc').classList.toggle('on',S.camOn);
  bind();wb();chat();timer();connect();
  addEventListener('beforeunload',cleanup);addEventListener('hashchange',function h(){if(location.hash!=='#class-'+bid){cleanup();removeEventListener('hashchange',h)}});
 }
 function bind(){var $=function(id){return document.getElementById(id)};
  $('cbm').onclick=function(){S.micOn=!S.micOn;this.classList.toggle('on',S.micOn);this.innerHTML=I(S.micOn?'mic':'micoff');tracks()};
  $('cbc').onclick=function(){S.camOn=!S.camOn;this.classList.toggle('on',S.camOn);this.innerHTML=I(S.camOn?'cam':'camoff');tracks()};
  $('cbs').onclick=function(){S.screen?stopShare():share()};
  $('cbw').onclick=function(){var w=$('clwb');w.hidden=!w.hidden;this.classList.toggle('on',!w.hidden);if(!w.hidden)sizeCanvas()};
  $('cbt').onclick=function(){var c=$('clchat');c.hidden=!c.hidden;this.classList.toggle('on',!c.hidden);$('clunread').hidden=true;if(!c.hidden)$('clin').focus()};
  document.querySelector('[data-close-chat]').onclick=function(){$('clchat').hidden=true;$('cbt').classList.remove('on')};
  $('cbf').onclick=function(){var r=$('clroom');if(document.fullscreenElement)document.exitFullscreen();else if(r.requestFullscreen)r.requestFullscreen()};
  $('cbl').onclick=function(){if(S.role==='teacher'&&S.info.status==='confirmed'&&confirm(L.endedMsg)){S.sb.rpc('set_booking_status',{p_booking:bid,p_status:'completed'})}cleanup();root.innerHTML='<div class="cl-wrap"><div class="cl-card"><h2>'+L.ended+'</h2><a class="btn" href="#account">'+L.back+'</a></div></div>'};
 }
 /* ---------- WebRTC (perfect negotiation) ---------- */
 function connect(){S.ch=S.sb.channel('class:'+bid,{config:{private:true,broadcast:{self:false},presence:{key:S.me.id}}});
  S.ch.on('broadcast',{event:'signal'},function(m){onSignal(m.payload)})
   .on('broadcast',{event:'state'},function(m){var p=m.payload;if(p.from===S.me.id)return;var e=document.getElementById('clrmic');if(e)e.innerHTML=p.mic===false?' '+I('micoff'):'';var st=document.getElementById('clstage');if(st)st.classList.toggle('nocam',p.cam===false)})
   .on('broadcast',{event:'wb'},function(m){onWb(m.payload)})
   .on('broadcast',{event:'chat'},function(m){addMsg(m.payload,true)})
   .on('broadcast',{event:'hello'},function(m){if(m.payload.from!==S.me.id){peerIn();makePc();if(!S.polite)negotiate();sendBoard()}})
   .on('presence',{event:'leave'},function(){peerOut()})
   .subscribe(function(st){if(st==='SUBSCRIBED'){S.ch.track({at:Date.now()});makePc();S.ch.send({type:'broadcast',event:'hello',payload:{from:S.me.id}});tracks()}else if(st==='CHANNEL_ERROR'){live(L.fail,true)}});
 }
 function sig(p){p.from=S.me.id;S.ch.send({type:'broadcast',event:'signal',payload:p})}
 function makePc(){if(S.pc)return S.pc;var pc=new RTCPeerConnection({iceServers:S.ice});S.pc=pc;
  S.local&&S.local.getTracks().forEach(function(t){pc.addTrack(t,S.local)});
  pc.ontrack=function(e){var v=document.getElementById('clremote');if(v&&v.srcObject!==e.streams[0]){v.srcObject=e.streams[0]}peerIn()};
  pc.onicecandidate=function(e){if(e.candidate)sig({ice:e.candidate})};
  pc.onnegotiationneeded=negotiate;
  pc.onconnectionstatechange=function(){var s=pc.connectionState;if(s==='connected')live(L.live);else if(s==='failed'){live(L.fail,true);try{pc.restartIce()}catch(e){}}else if(s==='disconnected')live(L.conn)};
  return pc}
 function negotiate(){var pc=S.pc;if(!pc)return;S.making=true;pc.setLocalDescription().then(function(){sig({sdp:pc.localDescription})}).catch(function(){}).finally(function(){S.making=false})}
 function onSignal(p){if(p.from===S.me.id)return;var pc=makePc();
  if(p.sdp){var collide=p.sdp.type==='offer'&&(S.making||pc.signalingState!=='stable');S.ignore=!S.polite&&collide;if(S.ignore)return;
   pc.setRemoteDescription(p.sdp).then(function(){if(p.sdp.type==='offer')return pc.setLocalDescription().then(function(){sig({sdp:pc.localDescription})})}).catch(function(){})}
  else if(p.ice){pc.addIceCandidate(p.ice).catch(function(){})}}
 function peerIn(){S.peer=true;var w=document.getElementById('clwait');if(w)w.hidden=true}
 function peerOut(){S.peer=false;var w=document.getElementById('clwait');if(w)w.hidden=false;live(L.conn);if(S.pc){S.pc.close();S.pc=null}var v=document.getElementById('clremote');if(v)v.srcObject=null}
 function live(t,bad){var e=document.getElementById('cllive');if(!e)return;e.innerHTML=t===L.live?'<i></i>'+t:t;e.classList.toggle('on',t===L.live);e.classList.toggle('bad',!!bad)}
 function share(){if(!navigator.mediaDevices.getDisplayMedia)return;navigator.mediaDevices.getDisplayMedia({video:true,audio:false}).then(function(ds){S.screen=ds;var t=ds.getVideoTracks()[0];var s=S.pc&&S.pc.getSenders().find(function(x){return x.track&&x.track.kind==='video'});if(s)s.replaceTrack(t);else if(S.pc)S.pc.addTrack(t,ds);
  document.getElementById('cllocal').srcObject=ds;var b=document.getElementById('cbs');b.classList.add('on');b.title=L.stop;t.onended=stopShare}).catch(function(){})}
 function stopShare(){if(!S.screen)return;S.screen.getTracks().forEach(function(t){t.stop()});S.screen=null;var cam=S.local&&S.local.getVideoTracks()[0];var s=S.pc&&S.pc.getSenders().find(function(x){return x.track&&x.track.kind==='video'});if(s&&cam)s.replaceTrack(cam);
  var lv=document.getElementById('cllocal');if(lv)lv.srcObject=S.local;var b=document.getElementById('cbs');if(b){b.classList.remove('on');b.title=L.share}}
 /* ---------- whiteboard ---------- */
 var CV,G,col='#6A4CF0',erase=false,STROKES=[],cur=null;
 function wb(){CV=document.getElementById('clcv');G=CV.getContext('2d');
  document.querySelector('.cl-wbt').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.clr!==undefined){STROKES=[];redraw();S.ch&&S.ch.send({type:'broadcast',event:'wb',payload:{clear:1}});return}
   [].forEach.call(this.querySelectorAll('button'),function(x){x.classList.remove('on')});b.classList.add('on');erase=b.dataset.er!==undefined;if(b.dataset.col)col=b.dataset.col};
  var pt=function(e){var r=CV.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
  CV.onpointerdown=function(e){CV.setPointerCapture(e.pointerId);cur={c:erase?'#ffffff':col,w:erase?24:3,p:[pt(e)]}};
  CV.onpointermove=function(e){if(!cur)return;cur.p.push(pt(e));draw(cur,cur.p.length-2)};
  CV.onpointerup=CV.onpointercancel=function(){if(!cur)return;STROKES.push(cur);S.ch&&S.ch.send({type:'broadcast',event:'wb',payload:{s:cur}});cur=null};
  addEventListener('resize',sizeCanvas)}
 function sizeCanvas(){if(!CV||!CV.clientWidth)return;var d=devicePixelRatio||1;CV.width=CV.clientWidth*d;CV.height=CV.clientHeight*d;redraw()}
 function draw(s,from){var W=CV.width,H=CV.height,d=devicePixelRatio||1;G.strokeStyle=s.c;G.lineWidth=s.w*d;G.lineCap=G.lineJoin='round';G.beginPath();var p=s.p,i=Math.max(0,from||0);G.moveTo(p[i][0]*W,p[i][1]*H);for(var k=i+1;k<p.length;k++)G.lineTo(p[k][0]*W,p[k][1]*H);if(p.length===1)G.lineTo(p[0][0]*W+.1,p[0][1]*H);G.stroke()}
 function redraw(){if(!G)return;G.fillStyle='#fff';G.fillRect(0,0,CV.width,CV.height);STROKES.forEach(function(s){draw(s,0)})}
 function onWb(p){if(p.clear){STROKES=[];redraw();return}if(p.all){STROKES=p.all;redraw();return}if(p.s){STROKES.push(p.s);if(CV&&CV.width)draw(p.s,0)}
  if(p.open){var w=document.getElementById('clwb');if(w&&w.hidden){w.hidden=false;document.getElementById('cbw').classList.add('on');sizeCanvas()}}}
 function sendBoard(){if(STROKES.length&&S.ch)S.ch.send({type:'broadcast',event:'wb',payload:{all:STROKES.slice(-400)}})}
 /* ---------- chat (saved to the normal Abayno chat, safety-checked) ---------- */
 function chat(){S.sb.rpc('class_conversation',{p_booking:bid}).then(function(r){S.conv=r.data;if(!S.conv)return;S.sb.from('messages').select('id,body,sender_id,created_at').eq('conversation_id',S.conv).order('created_at',{ascending:false}).limit(30).then(function(m){(m.data||[]).reverse().forEach(function(x){addMsg(x,false)})})});
  document.getElementById('clf').onsubmit=function(e){e.preventDefault();var inp=document.getElementById('clin'),v=inp.value.trim();if(!v||!S.conv)return;if(BLOCK.test(v)){note('⚠ '+L.safe);return}
   S.sb.from('messages').insert({conversation_id:S.conv,sender_id:S.me.id,body:v}).select('id,body,sender_id,created_at').single().then(function(r){if(r.error){note('⚠ '+r.error.message);return}inp.value='';addMsg(r.data,false);S.ch.send({type:'broadcast',event:'chat',payload:r.data})})}}
 function note(t){var b=document.getElementById('clmsgs');b.insertAdjacentHTML('beforeend','<div class="cl-note">'+E(t)+'</div>');b.scrollTop=b.scrollHeight}
 function addMsg(m,remote){var b=document.getElementById('clmsgs');if(!b||document.getElementById('cm'+m.id))return;var mine=m.sender_id===S.me.id;b.insertAdjacentHTML('beforeend','<div class="cl-m'+(mine?' me':'')+'" id="cm'+m.id+'">'+E(m.body)+'<small>'+new Date(m.created_at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+'</small></div>');b.scrollTop=b.scrollHeight;
  if(remote&&document.getElementById('clchat').hidden)document.getElementById('clunread').hidden=false}
 function timer(){var en=new Date(S.info.starts_at).getTime()+S.info.duration_min*60000;var f=function(){var e=document.getElementById('cltime');if(!e)return clearInterval(S.tmr);var m=Math.round((en-Date.now())/60000);e.textContent=m>0?m+' '+L.mins:'00:00';e.classList.toggle('late',m<=5)};f();S.tmr=setInterval(f,15000)}
 function cleanup(){if(S.ended)return;S.ended=true;clearInterval(S.tmr);try{stopShare()}catch(e){}if(S.local)S.local.getTracks().forEach(function(t){t.stop()});if(S.pc)S.pc.close();if(S.ch)S.sb.removeChannel(S.ch)}
}
window.ABClass={start:start};
})();
