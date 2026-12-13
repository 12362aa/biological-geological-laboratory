// One recording or original sound design per highlighted event. Seek and
// pause handling belong to the player. Times here are seconds inside a cut.
const plate = {
  hematite:['hematite','احتكاك الهيماتيت باللوح',1.181],
  pyrite:['pyrite','سحبة البيريت على اللوح',.811],
  quartz:['quartz','سحبة الكوارتز الشفاف',.858],
  amethyst:['amethyst','سحبة الكوارتز البنفسجي',.768]
};
const point = {
  '7/5':['harder','ملامسة قلم الكوارتز للأباتيت',.864],
  '5/7':['softer','ملامسة قلم الأباتيت للكوارتز',.827],
  '5/5':['equal','احتكاك عينتين من الأباتيت',.843]
};

export function cues(scene) {
  if (!scene?.cut || scene.quiz || scene.continuation || !(scene.d>0) || !Number.isFinite(scene.d)) return [];
  const {lesson,d,cut:{state:s={},from=0,to=1}}=scene;
  if (!(to>from)) return [];

  // Align the loudest 10 ms window with the focus of the movement. The
  // resulting clip must fit completely on screen, even after a shorter edit.
  function mark(name,title,phase,peak,duration,kind='model'){
    const at=d*(phase-from)/(to-from)-peak;
    if (at<0 || at+duration+.03>d) return [];
    return [{at,src:'./sfx/'+name+'.mp3',kind,title}];
  }
  // From mineralContactFrame: only the interval [.25,.85) touches the rock.
  function friction(stroke){
    if(!stroke || from>.25 || to<.85) return [];
    const [name,title,duration]=stroke;
    return duration+.06<.6*d/(to-from)?mark(name,title,.25,0,duration,'real'):[];
  }
  switch(lesson) {
    case '1-5':
      if(s.mode==='touch')return mark('leaf-fold','انطواء وريقات المستحية',.52,.130,.759);
      break;
    case '1-8':
      if(s.calcium===true && s.stimulus!==false)return mark('vesicle','إطلاق الأستيل كولين',.208,.262,.412);
      break;
    case '2-7':
      if(s.layer==='medulla'&&s.stress && from===0)return mark('medulla','نبض القلب في مشهد الطوارئ',.3125,.556,.886,'real');
      break;
    case '3-15':
      if(s.mode==='early')return mark('cleavage','انقسام الخلايا أثناء الفلج',1/3,.225,.488);
      break;
    case '4-4':
      if(s.kind==='macrophage')return mark('engulf','إحاطة البلعمية بالهدف',.5,.206,.758);
      break;
    case '5-3':
      if(from===0 && !s.cinemaMode && to===.21)return mark('fork','انفتاح شريطي الحمض النووي',.11,.468,.984);
      break;
    case '5-4':
      if(s.index===3&&from===.5)return mark('repair','إغلاق الفجوة في الشريط',.75,.297,.496);
      break;
    case '6-1':
      if(s.fold && s.units===8)return mark('fold','بدء طي السلسلة البروتينية',.19,.094,.784);
      break;
    case '6-5':
      if(from===.25&&s.message)return mark('dock','وصول الناقل إلى الموقع A',.326,.149,.406);
      break;
    case '7-10':
      if(s.test==='streak' && Object.hasOwn(plate,s.sample))return friction(plate[s.sample]);
      break;
    case '7-11':
      if(s.mode==='scratch')return friction(point[s.tool+'/'+s.mineral]);
      break;
  }
  return [];
}
