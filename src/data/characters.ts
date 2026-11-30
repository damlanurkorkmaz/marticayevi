import type { CharId, Character } from '../types';

const P = (n: string) => `./assets/portraits/${n}.svg`;

export const CHARACTERS: Record<CharId, Character> = {
  deniz: {
    id: 'deniz', name: 'Deniz', role: 'Sen · çay evinin yeni sahibi',
    note: "İstanbul'dan bir yazlığına geldi. Belki.", drink: 'Henüz karar vermedi',
    portrait: P('deniz'), cut: P('deniz_cut'), talk: P('deniz_cut_open'),
  },
  yusuf: {
    id: 'yusuf', name: 'Sessiz Amca', role: 'Her sabah pencere kenarında',
    note: 'Hiç konuşmuyor. Tavlada sana bir şeyler bırakıyor.', drink: 'Tavşan kanı çay, şekersiz',
    portrait: P('yusuf'), cut: P('yusuf_cut'), talk: P('yusuf_cut_open'),
  },
  sukran: {
    id: 'sukran', name: 'Şükran Hala', role: 'Emekli ebe',
    note: 'Kasabada olan biten her şeyi bilir. Neredeyse her şeyi.', drink: 'Ballı adaçayı',
    portrait: P('sukran'), cut: P('sukran_cut'), talk: P('sukran_cut_open'),
  },
  cevdet: {
    id: 'cevdet', name: 'Cevdet', role: "Balıkçı, kaptan Rıza'nın oğlu",
    note: 'Fenerin adı geçince yüzü değişiyor.', drink: 'Sade Türk kahvesi',
    portrait: P('cevdet'), cut: P('cevdet_cut'), talk: P('cevdet_cut_open'), hiddenUntilMet: true,
  },
  elif: {
    id: 'elif', name: 'Elif', role: 'Hayalet avcısı, 15',
    note: 'Fenerde gece çekimleri yapıyor. 212 abonesi var.', drink: 'Limonata',
    portrait: P('elif'), cut: P('elif_cut'), talk: P('elif_cut_open'), hiddenUntilMet: true,
  },
  hilmi: {
    id: 'hilmi', name: 'Muhtar Hilmi', role: 'Kasabanın muhtarı',
    note: 'Limana otel yapılmasını çok istiyor.', drink: 'Neskafe (ah!)',
    portrait: P('hilmi'), cut: P('hilmi_cut'), talk: P('hilmi_cut_open'), hiddenUntilMet: true,
  },
  kemal: {
    id: 'kemal', name: 'Hırdavatçı Kemal', role: 'Çarşıdaki hırdavatçı, 62',
    note: 'Kasabanın bütün kilitlerini o takar. Anahtarlarını da o yapar.', drink: 'Ihlamur, limonlu',
    portrait: P('kemal'), cut: P('kemal_cut'), talk: P('kemal_cut_open'), hiddenUntilMet: true,
  },
  tuncer: {
    id: 'tuncer', name: 'Tuncer Bey', role: 'Liman Otelcilik, İzmir',
    note: 'Jöleli saçlar, parlak ayakkabılar. Her şeye “milyon dolar” diyor.', drink: 'Hiçbir şey içmez',
    portrait: P('tuncer'), cut: P('tuncer_cut'), talk: P('tuncer_cut_open'), hiddenUntilMet: true,
  },
  orhan: {
    id: 'orhan', name: 'Orhan', role: 'Eski makinist, 85 · İzmir',
    note: 'Kasaba onu kundakçı diye hatırlıyor. Kartpostallarını hep “O.” diye imzalıyor.', drink: 'Sade kahve, yanında lokum',
    portrait: P('orhan'), cut: P('orhan_cut'), talk: P('orhan_cut_open'), hiddenUntilMet: true,
  },
  nuri: {
    id: 'nuri', name: 'Postacı Nuri', role: 'Emekli postacı, 72',
    note: 'Kırk yıl kasabanın mektuplarını taşıdı. Hiçbir mektubu atmadı.', drink: 'Ihlamur',
    portrait: P('nuri'), cut: P('nuri_cut'), talk: P('nuri_cut_open'), hiddenUntilMet: true,
  },
  selin: {
    id: 'selin', name: 'Selin', role: 'Film restoratörü, İzmir',
    note: 'Yanmış filmleri kare kare kurtarıyor. Beyaz eldivenleri hep cebinde.', drink: 'Buzlu çay',
    portrait: P('selin'), cut: P('selin_cut'), talk: P('selin_cut_open'), hiddenUntilMet: true,
  },
  anne: {
    id: 'anne', name: 'Annem', role: 'Yıldız, 50 · İstanbul',
    note: 'Bu kasabaya hiç gelmiyor. Nedenini söylemiyor.', drink: '—',
    portrait: P('anne'), cut: P('anne_cut'), talk: P('anne_cut_open'), hiddenUntilMet: true,
  },
  pamuk: {
    id: 'pamuk', name: 'Pamuk', role: 'Çay evinin kedisi',
    note: 'Babaannemden kalan tek canlı. Bir şeyler biliyor gibi.', drink: 'Süt',
    hiddenUntilMet: true,
  },
};

/** Order of cards in the town book. */
export const TOWN_ORDER: CharId[] = ['yusuf', 'sukran', 'elif', 'cevdet', 'hilmi', 'kemal', 'tuncer', 'selin', 'nuri', 'orhan', 'pamuk', 'anne', 'deniz'];
