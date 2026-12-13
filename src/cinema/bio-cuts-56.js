import {svg, label} from '../labs/kit.js';
import {drawMolecularScene} from '../labs/bio56-molecular-svg.js';

// One row per paragraph of the course. Fractions refer to positions inside
// that lab's animation; they are never estimates of biological elapsed time.
const shot = (label,state={},from=0,to=1) => ({state,label,from,to});
const scene = (label,cinemaMode,state={}) => shot(label,{...state,cinemaMode});
const level = (n,title) => shot(title,{view:'levels',level:n});
const codon = (label,message,index) => shot(label,{message,index,codon:message.slice(3*index,3*index+3)});
const a='AUGUUUCCCUAA', b='AUGGCUAAAUAG', c='AUGUGGGGUUGA';
const story = {
  '5-1': [
    [scene('الغلاف في السلالتين','capsule')],
    [scene('ما الذي تغيّر؟','trait')],
    [scene('دليل أفري','evidence')],
    [shot('هيرشي وتشيس • وسم DNA',{experiment:'phage',marker:'P'}),shot('وسم الغلاف البروتيني',{experiment:'phage',marker:'S'})]
  ],
  '5-2': [
    [shot('مكوّنات النيوكليوتيدة',{flat:true,bonds:false,components:true,focus:'unit'})],
    [shot('روابط داخل الشريط',{flat:true,bonds:false,components:false,focus:'backbone'})],
    [shot('رابطتان بين A وT',{flat:true,seq:'AAAAATTTTT',focus:'at'}),shot('ثلاث روابط بين G وC',{flat:true,seq:'GGGCCCATAT',focus:'gc'})],
    [shot('اتجاهان متعاكسان',{flat:true,focus:'ends'}),shot('لولب مزدوج',{flat:false})]
  ],
  '5-3': [
    [shot('انفتاح الشوكة وظهور البادئ',{},0,.21)],
    [shot('نمو الشريط عند 3′',{},.21,.55)],
    [shot('قطع أوكازاكي',{},.55,.974),shot('وصل الأجزاء',{},.974,1)],
    [shot('شريط قديم وشريط جديد',{},.981,1),scene('مقارنة مواقع البدء','origins')]
  ],
  '5-4': [
    [shot('تحديد موضع الخلل وإزالته',{index:3},0,.499)],
    [shot('ملء الفجوة وغلقها',{index:3},.5,1)],
    [shot('تصوّر غياب المرجع',{index:5,show:false},.25,.499),shot('قيمة الشريط المكمّل',{index:5,show:true},.25,1)]
  ],
  '5-5': [
    [shot('DNA دائري وبلازميدات',{view:'bacteria'}),shot('DNA خطي داخل النواة',{view:'nucleus'})],
    [level(0,'قبل التغليف'),level(1,'DNA والهستونات')],
    [level(2,'تراصّ النيوكليوسومات'),level(3,'تكثّف الكروماتين'),level(4,'كروماتيد واحد')],
    [level(2,'فك بعض مستويات التنظيم'),level(0,'القواعد باقية عند فك التكثيف')]
  ],
  '5-6': [
    [shot('جين يشفّر بروتينًا',{region:'gene'}),shot('جين RNA ناقل',{region:'trna'})],
    [shot('تكرار جينات rRNA',{region:'rrna'})],
    [shot('مناطق غير مشفّرة',{region:'noncoding'}),shot('المحفّز وبدء النسخ',{region:'promoter'})],
    [scene('مقارنة كمية DNA','size')]
  ],
  '5-7': [
    [shot('استبدال قاعدة',{kind:'substitute',base:'A'}),shot('حذف قاعدة',{kind:'delete'}),shot('إضافة قاعدة',{kind:'insert',base:'T'})],
    [scene('اختلاف عدد الصبغيات','number'),scene('تضاعف المجموعة كلها','ploidy')],
    [shot('انقلاب مقطع',{level:'chromosome',chrom:'inversion'}),shot('فقد مقطع',{level:'chromosome',chrom:'deletion'}),shot('تكرار مقطع',{level:'chromosome',chrom:'duplication'}),scene('تبادل بين صبغيين','exchange')],
    [scene('انتقال التغير عبر مشيج','gamete'),scene('تغير في خلية جسمية','somatic'),shot('حفظ الصفة بالتكاثر الخضري',{level:'inheritance',path:'branch'})],
    [shot('أثر التغير يتوقف على موقعه',{kind:'substitute',index:5,base:'T'})]
  ],
  '6-1': [
    [shot('بنية البروتين ووظيفته',{units:10,fold:true,r:'R'})],
    [shot('الجليسين',{units:1,r:'H'}),shot('تغيّر المجموعة الجانبية',{units:1,r:'CH₃'})],
    [shot('وحدتان ورابطة ببتيدية',{units:2,r:'R'}),shot('سلسلة من ثماني وحدات',{units:8,r:'R'}),shot('الطي وثبات الترتيب',{units:8,r:'R',fold:true})]
  ],
  '6-2': [
    [shot('اليوراسيل في شريط RNA',{kind:'mRNA',details:false,focus:'uracil'}),shot('ازدواج داخلي',{kind:'tRNA',details:false,focus:'loops'})],
    [shot('رسالة وذيل عديد الأدينين',{kind:'mRNA',details:true,focus:'message'})],
    [shot('وحدتا الريبوسوم',{kind:'rRNA',details:true})],
    [shot('طرف حمل الحمض الأميني',{kind:'tRNA',details:true,focus:'cargo'}),shot('مضاد الكودون',{kind:'tRNA',details:true,focus:'anti'})]
  ],
  '6-3': [
    [shot('الشريط القالب',{cell:'euk'},0,.23)],
    [shot('نمو رسالة RNA',{cell:'euk'},.23,1)],
    [shot('أوليات النواة',{cell:'pro',template:'TACCGAAAATTTATT'}),shot('حقيقيات النواة',{cell:'euk',template:'TACCGAAAATTTATT'})]
  ],
  '6-4': [
    [codon('الفينيل ألانين',a,1),codon('كودون مرادف لنفس الحمض','AUGUUCCCCUAA',1)],
    [codon('البدء بالميثيونين',a,0),codon('وقف القراءة',a,3),codon('وقف القراءة',b,3),codon('وقف القراءة',c,3)],
    [codon('الكودون الأول',a,0),codon('الكودون الثاني',a,1),codon('الكودون الثالث',a,2)],
    [codon('دلالة الكودون في جدول الشفرة',b,2)]
  ],
  // Three amino acids + a stop. Frame 0.25 admits the second carrier,
  // 1/3 transfers the chain and 5/12 starts translocation.
  '6-5': [
    [shot('البدء في الموقع P',{message:a},0,.2499)],
    [shot('دخول الناقل إلى A',{message:a},.25,.3333),shot('انتقال السلسلة',{message:a},1/3,.4166)],
    [shot('إخلاء الموقع A',{message:a},5/12,.4999),shot('الدورة التالية',{message:a},.5,.7499)],
    [shot('عامل الإطلاق',{message:a},.75,1),shot('سلاسل مستقلة على رسالة واحدة',{message:a,view:'poly'})]
  ],
  '6-6': [
    [scene('الشريطان وروابطهما','pair',{sample:'complete',type:'DNA'})],
    [scene('تكامل تام','pair',{sample:'complete'}),scene('تكامل جزئي','pair',{sample:'partial'})],
    [scene('معنى إشارة المجس','probe',{sample:'complete',type:'RNA'}),scene('غياب التوافق','probe',{sample:'none',type:'RNA'})],
    [scene('التشابه وحدود الاستدلال','similarity')]
  ],
  '6-7': [
    [scene('التمييز الجزيئي','recognition')],
    [scene('تماثل التتابع واتجاه القراءة','symmetry')],
    [scene('أدوار مختلفة','roles')],
    [scene('نسخ قطعة من المعلومات','copies')]
  ],
  '6-8': [
    [scene('دلالة الرسالة','transcript')],
    [scene('النسخ العكسي والترجمة','reverse')],
    [scene('فكرة التضخيم','amplification')]
  ],
  '6-9': [
    [shot('الأنسولين',{use:'insulin'}),shot('الإنترفيرون',{use:'interferon'})],
    [shot('أمثلة نباتية وحدودها',{use:'plant',check:'limit'})],
    [shot('تعبير عن صفة محددة',{use:'fly'}),shot('مستضد بروتيني',{use:'antigen'})],
    [shot('أهمية التحقق من الأمان',{use:'insulin',check:'limit'})]
  ],
  '6-10': [
    [shot('خريطة الجينوم البشري',{chromosome:7,layer:'sequence'})],
    [shot('من الموضع إلى الوظيفة',{chromosome:7,layer:'function'})],
    [shot('حدود الاستفادة من الخريطة',{chromosome:7,layer:'application'})]
  ]
};

export function cuts(lesson){
  const rows=story[lesson.id];
  if(!rows || rows.length!==lesson.explanation.length) throw new Error('راجع تسلسل شرح الدرس '+lesson.id);
  return rows.map(row=>row.map(item=>({...item,state:{...item.state}})));
}

// Historical evidence and biotechnology here focus on interpreting evidence,
// not experimental procedures. Other rows reuse the verified lesson text.
const paragraphs={
  '5-1':[
    'قارن جريفيث بين سلالتين من بكتيريا الالتهاب الرئوي. تحيط بالسلالة S محفظة وترتبط في الدراسة بمرض مميت في الفئران. تفتقر السلالة R إلى المحفظة، ولم يظهر معها الأثر نفسه. ولم تفسر الخلايا الميتة بمفردها النتيجة.',
    'كان ظهور سلالة حية ذات محفظة في الدراسة دليلًا على اكتساب خلايا R معلومة وراثية جديدة. تسمى الظاهرة التحول البكتيري. واستبعدت المقارنات تفسير النتيجة بعودة الخلايا الميتة إلى الحياة.',
    'دلّ بحث أفري وزملائه على أن فقد سلامة DNA رافقه فقد القدرة على التحول. ولم ترتبط النتيجة بسلامة البروتين أو RNA بالطريقة نفسها. هكذا تميّز اكتشاف التحول عن تحديد المادة المسؤولة عنه.',
    'ميّز هيرشي وتشيس بين مادتين في الفاج. دل وسم الفوسفور على دخول DNA إلى البكتيريا وارتباطه بالنسخ الجديدة. وظل معظم وسم الكبريت مع الغلاف البروتيني خارجها. دعمت المقارنة دور DNA الوراثي في هذا الفاج، بينما تحمل بعض الفيروسات مادتها الوراثية في RNA.'
  ],
  '5-2':[
    'في الخلايا الجسدية المتماثلة عند المرحلة نفسها تثبت كمية DNA، وتنخفض إلى النصف في الأمشاج. تتكون النيوكليوتيدة من سكر ديوكسي ريبوز خماسي وفوسفات وقاعدة نيتروجينية. A وG بيورينان ثنائيا الحلقة، وT وC بيريميدينان أحاديا الحلقة. ترتبط القاعدة بالكربون 1′ والفوسفات بالكربون 5′ من السكر.',null,
    'بيّنت علاقات تشارجاف أن A وT متساويان في DNA المزدوج، وكذلك G وC. تربط A وT رابطتان هيدروجينيتان، وتربط G وC ثلاث. اقتران بيورين ببيريميدين يحافظ على انتظام القطر، ولا يلزم تساوي A وG.',
    'أسهمت أدلة فرانكلين في تفسير البنية اللولبية. في نموذج واطسون وكريك يتجه أحد الشريطين من 5′ إلى 3′ والآخر من 3′ إلى 5′ عند النظر إليهما في اتجاه واحد. القواعد للداخل والسكر والفوسفات للخارج. يمكن لكل شريط أن يعمل قالبًا بعد انفصالهما.'
  ],
  '5-5':[null,null,null,
    'في مثال الكتاب يتسع حيز نووي دقيق لنحو مترين من DNA موزع على 46 صبغيًا في خلية بشرية جسدية. تقلل النيوكليوسومات الطول الظاهري نحو عشر مرات ويصل التقاصر مع التكثيف إلى نحو مئة ألف مرة. تبقى القواعد محفوظة، ويسمح فك التكثيف الموضعي بوصول إنزيمات النسخ.'
  ],
  '6-6':[
    'تقوم فكرة التهجين على تكامل قواعد شريطين. توجد الروابط الهيدروجينية بين القواعد، بينما يتماسك عمود كل شريط بروابط تساهمية. يمكن أن يتكون الهجين من شريطي DNA أو من DNA وRNA.',
    'تختلف قوة ارتباط الشريطين باختلاف مدى التكامل بين قواعدهما. يزداد الثبات عمومًا مع زيادة التطابق المكمل في أمثلة متماثلة الظروف. يوضح الرسم علاقة نوعية، ولا يحسب درجة حرارة أو قوة مقاسة.',
    'المجس شريط معلوم يمكن تمييزه بعلامة. تمثل الإشارة في الرسم وجود منطقة مكملة له في العينة، ولا تصف بقية الجينوم. استُخدم الوسم المشع تاريخيًا، أما التوهج هنا فرمزي.',
    'تشابه المناطق المتناظرة في DNA يعطي قرينة على قرابة الأنواع تطوريًا. فالتشابه في جزء واحد لا يكفي بمفرده لإثبات كل تفاصيل النسب أو لتحديد هوية فرد.'
  ],
  '6-7':[
    'ترتبط إنزيمات القصر بالدفاع البكتيري. تتميز بنوعية تعرفها على مناطق من DNA، وتساعد علامات الميثيل في تمييز بعض المواقع في المادة الوراثية للبكتيريا. لا تتعرف الإنزيمات المختلفة بالضرورة إلى المنطقة نفسها.',
    'يعني تماثل التتابع في مثال الكتاب أن القراءة من 5′ إلى 3′ على كل شريط تعطي الترتيب نفسه. ولأن الاتجاهين متعاكسان، تبدأ القراءتان من جانبين مختلفين. يرمز الشكل للأجزاء المتقابلة بالألوان.',
    'يحمل الجين المعلومة الوراثية، والناقل مثل البلازميد أو الفاج يحمل قطعة من هذه المادة. يشير DNA معاد الاتحاد إلى جزيء يجمع مادة وراثية من مصدرين. تكامل القواعد يفسّر التجاذب بين الأطراف، ويختص إنزيم الربط باتصال العمود.',
    'المقصود باستنساخ قطعة DNA وجود نسخ عديدة من تتابع محدد. احتفاظ كل نسخة بالمعلومة نفسها هو أساس الفكرة. يختلف ذلك عن استنساخ كائن كامل، وعن التعبير الجيني الذي قد ينتج بروتينًا.'
  ],
  '6-8':[
    'وجود رسالة mRNA مرتبطة بجين يعني أن هذا الجين نُسخ في الخلية. تختلف الرسائل بين الخلايا المتخصصة بحسب نشاط الجينات. من أمثلة الكتاب الرسالة الخاصة بالأنسولين في الخلايا المنتجة له.',
    'في النسخ المعتاد يحمل RNA معلومة من DNA. وفي النسخ العكسي يكون RNA مصدر المعلومة وDNA ناتجًا مكملًا. يرتبط هذا الاتجاه بإنزيم النسخ العكسي، ويوجد في بعض الفيروسات. أما الترجمة فناتجها سلسلة من الأحماض الأمينية.',
    'PCR اسم لتقنية تضخيم تتابع من DNA. ترتبط الفكرة بتكامل القواعد وبعمل بوليمريز قادر على تحمّل الحرارة. تعبر زيادة عدد النسخ عن تضخيم لمادة وراثية محددة. يوضح الرسم النتيجة نوعيًا ولا يتنبأ بالمردود الفعلي.'
  ],
  '6-9':[
    'من الأمثلة التاريخية إنتاج الأنسولين البشري اعتمادًا على DNA معاد الاتحاد واعتماده تجاريًا عام 1982. ومن الأمثلة أيضًا الإنترفيرون، وهو بروتين يسهم في حماية الخلايا المجاورة للخلية المصابة من الفيروسات.',
    'تتناول التطبيقات النباتية صفات مثل مقاومة بعض الأمراض أو المبيدات. ويعرض الكتاب الاستفادة من تثبيت النيتروجين كهدف بحثي. يهمنا هنا التمييز بين ما تحقق في مثال محدد وما يزال قيد البحث.',
    'من الأمثلة البحثية صفة لون عين الذبابة وهرمون النمو في الفئران. ومن التطبيقات المناعية إنتاج مستضدات بروتينية تدخل في إعداد بعض اللقاحات. يشترك ذلك في التعبير عن معلومة محددة دون انتقال كل صفات الكائن المانح.',
    'تعتمد فكرة العلاج الجيني على معالجة خلل وراثي من خلال معلومة جينية سليمة. فهم هذا المبدأ يختلف عن إثبات الأمان أو الفاعلية في حالة بعينها. يلفت الكتاب إلى مسؤولية الباحثين تجاه المخاطر وسوء الاستخدام.'
  ]
};

export function filmParagraph(lesson,index){
  return paragraphs[lesson.id]?.[index] ?? lesson.explanation[index].text;
}

const checks={
  '5-1':['ما الذي أضافه أفري إلى استنتاج جريفيث؟','أثبت جريفيث ظاهرة التحول. وربط أفري وزملاؤه القدرة على التحول بسلامة DNA، فحددوا المادة المسؤولة عنه.'],
  '5-2':['في DNA مزدوج يمثّل A نسبة 30٪ من القواعد. ما نسبة G؟','تمثّل T أيضًا 30٪. يتبقى 40٪ موزعة بالتساوي بين G وC، فتكون نسبة G هي 20٪.'],
  '5-3':['هل ينعكس اتجاه البناء في قطع أوكازاكي؟','تنمو كل قطعة من 5′ إلى 3′ مثل الشريط القائد. تعاكس القالبين هو ما يجعل البناء متقطعًا على أحدهما.'],
  '5-4':['ما المرجع الذي يحدد القاعدة البديلة عند إصلاح عيب موضعي؟','يحدد الشريط السليم القاعدة المطلوبة بالتكامل. وبعد ملء الفجوة يُستكمل اتصال عمود الشريط بالربط.'],
  '5-5':['هل يقل عدد القواعد عندما يتكثف الكروماتين؟','يبقى عدد القواعد محفوظًا ويتغير تنظيم الجزيء في الفراغ. يقل الطول الظاهري وقد يصعب وصول الإنزيمات إلى منطقة شديدة التكثيف.'],
  '5-6':['هل كل جين يعطي سلسلة من الأحماض الأمينية؟','بعض الجينات يعطي RNA وظيفيًا مثل rRNA وtRNA. يؤدي كل منهما وظيفته دون ترجمة إلى بروتين.'],
  '5-7':['أيّ تغير يمس عدد الصبغيات وأيّهما يمس ترتيب مقطع منها، زيادة صبغي أم الانقلاب؟','زيادة صبغي تغير عددي. وفي الانقلاب تنعكس مواقع الجينات داخل المقطع دون أن يلزم تغير عدد الصبغيات.'],
  '6-1':['سلسلة خطية واحدة فيها ثمانية أحماض أمينية. كم رابطة ببتيدية تصلها؟','سبع روابط. كل وحدة بعد الأولى ترتبط بما يسبقها، ويقابل تكوّن الروابط السبع خروج سبعة جزيئات ماء.'],
  '6-2':['كيف يربط tRNA بين الشفرة والحمض الأميني؟','يُكمل مضاد الكودون ثلاثية على الرسالة، ويحمل الطرف 3′ الحمض الأميني الموافق.'],
  '6-3':['لماذا قد تبدأ الترجمة في أوليات النواة قبل اكتمال النسخ؟','لا يفصل غلاف نووي بين الرسالة الناشئة والريبوسومات، فيتاح للريبوسوم قراءة طرف الرسالة أثناء استمرار نسخها.'],
  '6-4':['لماذا يزيد عدد الكودونات المشفرة على عدد أنواع الأحماض الأمينية؟','للشفرة ترادف، فقد تحدد عدة كودونات الحمض نفسه. ومن 64 كودونًا توجد 61 مشفرة وثلاث إشارات وقف.'],
  '6-5':['ثلاثة ريبوسومات تقرأ رسالة واحدة. كم سلسلة تنمو؟','تنمو ثلاث سلاسل مستقلة. يقرأ كل ريبوسوم الرسالة من جهة 5′ نحو 3′ ويبني سلسلة تخصه.'],
  '6-6':['هل تعني إشارة المجس أن الجينومين متطابقان؟','الإشارة قرينة على وجود منطقة مكملة للمجس. لا تمتد دلالتها تلقائيًا إلى سائر مناطق الجينوم.'],
  '6-7':['ما الفرق بين استنساخ قطعة من DNA والتعبير عن جين؟','الاستنساخ يكثر نسخ القطعة نفسها. أما التعبير فينتج RNA وقد يتبعه إنتاج بروتين بحسب نوع الجين.'],
  '6-8':['ما الفرق بين ناتج النسخ العكسي وناتج الترجمة؟','ناتج النسخ العكسي DNA مكمل لمعلومة على RNA. أما الترجمة فتنتج سلسلة أحماض أمينية.'],
  '6-9':['هل يعني ظهور ناتج جيني محدد انتقال جميع صفات المانح؟','يدل الناتج على تعبير عن معلومة معينة. وتظل بقية صفات الخلية مرتبطة بمعلوماتها الأخرى وظروفها.'],
  '6-10':['هل معرفة موضع جين تكفي لإثبات دوره في صفة؟','يحدد الموضع جزءًا من الخريطة. إثبات الوظيفة يحتاج أدلة على الناتج وأثره وقد تشترك عوامل أخرى في الصفة.']
};

export function filmQuiz(lesson){
  const [a,b]=checks[lesson.id];
  return {a,b};
}

// Additional film-only illustrations. All coordinates are explanatory. Some
// evidence and inheritance topics have no matching view in the lab controls.
const ink='#1e4354',blue='#417eaa',rose='#b56b91',green='#398c80',amber='#d58b3a';
const count=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ease=(p,start=0,end=1)=>{const q=Math.min(1,Math.max(0,(p-start)/(end-start)));return q*q*(3-2*q);};
const text=(x,y,value,size=21,color=ink)=>label(x,y,value,size,'middle','style="fill:'+color+'"');
const path=(d,stroke,width=3,fill='none',extra='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const dot=(x,y,r,color,stroke='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const box=(x,y,w,h,r,fill,stroke='none',sw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const group=(body,x=0,y=0,opacity=1)=>'<g transform="translate('+x+' '+y+')" opacity="'+opacity+'">'+body+'</g>';
function frame(title,body,caption){
  const defs='<defs><linearGradient id="cin56-mist" x1="0" y1="0" x2=".95" y2="1"><stop stop-color="#e5f2ed"/><stop offset=".6" stop-color="#faf9ef"/><stop offset="1" stop-color="#e7efec"/></linearGradient><radialGradient id="cin56-glow"><stop stop-color="#e9c777" stop-opacity=".95"/><stop offset="1" stop-color="#f6d481" stop-opacity="0"/></radialGradient></defs>';
  return svg(defs+box(16,14,868,492,28,'url(#cin56-mist)')+text(450,63,title,25)+body+path('M126 429H774','#bbd1c8',1.5)+text(450,473,caption,20),title);
}
function cell(x,y,r,p,capsule=false){
  const wave=2*Math.sin(7*p);
  const granules=count(38,i=>{
    const t=2.4*i+.03*Math.sin(p*5+i),rr=.8*r*Math.sqrt(i/38);
    return dot(rr*Math.cos(t),rr*Math.sin(t),1.5+i%3,'#689f88');
  });
  const coil=count(2,i=>path('M-'+r*.47+' '+(wave+i*8)+'q'+r*.18+' '+(-r*.69)+' '+r*.32+' 0t'+r*.32+' 0t'+r*.32+' 0',i?blue:rose,3));
  const halo=capsule?dot(0,0,r+15,'#eaccde',rose,4)+dot(0,0,r+9,'none','#faeef6',5):'';
  return group(halo+dot(0,0,r,'url(#bio-cell)',green,4)+dot(0,0,r-6,'none','#86b4a7')+granules+coil,x,y);
}
function evidence(mode,p){
  if(mode==='evidence'){
    const options=['البروتين','RNA','DNA'];
    const body=count(3,i=>{
      const t=ease(p,.21*i,.21*i+.38),selected=i===2;
      const blob=selected?cell(0,0,53,p,true):cell(0,0,53,p,false);
      return group(text(0,-91,options[i],23)+blob+group(box(-117,78,234,43,21,selected?'#ecd8b7':'#d3e6e2')+text(0,106,selected?'ارتبط بظاهرة التحول':'لم يفسّر التحول',18),0,25, .18+.82*t),175+i*275,218);
    });
    return frame('أي جزيء فسّر التحول في دراسة أفري؟',body,'اختفاء القدرة على التحول ارتبط بفقد سلامة DNA');
  }
  const compare=mode==='capsule',q=ease(p,.15,.74);
  const body=cell(234,238,92,p)+cell(666,238,92,p,true)
    +text(234,390,compare?'R دون محفظة':'الصفة الأولى',22)+text(666,390,compare?'S ذات محفظة':'صفة موروثة جديدة',22)
    +group(dot(666,238,115+4*Math.sin(6*p),'none',amber,4)+path('M675 121L594 101H505',amber,2)+text(447,108,'محفظة',20),0,0,.21+.79*q);
  return frame(compare?'ما الفرق بين السلالتين؟':'التحول البكتيري في دراسة جريفيث',body,compare?'أحاطت المحفظة بخلايا السلالة S':'تغيّرت الصفة الوراثية في خلايا حية');
}
function origins(p){
  const q=ease(p),t=.24+q*2.59,x=237,y=251;
  const arc=(r,a,b,color)=>path('M'+(x+r*Math.sin(a))+' '+(y-r*Math.cos(a))+'A'+r+' '+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+(x+r*Math.sin(b))+' '+(y-r*Math.cos(b)),color,5);
  let body=dot(x,y,100,'none',blue,5)+arc(110,-t,t,amber)+arc(90,-t,t,amber)+dot(x,y-100,7,rose)+text(x,116,'DNA بكتيري دائري');
  body+=text(642,116,'DNA نووي خطي')+path('M435 252H842',blue,5);
  body+=count(3,i=>{
    const mx=505+i*136,w=6+q*58;
    return path('M'+(mx-w)+' 252q'+w+' -49 '+(2*w)+' 0q-'+w+' 49 -'+(2*w)+' 0',amber,4)+dot(mx,252,7,rose);
  });
  body+=text(x,401,'بداية واحدة')+text(640,401,'بدايات متعددة');
  return frame('مواضع بدء التضاعف',body,'النقاط الوردية مواضع بدء رمزية واللون الذهبي يوضح امتداد التضاعف');
}
function volume(p){
  const chromatin=(x,y,n)=>count(n,i=>{
    const cx=x+i%10*55,cy=y+Math.floor(i/10)*43,t=ease(p,0,.62);
    return group(path('M-18 -7Q-8 10 0 0T18 7',blue,4)+path('M-18 7Q-8 -10 0 0T18 -7',rose,4),cx,cy,n===1?1:.11+.89*ease(t,i/50,i/50+.38));
  });
  return frame('هل تدل كمية DNA وحدها على تعقيد الكائن؟',
    text(745,147,'خلية بشرية')+chromatin(118,142,1)+text(745,286,'خلية سلمندر')+chromatin(118,237,30)
    +text(450,400,'كل رمز يمثل وحدة مقارنة من كمية DNA',19),'نحو ثلاثين ضعفًا في مثال الكتاب دون زيادة مماثلة في إنتاج البروتين');
}
function chrom(x,y,h,color,p){
  const d='M-17 '+(-h)+'Q'+(-20+8*p)+' -29 0 0Q15 29 19 '+h+'M17 '+(-h)+'Q22 -31 0 0Q-19 29 -19 '+h;
  return group(path(d,color,15)+path(d,'#ffffff',3,'none','opacity=".4"')+dot(0,0,7,'#e2b364'),x,y);
}
function number(mode,p){
  const q=ease(p,.1,.8);
  if(mode==='ploidy'){
    const pair=(x,y,opacity=1)=>group(chrom(-45,0,46,blue,p)+chrom(45,0,30,rose,p),x,y,opacity);
    return frame('زيادة عدد المجموعات الصبغية',
      pair(245,177)+pair(245,308)+pair(529,177)+pair(529,308)+pair(704,177,.13+.87*q)+pair(704,308,.13+.87*q)+text(245,402,'2n',23)+text(618,402,'4n',23),
      'مثال رمزي فيه صبغيان مختلفان في المجموعة الواحدة');
  }
  return frame('تغيّر عدد الصبغيات في مثالي الكتاب',
    chrom(148,246,86,blue,p)+chrom(224,246,86,blue,p)+group(chrom(300,246,48,rose,p),0,0,.33+.67*q)
    +chrom(648,246,86,blue,p)+group(box(697,157,60,178,29,'none','#bb8e9a',2)+text(727,252,'0',23,rose),0,0,.33+.67*q)
    +text(224,393,'44 + XXY = 47',24)+text(689,393,'44 + X0 = 45',24),
    'تظهر الصبغيات الجنسية فقط في الرسم والصفر يعبّر عن غياب صبغي');
}
function exchange(p){
  const q=ease(p,.17,.81);
  const stick=(x,y,c,len)=>group(box(0,-21,len,42,16,c)+count(4,i=>box((i+1)*len/5,-19,8,38,2,'#ffffff66')),x,y);
  const body=stick(221,170,blue,257)+stick(278,329,rose,200)+stick(483+75*Math.sin(q*Math.PI),170+q*159,blue,178)
   +stick(483-75*Math.sin(q*Math.PI),329-q*159,rose,126)+text(450,398,'يرمز اللون إلى أصل المقطع',18);
  return frame('تبادل مقاطع بين صبغيين غير متماثلين',body,'يتغير موضع بعض الجينات دون أن تتغير بالضرورة أعداد الصبغيات');
}
function inheritance(mode,p){
  const reproductive=mode==='gamete';
  const nucleus=(x,y,r,mark)=>group(dot(0,0,r,'url(#bio-cell)',green,3)+dot(0,0,r*.51,'url(#bio-nucleus)')+(mark?dot(7,-7,7,'#fbd27b',amber):''),x,y);
  const q=ease(p,.25,.85);
  let body=nucleus(222,238,75,true)+path('M323 237H494M473 221L494 237L473 253',green,4)+text(222,378,reproductive?'مشيج يحمل تغيرًا':'خلية جسمية',21);
  body+=reproductive?nucleus(646,238,95,true):nucleus(633-50*q,238,45,true)+nucleus(633+50*q,238,45,true);
  body+=text(643,378,reproductive?'لاقحة قد ترث التغير':'نسل الخلية داخل الجسم',21)+group(dot(344+132*q,237,7,'#fbd27b',amber),0,0,1-q);
  return frame(reproductive?'مشيج مشارك في الإخصاب':'التغير الجسمي',body,reproductive?'قد ينتقل التغير إلى الأبناء عبر المشيج':'امتداد الأثر في نسيج الجسم لا يعني انتقاله إلى الأبناء جنسيًا');
}
// These native controls are static comparison plates. Guide the eye from the
// reference to the result instead of implying motion of a biological specimen.
function comparison(lesson,s,p){
  const t=lesson.lab.type;
  const trace=(x,y,w,h,q,stroke=amber)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="none" stroke="'+stroke+'" stroke-width="3" pathLength="1" stroke-dasharray="'+Math.max(.001,q)+' 1"/>';
  const q=ease(p,0,.82);let layer='';
  if(t==='rna-code'){
    const x=170+s.index*180;
    layer=trace(x-73,391,146,62,ease(p,0,.4))+trace(221,97,280,96,ease(p,.23,.65),green)
      +group(path('M660 174h'+(126*ease(p,.59,.92)),amber,4),0,0,ease(p,.52,.62));
  }
  if(t==='dna-repair'&&!s.show){
    layer=trace(180+75*s.index-24,295,48,80,ease(p,.25,.49));
  }
  if(t==='dna-packaging'){
    if(s.view==='bacteria')layer=trace(295,185,283,141,ease(p,0,.46))+trace(550,170,151,175,ease(p,.43,1),rose);
    else if(s.view==='nucleus')layer=group(dot(450+277*Math.cos(6.28*q),260+153*Math.sin(6.28*q),18,'none',amber,3));
    else if(s.level===1)layer=trace(90+150*4*q,190,110,147,1);
    else if(s.level===3)layer=trace(181,124,541,250,q);
    else if(s.level===4)layer=trace(360,113,189,277,q);
  }
  if(t==='dna-genome-map'&&['noncoding','promoter'].includes(s.region)){
    const x=s.region==='promoter'?100:314;
    layer=path('M'+x+' 232q0 83 '+((350-x)*q)+' '+(83*q),green,2,'none','stroke-dasharray="6 6" opacity="'+q+'"');
  }
  if(t==='dna-mutations'&&s.level==='chromosome'){
    const x=168;layer=trace(x,139,228,76,ease(p,0,.44));
    if(s.chrom==='deletion')layer+=group(path('M166 308v86',rose,5),0,0,ease(p,.44,.95));
    else layer+=trace(x,314,s.chrom==='inversion'?228:458,76,ease(p,.41,.96),green);
  }
  if(t==='dna-mutations'&&s.level==='inheritance'&&s.path==='branch'){
    layer=count(2,i=>dot(449+(i?1:-1)*(27+159*q),214+95*q,7,amber));
  }
  if(t==='rna-translation'&&s.view==='single'&&p<.25){
    layer=trace(335,332,109,78,ease(p,0,.15))+trace(480,331,80,79,ease(p,.13,.25),green);
  }
  if(!layer)return null;
  let body=readingView(t,s,p)??drawMolecularScene(t,s,p);
  if(t==='dna-mutations'&&s.path==='branch')body=body.replace(/(<path d="M94,137.*?)(?=<text x="450" y="246")/, '<g transform="translate(322 0)">$1</g>');
  return body.replace('</svg>',layer+'</svg>');
}

// Abstract colour pairs illustrate the logic of complementarity. No physical
// specimens, assay parameters or assembly procedures are represented.
function pairing(mode,s,p){
  const probe=mode==='probe',q=ease(p,.08,.88),none=s.sample==='none',partial=s.sample==='partial';
  const cols=[blue,amber,rose,green];
  let body=text(450,120,probe?'منطقة المقارنة':'DNA',19)+text(450,400,probe?'مجس مميّز بعلامة':'DNA أو RNA',19);
  body+=path('M138 178H762',blue,7)+path('M138 327H762',rose,7);
  body+=count(10,i=>{
    const x=170+i*62,mismatch=none||partial&&(i===2||i===5||i===7),t=ease(q,0.05*i,.49+.05*i);
    return dot(x,178,9,'#96c4bd')+dot(x,327,9,'#96c4bd')
      +box(x-19,181,38,45,9,cols[i%4])+box(x-19,280,38,45,9,cols[(i+(mismatch?1:0))%4])
      +(mismatch?path('M'+(x-7)+' 246l14 14m-14 0l14 -14','#a55b61',3):
        group(path('M'+x+' 232V274',green,3,'none','stroke-dasharray="4 6"'),0,0,.15+.85*t));
  });
  if(probe) body+=dot(763,327,none?16+9*q:32+39*q,'url(#cin56-glow)')+dot(763,327,11,'#edbc5a','#965b34');
  return frame(probe?'علامة المجس ودلالة التوافق':'تكامل القواعد والروابط بين الشريطين',body,
    none?'لا تظهر روابط متكاملة في الجزء المرسوم':partial?'تقل مواضع الروابط عند اختلاف التتابع':'الألوان تمثّل أزواجًا متكاملة والخط المتقطع رابطة بين القواعد');
}
function similarity(p){
  const ribbon=(y,which)=>count(11,i=>{
    const x=212+i*52,matched=which===0||![1,6,9].includes(i);
    return box(x,y,45,40,11,[blue,rose,green,amber][(i+(matched?0:1))%4])+group(dot(x+22,y+20,4,'white'),0,0,ease(p,(i/15),.25+(i/15)));
  });
  return frame('ما الذي نستنتجه من تشابه منطقتين؟',
    ribbon(143,0)+ribbon(277,1)+text(123,170,'النوع الأول',17)+text(123,303,'النوع الثاني',17)
    +count(11,i=>[1,6,9].includes(i)?'':group(path('M'+(234+i*52)+' 192v75',green,3,'none','stroke-dasharray="4 6"'),0,0,ease(p,i/15,.25+i/15)))
    +text(450,384,'تدل الألوان المتطابقة على التشابه في الموقع نفسه',18),
    'التشابه قرينة على القرابة ويقتصر الاستنتاج على المناطق التي تناولتها المقارنة');
}
function symbolicFragment(x,y,p,palette=[blue,green,rose,amber],scale=1){
  return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+count(12,i=>{
    const h=45*Math.cos(i*.62+p*2.2),a=18*i;
    return path('M'+a+' '+h+'v'+(-2*h),palette[i%palette.length],6)+dot(a,h,6,blue)+dot(a,-h,6,rose);
  })+'</g>';
}
function concepts(mode,p){
  const q=ease(p,.12,.82);
  if(mode==='recognition')return frame('نوعية التعرّف على جزء من الجزيء',
    symbolicFragment(180,228,p,undefined,2.7)+group(box(350,97,146,266,37,'none',amber,4),0,0,.22+.78*q)
    +text(450,402,'منطقة محدودة من الجزيء',20),'تختلف مواقع التعرّف باختلاف الإنزيمات');
  if(mode==='symmetry'){
    const colors=[blue,amber,green,rose],x=246+408*q;
    return frame('متى نقرأ الترتيب نفسه على شريطين؟',
      count(4,i=>box(193+i*136,157,106,42,13,colors[i])+box(193+i*136,296,106,42,13,colors[3-i]))
      +text(128,183,'5′',24)+text(771,183,'3′',24)+text(128,325,'3′',24)+text(771,325,'5′',24)
      +path('M198 127H697l-19 -11m19 11l-19 11M700 368H198l18 -11m-18 11l18 11',green,3)
      +dot(x,127,9,amber)+dot(900-x,368,9,amber)+text(450,256,'اتجاها القراءة متعاكسان',20),
      'تتبّع اللون من الطرف 5′ في كل شريط');
  }
  if(mode==='roles')return frame('المعلومة الوراثية وحاملها',
    symbolicFragment(131,236,p)+dot(639,236,107,'none',blue,10)+path('M546 183A107 107 0 0 1 683 138',amber,12)
    +group(path('M546 183A107 107 0 0 1 683 138','#e3ac6b',23),0,0,.26*q)
    +text(230,387,'قطعة تحمل معلومة')+text(639,387,'جزيء يضم مصدرين'),
    'تعبّر الألوان عن أصل المادة الوراثية في النموذج');
  if(mode==='copies'||mode==='amplification'){
    const several=mode==='amplification';
    return frame(several?'التضخيم يزيد عدد نسخ التتابع':'نسخ عديدة من معلومة محددة',
      symbolicFragment(100,249,p)+text(201,383,'تتابع محدد')
      +count(9,i=>group(symbolicFragment(392+143*(i%3),155+87*Math.floor(i/3),p,undefined,.55),0,0,.05+.95*ease(p,i*.08,i*.08+.3)))
      +text(590,383,'نسخ تحمل التتابع نفسه'),
      several?'عدد الرموز توضيحي ولا يمثل مردودًا فعليًا':'يتعلق المشهد بقطعة من المادة الوراثية دون استنساخ الكائن');
  }
  const message=(x,y)=>count(14,i=>dot(x+16*i,y+Math.sin(.78*i+p*3)*18,9,rose));
  if(mode==='transcript')return frame('الرسالة تعبّر عن نشاط جين',
    cell(222,242,109,p)+message(518,244)+text(222,394,'خلية متخصصة')+text(626,394,'رسالة mRNA')
    +group(path('M359 245h125l-17 -12m17 12l-17 12',green,3),0,0,.16+.84*q),
    'تختلف الرسائل الموجودة في الخلايا بحسب الجينات النشطة فيها');
  if(mode==='reverse')return frame('مصدر واحد للمعلومة وناتجان مختلفان',
    message(102,246)+text(205,346,'RNA')
    +path('M351 229L469 163l-17 0m17 0l-8 16M351 266L469 331l-17 0m17 0l-8 -16',green,3)
    +text(427,132,'نسخ عكسي',18)+text(428,376,'ترجمة',18)
    +symbolicFragment(543,159,p)+text(799,164,'DNA',20)
    +count(10,i=>dot(537+i*22,327+Math.sin(i+p*3)*16,12,[green,amber,blue][i%3]))
    +text(640,399,'سلسلة أحماض أمينية',18),'ناتج النسخ العكسي حمض نووي وناتج الترجمة سلسلة ببتيدية');
  return null;
}
const foci={
  unit:[157,178,36,47],backbone:[446,159,317,22],at:[276,260,28,91],gc:[276,260,28,91],
  ends:[75,160,32,23],uracil:[360,266,68,31],loops:[451,276,116,130],message:[800,239,62,40],
  cargo:[473,137,41,44],anti:[452,381,42,25]
};
function annotate(type,state,p,focus){
  const [x,y,rx,ry]=focus;
  const t=ease(p,.05,.8),body=drawMolecularScene(type,state,p);
  const glint=(xx,yy)=>'<ellipse cx="'+xx+'" cy="'+yy+'" rx="'+rx+'" ry="'+ry+'" stroke="'+amber+'" fill="none" stroke-width="3" pathLength="1" stroke-dasharray="'+(.09+.91*t)+' 1"/>';
  const extra=state.focus==='ends'?glint(835,160)+glint(75,361)+glint(835,361):'';
  return body.replace('</svg>',glint(x,y)+extra+'</svg>');
}
const firstScene={'5-1':'capsule','6-6':'pair','6-7':'recognition','6-8':'transcript'};

// Keep captions clear of moving objects. The lab labels all bases in its
// unfolded reading view; at the crossover of a rotating helix the two labels
// project onto each other, so the film uses a colour-only helix there.
function readingView(t,s,p){
  if(t==='dna-evidence'&&s.experiment==='phage'){
    return drawMolecularScene(t,s,p)
      .replace('x="0" y="129"','x="0" y="75"')
      .replace('x="220" y="95"','x="187" y="88"');
  }
  if(t==='dna-helix'&&!s.flat){
    return drawMolecularScene(t,s,p).replace(/(<g data-molecular-base="\w+">.*?)<text [^>]*>.*?<\/text><\/g>/g,'$1</g>');
  }
  if(t==='rna-translation'&&s.view==='single'){
    let body=drawMolecularScene(t,s,p)
      .replace('x="-75" y="-105"','x="-348" y="-34"')
      .replace('x="50" y="-105"','x="281" y="-34"')
      .replace('</svg>',path('M135 215H357M729 215H555',ink,1.6,'none','stroke-dasharray="4 5" opacity=".8"')+'</svg>');
    if(p>=.75){
      const q=(p-.75)*4;
      body=body.replace('<g data-peptide-anchor=', '<g transform="translate('+(-98*q)+' '+(52*q)+')" data-peptide-anchor=');
    }
    return body;
  }
  return null;
}

export function drawCut56(lesson,state,phase,seconds=0){
  const p=Math.max(0,Math.min(1,phase));
  const mode=state.cinemaMode ?? (state.experiment==='phage'?null:firstScene[lesson.id]);
  if(mode==='capsule'||mode==='trait'||mode==='evidence')return evidence(mode,p);
  if(mode==='origins')return origins(p);
  if(mode==='size')return volume(p);
  if(mode==='number'||mode==='ploidy')return number(mode,p);
  if(mode==='exchange')return exchange(p);
  if(mode==='gamete'||mode==='somatic')return inheritance(mode,p);
  if(mode==='pair'||mode==='probe')return pairing(mode,state,p);
  if(mode==='similarity')return similarity(p);
  if(mode)return concepts(mode,p);
  if(state.focus && foci[state.focus])return annotate(lesson.lab.type,state,p,foci[state.focus]);
  return comparison(lesson,state,p) ?? readingView(lesson.lab.type,state,p);
}


// Keep whole observations with the illustrated state. A generic sentence
// splitter cannot tell a loss of a segment from the gain of a chromosome.
const timed={
  '5-2_0':[
    'عند المرحلة نفسها تثبت كمية DNA في الخلايا الجسدية المتماثلة. وتكون كميته في المشيج نصف كميته في خلية جسدية قبل التضاعف.',
    'تتكون النيوكليوتيدة من سكر ديوكسي ريبوز خماسي وفوسفات وقاعدة نيتروجينية. ترتبط القاعدة بالكربون 1′ والفوسفات بالكربون 5′ من السكر.',
    'قارن عدد الحلقات في القواعد. A وG بيورينان ثنائيا الحلقة، وT وC بيريميدينان أحاديا الحلقة.'
  ],
  '5-2_3':[
    'تأمل الطرفين على اليسار. إذا تتبعت الشريط العلوي من 5′ إلى 3′ فستقرأ السفلي من 3′ إلى 5′ في الاتجاه نفسه.',
    'أسهمت أدلة فرانكلين في تفسير بنية DNA. في لولب واطسون وكريك المزدوج تتجه القواعد للداخل والسكر والفوسفات للخارج. ويعمل كل شريط قالبًا بعد انفصالهما.'
  ],
  '5-3_2':[
    'لاحظ القائد الذي ينمو باستمرار مع تقدم الشوكة. على القالب المقابل تنمو قطع أوكازاكي بعيدًا عن الشوكة، وكل قطعة تنمو من 5′ إلى 3′.',
    'تُستبدل بوادئ RNA بمادة DNA، ثم تغلق إنزيمات الربط الوصلات بين الأجزاء فيتصل الشريط المتأخر.'
  ],
  '5-3_3':[
    'قارن الأزرق بالبرتقالي في كل جزيء. يحتوي كل ناتج على شريط أصلي وشريط بُني حديثًا. لذلك يوصف التضاعف بأنه شبه محافظ.',
    'يبدأ التضاعف من مواقع عديدة في DNA النووي الطويل بحقيقيات النواة، ومن موضع واحد في الجزيء البكتيري الدائري كما في الكتاب. تبقى قاعدة التكامل نفسها.'
  ],
  '5-4_2':[
    'أخفينا القالب المقابل لنتصور صعوبة استنتاج القاعدة المفقودة. يرتبط هذا الفرق بتغير بعض فيروسات RNA المفرد التي تفتقر إلى مرجع مقابل من هذا النوع.',
    'أعد النظر إلى الشريط السليم. تساعدنا قاعدة التكامل في تحديد الجزء المفقود، لكن وجود شريطين لا يضمن إصلاح كل تلف أو فائدة كل تغير.'
  ],
  '5-5_0':[
    'DNA البكتيري الرئيسي دائري. وقد توجد حلقات أصغر تسمى البلازميدات. وتحمل الميتوكوندريا والبلاستيدات أيضًا DNA دائريًا.',
    'في نواة خلية حقيقية النواة، يظهر على العكس DNA صبغي خطي طويل مرتبط ببروتينات. تتنظم هذه المادة داخل الغلاف النووي.'
  ],
  '5-5_1':[
    'يتكون الكروماتين من DNA وبروتينات. يوضح الرسم الجزيء قبل التغليف. تحمل مجموعات الفوسفات فيه شحنات سالبة.',
    'تنجذب الهستونات الموجبة الغنية بالأرجينين والليسين إلى فوسفات DNA. وتسهم بروتينات غير هستونية أيضًا في تنظيم البنية والتحكم في استخدام الشفرة.'
  ],
  '5-5_3':[
    'في مثال الكتاب تضم نواة خلية جسدية بشرية نحو مترين من DNA موزع على 46 صبغيًا. تقلل النيوكليوسومات الطول الظاهري نحو عشر مرات.',
    'يبلغ التقاصر مع زيادة التكثيف نحو مئة ألف مرة. يحتفظ الجزيء بقواعده، ويسمح فك التكثيف الموضعي بوصول الإنزيمات إلى القالب.'
  ],
  '5-7_0':[
    'يمكن أن تتبدل قاعدة بأخرى مع ثبات طول الجين. قارن القاعدتين داخل الإطار في الشريطين.',
    'عند حذف قاعدة يقصر التتابع وينتقل ما بعدها إلى موضع جديد. قد ينعكس ذلك على البروتين الناتج.',
    'تزيد الإضافة طول التتابع. تختلف آثار الطفرات، وقد تتغير الصفة بفعل البيئة دون أي تغير في DNA.'
  ],
  '5-7_1':[
    'قد يزداد عدد الصبغيات أو ينقص عند تكوين الأمشاج. قارن مثالَي الكتاب. في 44 + XXY يكون المجموع 47، وفي 44 + X0 يكون المجموع 45.',
    'قد تتضاعف المجموعة كلها عند فشل الفصل. يشيع التضاعف الصبغي في النبات وقد يصاحبه كبر الأعضاء. لا نعمم ذلك على الحيوان.'
  ],
  '5-7_2':[
    'في الانقلاب يدور مقطع صبغي 180° ويعود للاتصال. اقرأ الترتيب بعد الانقلاب. صارت D قبل C ثم B.',
    'هنا فُقد المقطع كله وبقيت العلامتان A وE. تغير مقدار المادة الوراثية داخل الصبغي.',
    'هنا تكرر المقطع BCD. زاد عدد نسخ هذا الجزء دون احتياج إلى صبغي إضافي.',
    'قد يتبادل صبغيان غير متماثلين أجزاءً بينهما. يوضح اللون أصل كل مقطع. هذا تغير في تركيب الصبغي يختلف عن استبدال قاعدة واحدة.'
  ],
  '5-7_3':[
    'عندما يشارك مشيج يحمل التغير في الإخصاب، قد ينتقل هذا التغير إلى الجيل التالي بالتكاثر التزاوجي.',
    'في الخلايا الجسمية يمتد الأثر إلى نسل الخلية أو العضو الذي حدثت فيه الطفرة. لا يعني ذلك انتقاله تلقائيًا إلى الأبناء.',
    'قد يُحفظ تغير جسمي في نبات إذا تكاثر الغصن الحامل له خضريًا. يتوقف انتقاله على طريق التكاثر، حتى لو كان مفيدًا.'
  ],
  '6-1_1':[
    'تُبنى البروتينات من 20 نوعًا من الأحماض الأمينية. ترتبط بالكربون المركزي مجموعة أمين وكربوكسيل وهيدروجين ومجموعة R. في الجليسين R ذرة هيدروجين.',
    'قارن المجموعة السفلية الآن بما سبق. تغيّرت R إلى CH₃ وبقيت المجموعات المشتركة في مواضعها. يميز اختلاف R الحمض الأميني.'
  ],
  '6-2_2':[
    'يدخل rRNA مع بروتينات في بناء تحت وحدتَي الريبوسوم الكبيرة والصغيرة. تُنسخ جيناته من DNA، ويفيد تكرارها في توفير كميات كبيرة من الناتج.',
    'في حقيقيات النواة تتجه البروتينات التي صُنعت في السيتوبلازم إلى النوية، حيث تتجمع مكونات الريبوسوم.'
  ],
  '6-4_1':[
    'عند AUG يبدأ النموذج. يحمل الناقل الأول حمض الميثيونين.',
    'عند UAA يقابل الإشارة عامل إطلاق ويتوقف نمو السلسلة.',
    'وتؤدي UAG وظيفة الوقف أيضًا. لا يقابلها ناقل يحمل حمضًا أمينيًا.',
    'أما UGA فهي إشارة الوقف الثالثة. من المهم استبعاد كودون الوقف من حساب عدد وحدات السلسلة.'
  ],
  '6-5_1':[
    'يدخل الناقل التالي إلى الموقع A ومعه الحمض الأميني. قارن مضاد الكودون بالثلاثية المقابلة على الرسالة.',
    'تحفز تحت الوحدة الكبيرة تكوين الرابطة الببتيدية. تنتقل السلسلة إلى الحمض المرتبط بالناقل في الموقع A ويصبح ناقل P فارغًا.'
  ],
  '6-6_1':[
    'في هذا المثال نجد التكامل على امتداد الجزء المرسوم. تكثر الروابط بين القواعد ويزداد ثبات الارتباط عند المقارنة في ظروف متماثلة.',
    'تتوقف الروابط في مواضع عدم التوافق. تقل قوة الارتباط عمومًا عند نقص التكامل. العلاقة هنا نوعية ولا يحسب النموذج درجة فصل مطلقة.'
  ],
  '6-6_2':[
    'المجس شريط معلوم ذو علامة مميزة. تفسر الروابط في الرسم دلالة الإشارة على وجود منطقة مكملة للمجس. استُخدم الوسم المشع تاريخيًا.',
    'ما زالت العلامة على المجس مع غياب الارتباط في المثال الثاني. وجود علامة على المجس وحده لا يثبت توافق العينة. التوهج في الرسم رمزي.'
  ],
  '6-9_2':[
    'من الأمثلة البحثية تغير صفة لون عين الذبابة، ودراسة تأثير جين هرمون النمو في الفئران. تتعلق النتيجة بصفة محددة.',
    'ومن التطبيقات المناعية إنتاج مستضدات بروتينية تدخل في إعداد بعض اللقاحات. اشتراك الكائنات في معلومة معينة لا يعني انتقال كل صفات المانح.'
  ]
};
export function filmSegments(lesson,index){
  return timed[lesson.id+'_'+index];
}
