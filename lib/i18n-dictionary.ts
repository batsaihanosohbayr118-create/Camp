/**
 * Fallback translations for content stored in the database, keyed by the exact
 * Mongolian source text. Translations entered in the admin panel always win;
 * these are used only when the matching En/Zh column is empty. If the Mongolian
 * text is edited, its entry no longer matches and the new text is shown as is.
 */
const CONTENT_TRANSLATIONS: Record<string, { en: string; zh: string }> = {
  // Destinations
  "Горхи-Тэрэлж": { en: "Gorkhi-Terelj", zh: "戈尔希-特勒尔吉" },
  "Хөвсгөл": { en: "Khuvsgul", zh: "库苏古尔" },
  "Богд Хан уул": { en: "Bogd Khan Mountain", zh: "博格达汗山" },
  "Зуунмод": { en: "Zuunmod", zh: "宗毛德" },
  "Булган": { en: "Bulgan", zh: "布尔干" },
  "Архангай": { en: "Arkhangai", zh: "后杭爱" },
  "Өвөрхангай": { en: "Uvurkhangai", zh: "前杭爱" },
  "Улаанбаатараас ойрхон, уул толгод, гол горхитой үзэсгэлэнт байгаль.": {
    en: "Beautiful nature close to Ulaanbaatar, with mountains, hills, and rivers.",
    zh: "毗邻乌兰巴托，拥有群山、丘陵与河流的秀丽自然风光。",
  },
  "Монголын \"хөх сувд\" хэмээх Хөвсгөл нуур орчмын амралтын газрууд.": {
    en: "Resorts around Lake Khuvsgul, known as Mongolia's \"blue pearl.\"",
    zh: "环绕蒙古“蓝色珍珠”库苏古尔湖的度假胜地。",
  },
  "Нийслэлийн өмнөд хэсэгт орших дархан цаазат уул, ойролцоо амралтын газрууд.": {
    en: "A protected mountain south of the capital, with resorts nearby.",
    zh: "位于首都南部的自然保护山区，周边分布着多家度假村。",
  },
  "Улаанбаатараас 45 км-т орших Төв аймгийн төв, гэр бүлийн амралтын газрууд.": {
    en: "The capital of Töv province, 45 km from Ulaanbaatar, with family-friendly resorts.",
    zh: "距乌兰巴托45公里的中央省省会，拥有多家适合家庭的度假村。",
  },
  "Ой мод, гол мөрөнд баялаг Булган аймгийн байгаль.": {
    en: "Bulgan province's nature, rich in forests and rivers.",
    zh: "布尔干省的自然风光，森林与河流资源丰富。",
  },
  "Тэрхийн цагаан нуур, халуун рашаанаараа алдартай Архангай аймаг.": {
    en: "Arkhangai province, famous for White Lake (Terkhiin Tsagaan Lake) and its hot springs.",
    zh: "以特日欣查干湖（白湖）和温泉闻名的后杭爱省。",
  },
  "Орхоны хөндий, Хархорин орчмын түүхэн дурсгалт газрууд.": {
    en: "Historic sites around the Orkhon Valley and Kharkhorin.",
    zh: "鄂尔浑河谷与哈拉和林周边的历史古迹。",
  },

  // Resort names
  "Хөвсгөл Нуур Лодж": { en: "Khuvsgul Lake Lodge", zh: "库苏古尔湖度假屋" },
  "Цагаан Нуур Ресорт": { en: "Tsagaan Nuur Resort", zh: "查干湖度假村" },
  "Тэрэлж Ресорт": { en: "Terelj Resort", zh: "特勒尔吉度假村" },
  "Богд Хан Нэйчур Ресорт": { en: "Bogd Khan Nature Resort", zh: "博格达汗自然度假村" },
  "Зуунмод Гэр Бүлийн Кэмп": { en: "Zuunmod Family Camp", zh: "宗毛德家庭营地" },
  "Горхи Эко Кэмп": { en: "Gorkhi Eco Camp", zh: "戈尔希生态营地" },
  "Архангай Рашаан Ресорт": { en: "Arkhangai Hot Spring Resort", zh: "后杭爱温泉度假村" },
  "Булган Гол Лодж": { en: "Bulgan River Lodge", zh: "布尔干河畔度假屋" },
  "Хархорум Херитаж Ресорт": { en: "Kharkhorum Heritage Resort", zh: "哈拉和林文化遗产度假村" },
  "Хатгал Нуур Кэмп": { en: "Khatgal Lake Camp", zh: "哈特嘎勒湖畔营地" },
  "Орхоны Хөндий Кэмп": { en: "Orkhon Valley Camp", zh: "鄂尔浑河谷营地" },
  "Зайсан Хилл Ритрит": { en: "Zaisan Hill Retreat", zh: "扎伊桑山丘度假村" },
  "Оршил Resort": { en: "Orshil Resort", zh: "奥尔希勒度假村" },
  "Шинэ Монгол": { en: "New Mongolia", zh: "新蒙古度假村" },
  "Монгол Шилтгээн": { en: "Mongolian Castle", zh: "蒙古城堡度假村" },
  "Харгиа Амралт": { en: "Khargia Resort", zh: "哈尔吉亚度假村" },
  "Ар гурван сайхан": { en: "Ar Gurvan Saikhan", zh: "阿尔古尔班赛汗度假村" },
  "Тэрэлж амралт": { en: "Terelj Resort", zh: "特勒尔吉度假村" },

  // Districts
  "Гачуурт": { en: "Gachuurt", zh: "加楚尔特" },
  "Тэрэлж": { en: "Terelj", zh: "特勒尔吉" },
  "Архуст": { en: "Arkhust", zh: "阿尔胡斯特" },
  "Цонжин болдог": { en: "Tsonjin Boldog", zh: "宗金博尔多格" },
  "Налайх дүүрэг": { en: "Nalaikh District", zh: "纳来哈区" },
  "Улаанбаатар": { en: "Ulaanbaatar", zh: "乌兰巴托" },

  // Addresses
  "Хатгал тосгоны ойролцоо, нуурын эрэг": { en: "Lakeshore near Khatgal village", zh: "哈特嘎勒村附近湖畔" },
  "Тэрэлжийн үндэсний цэцэрлэгт хүрээлэн": { en: "Terelj National Park", zh: "特勒尔吉国家公园" },
  "Тэрхийн цагаан нуурын эрэг": { en: "Shore of Terkhiin Tsagaan Lake", zh: "特日欣查干湖畔" },
  "Горхи-Тэрэлжийн байгалийн цогцолборт газар": { en: "Gorkhi-Terelj National Park", zh: "戈尔希-特勒尔吉国家公园" },
  "Горхи-Тэрэлжийн үндэсний цэцэрлэгт хүрээлэн": { en: "Gorkhi-Terelj National Park", zh: "戈尔希-特勒尔吉国家公园" },
  "Зуунмодын хөндий": { en: "Zuunmod Valley", zh: "宗毛德山谷" },
  "Богд Хан уулын ар бэл": { en: "Northern foothills of Bogd Khan Mountain", zh: "博格达汗山北麓" },
  "Зуунмод хотын захад": { en: "Outskirts of Zuunmod", zh: "宗毛德市郊" },
  "Горхийн хөндий": { en: "Gorkhi Valley", zh: "戈尔希山谷" },
  "Цэнхэрийн халуун рашаан": { en: "Tsenkher Hot Springs", zh: "岑赫尔温泉" },
  "Сэлэнгэ мөрний хөвөө": { en: "Bank of the Selenge River", zh: "色楞格河畔" },
  "Эрдэнэ Зуу хийдийн ойролцоо": { en: "Near Erdene Zuu Monastery", zh: "额尔德尼召寺附近" },
  "Хатгал тосгон": { en: "Khatgal village", zh: "哈特嘎勒村" },
  "Орхоны хөндий": { en: "Orkhon Valley", zh: "鄂尔浑河谷" },
  "Зайсан толгойн урд бэл": { en: "Southern foothills of Zaisan Hill", zh: "扎伊桑山南麓" },
  "Горхи-Тэрэлж орчим": { en: "Gorkhi-Terelj area", zh: "戈尔希-特勒尔吉一带" },
  "Тэрэлж орчим": { en: "Terelj area", zh: "特勒尔吉一带" },
  "Гачуурт орчим": { en: "Gachuurt area", zh: "加楚尔特一带" },
  "Гачуурт чиглэл, Хар усан тохой": { en: "Khar Usan Tokhoi, toward Gachuurt", zh: "加楚尔特方向，哈尔乌森托海" },
  "Цонжин болдог орчим": { en: "Tsonjin Boldog area", zh: "宗金博尔多格一带" },
  "Улаанбаатар хотын орчим": { en: "Ulaanbaatar area", zh: "乌兰巴托市周边" },
  "Архуст сум орчим": { en: "Arkhust area", zh: "阿尔胡斯特县一带" },
  "XCJR+GM, НД - 6 хороо, Тэрэлж, Улаанбаатар 12712": {
    en: "XCJR+GM, Nalaikh District, 6th Khoroo, Terelj, Ulaanbaatar 12712",
    zh: "XCJR+GM，乌兰巴托市纳来哈区第6分区，特勒尔吉，邮编12712",
  },

  // Resort descriptions
  "Хөвсгөл нуурын эрэг дээр байрлах тансаг зэрэглэлийн амралтын газар. Нуурын үзэмж бүхий VIP байшингууд.": {
    en: "A luxury resort on the shore of Lake Khuvsgul, with VIP houses overlooking the lake.",
    zh: "位于库苏古尔湖畔的豪华度假村，设有可欣赏湖景的VIP别墅。",
  },
  "Тансаг зэрэглэлийн глэмпинг — таны дулаан, тав тухыг хангасан орчин үеийн бүрэн тоноглогдсон майхан байшингууд.": {
    en: "Luxury glamping — modern, fully equipped tent houses that keep you warm and comfortable.",
    zh: "豪华露营体验——设施齐全的现代帐篷屋，让您温暖又舒适。",
  },
  "Тэрхийн цагаан нуур, Хорго уулын үзэсгэлэнт байгаль дунд орших амралтын газар.": {
    en: "A resort set in the beautiful nature of Terkhiin Tsagaan Lake and Khorgo volcano.",
    zh: "度假村坐落于特日欣查干湖与霍尔戈火山的秀丽自然风光之中。",
  },
  "Горхи-Тэрэлжийн байгалийн цогцолборт газарт орших уламжлалт гэр болон тав тухтай зусланг хослуулсан амралтын газар. Хад чулуу, гол, ойн үзэсгэлэнт байгаль дунд амрах боломжтой.": {
    en: "A resort in Gorkhi-Terelj National Park combining traditional gers with comfortable cabins. Relax amid beautiful rocks, rivers, and forests.",
    zh: "度假村位于戈尔希-特勒尔吉国家公园内，将传统蒙古包与舒适的度假木屋相结合。您可以在岩石、河流与森林环绕的美景中放松身心。",
  },
  "Хямд өртөгтэй, энгийн зохион байгуулалттай, оюутан залуучуудад тохиромжтой амралтын газар.": {
    en: "An affordable, simple resort well suited to students and young people.",
    zh: "价格实惠、设施简单，适合学生和年轻人的度假营地。",
  },
  "Хотоос хамгийн ойр, нэг өдрийн амралтад тохиромжтой гэр бүлийн амралтын газар.": {
    en: "A family resort very close to the city, ideal for a day trip.",
    zh: "距离市区最近的家庭度假村，非常适合一日游。",
  },
  "Хямд, хүртээмжтэй үнэтэй, хүүхэдтэй гэр бүлд тохиромжтой амралтын газар.": {
    en: "An affordable resort well suited to families with children.",
    zh: "价格亲民，适合带孩子的家庭入住的度假村。",
  },
  "Байгальд ээлтэй, энгийн зохион байгуулалттай жуулчны бааз. Морь унах, загасчлах боломжтой.": {
    en: "A simple, eco-friendly tourist camp with horse riding and fishing.",
    zh: "环保简约的旅游营地，可体验骑马和钓鱼。",
  },
  "Байгалийн халуун рашаан бүхий эрүүл мэндийн амралтын газар.": {
    en: "A wellness resort with natural hot springs.",
    zh: "拥有天然温泉的康养度假村。",
  },
  "Гол мөрний эрэг дээр орших, загасчлал болон морь унахад тохиромжтой амралтын газар.": {
    en: "A riverside resort ideal for fishing and horse riding.",
    zh: "位于河畔的度假村，适合钓鱼和骑马。",
  },
  "Эрдэнэ Зуу хийдийн ойролцоо орших, түүх соёлын аяллын цэг дэх тав тухтай амралтын газар.": {
    en: "A comfortable resort near Erdene Zuu Monastery, in a historical and cultural destination.",
    zh: "位于额尔德尼召寺附近的舒适度假村，地处历史文化旅游胜地。",
  },
  "Гэр бүлийн амралтад тохиромжтой, нуурын хажууд орших энгийн боловч тав тухтай бааз.": {
    en: "A simple but comfortable lakeside camp, ideal for family holidays.",
    zh: "位于湖畔、简约而舒适的营地，适合家庭度假。",
  },
  "Түүхэн дурсгалт Хархорин хотын ойролцоо, нүүдэлчдийн соёлыг мэдрэх боломжтой бааз.": {
    en: "A camp near the historic town of Kharkhorin where you can experience nomadic culture.",
    zh: "营地邻近历史名城哈拉和林，可亲身体验游牧文化。",
  },
  "Хотын төвөөс машинаар 20 минутын зайд орших тансаг VIP амралтын газар.": {
    en: "A luxury VIP resort 20 minutes by car from the city center.",
    zh: "距市中心20分钟车程的豪华VIP度假村。",
  },
  "Горхи-Тэрэлж орчимд байрлах зочид буудал, амралтын газар.": {
    en: "A hotel and resort in the Gorkhi-Terelj area.",
    zh: "位于戈尔希-特勒尔吉一带的酒店兼度假村。",
  },
  "Горхи-Тэрэлжид байрлах Жуулчин группын амралтын газар.": {
    en: "A Juulchin Group resort in Gorkhi-Terelj.",
    zh: "Juulchin集团旗下、位于戈尔希-特勒尔吉的度假村。",
  },
  "Горхи-Тэрэлж дэх амралтын газар.": {
    en: "A resort in Gorkhi-Terelj.",
    zh: "位于戈尔希-特勒尔吉的度假村。",
  },
  "Горхи-Тэрэлж орчимд байрлах амралтын газар.": {
    en: "A resort in the Gorkhi-Terelj area.",
    zh: "位于戈尔希-特勒尔吉一带的度假村。",
  },
  "Горхи-Тэрэлж орчимд байрлах уулын амралтын газар.": {
    en: "A mountain resort in the Gorkhi-Terelj area.",
    zh: "位于戈尔希-特勒尔吉一带的山间度假村。",
  },
  "Гэр бүлд тохиромжтой, Горхи-Тэрэлж дэх амралтын газар.": {
    en: "A family-friendly resort in Gorkhi-Terelj.",
    zh: "位于戈尔希-特勒尔吉、适合家庭入住的度假村。",
  },
  "Тэрэлж орчимд байрлах амралтын газар.": {
    en: "A resort in the Terelj area.",
    zh: "位于特勒尔吉一带的度假村。",
  },
  "Гачуурт тосгонд байрлах амралтын газар.": {
    en: "A resort in Gachuurt village.",
    zh: "位于加楚尔特村的度假村。",
  },
  "Гачуурт дэх амралтын газар.": {
    en: "A resort in Gachuurt.",
    zh: "位于加楚尔特的度假村。",
  },
  "Гачуурт дэх зочид буудал, амралтын газар.": {
    en: "A hotel and resort in Gachuurt.",
    zh: "位于加楚尔特的酒店兼度假村。",
  },
  "Гачуурт чиглэлд, Хар усан тохойн ойролцоо, Туул голын эрэг дээр байрлах амралтын газар. 80 хүн хүлээн авах чадалтай, гэр болон байшин сууцтай, хоолтой. Тоглоомын талбай, спортын талбай (хөлбөмбөг, сагсан бөмбөг, гар бөмбөг), нээлттэй BBQ талбай, хамгаалалттай зогсоолтой.": {
    en: "A resort on the bank of the Tuul River near Khar Usan Tokhoi, toward Gachuurt. It hosts up to 80 guests in gers and houses, with meals available. Facilities include a playground, sports grounds (football, basketball, volleyball), an open BBQ area, and guarded parking.",
    zh: "度假村位于加楚尔特方向、哈尔乌森托海附近的图勒河畔。可接待80人，提供蒙古包和房屋住宿及餐饮。设有儿童游乐场、运动场地（足球、篮球、排球）、露天烧烤区和有人看管的停车场。",
  },
  "Цонжин болдог орчимд байрлах амралтын газар.": {
    en: "A resort in the Tsonjin Boldog area.",
    zh: "位于宗金博尔多格一带的度假村。",
  },
  "Улаанбаатар хотын орчимд байрлах амралтын газар.": {
    en: "A resort in the Ulaanbaatar area.",
    zh: "位于乌兰巴托市周边的度假村。",
  },
  "Архуст сум дахь жуулчны бааз.": {
    en: "A tourist camp in Arkhust.",
    zh: "位于阿尔胡斯特县的旅游营地。",
  },
  "Горхи Тэрэлжийн Байгалийн Цогцолбор газарт уул ус, ой модныхоо хаяанд байрладаг, цэвэрхэн тохилог амралтын газар. Байгууллага, анги хамт олон, найз нөхөд, гэр бүлээрээ ирж, үзэсгэлэнт байгалийн сайхан, эрүүл цэвэр агаарт тав тухтай амрах боломжтой. Нэг ээлжиндээ 100-150 хүн хүлээн авах чадалтай, 10 гаруй жил тасралтгүй үйл ажиллагаа явуулж байгаа туршлагатай. Амт чанар сайтай хоол унд, хорхог боодог болон бусад үйлчилгээ үзүүлнэ.": {
    en: "A clean, cozy resort at the foot of the mountains and forests of Gorkhi-Terelj National Park. Come with your company, class, friends, or family and relax in beautiful nature and fresh air. It hosts 100-150 guests at a time and has been operating continuously for over 10 years. Tasty meals, khorkhog, boodog, and other services are available.",
    zh: "度假村位于戈尔希-特勒尔吉国家公园，依山傍林，整洁舒适。无论是公司团体、班级、朋友还是家庭，都可以在优美的自然风光与清新空气中惬意休憩。每期可接待100至150人，已连续经营10余年，经验丰富。提供美味餐饮、石头烤肉（Khorkhog）、传统整烤（Boodog）及其他服务。",
  },
  "Морин аялал, теннис, бильярд, сагсан бөмбөг, волейболын талбайтай амралтын газар.": {
    en: "A resort with horse riding, tennis, billiards, and basketball and volleyball courts.",
    zh: "提供骑马、网球、台球，并设有篮球场和排球场的度假村。",
  },
  "Горхи-Тэрэлжийн үндэсний цэцэрлэгт хүрээлэнд, Улаанбаатараас 44 км-т байрлах тансаг зэрэглэлийн амралтын газар.": {
    en: "A luxury resort in Gorkhi-Terelj National Park, 44 km from Ulaanbaatar.",
    zh: "位于戈尔希-特勒尔吉国家公园内、距乌兰巴托44公里的豪华度假村。",
  },

  // Accommodation names
  "Гэр": { en: "Ger", zh: "蒙古包" },
  "Монгол гэр": { en: "Mongolian ger", zh: "传统蒙古包" },
  "Стандарт гэр": { en: "Standard ger", zh: "标准蒙古包" },
  "Энгийн гэр": { en: "Basic ger", zh: "简易蒙古包" },
  "Нуурын гэр": { en: "Lake ger", zh: "湖畔蒙古包" },
  "Нуурын эрэг гэр": { en: "Lakeshore ger", zh: "湖畔蒙古包" },
  "Түүхэн загварын гэр": { en: "Historic-style ger", zh: "历史风格蒙古包" },
  "Байшин": { en: "House", zh: "度假房屋" },
  "Гэр бүлийн байшин": { en: "Family house", zh: "家庭别墅" },
  "VIP байшин": { en: "VIP house", zh: "VIP别墅" },
  "VIP нуурын байшин": { en: "VIP lake house", zh: "VIP湖景别墅" },
  "Майхан": { en: "Tent", zh: "帐篷" },

  // Accommodation facilities
  "Нуурын үзэмж": { en: "Lake view", zh: "湖景" },
  "Зуух": { en: "Stove", zh: "火炉" },
  "Саун": { en: "Sauna", zh: "桑拿" },
  "Тагт": { en: "Balcony", zh: "阳台" },
  "Халуун ус": { en: "Hot water", zh: "热水" },
  "Шилэн таазтай": { en: "Glass ceiling", zh: "玻璃屋顶" },
  "Тансаг тавилга": { en: "Luxury furniture", zh: "豪华家具" },
  "Ор, дэрний хэрэгсэл": { en: "Bedding", zh: "床上用品" },
  "Угаалгын өрөө": { en: "Bathroom", zh: "卫浴间" },
  "Гал тогоо": { en: "Kitchen", zh: "厨房" },
  "Тоглоомын талбай": { en: "Playground", zh: "儿童游乐场" },
  "Унтлагын уут түрээслэх": { en: "Sleeping bag rental", zh: "睡袋租赁" },
  "Рашаан ус": { en: "Hot spring water", zh: "温泉水" },
  "Бассейн": { en: "Swimming pool", zh: "游泳池" },
};

export function translateContent(locale: string, text: string) {
  if (locale !== "en" && locale !== "zh") return text;
  return CONTENT_TRANSLATIONS[text.trim()]?.[locale] ?? text;
}
