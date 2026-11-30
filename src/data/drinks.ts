import type { Drink, DrinkId, Recipe } from '../types';

export const DRINKS: Record<DrinkId, Drink> = {
  tavsan: { id: 'tavsan', name: 'Tavşan kanı çay', color: '#9E2F1E', price: 20, zone: [0.62, 0.8], speed: 0.55, verb: 'Demle' },
  adacayi: { id: 'adacayi', name: 'Ballı adaçayı', color: '#8FA37A', price: 25, zone: [0.35, 0.55], speed: 0.6, verb: 'Haşla' },
  limonata: { id: 'limonata', name: 'Limonata', color: '#EBCB5E', price: 30, zone: [0.45, 0.62], speed: 0.7, verb: 'Karıştır' },
  kahve: { id: 'kahve', name: 'Türk kahvesi', color: '#4A3326', price: 35, zone: [0.72, 0.84], speed: 0.8, verb: 'Pişir' },
  ihlamur: { id: 'ihlamur', name: 'Ihlamur', color: '#C9A24A', price: 25, zone: [0.18, 0.32], speed: 0.75, verb: 'Demle' },
  buzlu: { id: 'buzlu', name: 'Buzlu çay', color: '#C46A3A', price: 30, zone: [0.3, 0.46], speed: 0.7, verb: 'Soğut' },
  harman: { id: 'harman', name: 'Şükran’ın harmanı', color: '#7E8C55', price: 40, zone: [0.5, 0.6], speed: 0.85, verb: 'Demle' },
};

export const DRINK_ORDER: DrinkId[] = ['tavsan', 'adacayi', 'limonata', 'kahve', 'ihlamur', 'harman', 'buzlu'];

export const RECIPES: Record<DrinkId, Recipe> = {
  tavsan: {
    id: 'tavsan',
    title: 'Tavşan kanı çay',
    steps: ['Rize çayı, iki tepeleme kaşık', 'Demliği önce sıcak suyla ısıt', '25 dakika demle, acele etme', 'İnce belli bardak, şekersiz'],
    memory: 'Y. hep böyle içerdi, fenerin merdivenlerinde. “Şeker acıyı saklar Nesrin, ben saklamam” derdi. Ben sakladım.',
  },
  adacayi: {
    id: 'adacayi',
    title: 'Ballı adaçayı',
    steps: ['Tepeden toplanmış adaçayı, bir avuç', 'Kaynamış suyu bir dakika dinlendir', 'Beş dakika, fazlası acılaştırır', 'Bir kaşık çam balı, en son'],
    memory: 'Şükran bunu sancılı gecelerde içer, sonra kimseye anlatmaz. O gece ikimiz de içtik.',
  },
  limonata: {
    id: 'limonata',
    title: 'Limonata',
    steps: ['Dört limon, kabuğuyla rendele', 'Şekerle ovup bir gece beklet', 'Sabah suyunu sık, soğuk su ekle', 'Nane yaprağı, iki tane'],
    memory: 'Çocuklar için. Bir gün bu tezgâhın önünde bir çocuk olacak, biliyorum. Ona da yaparım.',
  },
  kahve: {
    id: 'kahve',
    title: 'Türk kahvesi',
    steps: ['Bir fincan soğuk su, bir tepeleme kaşık kahve', 'Cezveyi en kısık ateşe koy', 'Köpük kabardığı an çek', 'Bir bardak suyla, sade'],
    memory: 'Rıza Kaptan sade içerdi. Oğlu da öyle içiyor. Fincanı her seferinde ters çeviriyor ama falına hiç bakmıyor.',
  },
  ihlamur: {
    id: 'ihlamur',
    title: 'Ihlamur',
    steps: ['Çiçekli ıhlamur, iki tutam', 'Kaynamış suyu üstüne dök, kaynatma', 'Kapağını kapat, yedi dakika', 'Bir dilim limon, bardağın kenarına'],
    memory: 'Kemal anahtar yapar, ben çay. İkimiz de insanların kapısını açarız. Bir tek o kapıyı açamadık.',
  },
  harman: {
    id: 'harman',
    title: 'Şükran’ın harmanı',
    steps: ['Adaçayı yaprağı, bir avuç', 'Kayalık kekiği, üç dal', 'Mürver çiçeği, bir tutam', 'Kaynar suyu bekletmeden dök. Dört dakika: fazlası acı, azı tatsız'],
    memory: '(Bu sayfayı sen yazdın, Şükran Hala anlattı.) “Her bahar Nesrin’le tepeye çıkıp toplardık. O gece de bunu içtik. Sabaha karşı, bebek uyurken.”',
  },
  buzlu: {
    id: 'buzlu',
    title: 'Buzlu çay',
    steps: ['Demli çayı iki kat koyu demle', 'Bir kaşık şeker, sıcakken erit', 'Ağzına kadar buz doldur, üstünden dök', 'Bir dilim şeftali, iki yaprak nane'],
    memory: '(Bu sayfayı Selin yazdı.) “Film arşivleri serin tutulur. Ben de kendimi öyle tutuyorum: buzlu çay, bol buz.”',
  },
};
