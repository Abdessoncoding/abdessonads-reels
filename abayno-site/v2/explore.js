/* Abayno explore pages: #popular, #topic-<slug>, #stages, #stage-<age>, #learn-<subject>. English + Arabic. */
(function(){
var U={},IMG='';function sync(){U=window.ABUI||{};IMG=U.IMG||''}
function I(n,s){return U.I?U.I(n,s):''}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function img(n,alt,cls){return '<img class="'+(cls||'')+'" src="'+IMG+n+'.webp" alt="'+E(alt||'')+'" loading="lazy" decoding="async">'}
function P(r){return window.ABPATH?window.ABPATH(r,lang()):'#'+r}
function slug(s){return String(s).toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}

/* ---------- life stages ---------- */
var ST={
kids:{c:'#E0A100',img:'kid-boy-backpack',gal:['kid-girl-tablet','kid-boy-writing','kid-boy-curly'],sub:['Mathematics','English','Arabic','Science','Coding for kids','Chess','Drawing','Piano','Quran recitation','Phonics','Reading','Mental math'],
 en:{t:'Kids',a:'Ages 4 to 12',h:'Learning that feels like play',p:'Patient, verified teachers help children build strong foundations in reading, maths and languages, and discover new hobbies like coding, chess and music. Parents stay in control from start to finish.',
  b:[['shield','Parent-controlled','Children never have their own login. Parents book, pay and see every message.'],['spark','Short, fun lessons','25 to 45 minute lessons with games, colours and rewards that keep young minds focused.'],['grow','Clear progress','Teachers share simple notes after lessons so you always know what your child learned.']],
  s:[['Create a parent account','Free, in one minute.'],['Add your child','First name, age and school level.'],['Pick a teacher','Filter by subject, age and language.'],['Join the lesson together','Online in the Abayno classroom, or in person.']],
  q:[['Can my child use Abayno alone?','No. Under 13, everything goes through the parent account. You book lessons and see all messages.'],['How long are lessons for young children?','Most teachers offer 25 to 45 minutes, which suits young attention spans.'],['Are teachers checked?','Every teacher is reviewed by our team before appearing on Abayno, and teachers of children follow extra safety rules.']],
  cta:'Find teachers for kids'},
 ar:{t:'الأطفال',a:'من 4 إلى 12 سنة',h:'تعلّم ممتع كأنه لعب',p:'معلّمون موثّقون وصبورون يساعدون الأطفال على بناء أساس قوي في القراءة والرياضيات واللغات، واكتشاف هوايات جديدة مثل البرمجة والشطرنج والموسيقى. ويبقى وليّ الأمر صاحب القرار من البداية إلى النهاية.',
  b:[['shield','تحت إشراف وليّ الأمر','لا يملك الطفل حساب دخول خاص. وليّ الأمر يحجز ويدفع ويرى كل الرسائل.'],['spark','دروس قصيرة وممتعة','دروس من 25 إلى 45 دقيقة بألعاب وألوان ومكافآت تحافظ على تركيز الصغار.'],['grow','تقدّم واضح','يشارك المعلّم ملاحظات بسيطة بعد كل درس لتعرف ما تعلّمه طفلك.']],
  s:[['أنشئ حساب وليّ أمر','مجاناً وفي دقيقة.'],['أضف طفلك','الاسم الأول والعمر والمرحلة الدراسية.'],['اختر معلّماً','حسب المادة والعمر واللغة.'],['احضرا الدرس معاً','عبر فصل أباينو أو حضورياً.']],
  q:[['هل يستطيع طفلي استخدام أباينو وحده؟','لا. لمن هم دون 13 عاماً يتم كل شيء عبر حساب وليّ الأمر، فأنت تحجز الدروس وترى كل الرسائل.'],['كم مدة الدرس للأطفال الصغار؟','يقدّم معظم المعلّمين دروساً من 25 إلى 45 دقيقة تناسب تركيز الصغار.'],['هل يتم التحقق من المعلّمين؟','يراجع فريقنا كل معلّم قبل ظهوره، ويلتزم معلّمو الأطفال بقواعد أمان إضافية.']],
  cta:'ابحث عن معلّمين للأطفال'}},
teens:{c:'#D9467A',img:'teen-girl-pink',gal:['teen-boy-headphones','hero-girl-headphones','teacher-woman-headset'],sub:['Mathematics','Physics','Chemistry','Biology','English','IELTS','SAT','IB','A-Level','Python','Artificial intelligence','French'],
 en:{t:'Teens',a:'Ages 13 to 17',h:'Ace your exams and find your passion',p:'From school subjects and exam prep to coding, languages and music, teens learn with teachers who understand their goals. A parent or guardian is linked to every teen account for safety.',
  b:[['target','Exam-ready','IGCSE, IB, A-Level, SAT and IELTS teachers who know exactly what examiners look for.'],['users','Linked to a parent','Teens sign up themselves, then link a parent with a family code before booking.'],['spark','Learn what you love','Coding, AI, design, music and more, alongside your school subjects.']],
  s:[['Sign up','Create your free student account.'],['Link a parent','Share your family code with a parent or guardian.'],['Choose your teacher','Compare profiles, prices and reviews.'],['Start learning','Join live lessons in the Abayno classroom.']],
  q:[['Why do I need a parent linked?','For your safety, learners under 18 need a parent or guardian before booking, paying or messaging teachers.'],['Can you help with my school curriculum?','Yes. Many teachers specialise in British, American, IB and UAE curricula.'],['Are lessons recorded?','No. Abayno does not record lessons.']],
  cta:'Find teachers for teens'},
 ar:{t:'المراهقون',a:'من 13 إلى 17 سنة',h:'تفوّق في امتحاناتك واكتشف شغفك',p:'من المواد المدرسية والتحضير للامتحانات إلى البرمجة واللغات والموسيقى، يتعلّم المراهقون مع معلّمين يفهمون أهدافهم. ويُربط كل حساب مراهق بوليّ أمر من أجل الأمان.',
  b:[['target','جاهز للامتحانات','معلّمو IGCSE وIB وA-Level وSAT والآيلتس يعرفون ما يبحث عنه المصحّحون.'],['users','مرتبط بوليّ الأمر','يسجّل المراهق بنفسه ثم يربط حسابه بوليّ الأمر برمز العائلة قبل الحجز.'],['spark','تعلّم ما تحب','البرمجة والذكاء الاصطناعي والتصميم والموسيقى إلى جانب موادك المدرسية.']],
  s:[['سجّل','أنشئ حساب طالب مجاناً.'],['اربط وليّ الأمر','شارك رمز العائلة مع وليّ أمرك.'],['اختر معلّمك','قارن الملفات والأسعار والتقييمات.'],['ابدأ التعلّم','احضر دروساً مباشرة في فصل أباينو.']],
  q:[['لماذا أحتاج إلى ربط وليّ أمر؟','من أجل سلامتك، يحتاج من هم دون 18 عاماً إلى وليّ أمر قبل الحجز أو الدفع أو مراسلة المعلّمين.'],['هل تساعدونني في منهجي المدرسي؟','نعم. كثير من المعلّمين متخصصون في المناهج البريطانية والأمريكية وIB والإماراتية.'],['هل تُسجَّل الدروس؟','لا، أباينو لا تسجّل الدروس.']],
  cta:'ابحث عن معلّمين للمراهقين'}},
university:{c:'#5B47E0',img:'uni-boy-purple',gal:['uni-graduate','uni-man-glasses','uni-man-hoodie'],sub:['Calculus','Statistics','Physics','Chemistry','Programming','Machine learning','Accounting','Economics','Academic writing','IELTS','Business English','Data analysis'],
 en:{t:'University',a:'18+ students',h:'Support for every module and deadline',p:'Get help with tough university modules, research and academic writing, or prepare for IELTS and TOEFL for your next step. Book a single lesson before an exam or build a weekly plan.',
  b:[['book','Module help','Calculus, statistics, programming, accounting and more, explained step by step.'],['pen','Academic skills','Essay structure, research methods and presentations, without anyone doing the work for you.'],['clock','Flexible times','Book evenings and weekends in your own time zone.']],
  s:[['Create an account','Free for students.'],['Search your module','Type the subject or course name.'],['Message the teacher','Share your syllabus safely in Abayno chat.'],['Book and learn','One-off or weekly lessons.']],
  q:[['Can a teacher do my assignment?','No. Teachers explain and guide, but doing graded work for students is not allowed on Abayno.'],['Can I book just one lesson?','Yes. Many students book a single session before an exam.'],['Do you have IELTS and TOEFL teachers?','Yes, plus Duolingo English Test and Cambridge English.']],
  cta:'Find university tutors'},
 ar:{t:'الجامعة',a:'طلاب +18',h:'دعم لكل مادة وكل موعد تسليم',p:'احصل على مساعدة في المواد الجامعية الصعبة والبحث والكتابة الأكاديمية، أو استعد للآيلتس والتوفل لخطوتك القادمة. احجز درساً واحداً قبل الامتحان أو ضع خطة أسبوعية.',
  b:[['book','مساعدة في المواد','التفاضل والإحصاء والبرمجة والمحاسبة وغيرها، مشروحة خطوة بخطوة.'],['pen','مهارات أكاديمية','بناء المقال ومناهج البحث والعروض التقديمية، دون أن يقوم أحد بالعمل نيابة عنك.'],['clock','أوقات مرنة','احجز في المساء وعطلات نهاية الأسبوع حسب منطقتك الزمنية.']],
  s:[['أنشئ حساباً','مجاني للطلاب.'],['ابحث عن مادتك','اكتب اسم المادة أو المقرر.'],['راسل المعلّم','شارك خطتك الدراسية بأمان عبر محادثة أباينو.'],['احجز وتعلّم','درس واحد أو دروس أسبوعية.']],
  q:[['هل يمكن للمعلّم حلّ واجبي؟','لا. المعلّم يشرح ويوجّه، لكن حلّ الأعمال المقيّمة نيابة عن الطالب غير مسموح في أباينو.'],['هل يمكنني حجز درس واحد فقط؟','نعم. كثير من الطلاب يحجزون جلسة واحدة قبل الامتحان.'],['هل لديكم معلّمو آيلتس وتوفل؟','نعم، إضافة إلى اختبار دولينجو وكامبريدج.']],
  cta:'ابحث عن معلّمين جامعيين'}},
adults:{c:'#0F8F6E',img:'adult-woman-laptop',gal:['adult-woman-hijab','adult-man-writing','learner-woman-sport'],sub:['Spoken English','Arabic','French','Spanish','Quran recitation','Piano','Guitar','Drawing','Photography','Fitness','Cooking','Chess'],
 en:{t:'Adults',a:'Any level',h:'It is never too late to learn',p:'Learn a new language, pick up an instrument, improve your English for daily life or finally learn the hobby you always wanted. Lessons fit around work and family.',
  b:[['globe','Languages for life','Speak with confidence when you travel, work or meet new people.'],['music','Hobbies and skills','Music, art, photography, cooking, fitness and more.'],['heart','Your pace','Beginner-friendly teachers and lessons at times that suit you.']],
  s:[['Sign up free','Takes one minute.'],['Choose what to learn','Browse about 150 subjects.'],['Try a lesson','Meet your teacher in the Abayno classroom.'],['Keep going','Book weekly and track your progress.']],
  q:[['I am a complete beginner. Is that okay?','Of course. Many teachers specialise in adult beginners.'],['Can I learn in person?','Some teachers offer in-person lessons in the UAE. Filter by "In person" when you search.'],['How much do lessons cost?','Each teacher sets their own price in AED, shown clearly on their profile.']],
  cta:'Find teachers for adults'},
 ar:{t:'الكبار',a:'كل المستويات',h:'لم يفت الأوان أبداً على التعلّم',p:'تعلّم لغة جديدة، أو آلة موسيقية، أو حسّن إنجليزيتك للحياة اليومية، أو ابدأ الهواية التي طالما أردتها. دروس تناسب عملك وعائلتك.',
  b:[['globe','لغات للحياة','تحدّث بثقة في السفر والعمل ومع الناس.'],['music','هوايات ومهارات','الموسيقى والرسم والتصوير والطبخ واللياقة وغيرها.'],['heart','على راحتك','معلّمون مناسبون للمبتدئين ودروس في الأوقات التي تناسبك.']],
  s:[['سجّل مجاناً','في دقيقة واحدة.'],['اختر ما تتعلّمه','تصفّح نحو 150 مادة.'],['جرّب درساً','قابل معلّمك في فصل أباينو.'],['استمر','احجز أسبوعياً وتابع تقدّمك.']],
  q:[['أنا مبتدئ تماماً، هل هذا مناسب؟','بالتأكيد. كثير من المعلّمين متخصصون في تعليم الكبار المبتدئين.'],['هل يمكنني التعلّم حضورياً؟','بعض المعلّمين يقدّمون دروساً حضورية في الإمارات. اختر «حضوري» عند البحث.'],['كم تكلفة الدروس؟','يحدّد كل معلّم سعره بالدرهم ويظهر بوضوح في ملفه.']],
  cta:'ابحث عن معلّمين للكبار'}},
pro:{c:'#1E3A8A',img:'pro-man-suit',gal:['pro-woman-doctor','pro-man-doctor','adult-woman-blazer'],sub:['Business English','Public speaking','Leadership','Marketing','Excel','Data analysis','Project management','Accounting','Graphic design','Artificial intelligence','Arabic for non-native speakers','Interview skills'],
 en:{t:'Professionals',a:'Career skills',h:'Grow your career with expert coaching',p:'Sharpen the skills that move your career forward: business English, public speaking, Excel and data, marketing, leadership and AI tools. One-to-one coaching that fits a busy schedule.',
  b:[['briefcase','Practical skills','Learn what you can use at work the very next day.'],['mic','Communicate better','Presentations, meetings, interviews and negotiation in English or Arabic.'],['clock','Busy schedule friendly','Early morning, lunch-break and evening lessons.']],
  s:[['Create an account','Free and quick.'],['Set your goal','Promotion, new job or new skill.'],['Pick an expert','Compare experience and reviews.'],['Book focused sessions','Weekly coaching or one-off prep.']],
  q:[['Can my company pay for lessons?','Business accounts are coming soon. Contact us and we will help.'],['Do you have Arabic for non-native speakers?','Yes, for work and daily life in the UAE.'],['Can I prepare for a job interview?','Yes. Teachers offer mock interviews and feedback.']],
  cta:'Find career coaches'},
 ar:{t:'المحترفون',a:'مهارات مهنية',h:'طوّر مسيرتك المهنية مع خبراء',p:'صقل المهارات التي تدفع مسيرتك للأمام: الإنجليزية للأعمال والخطابة وإكسل والبيانات والتسويق والقيادة وأدوات الذكاء الاصطناعي. تدريب فردي يناسب جدولك المزدحم.',
  b:[['briefcase','مهارات عملية','تعلّم ما يمكنك استخدامه في عملك من اليوم التالي.'],['mic','تواصل أفضل','العروض والاجتماعات والمقابلات والتفاوض بالإنجليزية أو العربية.'],['clock','يناسب جدولك','دروس في الصباح الباكر ووقت الغداء والمساء.']],
  s:[['أنشئ حساباً','مجاني وسريع.'],['حدّد هدفك','ترقية أو وظيفة جديدة أو مهارة جديدة.'],['اختر خبيراً','قارن الخبرات والتقييمات.'],['احجز جلسات مركّزة','تدريب أسبوعي أو تحضير لمرة واحدة.']],
  q:[['هل يمكن لشركتي دفع تكلفة الدروس؟','حسابات الشركات قادمة قريباً. تواصل معنا وسنساعدك.'],['هل لديكم العربية لغير الناطقين بها؟','نعم، للعمل والحياة اليومية في الإمارات.'],['هل يمكنني التحضير لمقابلة عمل؟','نعم. يقدّم المعلّمون مقابلات تجريبية مع ملاحظات.']],
  cta:'ابحث عن مدرّبين مهنيين'}}};
var STO=['kids','teens','university','adults','pro'];

/* ---------- popular topics ---------- */
var TP=[
['ielts','IELTS','hero-girl-headphones','#E8705A','IELTS preparation','التحضير للآيلتس','Reach your target band score with practice tests, speaking drills and clear feedback.','حقّق الدرجة المطلوبة باختبارات تجريبية وتدريب على المحادثة وملاحظات واضحة.',['All four skills: listening, reading, writing, speaking','Band-score strategies for Academic and General','Timed mock tests with feedback','Speaking practice with a real examiner style'],['المهارات الأربع: الاستماع والقراءة والكتابة والمحادثة','استراتيجيات الدرجات للأكاديمي والعام','اختبارات تجريبية موقوتة مع ملاحظات','تدريب على المحادثة بأسلوب الممتحن']],
['arabic-for-kids','Arabic','kid-girl-tablet','#0F766E','Arabic for kids','العربية للأطفال','Fun Arabic lessons for children: letters, reading, writing and speaking with confidence.','دروس عربية ممتعة للأطفال: الحروف والقراءة والكتابة والمحادثة بثقة.',['Letters and sounds with games','Reading short stories','Handwriting practice','Everyday conversation'],['الحروف والأصوات بالألعاب','قراءة قصص قصيرة','تدريب على الخط','محادثة يومية']],
['python-for-teens','Python','teen-boy-headphones','#2563EB','Python for teens','بايثون للمراهقين','Build games, apps and AI projects while learning real programming.','ابنِ ألعاباً وتطبيقات ومشاريع ذكاء اصطناعي وأنت تتعلّم برمجة حقيقية.',['Python basics step by step','Make simple games','Intro to data and AI','Your own project portfolio'],['أساسيات بايثون خطوة بخطوة','صناعة ألعاب بسيطة','مقدّمة في البيانات والذكاء الاصطناعي','ملف مشاريعك الخاص']],
['quran-and-tajweed','Quran recitation','adult-woman-hijab','#0F766E','Quran & Tajweed','القرآن والتجويد','Learn correct recitation and Tajweed rules with qualified teachers, for kids and adults.','تعلّم التلاوة الصحيحة وأحكام التجويد مع معلّمين مؤهلين، للأطفال والكبار.',['Correct pronunciation (makharij)','Tajweed rules step by step','Memorisation support','Lessons for children and adults'],['مخارج الحروف الصحيحة','أحكام التجويد خطوة بخطوة','دعم الحفظ','دروس للأطفال والكبار']],
['maths-for-exams','Mathematics','kid-boy-writing','#6754E8','Maths for exams','الرياضيات للامتحانات','Close the gaps and walk into your maths exam with confidence.','سدّ الثغرات وادخل امتحان الرياضيات بثقة.',['Algebra, geometry and calculus','Past papers and exam technique','Mental maths and speed','Clear step-by-step explanations'],['الجبر والهندسة والتفاضل','نماذج امتحانات سابقة وأسلوب الإجابة','الحساب الذهني والسرعة','شرح واضح خطوة بخطوة']],
['piano-for-beginners','Piano','learner-woman-tablet','#9333EA','Piano for beginners','البيانو للمبتدئين','Play your first songs in weeks with a patient piano teacher.','اعزف أولى مقطوعاتك خلال أسابيع مع معلّم بيانو صبور.',['Hand position and posture','Reading simple notes','Chords and favourite songs','Practice plans that work'],['وضعية اليدين والجلوس','قراءة النوتات البسيطة','الأكوردات والأغاني المفضلة','خطط تدريب فعّالة']],
['french-conversation','French','adult-woman-blazer','#D97706','French conversation','محادثة فرنسية','Speak French naturally through real conversations on everyday topics.','تحدّث الفرنسية بطلاقة عبر محادثات حقيقية في مواضيع يومية.',['Everyday conversation','Pronunciation and listening','Useful grammar in context','Travel and work French'],['محادثات يومية','النطق والاستماع','قواعد مفيدة ضمن السياق','فرنسية للسفر والعمل']],
['business-english','Business English','pro-man-suit','#1E3A8A','Business English','الإنجليزية للأعمال','Write better emails, lead meetings and present with confidence in English.','اكتب رسائل أفضل وأدر الاجتماعات وقدّم العروض بثقة بالإنجليزية.',['Emails and reports','Meetings and calls','Presentations','Interview practice'],['الرسائل والتقارير','الاجتماعات والمكالمات','العروض التقديمية','التدريب على المقابلات']],
['chess-for-kids','Chess','kid-boy-curly','#475569','Chess for kids','الشطرنج للأطفال','Boost focus and problem-solving with fun chess lessons.','عزّز التركيز وحلّ المشكلات بدروس شطرنج ممتعة.',['Rules and piece moves','Openings and tactics','Puzzles and games','Tournament preparation'],['القواعد وحركة القطع','الافتتاحيات والتكتيك','الألغاز والمباريات','التحضير للبطولات']],
['sat-preparation','SAT','uni-man-glasses','#5B47E0','SAT preparation','التحضير لـ SAT','Raise your SAT score with targeted maths and reading practice.','ارفع درجتك في SAT بتدريب مركّز على الرياضيات والقراءة.',['Digital SAT format','Maths strategies','Reading and writing skills','Full practice tests'],['نظام SAT الرقمي','استراتيجيات الرياضيات','مهارات القراءة والكتابة','اختبارات تجريبية كاملة']],
['public-speaking','Public speaking','teacher-man-presenting','#DC2626','Public speaking','فن الخطابة','Speak with confidence on stage, in meetings and on camera.','تحدّث بثقة على المسرح وفي الاجتماعات وأمام الكاميرا.',['Beat nervousness','Structure a strong talk','Voice and body language','Practice with feedback'],['التغلّب على التوتر','بناء كلمة قوية','الصوت ولغة الجسد','تدريب مع ملاحظات']],
['graphic-design','Graphic design','adult-woman-laptop','#DB2777','Graphic design','التصميم الجرافيكي','Learn design basics and tools to create logos, posts and brands.','تعلّم أساسيات التصميم وأدواته لصنع الشعارات والمنشورات والهويات.',['Colour, type and layout','Canva, Figma and Adobe basics','Logos and social posts','A small portfolio'],['الألوان والخطوط والتنسيق','أساسيات كانفا وفيغما وأدوبي','الشعارات ومنشورات التواصل','ملف أعمال صغير']]];
var TPI={};TP.forEach(function(t){TPI[t[0]]=t});
/* ticker index -> topic slug (same order as the home ticker) */
var TICK=['ielts','arabic-for-kids','python-for-teens','quran-and-tajweed','maths-for-exams','piano-for-beginners','french-conversation','business-english','chess-for-kids','sat-preparation','public-speaking','graphic-design'];

/* ---------- subject pictures ---------- */
var SIMG={'Mathematics':'teacher-whiteboard','Science':'uni-man-hoodie','Languages':'adult-woman-blazer','English':'hero-girl-headphones','Arabic':'adult-woman-hijab','Arabic & Islamic studies':'adult-woman-hijab','Coding & AI':'tutor-man-laptop','Music':'learner-woman-tablet','Art & Design':'adult-man-writing','Exam prep':'uni-graduate','Business':'pro-man-suit','Sports & Chess':'coach-man-football','Kids & early years':'kid-girl-tablet','Personal development':'teacher-woman-arms'};

var TXT={en:{home:'Home',pop:'Popular now',popH:'What learners are booking now',popP:'The most requested subjects on Abayno this month. Tap any topic to see what you will learn and find a teacher.',stages:'Learning for every stage of life',stagesP:'From first letters to career skills, Abayno has teachers for every age.',find:'Find teachers',ask:'Ask us a question',learn:'What you will learn',who:'Who it is for',subj:'Popular subjects',how:'How it works',faq:'Questions parents and learners ask',why:'Why learn on Abayno',more:'Explore more',courses:'Courses on Abayno',noC:'Courses for this topic are coming soon. In the meantime, book a live lesson with a teacher.',open:'Explore',safe:'Safe for every age',safeP:'Contact details are blocked in chat, teachers are reviewed, and lessons are not recorded.',f1:'Verified teachers',f2:'Safe chat',f3:'Online or in person',levels:'All levels, from beginner to advanced',other:'Other popular topics',otherS:'Other stages',view:'View',free:'Free',allSubj:'All subjects in this area',teach:'Teach this subject',teachP:'Are you a teacher? Join Abayno and reach learners across the UAE and beyond.',apply:'Become a teacher'},
 ar:{home:'الرئيسية',pop:'الأكثر طلباً',popH:'ما يحجزه المتعلّمون الآن',popP:'أكثر المواد طلباً على أباينو هذا الشهر. اضغط على أي موضوع لترى ما ستتعلّمه وتجد معلّماً.',stages:'تعلّم لكل مراحل الحياة',stagesP:'من الحروف الأولى إلى المهارات المهنية، في أباينو معلّمون لكل عمر.',find:'ابحث عن معلّمين',ask:'اسألنا',learn:'ماذا ستتعلّم',who:'لمن هذا',subj:'مواد شائعة',how:'كيف يعمل',faq:'أسئلة شائعة',why:'لماذا التعلّم في أباينو',more:'استكشف المزيد',courses:'دورات على أباينو',noC:'دورات هذا الموضوع قادمة قريباً. وحتى ذلك الحين احجز درساً مباشراً مع معلّم.',open:'استكشف',safe:'آمن لكل الأعمار',safeP:'بيانات التواصل محجوبة في المحادثة، والمعلّمون تتم مراجعتهم، والدروس لا تُسجَّل.',f1:'معلّمون موثّقون',f2:'محادثة آمنة',f3:'عن بُعد أو حضورياً',levels:'كل المستويات من المبتدئ إلى المتقدّم',other:'مواضيع شائعة أخرى',otherS:'مراحل أخرى',view:'عرض',free:'مجاناً',allSubj:'كل المواد في هذا المجال',teach:'درّس هذه المادة',teachP:'هل أنت معلّم؟ انضم إلى أباينو وصل إلى متعلّمين في الإمارات وخارجها.',apply:'انضم كمعلّم'}};
function lang(){if(window.ABLANG)return window.ABLANG()==='ar'?'ar':'en';return document.documentElement.lang==='ar'?'ar':'en'}

/* ---------- shared blocks ---------- */
function hero(o){return '<section class="xp-hero" style="--c:'+o.c+'">'+img(o.img,o.t,'xp-hi')+'<div class="xp-hov"></div><div class="xp-hc"><nav class="xp-bc"><a href="#home">'+o.T.home+'</a> › '+(o.parent?'<a href="'+o.parent[0]+'">'+E(o.parent[1])+'</a> › ':'')+'<span>'+E(o.t)+'</span></nav><span class="xp-eb">'+E(o.eb)+'</span><h1>'+E(o.h)+'</h1><p>'+E(o.p)+'</p><div class="xp-cta"><button class="btn" data-xfind=\''+E(JSON.stringify(o.f))+'\'>'+I('search',18)+' '+E(o.cta||o.T.find)+'</button><button class="btn o w" data-xask>'+o.T.ask+'</button></div></div></section>'+
 '<div class="xp-facts"><span>'+I('shield',18)+o.T.f1+'</span><span>'+I('chat',18)+o.T.f2+'</span><span>'+I('globe',18)+o.T.f3+'</span></div>'}
function chips(list,T){return '<div class="xp-chips">'+list.map(function(s){return '<button class="xp-chip" data-xfind=\''+E(JSON.stringify({q:s}))+'\'>'+E(s)+'</button>'}).join('')+'</div>'}
function cards3(b){return '<div class="xp-ben">'+b.map(function(x){return '<div class="xp-card">'+'<span class="xp-ic">'+I(x[0],22)+'</span><h3>'+E(x[1])+'</h3><p>'+E(x[2])+'</p></div>'}).join('')+'</div>'}
function gallery(list,alt){return '<div class="xp-gal">'+list.map(function(n){return '<figure>'+img(n,alt)+'</figure>'}).join('')+'</div>'}
function steps(s){return '<ol class="xp-steps">'+s.map(function(x,i){return '<li><b>'+(i+1)+'</b><div><h4>'+E(x[0])+'</h4><p>'+E(x[1])+'</p></div></li>'}).join('')+'</ol>'}
function faq(q,T){return '<section class="xp-sec"><h2>'+T.faq+'</h2><div class="xp-faq">'+q.map(function(x,i){return '<details'+(i?'':' open')+'><summary>'+E(x[0])+'</summary><p>'+E(x[1])+'</p></details>'}).join('')+'</div></section>'}
function safe(T){return '<section class="xp-safe">'+I('shield',28)+'<div><h3>'+T.safe+'</h3><p>'+T.safeP+'</p></div><a class="btn o s" href="#children">'+(lang()==='ar'?'اعرف المزيد':'Learn more')+'</a></section>'}
function band(f,T,label){return '<section class="xp-band"><h2>'+E(label)+'</h2><button class="btn w" data-xfind=\''+E(JSON.stringify(f))+'\'>'+T.find+' '+I('arrow',16)+'</button></section>'}
function courses(q,T){return '<section class="xp-sec"><h2>'+T.courses+'</h2><div class="xp-courses" data-xcourses="'+E(q)+'"><div class="xp-skel"></div><div class="xp-skel"></div><div class="xp-skel"></div></div></section>'}
function tcard(t,l){return '<a class="xp-tc" href="'+P('topic-'+t[0])+'" style="--c:'+t[3]+'">'+img(t[2],l==='ar'?t[5]:t[4])+'<span class="xp-tcb"><b>'+E(l==='ar'?t[5]:t[4])+'</b><small>'+E(l==='ar'?t[7]:t[6])+'</small><em>'+TXT[l].open+' '+I('arrow',14)+'</em></span></a>'}
function scard(k,l){var s=ST[k],x=s[l];return '<a class="xp-sc" href="'+P('stage-'+k)+'" style="--c:'+s.c+'">'+img(s.img,x.t)+'<span class="xp-scb"><b>'+E(x.t)+'</b><small>'+E(x.a)+'</small><em>'+TXT[l].open+' '+I('arrow',14)+'</em></span></a>'}

/* ---------- pages ---------- */
function popular(){var l=lang(),T=TXT[l];
 return '<div class="xp">'+'<section class="xp-top"><nav class="xp-bc"><a href="#home">'+T.home+'</a> › <span>'+T.pop+'</span></nav><span class="xp-eb">'+I('flame',16)+' '+T.pop+'</span><h1>'+T.popH+'</h1><p>'+T.popP+'</p></section>'+
 '<div class="xp-tgrid">'+TP.map(function(t){return tcard(t,l)}).join('')+'</div>'+courses('',T)+
 '<section class="xp-sec"><h2>'+T.stages+'</h2><div class="xp-sgrid">'+STO.map(function(k){return scard(k,l)}).join('')+'</div></section>'+cities(l)+'</div>'}
function cities(l){return '<section class="xp-sec"><h2>'+(l==='ar'?'مدرّسون في مدينتك':'Tutors near you')+'</h2><div class="xp-sgrid">'+CTO.map(function(o){return ccard(o,l)}).join('')+'</div></section>'}
function topic(id){var l=lang(),T=TXT[l],t=TPI[id];if(!t)return popular();
 var name=l==='ar'?t[5]:t[4];
 var who=l==='ar'?['الأطفال والمراهقون والكبار حسب المعلّم','من المبتدئ إلى المتقدّم','دروس فردية عن بُعد أو حضورياً']:['Kids, teens and adults, depending on the teacher','Beginner to advanced levels','One-to-one, online or in person'];
 var others=TP.filter(function(x){return x[0]!==id}).slice(0,6);
 return '<div class="xp">'+hero({c:t[3],img:t[2],t:name,eb:T.pop,h:name,p:l==='ar'?t[7]:t[6],f:{q:t[1]},T:T,parent:[P('popular'),T.pop]})+
 '<section class="xp-sec xp-two"><div><h2>'+T.learn+'</h2><ul class="xp-list">'+(l==='ar'?t[9]:t[8]).map(function(x){return '<li>'+I('check',18)+E(x)+'</li>'}).join('')+'</ul></div><div><h2>'+T.who+'</h2><ul class="xp-list">'+who.map(function(x){return '<li>'+I('users',18)+E(x)+'</li>'}).join('')+'</ul></div></section>'+
 '<section class="xp-sec"><h2>'+T.how+'</h2>'+steps(ST.adults[l].s)+'</section>'+
 courses(t[1],T)+safe(T)+
 '<section class="xp-sec"><h2>'+T.other+'</h2><div class="xp-tgrid sm">'+others.map(function(x){return tcard(x,l)}).join('')+'</div></section>'+
 cities(l)+band({q:t[1]},T,name)+'</div>'}
function stages(){var l=lang(),T=TXT[l];
 return '<div class="xp"><section class="xp-top"><nav class="xp-bc"><a href="#home">'+T.home+'</a> › <span>'+T.stages+'</span></nav><h1>'+T.stages+'</h1><p>'+T.stagesP+'</p></section><div class="xp-sgrid big">'+STO.map(function(k){return scard(k,l)}).join('')+'</div>'+safe(T)+cities(l)+'</div>'}
function stage(k){var l=lang(),T=TXT[l],s=ST[k];if(!s)return stages();var x=s[l];
 return '<div class="xp">'+hero({c:s.c,img:s.img,t:x.t,eb:x.a,h:x.h,p:x.p,f:{age:k},T:T,cta:x.cta,parent:[P('stages'),T.stages]})+
 '<section class="xp-sec"><h2>'+T.why+'</h2>'+cards3(x.b)+'</section>'+
 gallery(s.gal,x.t)+
 '<section class="xp-sec"><h2>'+T.subj+'</h2>'+chips(s.sub,T)+'</section>'+
 '<section class="xp-sec"><h2>'+T.how+'</h2>'+steps(x.s)+'</section>'+
 courses('',T)+(k==='kids'||k==='teens'?safe(T):'')+faq(x.q,T)+
 '<section class="xp-sec"><h2>'+T.otherS+'</h2><div class="xp-sgrid">'+STO.filter(function(o){return o!==k}).map(function(o){return scard(o,l)}).join('')+'</div></section>'+
 band({age:k},T,x.h)+'</div>'}
function learn(id){var l=lang(),T=TXT[l],S=(U.SUBJ||[]);var s=null;S.forEach(function(x){if(slug(x[0])===id)s=x});if(!s)return popular();
 var name=l==='ar'?s[6]:s[0],pic=SIMG[s[0]]||'teacher-man-glasses';var rel=TP.filter(function(t){return s[3].indexOf(t[1])>=0||t[1]===s[0]}).slice(0,6);
 var b=l==='ar'?[['users','معلّمون متخصصون','ابحث حسب المستوى واللغة والسعر.'],['target','خطة تناسبك','حدّد هدفك وسيبني المعلّم خطة الدروس.'],['shield','بأمان','محادثة آمنة ودروس داخل أباينو.']]:[['users','Specialist teachers','Search by level, language and price.'],['target','A plan for you','Share your goal and your teacher builds the lessons around it.'],['shield','Safe and simple','Safe chat and lessons inside Abayno.']];
 return '<div class="xp">'+hero({c:s[2],img:pic,t:name,eb:l==='ar'?s[5]:s[4],h:name,p:(l==='ar'?'تعلّم '+name+' مع معلّمين موثّقين، لكل الأعمار والمستويات.':'Learn '+s[0]+' with verified teachers, for every age and level.'),f:{q:s[0]},T:T,parent:['#subjects',l==='ar'?'المواد':'Subjects']})+
 '<section class="xp-sec"><h2>'+T.allSubj+'</h2>'+chips(s[3],T)+'</section>'+
 '<section class="xp-sec"><h2>'+T.why+'</h2>'+cards3(b)+'</section>'+
 (rel.length?'<section class="xp-sec"><h2>'+T.pop+'</h2><div class="xp-tgrid sm">'+rel.map(function(t){return tcard(t,l)}).join('')+'</div></section>':'')+
 courses(s[0],T)+
 '<section class="xp-sec"><h2>'+T.stages+'</h2><div class="xp-sgrid">'+STO.map(function(k){return scard(k,l)}).join('')+'</div></section>'+
 '<section class="xp-teach">'+img('teacher-woman-headset',T.teach)+'<div><h2>'+T.teach+'</h2><p>'+T.teachP+'</p><a class="btn" href="#signup-teacher">'+T.apply+'</a></div></section>'+
 band({q:s[0]},T,name)+'</div>'}


/* ---------- city / region pages ---------- */
var CT={
dubai:{img:'adult-woman-blazer',gal:['teacher-whiteboard','kid-girl-tablet','uni-man-glasses'],c:'#6A4CF0',
 en:{t:'Tutors in Dubai',h:'Find the best tutors in Dubai',p:'Private tutors and teachers across Dubai, from Dubai Marina, JLT and Downtown to Al Barsha, Mirdif and Dubai Silicon Oasis. Book online lessons or meet in person, for kids, teens, university students and adults.',
  b:[['shield','Verified Dubai teachers','Every teacher is reviewed by our team before they appear on Abayno.'],['globe','Online or at home','Learn online in the Abayno classroom or choose in-person lessons near you.'],['book','Every curriculum','British, American, IB, Indian (CBSE) and UAE Ministry curricula, plus IELTS, SAT and EmSAT.']],
  w:'Popular in Dubai',q:[['How much does a private tutor cost in Dubai?','Each teacher sets their own price, shown in AED on their profile, so you can compare before you book.'],['Can my child have lessons at home in Dubai?','Yes. Filter by "In person" to see teachers who offer home or in-person lessons.'],['Do you have Arabic and Quran teachers in Dubai?','Yes, for children and adults, online or in person.']]},
 ar:{t:'مدرّسون في دبي',h:'أفضل المدرّسين الخصوصيين في دبي',p:'مدرّسون ومعلّمون خصوصيون في كل أنحاء دبي، من دبي مارينا وأبراج بحيرات جميرا ووسط المدينة إلى البرشاء ومردف وواحة دبي للسيليكون. احجز دروساً عن بُعد أو حضورياً للأطفال والمراهقين وطلاب الجامعات والكبار.',
  b:[['shield','معلّمون موثّقون في دبي','يراجع فريقنا كل معلّم قبل ظهوره على أباينو.'],['globe','عن بُعد أو في المنزل','تعلّم في فصل أباينو المباشر أو اختر دروساً حضورية قريبة منك.'],['book','كل المناهج','البريطاني والأمريكي وIB والهندي ومنهج وزارة التربية الإماراتية، إضافة إلى الآيلتس وSAT وإمسات.']],
  w:'الأكثر طلباً في دبي',q:[['كم تكلفة المدرّس الخصوصي في دبي؟','يحدّد كل معلّم سعره بالدرهم ويظهر في ملفه لتقارن قبل الحجز.'],['هل يمكن أن يأخذ طفلي دروساً في المنزل في دبي؟','نعم. اختر «حضوري» لرؤية المعلّمين الذين يقدّمون دروساً منزلية أو حضورية.'],['هل لديكم معلّمو عربية وقرآن في دبي؟','نعم، للأطفال والكبار، عن بُعد أو حضورياً.']]}},
'abu-dhabi':{img:'teacher-woman-headset',gal:['kid-boy-writing','teen-girl-pink','adult-man-writing'],c:'#0F8F6E',
 en:{t:'Tutors in Abu Dhabi',h:'Private tutors in Abu Dhabi',p:'Find trusted tutors in Abu Dhabi, Khalifa City, Al Reem Island, Yas, Mohammed Bin Zayed City and Al Ain. Online lessons and in-person teaching for every age and subject.',
  b:[['shield','Reviewed teachers','Safe, verified profiles with clear prices in AED.'],['target','Exam success','IGCSE, A-Level, IB, EmSAT, IELTS and university entrance preparation.'],['users','Family friendly','Parent accounts, spending limits and safe in-app chat.']],
  w:'Popular in Abu Dhabi',q:[['Do you have tutors in Al Ain?','Yes. Many teachers teach online across the UAE, and some offer in-person lessons in Al Ain.'],['Can I find EmSAT preparation?','Yes. Search for EmSAT and filter by your level.'],['Are lessons in Arabic available?','Yes. Filter by "Teacher speaks" to find Arabic-speaking teachers.']]},
 ar:{t:'مدرّسون في أبوظبي',h:'مدرّسون خصوصيون في أبوظبي',p:'اعثر على مدرّسين موثوقين في أبوظبي ومدينة خليفة وجزيرة الريم وياس ومدينة محمد بن زايد والعين. دروس عن بُعد وحضورية لكل الأعمار والمواد.',
  b:[['shield','معلّمون تمت مراجعتهم','ملفات آمنة وموثّقة بأسعار واضحة بالدرهم.'],['target','نجاح في الامتحانات','التحضير لـ IGCSE وA-Level وIB وإمسات والآيلتس والقبول الجامعي.'],['users','مناسب للعائلات','حسابات أولياء الأمور وحدود الإنفاق ومحادثة آمنة داخل التطبيق.']],
  w:'الأكثر طلباً في أبوظبي',q:[['هل لديكم مدرّسون في العين؟','نعم. كثير من المعلّمين يدرّسون عن بُعد في كل الإمارات، وبعضهم يقدّم دروساً حضورية في العين.'],['هل يوجد تحضير لإمسات؟','نعم. ابحث عن إمسات واختر مستواك.'],['هل تتوفر دروس باللغة العربية؟','نعم. استخدم فلتر «لغة المعلّم» لإيجاد معلّمين يتحدثون العربية.']]}},
sharjah:{img:'teacher-man-glasses',gal:['kid-boy-curly','uni-graduate','adult-woman-hijab'],c:'#D97706',
 en:{t:'Tutors in Sharjah',h:'Private tutors in Sharjah and the Northern Emirates',p:'Qualified tutors in Sharjah, Ajman, Ras Al Khaimah, Umm Al Quwain and Fujairah. Learn online from anywhere in the UAE, or find in-person teachers near you.',
  b:[['shield','Trusted teachers','Profiles reviewed before going live.'],['globe','Learn from anywhere','Live online lessons with video, whiteboard and chat.'],['heart','Fair prices','Compare prices in AED and book what fits your budget.']],
  w:'Popular in Sharjah',q:[['Do you cover Ajman and Ras Al Khaimah?','Yes. Online lessons work everywhere in the UAE, and some teachers offer in-person lessons in the Northern Emirates.'],['Can university students in Sharjah get help?','Yes, for maths, engineering, business modules and academic writing.'],['Is Abayno free to join?','Yes. Student and parent accounts are free.']]},
 ar:{t:'مدرّسون في الشارقة',h:'مدرّسون خصوصيون في الشارقة والإمارات الشمالية',p:'مدرّسون مؤهلون في الشارقة وعجمان ورأس الخيمة وأم القيوين والفجيرة. تعلّم عن بُعد من أي مكان في الإمارات أو اعثر على معلّمين حضوريين بالقرب منك.',
  b:[['shield','معلّمون موثوقون','تتم مراجعة الملفات قبل نشرها.'],['globe','تعلّم من أي مكان','دروس مباشرة بالفيديو والسبّورة والمحادثة.'],['heart','أسعار عادلة','قارن الأسعار بالدرهم واحجز ما يناسب ميزانيتك.']],
  w:'الأكثر طلباً في الشارقة',q:[['هل تغطّون عجمان ورأس الخيمة؟','نعم. الدروس عن بُعد متاحة في كل الإمارات، وبعض المعلّمين يقدّمون دروساً حضورية في الإمارات الشمالية.'],['هل يمكن لطلاب الجامعات في الشارقة الحصول على مساعدة؟','نعم، في الرياضيات والهندسة ومواد الأعمال والكتابة الأكاديمية.'],['هل التسجيل في أباينو مجاني؟','نعم. حسابات الطلاب وأولياء الأمور مجانية.']]}},
uae:{img:'hero-girl-headphones',gal:['tutor-man-laptop','learner-woman-tablet','teen-boy-headphones'],c:'#5B47E0',
 en:{t:'Online tutors in the UAE',h:'Online tutoring across the UAE',p:'Live one-to-one online lessons with verified teachers, wherever you live in the UAE. Video, screen sharing, a shared whiteboard and safe chat, with nothing recorded.',
  b:[['globe','All seven emirates','Dubai, Abu Dhabi, Sharjah, Ajman, RAK, UAQ and Fujairah.'],['clock','Your time zone','Book evenings, weekends or early mornings in UAE time.'],['shield','Safe for families','Parent controls and blocked contact details in chat.']],
  w:'Popular online subjects',q:[['How do online lessons work?','You join from Account > Bookings in the Abayno classroom, with video, whiteboard and chat. No extra app needed.'],['Can I pay in AED?','Prices are shown in AED. Card payments are being connected now.'],['Are lessons recorded?','No. Abayno does not record lessons.']]},
 ar:{t:'مدرّسون أونلاين في الإمارات',h:'دروس خصوصية أونلاين في كل الإمارات',p:'دروس فردية مباشرة عن بُعد مع معلّمين موثّقين أينما كنت في الإمارات. فيديو ومشاركة شاشة وسبّورة مشتركة ومحادثة آمنة، دون أي تسجيل.',
  b:[['globe','الإمارات السبع','دبي وأبوظبي والشارقة وعجمان ورأس الخيمة وأم القيوين والفجيرة.'],['clock','بتوقيتك','احجز في المساء أو عطلة نهاية الأسبوع أو الصباح الباكر بتوقيت الإمارات.'],['shield','آمن للعائلات','رقابة أولياء الأمور وحجب بيانات التواصل في المحادثة.']],
  w:'مواد شائعة أونلاين',q:[['كيف تعمل الدروس عن بُعد؟','تدخل من حسابي > الحجوزات إلى فصل أباينو بالفيديو والسبّورة والمحادثة، دون الحاجة لتطبيق إضافي.'],['هل يمكنني الدفع بالدرهم؟','الأسعار معروضة بالدرهم، والدفع بالبطاقة قيد الربط الآن.'],['هل تُسجَّل الدروس؟','لا، أباينو لا تسجّل الدروس.']]}},
gcc:{img:'pro-man-suit',gal:['adult-woman-laptop','uni-boy-purple','kid-girl-tablet'],c:'#1E3A8A',
 en:{t:'Online tutors in the GCC',h:'Online tutors for Saudi Arabia, Qatar, Kuwait, Bahrain and Oman',p:'Learn with verified teachers from anywhere in the Gulf. Live online lessons in English and Arabic for school subjects, exams, languages, Quran, coding and career skills.',
  b:[['globe','Across the Gulf','Riyadh, Jeddah, Doha, Kuwait City, Manama, Muscat and beyond.'],['book','Gulf curricula','Saudi, Qatari, Kuwaiti and international curricula, plus IELTS and SAT.'],['users','Arabic and English','Find teachers who teach in your language.']],
  w:'Popular across the GCC',q:[['Can I use Abayno from Saudi Arabia or Qatar?','Yes. Online lessons work across the GCC, with prices shown in AED and other currencies for reference.'],['Do you have teachers for the Saudi curriculum?','Search your subject and level, and message teachers safely before booking.'],['Can my children learn Arabic and Quran online?','Yes, through a parent account with full control.']]},
 ar:{t:'مدرّسون أونلاين في الخليج',h:'مدرّسون أونلاين للسعودية وقطر والكويت والبحرين وعُمان',p:'تعلّم مع معلّمين موثّقين من أي مكان في الخليج. دروس مباشرة عن بُعد بالعربية والإنجليزية للمواد الدراسية والامتحانات واللغات والقرآن والبرمجة والمهارات المهنية.',
  b:[['globe','في كل الخليج','الرياض وجدة والدوحة والكويت والمنامة ومسقط وغيرها.'],['book','مناهج الخليج','المناهج السعودية والقطرية والكويتية والدولية، إضافة إلى الآيلتس وSAT.'],['users','عربي وإنجليزي','اعثر على معلّمين يدرّسون بلغتك.']],
  w:'الأكثر طلباً في الخليج',q:[['هل يمكنني استخدام أباينو من السعودية أو قطر؟','نعم. الدروس عن بُعد متاحة في كل دول الخليج، والأسعار معروضة بالدرهم وعملات أخرى للاستئناس.'],['هل لديكم معلّمون للمنهج السعودي؟','ابحث عن مادتك ومستواك وراسل المعلّمين بأمان قبل الحجز.'],['هل يمكن لأطفالي تعلّم العربية والقرآن عن بُعد؟','نعم، عبر حساب وليّ الأمر مع تحكّم كامل.']]}}};
var CTO=['dubai','abu-dhabi','sharjah','uae','gcc'];
function ccard(k,l){var c=CT[k],x=c[l];return '<a class="xp-sc" href="'+P('city-'+k)+'" style="--c:'+c.c+'">'+img(c.img,x.t)+'<span class="xp-scb"><b>'+E(x.t)+'</b><em>'+TXT[l].open+' '+I('arrow',14)+'</em></span></a>'}
function city(k){var l=lang(),T=TXT[l],c=CT[k];if(!c)return popular();var x=c[l];
 var tops=['ielts','maths-for-exams','arabic-for-kids','quran-and-tajweed','python-for-teens','business-english'].map(function(i){return TPI[i]});
 return '<div class="xp">'+hero({c:c.c,img:c.img,t:x.t,eb:l==='ar'?'الإمارات والخليج':'UAE and GCC',h:x.h,p:x.p,f:{},T:T})+
 '<section class="xp-sec"><h2>'+T.why+'</h2>'+cards3(x.b)+'</section>'+gallery(c.gal,x.t)+
 '<section class="xp-sec"><h2>'+E(x.w)+'</h2><div class="xp-tgrid sm">'+tops.map(function(t){return tcard(t,l)}).join('')+'</div></section>'+
 '<section class="xp-sec"><h2>'+T.stages+'</h2><div class="xp-sgrid">'+STO.map(function(o){return scard(o,l)}).join('')+'</div></section>'+
 '<section class="xp-sec"><h2>'+T.how+'</h2>'+steps(ST.adults[l].s)+'</section>'+safe(T)+faq(x.q,T)+
 '<section class="xp-sec"><h2>'+(l==='ar'?'مدن ومناطق أخرى':'Other cities and regions')+'</h2><div class="xp-sgrid">'+CTO.filter(function(o){return o!==k}).map(function(o){return ccard(o,l)}).join('')+'</div></section>'+
 band({},T,x.h)+'</div>'}

/* live courses */
function fillCourses(){var c=U.cli&&U.cli();document.querySelectorAll('[data-xcourses]').forEach(function(box){if(box.dataset.done)return;box.dataset.done=1;var q=box.dataset.xcourses,l=lang(),T=TXT[l];
 if(!c){box.innerHTML='<p class="mut">'+T.noC+'</p>';return}
 var r=c.from('course_cards').select('*').eq('status','published').limit(6);if(q)r=r.or('title.ilike.%'+q.replace(/[%,()]/g,'')+'%,subject.ilike.%'+q.replace(/[%,()]/g,'')+'%');
 r.then(function(res){var d=res.data||[];if(res.error&&q){return c.from('course_cards').select('*').eq('status','published').ilike('title','%'+q+'%').limit(6).then(function(r2){draw(r2.data||[])})}draw(d)});
 function draw(d){box.innerHTML=d.length?d.map(function(x){return '<a class="xp-cc" href="#course-'+x.id+'">'+(x.cover_url?'<img src="'+E(x.cover_url)+'" alt="" loading="lazy">':'<span class="xp-ccp">'+I('book',26)+'</span>')+'<b>'+E(x.title)+'</b><small>'+E(x.teacher_name||'')+'</small><em>'+(+x.price?'AED '+(+x.price):T.free)+'</em></a>'}).join(''):'<p class="mut">'+T.noC+'</p>'}})}

/* clicks */
document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;
 var f=t.closest('[data-xfind]');if(f){e.preventDefault();var o={};try{o=JSON.parse(f.dataset.xfind)}catch(_){}if(window.abFind)window.abFind(o);else location.hash='#find';return}
 if(t.closest('[data-xask]')){var hb=document.querySelector('.ab-help');if(hb)hb.click();else location.hash='#safety';return}
});
var TICKQ=['IELTS','Arabic','Python','Quran recitation','Mathematics','Piano','French','Business English','Chess','SAT','Public speaking','Graphic design'];

window.ABX={page:function(kind,id){sync();var h=kind==='popular'?popular():kind==='stages'?stages():kind==='topic'?topic(id):kind==='stage'?stage(id):kind==='city'?city(id):learn(id);setTimeout(function(){fillCourses();scrollTo(0,0)},30);return h}};
})();
