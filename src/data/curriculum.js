export const sourceURL='https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Biology_ARABIC_Sec3.pdf';
export const chapterMeta=[
 {id:1,title:'الدعامة والحركة',subtitle:'من التفاف المحلاق إلى انزلاق الخيوط العضلية',icon:'tissue',pages:[5,22],tone:'coral'},
 {id:2,title:'التنسيق الهرموني',subtitle:'رسائل كيميائية تربط الغدة بعضو الاستجابة',icon:'signal',pages:[23,38],tone:'amber'},
 {id:3,title:'التكاثر',subtitle:'استمرار الحياة: خلايا وأزهار وأجهزة ومراحل',icon:'flower',pages:[39,76],tone:'rose'},
 {id:4,title:'المناعة',subtitle:'حواجز وخلايا متخصصة واستجابة تتذكر',icon:'cell',pages:[77,102],tone:'teal'},
 {id:5,title:'الحمض النووي DNA',subtitle:'الدليل الوراثي من تجربة إلى لولب وتضاعف',icon:'dna',pages:[103,120],tone:'blue'},
 {id:6,title:'الأحماض النووية وتخليق البروتين',subtitle:'اقرأ الشفرة وتتبّع بناء السلسلة البروتينية',icon:'ribosome',pages:[121,142],tone:'indigo'},
 {id:7,title:'الأحياء وعلوم الأرض',subtitle:'بلورات وصخور وطبقات تحفظ تاريخ الكوكب',icon:'earth',pages:[143,167],tone:'ochre'}
];
const loaders={1:()=>import('./chapter1.js'),2:()=>import('./chapter2.js'),3:()=>import('./chapter3.js'),4:()=>import('./chapter4.js'),5:()=>import('./chapter5.js'),6:()=>import('./chapter6.js'),7:()=>import('./chapter7.js')};
export async function loadCurriculum(){return Promise.all(chapterMeta.map(async meta=>({...meta,...(await loaders[meta.id]())['chapter'+meta.id]})));}
