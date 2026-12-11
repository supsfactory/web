import type { ContentProduct } from '@/features/content/types'
import type { Locale } from '@/features/i18n/locale'

export interface FaqEntry {
  q: string
  a: string
}

export const PRODUCT_FAQ_POOL: Record<'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'nl' | 'sv' | 'no' | 'pl' | 'da' | 'fi' | 'ru' | 'cs' | 'tr' | 'ro' | 'hu' | 'ja' | 'ko' | 'id' | 'th' | 'tl' | 'el' | 'hr' | 'sk' | 'bg' | 'sl' | 'sr' | 'he' | 'ms' | 'lt' | 'lv' | 'et', FaqEntry[]> = {
  en: [
    {
      q: 'What is the minimum order to customize this board?',
      a: 'MOQ is 90–100+ pcs per approved configuration, subject to material-roll and packaging requirements, on one 150 m roll for standard volume production, with pilot runs from 20–50 pcs and 90–100+ pcs for a custom mould.',
    },
    {
      q: 'How long do samples and production take?',
      a: 'Samples are ready in 7–12 days; batch production completes in 25–35 days after confirmed PO and deposit.',
    },
    {
      q: 'Can I change colors, artwork and the logo?',
      a: 'Yes — graphics, colors, EVA traction, logo, packaging and accessories are all customizable on every platform. Share your logo and we produce a visual proof before production.',
    },
    {
      q: 'How is quality controlled before shipment?',
      a: 'Every board passes a 100-point assembly checklist and an 18.0 PSI · 24h hold pressure test before packing; units exceeding a 0.50 PSI/24h pressure drop are auto-rejected.',
    },
  ],
  es: [
    {
      q: '¿Cuál es el pedido mínimo para personalizar esta tabla?',
      a: 'El MOQ de volumen es de 90–100+ uds. por configuración aprobada, según los requisitos de material y embalaje, en un rollo de 150 m para la producción estándar, con pedidos piloto desde 20–50 uds. y 90–100+ uds. para un molde a medida.',
    },
    {
      q: '¿Cuánto tardan las muestras y la producción?',
      a: 'Las muestras están listas en 7–12 días; la producción en serie se completa en 25–35 días tras confirmar el pedido y el depósito.',
    },
    {
      q: '¿Puedo cambiar los colores, el arte y el logo?',
      a: 'Sí: gráficos, colores, EVA, logotipo, embalaje y accesorios se personalizan en cada plataforma. Comparte tu logo y te haremos una prueba visual antes de la producción.',
    },
    {
      q: '¿Cómo se controla la calidad antes del envío?',
      a: 'Cada tabla pasa por una lista de verificación de 100 puntos y una prueba de presión de 18.0 PSI durante 24 h antes de empaquetar; las unidades con una caída de presión superior a 0.50 PSI/24 h se rechazan automáticamente.',
    },
  ],
  fr: [
    {
      q: 'Quelle est la quantité minimale de commande pour personnaliser cette planche ?',
      a: 'Le MOQ de série est de 90–100+ unités par configuration approuvée, selon les exigences d’emballage et de rouleau de matériau, sur un rouleau de 150 m pour la production en volume, avec des lots pilotes dès 20–50 unités et 90–100+ unités pour un moule sur mesure.',
    },
    {
      q: 'Combien de temps prennent les échantillons et la production ?',
      a: 'Les échantillons sont prêts en 7–12 jours ; la production en série est réalisée en 25–35 jours après confirmation de la commande et de l’acompte.',
    },
    {
      q: 'Puis-je modifier les couleurs, les visuels et le logo ?',
      a: 'Oui : graphismes, couleurs, EVA, logo, emballage et accessoires sont personnalisables sur chaque plateforme. Partagez votre logo et nous réalisons une épreuve visuelle avant production.',
    },
    {
      q: 'Comment la qualité est-elle contrôlée avant l’expédition ?',
      a: 'Chaque planche passe une checklist d’assemblage de 100 points et un test de pression de 18,0 PSI pendant 24 h avant le conditionnement ; les unités qui dépassent une chute de pression de 0,50 PSI/24 h sont automatiquement écartées.',
    },
  ],
  de: [
    {
      q: 'Welche Mindestbestellmenge gilt für die Individualisierung dieses Boards?',
      a: 'Die Serien-Mindestbestellmenge beträgt 90–100+ Stück pro freigegebener Konfiguration, abhängig von Materialrolle und Verpackungsanforderungen, auf einer 150-m-Rolle; Pilotserien starten ab 20–50 Stück, für eine Maßform gelten 90–100+ Stück.',
    },
    {
      q: 'Wie lange dauern Muster und Produktion?',
      a: 'Muster sind in 7–12 Tagen fertig; die Serienproduktion wird 25–35 Tage nach bestätigter Bestellung und Anzahlung abgeschlossen.',
    },
    {
      q: 'Kann ich Farben, Design und Logo ändern?',
      a: 'Ja: Grafiken, Farben, EVA, Logo, Verpackung und Zubehör sind auf jeder Plattform anpassbar. Teilen Sie Ihr Logo mit uns — vor der Produktion erhalten Sie einen visuellen Entwurf.',
    },
    {
      q: 'Wie wird die Qualität vor dem Versand kontrolliert?',
      a: 'Jedes Board durchläuft eine 100-Punkte-Montagecheckliste und einen Drucktest (18,0 PSI über 24 h), bevor es verpackt wird; Boards mit einem Druckabfall über 0,50 PSI/24 h werden automatisch aussortiert.',
    },
  ],
  it: [
    {
      q: 'Qual è la quantità minima d’ordine per personalizzare questa tavola?',
      a: 'Il MOQ di volume è di 90–100+ pezzi per configurazione approvata, soggetto ai requisiti di rotolo di materiale e imballaggio, su un rotolo da 150 m per la produzione standard, con lotti pilota da 20–50 pezzi e 90–100+ pezzi per uno stampo su misura.',
    },
    {
      q: 'Quanto richiedono campioni e produzione?',
      a: 'I campioni sono pronti in 7–12 giorni; la produzione in serie si completa in 25–35 giorni dopo PO confermato e acconto.',
    },
    {
      q: 'Posso cambiare colori, grafiche e logo?',
      a: 'Sì: grafiche, colori, EVA, logo, imballaggio e accessori sono personalizzabili su ogni piattaforma. Condividi il tuo logo e produrremo una prova visiva prima della produzione.',
    },
    {
      q: 'Come viene controllata la qualità prima della spedizione?',
      a: 'Ogni tavola supera una checklist di assemblaggio a 100 punti e un test di pressione di 18.0 PSI per 24 ore prima dell’imballaggio; le unità con calo di pressione superiore a 0,50 PSI/24 h vengono scartate automaticamente.',
    },
  ],
  pt: [
    {
      q: 'Qual é a encomenda mínima para personalizar esta prancha?',
      a: 'O MOQ de volume é de 90–100+ unidades por configuração aprovada, sujeito aos requisitos de rolo de material e embalagem, num rolo de 150 m para a produção padrão, com lotes piloto desde 20–50 unidades e 90–100+ unidades para um molde à medida.',
    },
    {
      q: 'Quanto tempo demoram as amostras e a produção?',
      a: 'As amostras estão prontas em 7–12 dias; a produção em série fica concluída em 25–35 dias após PO confirmado e depósito.',
    },
    {
      q: 'Posso alterar cores, arte e logótipo?',
      a: 'Sim: gráficas, cores, EVA, logótipo, embalagem e acessórios são personalizáveis em todas as plataformas. Partilha o teu logótipo e faremos uma prova visual antes da produção.',
    },
    {
      q: 'Como é controlada a qualidade antes do envio?',
      a: 'Cada prancha passa por uma checklist de montagem de 100 pontos e por um teste de pressão de 18.0 PSI durante 24 horas antes da embalagem; as unidades com queda de pressão superior a 0,50 PSI/24 h são rejeitadas automaticamente.',
    },
  ],
  nl: [
    {
      q: 'Wat is de minimum bestelling om deze plank te personaliseren?',
      a: 'Het MOQ voor volume is 90–100+ stuks per goedgekeurde configuratie, onder voorbehoud van materiaalrol- en verpakkingsvereisten, op één rol van 150 m voor standaardproductie, met pilotreeksen vanaf 20–50 stuks en 90–100+ stuks voor een matrijs op maat.',
    },
    {
      q: 'Hoe lang duren monsters en productie?',
      a: 'Monsters zijn klaar in 7–12 dagen; de serieproductie is gereed in 25–35 dagen na bevestigde PO en aanbetaling.',
    },
    {
      q: 'Kan ik kleuren, opdruk en logo wijzigen?',
      a: 'Ja: opdruk, kleuren, EVA, logo, verpakking en accessoires zijn op elk platform aan te passen. Deel je logo en we maken een visueel bewijs vóór de productie.',
    },
    {
      q: 'Hoe wordt de kwaliteit gecontroleerd vóór verzending?',
      a: 'Elke plank doorloopt een montagechecklist van 100 punten en een druktest van 18.0 PSI gedurende 24 uur vóór het verpakken; units met een drukval van meer dan 0,50 PSI/24 uur worden automatisch afgekeurd.',
    },
  ],
  sv: [
    {
      q: 'Vad är minsta beställningskvantitet för att anpassa den här brädan?',
      a: 'Volym-MOQ:n är 90–100+ st per godkänd konfiguration, med förbehåll för krav på materialrulle och förpackning, på en rulle á 150 m för standardproduktion, med pilotpartier från 20–50 st och 90–100+ st för specialform.',
    },
    {
      q: 'Hur lång tid tar prov och produktion?',
      a: 'Prov är klara inom 7–12 dagar; serieproduktionen är klar inom 25–35 dagar efter bekräftad PO och handpenning.',
    },
    {
      q: 'Kan jag ändra färger, tryck och logotyp?',
      a: 'Ja: grafik, färger, EVA, logotyp, förpackning och tillbehör kan anpassas på alla plattformar. Dela din logotyp så tar vi fram ett visuellt bevis före produktion.',
    },
    {
      q: 'Hur kontrolleras kvaliteten före leverans?',
      a: 'Varje bräda genomgår en monteringschecklista på 100 punkter och ett trycktålighetstest på 18.0 PSI under 24 timmar före packning; enheter med tryckfall över 0,50 PSI/24 h avvisas automatiskt.',
    },
  ],
  no: [
    {
      q: 'Hva er minste bestillingskvantum for a tilpasse dette brettet?',
      a: 'Volum-MOQ-en er 90–100+ stk per godkjent konfigurasjon, avhengig av krav til materialrulle og emballasje, p\u00e5 en rulle p\u00e5 150 m for standardproduksjon, med pilotpartier fra 20–50 stk og 90–100+ stk for en egen form.',
    },
    {
      q: 'Hvor lang tid tar pr\u00f8ve- og produksjon?',
      a: 'Pr\u00f8ver er klare innen 7–12 dager; serieproduksjonen er ferdig innen 25–35 dager etter bekreftet PO og depositum.',
    },
    {
      q: 'Kan jeg endre farger, trykk og logo?',
      a: 'Ja: grafikk, farger, EVA, logo, emballasje og tilbeh\u00f8r kan tilpasses p\u00e5 alle plattformer. Del logoen din s\u00e5 lager vi en visuell korrektur f\u00f8r produksjonen.',
    },
    {
      q: 'Hvordan kontrolleres kvaliteten f\u00f8r levering?',
      a: 'Hvert brett g\u00e5r gjennom en monteringssjekkliste p\u00e5 100 punkter og en trykkpr\u00f8ving p\u00e5 18.0 PSI i 24 timer f\u00f8r pakking; enheter med trykkfall p\u00e5 over 0,50 PSI/24 h avvises automatisk.',
    },
  ],
  pl: [
    {
      q: 'Jaka jest minimalna ilość zamówienia, aby spersonalizować tę deskę?',
      a: 'Minimalna ilość zamówienia (MOQ) dla produkcji seryjnej wynosi 90–100+ szt na zatwierdzoną konfigurację, zależnie od wymagań dotyczących rolki materiału i opakowania, na jednej rolce 150 m dla produkcji standardowej; serie pilotażowe zaczynają się od 20–50 szt, a dla formy na zamówienie obowiązuje 90–100+ szt.',
    },
    {
      q: 'Ile trwają próbki i produkcja?',
      a: 'Próbki są gotowe w 7–12 dni; produkcja seryjna kończy się w 25–35 dni po potwierdzeniu zamówienia i wpłacie zaliczki.',
    },
    {
      q: 'Czy mogę zmienić kolory, grafikę i logo?',
      a: 'Tak: grafika, kolory, podkładka EVA, logo, opakowanie i akcesoria są personalizowalne na każdej platformie. Prześlij logo, a przed produkcją przygotujemy wzór do zatwierdzenia.',
    },
    {
      q: 'Jak kontrolowana jest jakość przed wysyłką?',
      a: 'Każda deska przechodzi 100-punktową listę kontrolną montażu oraz test ciśnieniowy 18.0 PSI przez 24 godziny przed pakowaniem; egzemplarze ze spadkiem ciśnienia powyżej 0.50 PSI/24 h są automatycznie odrzucane.',
    },
  ],
  da: [
    {
      q: 'Hvad er minimumsordren for at tilpasse dette bræt?',
      a: 'Minimumsordren (MOQ) for serieproduktion er 90–100+ stk pr. godkendt konfiguration, afhængigt af krav til materialerulle og emballage, på en rulle på 150 m til standardproduktion, med pilotpartier fra 20–50 stk og 90–100+ stk til en specialform.',
    },
    {
      q: 'Hvor lang tid tager prøver og produktion?',
      a: 'Prøver er klar på 7–12 dage; serieproduktionen er færdig på 25–35 dage efter bekræftet købsordre og depositum.',
    },
    {
      q: 'Kan jeg ændre farver, grafik og logo?',
      a: 'Ja: grafik, farver, EVA, logo, emballage og tilbehør kan tilpasses på alle platforme. Del dit logo, så udarbejder vi en visuel korrektur før produktionen.',
    },
    {
      q: 'Hvordan kontrolleres kvaliteten før levering?',
      a: 'Hvert bræt gennemgår en montagekontrolliste med 100 punkter og en trykprøvning på 18.0 PSI i 24 timer før pakning; enheder med et trykfald på over 0,50 PSI/24 h kasseres automatisk.',
    },
  ],
  fi: [
    {
      q: 'Mikä on minimitilaus (MOQ), jos haluan räätälöidä tämän laudan?',
      a: 'Sarjatuotannon minimitilaus (MOQ) on 90–100+ kpl hyväksyttyä kokoonpanoa kohti, riippuen materiaalirullan ja pakkauksen vaatimuksista, yhdeltä 150 m rullalta vakiomäärätuotannossa. Pilottierät alkavat 20–50 kpl:stä ja oma muoto vaatii 90–100+ kpl.',
    },
    {
      q: 'Kuinka kauan näytteiden ja tuotannon valmistuminen kestää?',
      a: 'Näytteet ovat valmiit 7–12 päivässä; sarjatuotanto valmistuu 25–35 päivässä vahvistetun tilauksen ja käsirahan jälkeen.',
    },
    {
      q: 'Voinko muuttaa värejä, kuvitusta ja logoa?',
      a: 'Kyllä: kuvitus, värit, EVA-matto, logo, pakkaus ja lisävarusteet ovat räätälöitavissa jokaisella alustalla. Lähetä logosi, niin teemme visuaalisen tarkastuksen ennen tuotantoa.',
    },
    {
      q: 'Miten laatu varmennetaan ennen lähetystä?',
      a: 'Jokainen lauta käy läpi 100 pisteen asennuslistan ja 18.0 PSI:n 24 tunnin painepitoisuustestin ennen pakkaamista; yksiköt, joissa paine laskee yli 0,50 PSI/24 h, hylätään automaattisesti.',
    },
  ],
  ru: [
    {
      q: 'Каков минимальный заказ (MOQ) для индивидуализации этой доски?',
      a: 'Минимальный заказ (MOQ) для серийного производства составляет 90–100+ шт. на одну утверждённую конфигурацию, с учётом требований к рулону материала и упаковке, на одном рулоне 150 м для стандартного серийного производства; пилотные партии начинаются с 20–50 шт., а индивидуальная пресс-форма требует 90–100+ шт.',
    },
    {
      q: 'Сколько занимают образцы и производство?',
      a: 'Образцы готовы за 7–12 дней; серийное производство завершается за 25–35 дней после подтверждения заказа (PO) и внесения аванса.',
    },
    {
      q: 'Могу ли я изменить цвета, графику и логотип?',
      a: 'Да: графика, цвета, покрытие EVA, логотип, упаковка и аксессуары адаптируются на любой платформе. Пришлите логотип — мы подготовим визуальное подтверждение до начала производства.',
    },
    {
      q: 'Как контролируется качество перед отгрузкой?',
      a: 'Каждая доска проходит 100-пунктовый чек-лист сборки и испытание давлением 18.0 PSI в течение 24 ч перед упаковкой; изделия с падением давления более 0,50 PSI/24 ч отбраковываются автоматически.',
    },
  ],
  cs: [
    {
      q: 'Jaké je minimální množství objednávky pro úpravu této desky?',
      a: 'Minimální množství objednávky (MOQ) pro sériovou výrobu činí 90–100+ ks na jednu schválenou konfiguraci, s ohledem na požadavky na roli materiálu a obal, z jedné role o délce 150 m pro standardní výrobu; pilotní dávky začínají na 20–50 ks a vlastní forma vyžaduje 90–100+ ks.',
    },
    {
      q: 'Jak dlouho trvá výroba vzorků a sériová výroba?',
      a: 'Vzorky jsou připraveny za 7–12 dní; sériová výroba je dokončena za 25–35 dní po potvrzení objednávky (PO) a úhradě zálohy.',
    },
    {
      q: 'Mohu změnit barvy, grafiku a logo?',
      a: 'Ano: grafika, barvy, protiskluzová podložka EVA, logo, obal a příslušenství lze přizpůsobit na jakékoli platformě. Pošlete nám logo a ještě před výrobou připravíme vizuální náhled.',
    },
    {
      q: 'Jak se kontroluje kvalita před odesláním?',
      a: 'Každá deska projde 100bodem kontrolním seznamem montáže a zkouškou tlakem 18.0 PSI po dobu 24 h před zabalením; výrobky s poklesem tlaku více než 0,50 PSI/24 h jsou automaticky vyřazeny.',
    },
  ],
  tr: [
    {
      q: 'Bu tahtayı özelleştirmek için minimum sipariş miktarı nedir?',
      a: 'Standart hacim üretiminde tek bir 150 m rulo üzerinde, malzeme rulosu ve ambalaj gereksinimlerine bağlı olarak, onaylanmış her konfigürasyon için minimum sipariş miktarı (MOQ) 90–100+ adettir; deneme üretimleri 20–50 adetten başlar ve özel kalıp için 90–100+ adet gerekir.',
    },
    {
      q: 'Numuneler ve üretim ne kadar sürer?',
      a: 'Numuneler 7–12 günde hazır olur; sipariş (PO) ve depozito teyit edildikten sonra seri üretim 25–35 günde tamamlanır.',
    },
    {
      q: 'Renkleri, görsel tasarımı ve logoyu değiştirebilir miyim?',
      a: 'Evet — grafikler, renkler, EVA kaymaz kaplama, logo, ambalaj ve aksesuarlar her platformda özelleştirilebilir. Logonuzu paylaşın, üretim öncesi görsel bir onay hazırlayalım.',
    },
    {
      q: 'Sevkiyat öncesinde kalite nasıl kontrol ediliyor?',
      a: 'Her tahta ambalajlamadan önce 100 maddelik montaj kontrol listesinden ve 18.0 PSI · 24 saat basınç tutma testinden geçer; 24 saatte 0,50 PSI üzeri basınç kaybı yaşayan ürünler otomatik olarak elenir.',
    },
  ],
  ro: [
    {
      q: 'Care este cantitatea minimă de comandă pentru a personaliza această placă?',
      a: 'Pentru producția de serie, cantitatea minimă de comandă (MOQ) este de 90–100+ buc. pe configurația aprobată, sub rezerva cerințelor privind rola de material și ambalajul, pe o rolă de 150 m; loturile pilot încep de la 20–50 buc., iar pentru o matriță dedicată sunt necesare 90–100+ buc.',
    },
    {
      q: 'Cât durează mostrele și producția?',
      a: 'Mostrele sunt gata în 7–12 zile; producția de serie se finalizează în 25–35 de zile după confirmarea comenzii (PO) și a avansului.',
    },
    {
      q: 'Pot modifica culorile, grafica și logo-ul?',
      a: 'Da — grafica, culorile, covorașul antiderapant EVA, logo-ul, ambalajul și accesoriile sunt personalizabile pe fiecare platformă. Trimiteți-ne logo-ul, iar noi pregătim o probă vizuală înainte de producție.',
    },
    {
      q: 'Cum este controlată calitatea înainte de expediere?',
      a: 'Fiecare placă trece printr-o listă de verificare a asamblării de 100 de puncte și un test de presiune de 18.0 PSI · 24 de ore înainte de ambalare; piesele cu o cădere de presiune de peste 0,50 PSI/24 h sunt respinse automat.',
    },
  ],
  hu: [
    {
      q: 'Mi a minimális rendelési mennyiség ennek a táblának a testreszabásához?',
      a: 'A sorozatgyártásnál a minimális rendelési mennyiség (MOQ) jóváhagyott konfigurációnként 90–100+ db, az anyagtekercsre és a csomagolásra vonatkozó követelményektől függően, egy 150 m tekercsen; a próbatételek 20–50 db-tól indulnak, az egyedi sajáformához pedig 90–100+ db szükséges.',
    },
    {
      q: 'Mennyi ideig tart a minták és a gyártás elkészítése?',
      a: 'A minták 7–12 nap alatt elkészülnek; a sorozatgyártás a rendelés (PO) és az előleg megerősítése után 25–35 nap alatt fejeződik be.',
    },
    {
      q: 'Módosíthatom a színeket, a grafikát és a logót?',
      a: 'Igen — a grafika, a színek, az EVA csúszásgátló szőnyeg, a logó, a csomagolás és a tartozékok minden platformon testreszabhatók. Küldje el nekünk a logót, és mi a gyártás előtt vizuális mintát készítünk.',
    },
    {
      q: 'Hogyan ellenőrzik a minőséget szállítás előtt?',
      a: 'Minden tábla átmegy egy 100 pontos összeállítási ellenőrzőlistán, és a csomagolás előtt egy 18.0 PSI · 24 órás nyomáspróbán; a 0,50 PSI/24 h-nél nagyobb nyomáseséssel járó termékeket automatikusan kizárjuk.',
    },
  ],
  ja: [
    {
      q: 'このボードをカスタマイズする際の最小注文数はいくつですか？',
      a: 'MOQは承認済み構成あたり90–100+台で、材料ロールおよび包装要件により異なります。標準的な量産は1本の150 mロールで行われ、パイロット生産は20–50台から、カスタム金型では90–100+台です。',
    },
    {
      q: 'サンプルと生産にはどのくらいかかりますか？',
      a: 'サンプルは7–12日で完成します。バッチ生産は確定POおよびデポジット後25–35日で完了します。',
    },
    {
      q: 'カラー、アートワーク、ロゴは変更できますか？',
      a: 'はい — グラフィック、カラー、EVAトラクション、ロゴ、包装、アクセサリーは、すべてのプラットフォームでカスタマイズ可能です。ロゴをお送りいただければ、生産前にビジュアルプルーフを作成します。',
    },
    {
      q: '出荷前の品質管理はどのように行われますか？',
      a: 'すべてのボードは、梱包前に100点の組立チェックリストと18.0 PSI · 24時間保持の耐圧試験を通過します。0.50 PSI/24hを超える圧力低下があった個体は自動的に不合格となります。',
    },
  ],
  ko: [
    {
      q: '이 보드를 커스터마이징하기 위한 최소 주문 수량은 얼마인가요?',
      a: '승인된 구성당 MOQ는 90–100+대이며, 재료 롤 및 포장 요건에 따라 달라집니다. 표준 양산은 150 m 롤 1개에서 진행되며, 파일럿 생산은 20–50대부터, 커스텀 금형은 90–100+대입니다.',
    },
    {
      q: '샘플과 생산에는 얼마나 걸리나요?',
      a: '샘플은 7–12일 안에 완성되며, 배치 생산은 확정 PO 및 계약금 후 25–35일 안에 완료됩니다.',
    },
    {
      q: '색상, 아트워크, 로고는 변경할 수 있나요?',
      a: '예 — 그래픽, 색상, EVA 데크패드, 로고, 포장, 액세서리는 모든 플랫폼에서 커스터마이징할 수 있습니다. 로고를 보내주시면 생산 전에 비주얼 프루프를 제작해 드립니다.',
    },
    {
      q: '출하 전 품질은 어떻게 관리되나요?',
      a: '모든 보드는 포장 전에 100점 조립 체크리스트와 18.0 PSI · 24시간 유지 내압 시험을 통과합니다. 0.50 PSI/24h를 초과하는 압력 저하가 발생한 제품은 자동으로 거부됩니다.',
    },
  ],
  id: [
    {
      q: 'Berapa kuantitas pesanan minimum untuk mengustomisasi papan ini?',
      a: 'MOQ adalah 90–100+ unit per konfigurasi yang disetujui, bergantung pada kebutuhan roll material dan pengemasan, dengan satu roll 150 m untuk produksi volume standar, batch pilot mulai 20–50 unit, dan 90–100+ unit untuk cetakan kustom.',
    },
    {
      q: 'Berapa lama waktu yang dibutuhkan untuk sampel dan produksi?',
      a: 'Sampel siap dalam 7–12 hari; produksi batch selesai dalam 25–35 hari setelah PO dan deposit dikonfirmasi.',
    },
    {
      q: 'Apakah saya bisa mengubah warna, artwork, dan logo?',
      a: 'Ya — grafis, warna, traksi EVA, logo, pengemasan, dan aksesori semuanya dapat dikustomisasi di setiap platform. Bagikan logo Anda dan kami akan membuat bukti visual sebelum produksi.',
    },
    {
      q: 'Bagaimana kualitas dikontrol sebelum pengiriman?',
      a: 'Setiap papan melewati daftar periksa perakitan 100 titik dan uji tekanan 18.0 PSI · ditahan 24 jam sebelum dikemas; unit dengan penurunan tekanan melebihi 0.50 PSI/24 jam ditolak otomatis.',
    },
  ],
  th: [
    {
      q: 'จำนวนสั่งซื้อขั้นต่ำสำหรับการปรับแต่งบอร์ดนี้คือเท่าใด?',
      a: 'MOQ คือ 90–100+ ลำต่อการกำหนดค่าที่อนุมัติ ขึ้นอยู่กับความต้องการม้วนวัสดุและบรรจุภัณฑ์ โดยใช้ม้วนวัสดุ 150 ม. หนึ่งม้วนสำหรับการผลิตปริมาณมาตรฐาน ล็อตนำร่องเริ่มต้นที่ 20–50 ลำ และ 90–100+ ลำสำหรับแม่พิมพ์พิเศษ',
    },
    {
      q: 'ตัวอย่างและการผลิตใช้เวลานานเท่าใด?',
      a: 'ตัวอย่างแล้วเสร็จภายใน 7–12 วัน การผลิตจำนวนมากแล้วเสร็จภายใน 25–35 วันหลังยืนยัน PO และเงินมัดจำ',
    },
    {
      q: 'เปลี่ยนสี อาร์ตเวิร์ก และโลโก้ได้หรือไม่?',
      a: 'ได้ — กราฟิก สี แผ่นรอง EVA โลโก้ บรรจุภัณฑ์ และอุปกรณ์เสริมปรับแต่งได้ทุกแพลตฟอร์ม ส่งโลโก้มาได้เลย เราจะทำภาพตัวอย่างให้ดูก่อนเริ่มผลิต',
    },
    {
      q: 'คุณภาพถูกควบคุมอย่างไรก่อนจัดส่ง?',
      a: 'ทุกลำต้องผ่านเช็กลิสต์การประกอบ 100 ข้อและการทดสอบแรงดัน 18.0 PSI · รักษาไว้ 24 ชั่วโมงก่อนบรรจุ ลำใดที่แรงดันลดลงเกิน 0.50 PSI/24 ชั่วโมงจะถูกตัดสินไม่ผ่านโดยอัตโนมัติ',
    },
  ],
  tl: [
    {
      q: 'Ano ang minimum na order para i-customize ang board na ito?',
      a: 'Ang MOQ ay 90–100+ unit kada aprubadong konfigurasyon, depende sa kinakailangang roll ng materyales at packaging, na may isang 150 m roll para sa standard na volume production, pilot run mula 20–50 unit, at 90–100+ unit para sa custom na mould.',
    },
    {
      q: 'Gaano katagal ang samples at produksyon?',
      a: 'Ang samples ay handa na sa loob ng 7–12 araw; ang batch production ay natatapos sa loob ng 25–35 araw pagkatapos makumpirma ang PO at deposito.',
    },
    {
      q: 'Maaari bang palitan ang mga kulay, artwork, at logo?',
      a: 'Oo — ang graphics, kulay, EVA traction, logo, packaging, at accessories ay pwedeng i-customize sa bawat platform. Ibahagi ang logo mo at gagawa kami ng visual proof bago magsimula ng produksyon.',
    },
    {
      q: 'Paano kinokontrol ang kalidad bago ipadala?',
      a: 'Ang bawat board ay dumadaan sa 100-point assembly checklist at 18.0 PSI · 24-oras na pressure test bago i-pack; ang mga unit na lumampas sa 0.50 PSI/24h pressure drop ay awtomatikong tinatanggihan.',
    },
  ],
  el: [
    {
      q: 'Ποια είναι η ελάχιστη ποσότητα παραγγελίας για προσαρμογή αυτού του board;',
      a: 'Το MOQ είναι 90–100+ μονάδες ανά εγκεκριμένη διαμόρφωση, ανάλογα με το απαιτούμενο ρολό υλικών και συσκευασίας, με ρολό 150 m για τυπική μαζική παραγωγή, δοκιμαστική παρτίδα από 20–50 μονάδες και 90–100+ μονάδες για προσαρμοσμένη μήτρα.',
    },
    {
      q: 'Πόσο διαρκούν τα δείγματα και η παραγωγή;',
      a: 'Τα δείγματα είναι έτοιμα σε 7–12 ημέρες· η παραγωγή παρτίδας ολοκληρώνεται σε 25–35 ημέρες μετά την επιβεβαίωση της PO και της προκαταβολής.',
    },
    {
      q: 'Μπορούν να αλλάξουν χρώματα, artwork και λογότυπο;',
      a: 'Ναι — γραφικά, χρώματα, EVA traction, λογότυπο, συσκευασία και αξεσουάρ προσαρμόζονται ανά πλατφόρμα. Στείλτε μας το λογότυπό σας και θα ετοιμάσουμε οπτική απόδειξη πριν ξεκινήσει η παραγωγή.',
    },
    {
      q: 'Πώς ελέγχεται η ποιότητα πριν την αποστολή;',
      a: 'Κάθε board περνά από checklist συναρμολόγησης 100 σημείων και δοκιμή πίεσης 18.0 PSI · 24 ωρών πριν τη συσκευασία· οι μονάδες που ξεπερνούν την πτώση πίεσης 0.50 PSI/24h απορρίπτονται αυτόματα.',
    },
  ],
  hr: [
    {
      q: 'Koja je minimalna količina narudžbe za prilagodbu ove daske?',
      a: 'MOQ je 90–100+ komada po odobrenoj konfiguraciji, ovisno o zahtjevima role materijala i pakiranja, s rolom od 150 m za standardnu serijsku proizvodnju, pilot serije od 20–50 komada i 90–100+ komada za prilagođeni kalup.',
    },
    {
      q: 'Koliko traju uzorci i proizvodnja?',
      a: 'Uzorci su spremni za 7–12 dana; serijska proizvodnja dovršava se u 25–35 dana nakon potvrđenog PO-a i akontacije.',
    },
    {
      q: 'Mogu li se promijeniti boje, grafika i logotip?',
      a: 'Da — grafika, boje, EVA podloga, logotip, pakiranje i dodaci prilagodljivi su na svakoj platformi. Pošaljite nam svoj logotip i prije proizvodnje pripremit ćemo vizualni prikaz.',
    },
    {
      q: 'Kako se kontrolira kvaliteta prije isporuke?',
      a: 'Svaka daska prolazi checklist montaže sa 100 stavki i ispitivanje tlaka od 18,0 PSI tijekom 24 h prije pakiranja; komadi s padom tlaka većim od 0,50 PSI/24 h automatski se odbijaju.',
    },
  ],
  sk: [
    {
      q: 'Aké je minimálne množstvo objednávky na prispôsobenie tejto dosky?',
      a: 'MOQ je 90–100+ ks na schválenú konfiguráciu, v závislosti od požiadaviek na rolu materiálu a balenia, s rolou 150 m pre štandardnú sériovú výrobu, pilotné série od 20–50 ks a 90–100+ ks pre vlastnú formu.',
    },
    {
      q: 'Ako dlho trvajú vzorky a výroba?',
      a: 'Vzorky sú hotové za 7–12 dní; sériová výroba sa dokončí za 25–35 dní po potvrdenom PO a akonte.',
    },
    {
      q: 'Možno zmeniť farby, grafiku a logotyp?',
      a: 'Áno — grafika, farby, EVA podložka, logotyp, balenie a príslušenstvo sa dajú prispôsobiť na každej platforme. Pošlite nám svoj logotyp a pred výrobou pripravíme vizuálny návrh.',
    },
    {
      q: 'Ako sa kontroluje kvalita pred dodaním?',
      a: 'Každá doska prejde kontrolným zoznamom montáže so 100 bodmi a tlakovou skúškou 18,0 PSI počas 24 h pred balením; kusy s poklesom tlaku väčším ako 0,50 PSI/24 h sa automaticky zamietajú.',
    },
  ],
  bg: [
    {
      q: 'Каква е минималната поръчка за персонализиране на тази дъска?',
      a: 'MOQ е 90–100+ бр. за одобрена конфигурация, според изискванията за ролка материал и опаковка, с ролка от 150 m за стандартното серийно производство, пилотни серии от 20–50 бр. и 90–100+ бр. за персонализиран калъп.',
    },
    {
      q: 'Колко време отнемат образците и производството?',
      a: 'Образците са готови за 7–12 дни; серийното производство се завършва за 25–35 дни след потвърдени PO и депозит.',
    },
    {
      q: 'Могат ли да се променят цветовете, графиката и логото?',
      a: 'Да — графиката, цветовете, подложката EVA, логото, опаковката и аксесоарите могат да се персонализират във всяка платформа. Изпратете ни вашето лого и ще изготвим визуален проект за одобрение преди производството.',
    },
    {
      q: 'Как се контролира качеството преди изпращане?',
      a: 'Всяка дъска преминава през 100-точков checklist за сглобяване и изпитване на налягане 18,0 PSI · задържане 24 ч преди опаковането — ключови проверки, при които бройки със спад на налягането над 0,50 PSI/24 ч се отхвърлят автоматично.',
    },
  ],
  sl: [
    {
      q: 'Kakšno je najmanjše naročilo za prilagoditev te deske?',
      a: 'MOQ je 90–100+ kosov na odobreno konfiguracijo, glede na zahteve za zvitek materiala in embalažo, na enem zvitku dolžine 150 m za standardno serijsko proizvodnjo; poskusne serije se začnejo pri 20–50 kosih, za kalup po meri pa je potrebnih 90–100+ kosov.',
    },
    {
      q: 'Koliko časa trajata vzorci in proizvodnja?',
      a: 'Vzorci so pripravljeni v 7–12 dneh; serijska proizvodnja se zaključi v 25–35 dneh po potrjenem PO in akontaciji.',
    },
    {
      q: 'Ali lahko spremenim barve, grafiko in logotip?',
      a: 'Da — grafika, barve, EVA podloga, logotip, embalaža in dodatki so prilagodljivi na vsaki platformi. Pošljite nam svoj logotip in pred proizvodnjo izdelamo vizualni predogled.',
    },
    {
      q: 'Kako se nadzira kakovost pred odpošiljanjem?',
      a: 'Vsaka deska pred pakiranjem opravi 100-točkovni kontrolni seznam sestavljanja ter preskus tlaka 18,0 PSI z 24-urnim vzdrževanjem; enote, pri katerih padec tlaka presega 0,50 PSI/24 h, se samodejno zavrnejo.',
    },
  ],
  sr: [
    {
      q: 'Која је најмања поруџбина за прилагођавање ове даске?',
      a: 'MOQ је 90–100+ комада по одобреној конфигурацији, у зависности од захтева за ролну материјала и паковање, на једној ролни од 150 m за стандардну серијску производњу; пробне серије почињу од 20–50 комада, а за прилагођени калуп потребно је 90–100+ комада.',
    },
    {
      q: 'Колико трају узорци и производња?',
      a: 'Узорци ће бити спремни за 7–12 дана; серијска производња се завршава за 25–35 дана од потврђеног PO-а и депозита.',
    },
    {
      q: 'Могу ли да променим боје, графику и лого?',
      a: 'Да — графика, боје, EVA подлога, лого, паковање и опрема прилагодљиви су на свакој платформи. Пошаљите нам ваш лого и жељене боје, а ми ћемо припремити визуелни предлог пре производње.',
    },
    {
      q: 'Како се контролише квалитет пре испоруке?',
      a: 'Свака даска пре паковања пролази листу контроле склапања од 100 тачака и тест притиска 18,0 PSI са задржавањем од 24 h; јединице код којих пад притиска прелази 0,50 PSI/24 h се аутоматски одбијају.',
    },
  ],
  he: [
    {
      q: 'מהי כמות ההזמנה המינימלית להתאמה אישית של הלוח הזה?',
      a: 'MOQ הוא 90–100+ יחידות לכל תצורה מאושרת, בכפוף לדרישות גליל החומר והאריזה, על גליל חומר אחד של 150 m לייצור סדרתי סטנדרטי, עם סדרות פיילוט החל מ־20–50 יחידות ו־90–100+ יחידות לתבנית ייעודית.',
    },
    {
      q: 'כמה זמן לוקחים דגימות וייצור?',
      a: 'דגימות מוכנות תוך 7–12 ימים; הייצור הסדרתי מסתיים תוך 25–35 ימים לאחר אישור הזמנת הרכש (PO) והמקדמה.',
    },
    {
      q: 'האם אפשר לשנות צבעים, גרפיקה ולוגו?',
      a: 'כן — גרפיקה, צבעים, משטח EVA, לוגו, אריזה ואביזרים ניתנים להתאמה אישית בכל פלטפורמה. שלחו לנו את הלוגו שלכם ונכין הוכחה חזותית לפני הייצור.',
    },
    {
      q: 'כיצד נשלטת האיכות לפני המשלוח?',
      a: 'כל לוח עובר רשימת בדיקת הרכבה של 100 נקודות ומבחן לחץ של 18.0 PSI · החזקה של 24 שעות לפני האריזה; יחידות שחורגות מירידת לחץ של 0.50 PSI/24 שעות נדחות אוטומטית.',
    },
  ],
  ms: [
    {
      q: 'Berapakah kuantiti pesanan minimum untuk menterapkan papan ini?',
      a: 'MOQ adalah 90–100+ unit setiap konfigurasi diluluskan, tertakluk kepada keperluan gulungan material dan pembungkusan, dengan satu gulungan 150 m untuk pengeluaran volum standard, kelompok pilot dari 20–50 unit, dan 90–100+ unit untuk acuan tersuai.',
    },
    {
      q: 'Berapa lama masa untuk sampel dan pengeluaran?',
      a: 'Sampel siap dalam 7–12 hari; pengeluaran pukal selesai dalam 25–35 hari selepas PO dan deposit disahkan.',
    },
    {
      q: 'Bolehkah saya menukar warna, grafik dan logo?',
      a: 'Ya — grafik, warna, pad dek EVA, logo, pembungkusan dan aksesori semuanya boleh diterapkan pada setiap platform. Kongsi logo anda dan kami akan menghasilkan bukti visual sebelum pengeluaran.',
    },
    {
      q: 'Bagaimana kualiti dikawal sebelum penghantaran?',
      a: 'Setiap papan melalui senarai semak pemasangan 100 titik dan ujian tekanan 18.0 PSI · ditahan 24 jam sebelum pembungkusan; unit dengan susutan tekanan melebihi 0.50 PSI/24 jam ditolak secara automatik.',
    },
  ],
  lt: [
    {
      q: 'Koks yra minimalus užsakymo kiekis šios lentos pritaikymui?',
      a: 'MOQ yra 90–100+ vnt. pagal patvirtintą konfigūraciją, atsižvelgiant į medžiagų ritinių ir pakavimo reikalavimus, viename 150 m ritinyje standartinės apimties gamybai, pilotinės serijos nuo 20–50 vnt. ir 90–100+ vnt. individualiai formai.',
    },
    {
      q: 'Kiek laiko trunka pavyzdžių kūrimas ir gamyba?',
      a: 'Pavyzdžiai paruošiami per 7–12 dienų; serijinė gamyba užbaigiama per 25–35 dienas po patvirtinto pirkimo užsakymo (PU) ir avanso.',
    },
    {
      q: 'Ar galiu keisti spalvas, grafiką ir logotipą?',
      a: 'Taip — grafika, spalvos, EVA denio pagalvėlė, logotipas, pakavimas ir priedai visi pritaikomi kiekvienoje platformoje. Atsiųskite savo logotipą ir prieš gamybą paruošime vizualų maketą.',
    },
    {
      q: 'Kaip kontroliuojama kokybė prieš pristatymą?',
      a: 'Kiekviena lenta prieš pakavimą praeina 100 punktų surinkimo kontrolinį sąrašą ir 18,0 PSI slėgio bandymą · laikoma 24 valandas; vienetai, kurių slėgio kritimas viršija 0,50 PSI/24 val., atmetami automatiškai.',
    },
  ],
  lv: [
    {
      q: 'Kāds ir minimālais pasūtījuma daudzums šī dēļa pielāgošanai?',
      a: 'MOQ ir 90–100+ gab. pēc apstiprinātas konfigurācijas, ņemot vērā materiālu ruļļu un iepakojuma prasības, vienā 150 m rullī standarta apjoma ražošanai, pilotpartijas no 20–50 gab. un 90–100+ gab. pielāgotai formai.',
    },
    {
      q: 'Cik ilgi notiek paraugu izgatavošana un ražošana?',
      a: 'Paraugi tiek sagatavoti 7–12 dienu laikā; sērijveida ražošana tiek pabeigta 25–35 dienu laikā pēc apstiprināta pirkuma pasūtījuma (PP) un avansa.',
    },
    {
      q: 'Vai varu mainīt krāsas, grafiku un logotipu?',
      a: 'Jā — grafika, krāsas, EVA paliktnis, logotips, iepakojums un piederumi ir pielāgojami katrai platformai. Atsūtiet mums savu logotipu, un pirms ražošanas sagatavosim vizuālu maketu.',
    },
    {
      q: 'Kā tiek kontrolēta kvalitāte pirms piegādes?',
      a: 'Katrs dēlis pirms iepakojuma iziet 100 punktu montāžas kontrolsarakstu un 18,0 PSI spiediena testu · noturēts 24 stundas; vienības, kuru spiediena kritums pārsniedz 0,50 PSI/24 h, tiek automātiski noraidītas.',
    },
  ],
  et: [
    {
      q: 'Kui suur on minimaalne tellimuse kogus selle laua kohandamiseks?',
      a: 'MOQ on 90–100+ tk kinnitatud konfiguratsiooni kohta, arvestades materjalirulli ja pakendi nõudeid, ühel 150 m rullil standardses mahutootmises, pilotpartiid alates 20–50 tk ja 90–100+ tk kohandatud vormi jaoks.',
    },
    {
      q: 'Kui kaua võtab aega proovide valmistamine ja tootmine?',
      a: 'Proovid valmivad 7–12 päeva jooksul; partii tootmine lõpetatakse 25–35 päeva jooksul pärast kinnitatud ostutellimust (OT) ja ettemaksu.',
    },
    {
      q: 'Kas saan muuta värve, graafikat ja logot?',
      a: 'Jah — graafika, värvid, EVA-tekk, logo, pakend ja lisavarustus on kohandatavad igal platvormil. Saada meile oma logo ja valmistame enne tootmist visuaalse mustandi.',
    },
    {
      q: 'Kuidas kontrollitakse kvaliteeti enne kohaletoimetamist?',
      a: 'Iga laud läbib enne pakkimist 100-punktilise montaaži kontroll-loendi ja 18,0 PSI rõhutesti · hoitakse 24 tundi; üksused, mille rõhulangus ületab 0,50 PSI/24 h, lükatakse automaatselt tagasi.',
    },
  ],
}

export function productFaqs(product: ContentProduct, locale: Locale): FaqEntry[] {
  const specific = product.faqs ?? []
  const pool = PRODUCT_FAQ_POOL[locale as keyof typeof PRODUCT_FAQ_POOL] ?? PRODUCT_FAQ_POOL.en
  return [...specific, ...pool]
}