// Only these opt-in teaching cues represent motion or a change of view.
// No biological or geological sound in this table is a measurement.
const profiles = new Map();
function add(id, label, sounds, trigger, allowed = () => true) {
  const cues = sounds.split(' ').map((texture, i) => ({
    texture, clips: [1, 2].map(n => 'shape-' + id + '-' + (i + 1) + '-' + n)
  }));
  const samples = cues.flatMap(cue => cue.clips);
  profiles.set(id, { id, label, cues, trigger, allowed, samples });
}
const movement = (id, label, sounds, points, allowed) => add(id, label, sounds, {points}, allowed);
const change = (id, label, sounds, keys) => add(id, label, sounds, {keys: keys.split(' ')});
const stages = (id, sounds, key = 'المرحلة') => add(id, 'تغيّر '+key, sounds, {key});

movement('1-1','تدرّج تغلّظ الجدار','fiber press',[.18,.74]);
change('1-2','تبديل الجزء المعروض','wood trace','view');
change('1-3','فحص الطرف أو الحزام','palm wood','limb part');
movement('1-4','حركة المفصل','glide flex',[.12,.72],s=>s.joint!=='fibrous' && +s.amount>0);
movement('1-5','تغيّر وضع النبات','leaf coil leaf',[.12,.47,.76],s=>s.mode!=='tendril'||s.contact);
movement('1-6','دوران الحبيبات في الخلية','stream wash stream',[.12,.45,.79]);
change('1-7','تبديل مستوى التكبير','fiber glide','level bands');
stages('1-8','pulse drop flex sweep');
movement('1-9','زيادة التداخل بين الخيوط','fiber glide flex',[.10,.45,.81],s=>s.calcium&&s.atp&&+s.level>0);
movement('1-10','مسار خلايا الدم','flux stream',[.15,.63]);

movement('2-1','تتبّع مسار الإفراز','drop stream wash',[.12,.44,.79]);
movement('2-2','تدرّج انحناء الساق','leaf flex',[.12,.62],s=>s.tip&&s.passage&&s.light!=='both');
movement('2-3','تتبّع مسار الرسالة','pulse flux',[.13,.69]);
movement('2-4','عرض أثر الهرمون','flux drop',[.16,.71],s=>+s.level>0);
movement('2-5','حركة المؤشرات حول الغدة','wash drift',[.16,.63]);
movement('2-6','تتبّع حركة الكالسيوم','pearl wash',[.15,.64],s=>s.level!=='normal');
movement('2-7','تغيّر الاستجابة في الرسم','pulse stream',[.13,.65],s=>s.stress);
movement('2-8','تتبّع الجلوكوز','drop flux pearl',[.1,.42,.78]);
movement('2-9','المسار نحو العضو المستهدف','drift stream',[.15,.7]);
movement('2-10','مسار الإفرازات الهضمية','wash drop trickle',[.12,.48,.79]);

// Follow the readout produced by the selected view. This handles manual
// stages, alternative sequences and irregular intervals without a timer.
stages('3-1','pair flex split');
stages('3-2','drop bud split');
stages('3-3','press scatter leaf');
stages('3-4','drift bud leaf');
stages('3-5','pair stream join bud');
stages('3-6','drift flux pearl scatter stream');
stages('3-7','scatter leaf stream bud');
stages('3-8','leaf fiber pearl');
stages('3-9','split pair bud');
stages('3-10','drift glide pair');
stages('3-11','leaf bud press');
stages('3-12','flux stream glide');
stages('3-13','pearl sweep stream');
stages('3-14','bud drop sweep','مرحلة المبيض');
stages('3-15','pair split drift');
stages('3-16','trace sweep palm');
stages('3-17','split pair wash');
stages('3-18','sweep drift bud');
stages('4-1','leaf fiber press');
stages('4-2','drop scatter drift');
stages('4-3','wash stream pulse');
stages('4-4','glide flex wash');
stages('4-5','pulse drift flux');
stages('4-6','trace pair join');
stages('4-7','drift join scatter');
stages('4-8','wash pulse stream pearl','الحدث');
stages('4-9','pulse pair split scatter join','الفعل الحالي');
stages('4-10','trace pulse glide pair split','الفعل الحالي');
stages('4-11','pearl drift flux');

change('5-1','تغيير لوحة المقارنة','palm trace','experiment treatment marker');
movement('5-2','دوران النموذج الحلزوني','coil pearl coil',[.14,.5,.84],s=>!s.flat);
stages('5-3','sweep pair','مرحلة العرض');
stages('5-4','trace split join','مرحلة العرض');
movement('5-5','تتبّع حزم الخيوط','fiber coil press',[.14,.43,.79]);
movement('5-6','حركة مؤشر الخريطة','trace glide',[.13,.65]);
movement('5-7','المقارنة بين الشكلين','trace pair',[.12,.58]);

movement('6-1','تجمّع وحدات السلسلة','pair join flex',[.1,.41,.76]);
change('6-2','تغيير بنية النموذج المعروض','coil trace','kind details');
movement('6-3','تقدّم مؤشر القراءة','trace pearl pair',[.08,.4,.77]);
change('6-4','تبديل موضع القراءة','trace pearl','codon message index');
stages('6-5','pair glide join sweep','موضع القراءة');
movement('6-6','تغيّر وضع الشريطين','glide fiber',[.14,.68]);
change('6-7','تغيير لوحة المقارنة','palm trace','compatible labels');
change('6-8','تغيير لوحة المقارنة','glide trace','mode cycles complete');
change('6-9','تغيير المثال المعروض','palm trace','use check');
movement('6-10','تتبّع موضع على الخريطة','trace sweep',[.15,.69]);

movement('7-1','اتساع دوائر المسح','pulse drift',[.15,.62]);
movement('7-2','الحركة داخل الطبقة','rumble drift',[.15,.7],s=>['mantle','outer'].includes(s.layer));
movement('7-3','تغيّر بنية السطح','sand gravel',[.19,.69]);
movement('7-4','انثناء الطبقات','rumble rub',[.13,.69],s=>+s.amount>0);
movement('7-5','إزاحة الكتل الصخرية','rub rumble crumble',[.1,.42,.85],s=>+s.amount>0);
movement('7-6','تتبّع الفواصل والإزاحة','rub crumble',[.14,.68]);
change('7-7','تبديل سطح عدم التوافق أو مرحلته','gravel sand','kind stage');
change('7-8','تبديل انتظام الشبكة','crystal scatter','order');
movement('7-9','دوران البلورة','crystal pearl',[.18,.67],s=>s.spin);
change('7-10','تبديل العيّنة أو طريقة الفحص','crystal stone','sample test');
change('7-11','تغيير النموذج أو مستوى الصلادة','stone crystal','mode tool mineral break magnetic');
change('7-12','الانتقال بين مراحل التبلور','crystal press','stage');
change('7-13','تغيّر التركيب المعروض','gravel crystal','silica');
movement('7-14','تتبّع النسيج الصخري','stone crystal',[.12,.63]);
movement('7-15','امتداد الجسم الناري','rumble crumble',[.16,.71]);
movement('7-16','حركة الحبيبات','sand gravel',[.18,.67]);
movement('7-17','تغيّر الرواسب','trickle sand',[.14,.65]);
movement('7-18','تتبّع المسار الرسوبي','rumble drift',[.16,.67]);
movement('7-19','تغيّر النسيج أثناء التحوّل','press rub',[.15,.72]);
movement('7-20','سير المؤشر بين محطتين','stone sweep gravel',[.13,.53,.88]);

export const lessonCueProfile = id => profiles.get(id);
export const motionSamples = [...profiles.values()].flatMap(profile => profile.samples);
export const motionURLs = Object.freeze(Object.fromEntries(motionSamples.map(id =>
  [id, new URL('../audio/motion/' + id + '.mp3', import.meta.url).href]
)));

// Never emit for a redraw or for a paused animation. A change of the
// actual view (e.g. selecting a different bone) can be heard while paused.
export function sceneCueIndex(profile, before, now, changes = 0) {
  if (!profile || !before || !now) return -1;
  const {keys, points} = profile.trigger;
  if (keys) {
    return keys.includes(now.control) && before.selected[now.control] !== now.selected[now.control]
      ? changes % profile.cues.length : -1;
  }
  if (now.paused || before.paused || now.control || now.phase <= before.phase ||
      now.phase - before.phase > .02 || !profile.allowed(now.state)) return -1;
  if (points) return points.findIndex(p => before.phase < p && p <= now.phase);
  if (!now.value || now.value === before.value) return -1;
  return changes % profile.cues.length;
}
