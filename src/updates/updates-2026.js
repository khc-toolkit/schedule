// classes
import UpdateItem from "../classes/UpdateItem.class";

// constants
import ROUTES from "../constants/routes";

// images
import updatesImages from "./updatesImages";

const updates = [
  new UpdateItem("1.23.0")
    .text("Ծրագիրն անցել է միջոցառումների ռեժիմի")
    .text("Բարելավվել է «Ընդհանուր ինֆո» և «Կարգավորումներ» էջերի UI/UX-ը")
    .text(
      "Տվյալների էջում ավելացվել է չօգտագործվող տվյալները ջնջելու հնարավորություն",
    ),

  new UpdateItem("1.22.1")
    .text("Ավելացվել է անհատական աշխատանքների համար նախատեսված էջ")
    .link(ROUTES.TASKS, "Բացել էջը"),

  new UpdateItem("1.22.0")
    .text("Ինֆոյի էջը տեղափոխվել է «Ընդհանուր ինֆո» բաժին")
    .text("«Ընդհանուր ինֆո» էջը բաժանվել է առանձին բաժինների")
    .text("Ավելացվել է նոր էջ՝ անհատական աշխատանքի ռեսուրսների համար"),

  new UpdateItem("1.21.1")
    .text("Միացված է ամանորյա թեման")
    .text("Ավելացված են լույսեր")
    .text("Ավելացված է ձյուն")
    .text("Ավելացված է ձյունը անջատելու կարգավորում")
    .text("Ավելացված է լույսերն անջատելու կարգավորում"),

  new UpdateItem("1.21.0")
    .text("Հեռացվել է թեմաները փոխելու հնարավորությունը։")
    .text("Թարմացվել են մի քանի էլեմենտների ոճերը։"),

  new UpdateItem("1.20.0")
    .text("Դասի քարտում ավելացվել են պատկերակներ։")
    .text("Ավելացվել է պատկերակներն անջատելու կարգավորում։")
    .text("Ավելացվել է «Ընդհանուր տեղեկություն» էջը։"),

  new UpdateItem("1.19.2")
    .text("Ավելացվել է Frost նոր թեման։")
    .img(updatesImages.themeFrost),

  new UpdateItem("1.19.1").text("Ուղղվել է ժամանակաչափի սխալը։"),

  new UpdateItem("1.19.0")
    .text("Թարմացվել է դասացուցակը։")
    .text("Հեռացվել է հավելվածի ռեժիմը փոխելու հնարավորությունը։"),

  new UpdateItem("1.18.0")
    .text(
      "Միջոցառումների էջում այժմ ցուցադրվում է, թե որքան ժամանակ է մնացել մինչև միջոցառման մեկնարկը։",
    )
    .text("Վերամշակվել է միջոցառումների էջի UI/UX-ը։")
    .img(updatesImages.eventsImg),

  new UpdateItem("1.17.0")
    .text(
      "Կարգավորումների էջում ավելացվել են հավելվածի ռեժիմը փոխելու կոճակներ։",
    )
    .img(updatesImages.modeImg),

  new UpdateItem("1.16.2")
    .text(
      "Տեղեկությունների էջում «Տեսնել ավելին» կոճակի բարձրությունը մեծացվել է։",
    )
    .text(
      "Տվյալների էջի դասավորությունը թարմացվել է․ տվյալներն այժմ հավասարեցվում են ձախ և աջ եզրերին։",
    )
    .text(
      "Ուղղվել է նավիգացիայի վահանակում նորությունների կարմիր ցուցիչի թափանցիկության խնդիրը։",
    ),

  new UpdateItem("1.16.1")
    .text("Թարմացվել են Artemis II, Moon և Glass թեմաների ակցենտային գույները։")
    .text("Ուղղվել են տարբեր սխալներ։"),

  new UpdateItem("1.16.0")
    .text("Ավելացվել է Artemis II նոր թեման։")
    .img(updatesImages.artemis2Img),

  new UpdateItem("1.15.0")
    .text("Ավելացվել է Moon նոր թեման։")
    .img(updatesImages.themeMoonImg),

  new UpdateItem("1.14.0")
    .text("Հավելվածը տեղափոխվել է նոր դոմեն։")
    .text("Ավելացվել է թարմացումների պատմությունը դիտելու հնարավորություն։"),

  new UpdateItem("1.13.0").text(
    "Ավելացվել է localStorage-ում պահվող տվյալները դիտելու հնարավորություն։",
  ),

  new UpdateItem("1.12.0")
    .text("Կարգավորումների բաժինը բաժանվել է առանձին էջերի։")
    .text("Թարմացվել են ակտիվ օրվա ոճերը։")
    .text("Թարմացվել են թեմաների ակցենտային գույները։")
    .text("Թարմացվել են անջատիչների ոճերը։"),

  new UpdateItem("1.11.0").text(
    "Էջերի անվանումներն այժմ ցուցադրվում են վերնագրի հատվածում։",
  ),

  new UpdateItem("1.10.0").text(
    "Ավելացվել է տվյալների կարգավորման գործառույթ։",
  ),

  new UpdateItem("1.9.0").text(
    "Ավելացվել է լսարանի համարը ցուցադրելու կարգավորում։",
  ),

  new UpdateItem("1.8.0")
    .text("Բարելավվել է նավիգացիայի UI/UX-ը։")
    .img(updatesImages.panel7Img),

  new UpdateItem("1.7.0")
    .text("Ավելացվել է Testet նոր թեման։")
    .text("Ավելացվել է Cyber Slate նոր թեման։")
    .img(updatesImages.themesZImg),

  new UpdateItem("1.6.0").text("Ավելացվել է «Միջոցառումներ» (Events) էջը։"),

  new UpdateItem("1.5.0")
    .text("Վերափոխվել է նավիգացիայի UI/UX-ը։")
    .img(updatesImages.panel6Img),

  new UpdateItem("1.4.1")
    .text("Ավելացվել է Matrix նոր թեման։")
    .img(updatesImages.themeMatrixImg),

  new UpdateItem("1.4.0").text(
    "Թեմայի նախադիտման քարտում ավելացվել է աջ եզրագիծ։",
  ),

  new UpdateItem("1.3.0")
    .text("Ավելացվել է Gold & Black նոր թեման։")
    .img(updatesImages.themeGoldBlackImg),

  new UpdateItem("1.2.0")
    .text("Ներդրվել է նավիգացիայի նոր ձևավորում։")
    .img(updatesImages.panel5Img),

  new UpdateItem("1.1.0")
    .text("Ավելացվել է «Կարգավորումներ» էջը։")
    .img(updatesImages.panel4Img),

  new UpdateItem("1.0.0")
    .text("Հավելվածի առաջին պաշտոնական թողարկումը։")
    .text("Վերափոխվել է նավիգացիայի UI/UX-ը։")
    .img(updatesImages.panel3Img),

  new UpdateItem("0.3.4")
    .text("Ավելացվել է «Թեմաներ» էջը։")
    .img(updatesImages.themesImg),

  new UpdateItem("0.3.3")
    .text("Ավելացվել է Glass նոր թեման։")
    .img(updatesImages.theme3Img),

  new UpdateItem("0.3.2")
    .text("Ուղղվել են մի շարք սխալներ։")
    .text("Փոխվել է Space թեմայի ֆոնը։")
    .text("Հեռացվել են ավարտված դասերը։"),

  new UpdateItem("0.3.1")
    .text("Ավելացվել են համարիչի և հայտարարի կոճակները։")
    .text("Թարմացվել է դասացուցակը։"),

  new UpdateItem("0.3.0")
    .text("Հավելվածը թարգմանվել է հայերեն։")
    .text("Թարմացվել է Lesson բաղադրիչի UI/UX-ը։")
    .img(updatesImages.lessonCard2Img),

  new UpdateItem("0.2.3")
    .text("Բարելավվել է Lesson բաղադրիչի UI/UX-ը։")
    .img(updatesImages.lessonCardImg),

  new UpdateItem("0.2.2").text("Ավելացվել են իրական դասեր։"),

  new UpdateItem("0.2.1").text("Թարմացվել են բետա հրավերի նամակի ոճերը։"),

  new UpdateItem("0.2.0")
    .text("Թարմացվել է բոլոր կոճակների UI/UX-ը։")
    .text("Ավելացվել է ամբողջ շաբաթվա դասացուցակը։")
    .text("Ավելացվել են նոր թեմաներ։")
    .img(updatesImages.weekComponentImg)
    .img(updatesImages.theme2Img),

  new UpdateItem("0.1.0")
    .text("Ստեղծվել է նախագծի հիմնական տեսքը։")
    .text("Ավելացվել է թեմայի ընտրության ընտրացանկը։")
    .img(updatesImages.themeImg),
];

export default updates;
