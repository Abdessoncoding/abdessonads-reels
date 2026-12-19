/* Abayno v2: style switcher, new home page, motion, mobile bottom bar. Works on top of app.js (keeps all its logic). */
(function(){
var IMG='https://cdn.jsdelivr.net/gh/Abdessoncoding/abdessonads-reels@3137b0a396f1c4ba421cbb43925187ed445909c1/abayno-site/img/';
var SBU='https://mzsuhgnzxwvlefiuevrj.supabase.co',SBK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im16c3VoZ256eHd2bGVmaXVldnJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2Mjc4NDksImV4cCI6MjExMzIwMzg0OX0.OOZ27YQ9BnPKXcEbG7xbf3l8MEvl4ZMA0_KT6V7GKhs';
var root=document.documentElement,app=document.getElementById('app'),db=null;
function cli(){if(!db&&window.supabase)db=window.supabase.createClient(SBU,SBK,{auth:{persistSession:true,autoRefreshToken:false,detectSessionInUrl:false}});return db}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- icons ---------- */
var P={help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',fam:'<circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4 4 0 0 1 7 0"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',play:'<path d="m8 5 11 7-11 7z" fill="currentColor"/>',video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/>',img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M8.2 13 7 22l5-3 5 3-1.2-9"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',book:'<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 8h8M8 12h6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',check:'<path d="m5 12 5 5 9-10"/>',tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',palette:'<path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.4 3.4A1.9 1.9 0 0 1 12 22z"/><circle cx="7.5" cy="10.5" r="1.2"/><circle cx="12" cy="7" r="1.2"/><circle cx="16.5" cy="10.5" r="1.2"/>',teach:'<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
calc:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',flask:'<path d="M9 2h6M10 2v7L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V2"/><path d="M7 16h10"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',code:'<path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',chess:'<path d="M8 21h8M9 17h6l1 4H8zM10 17l-1-6h6l-1 6M9 11a3 3 0 1 1 6 0M12 3v3M10.5 4.5h3"/>',lang:'<path d="M4 5h8M8 3v2M5 13c2-1 5-4 6-8M6 9c1 2 3 4 5 4"/><path d="m13 21 4-9 4 9M14.5 18h5"/>',grow:'<path d="M3 17 9 11l4 4 8-8"/><path d="M14 7h7v7"/>',letter:'<path d="M4 7V5h16v2M9 20h6M12 5v15"/>'};
function I(n,s){return '<svg width="'+(s||22)+'" height="'+(s||22)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}

/* ---------- text (English and Arabic) ---------- */
var TX={en:{eb:'Learn online or in person',h1a:'Find the right teacher.',h1b:'Unlock your potential.',lead:'A better way to learn, teach and grow, at any age.',tag:'Learn. Teach. Achieve.',ask:'What would you like to learn?',find:'Find a Teacher',become:'Become a Teacher',anysub:'Any subject',anyage:'Any age',anymode:'Online or in person',online:'Online',inperson:'In person',
 quick:['IELTS preparation','Arabic lessons for adults','Coding for teenagers','Maths for a 10-year-old'],
 fc1:['Verified teachers','Reviewed before going live'],fc2:'Online lessons with real teachers',fc3:['Your progress','Lessons, courses and certificates'],fc4:['Expert teachers','Every subject, every age'],
 tr:[['Verified teachers','Every profile is reviewed'],['Safe chat','Contact details are blocked'],['Family-friendly','Parent accounts and limits'],['Help & support','Message us any time']],
 sEb:'Subjects',sH:'Popular subjects',sP:'From fractions to Python, IELTS to piano. Pick a subject and see who teaches it.',all:'View all subjects',tN:function(n){return n?n+(n>1?' teachers':' teacher'):'New teachers joining'},
 aEb:'For every age',aH:'Learning for every stage of life',aP:'Pick an age group and see teachers who teach it.',
 tEb:'Teachers',tH:'Discover teachers',tP:'Verified teachers, clear prices and reviews from real lessons.',tAll:'Browse teachers',tEmptyH:'Our first teachers are joining now',tEmptyP:'Abayno has just opened. Verified teachers appear here as soon as they are approved. Are you a teacher? Be one of the first.',tEmptyB:'Teach on Abayno',
 hEb:'How it works',hH:'How Abayno works',hTabs:['Students','Parents','Teachers'],
 hS:[[['Create a free account','Sign up in a minute.'],['Search for a teacher','By subject, age, language and price.'],['Compare profiles','Experience, prices and real reviews.'],['Message safely','Ask questions inside Abayno.'],['Book a lesson','Pick a day and time in your time zone.'],['Attend your lesson','Online or in person.'],['Track your progress','Lessons, courses and certificates.'],['Leave a review','Only after a real lesson.']],
  [['Create a parent account','You stay in control.'],['Add your children','Age, level and a monthly limit.'],['Find the right teacher','Teachers of kids get extra checks.'],['See every message','Chats with your children are visible to you.'],['Approve bookings','Nothing is booked without your limit.'],['Follow progress','Lessons and course progress per child.'],['Link your teen','Teens 13 to 17 link with a family code.'],['Review the teacher','Help other parents choose.']],
  [['Create an account','Free, no card needed.'],['Send your application','Subjects, experience and qualifications.'],['Get reviewed','We check every teacher before going live.'],['Build your profile','Bio, subjects, ages and languages.'],['Set price and hours','You decide.'],['Answer students','Safe chat inside Abayno.'],['Teach and publish courses','Video, PDF, images and audio.'],['Grow on Pro','Keep 100% of your lesson price.']]],
 fEb:'The learning space',fH:'Everything for learning in one place',fP:'What students, parents and teachers use on Abayno today.',
 f:[['Safe chat with every teacher','Ask anything before you book. Phone numbers, WhatsApp, emails and links are blocked, so lessons and payments stay safe.'],['Lessons with video, PDF, images and audio','Teachers upload lesson files and students learn at their own pace, with a branded PDF reader with zoom, search and highlighter.'],['Progress and certificates','Tick off lessons and get a certificate when a course is complete.'],['Parent controls','Children, spending limits and every message in one place.'],['Live video classroom','Video, screen sharing and a shared whiteboard.']],soon:'Coming soon',
 chat:['Can we focus on fractions this week?','Of course! Book Sunday 5pm and bring your homework.','Blocked: "text me on WhatsApp"'],
 cEb:'Courses',cH:'Recorded courses',cP:'Learn at your own pace with courses from Abayno teachers.',cAll:'Explore courses',cEmptyH:'The first courses are on their way',cEmptyP:'Teachers are preparing recorded courses with video, PDFs and certificates. Teachers can publish a course today, free or paid.',cEmptyB:'Publish a course',lessons:'lessons',free:'Free',
 kEb:'For teachers',kH:'Teach what you love. Earn on your terms.',kL:[['Start free, no card needed','Profile, booking calendar and safe chat.'],['Keep 100% on Pro','Zero commission on lessons with Pro or Premium.'],['Publish your own courses','Video, PDF, images and audio, free or paid.']],kB:'Apply to teach',kB2:'See plans',kFc:['You set the price','And your hours'],
 safeEb:'Trust and safety',safeH:'Safe for learners and families',safe:[['Verified teachers','Every teacher is reviewed before going live. Teachers of under-18s need extra checks.'],['Secure in-app messaging','Contact details are blocked in chat, profiles, courses and reviews.'],['Reviews from real lessons','Only students who finished a lesson can leave a review.'],['Parent accounts','Parents create children\'s accounts and set spending limits.'],['Transparent pricing','Every price is shown up front. No hidden fees.'],['Your data protected','We follow UAE data protection law, GDPR and COPPA where they apply.']],
 fiH:'Your next chapter starts with one lesson.',fiP:'Learn. Teach. Achieve.',fiA:'Create your account',fiB:'Join as a teacher',
 nav:['Home','Find','Courses','Bookings','Account'],navG:['Home','Find','Courses','Teach','Log in'],
 sty:'Appearance',styH:'Choose your Abayno style',styP:'Five different looks. Your page, search and account stay the same.',
 S:{luxury:['Luxury Minimal','Calm, editorial and premium'],glass:['Future Glass','Floating glass and soft light'],creative:['Creative Learning','Bright, playful and bold'],editorial:['Editorial','Magazine layout and serif type'],immersive:['Immersive 3D','Dark, deep and dimensional']},kids:'Kids',teens:'Teens',uni:'University',adults:'Adults',pros:'Professionals'},
ar:{eb:'تعلّم عبر الإنترنت أو حضورياً',h1a:'اعثر على المعلّم المناسب.',h1b:'أطلق قدراتك.',lead:'طريقة أفضل لتتعلّم وتعلّم وتنمو، في أي عمر.',tag:'تعلّم. علّم. حقّق.',ask:'ماذا تريد أن تتعلّم؟',find:'ابحث عن معلّم',become:'كن معلّماً',anysub:'كل المواد',anyage:'كل الأعمار',anymode:'أونلاين أو حضوري',online:'أونلاين',inperson:'حضوري',
 quick:['التحضير للآيلتس','دروس عربية للكبار','برمجة للمراهقين','رياضيات لطفل في العاشرة'],
 fc1:['معلّمون موثّقون','نراجع كل معلّم قبل ظهوره'],fc2:'دروس أونلاين مع معلّمين حقيقيين',fc3:['تقدّمك','الدروس والدورات والشهادات'],fc4:['معلّمون خبراء','لكل مادة ولكل عمر'],
 tr:[['معلّمون موثّقون','كل صفحة تتم مراجعتها'],['محادثة آمنة','بيانات التواصل محجوبة'],['مناسب للعائلة','حسابات للأهل وحدود للإنفاق'],['المساعدة والدعم','راسلنا في أي وقت']],
 sEb:'المواد',sH:'المواد الأكثر طلباً',sP:'من الكسور إلى بايثون، ومن الآيلتس إلى البيانو. اختر مادة وشاهد من يدرّسها.',all:'كل المواد',tN:function(n){return n?n+' معلّم':'معلّمون جدد ينضمّون'},
 aEb:'لكل الأعمار',aH:'تعلّم لكل مرحلة من الحياة',aP:'اختر الفئة العمرية وشاهد المعلّمين المناسبين.',
 tEb:'المعلّمون',tH:'اكتشف المعلّمين',tP:'معلّمون موثّقون، أسعار واضحة وتقييمات من دروس حقيقية.',tAll:'تصفّح المعلّمين',tEmptyH:'أول المعلّمين ينضمّون الآن',tEmptyP:'افتتح أبينو حديثاً. يظهر المعلّمون هنا فور اعتمادهم. هل أنت معلّم؟ كن من الأوائل.',tEmptyB:'درّس على أبينو',
 hEb:'كيف يعمل',hH:'كيف يعمل أبينو',hTabs:['الطلاب','الأهل','المعلّمون'],
 hS:[[['أنشئ حساباً مجانياً','في دقيقة واحدة.'],['ابحث عن معلّم','حسب المادة والعمر واللغة والسعر.'],['قارن الصفحات','الخبرة والأسعار والتقييمات.'],['راسل بأمان','اسأل داخل أبينو.'],['احجز درساً','اختر اليوم والوقت بتوقيتك.'],['احضر درسك','أونلاين أو حضورياً.'],['تابع تقدّمك','الدروس والدورات والشهادات.'],['قيّم المعلّم','بعد درس حقيقي فقط.']],
  [['أنشئ حساب وليّ أمر','التحكّم بيدك.'],['أضف أطفالك','العمر والمستوى وحدّ شهري.'],['اختر المعلّم المناسب','تحقّق إضافي لمعلّمي الأطفال.'],['اطّلع على كل الرسائل','محادثات أطفالك ظاهرة لك.'],['وافق على الحجوزات','ضمن الحدّ الذي تضعه.'],['تابع التقدّم','لكل طفل على حدة.'],['اربط ابنك المراهق','برمز العائلة من 13 إلى 17.'],['قيّم المعلّم','ساعد الأهل الآخرين.']],
  [['أنشئ حساباً','مجاناً بدون بطاقة.'],['أرسل طلبك','المواد والخبرة والمؤهلات.'],['تتم مراجعتك','نراجع كل معلّم قبل ظهوره.'],['جهّز صفحتك','نبذة ومواد وأعمار ولغات.'],['حدّد السعر والوقت','القرار لك.'],['أجب الطلاب','محادثة آمنة داخل أبينو.'],['درّس وانشر دورات','فيديو وPDF وصور وصوت.'],['انمُ مع برو','احتفظ بكامل سعر درسك.']]],
 fEb:'مساحة التعلّم',fH:'كل ما تحتاجه للتعلّم في مكان واحد',fP:'ما يستخدمه الطلاب والأهل والمعلّمون على أبينو اليوم.',
 f:[['محادثة آمنة مع كل معلّم','اسأل قبل الحجز. أرقام الهاتف والواتساب والإيميلات والروابط محجوبة.'],['دروس بالفيديو وPDF والصور والصوت','يرفع المعلّمون ملفات الدروس، مع قارئ PDF بالتكبير والبحث والتظليل.'],['التقدّم والشهادات','أنهِ الدروس واحصل على شهادة عند إكمال الدورة.'],['تحكّم الأهل','الأطفال وحدود الإنفاق وكل الرسائل في مكان واحد.'],['فصل فيديو مباشر','فيديو ومشاركة شاشة وسبّورة مشتركة.']],soon:'قريباً',
 chat:['هل نركّز على الكسور هذا الأسبوع؟','بالتأكيد! احجز الأحد الساعة 5 وأحضر واجبك.','محجوب: "راسلني على الواتساب"'],
 cEb:'الدورات',cH:'دورات مسجّلة',cP:'تعلّم حسب وقتك مع دورات من معلّمي أبينو.',cAll:'اكتشف الدورات',cEmptyH:'أولى الدورات في الطريق',cEmptyP:'يجهّز المعلّمون دورات مسجّلة بالفيديو وملفات PDF والشهادات. يمكن للمعلّمين نشر دورة اليوم، مجانية أو مدفوعة.',cEmptyB:'انشر دورة',lessons:'دروس',free:'مجاناً',
 kEb:'للمعلّمين',kH:'درّس ما تحب. واكسب بشروطك.',kL:[['ابدأ مجاناً بدون بطاقة','صفحة وتقويم حجوزات ومحادثة آمنة.'],['احتفظ بـ 100% مع برو','بدون عمولة على الدروس في برو أو بريميوم.'],['انشر دوراتك','فيديو وPDF وصور وصوت، مجانية أو مدفوعة.']],kB:'قدّم كمعلّم',kB2:'الباقات',kFc:['أنت تحدّد السعر','ووقتك'],
 safeEb:'الأمان والثقة',safeH:'آمن للمتعلّمين والعائلات',safe:[['معلّمون موثّقون','نراجع كل معلّم قبل ظهوره، وتحقّق إضافي لمعلّمي من هم دون 18.'],['محادثة آمنة','بيانات التواصل محجوبة في المحادثات والصفحات والدورات والتقييمات.'],['تقييمات من دروس حقيقية','فقط من أنهى درساً يمكنه التقييم.'],['حسابات للأهل','الأهل ينشئون حسابات أطفالهم ويضعون حدود الإنفاق.'],['أسعار واضحة','كل الأسعار ظاهرة مسبقاً بلا رسوم خفية.'],['حماية بياناتك','نلتزم بقانون حماية البيانات في الإمارات وGDPR وCOPPA حيث تنطبق.']],
 fiH:'فصلك القادم يبدأ بدرس واحد.',fiP:'تعلّم. علّم. حقّق.',fiA:'أنشئ حسابك',fiB:'انضم كمعلّم',
 nav:['الرئيسية','ابحث','الدورات','حجوزاتي','حسابي'],navG:['الرئيسية','ابحث','الدورات','درّس','دخول'],
 sty:'المظهر',styH:'اختر أسلوب أبينو',styP:'خمسة أشكال مختلفة. صفحتك وبحثك وحسابك تبقى كما هي.',
 S:{luxury:['فخامة بسيطة','هادئ وأنيق'],glass:['زجاج المستقبل','زجاج عائم وضوء ناعم'],creative:['تعلّم إبداعي','ألوان مرحة وجريئة'],editorial:['مجلة','تصميم صحفي وخط كلاسيكي'],immersive:['ثلاثي الأبعاد','داكن وعميق']},kids:'أطفال',teens:'مراهقون',uni:'جامعة',adults:'كبار',pros:'محترفون'}};
function L(){return (root.lang==='ar'||root.dir==='rtl')?'ar':'en'}
function t(k){return TX[L()][k]}

/* ---------- styles ---------- */
var STY=['luxury','glass','creative','editorial','immersive'];
var FONTS={glass:'Manrope:wght@500;700;800',creative:'Outfit:wght@500;700;800',editorial:'Fraunces:opsz,wght@9..144,500;9..144,600',immersive:'Space+Grotesk:wght@500;700'};
function font(s){if(!FONTS[s]||document.getElementById('f-'+s))return;var l=document.createElement('link');l.id='f-'+s;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+FONTS[s]+'&display=swap';document.head.appendChild(l)}
function cur(){var s;try{s=localStorage.getItem('ab_sty')}catch(e){}return STY.indexOf(s)>=0?s:'glass'}
function apply(s,save){if(STY.indexOf(s)<0)s='glass';root.setAttribute('data-style',s);font(s);if(save)try{localStorage.setItem('ab_sty',s)}catch(e){}
 if(save){var c=cli();if(c)c.auth.getSession().then(function(r){if(r.data.session)c.rpc('set_my_style',{p_style:s})})}
 document.querySelectorAll('.sty-o').forEach(function(o){o.classList.toggle('on',o.dataset.sty===s)})}
apply(cur());
function syncFromAccount(){var c=cli();if(!c)return setTimeout(syncFromAccount,600);c.auth.getSession().then(function(r){var s=r.data.session;if(!s)return;c.from('profiles').select('ui_style').eq('id',s.user.id).maybeSingle().then(function(p){var v=p.data&&p.data.ui_style;if(v&&v!==cur()){try{localStorage.setItem('ab_sty',v)}catch(e){}apply(v)}})})}
setTimeout(syncFromAccount,800);
function styGrid(){var T=t('S');return '<div class="sty-g">'+STY.map(function(s){return '<button type="button" class="sty-o'+(s===cur()?' on':'')+'" data-sty="'+s+'"><div class="pv '+s+'"><i></i><i></i><i></i><i></i></div><b>'+T[s][0]+'</b><small>'+T[s][1]+'</small></button>'}).join('')+'</div>'}
function openSty(){var p=document.createElement('div');p.className='sty-pop';p.setAttribute('role','dialog');p.setAttribute('aria-label',t('sty'));p.innerHTML='<div class="sty-in"><div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><h3>'+t('styH')+'</h3><p>'+t('styP')+'</p></div><button type="button" class="v2-sty" data-x aria-label="Close" style="color:#0E1530;background:#fff;border-color:#E8E5DE">✕</button></div>'+styGrid()+'</div>';
 document.body.appendChild(p);p.addEventListener('click',function(e){if(e.target===p||e.target.closest('[data-x]'))p.remove()});var f=p.querySelector('.sty-o.on');f&&f.focus()}
document.addEventListener('click',function(e){var o=e.target.closest&&e.target.closest('.sty-o');if(o){apply(o.dataset.sty,true);return}if(e.target.closest&&e.target.closest('.v2-sty[data-open]'))openSty()});
addEventListener('keydown',function(e){if(e.key==='Escape'){var p=document.querySelector('.sty-pop');p&&p.remove()}});
function headerBtn(){var hr=document.querySelector('header .hr');if(!hr||hr.querySelector('.v2-sty'))return;var b=document.createElement('button');b.type='button';b.className='v2-sty';b.setAttribute('data-open','');b.setAttribute('aria-label',t('sty'));b.title=t('sty');b.innerHTML=I('palette',20);var m=document.getElementById('menu');hr.insertBefore(b,m||null)}

/* ---------- data ---------- */
var DATA={tc:null,courses:null};
function load(){var c=cli();if(!c)return setTimeout(load,400);
 c.from('teacher_cards').select('subjects').then(function(r){DATA.tc=r.data||[];fill()});
 c.from('course_cards').select('*').eq('status','published').limit(8).then(function(r){DATA.courses=r.data||[];fill()})}
load();
var SUBJ=[['Mathematics','calc','#6754E8',['Mathematics','Statistics','Algebra','Geometry','Calculus','Accounting'],'Algebra, geometry, calculus','الجبر والهندسة والتفاضل','رياضيات'],['Science','flask','#0E9F6E',['Physics','Chemistry','Biology','Science'],'Physics, chemistry, biology','فيزياء وكيمياء وأحياء','علوم'],['Languages','globe','#D97706',['Arabic','French','Spanish','German','Chinese','Japanese','Italian','Portuguese','Urdu','Hindi'],'Speak with confidence','تحدّث بثقة','لغات'],['English','book','#E8705A',['English','IELTS','TOEFL','Creative writing','Literature'],'IELTS, TOEFL, writing','آيلتس وتوفل وكتابة','الإنجليزية'],['Arabic','letter','#0F766E',['Arabic'],'For kids and adults','للأطفال والكبار','العربية'],['French','lang','#2563EB',['French'],'From first words to fluency','من البداية إلى الطلاقة','الفرنسية'],['Spanish','lang','#DC2626',['Spanish'],'Conversation and grammar','محادثة وقواعد','الإسبانية'],['Coding & AI','code','#4F46E5',['Programming','Python','JavaScript','Web development','Artificial intelligence','Data science','Cybersecurity','Robotics','Computer science'],'Python, web, AI, robotics','بايثون والويب والذكاء الاصطناعي','برمجة وذكاء اصطناعي'],['Music','music','#DB2777',['Music','Piano','Guitar','Singing','Violin','Oud'],'Piano, guitar, oud, singing','بيانو وجيتار وعود وغناء','موسيقى'],['Art & Design','palette','#9333EA',['Drawing','Painting','Photography','Graphic design','Calligraphy'],'Drawing, design, calligraphy','رسم وتصميم وخط','فن وتصميم'],['Exam prep','trophy','#0891B2',['SAT','ACT','GCSE','A-Level','IB','University entrance','EmSAT'],'SAT, IB, A-Level, EmSAT','SAT وIB وA-Level وEmSAT','التحضير للامتحانات'],['Business','brief','#334155',['Entrepreneurship','Marketing','Digital marketing','Sales','Leadership','Finance','Project management','Public speaking','Economics'],'Marketing, finance, leadership','تسويق ومالية وقيادة','الأعمال'],['Sports & Chess','chess','#16A34A',['Chess','Fitness','Sports coaching'],'Chess, fitness, coaching','شطرنج ولياقة وتدريب','رياضة وشطرنج'],['Personal development','grow','#B45309',['Personal development'],'Skills for work and life','مهارات للعمل والحياة','التطوير الشخصي']];
function count(list){if(!DATA.tc)return null;var n=0;DATA.tc.forEach(function(x){if((x.subjects||[]).some(function(s){return list.indexOf(s)>=0}))n++});return n}

/* ---------- home ---------- */
var AGE=[['kids','kids','kid-boy-backpack','#E0A100','4–12'],['teens','teens','teen-girl-pink','#D9467A','13–17'],['university','uni','uni-boy-purple','#5B47E0','18+'],['adults','adults','adult-woman-laptop','#0F8F6E',''],['pro','pros','pro-man-suit','#1E3A8A','']];
var AGE2={en:{kids:'4 to 12',teens:'13 to 17',university:'18+',adults:'Any level',pro:'Career skills'},ar:{kids:'من 4 إلى 12',teens:'من 13 إلى 17',university:'+18',adults:'كل المستويات',pro:'مهارات مهنية'}};
function img(n,alt,lazy,extra){return '<img src="'+IMG+n+'.webp" alt="'+E(alt||'')+'"'+(lazy===false?' fetchpriority="high"':' loading="lazy" decoding="async"')+(extra||'')+'>'}
var TCARDS='';
function home(){var l=L(),T=TX[l];var sel=function(id,first,opts){return '<select id="'+id+'" aria-label="'+E(first)+'"><option value="">'+E(first)+'</option>'+opts+'</select>'};
 var subOpts=['Mathematics','Science','English','Languages','Coding & AI','Music','Art & Design','Exam prep','Business','Sports & Chess'].map(function(s){return '<option>'+s+'</option>'}).join('');
 var ageOpts=AGE.map(function(a){return '<option value="'+a[0]+'">'+T[a[1]]+'</option>'}).join('');
 var h='<div class="v2home">'+
 /* hero */
 '<section class="h-hero"><div class="wrap h-grid"><div class="h-copy"><span class="eyebrow rv"><i></i>'+T.eb+'</span>'+
 '<h1 class="h-title rv" style="--i:1">'+T.h1a+'<br><em>'+T.h1b+'</em></h1><p class="h-lead rv" style="--i:2">'+T.lead+'</p>'+
 '<p class="h-tag rv" style="--i:3">'+T.tag+'<svg viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M2 9C50 2 120 2 198 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/></svg></p>'+
 '<form class="h-search rv" style="--i:4" id="hs" role="search"><div class="h-q">'+I('search')+'<input id="hq" placeholder="'+E(T.ask)+'" aria-label="'+E(T.ask)+'" autocomplete="off"><button class="btn">'+I('search',18)+'<span>'+T.find+'</span></button></div>'+
 '<div class="h-f">'+sel('hsub',T.anysub,subOpts)+sel('hage',T.anyage,ageOpts)+sel('hmode',T.anymode,'<option value="online">'+T.online+'</option><option value="in-person">'+T.inperson+'</option>')+'</div></form>'+
 '<div class="h-quick rv" style="--i:5">'+(l==='ar'?TX.en.quick:T.quick).map(function(q,i){return '<button type="button" data-q="'+E(TX.en.quick[i])+'">'+E(T.quick[i])+'</button>'}).join('')+'</div>'+
 '<div class="h-cta rv" style="--i:6"><a class="btn" href="#find">'+T.find+' '+I('arrow',18)+'</a><a class="btn o" href="#become">'+T.become+'</a></div></div>'+
 '<div class="h-visual" aria-hidden="true"><div class="h-photo" data-tilt>'+img('hero-girl-headphones','',false)+'</div>'+
 '<div class="fc fc1 float"><div><b>'+T.fc1[0]+'</b><span class="avs">'+['teacher-woman-arms','teacher-man-glasses','teacher-woman-headset','teacher-man-suit','coach-man-football'].map(function(n){return img(n,'')}).join('')+'</span></div></div>'+
 '<div class="fc fc2 float d2"><div class="thumb">'+img('teacher-whiteboard','')+'<span class="play">'+I('play',18)+'</span></div><div class="cap"><b>'+T.fc2+'</b></div></div>'+
 '<div class="fc fc3 float d3"><div class="pr"><div><b>'+T.fc3[0]+'</b><div class="bar2"><i></i></div></div><span class="ring">78%</span></div></div>'+
 '<div class="fc fc4 float"><span class="ico">'+I('teach')+'</span><div><b>'+T.fc4[0]+'</b><span>'+T.fc4[1]+'</span></div></div></div></div></section>'+
 '<div class="h-trust"><div class="wrap">'+T.tr.map(function(x,i){return '<div class="rv" style="--i:'+i+'">'+I(['shield','chat','fam','help'][i])+'<div>'+x[0]+'<small>'+x[1]+'</small></div></div>'}).join('')+'</div></div>'+
 /* subjects */
 '<section><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.sEb+'</span><h2 class="rv">'+T.sH+'</h2><p class="rv">'+T.sP+'</p></div><a class="more rv" href="#subjects">'+T.all+' '+I('arrow',18)+'</a></div>'+
 '<div class="subjs">'+SUBJ.map(function(s,i){var n=count(s[3]);return '<button type="button" class="scard rv" data-tilt style="--c:'+s[2]+';--i:'+(i%7)+'" data-subj="'+E(s[0]==='Personal development'?'Personal development':s[0])+'"><span class="si">'+I(s[1])+'</span><b>'+(l==='ar'?s[6]:s[0])+'</b><small>'+(l==='ar'?s[5]:s[4])+'</small><span class="cnt'+(n===0?' z':'')+'" data-cnt="'+i+'">'+(n===null?'&nbsp;':T.tN(n))+'</span></button>'}).join('')+'</div></div></section>'+
 /* ages */
 '<section style="padding-top:0"><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.aEb+'</span><h2 class="rv">'+T.aH+'</h2><p class="rv">'+T.aP+'</p></div></div>'+
 '<div class="ages2">'+AGE.map(function(a,i){return '<button type="button" class="acard rv" style="--c:'+a[3]+';--i:'+i+'" data-age="'+a[0]+'">'+img(a[2],T[a[1]])+'<span class="lab"><b>'+T[a[1]]+'</b><span>'+AGE2[l][a[0]]+'</span></span><span class="go">'+I('arrow',16)+'</span></button>'}).join('')+'</div></div></section>'+
 /* teachers */
 '<section style="background:color-mix(in srgb,var(--sky) 70%,transparent)"><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.tEb+'</span><h2 class="rv">'+T.tH+'</h2><p class="rv">'+T.tP+'</p></div><a class="more rv" href="#find">'+T.tAll+' '+I('arrow',18)+'</a></div>'+
 '<div class="tgrid rv" id="v2t">'+teachersBlock()+'</div></div></section>'+
 /* how */
 '<section><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.hEb+'</span><h2 class="rv">'+T.hH+'</h2></div></div>'+
 '<div class="hw-tabs rv" role="tablist">'+T.hTabs.map(function(x,i){return '<button type="button" role="tab" data-hw="'+i+'" class="'+(i===0?'on':'')+'">'+x+'</button>'}).join('')+'</div><div class="steps" id="v2steps">'+steps(0)+'</div></div></section>'+
 /* features */
 '<section style="padding-top:0"><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.fEb+'</span><h2 class="rv">'+T.fH+'</h2><p class="rv">'+T.fP+'</p></div></div><div class="bento">'+
 '<div class="bx b1 rv" data-tilt><span class="ico">'+I('chat')+'</span><h3>'+T.f[0][0]+'</h3><p>'+T.f[0][1]+'</p><div class="chatdemo"><div class="m">'+T.chat[0]+'</div><div class="m me">'+T.chat[1]+'</div><div class="blk">'+I('ban',16)+T.chat[2]+'</div></div></div>'+
 '<div class="bx b2 rv" data-tilt style="--i:1"><span class="ico">'+I('file')+'</span><h3>'+T.f[1][0]+'</h3><p>'+T.f[1][1]+'</p><div class="files"><span>'+I('video',16)+'Video</span><span>'+I('file',16)+'PDF</span><span>'+I('img',16)+(l==='ar'?'صور':'Images')+'</span><span>'+I('music',16)+(l==='ar'?'صوت':'Audio')+'</span></div></div>'+
 '<div class="bx b3 rv" data-tilt style="--i:2"><span class="ico">'+I('award')+'</span><h3>'+T.f[2][0]+'</h3><p>'+T.f[2][1]+'</p><div class="bar2 go"><i></i></div></div>'+
 '<div class="bx b4 rv" data-tilt style="--i:3"><span class="ico">'+I('fam')+'</span><h3>'+T.f[3][0]+'</h3><p>'+T.f[3][1]+'</p></div>'+
 '<div class="bx b5 rv" data-tilt style="--i:4"><span class="ico">'+I('video')+'</span><h3>'+T.f[4][0]+' <span class="soon">'+T.soon+'</span></h3><p>'+T.f[4][1]+'</p></div></div></div></section>'+
 /* courses */
 '<section style="padding-top:0"><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.cEb+'</span><h2 class="rv">'+T.cH+'</h2><p class="rv">'+T.cP+'</p></div><a class="more rv" href="#courses">'+T.cAll+' '+I('arrow',18)+'</a></div><div id="v2c" class="rv">'+coursesBlock()+'</div></div></section>'+
 /* teach */
 '<section style="background:color-mix(in srgb,var(--bg2) 70%,transparent)"><div class="wrap teach"><div class="tstack rv" aria-hidden="true">'+img('teacher-man-presenting','',true,' class="i1"')+img('teacher-woman-headset','',true,' class="i2"')+img('teacher-whiteboard','',true,' class="i3"')+'<div class="fc float"><span class="ico">'+I('tag')+'</span><div><b>'+T.kFc[0]+'</b><span>'+T.kFc[1]+'</span></div></div></div>'+
 '<div><span class="eyebrow rv"><i></i>'+T.kEb+'</span><h2 class="rv" style="font-size:clamp(30px,4.4vw,52px);margin:8px 0">'+T.kH+'</h2><div class="plist">'+T.kL.map(function(x,i){return '<div class="rv" style="--i:'+i+'">'+I('check')+'<span><b>'+x[0]+'</b><br><span class="mut">'+x[1]+'</span></span></div>'}).join('')+'</div><div class="row rv"><a class="btn" href="#signup-teacher">'+T.kB+' '+I('arrow',18)+'</a><a class="btn o" href="#pricing">'+T.kB2+'</a></div></div></div></section>'+
 /* safety */
 '<section><div class="wrap"><div class="sec-h"><div><span class="eyebrow rv"><i></i>'+T.safeEb+'</span><h2 class="rv">'+T.safeH+'</h2></div><a class="more rv" href="#safety">'+(l==='ar'?'مركز الأمان':'Safety center')+' '+I('arrow',18)+'</a></div><div class="safe">'+T.safe.map(function(x,i){return '<div class="rv" style="--i:'+i+'"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div></div></section>'+
 /* final */
 '<div class="wrap"><div class="final rv"><div><h2>'+T.fiH+'</h2><p>'+T.fiP+'</p><div class="row"><a class="btn w" href="#signup">'+T.fiA+' '+I('arrow',18)+'</a><a class="btn o" style="color:#fff;border-color:#ffffff55" href="#signup-teacher">'+T.fiB+'</a></div></div>'+
 '<div class="ph" aria-hidden="true">'+img('kid-girl-tablet','')+img('uni-graduate','')+img('adult-woman-hijab','')+'</div></div></div></div>';
 return h}
function teachersBlock(){var T=TX[L()];if(TCARDS)return TCARDS;
 return '<div class="t-empty"><div><h3 style="font-size:clamp(24px,3vw,34px);margin:0 0 8px">'+T.tEmptyH+'</h3><p class="mut">'+T.tEmptyP+'</p><div class="row"><a class="btn" href="#signup-teacher">'+T.tEmptyB+' '+I('arrow',18)+'</a><a class="btn o" href="#signup">'+(L()==='ar'?'أنشئ حساباً مجانياً':'Create a free account')+'</a></div></div>'+
 '<div class="mosaic" aria-hidden="true">'+['teacher-woman-arms','teacher-man-glasses','teacher-whiteboard','coach-man-football','teacher-woman-headset','teacher-man-suit'].map(function(n){return img(n,'')}).join('')+'</div></div>'}
function coursesBlock(){var T=TX[L()],C=DATA.courses;
 if(C&&C.length)return '<div class="cgrid">'+C.map(function(c){var s=SUBJ.find(function(x){return x[0]===c.subject||x[3].indexOf(c.subject)>=0})||SUBJ[0];return '<a class="ccard2" style="--c:'+s[2]+'" href="#course-'+c.id+'"><div class="cv">'+I(s[1],42)+'</div><div class="cb"><small>'+E(c.subject||'')+' · '+E(c.level||'')+'</small><b>'+E(c.title)+'</b><small>'+E(c.teacher_name||'')+' · '+c.lesson_count+' '+T.lessons+'</small><b>'+(+c.price?'AED '+(+c.price):T.free)+'</b></div></a>'}).join('')+'</div>';
 return '<div class="c-empty">'+img('uni-graduate','')+'<div class="tx"><h3 style="font-size:clamp(22px,3vw,32px);margin:0 0 8px">'+T.cEmptyH+'</h3><p class="mut">'+T.cEmptyP+'</p><div class="row"><a class="btn" href="#courses">'+T.cAll+'</a><a class="btn o" href="#signup-teacher">'+T.cEmptyB+'</a></div></div></div>'}
function steps(k){return TX[L()].hS[k].map(function(x,i){return '<div class="step rv in" style="--i:'+i+'"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')}
function fill(){var h=document.querySelector('.v2home');if(!h)return;var T=TX[L()];
 h.querySelectorAll('[data-cnt]').forEach(function(el){var n=count(SUBJ[+el.dataset.cnt][3]);if(n!==null){el.textContent=T.tN(n);el.classList.toggle('z',n===0)}});
 var c=document.getElementById('v2c');if(c&&DATA.courses){c.innerHTML=coursesBlock()}}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-hw]');if(!b)return;document.querySelectorAll('[data-hw]').forEach(function(x){x.classList.toggle('on',x===b)});document.getElementById('v2steps').innerHTML=steps(+b.dataset.hw)});

/* replace the old home whenever app.js renders it */
function isHome(){var h=location.hash.slice(1);return !h||h==='home'}
var busy=false;
function swap(){if(busy||!isHome())return;var old=app.querySelector('section.hero');if(!old||app.querySelector('.v2home'))return;busy=true;
 var tc=app.querySelector('.tcards');TCARDS=(tc&&tc.querySelector('.tc'))?'<div class="tcards">'+tc.innerHTML+'</div>':'';
 app.innerHTML=home();busy=false;afterRender()}
function afterRender(){reveal();tilt();fill();bar()}
new MutationObserver(function(){swap();headerBtn();acct();bar()}).observe(app,{childList:true});
addEventListener('hashchange',function(){setTimeout(function(){bar();acct()},50)});

/* ---------- reveal on scroll ---------- */
var io='IntersectionObserver' in window&&!RM?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
function reveal(){document.querySelectorAll('.rv:not(.in)').forEach(function(el){if(io)io.observe(el);else el.classList.add('in')})}
/* ---------- mouse tilt (desktop) ---------- */
var fine=matchMedia('(pointer:fine)').matches;
function tilt(){if(!fine||RM)return;document.querySelectorAll('[data-tilt]:not([data-tb])').forEach(function(el){el.setAttribute('data-tb','1');
 el.addEventListener('pointermove',function(e){var s=root.getAttribute('data-style');if(s==='editorial'||s==='luxury'&&!el.classList.contains('h-photo'))return;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,k=s==='immersive'?10:5;el.style.setProperty('--rx',(-y*k)+'deg');el.style.setProperty('--ry',(x*k)+'deg')});
 el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})})}
/* gentle parallax for hero cards */
if(fine&&!RM)addEventListener('scroll',function(){var y=scrollY;if(y>900)return;document.querySelectorAll('.h-visual .fc').forEach(function(f,i){f.style.translate='0 '+(-y*(.04+i*.025))+'px'})},{passive:true});

/* ---------- mobile bottom bar ---------- */
function logged(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)){var j=JSON.parse(localStorage.getItem(k));if(j&&j.access_token)return true}}}catch(e){}return false}
function bar(){var b=document.querySelector('.bnav'),T=TX[L()],lg=logged();var items=lg?[['#home','home',T.nav[0]],['#find','search',T.nav[1]],['#courses','book',T.nav[2]],['#account','cal',T.nav[3]],['#account','user',T.nav[4]]]:[['#home','home',T.navG[0]],['#find','search',T.navG[1]],['#courses','book',T.navG[2]],['#become','teach',T.navG[3]],['#login','user',T.navG[4]]];
 var key=L()+lg;if(!b){b=document.createElement('nav');b.className='bnav';b.setAttribute('aria-label','Main');document.body.appendChild(b);document.body.classList.add('hasb')}
 if(b.dataset.k!==key){b.dataset.k=key;b.innerHTML=items.map(function(x){return '<a href="'+x[0]+'">'+I(x[1])+'<span>'+x[2]+'</span></a>'}).join('')}
 var h=location.hash||'#home';b.querySelectorAll('a').forEach(function(a,i){a.classList.toggle('on',a.getAttribute('href')===h.split('-')[0]&&!(lg&&i===3))})}
/* ---------- appearance card on the account page ---------- */
function acct(){if(location.hash!=='#account'||app.querySelector('.acc-sty')||!app.querySelector('h1'))return;var d=document.createElement('div');d.className='card acc-sty';d.innerHTML='<h3 style="margin:0 0 4px">'+t('sty')+'</h3><p class="mut" style="margin:0 0 12px">'+t('styP')+'</p>'+styGrid();app.querySelector('.wrap')?app.querySelector('.wrap').appendChild(d):app.appendChild(d)}

headerBtn();bar();swap();
})();
