# عقد التأليف والتكامل

## ملكية الملفات

لكل فصلN: `src/data/chapterN.js` و`src/science/chapterN.js` و`src/labs/chapterN.js` و`tests/chapterN.test.js` و`specs/chapterN.md` وتسليم خاص في`tmp/chapterN-handoff.md`. لا تعدل ملفات الجذر أو kit أو app أو الهوية أو أي فصل لا تملكه. الموقع جديد ولا يعتمد في التشغيل على الفيزياء أو الكيمياء.

## البيانات

`export const chapterN = {id:N,title,subtitle,intro,pages:[firstPDF,lastPDF],lessons:[],review:[],exam:{title,duration,questions:[]}};`

كلدرس:
```
{id:'N-1',title,brief,objectives:[3 strings],introduction:[paragraphs],
 explanation:[{title,text}],relations:[{label,expression,meaning}],
 lab:{type:'unique-type',title,guide,task},
 applications:[{question,steps:[strings],answer}],mistakes:[strings],
 questions:[],summary:[strings],source:{pdf:[pageNumbers],printed:[pageNumbers]}}
```
العناوينوالشروحتفصيليةبقدرالمفهوم،لا بطاقةواحدةلكلفصل.كلموضوعونشاطوشكلوعلاقةمهمفيالمتنلهدرسأوجزءصريحومسارمعملوتطبيق.الجردبصفحاتالمتنومواضعالموقعفيspecs/chapterN.mdقبلتنفيذالفصل.

السؤالاختيار:
`{id:'N-1-q1',kind:'choice',prompt,options:[4 strings],answer:0,explanation,marks:1}`.
يمكن إرفاق `figure:{kind:'table',caption,headers:[strings],rows:[[strings]]}` أو `figure:{kind:'svg',caption,markup}`. SVGرسم أصلي ثابت مستقل بدورimgووصفaria-label،دونscript/style/events/href/src/foreignObject/image/use. عرّف البيانات أو الرسم داخل السؤال نفسه؛ لا تقل «من الرسم» أو «من المنحنى» بلا رسم أو بيانات كافية مرفقة. يتحققauditمنالصيغة ويعرضهاstudyمعالدرجاتوالطباعة.
المكتوب:
`{id:'N-1-q4',kind:'written',prompt,answer:'model answer',criteria:[{text,marks:1}],explanation,marks:2}`؛مجموعدرجاتالمعاييريساويmarks.لكلدرس3اختياراتو3مكتوبةعلىالأقلعندمايسمحموضوعه؛المراجعةتغطيالفصلكله،والورقةمستقلةبأسئلةبياناتورسمومراحلوتصحيح،منإعدادالموقعدونادعاءمواصفةوزارة.

## المعامل

كلفصل `export function mountLab(host,lesson)` يعيددالةcleanup.اخترالجهاز/الرسمبـlesson.lab.type.استوردمن`./kit.js`:

- `esc(value)`لـHTML/XMLو`svg(body,accessibleLabel,viewBox='0 0 900 520')`.
- `label(x,y,value,size=18,anchor='middle',extra='')`لسطرSVG. لا تسمياتمتراكبةعلىأعضاءصغيرة؛استخدمقادةومفتاحاأوعزلتعبيراتLatin.
- `select(label,key,options,value)`؛optionsمصفوفة`[[value,text],...]`.
- `range(label,key,min,max,step,value,unit='')`،`toggle(label,key,checked)`،`button(key,label)`؛تولدعناصرnativeبـdata-controlأوdata-action.
- `mountScene(host,lesson,{initial,controls,act,draw,readings,note,duration=12000,repeat=true,autoplay=true})`.

`initial()`يعيدحالة. `controls(state)`يعيدHTML. `act(state,key,value)`يعدلstateأويعيدحالةبديلة. كلأزرارالتجربةالمخصصةتمرله،ومفاتيحالعناصرترجعقيمinput/selectكماهيstrings. لا تستخدمالمفاتيحالمحجوزة`play/step/reset/record/repeat`لأزرارك.

`draw(state,p,time)`يعيدSVGحيثpمن0إلى1للدورةالرمزيةوtimeثوانيالحركةغيرالمحصورة.إعادةالعرضترجعpللصفرولاهيتجربةماديةمتكررة،ولا تزدبياناتأومولاتأوقياسًاتراكميًافيdraw.ضعقيدالحركةفيnote.يمكنإيقافالتكرارلمشاهدةالنهاية،وإعادةالتشغيلتعيدالدورةعندنهايتها. `readings(state,p)`يعيدobjectبعناوينوقيمstring؛تُعزلLatinفيالتطبيق.لاتجعلالأرقامالرمزيةتبدوكمقاديرطبيةأوجيولوجيةمقيسة.

mountSceneيوفرإيقاف/تشغيلوخطوةوإعادةوضبطوتكرارعرضوتسجيلملاحظةودعمكيبورد وتقليلالحركةودفترمحلي.الجذريملكالتوسيعوالتكبيروالتطبيقوالتدريب.لاسياقاترسمCanvasمنخفضةالدقة،ولا صورشاشةللمعادلات.يمكنكإضافةSVGخاصمتدرجالظلالومجهرودوائرتركيزوقطاعاتوأجزاءقابلةللتبديلعبرcontrols.المطلوبتشريحوأجهزةمتنوعةبجودةعالية،لارسمعامنفسهلكلالموضوعات.

## العلم والاختبار والتسليم

كلدالةنموذجنقيةتُختبربمثالوتحققثابت/حدحيثينطبق.لا تختلقمقاديرأوسرعات.راجعصورالمصدركاملةومواضعشكلأومعادلةخاصة؛OCRللفهرسةفقط.أنشئصورcontactsheetمنالصفحاتالمحليةوافتحالصوربـview_image؛لا تحسبإنشاءالصورةفحصًا.وثقالدليلومحدوديتهفيتسليمك.لاتدّعمتصفحًامندونCUA.لا تنشرولا تعملcommit؛الجذريدمجويختبروينشر.
