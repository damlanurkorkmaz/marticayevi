import type { Day } from '../types';
import { A, bg, bond, D, flag, hide, N, say, show, yusufDaily } from './helpers';

// ---------------------------------------------------------------------------
// 2. YAZ — "Yazlık Sinema"
// Deniz reopens the open-air cinema next to the café, closed since a fire in
// 1971. A reel labelled "Ş. için" leads to Şükran's lost fiancé, the
// projectionist Orhan, whom the town remembers as an arsonist. The truth: he
// burned his own cinema for the insurance money and sent it, unsigned, to pay
// for Şükran's mother's surgery, then left so no one would know the price.
// Dates: Şükran was born in 1952, Orhan in 1942; the film was shot in 1970.
// ---------------------------------------------------------------------------

const S = 2;

// ---------------------------------------------------------------- PROLOG ----

const d1: Day = {
  n: 29, summer: S, chapter: 6, title: 'Perde', weekday: 'Salı',
  morning: [
    {
      t: 'if', flag: 'son_kepenk',
      then: [
        bg('liman'),
        A('otobus_gelir'),
        N('Bir yıl önce dükkânı satmıştın. İstanbul’daki alıcı kışın vazgeçti. Bir sabah Yusuf Amca’dan tek satırlık bir mektup geldi: “Kepenk seni bekliyor.”'),
        N('Ve işte yine haziran, yine Yalıçam iskelesi.'),
        bg('cayevi'),
        A('kepenk_ac'),
      ],
      else: [
        bg('cayevi'),
        A('kepenk_ac'),
        N('Kış geçti. Çay evi kışın da açık kaldı; fırtınalı günlerde balıkçılar, yağmurlu akşamlarda Şükran Hala. Ve işte yine haziran.'),
      ],
    },
    {
      t: 'if', flag: 'dede_dedi',
      then: [say('yusuf', 'Günaydın, torun. Bu sabah çay benden.')],
      else: [say('yusuf', 'Günaydın. Çay hazır mı?')],
    },
    N('Pencereden bakınca çay evinin hemen yanındaki duvarın ardında, yarısı yıkılmış koca bir beyaz perde görünüyor.'),
    D('Yusuf Amca, şu duvarın ardında ne var? Bir yıldır merak ediyorum.'),
    say('yusuf', 'Yalı Sineması. Yazlık sinemaydı. 1971’de yandı. O günden beri kimse kapısını açmadı.'),
  ],
  visits: [
    {
      who: 'elif',
      arrive: [
        N('Elif kapıdan giriyor. Bir yılda boyu uzamış, saçını kestirmiş. Telefonu hâlâ elinde.'),
        say('elif', 'Döndük! Kanal 1.200 abone oldu, haberin olsun. Bu yazın konusu belli: Yalı Sineması. Limonata lütfen.'),
      ],
      wants: 'limonata',
      right: [bond('elif'), say('elif', 'Bir yıl geçmiş, tadı hiç değişmemiş.')],
      wrong: [say('elif', 'Bir yılda bunu mu unuttun?')],
      after: [
        say('elif', 'Köy sinemayı onaracak birini arıyormuş. Bekçi evini kurtardık ya, sıra sinemada. Muhtarlık kimin işleteceğini soruyor.'),
      ],
    },
    {
      who: 'hilmi',
      arrive: [
        {
          t: 'if', flag: 'hilmi_istifa',
          then: [N('Hilmi içeri giriyor. Artık muhtar değil ama köy işlerinden kopamamış. Elinde bir dosya.')],
          else: [N('Muhtar Hilmi içeri giriyor. Elinde tozlu bir dosya.')],
        },
        say('hilmi', 'Ballı adaçayı. Ve bir teklif. Bu sefer satmak için değil, açmak için.'),
      ],
      wants: 'adacayi',
      right: [bond('hilmi')],
      wrong: [say('hilmi', 'Olsun, olsun.')],
      after: [
        say('hilmi', 'Sinemanın arsası köyün. Kim temizler, açarsa beş yıl ona veriyoruz. Kira yok. Çay evinin yanında, senden uygun kim olur?'),
        {
          t: 'choice', prompt: 'Ne diyeceksin?',
          options: [
            { text: '“Açalım. Yazlık sinema kasabaya yakışır.”', then: [say('hilmi', 'Biliyordum! Anahtarlar burada. Yani anahtar yok, kapı zaten yok. Ama niyet burada.'), bond('hilmi'), flag('sinema_evet')] },
            { text: '“Önce bir bakayım.”', then: [say('hilmi', 'Bak, bak. Ama bakan âşık olur, benden söylemesi.'), flag('sinema_evet')] },
          ],
        },
      ],
    },
  ],
  evening: [
    bg('sinema'),
    N('Akşamüstü sinemanın paslı kapısını itiyorsun. Duvara yaslanmış perde, sıra sıra paslı sandalyeler, aralarında otlar. Duvarlarda begonviller.'),
    N('Arkada küçük, kararmış bir oda: makine dairesi. İçeride eriyip şekli bozulmuş eski bir projektör.'),
    N('Projektörün yanında, isle kaplı yuvarlak bir teneke kutu. Kapağını açıyorsun. İçinde bir film makarası.'),
    { t: 'item', id: 'makara', name: 'Film makarası: “Ş. için”' },
    N('Makaranın üstüne bir kâğıt yapıştırılmış. Solmuş bir el yazısı: “Ş. için.”'),
    flag('makara'),
    N('Arkandan aksak bir ayak sesi. Yusuf Amca kapıda duruyor. Projektöre bakınca yüzü değişiyor.'),
    say('yusuf', 'Bu makineyi Orhan kullanırdı. Makinist. Benim gençlik arkadaşım.'),
    say('yusuf', 'Yangından sonra kasabadan gitti. Kimse bir daha adını anmadı. Benim adımı anmadıkları gibi.'),
  ],
  night: [
    bg('sinema'),
    N('Gece perdenin önündeki paslı sandalyelerden birine oturuyorsun. Perdede yalnızca ay ışığı.'),
    { t: 'card', title: 'Yalı Sineması', subtitle: '1971’den beri kapalı' },
  ],
};

const d2: Day = {
  n: 30, summer: S, chapter: 6, title: 'Makinist', weekday: 'Çarşamba',
  morning: [
    bg('cayevi'),
    N('Makarayı tezgâhın üstüne koydun. Gelen geçen herkes bir göz atıyor. Kimse ona dokunmuyor.'),
  ],
  visits: [
    yusufDaily([say('yusuf', 'Orhan’la ikimiz kasabanın iki yalnızıydık. Ben fenerde, o makine dairesinde. Işıkla çalışırdık ikimiz de.')]),
    {
      who: 'kemal',
      arrive: [say('kemal', 'Ihlamur evladım. Duydum ki sinemayı açıyormuşsun.')],
      wants: 'ihlamur',
      right: [bond('kemal')],
      wrong: [say('kemal', 'Neyse, bugün ben de dalgınım.')],
      after: [
        say('kemal', 'O yangın gecesi yedi yaşındaydım. Babamın dükkânının penceresinden gördüm. Sinemadan alevler yükseliyordu.'),
        say('kemal', 'Biri koşarak çıktı. Orhan Abi. Elinde bir zarf vardı, göğsüne bastırmıştı. Herkes “kundakçı kaçıyor” dedi.'),
        say('kemal', 'Ben hep şunu düşündüm: kundakçı neden yangından bir zarfı kurtarır?'),
        flag('zarf_hatirasi'),
      ],
    },
    {
      who: 'sukran',
      arrive: [say('sukran', 'Harman yavrum. Ne o tezgâhın üstündeki teneke?')],
      wants: 'harman',
      right: [bond('sukran')],
      wrong: [say('sukran', 'Olsun yavrum.')],
      after: [
        D('Sinemanın makine dairesinde bulduk. Yusuf Amca, Orhan diye birinin olduğunu söyledi.'),
        N('Şükran Hala’nın elindeki bardak havada duruyor. Bir şey diyecek gibi oluyor. Sonra bardağı yavaşça tabağına bırakıyor.'),
        say('sukran', 'Ben kalkayım yavrum. Başım ağrıdı birden.'),
        N('Harmanının yarısı bardakta kalıyor. Şükran Hala hiçbir zaman harmanını yarım bırakmaz.'),
        flag('sukran_kacti2'),
      ],
    },
  ],
  chapterEnd: {
    title: '2. yazın prologu bitti',
    text: 'Üstünde “Ş. için” yazan bir film makarası. Kasaba bir makinisti kundakçı diye hatırlıyor. Kemal o gece onu bir zarfı göğsüne bastırırken görmüş. Ve Şükran Hala o adı duyunca harmanını yarım bıraktı.',
  },
};

// ------------------------------------------------- BÖLÜM 1 · İLK GÖSTERİM ----

const d3: Day = {
  n: 31, summer: S, chapter: 7, title: 'Restoratör', weekday: 'Perşembe',
  morning: [
    bg('cayevi'),
    N('Elif’in kanalına bir mesaj gelmiş: İzmir’den bir film arşivcisi, yanık makarayı görmek istiyor. Öğlene doğru kapıda.'),
  ],
  visits: [
    yusufDaily(),
    {
      who: 'selin',
      arrive: [
        { t: 'enter', who: 'selin' },
        N('Kısa siyah saçlı, kemik gözlüklü bir kadın giriyor. Sırtında bir çanta, cebinden beyaz pamuk eldivenler sarkıyor.'),
        say('selin', 'Selin. Film restoratörüyüm, İzmir Film Arşivi. Elif’in videosunu gördüm. Önce soğuk bir şey, sonra makara.'),
      ],
      wants: 'limonata',
      right: [bond('selin'), say('selin', 'Hayat kurtardınız. İzmir’den buraya yol, film kadar uzun.')],
      wrong: [say('selin', 'Sıcak mı bu? Neyse, ben her şeye alışığım.')],
      after: [
        N('Selin eldivenlerini takıyor. Makarayı ışığa tutuyor, kenarlarını parmak ucuyla kokluyor.'),
        say('selin', 'Asetat film, 1970 civarı, 8 milimetre amatör çekim. Dış katmanlar yanmış ama ortası sağlam. Kurtarabilirim.'),
        say('selin', 'Bir de size bir tarif vereyim. Arşivde sıcaktan bayılmamak için bunu içeriz.'),
        { t: 'recipe', id: 'buzlu' },
        say('selin', 'Ben bir hafta buradayım. Bundan bol yaparsanız makaranız da ben de mutlu oluruz.'),
        flag('selin_geldi'),
      ],
    },
    {
      who: 'elif',
      arrive: [say('elif', 'Selin Abla geldi mi?! Limonata, heyecandan.')],
      wants: 'limonata',
      right: [bond('elif')],
      wrong: [say('elif', 'Heyecandan fark etmedim.')],
      after: [say('elif', 'Bir sinema açılacak ve içinde elli yıllık bir film var. Bu kanalın tarihindeki en iyi yaz olacak.')],
    },
  ],
  evening: [
    bg('sinema'),
    N('Akşam sinemada iş başı. Kemal Usta sandalyeleri onarıyor, Cevdet perdeyi germek için halat getirmiş, Elif otları yoluyor.'),
    {
      t: 'if', flag: 'baris',
      then: [N('Yusuf Amca ile Cevdet perdenin iki ucundan aynı halatı çekiyorlar. Bir yıl önce bu kasabada kimse buna inanmazdı.')],
      else: [N('Cevdet halatı perdeye bağlıyor. Yusuf Amca biraz ötede, sandalyelerin tozunu alıyor. İkisi de aynı sinemada, ayrı köşelerde.')],
    },
  ],
};

const d4: Day = {
  n: 32, summer: S, chapter: 7, title: 'Sandalyeler', weekday: 'Cuma',
  morning: [
    bg('cayevi'),
    N('Selin çay evinin arka odasını laboratuvara çevirmiş. Masada büyüteç, makara, bir kutu pamuk eldiven.'),
  ],
  visits: [
    yusufDaily(),
    {
      who: 'selin',
      arrive: [say('selin', 'Buzlu çay. Bol buz. Bütün gece kare saydım.')],
      wants: 'buzlu',
      right: [bond('selin'), say('selin', 'İşte bu. Bunun için yine gelirim.')],
      wrong: [say('selin', 'Bu buzlu çay değil ama… şu an içine buz atsanız su bile içerim.')],
      after: [
        say('selin', 'İlk otuz saniyeyi kurtardım. Yarın akşam ilk gösterimde perdeye yansıtırız istersen. Bu filmin perdeye ihtiyacı var.'),
        {
          t: 'choice', prompt: 'Ne diyeceksin?',
          options: [
            { text: '“Önce biz izleyelim. Kimseye ait bir şey olabilir.”', then: [say('selin', 'Haklısın. Arşivcinin ilk kuralı: film kimin, önce onu bul.'), bond('selin'), flag('once_biz')] },
            { text: '“Bütün kasaba izlesin. Belki tanıyan çıkar.”', then: [say('selin', 'Cesur. Ama doğru olabilir. Tanıyanlar genelde kalabalıkta susar ama yüzleri konuşur.'), flag('herkes_izlesin')] },
          ],
        },
      ],
    },
    {
      who: 'cevdet',
      arrive: [say('cevdet', 'Kahve. Perdenin halatlarını bağladım. Dalga geçmesin diye çifte düğüm.')],
      wants: 'kahve',
      right: [bond('cevdet')],
      wrong: [say('cevdet', 'Neyse.')],
      after: [say('cevdet', 'Çocukken bu sinemanın önünden geçerken annem elimi sıkardı. “Orası yanık yer” derdi. Ne demek istediğini bilmezdim.')],
    },
  ],
};

const d5: Day = {
  n: 33, summer: S, chapter: 7, title: 'İlk Gösterim', weekday: 'Cumartesi',
  morning: [
    bg('cayevi'),
    N('Kasabanın her kapısına Elif’in el yazısıyla bir afiş asılmış: “Yalı Sineması açılıyor. Bu akşam. Çay ikramı Martı Çay Evi’nden.”'),
  ],
  visits: [
    yusufDaily(),
    {
      who: 'kemal',
      arrive: [say('kemal', 'Ihlamur. Kırk iki sandalye onardım. Sırtım iki sandalye kadar ağrıyor.')],
      wants: 'ihlamur',
      right: [bond('kemal')],
      wrong: [say('kemal', 'Olsun.')],
    },
    {
      who: 'sukran',
      arrive: [say('sukran', 'Harman yavrum. Bu akşam… gelmeyeceğim galiba. Gözlerim gece iyi görmüyor.')],
      wants: 'harman',
      right: [bond('sukran')],
      wrong: [say('sukran', 'Olsun yavrum.')],
      after: [N('Gözlükleri her zamanki gibi burnunun ucunda. Gece ne kadar iyi görmediğini kimse bilmiyor.')],
    },
  ],
  evening: [
    bg('sinema_gece'),
    N('Akşam. Ampuller yanıyor, sandalyeler dolu. Kemal’in ödünç verdiği eski bir projektör vızıldıyor. Perdede eski, siyah beyaz bir aşk filmi.'),
    N('Film bitince alkış. Sonra Selin ayağa kalkıyor, elinde küçük bir makara.'),
    {
      t: 'if', flag: 'herkes_izlesin',
      then: [
        say('selin', 'Size bir şey daha göstereceğiz. Bu sinemanın makine dairesinde bulundu. Otuz saniye. 1970.'),
        show('film_kare'),
        N('Perdede titrek, sararmış görüntüler. Bir bahçe, beyaz bir duvak, arkası dönük genç bir kadın. Sonra görüntü kararıyor. Yanık.'),
        N('Kalabalıkta bir uğultu. Ama en arkadaki sandalyede biri ayağa kalkıp karanlıkta hızla uzaklaşıyor. Başında bir tülbent.'),
        hide,
        flag('sukran_gordu'),
      ],
      else: [
        N('Kalabalık dağıldıktan sonra perde başında sadece sen, Selin ve Elif kalıyorsunuz. Selin makarayı takıyor.'),
        show('film_kare'),
        N('Perdede titrek, sararmış görüntüler. Bir bahçe, beyaz bir duvak, arkası dönük genç bir kadın. Sonra görüntü kararıyor. Yanık.'),
        hide,
        say('elif', 'Bir nişan ya da düğün hazırlığı. Ama kimin?'),
      ],
    },
  ],
  chapterEnd: {
    title: 'Bölüm 1 sonu',
    text: 'Yalı Sineması elli yıl sonra ilk kez açıldı. Makaradaki ilk otuz saniye bir düğün hazırlığını gösteriyor. Gelinin yüzü görünmüyor. Bölüm 2’de: Kundakçı.',
  },
};

// ------------------------------------------------------ BÖLÜM 2 · KUNDAKÇI ----

const d6: Day = {
  n: 34, summer: S, chapter: 8, title: 'Dedikodu', weekday: 'Pazar',
  morning: [
    bg('cayevi'),
    N('Pazar sabahı kasabada tek konu var: sinema. Masalarda aynı cümle dolaşıyor: “Orhan yaktı, Orhan kaçtı.”'),
  ],
  visits: [
    {
      who: 'hilmi',
      arrive: [say('hilmi', 'Ballı adaçayı. Ve muhtarlığın tozlu dolabından bir şey.')],
      wants: 'adacayi',
      right: [bond('hilmi')],
      wrong: [say('hilmi', 'Olsun.')],
      after: [
        show('sigorta'),
        say('hilmi', 'Sinemanın 1971 sigorta poliçesi. Yangından iki ay önce yaptırılmış. Sahibi: Orhan Demir. Yangından bir hafta sonra ödenmiş.'),
        D('Sinema Orhan’ın muydu?'),
        say('hilmi', 'Babasından kalmış. Yani adam kendi sinemasını yakmış, parayı almış, kaçmış. Kasaba bu yüzden affetmedi.'),
        hide,
        { t: 'item', id: 'sigorta', name: 'Yalı Sineması’nın 1971 sigorta poliçesi' },
        flag('sigorta'),
      ],
    },
    {
      who: 'cevdet',
      arrive: [say('cevdet', 'Kahve. Herkes Orhan’ı konuşuyor. Bir yıl önce Yusuf Amca’yı konuşuyorlardı.')],
      wants: 'kahve',
      right: [bond('cevdet')],
      wrong: [say('cevdet', 'Neyse.')],
      after: [
        say('cevdet', 'Ben artık kasabanın dedikodusuna inanmıyorum. Bir kere yanıldık. Elli yıl yanıldık.'),
        {
          t: 'choice', prompt: 'Ne diyeceksin?',
          options: [
            { text: '“Haklısın. Önce Orhan’ın kendisini bulmalıyız.”', then: [say('cevdet', 'Bulursan söyle. Bu sefer dinleyen ben olayım.'), bond('cevdet'), flag('orhani_bul')] },
            { text: '“Ama sigortayı alıp kaçmış, bu bir gerçek.”', then: [say('cevdet', 'Gerçek. Ama gerçeğin yarısı. Babamın seyir defterinden öğrendim bunu.'), flag('orhani_bul')] },
          ],
        },
      ],
    },
    yusufDaily(),
  ],
};

const d7: Day = {
  n: 35, summer: S, chapter: 8, title: 'Postacı', weekday: 'Pazartesi',
  morning: [
    bg('cayevi'),
    N('Sabah kapıda emekli bir postacı. Lacivert, eski bir ceket, pirinç düğmeler. Omzunda boş bir posta çantası. Alışkanlıktan.'),
  ],
  visits: [
    {
      who: 'nuri',
      arrive: [
        say('nuri', 'Nuri. Kırk yıl bu kasabanın postacısıydım. Nesrin Hanım bana her pazartesi ıhlamur yapardı. Hâlâ pazartesi, değil mi?'),
      ],
      wants: 'ihlamur',
      right: [bond('nuri'), say('nuri', 'Pazartesinin tadı yerine geldi.')],
      wrong: [say('nuri', 'Hm. Bu pazartesi değil, salı gibi. Neyse.')],
      after: [
        say('nuri', 'Duydum ki eski şeyler kurcalıyorsun. Sana bir şey söyleyeyim: postanede kimsenin almadığı mektuplar olur.'),
        say('nuri', 'Ben hiçbirini atmadım. Kırk yıl. Bazı mektuplar adresini bulamaz ama zamanını bulur.'),
        N('Daha fazlasını sormak istiyorsun ama Nuri kalkıyor. “Haftaya pazartesi” diyor. Kapıda dönüp makaraya bakıyor.'),
        flag('nuri_tanisti'),
      ],
    },
    {
      who: 'selin',
      arrive: [say('selin', 'Buzlu çay. İkinci katmana geçtim. Sanırım bir yüz bulacağız.')],
      wants: 'buzlu',
      right: [bond('selin')],
      wrong: [say('selin', 'Olsun, olsun.')],
    },
    yusufDaily(),
  ],
};

const d8: Day = {
  n: 36, summer: S, chapter: 8, title: 'Ş.', weekday: 'Salı',
  morning: [
    bg('depo'),
    N('Gece yarısı Selin seni arka odaya çağırıyor. Büyütecin altında yeni kurtarılmış birkaç saniye.'),
    show('film_dans'),
    N('Bir avluda, çiçekli ampuller altında dans eden iki genç. Adam ince, uzun, kocaman kulaklı. Kadın gülüyor, başını adamın omzuna yaslamış.'),
    say('selin', 'Kadının yüzü net. Yakından bak. Bu yüzü tanıyor musun?'),
    N('Tanıyorsun. Elli yıl daha genç, gözlüksüz, başı açık. Ama o gülüş her sabah çay evinde.'),
    D('Şükran Hala.'),
    hide,
    flag('s_sukran'),
    bg('cayevi'),
  ],
  visits: [
    yusufDaily([
      D('Yusuf Amca, Şükran Hala ile Orhan…'),
      say('yusuf', 'Nişanlıydılar. 1970 yazı. Bu çay evinde nişan çayı içtik. Nesrin demledi.'),
      say('yusuf', 'Şükran’ın babası razı değildi. Sinemacıya kız verilmez derdi. Sonra yangın oldu, Orhan gitti. Kimse bir daha konuşmadı.'),
      flag('nisanlilar'),
    ]),
    {
      who: 'elif',
      arrive: [say('elif', 'Limonata. Selin Abla her şeyi anlattı. Şükran Hala! İnanamıyorum!')],
      wants: 'limonata',
      right: [bond('elif')],
      wrong: [say('elif', 'Fark etmez, şu an hiçbir şeyin tadını almıyorum.')],
      after: [
        {
          t: 'choice', prompt: 'Elif’e ne diyeceksin?',
          options: [
            { text: '“Bu Şükran Hala’nın hikâyesi. Ona sormadan kimseye anlatmayalım.”', then: [say('elif', 'Biliyorum, biliyorum. Geçen yaz öğrendim bunu. Kanal bekleyebilir.'), bond('elif'), flag('elif_sabirli')] },
            { text: '“Şükran Hala’ya nasıl söyleyeceğimizi düşünelim.”', then: [say('elif', 'Sen söyle. Ben söylersem ağlarım, o da ağlar, ikimiz ağlarız.'), flag('elif_sabirli')] },
          ],
        },
      ],
    },
  ],
  chapterEnd: {
    title: 'Bölüm 2 sonu',
    text: 'Sinema Orhan’ındı ve sigortası yangından bir hafta sonra ödendi. Kasaba buna “kundak” dedi. Makaradaki gülen kız Şükran Hala; “Ş.” onun harfi. Bölüm 3’te: Ş. için.',
  },
};

// ------------------------------------------------------- BÖLÜM 3 · Ş. İÇİN ----

const d9: Day = {
  n: 37, summer: S, chapter: 9, title: 'Kapalı Kapı', weekday: 'Çarşamba',
  morning: [
    bg('cayevi'),
    N('Sabah Şükran Hala’nın evine gidiyorsun. Elinde bir bardak harman. Kapı kapalı. Pencerenin perdesi bir an kıpırdıyor.'),
    D('Hala? Benim. Sana bir şey göstermem lazım.'),
    N('Kapı açılmıyor. Bardağı kapının önüne, merdivene bırakıp dönüyorsun.'),
  ],
  visits: [
    {
      who: 'yusuf',
      arrive: [N('Yusuf Amca bugün pencere kenarında değil, tezgâhın yanında ayakta bekliyor.')],
      wants: 'tavsan',
      right: [
        bond('yusuf'),
        say('yusuf', 'Şükran kapıyı açmamış. Biliyorum. Bana da açmadı.'),
        say('yusuf', 'Elli yıl önce Nesrin’le benim sırrımı o taşıdı. Şimdi sıra bizde. Ona zaman ver. Ben akşam bir daha gideceğim.'),
        flag('yusuf_sukrana'),
      ],
      wrong: [say('yusuf', 'Şükran kapıyı açmamış. Ona zaman ver.'), flag('yusuf_sukrana')],
    },
    {
      who: 'selin',
      arrive: [say('selin', 'Buzlu çay. Kötü haber: son katman çok yanık. İyi haber: belki tek bir kare kurtarabilirim.')],
      wants: 'buzlu',
      right: [bond('selin')],
      wrong: [say('selin', 'Olsun.')],
    },
    {
      who: 'kemal',
      arrive: [say('kemal', 'Ihlamur. Şükran Abla bugün çarşıya inmedi. Kırk yıldır her çarşamba iner.')],
      wants: 'ihlamur',
      right: [bond('kemal')],
      wrong: [say('kemal', 'Olsun.')],
    },
  ],
};

const d10: Day = {
  n: 38, summer: S, chapter: 9, title: 'Nişan Çayı', weekday: 'Perşembe',
  morning: [
    bg('cayevi'),
    N('Sabah sekizde kapı açılıyor. Şükran Hala. Gözleri şiş, ama tülbendi her zamanki gibi özenle bağlanmış.'),
    say('sukran', 'Yusuf dün gece kapımda iki saat oturdu. Bir şey demedi. Sadece oturdu. Elli yıllık dostluk böyle bir şey.'),
  ],
  visits: [
    {
      who: 'sukran',
      arrive: [say('sukran', 'Harman yavrum. Sonra o makarayı bana göster.')],
      wants: 'harman',
      right: [bond('sukran', 2), say('sukran', 'Bu çay olmasa anlatamazdım.')],
      wrong: [say('sukran', 'Olsun. Bugün her şey olsun.'), bond('sukran')],
      after: [
        show('film_dans'),
        N('Selin’in büyütecinden dans eden iki genci gösteriyorsun. Şükran Hala uzun süre bakıyor. Parmağıyla adamın yüzüne dokunuyor.'),
        say('sukran', 'Orhan. 1970 temmuzu. Nişanımız. Bu kameranın arkasında Yusuf vardı. Orhan ona ödünç vermişti.'),
        hide,
        say('sukran', 'Babam sinemacıya kız vermem dedi. Biz yine de nişanlandık. Gizlice. Bu bahçede.'),
        say('sukran', 'Ertesi kış annem hastalandı. İzmir’de ameliyat lazımdı. Paramız yoktu. Babam kahvede borç arıyordu.'),
        say('sukran', 'Sonra sinema yandı. Orhan kayboldu. Bir hafta sonra kapımıza isimsiz bir zarf geldi. İçinde ameliyat parası.'),
        say('sukran', 'Babam “Allah gönderdi” dedi. Ben de inandım. Elli yıl inandım.'),
        N('Şükran Hala susuyor. Sonra çok yavaş, kendi kendine söyler gibi:'),
        say('sukran', 'Sigorta bir hafta sonra ödenmiş, dedin değil mi? Zarf da bir hafta sonra geldi.'),
        flag('zarf_baglanti'),
      ],
    },
    yusufDaily(),
  ],
};

const d11: Day = {
  n: 39, summer: S, chapter: 9, title: 'Hesap', weekday: 'Cuma',
  morning: [
    bg('cayevi'),
    N('Elif sabah erkenden masaya bir defter koyuyor. İçinde tarihler, rakamlar, Hilmi’nin poliçesinin fotoğrafı.'),
    say('elif', 'Poliçe tutarı ile 1971’deki İzmir ameliyat ücretini karşılaştırdım. Kütüphaneden eski gazete ilanı buldum. Neredeyse aynı.'),
    say('elif', 'Orhan sinemasını yakıp kaçmamış. Sinemasını yakıp parayı Şükran Hala’nın annesine göndermiş. Sonra da gitmiş.'),
    flag('hesap'),
  ],
  visits: [
    {
      who: 'cevdet',
      arrive: [say('cevdet', 'Kahve. Elif bana da anlattı. Kemal’in gördüğü zarf…')],
      wants: 'kahve',
      right: [bond('cevdet')],
      wrong: [say('cevdet', 'Neyse.')],
      after: [
        {
          t: 'if', flag: 'zarf_hatirasi',
          then: [say('cevdet', 'Kundakçı yangından zarf kurtarmaz demiş Kemal. Haklıymış. Adam zarfı kurtarmak için yakmış.')],
          else: [say('cevdet', 'Adam yakmış ama kendine değil. Babam gibi. Birini kurtarmak için kendini yakmış.')],
        },
        say('cevdet', 'Bu kasaba neden hep yanlış adamı suçluyor?'),
      ],
    },
    {
      who: 'hilmi',
      arrive: [say('hilmi', 'Ballı adaçayı. Elif’in hesabı… Benim babam o yıl muhtardı. Kundak diye ilk o bağırmıştı. Utanıyorum.')],
      wants: 'adacayi',
      right: [bond('hilmi')],
      wrong: [say('hilmi', 'Olsun.')],
    },
    {
      who: 'selin',
      arrive: [say('selin', 'Buzlu çay. Son kareye bir hafta daha lazım. Ama artık ne aradığımı biliyorum.')],
      wants: 'buzlu',
      right: [bond('selin')],
      wrong: [say('selin', 'Olsun.')],
    },
  ],
};

const d12: Day = {
  n: 40, summer: S, chapter: 9, title: 'Yaşıyor mu?', weekday: 'Cumartesi',
  morning: [
    bg('cayevi'),
    N('Cumartesi. Şükran Hala yine erkenden gelmiş. Pencere kenarında, Yusuf Amca’nın karşısında oturuyor.'),
  ],
  visits: [
    {
      who: 'sukran',
      arrive: [say('sukran', 'Harman yavrum. Ve bir şey isteyeceğim.')],
      wants: 'harman',
      right: [bond('sukran')],
      wrong: [say('sukran', 'Olsun.')],
      after: [
        say('sukran', 'Orhan yaşıyor mu, bilmiyorum. Yaşıyorsa seksen beşinde. Bul onu. Teşekkür etmek için değil. Ona kızmak için.'),
        say('sukran', 'Elli yıl bana sormadan karar verdi. Bir kere de ben bir şey söyleyeyim.'),
        flag('bul_onu'),
      ],
    },
    {
      who: 'yusuf',
      arrive: [N('Yusuf Amca, Şükran Hala’nın söylediklerini duymuş. Bardağına bakıyor.')],
      wants: 'tavsan',
      right: [bond('yusuf'), say('yusuf', 'Bize sormadan karar verenlerin ortak bir yanı var: hepsi sevdikleri için yaptı. Hepsi yanıldı.'), D('Sen de mi?'), say('yusuf', 'Ben de.')],
      wrong: [say('yusuf', 'Bul onu, torun. Bu kasabada bir susan daha kalmasın.')],
    },
  ],
  chapterEnd: {
    title: 'Bölüm 3 sonu',
    text: 'Orhan sinemasını kendi eliyle yaktı ve parayı isimsiz bir zarfla Şükran’ın annesinin ameliyatına gönderdi. Sonra kimse bilmesin diye gitti. Şükran onu bulmanı istiyor: ona kızmak için. Bölüm 4’te: Alıcısı Bulunamadı.',
  },
};

// ------------------------------------------ BÖLÜM 4 · ALICISI BULUNAMADI ----

const d13: Day = {
  n: 41, summer: S, chapter: 10, title: 'Pazartesi', weekday: 'Pazar',
  morning: [
    bg('cayevi'),
    N('Orhan Demir adında biri için bütün kasabaya soruyorsun. Kimse bir şey bilmiyor. Ya da bilen konuşmuyor.'),
    D('Nuri Usta “haftaya pazartesi” demişti. Kırk yıllık postacı. Bir şey biliyor.'),
  ],
  visits: [
    yusufDaily(),
    {
      who: 'elif',
      arrive: [say('elif', 'Limonata! Bütün Orhan Demir’leri aradım internette. Türkiye’de dört yüz tane var.')],
      wants: 'limonata',
      right: [bond('elif')],
      wrong: [say('elif', 'Dört yüz Orhan, bir yanlış limonata. Olsun.')],
    },
  ],
  night: [
    bg('gece'),
    N('Gece yarısı kapıya bir not sıkıştırılmış. Titrek, eski usul bir el yazısı: “Yarın sabah postaneye gel. Pazartesi. — N.”'),
  ],
};

const d14: Day = {
  n: 42, summer: S, chapter: 10, title: 'Alıcısı Bulunamadı', weekday: 'Pazartesi',
  morning: [
    bg('postane'),
    N('Postane sabah yedide kapalı. Ama arka kapı aralık. Nuri Usta içeride, rafların önünde, elinde bir anahtar.'),
    say('nuri', 'İlk kartpostal 1972’de geldi, babamın zamanında. “Şükran Hanım, Yalıçam.” Sokak yok, numara yok. Gönderen: “O.” Şükran Hanım o yıl Ankara’daydı, ebelik okulunda.'),
    say('nuri', 'Babam dağıtamadı, kutuya koydu. Ertesi yıl aynı gün bir tane daha geldi. Sonra postacılık bana geçti, kartlar gelmeye devam etti.'),
    N('Raflardan tozlu bir kutu indiriyor. Üstünde: “Alıcısı bulunamadı.” İçinde elli beş kartpostal. Hepsi 3 Mart damgalı.'),
    { t: 'item', id: 'kartpostallar', name: 'Elli beş kartpostal, hepsi “O.” imzalı' },
    D('Neden hiç vermediniz?'),
    say('nuri', 'Bir kere verecektim. 1985’te. Şükran Hanım’ın kapısına gittim. Sonra babasının sesini duydum. “O adın bu evde anılmayacak.” Döndüm.'),
    say('nuri', 'Sonra babası öldü. Ama ben de yaşlandım. Korktum. Bir kartpostal kırk yıl gecikir mi? Gecikirse ne olur?'),
    flag('kartpostallar'),
  ],
  visits: [
    {
      who: 'nuri',
      arrive: [N('Nuri Usta kutuyu koltuğunun altına alıp seninle birlikte çay evine yürüyor.'), say('nuri', 'Ihlamur. Ellerim titriyor.')],
      wants: 'ihlamur',
      right: [bond('nuri', 2), say('nuri', 'Pazartesinin tadı.')],
      wrong: [say('nuri', 'Olsun, olsun.'), bond('nuri')],
      after: [
        show('kartpostal'),
        N('Son kartpostalı çeviriyorsun. Deniz manzarası. Arkasında: “Doğum günün kutlu olsun. Bu yıl da deniz senin gözlerin renginde. — O.”'),
        N('Pul damgası her yıl başka bir şehir: İstanbul, Adana, Mersin… Son on yılın hepsi aynı damga: Karşıyaka Huzurevi, İzmir.'),
        hide,
        D('Yaşıyor. Ve İzmir’de.'),
        flag('huzurevi'),
      ],
    },
    {
      who: 'selin',
      arrive: [say('selin', 'Buzlu çay. Ve bir haber: son kareyi kurtardım.')],
      wants: 'buzlu',
      right: [bond('selin')],
      wrong: [say('selin', 'Olsun. Haber daha önemli.')],
      after: [
        show('film_son'),
        N('Selin’in elindeki karede siyah bir zemin, el yazısıyla bir ara yazı: “Şükran, bu film düğünümüz için.”'),
        say('selin', 'Sessiz film. Orhan bunu düğünlerinde perdeye yansıtmak için çekmiş. Düğün hiç olmamış ama film burada.'),
        hide,
        flag('makara_son_kare'),
      ],
    },
  ],
};

const d15: Day = {
  n: 43, summer: S, chapter: 10, title: 'İzmir Yolu', weekday: 'Salı',
  morning: [
    bg('cayevi'),
    N('Selin huzurevini aramış. Orhan Demir orada. Seksen beş yaşında. Kalbi zayıf, aklı yerinde. Ziyaretçisi yokmuş. Hiç.'),
  ],
  visits: [
    {
      who: 'sukran',
      arrive: [say('sukran', 'Harman yavrum. Yüzünden anlıyorum. Buldun.')],
      wants: 'harman',
      right: [bond('sukran')],
      wrong: [say('sukran', 'Olsun.')],
      after: [
        {
          t: 'choice', prompt: 'Şükran Hala’ya ne kadarını anlatacaksın?',
          options: [
            {
              text: 'Her şeyi: kartpostalları, huzurevini',
              then: [
                N('Kutuyu masaya koyuyorsun. Şükran Hala kartları tek tek çeviriyor. Elli beş doğum günü. Hiç ağlamıyor. Sadece okuyor.'),
                say('sukran', 'Elli beş yıl her yıl yazmış. Ben her yıl bir yıl daha kızdım. İkimiz de aynı şeyi yapmışız, farkında olmadan.'),
                bond('sukran'),
                flag('sukran_her_sey'),
              ],
            },
            {
              text: 'Önce Orhan’la konuşmak istediğini söyle',
              then: [
                D('Hala, onu buldum. Ama önce ben gidip konuşayım. Sonra sana her şeyi anlatırım.'),
                say('sukran', 'Peki. Ama bir şey götür ona. Bu harmandan. Kokusunu hatırlar.'),
                flag('harman_goturuyor'),
              ],
            },
          ],
        },
      ],
    },
    {
      who: 'nuri',
      arrive: [say('nuri', 'Ihlamur. Benim de bir isteğim var. İzmir’e giderken bunu ona ver.')],
      wants: 'ihlamur',
      right: [bond('nuri')],
      wrong: [say('nuri', 'Olsun.')],
      after: [N('Nuri Usta cebinden bir zarf çıkarıyor. Üstünde: “Orhan Bey’e. Kırk yıl gecikmeli. Özür dilerim. — Postacı Nuri.”'), flag('nuri_ozur')],
    },
  ],
  chapterEnd: {
    title: 'Bölüm 4 sonu',
    text: 'Elli beş kartpostal, hepsi 3 Mart, hepsi “O.” Son on yılı İzmir’deki bir huzurevinden. Ve makaranın son karesi: “Şükran, bu film düğünümüz için.” Bölüm 5’te: Son Seans.',
  },
};

// ------------------------------------------------------ BÖLÜM 5 · SON SEANS ----

const d16: Day = {
  n: 44, summer: S, chapter: 11, title: 'Huzurevi', weekday: 'Çarşamba',
  morning: [
    bg('liman'),
    A('otobus_gider'),
    N('Sabahın ilk otobüsü. Yanında Selin. Çantanda bir termos harman, Nuri’nin zarfı ve bir kartpostal.'),
    bg('huzurevi'),
    N('Karşıyaka. Beyaz balkonlu bir bina, bahçesinde bir palmiye. Denize bakan bir bankta ince, kocaman kulaklı, çok yaşlı bir adam.'),
    { t: 'enter', who: 'orhan' },
    say('orhan', 'Ziyaretçim varmış dediler. İnanmadım. Elli beş yıldır kimse gelmedi.'),
    D('Orhan Bey, ben Yalıçam’dan geliyorum. Martı Çay Evi’nden. Nesrin’in torunuyum.'),
    say('orhan', 'Nesrin’in mi? …Bir de Yalıçam. Bu iki kelimeyi elli yıldır yüksek sesle duymamıştım.'),
    {
      t: 'choice', prompt: 'Nasıl başlayacaksın?',
      options: [
        {
          text: 'Harmanı termostan bir bardağa dök, ona uzat',
          then: [
            N('Orhan bardağı burnuna götürüyor. Elleri titriyor. Gözlerini kapatıyor.'),
            say('orhan', 'Adaçayı. Kekik. Mürver. Bu Şükran’ın çayı. Nişan gecemizde bunu içtik.'),
            bond('orhan', 2),
            flag('orhan_harman'),
          ],
        },
        {
          text: 'Son kartpostalı ona göster',
          then: [
            N('Orhan kendi el yazısını görünce kartı elinden bırakıyor. Kart rüzgârda bankın altına uçuyor. Selin eğilip alıyor.'),
            say('orhan', 'Bunlar… ulaşmadı mı? Hiçbiri mi?'),
            bond('orhan'),
          ],
        },
      ],
    },
    say('orhan', 'Biliyor musun, sinemayı ben yaktım. Kasaba doğru söyledi. Babamdan kalan tek şeydi.'),
    say('orhan', 'Şükran’ın annesi ölüyordu. Babası benden yardım almazdı. Ben de sigortayı aldım, parayı isimsiz gönderdim.'),
    say('orhan', 'Kalsaydım herkes paranın nereden geldiğini anlardı. Şükran borçlu kalırdı. Ben borç değil, hatıra olmak istedim.'),
    D('Şükran Hala elli yıl evlenmedi.'),
    N('Orhan uzun süre denize bakıyor.'),
    say('orhan', 'Ben de.'),
    { t: 'if', flag: 'nuri_ozur', then: [N('Nuri’nin zarfını veriyorsun. Orhan okuyor, gülümsüyor. “Kırk yıl gecikmiş. Ama adresini bulmuş.”'), bond('orhan')] },
    {
      t: 'choice', prompt: 'Ne isteyeceksin?',
      options: [
        {
          text: '“Cumartesi sinemayı yeniden açıyoruz. Gelin. Sizin filminizi göstereceğiz.”',
          then: [
            say('orhan', 'Ben mi? Kundakçı Orhan, Yalı Sineması’na mı?'),
            say('selin', 'Filminizi elli yıl sonra perdeye ben taşıdım. Siz de kendinizi taşıyın.'),
            N('Orhan uzun süre susuyor. Sonra bastonunu yere vuruyor.'),
            say('orhan', 'Ön sıra. Ve birisi bana kahve getirsin, sade, yanında lokum. Elli yıldır içmedim.'),
            flag('orhan_ikna'),
          ],
        },
        {
          text: '“Ona bir şey söylemek ister misiniz? Ben götürürüm.”',
          then: [
            say('orhan', 'Bir mektup yazayım. Bu sefer adresi doğru olsun.'),
            N('Orhan bir kâğıda uzun uzun yazıyor. Zarfı kapatıp sana veriyor. Üstünde sadece: “Ş. için.”'),
            { t: 'item', id: 'orhan_mektup', name: 'Orhan’ın mektubu: “Ş. için”' },
            flag('orhan_mektup'),
          ],
        },
      ],
    },
  ],
  visits: [],
};

const d17: Day = {
  n: 45, summer: S, chapter: 11, title: 'Hazırlık', weekday: 'Perşembe',
  morning: [
    bg('sinema'),
    N('Sinemada son hazırlıklar. Kemal ön sıraya iki yeni sandalye çakıyor. Elif ampulleri değiştiriyor. Selin makarayı son kez kontrol ediyor.'),
    bg('cayevi'),
  ],
  visits: [
    yusufDaily([say('yusuf', 'Orhan’a söyle, makine dairesine ben bakacağım. Elli yıl önce o benim fenerimi bekçisiz bırakmazdı.')]),
    {
      who: 'sukran',
      arrive: [say('sukran', 'Harman yavrum. Yarın akşam sinemaya geleceğim. Gözlerim gece iyi görmese de.')],
      wants: 'harman',
      right: [bond('sukran')],
      wrong: [say('sukran', 'Olsun.')],
      after: [
        {
          t: 'if', flag: 'orhan_mektup',
          then: [N('Orhan’ın mektubunu veriyorsun. Şükran Hala zarfı açmıyor. “Yarın akşam açacağım, perdenin önünde” diyor.')],
          else: [N('Şükran Hala bir şey sormuyor. Sadece tülbendini düzeltiyor. İki kez.')],
        },
      ],
    },
    {
      who: 'nuri',
      arrive: [say('nuri', 'Ihlamur. Yarın akşam ben de geleceğim. Elli beş kartpostalı ben taşıyacağım. Postacının son teslimatı.')],
      wants: 'ihlamur',
      right: [bond('nuri')],
      wrong: [say('nuri', 'Olsun.')],
    },
    {
      who: 'selin',
      arrive: [say('selin', 'Buzlu çay. Yarın son gösterim. Sonra İzmir’e dönüyorum.')],
      wants: 'buzlu',
      right: [bond('selin')],
      wrong: [say('selin', 'Olsun.')],
    },
  ],
};

const d18: Day = {
  n: 46, summer: S, chapter: 11, title: 'Son Seans', weekday: 'Cuma',
  morning: [
    bg('cayevi'),
    N('Yazın son gösterimi bu akşam. Kasabanın her kapısında Elif’in yeni afişi: “Son seans. Sürpriz film.”'),
  ],
  visits: [
    yusufDaily(),
    {
      who: 'elif',
      arrive: [say('elif', 'Limonata. Bu akşam kanalda canlı yayın yok. Bu akşam sadece izliyorum.')],
      wants: 'limonata',
      right: [bond('elif')],
      wrong: [say('elif', 'Fark etmez, bugün her şey güzel.')],
    },
  ],
  evening: [
    bg('sinema_gece'),
    show('kalabalik'),
    N('Akşam. Ampuller yanıyor. Yalı Sineması’nın kırk iki sandalyesinin hepsi dolu, arkada ayakta duranlar var.'),
    {
      t: 'ifBond', who: ['sukran', 'selin', 'nuri'], min: 3,
      then: [
        {
          t: 'if', flag: 'orhan_ikna',
          then: [
            N('Kapıdan bastonlu, ince, kocaman kulaklı yaşlı bir adam giriyor. Selin koluna girmiş. Kalabalık susuyor.'),
            { t: 'enter', who: 'orhan' },
            N('Orhan ön sıraya kadar yürüyor. Oradaki sandalyede başörtülü, gözlüklü bir kadın oturuyor. Kalkmıyor. Sadece yanındaki boş sandalyeyi gösteriyor.'),
            say('sukran', 'Elli beş yıl. Elli beş kartpostal. Bir kere de gelip kapımı çalamadın mı?'),
            say('orhan', 'Çaldım. Her yıl. Kâğıttan.'),
            N('Şükran Hala bir süre ona bakıyor. Sonra kolunu Orhan’ın koluna geçiriyor.'),
            say('sukran', 'Otur. Filmimiz başlıyor.'),
            A('fener_yanar'),
            show('film_dans'),
            N('Yusuf Amca makine dairesinden projektörü yakıyor. Perdede 1970 temmuzu: çiçekli ampuller, dans eden iki genç. Sonra ara yazı: “Şükran, bu film düğünümüz için.”'),
            hide,
            N('Film bitince kimse alkışlamıyor. Kimse kalkmıyor. Ön sırada iki yaşlı insan el ele oturuyor.'),
            flag('son2_seans'),
            { t: 'card', title: 'Son: Son Seans', subtitle: 'Elli beş yıl gecikmeli bir düğün filmi' },
          ],
          else: [
            N('Nuri Usta ön sıraya yürüyor, elli beş kartpostalı Şükran Hala’nın kucağına bırakıyor. “Postacının son teslimatı.”'),
            {
              t: 'if', flag: 'orhan_mektup',
              then: [N('Şükran Hala Orhan’ın mektubunu açıyor. Okuyor. Sonra mektubu katlayıp tülbendinin içine, kalbinin üstüne koyuyor.')],
              else: [N('Şükran Hala kartları tek tek çeviriyor. Sonuncusunda duruyor.')],
            },
            show('film_dans'),
            N('Perdede dans eden iki genç. Şükran Hala’nın yüzünde elli yılın en uzun gülümsemesi.'),
            hide,
            say('sukran', 'Yarın ona cevap yazacağım. Adresini yaz bana yavrum. Bu sefer doğru adres.'),
            flag('son2_kartpostal'),
            { t: 'card', title: 'Son: Kartpostallar', subtitle: 'Bu sefer cevap da yola çıktı' },
          ],
        },
      ],
      else: [
        N('Film başlıyor. Ama ön sıradaki sandalye boş. Şükran Hala gelmemiş. Nuri Usta kartpostal kutusunu kucağında tutuyor. Kimseye vermiyor.'),
        show('film_dans'),
        N('Perdede dans eden iki genç. Kasaba tanımıyor. Sadece Yusuf Amca, makine dairesinin penceresinden bakıp başını sallıyor.'),
        hide,
        N('Bazı hikâyeler hazır olana kadar bekler. Bu hikâye bu yaz hazır değildi.'),
        flag('son2_makara'),
        { t: 'card', title: 'Son: Yanmış Makara', subtitle: 'Sinema açık, ön sıra boş' },
      ],
    },
    bg('depo'),
    N('Gece herkes gittikten sonra Selin seni arka odaya çağırıyor. “Bir şey daha var” diyor. “Makaranın en sonunda, Orhan’ın ekleyip unuttuğu birkaç saniye.”'),
    N('İskele. 1970’ler. Genç bir kadın el sallıyor. Babaannen. Nesrin. Yanında, ona ikiz gibi benzeyen bir kadın daha. Aynı yüz, aynı gülüş.'),
    D('Babaannemin… kız kardeşi mi vardı?'),
    flag('ikiz_kare'),
  ],
  chapterEnd: {
    title: 'Yalıçam’daki ikinci yaz bitti',
    text: 'Yalı Sineması yeniden açık. Orhan’ın filmi elli yıl sonra perdede. Ve makaranın en sonunda babaannenin yanında, ona ikiz gibi benzeyen bir kadın. 3. yazda: Köln’den Gelen Mektup.',
  },
};

export const SUMMER_2: Day[] = [d1, d2, d3, d4, d5, d6, d7, d8, d9, d10, d11, d12, d13, d14, d15, d16, d17, d18];

export const ENDINGS_2: { flag: string; title: string }[] = [
  { flag: 'son2_seans', title: 'Son Seans' },
  { flag: 'son2_kartpostal', title: 'Kartpostallar' },
  { flag: 'son2_makara', title: 'Yanmış Makara' },
];
