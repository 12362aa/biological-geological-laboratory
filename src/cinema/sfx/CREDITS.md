# أصوات أفلام الأحياء والجيولوجيا

كل الأصول التالية من معاينات Freesound بترخيص [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). لكل مقطع استخدام واحد محدد في الأفلام الجديدة. يحتفظ الجزء الأول من فيلم التكاثر بصوته و[سجل مصادره](../original-audio.txt) المستقلين.

## تسجيلات حقيقية

- مقطع `medulla` من [Real Heartbeat](https://freesound.org/people/modusmogulus/sounds/831630/) للمستخدم modusmogulus، عند الثانية 21.640 لمدة 0.815 ثانية. ترافق النبضة ظهور استجابة القلب في رسم الغدة الكظرية. لا يمثل الصوت معدلًا أو قراءة طبية.
- مقطع `hematite` من [Stone Scrape](https://freesound.org/people/alegemaate/sounds/667284/) للمستخدم alegemaate، عند الثانية 0.021 لمدة 1.110 ثانية.
- بقية سحبات اللوح والقلم من [Stones](https://freesound.org/people/lepolainyann/sounds/149083/) للمستخدم lepolainyann. لكل سحبة جزء مختلف من تسجيل الاحتكاك. تدل أسماء المقاطع على العينات المرسومة. وتقرّب الأصوات حركة الحجر فوق السطح، ولا يُستدل منها على نوع المعدن أو نتيجة الاختبار.

| المقطع | البداية بالثواني | طول المقتطف بالثواني |
|---|---|---|
| pyrite | 180.580 | 0.740 |
| quartz | 182.572 | 0.787 |
| amethyst | 184.532 | 0.697 |
| harder | 177.990 | 0.793 |
| softer | 190.971 | 0.756 |
| equal | 193.983 | 0.772 |


## دليل المونتاج

استُبقيت سحبات اللوح والقلم السبع ونبض القلب. يشير heart إلى تسجيل modusmogulus المذكور أعلاه. تستعمل لقطات بطء النبض وتسارعه مواضع مختلفة من التسجيل مع ضبط المسافات بين النبضات بحسب الرسم. تفاصيل هذه القصّات في mixes.csv.

يعرّف score.js توقيت مركز كل حركة ونوعها ووصفها. تشير «تسجيلات» إلى تسجيلات ممنتجة لأفعال مماثلة، مثل الحفيف وحركة الحصى والماء والاحتكاك. ليست تسجيلات للعينة المعروضة نفسها. وقت التلامس بداية السحبة، وفي المونتاج الجديد تُحاذى ذروة المقطع بالحركة. يخص التمثيل الاختياري حركة الخلية والجزيئات والنماذج البطيئة أو المكبّرة. مثال ذلك شدّ الألياف الذي تمثله طبقات من شد حبل وحركة قماش، والفلج الذي تمثله طبقات هلام وفقاعات. يمكن إخفاء جميع التمثيلات أو كتم المسار من المشغل.

تضم manifest.json بصمات المقاطع والمصادر وطبقات كل حدث حسب الترتيب التالي. المصدر، البداية والطول بالثواني، حدّا التردد، معامل السرعة، المستوى النسبي، التأخير، خانتان احتياطيتان، زمنا التدرّج ونوع الغلاف. جميع الملفات أحادية بتردد ٣٢ كيلوهرتز.

| المفتاح | التسجيل | صاحب التسجيل |
|---|---|---|
| bead_0 | [Beads Falling Onto Wood.wav](https://freesound.org/people/juliansmart/sounds/345511/) | juliansmart |
| bead_1 | [beads.m4a](https://freesound.org/people/jsaylee/sounds/489471/) | jsaylee |
| bead_2 | [Wood Door Beads Movement.wav](https://freesound.org/people/sweet_niche/sounds/617593/) | sweet_niche |
| bend_0 | [belt leather creaking](https://freesound.org/people/breadparticles/sounds/584396/) | breadparticles |
| bend_1 | [LETHRCreak_Leather Belt Short Creak 01_PF_365 DAYS OF SOUND](https://freesound.org/people/itmightgetloud/sounds/751281/) | itmightgetloud |
| bend_2 | [Creaking leather.wav](https://freesound.org/people/guitargeorge-2/sounds/611460/) | guitargeorge-2 |
| bend_4 | [Leather Stress 1 (Short)](https://freesound.org/people/Crinkem/sounds/501015/) | Crinkem |
| bend_5 | [Leather Creak / Stretching](https://freesound.org/people/IENBA/sounds/536187/) | IENBA |
| bub_0 | [Guggling/Bubbling Water](https://freesound.org/people/hotpin7/sounds/875132/) | hotpin7 |
| bub_2 | [Bubbling Water with High Frequency Pad on Top](https://freesound.org/people/bassimat/sounds/844318/) | bassimat |
| bub_3 | [water bubbles.wav](https://freesound.org/people/Chrisfiedlermusic/sounds/610010/) | Chrisfiedlermusic |
| chem-clink_0 | [Stir Rock Candy in Glass](https://freesound.org/people/Erbsland-Music/sounds/634130/) | Erbsland-Music |
| chem-clink_1 | [Stir in glass mug.mp3](https://freesound.org/people/Keegan_Miner/sounds/474587/) | Keegan_Miner |
| chem-clink_3 | [Water stirred in glass with metal spoon](https://freesound.org/people/Tom_Kaszuba/sounds/657552/) | Tom_Kaszuba |
| chem-clink_4 | [Spoon Stirring Glass.WAV](https://freesound.org/people/Solar01/sounds/665189/) | Solar01 |
| chem-crack_2 | [spark1.ogg](https://freesound.org/people/Kneeling/sounds/643860/) | Kneeling |
| chem-crack_3 | [Spark](https://freesound.org/people/elliott.klein/sounds/189630/) | elliott.klein |
| chem-crack_6 | [Electric Sparks.wav](https://freesound.org/people/kev_durr/sounds/396470/) | kev_durr |
| chem-drain_0 | [Tap fast drip.m4a](https://freesound.org/people/RoyalRose/sounds/560300/) | RoyalRose |
| chem-drain_2 | [Tap dripping 8 beat loop](https://freesound.org/people/mudflea2/sounds/705731/) | mudflea2 |
| chem-drain_3 | [Dripping water tap.wav](https://freesound.org/people/straget/sounds/402325/) | straget |
| chem-drain_5 | [WATRDrip_Water Dripping from Tap in to a filled bucket_The SFX Company_Free Sfx Pack 01.wav](https://freesound.org/people/thesfxcompany/sounds/612273/) | thesfxcompany |
| chem-drain_6 | [Running and Dripping Tap.wav](https://freesound.org/people/dannydandanshababaloo/sounds/593193/) | dannydandanshababaloo |
| chem-drip_0 | [w_c_oo_10.wav](https://freesound.org/people/sandome/sounds/68330/) | sandome |
| chem-drip_1 | [Water_drop_9.wav](https://freesound.org/people/deleted_user_2104797/sounds/166325/) | deleted_user_2104797 |
| chem-drip_2 | [Water Drip Free](https://freesound.org/people/AardsReal/sounds/842164/) | AardsReal |
| chem-drip_3 | [Drop - Water](https://freesound.org/people/mattfinarelli/sounds/533146/) | mattfinarelli |
| chem-drip_4 | [waterdrop.m4a](https://freesound.org/people/DigPro120/sounds/558850/) | DigPro120 |
| chem-fall_6 | [Pouring sugar into coffee_02.WAV](https://freesound.org/people/Leandri140029/sounds/437567/) | Leandri140029 |
| chem-fall_7 | [Sand slidding out of shovel slowly.wav](https://freesound.org/people/XfiXy8/sounds/467301/) | XfiXy8 |
| chem-fall_8 | [Salt pour.wav](https://freesound.org/people/xenognosis/sounds/137259/) | xenognosis |
| chem-filter_0 | [Trickling Water 5](https://freesound.org/people/Yoyodaman234/sounds/349076/) | Yoyodaman234 |
| chem-filter_1 | [Water Trickling Ambience-old1.wav](https://freesound.org/people/Bird_man/sounds/316778/) | Bird_man |
| chem-filter_4 | [trickle](https://freesound.org/people/sangtao/sounds/189672/) | sangtao |
| chem-filter_6 | [Water Trickling](https://freesound.org/people/WasabiWielder/sounds/360735/) | WasabiWielder |
| chem-grind_1 | [Stone rolling on stone_pestle & mortar.wav](https://freesound.org/people/Alex_hears_things/sounds/316688/) | Alex_hears_things |
| chem-grind_3 | [Thai_MorTar_Pestle.wav](https://freesound.org/people/werapol/sounds/337619/) | werapol |
| chem-grind_5 | [Mortar and pestle (mic at the side/mic tepi)](https://freesound.org/people/Muizz737/sounds/746522/) | Muizz737 |
| chem-grind_8 | [mortar_pestle.wav](https://freesound.org/people/StarTowerStudio/sounds/424981/) | StarTowerStudio |
| chem-grit_0 | [sandfall5.wav](https://freesound.org/people/Wagna/sounds/326304/) | Wagna |
| chem-grit_1 | [pour out gravel on the stairs.wav](https://freesound.org/people/Dalibor/sounds/34175/) | Dalibor |
| chem-grit_2 | [Gravel Pouring.wav](https://freesound.org/people/cartoonrob/sounds/588467/) | cartoonrob |
| chem-grit_3 | [Pouring Gravel.mp3](https://freesound.org/people/sassyde/sounds/271130/) | sassyde |
| chem-iron_0 | [Hammer and anvil](https://freesound.org/people/Duasun/sounds/321889/) | Duasun |
| chem-iron_4 | [Forging](https://freesound.org/people/adamcreeper/sounds/780503/) | adamcreeper |
| chem-pour_0 | [Pouring water into a glass](https://freesound.org/people/ahamirikia/sounds/710550/) | ahamirikia |
| chem-pour_1 | [Pouring water fast into a glass.wav](https://freesound.org/people/PlayPauseAndRewind/sounds/120527/) | PlayPauseAndRewind |
| chem-pour_2 | [Pouring water into a glass](https://freesound.org/people/astonedf/sounds/841426/) | astonedf |
| chem-pour_3 | [ZOOM0014.flac](https://freesound.org/people/residentsparking/sounds/243558/) | residentsparking |
| chem-pour_4 | [Water is Poured into a Glass](https://freesound.org/people/Mish7913/sounds/741348/) | Mish7913 |
| chem-rock_3 | [Stone Crumble 2](https://freesound.org/people/Kastenfrosch/sounds/521956/) | Kastenfrosch |
| chem-rock_4 | [Rocks.wav](https://freesound.org/people/adamgryu/sounds/336023/) | adamgryu |
| chem-wash_0 | [water trickle small splash roomy bgsound.flac](https://freesound.org/people/kyles/sounds/454337/) | kyles |
| chem-wash_1 | [Small_Splashes.wav](https://freesound.org/people/N-RAZM/sounds/390391/) | N-RAZM |
| chem-wash_2 | [water splash 2](https://freesound.org/people/swordofkings128/sounds/398039/) | swordofkings128 |
| chem-wash_4 | [Water plopping in pulling out small object.wav](https://freesound.org/people/vjoe1985/sounds/233975/) | vjoe1985 |
| eng-knock_0 | [Stone.wav](https://freesound.org/people/danielpodlovics/sounds/530354/) | danielpodlovics |
| eng-oar_0 | [Water_Paddle_soft_023.wav](https://freesound.org/people/EpicWizard/sounds/316598/) | EpicWizard |
| eng-oar_3 | [Paddles rowing on a calm water stream](https://freesound.org/people/brunoboselli/sounds/249707/) | brunoboselli |
| eng-rock_1 | [stone_rock_mono_falling.wav](https://freesound.org/people/EricsSoundschmiede/sounds/668606/) | EricsSoundschmiede |
| eng-rock_2 | [Slow Pebble Tumble.wav](https://freesound.org/people/bbrocer/sounds/398698/) | bbrocer |
| eng-rope_0 | [Rope - leash - small - stretched - tighten - woosh - metalic rattle.wav](https://freesound.org/people/ValentinPetiteau/sounds/624487/) | ValentinPetiteau |
| eng-rope_2 | [ropes](https://freesound.org/people/ssierra1202/sounds/391946/) | ssierra1202 |
| eng-splash_0 | [Waboba Moon Ball Water Splash 8](https://freesound.org/people/qubodup/sounds/867463/) | qubodup |
| eng-splash_2 | [water_splash_10shots.wav](https://freesound.org/people/vibe_crc/sounds/50623/) | vibe_crc |
| eng-steel_2 | [Metal_push door open3.wav](https://freesound.org/people/pagancow/sounds/15316/) | pagancow |
| eng-steel_4 | [Metal Shed Door Close 1](https://freesound.org/people/Yoyodaman234/sounds/334683/) | Yoyodaman234 |
| eng-zipper_0 | [Zip or Zipper noises](https://freesound.org/people/adgawrhbshbffsfgvsrf/sounds/494042/) | adgawrhbshbffsfgvsrf |
| fabric_4 | [FOLEY_Sliding fingers down cloth ribbon_1.wav](https://freesound.org/people/WilliamJMeyer/sounds/439593/) | WilliamJMeyer |
| fabric_5 | [fabric movements folley sound effects sfx clothes clothing](https://freesound.org/people/irlksn/sounds/859973/) | irlksn |
| flow_1 | [WATRUndwtr_Underwater Submerge Transition_KOLBYR_FREE SOUNDS](https://freesound.org/people/KolbyRFX/sounds/852167/) | KolbyRFX |
| gel_0 | [squishing gel between hands](https://freesound.org/people/breadparticles/sounds/575333/) | breadparticles |
| gel_1 | [Gel Squelches.wav](https://freesound.org/people/mincedbeats/sounds/593990/) | mincedbeats |
| ice_0 | [Ice Crack 1](https://freesound.org/people/j_p_higgins/sounds/262635/) | j_p_higgins |
| ice_1 | [cracking_ice.mp3](https://freesound.org/people/sunflora/sounds/665084/) | sunflora |
| lab-crumble_0 | [PiedraDesmoronandose.wav](https://freesound.org/people/Trancox/sounds/391919/) | Trancox |
| lab-crumble_1 | [Rock Smash](https://freesound.org/people/NeoSpica/sounds/512243/) | NeoSpica |
| lab-crumble_4 | [Kirkstall Rock Crumble .wav](https://freesound.org/people/rokenjocu/sounds/262118/) | rokenjocu |
| lab-crusher_0 | [200088_RossJuterbock_Marble herb grinder roll MSH-6.wav](https://freesound.org/people/RossJuterbock/sounds/543470/) | RossJuterbock |
| lab-drip_0 | [AAD WATER DRIPPING INTO WATER](https://freesound.org/people/AwenAudio/sounds/815419/) | AwenAudio |
| lab-drip_1 | [12. Single drops od water.wav](https://freesound.org/people/16G_Panska_Sand_Nikolas/sounds/498999/) | 16G_Panska_Sand_Nikolas |
| lab-drip_3 | [Water Drip Free](https://freesound.org/people/AardsReal/sounds/842164/) | AardsReal |
| lab-drip_4 | [Drop - Water](https://freesound.org/people/mattfinarelli/sounds/533146/) | mattfinarelli |
| lab-fracture_0 | [Dropping Rocks](https://freesound.org/people/iwanPlays/sounds/567250/) | iwanPlays |
| lab-glass_1 | [Wine Glass Clink1.m4a](https://freesound.org/people/RoyalRose/sounds/560299/) | RoyalRose |
| lab-glass_2 | [Wine Glass Clink2.m4a](https://freesound.org/people/RoyalRose/sounds/560267/) | RoyalRose |
| lab-gravel_1 | [pour out gravel on the stairs.wav](https://freesound.org/people/Dalibor/sounds/34175/) | Dalibor |
| lab-gravel_2 | [Gravel Pouring.wav](https://freesound.org/people/cartoonrob/sounds/588467/) | cartoonrob |
| lab-metal_3 | [Hammer metallic.wav](https://freesound.org/people/jedg/sounds/505955/) | jedg |
| lab-metal_4 | [metal hammer on metal.wav](https://freesound.org/people/Pagey1969/sounds/566045/) | Pagey1969 |
| lab-powder_1 | [Sand slidding out of shovel slowly.wav](https://freesound.org/people/XfiXy8/sounds/467301/) | XfiXy8 |
| lab-swirl_0 | [Liquid Swirl.m4a](https://freesound.org/people/JalynCatbtg/sounds/593790/) | JalynCatbtg |
| lab-water_0 | [Pouring water into a glass](https://freesound.org/people/ahamirikia/sounds/710550/) | ahamirikia |
| lab-water_1 | [Pouring water fast into a glass.wav](https://freesound.org/people/PlayPauseAndRewind/sounds/120527/) | PlayPauseAndRewind |
| lab-water_2 | [Pouring water into a glass](https://freesound.org/people/astonedf/sounds/841426/) | astonedf |
| lab-water_4 | [Water is Poured into a Glass](https://freesound.org/people/Mish7913/sounds/741348/) | Mish7913 |
| leaf_0 | [LeavesRustlingFast07](https://freesound.org/people/falcospizaetus/sounds/489941/) | falcospizaetus |
| leaf_1 | [LeavesRustling](https://freesound.org/people/MathewGuerrero/sounds/838833/) | MathewGuerrero |
| leaf_4 | [RustlingLeaves02.wav](https://freesound.org/people/Shain_T/sounds/352963/) | Shain_T |
| leaf_5 | [Rustling Leaves.wav](https://freesound.org/people/FunWithSound/sounds/406099/) | FunWithSound |
| paper_1 | [PaperCrumpling 2](https://freesound.org/people/lematt/sounds/725251/) | lematt |
| pop_2 | [WATER DRIPPING.aif](https://freesound.org/people/Englew/sounds/321168/) | Englew |
| pop_3 | [Bubbles Blowing and Popping](https://freesound.org/people/SecureSubset/sounds/796093/) | SecureSubset |
| quake_3 | [earth rumble.wav](https://freesound.org/people/Reitanna/sounds/217657/) | Reitanna |
| rock_0 | [rock falling 010.wav](https://freesound.org/people/yottasounds/sounds/232137/) | yottasounds |
| rock_2 | [Rocks Falling.wav](https://freesound.org/people/MTJohnson/sounds/426318/) | MTJohnson |
| rock_3 | [Bricks/Stones/Rocks/Gravel Falling](https://freesound.org/people/iwanPlays/sounds/567249/) | iwanPlays |
| rock_5 | [Badlands, small rocks, dropping tumbling down hill, ALBERTA, 100315.mp3](https://freesound.org/people/TRP/sounds/575449/) | TRP |
| rope_0 | [Rope under tension.WAV](https://freesound.org/people/gear_clinkz/sounds/547862/) | gear_clinkz |
| rope_4 | [rope twist,old rope being twisted in hands, tightaning rope.recorded on  H6Zoom XY capsule](https://freesound.org/people/Rinaldobowles56/sounds/708114/) | Rinaldobowles56 |
| rub_0 | [stretching a rubber band on a plastic box.mp3](https://freesound.org/people/RossVanDerH/sounds/124756/) | RossVanDerH |
| rub_2 | [Rubber Mask Stretch, Wet.wav](https://freesound.org/people/bmacphail/sounds/569533/) | bmacphail |
| soft_0 | [Fabric-Sofa-Rubbing-Movements_Mono_192000.wav](https://freesound.org/people/Sonicquinn/sounds/435830/) | Sonicquinn |
| soft_1 | [Foley_Cloth_Movement_Jacket_96khz.wav](https://freesound.org/people/Nox_Sound/sounds/555307/) | Nox_Sound |
| soft_2 | [Clothes Movements Foley](https://freesound.org/people/leonelmail/sounds/320876/) | leonelmail |
| soft_4 | [Shirt Clothing Movement](https://freesound.org/people/leonelmail/sounds/429080/) | leonelmail |
| soft_5 | [Foley - Cotton clothes rustling - Fabric movement sound.wav](https://freesound.org/people/khenshom/sounds/481075/) | khenshom |
| soil_1 | [sandfall5.wav](https://freesound.org/people/Wagna/sounds/326304/) | Wagna |
| soil_3 | [pouring sand and salt 2.mp3](https://freesound.org/people/mariethompson/sounds/516920/) | mariethompson |
| soil_4 | [rcok falls in to sand.mp3](https://freesound.org/people/SoundCollectah/sounds/158466/) | SoundCollectah |
| wet_0 | [squelching.mp3](https://freesound.org/people/tiddles451/sounds/547446/) | tiddles451 |
| wet_3 | [Feet Squelch](https://freesound.org/people/eqavox/sounds/683520/) | eqavox |
| wet_5 | [Mud squelches from child walking along woodland path](https://freesound.org/people/chris_dagorne/sounds/563155/) | chris_dagorne |
| wind_0 | [Strong Wind](https://freesound.org/people/florianreichelt/sounds/459981/) | florianreichelt |
| wind_5 | [Wind in the Gum Trees](https://freesound.org/people/Robynsveil/sounds/346909/) | Robynsveil |
| wood_0 | [clicks, knocks, twangs, scrapes, taps, metal, wood ~ foley sequence](https://freesound.org/people/CVLTIV8R/sounds/814238/) | CVLTIV8R |
| wood_2 | [Drumsticks [Pro Mark L.A. Special 2BN (hickory)] №4..wav](https://freesound.org/people/Theriavirra/sounds/319905/) | Theriavirra |
