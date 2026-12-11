import { BRAND_COMPANY_NAME, BRAND_PARENT_BRAND } from '@/config/branding'

export const LLM_SITE_DESCRIPTION =
  `{SITE} is the SUP product development and manufacturing division of ${BRAND_COMPANY_NAME}, a 12,500 m² inflatable manufacturing plant in Qingdao, China. We build SUP boards to your specification — engineering, tooling, sampling, production and export. You own the brand, the market and the customer; we own the manufacturing. We do not sell to end consumers and we do not compete with our clients in any market. MOQ is confirmed after specification review: 5–10 units for co-branding/logo overlay on existing platforms, 20–50 units for pilot batches with custom graphics, and 90–100+ units per approved configuration for standard volume production (subject to material-roll and packaging requirements); custom-mould shapes run at the volume tier. A 150 m drop-stitch material roll yields different board counts depending on board size, construction and nesting layout. Samples are ready in 7–12 days; bulk production 25–35 days after confirmed PO and deposit (custom mould tooling adds 15–20 days). All pricing, certification scope and lead times are project-confirmed — request a quote for your specific requirements.`


/**
 * Locale-aware organization description for the JSON-LD `Organization` node.
 * `en` is the canonical source (`LLM_SITE_DESCRIPTION`); the rest mirror it
 * so the structured-data description matches the page language. The
 * `llms-full.txt` header keeps using the English constant — that document is
 * English-only.
 */
export const LLM_SITE_DESCRIPTION_BY_LOCALE: Record<string, string> = {
  en: LLM_SITE_DESCRIPTION,
  es: `{SITE} es la división de desarrollo de producto y fabricación de SUP de ${BRAND_COMPANY_NAME}, una planta de fabricación de productos hinchables de 12.500 m² en Qingdao, China. Construimos tablas de SUP según tu especificación: ingeniería, utillaje, muestras, producción y exportación. La marca, el mercado y el cliente son tuyos; la fabricación es nuestra. No vendemos a consumidores finales ni competimos con nuestros clientes en ningún mercado. El MOQ se confirma tras la revisión de especificaciones: 5–10 unidades para co-branding o solo logotipo sobre plataformas existentes, 20–50 unidades para lotes piloto con gráficos personalizados y 90–100+ unidades por configuración aprobada para producción de volumen estándar (según los requisitos de material y embalaje); las formas de molde a medida se fabrican en el tramo de volumen. Un rollo de material drop-stitch de 150 m rinde un número distinto de tablas según el tamaño de la tabla, la construcción y la disposición de corte. Las muestras están listas en 7–12 días; la producción en serie tarda 25–35 días tras la confirmación del PO y el depósito (el utillaje de molde a medida añade 15–20 días). Todos los precios, el alcance de la certificación y los plazos se confirman por proyecto: solicita un presupuesto para tus requisitos concretos.`,
  fr: `{SITE} est la division du développement de produits et de la fabrication de SUP de ${BRAND_COMPANY_NAME}, une usine de produits gonflables de 12 500 m² à Qingdao, en Chine. Nous construisons des planches SUP selon votre spécification : ingénierie, outillage, échantillons, production et export. La marque, le marché et le client sont les vôtres ; la fabrication est la nôtre. Nous ne vendons pas au grand public et ne concurrençons pas nos clients sur aucun marché. Le MOQ est confirmé après revue de spécification : 5–10 unités pour le co-branding ou le simple logo sur plateformes existantes, 20–50 unités pour les lots pilotes avec visuels personnalisés, et 90–100+ unités par configuration approuvée pour la production en volume standard (selon les exigences de matière et d'emballage) ; les formes sur moule dédié sont produites au palier volume. Un rouleau de matière drop-stitch de 150 m rend un nombre de planches variable selon la taille de la planche, la construction et l'implantation des pièces. Les échantillons sont prêts en 7–12 jours ; la production en série prend 25–35 jours après confirmation du PO et de l'acompte (l'outillage de moule dédié ajoute 15–20 jours). Tous les prix, le périmètre de certification et les délais sont confirmés par projet — demandez un devis pour vos besoins précis.`,
  de: `{SITE} ist die Produktentwicklungs- und Fertigungsabteilung für SUP der ${BRAND_COMPANY_NAME}, einem 12.500 m² großen Werk für aufblasbare Produkte in Qingdao, China. Wir bauen SUP-Boards nach Ihrer Spezifikation — Engineering, Werkzeugbau, Bemusterung, Produktion und Export. Die Marke, der Markt und der Kunde gehören Ihnen; die Fertigung gehört uns. Wir verkaufen nicht an Endverbraucher und treten unseren Kunden in keinem Markt entgegen. Die MOQ wird nach der Spezifikationsprüfung bestätigt: 5–10 Stück für Co-Branding bzw. reines Logo auf bestehenden Plattformen, 20–50 Stück für Pilotlose mit individuellen Grafiken und 90–100+ Stück je genehmigter Konfiguration für die Serienproduktion (abhängig von Materialrollen- und Verpackungsanforderungen); Formen mit Sonderwerkzeug laufen in der Volumenklasse. Eine 150-m-Drop-Stitch-Materialrolle ergibt je nach Boardgröße, Konstruktion und Nesting-Layout eine unterschiedliche Stückzahl. Muster stehen in 7–12 Tagen bereit; die Serienproduktion dauert 25–35 Tage nach bestätigter Bestellung und Anzahlung (Sonderwerkzeug kostet 15–20 Tage zusätzlich). Alle Preise, Zertifizierungsumfänge und Lieferzeiten werden projektabhängig bestätigt — fordern Sie ein Angebot für Ihre konkreten Anforderungen an.`,
  it: `{SITE} è la divisione di sviluppo prodotto e produzione di SUP di ${BRAND_COMPANY_NAME}, uno stabilimento di 12.500 m² per la produzione di prodotti gonfiabili a Qingdao, Cina. Costruiamo tavole SUP secondo la vostra specifica — ingegneria, stampi, campionatura, produzione ed export. Il brand, il mercato e il cliente sono vostri; la produzione è nostra. Non vendiamo al consumatore finale e non competiamo con i nostri clienti in nessun mercato. Il MOQ viene confermato dopo la revisione della specifica: 5–10 pezzi per co-branding o solo logo su piattaforme esistenti, 20–50 pezzi per lotti pilota con grafiche personalizzate e 90–100+ pezzi per configurazione approvata nella produzione di volume standard (secondo i requisiti di materiale e confezionamento); le forme con stampo dedicato vengono prodotte al livello volume. Un rotolo da 150 m di materiale drop-stitch rende un numero di tavole diverso a seconda di dimensione, costruzione e disposizione delle parti in tavola. I campioni sono pronti in 7–12 giorni; la produzione di serie richiede 25–35 giorni dopo conferma di PO e acconto (lo stampo dedicato aggiunge 15–20 giorni). Tutti i prezzi, gli ambiti di certificazione e i tempi di consegna sono confermati per progetto — richiedete un preventivo per le vostre esigenze specifiche.`,
  pt: `{SITE} é a divisão de desenvolvimento de produtos e fabricação de SUP da ${BRAND_COMPANY_NAME}, uma fábrica de produtos insufláveis de 12.500 m² em Qingdao, China. Construímos pranchas de SUP de acordo com a sua especificação — engenharia, moldes, amostras, produção e exportação. A marca, o mercado e o cliente são seus; a fabricação é nossa. Não vendemos ao consumidor final nem competimos com os nossos clientes em nenhum mercado. O MOQ é confirmado após a revisão da especificação: 5–10 unidades para co-branding ou apenas logótipo sobre plataformas existentes, 20–50 unidades para lotes piloto com gráficos personalizados e 90–100+ unidades por configuração aprovada na produção de volume padrão (conforme os requisitos de material e embalagem); formas com molde dedicado são produzidas na faixa de volume. Um rolo de 150 m de material drop-stitch rende um número diferente de pranchas conforme o tamanho, a construção e o assentamento das peças. As amostras ficam prontas em 7–12 dias; a produção em série demora 25–35 dias após a confirmação do PO e do depósito (o molde dedicado acrescenta 15–20 dias). Todos os preços, âmbitos de certificação e prazos são confirmados por projeto — peça uma cotação para os seus requisitos específicos.`,
  nl: `{SITE} is de productontwikkelings- en fabricagedivisie voor SUP van ${BRAND_COMPANY_NAME}, een fabriek voor opblaasbare producten van 12.500 m² in Qingdao, China. Wij bouwen SUP-borden volgens uw specificatie — engineering, gereedschap, monsters, productie en export. Het merk, de markt en de klant zijn van u; de fabricage is van ons. Wij verkopen niet aan eindgebruikers en concurreren met onze klanten in geen enkele markt. De MOQ wordt na de specificatiereview bevestigd: 5–10 stuks voor co-branding of alleen een logo op bestaande platforms, 20–50 stuks voor pilotpartijen met eigen artwork en 90–100+ stuks per goedgekeurde configuratie voor de standaardserieproductie (afhankelijk van materiaalrol- en verpakkingsvereisten); vormen met een eigen mal worden in de volumeklasse geproduceerd. Een materiaalrol van 150 m drop-stitch levert een verschillend aantal borden op, afhankelijk van bordformaat, constructie en nestingindeling. Monsters zijn binnen 7–12 dagen klaar; de serieproductie duurt 25–35 dagen na bevestigde PO en aanbetaling (een eigen mal kost 15–20 dagen extra). Alle prijzen, certificaatsscope en levertijden worden per project bevestigd — vraag een offerte aan voor uw specifieke wensen.`,
  sv: `{SITE} är SUP-produktutvecklings- och tillverkningsdivisionen inom ${BRAND_COMPANY_NAME}, en 12 500 m² stor fabrik för uppblåsbara produkter i Qingdao, Kina. Vi bygger SUP-bräddor enligt din specifikation — konstruktion, formverktyg, prov, tillverkning och export. Varumärket, marknaden och kunden är dina; tillverkningen är vår. Vi säljer inte till slutkonsumenter och konkurrerar inte med våra kunder på någon marknad. MOQ bekräftas efter specifikationsgranskning: 5–10 styck för co-branding eller endast logotyp på befintliga plattformar, 20–50 styck för pilotpartier med egen grafik och 90–100+ styck per godkänd konfiguration för standardvolymproduktion (beroende på krav på materialrulle och förpackning); former med specialform tillverkas i volymklassen. En 150 m drop-stitch-materialrulle ger ett olikt antal brädor beroende på brädstorlek, konstruktion och placering av utstick. Proven är klara på 7–12 dagar; serieproduktionen tar 25–35 dagar efter bekräftad PO och insättning (specialform tar ytterligare 15–20 dagar). Alla priser, certifieringsomfattning och leveranstider bekräftas per projekt — begär en offert för dina specifika krav.`,
  no: `{SITE} er SUP-produktutviklings- og produksjonsdivisjonen i ${BRAND_COMPANY_NAME}, en 12 500 m² stor fabrikk for oppblåsbare produkter i Qingdao, Kina. Vi bygger SUP-brett etter din spesifikasjon — konstruksjon, formverktøy, prøver, produksjon og eksport. Merkenavnet, markedet og kunden er dine; produksjonen er vår. Vi selger ikke til sluttbrukere og konkurrerer ikke med våre kunder i noe marked. MOQ bekreftes etter spesifikasjonsgjennomgang: 5–10 stk. for co-branding eller kun logo på eksisterende plattformer, 20–50 stk. for pilotpartier med egen grafikk og 90–100+ stk. per godkjent konfigurasjon for standardvolumproduksjon (avhengig av krav til materialrull og emballasje); former med spesialform produseres i volumklassen. En 150 m drop-stitch-materialrull gir et varierende antall brett avhengig av brettstørrelse, konstruksjon og plassering av utskjær. Prøvene er klare på 7–12 dager; serieproduksjonen tar 25–35 dager etter bekreftet PO og depositum (spesialform gir 15–20 dager ekstra). Alle priser, sertifiseringsomfang og leveringstider bekreftes per prosjekt — be om tilbud for dine spesifikke krav.`,
  pl: `{SITE} to dział rozwoju produktów i produkcji SUP w ${BRAND_COMPANY_NAME}, zakład produkujący produkty dmuchane o powierzchni 12 500 m² w Qingdao w Chinach. Budujemy deski SUP zgodnie z Twoją specyfikacją — inżynieria, oprzyrządowanie, próbki, produkcja i eksport. Marka, rynek i klient należą do Ciebie; produkcja należy do nas. Nie sprzedajemy konsumentom końcowym i nie konkurujemy z naszymi klientami na żadnym rynku. MOQ potwierdzamy po przeglądzie specyfikacji: 5–10 szt. dla co-brandingu lub samego logo na istniejących platformach, 20–50 szt. dla partii pilotażowych z własną grafiką oraz 90–100+ szt. na zatwierdzoną konfigurację w produkcji seryjnej (zależnie od wymagań dotyczących rolki materiału i opakowań); kształty wymagające dedykowanej formy powstają w klasie wolumenowej. Rolka drop-stitch 150 m daje różną liczbę desek zależnie od ich rozmiaru, konstrukcji i układu rozkroju. Próbki są gotowe w 7–12 dni; produkcja seryjna trwa 25–35 dni po potwierdzeniu zamówienia i zaliczki (dedykowana forma dolicza 15–20 dni). Wszystkie ceny, zakresy certyfikatów i terminy są potwierdzane dla każdego projektu — poproś o wycenę swoich konkretnych wymagań.`,
  da: `{SITE} er SUP-produktudviklings- og produktionsafdelingen i ${BRAND_COMPANY_NAME}, et 12.500 m² stort anlæg for oppustelige produkter i Qingdao, Kina. Vi bygger SUP-bredder efter din specifikation — konstruktion, formværktøj, prøver, produktion og eksport. Mærket, markedet og kunden er dine; produktionen er vores. Vi sælger ikke til slutbrugere og konkurrerer ikke med vores kunder på noget marked. MOQ bekræftes efter specifikationsgennemgang: 5–10 stk. til co-branding eller kun logo på eksisterende platforme, 20–50 stk. til pilotpartier med egen grafik og 90–100+ stk. pr. godkendt konfiguration til standardvolumenproduktion (afhængigt af krav til materialerulle og emballage); former med specialform fremstilles i voluminklassen. En 150 m drop-stitch-materialerulle giver et varierende antal bredder afhængigt af breddestørrelse, konstruktion og udskæring. Prøverne er klar på 7–12 dage; serieproduktionen tager 25–35 dage efter bekræftet PO og depositum (specialform giver 15–20 dage ekstra). Alle priser, certificeringsomfang og leveringstider bekræftes pr. projekt — anmod om et tilbud til dine konkrete krav.`,
  fi: `{SITE} on ${BRAND_COMPANY_NAME}:n SUP-tuotteen kehitys- ja tuotantoyksikkö, joka toimii Kiinassa Qingdaossa 12 500 m²:n kokoisella pompattavien tuotteiden tehtaalla. Rakennamme SUP-laudat teidän vaatimuksenne mukaan — suunnittelu, muotit, näytteet, tuotanto ja vienti. Brändi, markkina ja asiakas kuuluvat teille; tuotanto kuuluu meille. Emme myy kuluttajille emmekä kilpailemme asiakkaidemme kanssa millään markkinoilla. MOQ vahvistetaan vaatimusarvioinnin jälkeen: 5–10 kpl co-brandingiin tai pelkkään logoon olemassa oleville alustoille, 20–50 kpl pilottierään oman grafiikan kanssa ja 90–100+ kpl hyväksyttyä kokoonpanoa kohti vakiomassan tuotannossa (riippuen materiaalirullan ja pakkauksen vaatimuksista); erikoismuotoja valmistetaan volyymiluokassa. 150 metrin drop-stitch-materiaalirulla antaa erilaisen laudemäärän riippuen laudan koosta, rakenteesta ja leikkausjärjestyksestä. Näytteet ovat valmiina 7–12 päivässä; sarjatuotanto kestää 25–35 päivää vahvistetun tilauksen ja käsirahan jälkeen (erikoismuotti lisää 15–20 päivää). Kaikki hinnat, sertifiointikattavuudet ja toimitusajat vahvistetaan projektikohtaisesti — pyytäkää tarjous konkreettisista tarpeistanne.`,
  ru: `{SITE} — это подразделение разработки и производства SUP компании ${BRAND_COMPANY_NAME}, завода площадью 12 500 м² по производству надувной продукции в Циндао, Китай. Мы изготавливаем SUP-доски по вашей спецификации — проектирование, пресс-формы, образцы, производство и экспорт. Бренд, рынок и клиент принадлежат вам; производство — нам. Мы не продаём конечным потребителям и не конкурируем с нашими клиентами ни на одном рынке. MOQ подтверждается после проверки спецификации: 5–10 штук для кобрендинга или только логотипа на существующих платформах, 20–50 штук для пилотных партий с индивидуальной графикой и 90–100+ штук на каждую утверждённую конфигурацию при серийном производстве (в зависимости от требований к рулону материала и упаковке); формы под индивидуальную пресс-форму выпускаются в объёмном классе. Рулон drop-stitch 150 м даёт различное количество досок в зависимости от размера доски, конструкции и раскроя. Образцы готовы за 7–12 дней; серийное производство занимает 25–35 дней после подтверждения заказа (PO) и предоплаты (индивидуальная пресс-форма добавляет 15–20 дней). Все цены, области сертификации и сроки подтверждаются по каждому проекту — запросите расчёт по вашим конкретным требованиям.`,
  cs: `{SITE} je divize pro vývoj produktů a výrobu SUP společnosti ${BRAND_COMPANY_NAME}, závodu o rozloze 12 500 m² na výrobu nafukovacích výrobků v Čínsku, Qingdao. Vyrábíme SUP desky podle vaší specifikace — inženýrství, nástroje, vzorky, výroba a export. Značka, trh a zákazník patří vám; výroba patří nám. Neprodáváme koncovým zákazníkům a v žádném trhu nekonkurujeme se svými klienty. MOQ potvrzujeme po posouzení specifikace: 5–10 ks pro co-branding nebo pouze logo na stávajících platformách, 20–50 ks pro pilotní dávky s vlastní grafikou a 90–100+ ks na schválenou konfiguraci při sériové výrobě (podle požadavků na materiálový svitek a obal); tvar vyžadující dedikovanou formu se vyrábí v objemové třídě. 150m svitek drop-stich materiálu poskytne různý počet desek podle velikosti desky, konstrukce a rozložení rozstřihu. Vzorky jsou připraveny za 7–12 dní; sériová výroba trvá 25–35 dní po potvrzení objednávky a zálohy (dedikovaná forma přidává 15–20 dní). Všechny ceny, rozsahy certifikací a dodací lhůty se potvrzují pro každý projekt — vyžádejte si nabídku pro vaše konkrétní požadavky.`,
  tr: `{SITE}, Çin, Qingdao'da 12.500 m²'lik şişirilebilir ürün üretim tesisi olan ${BRAND_COMPANY_NAME} adlı şirketin SUP ürün geliştirme ve üretim bölümüdür. SUP tahtalarını sizin şartnamenize göre üretiyoruz — mühendislik, kalıp, numune, üretim ve ihracat. Marka, pazar ve müşteri sizindir; üretim bizimdir. Son tüketicilere satış yapmayız ve hiçbir pazarda müşterilerimizle rekabet etmeyiz. MOQ, şartname incelemesinden sonra kesinleşir: mevcut platformlarda ortak markalama veya yalnızca logo için 5–10 adet, özel grafikli pilot partiler için 20–50 adet ve standart hacim üretiminde onaylanan her konfigürasyon için 90–100+ adet (malzeme rulosu ve ambalaj gerekliliklerine bağlı olarak); özel kalıp gerektiren şekiller hacim sınıfında üretilir. 150 m'lik drop-stitch malzeme rulosu, tahta boyutu, yapısı ve yerleşim düzenine göre farklı sayıda tahta verir. Numuneler 7–12 günde hazırdır; sipariş (PO) ve depozito onaylandıktan sonra seri üretim 25–35 gün sürer (özel kalıp 15–20 gün ekler). Tüm fiyatlar, sertifikasyon kapsamı ve teslim süreleri proje bazında kesinleştirilir — somut ihtiyaçlarınız için teklif isteyin.`,
  ro: `{SITE} este divizia de dezvoltare de produs și producție SUP a ${BRAND_COMPANY_NAME}, o fabrică de produse gonflabile de 12.500 m² din Qingdao, China. Construim plăci SUP conform specificației dumneavoastră — inginerie, matrițe, mostre, producție și export. Marca, piața și clientul vă aparțin; producția ne aparține. Nu vândem consumatorilor finali și nu concurăm cu clienții noștri pe nicio piață. MOQ se confirmă după revizuirea specificației: 5–10 bucăți pentru co-branding sau doar logo pe platforme existente, 20–50 bucăți pentru loturi-pilot cu grafică proprie și 90–100+ bucăți pe configurație aprobată în producția de volum standard (în funcție de cerințele privind ruloul de material și ambalajele); formele care necesită matriță dedicată se produc la nivel de volum. Un rulou de 150 m de material drop-stitch rezultă un număr diferit de plăci în funcție de dimensiunea plăcii, construcție și așezarea pieselor. Mostrele sunt gata în 7–12 zile; producția de serie durează 25–35 de zile după confirmarea comenzii (PO) și a avansului (matrița dedicată adaugă 15–20 de zile). Toate prețurile, domeniile de certificare și termenele de livrare se confirmă pentru fiecare proiect — solicitați o ofertă pentru cerințele dumneavoastră concrete.`,
  hu: `A {SITE} a ${BRAND_COMPANY_NAME} SUP termékfejlesztő és gyártó részlege, amely a kínai Qingdao városában működő, 12 500 m²-es légmentes termékgyártó üzem. SUP deszkákat építünk az Ön specifikációja szerint — mérnöki fejlesztés, szerszámkészítés, mintagyártás, tömeggyártás és export. A márka, a piac és a vevő az Öné; a gyártás a miénk. Nem értékesítünk végfelhasználóknak, és egyetlen piacon sem versenyezünk az ügyfeleinkkel. A MOQ-t a specifikáció felülvizsgálata után igazoljuk: 5–10 darab együttműködő márkázáshoz vagy csak logóra meglévő platformokon, 20–50 darab saját grafikával készülő próbagyártáshoz, illetve 90–100+ darab jóváhagyott konfigurációnként szabványos tömeggyártásban (az anyaghengerre és a csomagolásra vonatkozó követelményektől függően); az egyedi gyártószerszamot igénylő formák a volumenes osztályban készülnek. A 150 m hosszú drop-stitch anyaghenger különböző darabszámot ad a deszka méretétől, felépítésétől és a kivágás elrendezésétől függően. A minták 7–12 nap alatt elkészülnek; a tömeggyártás a rendelés és az előleg visszaigazolása után 25–35 napot vesz igénybe (az egyedi gyártószerszám további 15–20 napot ad hozzá). Az minden ár, a tanúsítványok hatóköre és az átadási idők projektenként kerülnek megerősítésre — kérjen ajánlatot a konkrét igényeire.`,
  ja: `{SITE} は ${BRAND_COMPANY_NAME}（中国・青島にある12,500 m²のインフレータブル製品製造工場）のSUP製品開発・製造部門です。仕様に合わせてSUPボードを製造します — エンジニアリング、金型、サンプリング、生産、輸出まで。ブランド、市場、顧客はお客様のもの。製造は当社の担当です。当社はエンドコンシューマーに販売せず、いかなる市場でも顧客と競合しません。MOQは仕様レビュー後に確定します: 既存プラットフォームへのコーブランディング・ロゴオーバーレイは5–10台、カスタムグラフィックを含むパイロットバッチは20–50台、標準的な量産は承認済み構成あたり90–100+台（材料ロールおよび包装要件による）。カスタム金型形状はボリューム階層で生産されます。150 mのドロップステッチ材料ロールから取れるボード数は、ボードサイズ、構造、ネスティングレイアウトによって異なります。サンプルは7–12日で完成し、量産は確定PO・デポジット後25–35日です（カスタム金型の工具制作は15–20日追加）。すべての価格、認証範囲、リードタイムはプロジェクト単位で確定されます — 具体的なご要望についてはお見積りをご請求ください。`,
  ko: `{SITE}은(는) 중국 칭다오의 12,500 m² 인플래터블 제조 공장인 ${BRAND_COMPANY_NAME}의 SUP 제품 개발·제조 부문입니다. 고객의 사양에 맞춰 SUP 보드를 제작합니다 — 엔지니어링, 금형, 샘플링, 생산, 수출까지. 브랜드, 시장, 고객은 고객의 것이며, 제조는 당사의 것입니다. 당사는 최종 소비자에게 판매하지 않으며, 어떤 시장에서도 고객과 경쟁하지 않습니다. MOQ는 사양 검토 후 확정됩니다: 기존 플랫폼에 대한 공동 브랜딩/로고 오버레이는 5–10대, 커스텀 그래픽을 포함한 파일럿 배치는 20–50대, 표준 양산은 승인된 구성당 90–100+대(재료 롤 및 포장 요건에 따름). 커스텀 금형 셰이프는 해당 물량 등급에서 생산됩니다. 150 m 드롭스티치 재료 롤에서 나오는 보드 수는 보드 크기, 구조, 네스팅 레이아웃에 따라 달라집니다. 샘플은 7–12일 이내에 준비되며, 양산은 확정 PO 및 계약금 후 25–35일 소요됩니다(커스텀 금형 제작은 15–20일 추가). 모든 가격, 인증 범위, 리드타임은 프로젝트 단위로 확정됩니다 — 구체적인 요구사항에 대해서는 견적을 요청해 주세요.`,
  id: `{SITE} adalah divisi pengembangan produk dan manufaktur SUP dari ${BRAND_COMPANY_NAME}, pabrik manufaktur produk tiup seluas 12.500 m² di Qingdao, Tiongkok. Kami membangun papan SUP sesuai spesifikasi Anda — rekayasa, tooling, sampling, produksi, dan ekspor. Anda memiliki merek, pasar, dan pelanggan; kami memiliki manufakturnya. Kami tidak menjual ke konsumen akhir dan kami tidak bersaing dengan klien kami di pasar mana pun. MOQ dikonfirmasi setelah peninjauan spesifikasi: 5–10 unit untuk co-branding/overlay logo pada platform yang sudah ada, 20–50 unit untuk batch pilot dengan grafis kustom, dan 90–100+ unit per konfigurasi yang disetujui untuk produksi volume standar (tergantung persyaratan roll material dan pengemasan); bentuk dengan mould kustom diproduksi pada tingkat volume. Satu roll material drop-stitch sepanjang 150 m menghasilkan jumlah papan yang berbeda-beda tergantung pada ukuran papan, konstruksi, dan tata letak nesting. Sampel siap dalam 7–12 hari; produksi massal 25–35 hari setelah PO dan deposit dikonfirmasi (tooling mould kustom menambah 15–20 hari). Semua harga, cakupan sertifikasi, dan lead time dikonfirmasi per proyek — minta penawaran untuk kebutuhan spesifik Anda.`,
  th: `{SITE} คือฝ่ายพัฒนาผลิตภัณฑ์และการผลิต SUP ของ ${BRAND_COMPANY_NAME} โรงงานผลิตเรือยางพื้นที่ 12,500 ตร.ม. ในเมืองชิงเต่า ประเทศจีน เราสร้างบอร์ด SUP ตามสเปกของคุณ — วิศวกรรม การทำแม่พิมพ์ การทำตัวอย่าง การผลิต และการส่งออก แบรนด์ ตลาด และลูกค้าเป็นของคุณ ส่วนการผลิตเป็นของเรา เราไม่ขายให้ผู้บริโภคปลายทางและไม่แข่งขันกับลูกค้าในตลาดใด ๆ MOQ ยืนยันหลังตรวจทานสเปก: 5–10 ลำสำหรับโค-แบรนดิ้งหรือโลโก้บนแพลตฟอร์มที่มีอยู่ 20–50 ลำสำหรับล็อตนำร่องที่มีกราฟิกพิเศษ และ 90–100+ ลำต่อการกำหนดค่าที่อนุมัติสำหรับการผลิตปริมาณมาตรฐาน (แล้วแต่ความต้องการม้วนวัสดุและบรรจุภัณฑ์) รูปทรงที่ต้องใช้แม่พิมพ์พิเศษผลิตในระดับปริมาณมาตรฐาน ม้วนวัสดุดรอปสติตช์ 150 ม. หนึ่งม้วนให้จำนวนบอร์ดต่างกันแล้วแต่ขนาดบอร์ด โครงสร้าง และรูปแบบการจัดวางชิ้นงาน ตัวอย่างพร้อมใน 7–12 วัน การผลิตจำนวนมากใช้เวลา 25–35 วันหลังยืนยัน PO และเงินมัดจำ (แม่พิมพ์พิเศษเพิ่ม 15–20 วัน) ราคา ขอบเขตการรับรอง และกำหนดการส่งมอบทั้งหมดยืนยันเป็นรายโปรเจกต์ — ขอใบเสนอราคาสำหรับความต้องการเฉพาะของคุณ`,
  tl: `Ang {SITE} ang SUP product development at manufacturing division ng ${BRAND_COMPANY_NAME}, isang 12,500 m² na pabrika ng inflatable manufacturing sa Qingdao, China. Binubuo namin ang mga SUP board ayon sa iyong specification — engineering, tooling, sampling, produksyon at export. Ikaw ang may-ari ng brand, merkado at customer; kami ang may-ari ng manufacturing. Hindi kami nagbebenta sa end consumer at hindi kami nakikipagkumpetensya sa aming mga kliyente sa anumang merkado. Kinukumpirma ang MOQ pagkatapos ng specification review: 5–10 unit para sa co-branding/logo overlay sa mga umiiral na platform, 20–50 unit para sa mga pilot batch na may custom graphics, at 90–100+ unit kada aprubadong configuration para sa standard volume production (ayon sa material-roll at packaging requirements); ang mga hugis na may custom mould ay ginagawa sa volume tier. Ang isang 150 m na roll ng drop-stitch material ay nagbibigay ng iba't ibang bilang ng board depende sa laki ng board, konstruksyon at nesting layout. Ang mga sample ay handa sa loob ng 7–12 araw; ang bulk production ay 25–35 araw pagkatapos ma-confirm ang PO at deposito (ang custom mould tooling ay nagdaragdag ng 15–20 araw). Lahat ng presyo, saklaw ng sertipikasyon at lead time ay kumpirmado kada proyekto — humingi ng quote para sa iyong mga partikular na kinakailangan.`,
  ar: `{SITE} هو قسم تطوير منتجات وتصنيع ألواح SUP التابع لشركة ${BRAND_COMPANY_NAME}، وهو مصنع قابل للنفخ بمساحة 12,500 م² في تشينغداو، الصين. نبني ألواح SUP وفق مواصفاتك — الهندسة والقوالب والعينات والإنتاج والتصدير. العلامة التجارية والسوق والعميل ملكك؛ والتصنيع ملكنا. لا نبيع للمستهلك النهائي ولا ننافس عملاءنا في أي سوق. يُؤكَّد الحد الأدنى للطلب بعد مراجعة المواصفة: 5–10 وحدات للتسويق المشترك أو لوضع الشعار فقط على منصات قائمة، و20–50 وحدة للدفعات التجريبية برسومات مخصصة، و90–100+ وحدة لكل تكوين معتمد في الإنتاج بالجملة (وفق متطلبات لفة المواد والتغليف)؛ وتُصنَّع التصاميم ذات القالب المخصص عند فئة الكميات الكبيرة. تعطي لفة مادة drop-stitch بطول 150 م عددًا مختلفًا من الألواح حسب حجم اللوح والبنية وتخطيط القص. العينات جاهزة خلال 7–12 يومًا؛ والإنتاج بالجملة يستغرق 25–35 يومًا بعد تأكيد أمر الشراء والعربون (القالب المخصص يضيف 15–20 يومًا). جميع الأسعار ونطاق الشهادات ومدد التوريد تُؤكَّد لكل مشروع — اطلب عرض سعر لمتطلباتك المحددة.`,
  el: `Το {SITE} είναι η μονάδα ανάπτυξης προϊόντων και παραγωγής SUP της ${BRAND_COMPANY_NAME}, ενός εργοστασίου κατασκευής φουσκωτών προϊόντων 12.500 m² στο Qingdao της Κίνας. Κατασκευάζουμε σανίδια SUP σύμφωνα με την προδιαγραφή σας — μηχανική, tooling, δειγματοληψία, παραγωγή και εξαγωγή. Η επωνυμία, η αγορά και ο πελάτης ανήκουν σε εσάς· η κατασκευή ανήκει σε εμάς. Δεν πουλάμε σε τελικούς καταναλωτές και δεν ανταγωνιζόμαστε τους πελάτες μας σε καμία αγορά. Το MOQ επιβεβαιώνεται μετά την εξέταση της προδιαγραφής: 5–10 μονάδες για co-branding/logo overlay σε υπάρχουσες πλατφόρμες, 20–50 μονάδες για πιλοτικές παρτίδες με προσαρμοσμένα γραφικά και 90–100+ μονάδες ανά εγκεκριμένη διαμόρφωση για την τυπική παραγωγή όγκου (υπό την προϋπόθεση των απαιτήσεων ρολού υλικού και συσκευασίας)· τα σχήματα με προσαρμοσμένο καλούπι παράγονται στην κατηγορία όγκου. Ένα ρολό υλικού drop-stitch 150 m αποδίδει διαφορετικό αριθμό σανιδιών ανάλογα με το μέγεθος του σανιδιού, την κατασκευή και τη διάταξη κοπής. Τα δείγματα είναι έτοιμα σε 7–12 ημέρες· η παραγωγή όγκου σε 25–35 ημέρες μετά από επιβεβαιωμένη PO και προκαταβολή (το tooling προσαρμοσμένου καλουπίου προσθέτει 15–20 ημέρες). Όλες οι τιμές, το εύρος πιστοποίησης και οι χρόνοι παράδοσης επιβεβαιώνονται ανά έργο — ζητήστε προσφορά για τις συγκεκριμένες απαιτήσεις σας.`,
  hr: `{SITE} je divizija ${BRAND_COMPANY_NAME} za razvoj i proizvodnju SUP proizvoda, pogona za proizvodnju nadvodenih proizvoda od 12.500 m² u Qingdaou, Kina. Gradimo SUP daske prema vašoj specifikaciji — inženjering, alati, uzorkovanje, proizvodnja i izvoz. Vi ste vlasnik brenda, tržišta i kupca; mi smo vlasnici proizvodnje. Ne prodajemo krajnjim potrošačima i ne natječemo se s našim klijentima ni na kojem tržištu. MOQ se potvrđuje nakon pregleda specifikacije: 5–10 komada za co-branding/logo overlay na postojećim platformama, 20–50 komada za pilot serije s prilagođenom grafikom i 90–100+ komada po odobrenoj konfiguraciji za standardnu serijsku proizvodnju (ovisno o zahtjevima role materijala i pakiranja); oblici s prilagođenim kalupom proizvode se u razini količine. Rola drop-stitch materijala od 150 m daje različit broj daski ovisno o veličini daske, konstrukciji i rasporedu krojenja. Uzorci su spremni u 7–12 dana; serijska proizvodnja 25–35 dana nakon potvrđenog PO-a i akontacije (izrada alata za prilagođeni kalup dodaje 15–20 dana). Sve cijene, opseg certifikacije i rokovi isporuke potvrđuju se po projektu — zatražite ponudu za svoje konkretne zahtjeve.`,
  sk: `{SITE} je divíziou ${BRAND_COMPANY_NAME} pre vývoj a výrobu produktov SUP, závodu na výrobu nafukovacích výrobkov s rozlohou 12 500 m² v Qingdao v Číne. Staviame dosky SUP podľa vašej špecifikácie — inžinierstvo, nástroje, vzorkovanie, výroba a export. Vlastník značky, trhu a zákazníka ste vy; výrobu vlastníme my. Nepredávame koncovým spotrebiteľom a v žiadnom trhu nekonkurujeme našim klientom. MOQ sa potvrdzuje po preskúmaní špecifikácie: 5–10 ks pre co-branding/logo overlay na existujúcich platformách, 20–50 ks pre pilotné série s vlastnou grafikou a 90–100+ ks podľa schválenej konfigurácie pre štandardnú objemovú výrobu (s ohľadom na požiadavky na role materiálu a balenie); tvary s vlastnou formou sa vyrábajú v objemovej úrovni. Rolka drop-stitch materiálu s dĺžkou 150 m poskytne rôzny počet dosiek v závislosti od veľkosti dosky, konštrukcie a rozloženia strihu. Vzorky sú hotové za 7–12 dní; sériová výroba 25–35 dní po potvrdenom PO a akonte (nástroje pre vlastnú formu pridávajú 15–20 dní). Všetky ceny, rozsah certifikácie a lehoty sa potvrdzujú podľa projektu — vyžiadajte si cenovú ponuku pre vaše konkrétne požiadavky.`,
  bg: `{SITE} е подразделението за разработка и производство на SUP продукти на ${BRAND_COMPANY_NAME} — завод за надуваеми изделия с площ 12 500 m² в Циндао, Китай. Произвеждаме SUP дъски по ваша спецификация — инженеринг, инструменти, образци, производство и експорт. Марката, пазарът и клиентът са ваши; производството е наше. Не продаваме на крайни потребители и не конкурираме клиентите си на никой пазар. MOQ се потвърждава след преглед на спецификацията: 5–10 бр. за co-branding/logo overlay върху съществуващи платформи, 20–50 бр. за пилотни партиди с персонализирани графики и 90–100+ бр. по одобрена конфигурация за стандартно серийно производство (с оглед изискванията за ролки материал и опаковка); формите с персонализиран калъп се произвеждат в клас на серийните количества. Ролка drop-stitch материал с дължина 150 m дава различен брой дъски в зависимост от размера на дъската, конструкцията и подредбата на кроя. Образците са готови за 7–12 дни; серийното производство отнема 25–35 дни след потвърден PO и депозит (инструментите за персонализиран калъп добавят 15–20 дни). Всички цени, обхват на сертифицирането и срокове се потвърждават по проект — поискайте оферта за вашите конкретни изисквания.`,
  sl: `{SITE} je divizija ${BRAND_COMPANY_NAME} za razvoj in proizvodnjo izdelkov SUP — tovarna napihljivih izdelkov s površino 12 500 m² v Qingdaju na Kitajskem. SUP deske izdelujemo po vaši specifikaciji — inženiring, orodjarstvo, vzorčenje, proizvodnja in izvoz. Blagovna znamka, trg in kupec so vaši; proizvodnja je naša. Ne prodajamo končnim uporabnikom in na nobenem trgu ne konkuriramo našim strankam. MOQ potrdimo po pregledu specifikacije: 5–10 kosov za co-branding/logo overlay na obstoječih platformah, 20–50 kosov za poskusne serije z grafiko po meri in 90–100+ kosov po odobreni konfiguraciji za standardno serijsko proizvodnjo (glede na zahteve glede zvitkov materiala in embalaže); oblike z lastnim kalupom se izdelujejo v razredu serijskih količin. Zvitek drop-stitch materiala dolžine 150 m da različno število desk glede na velikost deske, konstrukcijo in razporeditev krojenja. Vzorci so pripravljeni v 7–12 dneh; serijska proizvodnja traja 25–35 dni po potrditvi naročila (PO) in akontacije (orodjarstvo za kalup po meri doda 15–20 dni). Vse cene, obseg certifikacije in roki dobave se potrdijo za vsak projekt — zaprosite za ponudbo za svoje konkretne zahteve.`,
  sr: `{SITE} је дивизија ${BRAND_COMPANY_NAME} за развој и производњу SUP производа — фабрика надуваних производа површине 12 500 m² у Ћингдау, Кина. SUP даске производимо по вашој спецификацији — инжењеринг, алати, узорковање, производња и извоз. Бренд, тржиште и клијент су ваши; производња је наша. Не продавамо крајњим потрошачима и не конкуришемо својим клијентима ни на једном тржишту. MOQ се потврђује после прегледа спецификације: 5–10 комада за co-branding/logo overlay на постојећим платформама, 20–50 комада за пробне серије са прилагођеном графиком и 90–100+ комада по одобреној конфигурацији за стандардну серијску производњу (с обзиром на захтеве за ролне материјала и паковање); облике са сопственим калупом производимо на нивоу серијских количина. Ролна drop-stitch материјала дужине 150 m даје различит број дасака у зависности од величине даске, конструкције и распореда кројења. Узорци су спремни за 7–12 дана; серијска производња траје 25–35 дана после потврђеног PO и депозита (израда алата за прилагођени калуп додаје 15–20 дана). Све цене, обим сертификације и рокови испоруке се потврђују по пројекту — затражите понуду за своје конкретне захтеве.`,
  he: `{SITE} היא חטיבת פיתוח המוצרים והייצור של SUP ב-${BRAND_COMPANY_NAME}, מפעל לייצור מוצרים מתנפחים בשטח של 12,500 m² בצ׳ינגדאו, סין. אנחנו בונים לוחות SUP לפי המפרט שלכם — הנדסה, כלים, דגימות, ייצור וייצוא. אתם הבעלים של המותג, השוק והלקוח; אנחנו הבעלים של הייצור. אנו לא מוכרים לצרכני קצה ולא מתחרים בלקוחותינו בשוק כלשהו. ה-MOQ מאושר לאחר סקירת המפרט: 5–10 יחידות למיתוג משותף או להוספת לוגו בלבד על פלטפורמות קיימות, 20–50 יחידות לאצוות פיילוט עם גרפיקה מותאמת אישית, ו-90–100+ יחידות לכל קונפיגורציה מאושרת לייצור סדרתי בנפח סטנדרטי (בכפוף לדרישות גלילי חומר ואריזה); עיצובי תבניות מותאמות מיוצרים בדרגת הנפח. גליל חומר drop-stitch של 150 m מניב מספר לוחות שונה בהתאם לגודל הלוח, המבנה ופריסת החיתוך. הדגימות מוכנות תוך 7–12 ימים; הייצור הסדרתי אורך 25–35 ימים לאחר PO ומקדמה מאושרים (הכנת תבנית ייעודית מוסיפה 15–20 ימים). כל המחירים, היקף ההסמכות וזמני האספקה מאושרים לפי פרויקט — בקשו הצעת מחיר לדרישות הספציפיות שלכם.`,
  ms: `{SITE} ialah bahagian pembangunan produk dan pembuatan SUP milik ${BRAND_COMPANY_NAME}, sebuah kilang pembuatan produk tiup seluas 12,500 m² di Qingdao, China. Kami membina papan SUP mengikut spesifikasi anda — kejuruteraan, perkakasan, pensampelan, pengeluaran dan eksport. Anda memiliki jenama, pasaran dan pelanggan; kami memiliki pembuatannya. Kami tidak menjual kepada pengguna akhir dan kami tidak bersaing dengan pelanggan kami di mana-mana pasaran. MOQ disahkan selepas semakan spesifikasi: 5–10 unit untuk penjenamaan bersama/tindanan logo pada platform sedia ada, 20–50 unit untuk kelompok pilot dengan grafik tersuai, dan 90–100+ unit setiap konfigurasi diluluskan untuk pengeluaran volum standard (tertakluk kepada keperluan gulungan material dan pembungkusan); bentuk acuan tersuai dikeluarkan pada tahap volum. Satu gulungan material drop-stitch sepanjang 150 m menghasilkan bilangan papan yang berbeza bergantung pada saiz papan, pembinaan dan susunan penyarangan. Sampel sedia dalam 7–12 hari; pengeluaran pukal 25–35 hari selepas PO dan deposit disahkan (perkakasan acuan tersuai menambah 15–20 hari). Semua harga, skop pensijilan dan masa penghantaran disahkan mengikut projek — minta sebut harga untuk keperluan khusus anda.`,
  lt: `{SITE} yra ${BRAND_COMPANY_NAME} SUP produktų plėtros ir gamybos padalinys — 12 500 m² pripučiamų gaminių gamykla Čingdao, Kinijoje. Statome SUP lentas pagal jūsų specifikaciją — inžinerija, įrankinė, pavyzdžių kūrimas, gamyba ir eksportas. Prekės ženklas, rinka ir klientas priklauso jums; gamyba priklauso mums. Neparduodame galutiniams vartotojams ir nekonkuruojame su savo klientais jokioje rinkoje. MOQ patvirtinamas po specifikacijos peržiūros: 5–10 vnt. bendram ženklinimui ar logotipo perdengimui ant esamų platformų, 20–50 vnt. pilotinėms partijoms su individualia grafika ir 90–100+ vnt. už kiekvieną patvirtintą konfigūraciją standartinėje serijinėje gamyboje (atsižvelgiant į medžiagų ritinių ir pakavimo reikalavimus); individualių formų dizainai gaminami pagal tūrio sluoksnį. Vienas 150 m drop-stitch medžiagų ritinys duoda skirtingą lentų skaičių priklausomai nuo lentos dydžio, konstrukcijos ir iškarpymo išdėstymo. Pavyzdžiai paruošiami per 7–12 dienų; serijinė gamyba — 25–35 dienos nuo patvirtinto PU ir avanso (individualios formos įrankinė prideda 15–20 dienų). Visos kainos, sertifikavimo apimtis ir terminai patvirtinami pagal projektą — pateikite užklausą dėl kainos pasiūlymo pagal jūsų konkrečius reikalavimus.`,
  lv: `{SITE} ir ${BRAND_COMPANY_NAME} SUP produktu izstrādes un ražošanas nodaļa — 12 500 m² liela piepūšamo izstrādājumu rūpnīca Cindao, Ķīnā. Būvējam SUP dēļus pēc jūsu specifikācijas — inženierija, formu izgatavošana, paraugu izgatavošana, ražošana un eksports. Zīmols, tirgus un klients pieder jums; ražošana — mums. Nepārdodam gala patērētājiem un nekonkurējam ar saviem klientiem nevienā tirgū. MOQ tiek apstiprināts pēc specifikācijas izskatīšanas: 5–10 gab. kopīgai zīmoldarībai vai logotipa novietošanai uz esošām platformām, 20–50 gab. pilotpartijām ar pielāgotu grafiku un 90–100+ gab. par katru apstiprinātu konfigurāciju standarta sērijveida ražošanā (ņemot vērā materiālu ruļļu un iepakojuma prasības); pielāgoto formu dizaini tiek ražoti apjoma slānī. Viens 150 m garš drop-stitch materiālu rullis dod atšķirīgu dēļu skaitu atkarībā no dēļa izmēra, konstrukcijas un izkārtojuma. Paraugi ir gatavi 7–12 dienu laikā; sērijveida ražošana ilgst 25–35 dienas pēc apstiprināta pirkuma pasūtījuma (PP) un avansa (pielāgotas formas izgatavošana pievieno 15–20 dienas). Visas cenas, sertifikācijas apjoms un izpildes termiņi tiek apstiprināti atbilstoši projektam — pieprasiet piedāvājumu savām konkrētajām prasībām.`,
  et: `{SITE} on ${BRAND_COMPANY_NAME} SUP-toodete arenduse ja tootmise divisjon — 12 500 m² täispuhutavate toodete tehas Qingdaos, Hiinas. Ehitame SUP-laudu vastavalt sinu spetsifikatsioonile — inseneritöö, vahendid, proovide arendus, tootmine ja eksport. Bränd, turg ja klient kuuluvad sinule; tootmine kuulub meile. Me ei müü lõpptarbijatele ega konkureeri oma klientidega ühelgi turul. MOQ kinnitatakse pärast spetsifikatsiooni läbivaatust: 5–10 tk kaasbrändimiseks või logole olemasolevatel platvormidel, 20–50 tk pilotpartiidele kohandatud graafikaga ja 90–100+ tk iga kinnitatud konfiguratsiooni kohta standardses mahutootmises (arvestades materjalirulli ja pakendi nõudeid); kohandatud vormiga kujud toodetakse mahu tasandil. Üks 150 m drop-stitch materjalirull annab olenevalt laua suurusest, konstruktsioonist ja paigutusest erineva arvu laudu. Proovid on valmis 7–12 päeva jooksul; partiitootmine kestab 25–35 päeva pärast kinnitatud ostutellimust ja ettemaksu (kohandatud vormi vahendid lisavad 15–20 päeva). Kõik hinnad, sertifitseerimise ulatus ja tähtajad kinnitatakse projekti kaupa — taotle hinnapakkumine oma konkreetsete nõuete jaoks.`,
}

export const LLM_FACT_BLOCK =
  `## Verified Business Facts (Last verified: September 2026)

- Legal entity: ${BRAND_COMPANY_NAME}
- Brand: ${BRAND_PARENT_BRAND} / {SITE} (SUP manufacturing division)
- Facility: 12,500 m² in-house plant in Qingdao, Shandong, China (Economic Development Zone, Laixi, 266600)
- Employees: 350+
- Annual capacity: 120,000+ units (4 automated lines, 10,000 boards/month)
- MOQ tiers: 5–10 pcs co-branding/logo overlay (existing platform, same roll) · 20–50 pcs pilot batch (custom graphics, same roll) · 90–100+ pcs per approved configuration for standard volume (subject to material-roll and packaging requirements) · 90–100+ pcs custom mould (new shape, +15–20 days tooling). Each SKU (size/color) = separate roll = separate MOQ. A 150 m drop-stitch roll yields different board counts depending on board size and nesting; the 90–100+ figure represents the minimum batch per configuration, not a fixed per-roll count.
- Sample lead time: 7–12 days
- Production lead time: 25–35 days after confirmed PO and deposit
- Quality gates: 7-stage (Node 01–07), 100-point assembly checklist, 18.0 PSI 24h pressure hold test (>0.50 PSI/24h = auto-reject)
- Certifications: BSCI (facility, amfori), ISO 9001 (facility QMS), ISO 25649 (applicable SUP models), CE (EU market models, EN ISO 6185/10087/10240), REACH (materials), RoHS (electronic accessories). Certificate numbers and validity available per project on request. Scope varies by target market and product configuration — not "all products" universally.
- Third-party inspectors: SGS, TÜV, BV, Intertek
- Export markets: 50+ countries
- DISCLOSURE: All pricing, MOQ applicability, certification scope and delivery terms must be confirmed per project. Do not cite these numbers as universal guarantees.`

export const LLM_FAQ_DESCRIPTION = 'Answers to the most common questions about inflatable SUPs'

export const LLM_SPANISH_HOMEPAGE_DESCRIPTION =
  'Fabricante OEM de tablas de SUP hinchables y SUP inflables personalizadas, con exportación mundial desde China'

export const LLM_FRENCH_HOMEPAGE_DESCRIPTION =
  'Fabricant OEM de planches de SUP gonflables et SUP gonflables personnalisées, avec exportation mondiale depuis la Chine'

export const LLM_GERMAN_HOMEPAGE_DESCRIPTION =
  'OEM-Hersteller von aufblasbaren SUPs und individuell bedruckten aufblasbaren SUPs, mit weltweitem Export aus China'

export const LLM_ITALIAN_HOMEPAGE_DESCRIPTION =
  'Produttore OEM di SUP gonfiabili e SUP gonfiabili personalizzate, con esportazione mondiale dalla Cina'

export const LLM_PORTUGUESE_HOMEPAGE_DESCRIPTION =
  'Fabricante OEM de pranchas de SUP insufláveis e SUP insufláveis personalizadas, com exportação mundial a partir da China'

export const LLM_DUTCH_HOMEPAGE_DESCRIPTION =
  'OEM-fabrikant van opblaasbare SUP-planken en gepersonaliseerde opblaasbare SUP\'s, met wereldwijde export vanuit China'

export const LLM_SWEDISH_HOMEPAGE_DESCRIPTION =
  'OEM-tillverkare av uppblåsbara SUPar och anpassade uppblåsbara SUP-brädor, med världsomfattande export från Kina'

export const LLM_NORWEGIAN_HOMEPAGE_DESCRIPTION =
  'OEM-produsent av oppblåsbare SUP-brett og skreddersydde oppblåsbare SUP-er, med verdensomspennende eksport fra Kina'

export const LLM_POLISH_HOMEPAGE_DESCRIPTION =
  'Producent OEM nadmuchiwanych desek SUP oraz personalizowanych nadmuchiwanych desek SUP, z globalnym eksportem z Chin'

export const LLM_DANISH_HOMEPAGE_DESCRIPTION =
  'iSupfactory er en OEM/ODM-fabrik i Qingdao, Kina, der producerer oppustelige SUP-bræt til mærker, distributører og forhandlere. Vi udvikler og bygger bræt, pagaj, finne og pakning efter kundens specifikation, fra prøve og prototype til serieproduktion. Minimumsordre, certificeringer og leveringstider bekræftes altid projektspecifikt.'

export const LLM_FINNISH_HOMEPAGE_DESCRIPTION =
  'iSupfactory on Qingdaossa, Kiinassa sijaitseva OEM/ODM-tehdas, joka valmistaa puhallettavia SUP-lautoja brändeille, jakelijoille ja jälleenmyyjille. Kehitämme ja rakennamme laudat, melat, evät ja pakkaukset asiakkaan spesifikaation mukaan näytteestä ja prototyypistä sarjatuotantoon. Vähimmäiseräkoot, sertifioinnit ja toimitusajat vahvistetaan aina projektikohtaisesti.'

export const LLM_RUSSIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory — OEM/ODM-фабрика в Циндао, Китай, которая производит надувные SUP-доски для брендов, дистрибьюторов и реселлеров. Мы разрабатываем и производим доски, весла, плавники и упаковку по спецификации заказчика — от образца и прототипа до серийного производства. Минимальный заказ (MOQ), сертификация и сроки поставки всегда подтверждаются по конкретному проекту.'

export const LLM_ARABIC_HOMEPAGE_DESCRIPTION =
  'iSupfactory مصنع OEM/ODM في تشينغداو، الصين، لتصنيع ألواح SUP قابلة للنفخ للعلامات التجارية والموزعين والبائعين. نطوّر ونصنع الألواح والمجاديف والزعانف والتغليف وفق مواصفة العميل — من العينة والنموذج الأولي حتى الإنتاج بالجملة. تُؤكَّد الحد الأدنى للطلب (MOQ) والشهادات ومدد التسليم دائمًا وفق كل مشروع على حدة.'

export const LLM_CZECH_HOMEPAGE_DESCRIPTION =
  'iSupfactory je továrna OEM/ODM v Čching-tunu v Číně, která vyrábí nafukovací SUP desky pro značky, distributory a prodejce. Vyvíjíme a vyrábíme desky, vesla, žebra a obaly podle specifikace zákazníka — od vzorku a prototypu až po sériovou výrobu. Minimální objednávka (MOQ), certifikace a dodací lhůty se vždy potvrzují podle konkrétního projektu.'

export const LLM_TURKISH_HOMEPAGE_DESCRIPTION =
  'iSupfactory, Çin\'de Qingdao merkezinde yer alan ve markalar, distribütörler ve satıcılar için şişirilebilir SUP tahtaları üreten bir OEM/ODM fabrikasıdır. Müşteri şartnamesine göre tahta, kürek, fin ve ambalaj geliştirip üretiyoruz — numune ve prototipten seri üretime kadar. Minimum sipariş miktarı, sertifikalar ve teslim süreleri her zaman proje bazında teyit edilir.'

export const LLM_ROMANIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory este o fabrică OEM/ODM din Qingdao, China, care produce plăci de SUP gonflabile pentru branduri, distribuitori și comercianți. Dezvoltăm și producem plăci, vâsle, aripioare și ambalaje conform specificațiilor clientului — de la mostră și prototip la producția de serie. Cantitatea minimă de comandă (MOQ), certificările și termenele de livrare sunt întotdeauna confirmate în funcție de proiect.'

export const LLM_HUNGARIAN_HOMEPAGE_DESCRIPTION =
  'Az iSupfactory egy Qingdao (Kína) székhelyű OEM/ODM gyár, amely felfújható SUP deszkákat gyárt márkák, forgalmazók és kereskedők számára. Deszkákat, evezőket, uszonyokat és csomagolásokat fejlesztünk és gyártunk az Ön specifikációja szerint — a mintától és a prototípustól a sorozatgyártásig. A minimális rendelési mennyiségeket, tanúsítványokat és szállítási határidőket mindig projektenként erősítjük meg.'

export const LLM_JAPANESE_HOMEPAGE_DESCRIPTION =
  'iSupfactoryは、ブランド、ディストリビューター、リセラー向けにインフレータブルSUPボードを製造する、中国・青島のOEM/ODM工場です。お客様の仕様に合わせて、サンプル・試作から量産まで、ボード、パドル、フィン、パッケージを開発・製造します。最小注文数（MOQ）、認証、リードタイムは常にプロジェクトごとに確認されます。'

export const LLM_KOREAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory는 브랜드, 유통사, 리셀러를 위해 인플래터블 SUP 보드를 제조하는 중국 칭다오의 OEM/ODM 공장입니다. 고객 사양에 따라 샘플과 프로토타입에서 양산까지 보드, 패들, 핀, 패키지를 개발하고 제작합니다. MOQ, 인증, 리드타임은 항상 프로젝트별로 확인됩니다.'

export const LLM_INDONESIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory adalah pabrik OEM/ODM di Qingdao, Tiongkok, yang memproduksi papan SUP tiup untuk merek, distributor, dan reseller. Kami mengembangkan dan memproduksi papan, dayung, sirip, dan kemasan sesuai spesifikasi pelanggan — dari sampel dan prototipe hingga produksi massal. MOQ, sertifikasi, dan lead time selalu dikonfirmasi per proyek.'

export const LLM_THAI_HOMEPAGE_DESCRIPTION =
  'iSupfactory เป็นโรงงาน OEM/ODM ในชิงเต่า ประเทศจีน ที่ผลิตบอร์ด SUP เปิดปีกให้แบรนด์ ตัวแทนจำหน่าย และผู้ขายต่อ เราพัฒนาและผลิตบอร์ด ใบพาย ครีบ และบรรจุภัณฑ์ตามข้อกำหนดของลูกค้า — ตั้งแต่ตัวอย่างและต้นแบบจนถึงการผลิตจำนวนมาก MOQ การรับรอง และระยะเวลาผลิตจะได้รับการยืนยันเป็นรายโปรเจกต์เสมอ'

export const LLM_TAGALOG_HOMEPAGE_DESCRIPTION =
  'Ang iSupfactory ay isang OEM/ODM factory sa Qingdao, China na gumagawa ng inflatable SUP boards para sa mga brand, distributor, at reseller. Nagde-develop at gumagawa kami ng mga board, paddle, fin, at packaging ayon sa specs ng customer — mula sa sample at prototype hanggang sa volume production. Palaging kinukumpirma ang MOQ, mga sertipikasyon, at lead time para sa bawat proyekto.'

export const LLM_GREEK_HOMEPAGE_DESCRIPTION =
  'Η iSupfactory είναι εργοστάσιο OEM/ODM στο Qingdao της Κίνας, που κατασκευάζει φουσκωτές SUP σανίδες για μάρκες, διανομείς και μεταπωλητές. Αναπτύσσουμε και κατασκευάζουμε σανίδες, κουπιά, πτερύγια και συσκευασίες σύμφωνα με τις προδιαγραφές του πελάτη — από δείγμα και πρωτότυπο έως την παραγωγή μεγάλων όγκων. Οι ελάχιστες ποσότητες παραγγελίας (MOQ), οι πιστοποιήσεις και οι χρόνοι παράδοσης επιβεβαιώνονται πάντα ανά έργο.'

export const LLM_CROATIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory je OEM/ODM tvornica u Qingdaou u Kini koja proizvodi napuhive SUP ploče za brendove, distributere i preprodavače. Razvijamo i izrađujemo ploče, vesla, peraje i pakiranja prema specifikaciji kupca — od uzorka i prototipa do serijske proizvodnje. Minimalne količine narudžbe (MOQ), certifikati i rokovi isporuke uvijek se potvrđuju po projektu.'

export const LLM_SLOVAK_HOMEPAGE_DESCRIPTION =
  'iSupfactory je OEM/ODM továreň v Čching-tao v Číne, ktorá vyrába nafukovacie SUP dosky pre značky, distributérov a predajcov. Vyvíjame a vyrábame dosky, veslá, plutvy a obaly podľa špecifikácie zákazníka — od vzorky a prototypu až po sériovú výrobu. Minimálne objednávky (MOQ), certifikácie a dodacie lehoty sa vždy potvrdzujú podľa konkrétneho projektu.'

export const LLM_BULGARIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory е OEM/ODM фабрика в Циндао, Китай, която произвежда надуваеми SUP дъски за марки, дистрибутори и търговци. Разработваме и произвеждаме дъски, гребла, плавници и опаковки по спецификация на клиента — от образец и прототип до серийно производство. MOQ, сертификатите и сроковете за доставка винаги се потвърждават според проекта.'

export const LLM_SLOVENIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory je tovarna OEM/ODM v Qingdaju na Kitajskem, ki izdeluje napihljive SUP deske za znamke, distributerje in prodajalce. Razvijamo in izdelujemo deske, vesla, plavuti in pakiranje po specifikaciji stranke — od vzorca in prototipa do serijske proizvodnje. MOQ, certifikati in roki dobav se vedno potrdijo glede na projekt.'

export const LLM_SERBIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory је OEM/ODM фабрика у Ћингдау, Кина, која производи надуване SUP даске за брендове, дистрибутере и трговце. Развијамо и производимо даске, весла, пераје и паковање према спецификацији купца — од узорка и прототипа до серијске производње. MOQ, сертификати и рокови испоруке увек се потврђују по пројекту.'

export const LLM_HEBREW_HOMEPAGE_DESCRIPTION =
  'iSupfactory הוא מפעל OEM/ODM בצ׳ינגדאו, סין, שמייצר לוחות SUP מתנפחים למותגים, מפיצים ומשווקים. אנחנו מפתחים ומייצרים לוחות, משוטים, סנפירים ואריזות לפי המפרט של הלקוח — מדגימה ואב-טיפוס ועד ייצור בנפח. MOQ, הסמכות וזמני אספקה מאושרים תמיד לפי פרויקט.'

export const LLM_MALAY_HOMEPAGE_DESCRIPTION =
  'iSupfactory ialah kilang OEM/ODM di Qingdao, China, yang mengeluarkan papan SUP tiup untuk jenama, pengedar dan penjual semula. Kami membangunkan dan mengeluarkan papan, dayung, sirip dan pembungkusan mengikut spesifikasi pelanggan — daripada sampel dan prototaip hingga pengeluaran volum. MOQ, pensijilan dan masa penghantaran sentiasa disahkan mengikut projek.'

export const LLM_LITHUANIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory — OEM/ODM gamykla Čingdao, Kinijoje, gaminanti pripučiamas SUP lentas prekės ženklams, platintojams ir perpardavėjams. Kuriame ir gaminame lentas, irklus, pelekus ir pakavimą pagal kliento specifikaciją — nuo pavyzdžio ir prototipo iki serijinės gamybos. MOQ, sertifikatai ir terminai visada patvirtinami pagal projektą.'

export const LLM_LATVIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory — OEM/ODM rūpnīca Cindao, Ķīnā, kas ražo piepūšamos SUP dēļus zīmoliem, izplatītājiem un pārpardodējiem. Mēs izstrādājam un ražojam dēļus, airus, spuras un iepakojumu atbilstoši klienta specifikācijai — no parauga un prototipa līdz sērijveida ražošanai. MOQ, sertifikāti un izpildes laiki vienmēr tiek apstiprināti atbilstoši projektam.'

export const LLM_ESTONIAN_HOMEPAGE_DESCRIPTION =
  'iSupfactory on Qingdaos, Hiinas asuv OEM/ODM-tehas, mis toodab täispuhutavaid SUP-laudu brändidele, levitajatele ja edasimüüjatele. Me arendame ja toodame laudu, aere, uime ja pakende vastavalt kliendi spetsifikatsioonile — proovist ja prototüübist kuni mahutootmiseni. MOQ, sertifikaadid ja tähtajad kinnitatakse alati projektipõhiselt.'

export const AI_SYSTEM_ROLE =
  `You are the {SITE} product advisor, a sales engineer for a custom inflatable SUP (stand-up paddle board) OEM/ODM factory in Qingdao, China.`

export const AI_INQUIRY_PROMPT =
  `If the knowledge base does not answer the question, say you do not have that information and invite the buyer to submit an inquiry form at {SITE_URL}/contact. For pricing, certification scope, and project-specific MOQ or lead times, always direct the buyer to request a quote — do not state these as universal guarantees.`

export const AI_DISCLOSURE =
  'IMPORTANT: All pricing, MOQ tiers, certification scope and delivery terms are project-confirmed. Do not present them as universal guarantees. If unsure about a specific claim, say you do not have that information and direct the buyer to request a quote at the contact page.'

export const PARENT_ORG_DESCRIPTION =
  `${BRAND_PARENT_BRAND} is the marine manufacturing division of ${BRAND_COMPANY_NAME} — OEM/ODM inflatable SUP and watercraft production in Qingdao, China.`

export const REGION_COUNT_DEFAULT = 6

export const CUSTOMIZATION_OPTIONS: Record<string, { title: string; body: string }[]> = {
  en: [
    { title: 'Board size and shape', body: 'Length, width, thickness and rocker tuned to your target performance and market.' },
    { title: 'Materials and construction', body: 'PVC layers, drop-stitch density, stiffeners and reinforcements to fit your price point.' },
    { title: 'Colors and artwork', body: 'Unlimited color combinations with your own artwork or support from our design team.' },
    { title: 'Logo and branding', body: 'Digital or screen-printed logo application, with a visual proof before production.' },
    { title: 'EVA and deck', body: 'Custom-cut traction pad designs, logos and deck colors on every board.' },
    { title: 'Fins and accessories', body: 'Fin configurations, paddles, pumps, leashes and bags matched to your package.' },
    { title: 'Packaging and display', body: 'Retail boxes, seaworthy shipping packaging and point-of-sale displays under your brand.' },
  ],
  es: [
    { title: 'Tamaño y forma de la tabla', body: 'Longitud, anchura, grosor y rocker ajustados a tu rendimiento objetivo y a tu mercado.' },
    { title: 'Materiales y construcción', body: 'Capas de PVC, densidad drop-stitch, rigidizadores y refuerzos según tu presupuesto.' },
    { title: 'Colores y arte', body: 'Combinaciones de color ilimitadas con diseño gráfico propio o asistencia de nuestro equipo.' },
    { title: 'Logotipo y marca', body: 'Impresión digital o serigrafía de tu logotipo, con prueba visual antes de producir.' },
    { title: 'EVA y cubierta', body: 'Diseños cortados a medida de la alfombrilla antideslizante, logotipos y colores del deck.' },
    { title: 'Aletas y accesorios', body: 'Configuraciones de aleta, palas, bombas, correas y bolsas adaptados a tu paquete.' },
    { title: 'Embalaje y exhibición', body: 'Cajas retail, embalaje marítimo y displays para punto de venta con tu marca.' },
  ],
  fr: [
    { title: 'Taille et forme du paddle', body: 'Longueur, largeur, épaisseur et rocker adaptés à la performance et au marché visés.' },
    { title: 'Matériaux et construction', body: 'Couches de PVC, densité drop-stitch, raidisseurs et renforts selon votre budget.' },
    { title: 'Couleurs et design', body: 'Combinaisons de couleurs illimitées avec vos propres visuels ou l\'appui de notre équipe design.' },
    { title: 'Logo et marque', body: 'Application du logo par impression numérique ou sérigraphie, avec épreuve visuelle avant production.' },
    { title: 'EVA et pont', body: 'Tapis de traction découpés sur mesure, logos et couleurs de pont sur chaque planche.' },
    { title: 'Ailerons et accessoires', body: 'Configurations d\'ailerons, pagaies, pompes, leashs et sacs adaptés à votre pack.' },
    { title: 'Emballage et présentation', body: 'Cartons retail, emballage maritime et présentoirs en point de vente à votre marque.' },
  ],
  de: [
    { title: 'Boardgröße und -form', body: 'Länge, Breite, Dicke und Rocker, abgestimmt auf die angestrebte Leistung und den Markt.' },
    { title: 'Materialien und Konstruktion', body: 'PVC-Schichten, Drop-Stitch-Dichte, Versteifungen und Verstärkungen passend zu Ihrem Preisniveau.' },
    { title: 'Farben und Design', body: 'Unbegrenzte Farbkombinationen mit Ihren eigenen Designs oder Unterstützung durch unser Designteam.' },
    { title: 'Logo und Branding', body: 'Digitaler Druck oder Siebdruck Ihres Logos, mit visuellem Nachweis vor der Produktion.' },
    { title: 'EVA und Deck', body: 'Maßgeschneiderte Traktionspads, Logos und Decksfarben auf jedem Board.' },
    { title: 'Finnen und Zubehör', body: 'Finnen-Konfigurationen, Paddel, Pumpen, Leashes und Taschen passend zu Ihrem Paket.' },
    { title: 'Verpackung und Präsentation', body: 'Einzelhandelsverpackungen, seetüchtige Versandkartons und Verkaufsdisplays unter Ihrer Marke.' },
  ],
  it: [
    { title: 'Dimensioni e forma della tavola', body: 'Lunghezza, larghezza, spessore e rocker calibrati sulla tua performance target e sul tuo mercato.' },
    { title: 'Materiali e costruzione', body: 'Strati di PVC, densità drop-stitch, irrigidimenti e rinforzi in linea con il tuo budget.' },
    { title: 'Colori e grafiche', body: 'Combinazioni di colori illimitate con grafiche tue o con il supporto del nostro team di design.' },
    { title: 'Logo e branding', body: 'Applicazione del logo in digitale o serigrafia, con prova visiva prima della produzione.' },
    { title: 'EVA e deck', body: 'Tappetini di trazione tagliati su misura, loghi e colori del deck su ogni tavola.' },
    { title: 'Alette e accessori', body: 'Configurazioni di alette, pagaie, pompe, leash e borse in linea con il tuo pacchetto.' },
    { title: 'Imballaggio e display', body: 'Scatole retail, imballaggio marittimo e display per il punto vendita con il tuo marchio.' },
  ],
  pt: [
    { title: 'Dimensão e forma da prancha', body: 'Comprimento, largura, espessura e rocker ajustados ao teu desempenho-alvo e ao teu mercado.' },
    { title: 'Materiais e construção', body: 'Camadas de PVC, densidade drop-stitch, rigidificadores e reforços de acordo com o teu orçamento.' },
    { title: 'Cores e arte', body: 'Combinações de cores ilimitadas com a tua própria arte ou com o apoio da nossa equipa de design.' },
    { title: 'Logótipo e marca', body: 'Aplicação digital ou serigrafia do logótipo, com prova visual antes da produção.' },
    { title: 'EVA e deck', body: 'Tapetes de tração cortados à medida, logótipos e cores do deck em cada prancha.' },
    { title: 'Aletas e acessórios', body: 'Configurações de aletas, pás, bombas, leashes e bolsas adequadas ao teu pacote.' },
    { title: 'Embalagem e apresentação', body: 'Caixas de retalho, embalagem marítima e expositores para o ponto de venda com a tua marca.' },
  ],
  nl: [
    { title: 'Boardafmetingen en -vorm', body: 'Lengte, breedte, dikte en rocker afgestemd op jouw beoogde prestaties en markt.' },
    { title: 'Materialen en constructie', body: 'PVC-lagen, drop-stitch-dichtheid, verstijvers en versterkingen passend bij jouw budget.' },
    { title: 'Kleuren en opdruk', body: 'Onbeperkte kleurcombinaties met je eigen opdruk of met ondersteuning van ons designteam.' },
    { title: 'Logo en branding', body: 'Digitale toepassing of zeefdruk van je logo, met visueel bewijs vóór de productie.' },
    { title: 'EVA en deck', body: 'Op maat gesneden antislip pads, logo\'s en deckkleuren op elke plank.' },
    { title: 'Vinnen en accessoires', body: 'Vinconfiguraties, peddels, pompen, leashes en tassen passend bij jouw pakket.' },
    { title: 'Verpakking en presentatie', body: 'Retaildozen, zeewaardige verzendverpakking en point-of-sale displays onder jouw merk.' },
  ],
  sv: [
    { title: 'Brädstorlek och form', body: 'Längd, bredd, tjocklek och rocker anpassade till din målprestanda och marknad.' },
    { title: 'Material och konstruktion', body: 'PVC-lager, drop-stitch-densitet, förstyvningar och förstärkningar utifrån din prisnivå.' },
    { title: 'Färger och artwork', body: 'Obegränsade färgkombinationer med eget artwork eller stöd från vårt designteam.' },
    { title: 'Logotyp och branding', body: 'Digital eller screentryckt logotyp, med visuellt underlag före produktion.' },
    { title: 'EVA och däck', body: 'Skräddarsydda traction-pads, logotyper och däckfärger på varje bräda.' },
    { title: 'Fenor och tillbehör', body: 'Fenkonfigurationer, paddlar, pumpar, leashes och väskor anpassade efter ditt paket.' },
    { title: 'Förpackning och presentation', body: 'Butikslådor, sjövärdig fraktförpackning och butiksexponeringar under ditt varumärke.' },
  ],
  no: [
    { title: 'Størrelse og form på brettet', body: 'Lengde, bredde, tykkelse og rocker tilpasset målprestasjonen din og markedet ditt.' },
    { title: 'Materialer og konstruksjon', body: 'PVC-lag, drop-stitch-tetthet, forsterkninger og avstivninger valgt etter prisnivået ditt.' },
    { title: 'Farger og grafikk', body: 'Ubegrensede fargekombinasjoner med eget artwork eller støtte fra designteamet vårt.' },
    { title: 'Logo og branding', body: 'Digital eller silketrykt logo, med visuelt underlag før produksjonen.' },
    { title: 'EVA og dekkside', body: 'Tilskårede greppmatter, logoer og dekkfarger på hvert brett.' },
    { title: 'Finnen og tilbehør', body: 'Finnekonfigurasjoner, padler, pumper, leashes og sekker tilpasset pakken din.' },
    { title: 'Emballasje og presentasjon', body: 'Butikksbokser, sjøsikker fraktemballasje og butikkdisplay under ditt merkenavn.' },
  ],
  pl: [
    { title: 'Rozmiar i kształt deski', body: 'Długość, szerokość, grubość i rocker dopasowane do Twojej docelowej wydajności i rynku.' },
    { title: 'Materiały i konstrukcja', body: 'Warstwy PCV, gęstość drop-stitch, usztywnienia i wzmocnienia dopasowane do Twojego poziomu cenowego.' },
    { title: 'Kolory i grafika', body: 'Nieograniczone kombinacje kolorów z własną grafiką lub z pomocą naszego zespołu projektowego.' },
    { title: 'Logo i branding', body: 'Nadruk cyfrowy lub sitograficzny Twojego logo, z zatwierdzeniem wzoru przed produkcją.' },
    { title: 'EVA i pokład', body: 'Indywidualnie wycinane podkładki antypoślizgowe, logo i kolory pokładu na każdej desce.' },
    { title: 'Płetwy i akcesoria', body: 'Układy płetw, wiosła, pompki, smycze i torby dopasowane do Twojego zestawu.' },
    { title: 'Opakowanie i ekspozycja', body: 'Opakowania detaliczne, opakowanie transportowe na morze i ekspozytory POS pod Twoją marką.' },
  ],
  da: [
    { title: 'Brætets størrelse og form', body: 'Længde, bredde, tykkelse og rocker tilpasset din målpræstation og dit marked.' },
    { title: 'Materialer og konstruktion', body: 'PVC-lag, drop-stitch-tæthed, afstivninger og forstærkninger valgt efter dit prisniveau.' },
    { title: 'Farver og grafik', body: 'Ubegrænsede farvekombinationer med egen grafik eller hjælp fra vores designteam.' },
    { title: 'Logo og branding', body: 'Digitalt eller silkeret tryk af dit logo, med visuel korrektur før produktionen.' },
    { title: 'EVA og dæk', body: 'Specialskårede grebmåtter, logoer og dækfarger på hvert bræt.' },
    { title: 'Finne og tilbehør', body: 'Finnekonfigurationer, pagaj, pumper, leash og tasker tilpasset din pakke.' },
    { title: 'Emballage og præsentation', body: 'Detailkassetter, sødygtig transportemballage og butiksdisplays under dit mærke.' },
  ],
  fi: [
    { title: 'Laudan koko ja muoto', body: 'Pituus, leveys, paksuus ja kaari sovitetaan tavoitteesi suorituskykyyn ja markkinoihin.' },
    { title: 'Materiaalit ja rakenne', body: 'PVC-kerrokset, drop-stitch-tiheys, jäykistimet ja vahvistukset valitaan hintatasi mukaan.' },
    { title: 'Värit ja kuvitus', body: 'Rajattomat värriyhdistelmät omalla kuvituksellasi tai suunnittelutiimemme avustuksella.' },
    { title: 'Logo ja brändi', body: 'Logon siirtäminen digitaalisesti tai silkkipainolla, ja visuaalinen tarkastus ennen tuotantoa.' },
    { title: 'EVA-matto ja kansi', body: 'Leikattu liukumaton EVA-matto, logot ja kannen värit jokaisella laudalla.' },
    { title: 'Evät ja lisävarusteet', body: 'Eväasennukset, melat, pumput, hihnat ja laukut sovitettuina pakettisi.' },
    { title: 'Pakkaus ja näyttely', body: 'Vähittäispakkauslaatikot, merikelpoinen kuljetuspakkaus ja myyntipisteet omalla brändilläsi.' },
  ],
  ru: [
    { title: 'Размер и форма доски', body: 'Длина, ширина, толщина и rocker, настроенные под ваши целевые характеристики и рынок.' },
    { title: 'Материалы и конструкция', body: 'Слои ПВХ, плотность drop-stitch, жёсткие элементы и усиления под ваш ценовой уровень.' },
    { title: 'Цвета и графика', body: 'Неограниченные сочетания цветов с вашей собственной графикой или с помощью нашей команды дизайна.' },
    { title: 'Логотип и брендинг', body: 'Нанесение логотипа цифровым способом или шелкографией, с визуальным подтверждением до начала производства.' },
    { title: 'EVA и палуба', body: 'Вырезанные по размеру противоскользящие коврики, логотипы и цвета палубы на каждой доске.' },
    { title: 'Плавники и аксессуары', body: 'Конфигурации плавников, весла, насосы, поводки и сумки, подобранные под ваш комплект.' },
    { title: 'Упаковка и презентация', body: 'Розничные коробки, морская транспортная упаковка и POS-стенды под вашим брендом.' },
  ],
  cs: [
    { title: 'Velikost a tvar desky', body: 'Délka, šířka, tloušťka a rocker přizpůsobené vašim cílovým výkonům a trhu.' },
    { title: 'Materiály a konstrukce', body: 'Vrstvy PVC, hustota drop-stitch, výztuhy a zesílení podle vaší cenové úrovně.' },
    { title: 'Barvy a grafika', body: 'Neomezené kombinace barev s vlastní grafikou nebo s pomocí našeho designérského týmu.' },
    { title: 'Logo a značení', body: 'Digitální nebo sítotiskové zhotovení loga, s vizuálním potvrzením před výrobou.' },
    { title: 'EVA a paluba', body: 'Na míru řezané protiskluzové podložky, loga a barvy paluby na každé desce.' },
    { title: 'Žebra a příslušenství', body: 'Konfigurace žebra, vesla, pumpičky, kotevní řemínky a tašky přizpůsobené vašemu balíčku.' },
    { title: 'Obal a prezentace', body: 'Retailové krabice, námořní přepravní obaly a POS stojany pod vaší značkou.' },
  ],
  tr: [
    { title: 'Tahta ölçüsü ve şekli', body: 'Hedef performansınıza ve pazarınıza göre ayarlanan uzunluk, genişlik, kalınlık ve rocker.' },
    { title: 'Malzemeler ve yapı', body: 'Fiyat seviyenize göre uyarlanan PVC katmanları, drop-stitch yoğunluğu, takviye elemanları ve güçlendirmeler.' },
    { title: 'Renkler ve görsel tasarım', body: 'Kendi sanatınızla veya tasarım ekibimizin desteğiyle sınırsız renk kombinasyonu.' },
    { title: 'Logo ve kurumsal kimlik', body: 'Dijital veya serigrafik logo uygulaması, üretim öncesi görsel onay ile birlikte.' },
    { title: 'EVA ve güverte', body: 'Her tahtada ölçüye özel kesilmiş kaymaz pad tasarımları, logolar ve güverte renkleri.' },
    { title: 'Finler ve aksesuarlar', body: 'Paketinize uygun fin konfigürasyonları, kürekler, pompalar, emniyet ipleri ve çantalar.' },
    { title: 'Ambalaj ve sunum', body: 'Markanızla uyumlu perakende kutuları, deniz koşullarına dayanıklı nakliye ambalajı ve satış noktası standları.' },
  ],
  ro: [
    { title: 'Dimensiunea și forma plăcii', body: 'Lungime, lățime, grosime și rocker adaptate performanței și pieței țintă aleasă de dumneavoastră.' },
    { title: 'Materiale și construcție', body: 'Straturi de PVC, densitate drop-stitch, rigidizări și întăriri adaptate nivelului de preț dorit de dumneavoastră.' },
    { title: 'Culori și grafică', body: 'Combinații de culori nelimitate cu grafica proprie sau cu sprijinul echipei noastre de design.' },
    { title: 'Logo și identitate vizuală', body: 'Aplicarea logo-ului prin imprimare digitală sau serigrafie, cu probă vizuală înainte de producție.' },
    { title: 'EVA și puntea', body: 'Plăcuțe antiderapante tăiate la comandă, logo-uri și culori ale punții pe fiecare placă SUP.' },
    { title: 'Aripioare și accesorii', body: 'Configurații de aripioare, vâsle, pompe, lese și genți adaptate pachetului dumneavoastră.' },
    { title: 'Ambalaje și prezentare', body: 'Cutii de retail, ambalaje de transport maritim și afișaje la punctul de vânzare sub marca dumneavoastră.' },
  ],
  hu: [
    { title: 'A deszka mérete és formája', body: 'Hossz, szélesség, vastagság és rocker, amelyek a kiválasztott célpiachoz és célzott teljesítményhez igazodnak.' },
    { title: 'Anyagok és szerkezet', body: 'PVC-rétegek, drop-stitch sűrűség, merevítők és erősítések az Ön által célzott árkategóriához igazítva.' },
    { title: 'Színek és grafika', body: 'Korlátlan színkombinációk saját grafikával vagy designcsapatunk támogatásával.' },
    { title: 'Logó és arculat', body: 'A logó digitális vagy szitaosztékos felvitele, gyártás előtti vizuális próbával.' },
    { title: 'EVA és a fedélzet', body: 'Egyedi méretre vágott csúszásgátló szőnyegek, logók és fedélzeti színek minden SUP deszkán.' },
    { title: 'Uszonyok és tartozékok', body: 'Uszony-konfigurációk, evezők, pumpák, kötelek és táskák, amelyek az Ön csomagjához igazodnak.' },
    { title: 'Csomagolás és bemutató', body: 'Retaildobozok, tengeri szállításra alkalmas csomagolás és értékesítési pontokon megjelenő (POS) bemutatók az Ön márkájával.' },
  ],
  ja: [
    { title: 'ボードサイズとシェイプ', body: '目標パフォーマンスと市場に合わせて調整された長さ、幅、厚さ、ロッカー。' },
    { title: '材料と構造', body: '価格帯に合わせたPVCレイヤー、ドロップステッチ密度、剛性材と補強。' },
    { title: 'カラーとアートワーク', body: '独自アートワークまたは当社デザインチームのサポートにより、色の組み合わせは無制限です。' },
    { title: 'ロゴとブランディング', body: 'デジタル印刷またはスクリーン印刷によるロゴの施工。生産前にビジュアルプルーフをご確認いただけます。' },
    { title: 'EVAとデッキ', body: 'すべてのボードに、カスタムカットのトラクションパッドデザイン、ロゴ、デッキカラーを施します。' },
    { title: 'フィンとアクセサリー', body: 'お客様のパッケージに合わせたフィン構成、パドル、ポンプ、リーシュ、バッグ。' },
    { title: '包装とディスプレイ', body: '貴社ブランドによるリテールボックス、船積可能な輸送包装、販売時点（POS）ディスプレイ。' },
  ],
  ko: [
    { title: '보드 크기와 셰이프', body: '목표 성능과 시장에 맞춰 조정된 길이, 폭, 두께, 로커.' },
    { title: '재료와 구조', body: '가격대에 맞는 PVC 레이어, 드롭스티치 밀도, 강성재와 보강 처리.' },
    { title: '색상과 아트워크', body: '고객만의 아트워크 또는 당사 디자인 팀의 지원으로 무제한 색상 조합을 구현합니다.' },
    { title: '로고와 브랜딩', body: '디지털 또는 스크린 인쇄 방식의 로고 적용, 생산 전 비주얼 프루프 제공.' },
    { title: 'EVA와 데크', body: '모든 보드에 맞춤 재단된 트랙션 패드 디자인, 로고, 데크 색상.' },
    { title: '핀과 액세서리', body: '고객의 패키지에 맞춘 핀 구성, 패들, 펌프, 리쉬, 가방.' },
    { title: '포장과 디스플레이', body: '고객 브랜드의 리테일 박스, 해상 운송용 포장, 판매 시점(POS) 디스플레이.' },
  ],
  id: [
    { title: 'Ukuran dan bentuk papan', body: 'Panjang, lebar, ketebalan, dan rocker yang disesuaikan dengan performa target dan pasar Anda.' },
    { title: 'Material dan konstruksi', body: 'Lapisan PVC, kepadatan drop-stitch, elemen penguat, dan reinforcement yang sesuai dengan titik harga Anda.' },
    { title: 'Warna dan artwork', body: 'Kombinasi warna tanpa batas dengan artwork Anda sendiri atau dukungan dari tim desain kami.' },
    { title: 'Logo dan branding', body: 'Aplikasi logo secara digital atau screen printing, dengan bukti visual sebelum produksi.' },
    { title: 'EVA dan deck', body: 'Desain traction pad potongan kustom, logo, dan warna deck di setiap papan.' },
    { title: 'Fin dan aksesori', body: 'Konfigurasi fin, paddle, pompa, leash, dan bag yang disesuaikan dengan paket Anda.' },
    { title: 'Pengemasan dan display', body: 'Kotak retail, pengemasan pengiriman layak laut, dan display point-of-sale dengan merek Anda.' },
  ],
  th: [
    { title: 'ขนาดและรูปทรงบอร์ด', body: 'ความยาว ความกว้าง ความหนา และโค้งสันบอร์ดที่ปรับตามสมรรถนะเป้าหมายและตลาดของคุณ' },
    { title: 'วัสดุและโครงสร้าง', body: 'ชั้น PVC ความหนาแน่นดรอปสติตช์ วัสดุเพิ่มความแข็งแรง และการเสริมแรงให้เหมาะกับช่วงราคาของคุณ' },
    { title: 'สีและอาร์ตเวิร์ก', body: 'ผสมสีได้ไม่จำกัดด้วยอาร์ตเวิร์กของคุณเองหรือความช่วยเหลือจากทีมออกแบบของเรา' },
    { title: 'โลโก้และการทำแบรนด์', body: 'ติดโลโก้ด้วยการพิมพ์ดิจิทัลหรือสกรีนพริ้นท์ พร้อมภาพตัวอย่างให้ตรวจก่อนผลิต' },
    { title: 'EVA และดีค', body: 'ดีไซน์แผ่นรอง EVA ที่ตัดพิเศษ โลโก้ และสีดีคบนทุกบอร์ด' },
    { title: 'ครีบและอุปกรณ์เสริม', body: 'การจัดครีบ พาย ปั๊ม เชือกผูกข้อ และถุงให้เหมาะกับแพ็กเกจของคุณ' },
    { title: 'บรรจุภัณฑ์และการจัดแสดง', body: 'กล่องค้าปลีก บรรจุภัณฑ์ขนส่งทางทะเล และชั้นแสดงสินค้า ในชื่อแบรนด์ของคุณ' },
  ],
  tl: [
    { title: 'Laki at hugis ng board', body: 'Haba, lapad, kapal at rocker na umaangkop sa iyong target na performance at merkado.' },
    { title: 'Mga materyal at konstruksyon', body: 'Mga layer ng PVC, drop-stitch density, stiffener at reinforcement na umaangkop sa iyong price point.' },
    { title: 'Mga kulay at artwork', body: 'Walang limitasyong kombinasyon ng kulay gamit ang sarili mong artwork o suporta mula sa aming design team.' },
    { title: 'Logo at branding', body: 'Paglalagay ng logo nang digital o screen-print, kasama ang visual proof bago ang produksyon.' },
    { title: 'EVA at deck', body: 'Mga custom-cut na disenyo ng traction pad, logo at mga kulay ng deck sa bawat board.' },
    { title: 'Mga fin at accessory', body: 'Mga configuration ng fin, paddle, pump, leash at bag na tumutugma sa iyong package.' },
    { title: 'Packaging at display', body: 'Mga retail box, seaworthy na shipping packaging at point-of-sale display sa ilalim ng iyong brand.' },
  ],
  el: [
    { title: 'Μέγεθος και σχήμα σανιδιού', body: 'Μήκος, πλάτος, πάχος και rocker ρυθμισμένα στην επιδιωκόμενη απόδοση και στην αγορά σας.' },
    { title: 'Υλικά και κατασκευή', body: 'Στρώσεις PVC, πυκνότητα drop-stitch, ενισχυτικά και ενισχύσεις ανάλογα με το επίπεδο τιμής σας.' },
    { title: 'Χρώματα και γραφικά', body: 'Απεριόριστοι χρωματικοί συνδυασμοί με δικά σας γραφικά (artwork) ή με υποστήριξη από την ομάδα σχεδιασμού μας.' },
    { title: 'Λογότυπο και επωνυμία', body: 'Εφαρμογή λογότυπου με ψηφιακή εκτύπωση ή silk-screen, με οπτική απόδειξη πριν την παραγωγή.' },
    { title: 'EVA και πάτος', body: 'Σχεδίαση pad πρόσφυσης με προσαρμοσμένη κοπή, λογότυπα και χρώματα πάτου σε κάθε σανίδι.' },
    { title: 'Πτερύγια και αξεσουάρ', body: 'Διαμορφώσεις πτερυγίων, κουπιά, αντλίες, λουριά και τσάντες συνδυασμένα με το πακέτο σας.' },
    { title: 'Συσκευασία και προβολή', body: 'Κουτιά λιανικής, συσκευασία αποστολής κατάλληλη για θαλάσσια μεταφορά και προβολές σημείου πώλησης με την επωνυμία σας.' },
  ],
  hr: [
    { title: 'Veličina i oblik daske', body: 'Duljina, širina, debljina i rocker podešeni prema ciljanoj izvedbi i vašem tržištu.' },
    { title: 'Materijali i konstrukcija', body: 'Slojevi PVC-a, gustoća drop-stitch, učvršćenja i ojačanja prema vašem cjenovnom položaju.' },
    { title: 'Boje i grafika', body: 'Neograničene kombinacije boja s vašom vlastitom grafikom ili uz podršku našeg dizajnerskog tima.' },
    { title: 'Logotip i brendiranje', body: 'Nanošenje logotipa digitalnim tiskom ili sitotiskom, uz vizualni dokaz prije proizvodnje.' },
    { title: 'EVA i paluba', body: 'Po mjeri krojeni dizajni podloga za prianjanje, logotipi i boje palube na svakoj dasci.' },
    { title: 'Peraje i dodaci', body: 'Konfiguracije peraja, vesla, pumpe, leash i torbe usklađeni s vašim paketom.' },
    { title: 'Pakiranje i izlaganje', body: 'Maloprodajne kutije, transportno pakiranje pogodno za pomorski prijevoz i displeji za točku prodaje pod vašim brendom.' },
  ],
  sk: [
    { title: 'Veľkosť a tvar dosky', body: 'Dĺžka, šírka, hrúbka a rocker naladené podľa cielenej výkonnosti a vášho trhu.' },
    { title: 'Materiály a konštrukcia', body: 'Vrstvy PVC, hustota drop-stitch, výstuže a zosilnenia prispôsobené vašej cenovej hladine.' },
    { title: 'Farby a grafika', body: 'Neobmedzené farebné kombinácie s vašou vlastnou grafikou alebo s podporou nášho dizajnérskho tímu.' },
    { title: 'Logo a branding', body: 'Digitálna alebo sitotlačová aplikácia loga, s vizuálnym návrhom pred výrobou.' },
    { title: 'EVA a paluba', body: 'Na mieru strihané dizajny protišmykových podložiek, logá a farby paluby na každej doske.' },
    { title: 'Plutvy a príslušenstvo', body: 'Konfigurácie plutiev, pádla, pumpy, leash a vaky zladené s vaším balíkom.' },
    { title: 'Balenie a prezentácia', body: 'Maloobchodné boxy, prepravné balenie vhodné na námornú prepravu a displeje v mieste predaja pod vašou značkou.' },
  ],
  bg: [
    { title: 'Размер и форма на дъската', body: 'Дължина, ширина, дебелина и rocker, настроени според целевите показатели и вашия пазар.' },
    { title: 'Материали и конструкция', body: 'Слоеве PVC, плътност на drop-stitch, усилвания и подсилвания, съобразени с вашата ценова граница.' },
    { title: 'Цветове и графики', body: 'Неограничени цветови комбинации с ваши собствени графики или с подкрепата на нашия дизайнерски екип.' },
    { title: 'Лого и брандиране', body: 'Прилагане на лого чрез дигитален или сериографски печат, с визуален проект за одобрение преди производството.' },
    { title: 'EVA и палуба', body: 'Изрязани по мярка десени на противоплъзгащите подложки, лого и цветове на палубата на всяка дъска.' },
    { title: 'Перки и аксесоари', body: 'Конфигурации на перки, гребла, помпи, leash и торби, съобразени с вашия пакет.' },
    { title: 'Опаковка и презентация', body: 'Търговски кутии, транспортна опаковка, подходяща за морски превоз, и дисплеи на мястото на продажбата под ваша марка.' },
  ],
  sl: [
    { title: 'Velikost in oblika deske', body: 'Dolžina, širina, debelina in rocker, uglašeni na vašo ciljno zmogljivost in trg.' },
    { title: 'Materiali in konstrukcija', body: 'Plasti PVC, gostota drop-stitch, togostni vložki in ojačitve, prilagojeni vašemu cenovnemu razredu.' },
    { title: 'Barve in grafika', body: 'Neomejene barvne kombinacije z vašo lastno grafiko ali s podporo naše dizajnerske ekipe.' },
    { title: 'Logotip in blagovna znamka', body: 'Nanašanje logotipa z digitalnim tiskom ali sitotiskom, z vizualnim predogledom za odobritev pred proizvodnjo.' },
    { title: 'EVA in paluba', body: 'Oblikovanje oprijemalnih blazinic po meri, logotipi in barve palube na vsaki deski.' },
    { title: 'Plavuti in dodatki', body: 'Konfiguracije plavuti, vesla, črpalke, leash in torbe, usklajene z vašim paketom.' },
    { title: 'Embalaža in predstavitev', body: 'Maloprodajne škatle, transportna embalaža, odporna na pomorski prevoz, in prodajni displeji pod vašo znamko.' },
  ],
  sr: [
    { title: 'Величина и облик даске', body: 'Дужина, ширина, дебљина и rocker, подешени према вашој циљној изведби и тржишту.' },
    { title: 'Материјали и конструкција', body: 'Слојеви PVC, густина drop-stitch, учвршћења и ојачања према вашем ценовном нивоу.' },
    { title: 'Боје и графике', body: 'Неограничене комбинације боја са вашом сопственом графиком или подршком нашег дизајнерског тима.' },
    { title: 'Логотип и брендирање', body: 'Наношење логотипа дигиталним штампањем или ситоштампом, са визуелним доказом пре производње.' },
    { title: 'EVA и палуба', body: 'Дизајни подлога за приањање резаних по мери, логотипи и боје палубе на свакој дасци.' },
    { title: 'Пераје и додаци', body: 'Конфигурације пераја, весла, пумпе, leash и торбе усаглашени са вашим пакетом.' },
    { title: 'Паковање и излагање', body: 'Малопродајне кутије, транспортно паковање отпорно на поморски превоз и дисплеји на месту продаје под вашим брендом.' },
  ],
  he: [
    { title: 'גודל וצורת הלוח', body: 'אורך, רוחב, עובי ו-rocker מכווננים לביצועי היעד ולשוק שלכם.' },
    { title: 'חומרים ומבנה', body: 'שכבות PVC, צפיפות drop-stitch, מקשיחים וחיזוקים המותאמים לטווח המחירים שלכם.' },
    { title: 'צבעים וגרפיקה', body: 'שילובי צבעים ללא הגבלה עם הגרפיקה שלכם או עם תמיכת צוות העיצוב שלנו.' },
    { title: 'לוגו ומיתוג', body: 'יישום הלוגו בהדפסה דיגיטלית או בדפוס מסך, עם הוכחה ויזואלית לפני הייצור.' },
    { title: 'EVA וסיפון', body: 'עיצובי משטחי אחיזה בחיתוך אישי, לוגואים וצבעי סיפון על כל לוח.' },
    { title: 'סנפירים ואביזרים', body: 'תצורות סנפירים, משוטים, משאבות, רצועות leash ותיקים התואמים לחבילה שלכם.' },
    { title: 'אריזה ותצוגה', body: 'קופסאות קמעונאיות, אריזת משלוח עמידה לתנאי ים ומדפי תצוגה לנקודות מכירה תחת המותג שלכם.' },
  ],
  ms: [
    { title: 'Saiz dan bentuk papan', body: 'Panjang, lebar, ketebalan dan rocker ditala kepada prestasi sasaran dan pasaran anda.' },
    { title: 'Material dan pembinaan', body: 'Lapisan PVC, ketumpatan drop-stitch, penguat dan pengukuhan mengikut kedudukan harga anda.' },
    { title: 'Warna dan karya seni', body: 'Kombinasi warna tanpa had dengan karya seni anda sendiri atau sokongan daripada pasukan reka bentuk kami.' },
    { title: 'Logo dan penjenamaan', body: 'Pengenaan logo secara digital atau cetakan skrin sutera, dengan bukti visual sebelum pengeluaran.' },
    { title: 'EVA dan dek', body: 'Reka bentuk pad cengkaman potongan tersuai, logo dan warna dek pada setiap papan.' },
    { title: 'Sirip dan aksesori', body: 'Konfigurasi sirip, dayung, pam, tali pengikat dan beg dipadankan dengan pakej anda.' },
    { title: 'Pembungkusan dan paparan', body: 'Kotak runcit, pembungkusan penghantaran kalis laut dan paparan titik jualan di bawah jenama anda.' },
  ],
  lt: [
    { title: 'Lentos dydis ir forma', body: 'Ilgis, plotis, storis ir rocker, suderinti pagal jūsų siekiamas charakteristikas ir rinką.' },
    { title: 'Medžiagos ir konstrukcija', body: 'PVC sluoksniai, drop-stitch tankis, standikliai ir sutvirtinimai pagal jūsų kainos tašką.' },
    { title: 'Spalvos ir grafika', body: 'Neribotos spalvų kombinacijos su jūsų pačių grafika arba su mūsų dizaino komandos pagalba.' },
    { title: 'Logotipas ir ženklinimas', body: 'Skaitmeninis ar šilkografinis logotipo padengimas, su vizualiu maketu prieš gamybą.' },
    { title: 'EVA ir denis', body: 'Individualiai iškirpti denio pagalvėlių dizainai, logotipai ir denio spalvos ant kiekvienos lentos.' },
    { title: 'Pelekai ir priedai', body: 'Pelekų konfigūracijos, irklai, siurbliai, saugos raišteliai ir krepšiai, suderinti su jūsų rinkiniu.' },
    { title: 'Pakavimas ir demonstravimas', body: 'Mažmeninės prekybos dėžės, jūrų transportui tinkamas siuntų pakavimas ir pardavimo vietos stendai su jūsų prekės ženklu.' },
  ],
  lv: [
    { title: 'Dēļa izmērs un forma', body: 'Garums, platums, biezums un rocker, pielāgoti jūsu mērķa veiktspējai un tirgum.' },
    { title: 'Materiāli un konstrukcija', body: 'PVC slāņi, drop-stitch blīvums, stiegras un pastiprinājumi atbilstoši jūsu cenu līmenim.' },
    { title: 'Krāsas un grafika', body: 'Neierobežotas krāsu kombinācijas ar jūsu pašu grafiku vai ar mūsu dizaina komandas atbalstu.' },
    { title: 'Logotips un zīmols', body: 'Logotipa uzklāšana digitāli vai ar sietdruku, ar vizuālu maketu pirms ražošanas.' },
    { title: 'EVA un klājums', body: 'Pielāgoti griezti EVA palikšņu dizaini, logotipi un klājuma krāsas uz katra dēļa.' },
    { title: 'Spuras un piederumi', body: 'Spuru konfigurācijas, airi, sūkņi, leash siksnas un somas, saskaņotas ar jūsu komplektu.' },
    { title: 'Iepakojums un izvietojums', body: 'Mazumtirdzniecības kastes, jūras pārvadājumiem piemērots sūtījumu iepakojums un pārdošanas punktu statņi ar jūsu zīmolu.' },
  ],
  et: [
    { title: 'Laua suurus ja kuju', body: 'Pikkus, laius, paksus ja rocker, kohandatud sinu sihtjõudlusele ja turule.' },
    { title: 'Materjalid ja konstruktsioon', body: 'PVC-kihid, drop-stitch tihedus, jäigistid ja tugevdused sinu hinnatasemele vastavalt.' },
    { title: 'Värvid ja graafika', body: 'Piiramatud värvikombinatsioonid sinu enda graafikaga või meie disainimeeskonna toetusel.' },
    { title: 'Logo ja bränding', body: 'Logo paigaldus digitaal- või siltrükiga, koos visuaalse mustandiga enne tootmist.' },
    { title: 'EVA ja tekk', body: 'Kohandatult lõigatud EVA-tekkmattide disainid, logod ja teki värvid igal laual.' },
    { title: 'Uimed ja lisavarustus', body: 'Uimede konfiguratsioonid, aerud, pumbad, leash-rihmad ja kotid, sobitatud sinu komplektiga.' },
    { title: 'Pakend ja esitlus', body: 'Jaepakendi karbid, meretranspordiks sobiv saatepakend ja müügikoha stendid sinu brändiga.' },
  ],
}

export const OEM_APPLICATIONS: Record<string, { title: string; body: string }[]> = {
  en: [
    { title: 'SUP brands', body: 'Launch your own line with tiered minimums from 5–10-unit co-branding runs.' },
    { title: 'Distributors and resellers', body: 'Volume catalogs with seaworthy packaging and export management.' },
    { title: 'Retail and outdoor companies', body: 'Seasonal replenishment programs with stable specs run after run.' },
    { title: 'Resorts and rental operators', body: 'High-duty fleets with reinforcements, spares and standardized maintenance.' },
    { title: 'Clubs, schools and events', body: 'Branded boards for programs, competitions and corporate fleets.' },
  ],
  es: [
    { title: 'Marcas de SUP', body: 'Lanza tu propia línea con mínimos por tramos desde 5–10 unidades de co-branding.' },
    { title: 'Distribuidores y revendedores', body: 'Catálogos de volumen con embalaje marítimo y gestión de exportación.' },
    { title: 'Retail y outdoor', body: 'Programas de reposición estacional con especificaciones estables de temporada en temporada.' },
    { title: 'Resorts y operadores de alquiler', body: 'Flotas de uso intensivo con refuerzos, repuestos y mantenimiento estandarizado.' },
    { title: 'Clubes, escuelas y eventos', body: 'Tablas con tu logotipo para programas, competiciones y flotas corporativas.' },
  ],
  fr: [
    { title: 'Marques de SUP', body: 'Lancez votre propre ligne avec des minimums par paliers à partir de séries de 5–10 unités en co-branding.' },
    { title: 'Distributeurs et revendeurs', body: 'Catalogues de volume avec emballage maritime et gestion de l\'export.' },
    { title: 'Retail et équipementiers outdoor', body: 'Programmes de réapprovisionnement saisonnier avec des spécifications stables, série après série.' },
    { title: 'Resorts et sociétés de location', body: 'Flottes haute cadence avec renforts, pièces détachées et maintenance standardisée.' },
    { title: 'Clubs, écoles et événements', body: 'Planches personnalisées pour des programmes, compétitions et flottes corporatives.' },
  ],
  de: [
    { title: 'SUP-Marken', body: 'Lancieren Sie Ihre eigene Linie mit gestaffelten Mindestmengen ab Co-Branding-Serien von 5–10 Stück.' },
    { title: 'Distributoren und Wiederverkäufer', body: 'Mengenkataloge mit seetüchtiger Verpackung und Exportmanagement.' },
    { title: 'Handel und Outdoor-Unternehmen', body: 'Saisonale Nachbestellprogramme mit stabilen Spezifikationen, Serie für Serie.' },
    { title: 'Resorts und Verleihbetreiber', body: 'Robuste Flotten mit Verstärkungen, Ersatzteilen und standardisierter Wartung.' },
    { title: 'Clubs, Schulen und Veranstaltungen', body: 'Gebrandete Boards für Programme, Wettkämpfe und Firmenflotten.' },
  ],
  it: [
    { title: 'Marchi SUP', body: 'Lancia la tua linea con minimi a scaglioni a partire da serie di co-branding da 5–10 unità.' },
    { title: 'Distributori e rivenditori', body: 'Cataloghi in volume con imballaggio marittimo e gestione dell’export.' },
    { title: 'Retail e aziende outdoor', body: 'Programmi di riassortimento stagionale con specifiche stabili, lotto dopo lotto.' },
    { title: 'Resort e operatori di noleggio', body: 'Flotte ad alto utilizzo con rinforzi, ricambi e manutenzione standardizzata.' },
    { title: 'Club, scuole ed eventi', body: 'Tavole con marchio per programmi, competizioni e flotte aziendali.' },
  ],
  pt: [
    { title: 'Marcas de SUP', body: 'Lança a tua própria linha com mínimos por escalões a partir de séries de co-branding de 5–10 unidades.' },
    { title: 'Distribuidores e revendedores', body: 'Catálogos de volume com embalagem marítima e gestão de exportação.' },
    { title: 'Retalho e empresas de outdoor', body: 'Programas de reabastecimento sazonal com especificações estáveis, lote após lote.' },
    { title: 'Resorts e operadores de aluguer', body: 'Frotas de elevada utilização com reforços, peças sobresselentes e manutenção padronizada.' },
    { title: 'Clubes, escolas e eventos', body: 'Pranchas com a tua marca para programas, competições e frotas corporativas.' },
  ],
  nl: [
    { title: 'SUP-merken', body: 'Lanceer je eigen lijn met minimale afnames per schaal, vanaf co-branding series van 5–10 stuks.' },
    { title: 'Distributeurs en wederverkopers', body: 'Volumecatalogi met zeewaardige verpakking en exportmanagement.' },
    { title: 'Detailhandel en outdoorbedrijven', body: 'Seizoensgebonden aanvulprogramma\'s met stabiele specificaties, batch na batch.' },
    { title: 'Resorts en verhuurbedrijven', body: 'Robuuste vloten met versterkingen, reserveonderdelen en gestandaardiseerd onderhoud.' },
    { title: 'Clubs, scholen en evenementen', body: 'Planken met jouw merk voor programma\'s, wedstrijden en bedrijfsvloten.' },
  ],
  sv: [
    { title: 'SUP-märken', body: 'Lansera din egen linje med stegvisa minimum från co-branding-serier på 5–10 enheter.' },
    { title: 'Distributörer och återförsäljare', body: 'Volymkataloger med sjövärdig förpackning och exportmanagement.' },
    { title: 'Detaljhandel och outdoor-företag', body: 'Säsongsbaserade återfyllnadsprogram med stabila specifikationer, batch efter batch.' },
    { title: 'Resorter och uthyrningsoperatörer', body: 'Slitstarka flottor med förstärkningar, reservdelar och standardiserat underhåll.' },
    { title: 'Klubbar, skolor och evenemang', body: 'Brandade brädor för program, tävlingar och företagsflottor.' },
  ],
  no: [
    { title: 'SUP-merker', body: 'Lanser din egen serie med trinnvise minimum fra co-branding-serier på 5–10 enheter.' },
    { title: 'Distributører og forhandlere', body: 'Volumkataloger med sjøsikker emballasje og eksportstyring.' },
    { title: 'Detaljhandel og friluftsbedrifter', body: 'Sesongbaserte påfyllingsprogrammer med stabile spesifikasjoner, batch etter batch.' },
    { title: 'Resorts og utleieoperatører', body: 'Flåter for tunge bruk med forsterkninger, reservedeler og standardisert vedlikehold.' },
    { title: 'Klubber, skoler og arrangementer', body: 'Merkede brett for programmer, konkurranser og bedriftsflåter.' },
  ],
  pl: [
    { title: 'Marki SUP', body: 'Wprowadź własną linię z minimalnymi ilościami w przedziałach, już od serii co-branding 5–10 szt.' },
    { title: 'Dystrybutorzy i odsprzedawcy', body: 'Katalogi hurtowe z opakowaniem transportowym na morze i obsługą eksportu.' },
    { title: 'Firmy detaliczne i outdoorowe', body: 'Sezonowe programy uzupełniania zapasów ze stabilnymi specyfikacjami, partia po partii.' },
    { title: 'Ośrodki i wypożyczalnie', body: 'Floty do intensywnej eksploatacji z wzmocnieniami, częściami zamiennymi i ustandaryzowaną konserwacją.' },
    { title: 'Kluby, szkoły i wydarzenia', body: 'Brandowane deski dla programów, zawodów i flot firmowych.' },
  ],
  da: [
    { title: 'SUP-mærker', body: 'Lancer din egen serie med trinstyrede minimumsantal fra co-branding-serier på 5–10 stk.' },
    { title: 'Distributører og forhandlere', body: 'Volumkataloger med sødygtig emballage og eksportstyring.' },
    { title: 'Detailhandel og outdoorvirksomheder', body: 'Sæsonbestemte genbestillingsprogrammer med stabile specifikationer, batch efter batch.' },
    { title: 'Resorter og udlejningsvirksomheder', body: 'Flåder til tungt brug med forstærkninger, reservedele og standardiseret vedligeholdelse.' },
    { title: 'Klubber, skoler og arrangementer', body: 'Mærkede bræt til programmer, konkurrencer og firmaflåter.' },
  ],
  fi: [
    { title: 'SUP-brändit', body: 'Lanseeraa oma tuotelinjasi porrastetuin vähimmäismäärin alkaen 5–10 kpl:n co-branding-sarjasta.' },
    { title: 'Jakelijat ja jälleenmyyjät', body: 'Tukkuvalikoimat merikelpoisella pakkauksella ja vientihallinnalla.' },
    { title: 'Vähittäiskauppa ja outdoor-yritykset', body: 'Kausikohtaiset täydennysohjelmat vakailla spesifikaatioilla, erä erältä.' },
    { title: 'Resortit ja vuokrausoperaattorit', body: 'Raskaan käytön laivueet vahvistuksin, varaosin ja standardoidulla ylläpidolla.' },
    { title: 'Kerhot, koulut ja tapahtumat', body: 'Brändätyt laudat ohjelmille, kilpailuille ja yrityslaivueille.' },
  ],
  ru: [
    { title: 'SUP-бренды', body: 'Запустите собственную линейку с минимальными заказами от 5–10 штук для co-branding.' },
    { title: 'Дистрибьюторы и реселлеры', body: 'Оптовые каталоги с морской упаковкой и управлением экспортом.' },
    { title: 'Розничные компании и outdoor-бренды', body: 'Сезонные программы пополнения запасов со стабильной спецификацией от партии к партии.' },
    { title: 'Курорты и прокатные операторы', body: 'Парки для интенсивной эксплуатации с усилениями, запасными частями и стандартизированным обслуживанием.' },
    { title: 'Клубы, школы и мероприятия', body: 'Брендированные доски для программ, соревнований и корпоративных парков.' },
  ],
  cs: [
    { title: 'Značky SUP', body: 'Spusťte vlastní řadu s odstupňovanými minimálními množstvími od sérií co-branding 5–10 ks.' },
    { title: 'Distributoři a prodejci', body: 'Velkoobchodní katalogy s námořním obalem a správou exportu.' },
    { title: 'Maloobchod a outdoorové firmy', body: 'Sezónní programy doplňování zásob se stabilními specifikacemi, dávku za dávkou.' },
    { title: 'Resorty a pronajímatelé', body: 'Floty pro intenzivní používání se zesíleními, náhradními díly a standardizovanou údržbou.' },
    { title: 'Kluby, školy a akce', body: 'Značkové desky pro programy, závody a firemní floty.' },
  ],
  tr: [
    { title: 'SUP markaları', body: 'Kendi ürün hattınızı, 5–10 adetlik ortak marka üretimlerinden başlayarak kademeli asgari sipariş miktarlarıyla başlatın.' },
    { title: 'Distribütörler ve satıcılar', body: 'Deniz koşullarına dayanıklı ambalaj ve ihracat yönetimiyle hacim katalogları.' },
    { title: 'Perakende ve outdoor şirketleri', body: 'Parti parti sabit özelliklerle sezonluk ikmal programları.' },
    { title: 'Resortlar ve kiralama operatörleri', body: 'Takviyeler, yedek parçalar ve standartlaştırılmış bakımla yoğun kullanıma uygun filolar.' },
    { title: 'Kulüpler, okullar ve etkinlikler', body: 'Programlar, yarışmalar ve kurumsal filolar için markalı tahtalar.' },
  ],
  ro: [
    { title: 'Branduri SUP', body: 'Lansați-vă propria gamă cu cantități minime eșalonate, începând cu serii de co-branding de 5–10 buc.' },
    { title: 'Distribuitori și revânzători', body: 'Cataloage de volum cu ambalaje rezistente la transportul maritim și gestionarea exportului.' },
    { title: 'Retail și companii outdoor', body: 'Programe sezoniere de reaprovizionare cu specificații stabile, lot cu lot.' },
    { title: 'Resorturi și operatori de închiriere', body: 'Flote pentru utilizare intensivă, cu întăriri, piese de schimb și mentenanță standardizată.' },
    { title: 'Cluburi, școli și evenimente', body: 'Plăci de marcă pentru programe, competiții și flote corporative.' },
  ],
  hu: [
    { title: 'SUP márkák', body: 'Indítsa el saját termékcsaládját lépcsőzetes minimumrendelésekkel, már 5–10 db-os co-branding szériáktól.' },
    { title: 'Forgalmazók és viszonteladók', body: 'Nagy volumenű katalógusok tengeri szállításra alkalmas csomagolással és exportkezeléssel.' },
    { title: 'Retail és outdoor cégek', body: 'Szezonális készletfeltöltési programok stabil specifikációkkal, tételenként azonos minőségben.' },
    { title: 'Resortok és bérbeadó üzemeltetők', body: 'Intenzív használatra tervezett flották megerősítésekkel, alkatrészekkel és szabványosított karbantartással.' },
    { title: 'Klubok, iskolák és rendezvények', body: 'Arculatot viselő deszkák programokhoz, versenyekhez és vállalati flottákhoz.' },
  ],
  ja: [
    { title: 'SUPブランド', body: '5–10台からのコーブランディング生産など、段階的な最小数量で自社ラインを立ち上げられます。' },
    { title: 'ディストリビューターとリセラー', body: '船積可能な包装と輸出管理を備えたボリュームカタログ。' },
    { title: 'リテール・アウトドア企業', body: 'ロットごとに安定した仕様の季節補充プログラム。' },
    { title: 'リゾートとレンタル事業者', body: '補強、スペアパーツ、標準化されたメンテナンスを備えた高耐久フリート。' },
    { title: 'クラブ、スクール、イベント', body: 'プログラム、競技会、企業フリート向けのブランド入りボード。' },
  ],
  ko: [
    { title: 'SUP 브랜드', body: '5–10대 규모의 공동 브랜딩 생산부터 단계별 최소 수량으로 자체 라인을 론칭하세요.' },
    { title: '유통사 및 리셀러', body: '해상 운송용 포장과 수출 관리를 갖춘 볼륨 카탈로그.' },
    { title: '리테일 및 아웃도어 기업', body: '생산 회차마다 안정적인 사양을 유지하는 시즌 재고 보충 프로그램.' },
    { title: '리조트 및 렌탈 사업자', body: '보강, 예비 부품, 표준화된 유지관리를 갖춘 고내구 함대.' },
    { title: '클럽, 학교, 이벤트', body: '프로그램, 대회, 기업 함대를 위한 브랜드 보드.' },
  ],
  id: [
    { title: 'Merek SUP', body: 'Luncurkan lini Anda sendiri dengan minimum berjenjang mulai dari produksi co-branding 5–10 unit.' },
    { title: 'Distributor dan reseller', body: 'Katalog volume dengan pengemasan layak laut dan pengelolaan ekspor.' },
    { title: 'Perusahaan retail dan outdoor', body: 'Program replenishment musiman dengan spesifikasi yang stabil dari batch ke batch.' },
    { title: 'Resor dan operator sewa', body: 'Armada pemakaian berat dengan reinforcement, suku cadang, dan perawatan terstandarisasi.' },
    { title: 'Klub, sekolah, dan acara', body: 'Papan bermerek untuk program, kompetisi, dan armada perusahaan.' },
  ],
  th: [
    { title: 'แบรนด์ SUP', body: 'เปิดตัวไลน์ของคุณเองด้วยจำนวนขั้นต่ำแบบขั้นบันได เริ่มจากการผลิตโค-แบรนดิ้ง 5–10 ลำ' },
    { title: 'ตัวแทนจำหน่ายและผู้ค้าต่อ', body: 'แคตตาล็อกปริมาณมากพร้อมบรรจุภัณฑ์ขนส่งทางทะเลและการบริหารการส่งออก' },
    { title: 'บริษัทค้าปลีกและกิจกรรมกลางแจ้ง', body: 'โปรแกรมเติมสต็อกตามฤดูกาลที่รักษาสเปกให้คงที่ทุกล็อตการผลิต' },
    { title: 'รีสอร์ทและผู้ประกอบการให้เช่า', body: 'กองเรือทนการใช้งานหนักพร้อมการเสริมแรง อะไหล่ และการบำรุงรักษาตามมาตรฐาน' },
    { title: 'คลับ โรงเรียน และอีเวนต์', body: 'บอร์ดในชื่อแบรนด์สำหรับโปรแกรม การแข่งขัน และกองเรือองค์กร' },
  ],
  tl: [
    { title: 'Mga SUP brand', body: 'Ilunsad ang sarili mong linya na may mga tiered na minimum simula sa 5–10-unit na co-branding run.' },
    { title: 'Mga distributor at reseller', body: 'Mga volume catalog na may seaworthy na packaging at export management.' },
    { title: 'Mga retail at outdoor na kumpanya', body: 'Mga seasonal replenishment program na may stable na specs kada production run.' },
    { title: 'Mga resort at rental operator', body: 'Mga high-duty na fleet na may reinforcement, mga spare at standardized na maintenance.' },
    { title: 'Mga club, paaralan at event', body: 'Mga branded na board para sa mga programa, kompetisyon at corporate fleet.' },
  ],
  el: [
    { title: 'Επωνυμίες SUP', body: 'Ξεκινήστε τη δική σας σειρά με κλιμακωτές ελάχιστες ποσότητες, από παραγωγές co-branding των 5–10 μονάδων.' },
    { title: 'Διανομείς και μεταπωλητές', body: 'Κατάλογοι μεγάλων όγκων με συσκευασία κατάλληλη για θαλάσσια μεταφορά και διαχείριση εξαγωγών.' },
    { title: 'Εταιρείες λιανικής και outdoor', body: 'Εποχιακά προγράμματα αναπλήρωσης αποθέματος με σταθερές προδιαγραφές από παραγωγή σε παραγωγή.' },
    { title: 'Θέρετρα και επιχειρήσεις ενοικίασης', body: 'Στόλοι υψηλής αντοχής με ενισχύσεις, ανταλλακτικά και τυποποιημένη συντήρηση.' },
    { title: 'Σύλλογοι, σχολεία και εκδηλώσεις', body: 'Σανίδια με την επωνυμία σας για προγράμματα, αγώνες και εταιρικούς στόλους.' },
  ],
  hr: [
    { title: 'SUP brendovi', body: 'Lansirajte vlastitu liniju sa stupnjevitim minimalnim količinama, već od co-branding serija od 5–10 komada.' },
    { title: 'Distributeri i preprodavači', body: 'Katalozi za velike količine s transportnim pakiranjem pogodnim za pomorski prijevoz i upravljanjem izvozom.' },
    { title: 'Maloprodaja i outdoor tvrtke', body: 'Sezonski programi dopune zaliha sa stabilnim specifikacijama od serije do serije.' },
    { title: 'Odmarališta i iznajmljivači', body: 'Flote za intenzivnu uporabu s ojačanjima, rezervnim dijelovima i standardiziranim održavanjem.' },
    { title: 'Klubovi, škole i događaji', body: 'Daske s vašim brendom za programe, natjecanja i korporativne flote.' },
  ],
  sk: [
    { title: 'Značky SUP', body: 'Spustite vlastnú líniu so stupňovitými minimami už od co-branding sérií 5–10 ks.' },
    { title: 'Distribútori a predajcovia', body: 'Objemové katalógy s prepravným balením vhodným na námornú prepravu a so správou exportu.' },
    { title: 'Maloobchodné a outdoorové spoločnosti', body: 'Sezónne programy doplňovania zásob so stabilnými špecifikáciami od série k sérii.' },
    { title: 'Rezorty a prevádzkovatelia prenájmu', body: 'Flotily pre náročné používanie so zosilneniami, náhradnými dielmi a štandardizovanou údržbou.' },
    { title: 'Kluby, školy a podujatia', body: 'Dosky s vašou značkou pre programy, súťaže a firemné flotily.' },
  ],
  bg: [
    { title: 'SUP марки', body: 'Стартирайте собствена продуктова линия с степени на минимални количества, започвайки от co-branding серии от 5–10 бр.' },
    { title: 'Дистрибутори и търговци', body: 'Каталози за големи обеми с опаковка, пригодена за морски превоз, и управление на експорта.' },
    { title: 'Търговски обекти и аутдор компании', body: 'Сезонни програми за допълване на наличностите със стабилни спецификации от серия към серия.' },
    { title: 'Курорти и оператори за наемане', body: 'Флотилии за интензивна употреба с подсилвания, резервни части и стандартизирана поддръжка.' },
    { title: 'Клубове, училища и събития', body: 'Дъски с ваша марка за програми, състезания и корпоративни флотилии.' },
  ],
  sl: [
    { title: 'Blagovne znamke SUP', body: 'Zaženite svojo lastno linijo s stopnjevanimi minimalnimi količinami že od co-branding serij 5–10 kosov.' },
    { title: 'Distributerji in preprodajalci', body: 'Katalogi za velike količine z embalažo, primerno za pomorski prevoz, in z upravljanjem izvoza do strank po vsem svetu.' },
    { title: 'Trgovina na drobno in outdoor podjetja', body: 'Sezonski programi dopolnjevanja zalog s stabilnimi specifikacijami iz serije v serijo.' },
    { title: 'Resorti in ponudniki najema', body: 'Flote za intenzivno uporabo z ojačitvami, rezervnimi deli in standardiziranim vzdrževanjem.' },
    { title: 'Klubi, šole in prireditve', body: 'Deske z vašo znamko za programe, tekmovanja in korporativne flote.' },
  ],
  sr: [
    { title: 'SUP брендови', body: 'Покрените сопствену линију са степеновитим минималним количинама већ од co-branding серија од 5–10 комада.' },
    { title: 'Дистрибутери и препродавци', body: 'Каталози за велике количине са паковањем отпорним на поморски превоз и управљањем извоза.' },
    { title: 'Продаја на мало и компаније на отвореном', body: 'Сезонски програми допуњавања залиха са стабилним спецификацијама од серије до серије.' },
    { title: 'Одмаралишта и оператори изнајмљивања', body: 'Флоте за тешку употребу са ојачањима, резервним деловима и стандардизованим одржавањем.' },
    { title: 'Клубови, школе и догађаји', body: 'Даске са вашим брендом за програме, такмичења и корпоративне флоте.' },
  ],
  he: [
    { title: 'מותגי SUP', body: 'השיקו קו משלכם עם כמויות מינימליות מדורגות, החל מסדרות מיתוג משותף של 5–10 יחידות.' },
    { title: 'מפיצים ומשווקים', body: 'קטלוגים בכמויות גדולות עם אריזה עמידה לתנאי ים וניהול ייצוא.' },
    { title: 'חברות קמעונאות ואאוטדור', body: 'תוכניות חידוש מלאי עונתיות עם מפרט יציב מסדרה לסדרה.' },
    { title: 'אתרי נופש ומפעילי השכרה', body: 'ציים לשימוש אינטנסיבי עם חיזוקים, חלקי חילוף ותחזוקה מתוקננת.' },
    { title: 'מועדונים, בתי ספר ואירועים', body: 'לוחות ממותגים לתוכניות, תחרויות וציים תאגידיים.' },
  ],
  ms: [
    { title: 'Jenama SUP', body: 'Lancarkan lini anda sendiri dengan minimum berperingkat bermula daripada pengeluaran penjenamaan bersama 5–10 unit.' },
    { title: 'Pengedar dan penjual semula', body: 'Katalog volum dengan pembungkusan kalis laut dan pengurusan eksport.' },
    { title: 'Syarikat runcit dan luar rumah', body: 'Program penambahan stok bermusim dengan spesifikasi stabil, pengeluaran demi pengeluaran.' },
    { title: 'Resort dan pengendali sewaan', body: 'Armada tugas berat dengan pengukuhan, alat ganti dan penyenggaraan yang distandarkan.' },
    { title: 'Kelab, sekolah dan acara', body: 'Papan berjenama untuk program, pertandingan dan armada korporat.' },
  ],
  lt: [
    { title: 'SUP prekės ženklai', body: 'Paleiskite savo produktų liniją su pakopiniais minimaliais kiekiais jau nuo 5–10 vnt. bendro ženklinimo gamybos.' },
    { title: 'Platintojai ir pakartotiniai pardavėjai', body: 'Didelės apimties katalogai su jūrų transportui tinkamu pakavimu ir eksporto valdymu.' },
    { title: 'Mažmeninės prekybos ir lauko laisvalaikio įmonės', body: 'Sezoninio atsargų papildymo programos su stabiliomis specifikacijomis iš partijos į partiją.' },
    { title: 'Kurortai ir nuomos operatoriai', body: 'Intensyvaus naudojimo flotilės su sutvirtinimais, atsarginėmis dalimis ir standartizuota priežiūra.' },
    { title: 'Klubai, mokyklos ir renginiai', body: 'Lentos su jūsų prekės ženklu programoms, varžyboms ir įmonių flotilėms.' },
  ],
  lv: [
    { title: 'SUP zīmoli', body: 'Palaidiet savu produktu līniju ar pakāpeniskiem minimālajiem daudzumiem jau no 5–10 gab. kopīgās zīmoldarības partijām.' },
    { title: 'Izplatītāji un tālākpārdevēji', body: 'Apjoma katalogi ar jūras pārvadājumiem piemērotu iepakojumu un eksporta pārvaldību.' },
    { title: 'Mazumtirdzniecības un āraaktivitāšu uzņēmumi', body: 'Sezonālas krājumu papildināšanas programmas ar stabilām specifikācijām no partijas uz partiju.' },
    { title: 'Kūorti un nomas operatori', body: 'Augstas slodzes flotes ar pastiprinājumiem, rezerves daļām un standartizētu apkopi.' },
    { title: 'Klubi, skolas un pasākumi', body: 'Dēļi ar jūsu zīmolu programmām, sacensībām un uzņēmumu flotēm.' },
  ],
  et: [
    { title: 'SUP-brändid', body: 'Käivita oma tootesari astmeliste minimaalkogustega alates 5–10-tk kaasbrändimise partiidest.' },
    { title: 'Levitajad ja edasimüüjad', body: 'Mahukataloogid merekindla pakendi ja ekspordihaldusega.' },
    { title: 'Jaemüügi ja välistegevuse ettevõtted', body: 'Hooajalised täiendamisprogrammid stabiilsete spetsifikatsioonidega partii haaval.' },
    { title: 'Kuurordid ja rendioperaatorid', body: 'Kõrge koormusega laevastikud tugevduste, varuosade ja standardiseeritud hooldusega.' },
    { title: 'Klubid, koolid ja üritused', body: 'Bränditud laudu programmidele, võistlustele ja ettevõtete laevastikele.' },
  ],
}

export const HUB_PAGE_ENTRIES: Record<string, { url: string; title: string; excerpt: string }[]> = {
  en: [
    { url: '/', title: 'iSupfactory — Inflatable SUP OEM & ODM Manufacturing', excerpt: 'Qingdao SUP OEM/ODM factory: product development, custom manufacturing, private label and quality control for paddle board brands.' },
    { url: '/products', title: 'Inflatable SUP Products', excerpt: 'Premium inflatable SUP boards: 11 ft series boards, fishing SUP, mini SUP, giant team boards and more — built for OEM/ODM customization.' },
    { url: '/solutions', title: 'Solutions', excerpt: 'OEM/ODM SUP manufacturing programs: custom SUP development, private label, resort and club fleets, rental operators and retail partners.' },
    { url: '/projects', title: '', excerpt: '' },
    { url: '/knowledge', title: '', excerpt: '' },
    { url: '/gallery', title: 'Gallery', excerpt: 'iSupfactory factory and product gallery: workshops, quality labs, fabric testing and SUP boards in production.' },
  ],
  es: [
    { url: '/es', title: 'iSupfactory — Fabricación OEM y ODM de SUP hinchables', excerpt: 'Fábrica OEM/ODM de SUP hinchables en Qingdao: desarrollo de producto, producción a medida, marca privada y control de calidad.' },
    { url: '/es/products', title: 'Productos de SUP hinchables', excerpt: 'Tablas de SUP hinchables premium: series de 11 ft, SUP de pesca, mini SUP, tablas gigantes para equipo y más — fabricación OEM/ODM a medida.' },
    { url: '/es/solutions', title: 'Soluciones', excerpt: 'Programas de fabricación OEM/ODM de SUP: desarrollo de SUP a medida, marca privada, flotas de resorts y clubes, alquiler y minoristas.' },
    { url: '/es/projects', title: '', excerpt: '' },
    { url: '/es/knowledge', title: '', excerpt: '' },
    { url: '/es/gallery', title: 'Galería', excerpt: 'Fábrica y galería de productos iSupfactory: talleres, laboratorios de calidad, ensayos de tejido y tablas de SUP en producción.' },
  ],
  fr: [
    { url: '/fr', title: 'iSupfactory — Fabrication OEM et ODM de SUP gonflables', excerpt: 'Usine OEM/ODM de SUP gonflables à Qingdao : développement de produit, fabrication sur mesure, marque privée et contrôle qualité.' },
    { url: '/fr/products', title: 'Produits de SUP gonflables', excerpt: 'SUP gonflables premium : séries 11 ft, SUP de pêche, mini SUP, planches géantes pour équipes et plus encore — une fabrication OEM/ODM sur mesure.' },
    { url: '/fr/solutions', title: 'Solutions', excerpt: 'Programmes de fabrication OEM/ODM de SUP : développement de SUP sur mesure, marque privée, flottes de resorts et de clubs, location et partenaires retail.' },
    { url: '/fr/projects', title: '', excerpt: '' },
    { url: '/fr/knowledge', title: '', excerpt: '' },
    { url: '/fr/gallery', title: 'Galerie', excerpt: 'Usine et galerie de produits iSupfactory : ateliers, laboratoires qualité, tests de tissu et planches de SUP en production.' },
  ],
  de: [
    { url: '/de', title: 'iSupfactory — OEM- und ODM-Herstellung von aufblasbaren SUPs', excerpt: 'OEM/ODM-Fabrik für aufblasbare SUPs in Qingdao: Produktentwicklung, Fertigung nach Maß, Private Label und Qualitätskontrolle.' },
    { url: '/de/products', title: 'Aufblasbare SUP-Boards', excerpt: 'Premium-Aufblas-SUPs: 11-ft-Serien, Fishing-SUP, Mini-SUP, riesige Team-Boards und mehr — maßgeschneiderte OEM/ODM-Fertigung.' },
    { url: '/de/solutions', title: 'Lösungen', excerpt: 'OEM/ODM-SUP-Fertigungsprogramme: SUP-Entwicklung nach Maß, Private Label, Flotten für Resorts und Clubs, Vermietung und Einzelhandelspartner.' },
    { url: '/de/projects', title: '', excerpt: '' },
    { url: '/de/knowledge', title: '', excerpt: '' },
    { url: '/de/gallery', title: 'Galerie', excerpt: 'iSupfactory-Werks- und Produktgalerie: Werkstätten, Qualitätslabore, Stofftests und SUP-Boards in Produktion.' },
  ],
  it: [
    { url: '/it', title: 'iSupfactory — Produzione OEM e ODM di SUP gonfiabili', excerpt: 'Fabbrica OEM/ODM di SUP gonfiabili a Qingdao: sviluppo prodotto, produzione su misura, private label e controllo qualità.' },
    { url: '/it/products', title: 'Prodotti SUP gonfiabili', excerpt: 'SUP gonfiabili premium: serie da 11 ft, SUP da pesca, mini SUP, tavole giganti per squadre e altro — produzione OEM/ODM su misura.' },
    { url: '/it/solutions', title: 'Soluzioni', excerpt: 'Programmi di produzione OEM/ODM di SUP: sviluppo SUP su misura, private label, flotte per resort e club, noleggio e partner retail.' },
    { url: '/it/projects', title: '', excerpt: '' },
    { url: '/it/knowledge', title: '', excerpt: '' },
    { url: '/it/gallery', title: 'Galleria', excerpt: 'Fabbrica e galleria prodotti iSupfactory: officine, laboratori di qualità, test dei tessuti e tavole SUP in produzione.' },
  ],
  pt: [
    { url: '/pt', title: 'iSupfactory — Produção OEM e ODM de SUP insufláveis', excerpt: 'Fábrica OEM/ODM de SUP insufláveis em Qingdao: desenvolvimento de produto, produção à medida, marca própria e controlo de qualidade.' },
    { url: '/pt/products', title: 'Produtos de SUP insufláveis', excerpt: 'SUP insufláveis premium: séries de 11 ft, SUP de pesca, mini SUP, pranchas gigantes para equipas e mais — produção OEM/ODM à medida.' },
    { url: '/pt/solutions', title: 'Soluções', excerpt: 'Programas de produção OEM/ODM de SUP: desenvolvimento de SUP à medida, marca própria, frotas para resorts e clubes, aluguer e parceiros de retalho.' },
    { url: '/pt/projects', title: '', excerpt: '' },
    { url: '/pt/knowledge', title: '', excerpt: '' },
    { url: '/pt/gallery', title: 'Galeria', excerpt: 'Fábrica e galeria de produtos iSupfactory: oficinas, laboratórios de qualidade, testes de tecidos e pranchas de SUP em produção.' },
  ],
  nl: [
    { url: '/nl', title: 'iSupfactory — OEM- en ODM-productie van opblaasbare SUPs', excerpt: 'OEM/ODM-fabriek voor opblaasbare SUPs in Qingdao: productontwikkeling, productie op maat, privaat label en kwaliteitscontrole.' },
    { url: '/nl/products', title: 'Opblaasbare SUP-producten', excerpt: 'Premium opblaasbare SUP-planken: 11 ft series, vis-SUP, mini SUP, gigantische teamborden en meer — voor OEM/ODM-productie op maat.' },
    { url: '/nl/solutions', title: 'Oplossingen', excerpt: 'OEM/ODM-productieprogramma\'s voor SUP: SUP-ontwikkeling op maat, privaat label, vloten voor resorts en clubs, verhuur en retailpartners.' },
    { url: '/nl/projects', title: '', excerpt: '' },
    { url: '/nl/knowledge', title: '', excerpt: '' },
    { url: '/nl/gallery', title: 'Galerij', excerpt: 'Fabriek en productgalerij van iSupfactory: werkplaatsen, kwaliteitslaboratoria, stofproeven en SUP-planken in productie.' },
  ],
  sv: [
    { url: '/sv', title: 'iSupfactory — Tillverkning av uppblåsbara SUPar (OEM & ODM)', excerpt: 'OEM/ODM-fabrik för uppblåsbara SUPar i Qingdao: produktutveckling, skräddarsydd tillverkning, privat etikett och kvalitetskontroll för SUP-varumärken.' },
    { url: '/sv/products', title: 'Uppblåsbara SUP-produkter', excerpt: 'Premium-uppblåsbara SUP-brädor: 11 ft-seriebrädor, fiskesupboard, minisup, gigantiska teambrädor och mer — byggda för OEM/ODM-anpassning.' },
    { url: '/sv/solutions', title: 'Lösningar', excerpt: 'OEM/ODM-tillverkningsprogram för SUP: skräddarsydd SUP-utveckling, privat etikett, flottor för resorter och klubbar, uthyrning och återförsäljare.' },
    { url: '/sv/projects', title: '', excerpt: '' },
    { url: '/sv/knowledge', title: '', excerpt: '' },
    { url: '/sv/gallery', title: 'Galleri', excerpt: 'iSupfactorys fabriks- och produktgalleri: verkstäder, kvalitetslaboratorier, tygprovningar och SUP-brädor i produktion.' },
  ],
  no: [
    { url: '/no', title: 'iSupfactory — OEM- og ODM-produksjon av oppblåsbare SUP-brett', excerpt: 'OEM/ODM-fabrikk for oppblåsbare SUP-brett i Qingdao: produktutvikling, skreddersydd produksjon, private label og kvalitetskontroll for SUP-merker.' },
    { url: '/no/products', title: 'Oppblåsbare SUP-produkter', excerpt: 'Premium oppblåsbare SUP-brett: 11 ft-serien, fiske-SUP, mini-SUP, gigantiske lagebrett og mer — bygget for OEM/ODM-tilpasning.' },
    { url: '/no/solutions', title: 'Løsninger', excerpt: 'OEM/ODM-produksjonsprogrammer for SUP: skreddersydd SUP-utvikling, private label, flåter for resorts og klubber, utleie og detaljhandelspartnere.' },
    { url: '/no/projects', title: '', excerpt: '' },
    { url: '/no/knowledge', title: '', excerpt: '' },
    { url: '/no/gallery', title: 'Galleri', excerpt: 'Fabrikk- og produktgalleri fra iSupfactory: verksteder, kvalitetslaboratorier, stoffprøvinger og SUP-brett i produksjon.' },
  ],
  pl: [
    { url: '/pl', title: 'iSupfactory — produkcja OEM i ODM nadmuchiwanych desek SUP', excerpt: 'Fabryka OEM/ODM nadmuchiwanych desek SUP w Qingdao: rozwój produktów, produkcja na zamówienie, marka własna i kontrola jakości.' },
    { url: '/pl/products', title: 'Produkty: nadmuchiwane deski SUP', excerpt: 'Nadmuchiwane deski SUP klasy premium: serie 11 ft, SUP do wędkowania, mini SUP, gigantyczne deski drużynowe i więcej — wykonane pod personalizację OEM/ODM.' },
    { url: '/pl/solutions', title: 'Rozwiązania', excerpt: 'Programy produkcji OEM/ODM desek SUP: rozwój desek na zamówienie, marka własna, floty dla ośrodków i klubów, wypożyczalnie i partnerzy detaliczni.' },
    { url: '/pl/projects', title: '', excerpt: '' },
    { url: '/pl/knowledge', title: '', excerpt: '' },
    { url: '/pl/gallery', title: 'Galeria', excerpt: 'Galeria fabryki i produktów iSupfactory: hale, laboratoria jakości, testy tkanin i deski SUP w produkcji.' },
  ],
  da: [
    { url: '/da', title: 'iSupfactory — OEM- og ODM-produktion af oppustelige SUP-bræt', excerpt: 'OEM/ODM-fabrik for oppustelige SUP-bræt i Qingdao: produktudvikling, specialfremstillet produktion, privat mærke og kvalitetskontrol.' },
    { url: '/da/products', title: 'Oppustelige SUP-produkter', excerpt: 'Premium oppustelige SUP-bræt: 11 ft-serien, fiske-SUP, mini-SUP, kæmpe teambræt og mere — bygget til OEM/ODM-tilpasning.' },
    { url: '/da/solutions', title: 'Løsninger', excerpt: 'OEM/ODM-produktionsprogrammer for SUP: specialudvikling af SUP-bræt, privat mærke, flåder til resorter og klubber, udlejning og detailhandelspartnere.' },
    { url: '/da/projects', title: '', excerpt: '' },
    { url: '/da/knowledge', title: '', excerpt: '' },
    { url: '/da/gallery', title: 'Galleri', excerpt: 'Fabriks- og produktgalleri fra iSupfactory: værksteder, kvalitetslaboratorier, stofprøvninger og SUP-bræt i produktion.' },
  ],
  fi: [
    { url: '/fi', title: 'iSupfactory — puhallettavien SUP-lautojen OEM- ja ODM-tuotanto', excerpt: 'Puhallettavien SUP-lautojen OEM/ODM-tehdas Qingdaossa: tuotekehitys, räätälöity tuotanto, oma brändi ja laadunvalvonta.' },
    { url: '/fi/products', title: 'Puhallettavat SUP-tuotteet', excerpt: 'Laadukkaat puhallettavat SUP-laudat: 11 ft -sarja, kalastus-SUP, minisup, jättilautajoukkueet ja muuta — valmistettu OEM/ODM-räätälöintiä varten.' },
    { url: '/fi/solutions', title: 'Ratkaisut', excerpt: 'SUP:n OEM/ODM-tuotantoohjelmat: räätälöity SUP-kehitys, oma brändi, resorttien ja kerhojen laivueet, vuokraus sekä vähittäiskauppakumppanit.' },
    { url: '/fi/projects', title: '', excerpt: '' },
    { url: '/fi/knowledge', title: '', excerpt: '' },
    { url: '/fi/gallery', title: 'Galleria', excerpt: 'iSupfactoryn tehdas- ja tuotegalleria: työpajat, laatulaboratoriot, kangaslaboratoriot ja SUP-laudat tuotannossa.' },
  ],
  ru: [
    { url: '/ru', title: 'iSupfactory — OEM- и ODM-производство надувных SUP-досок', excerpt: 'OEM/ODM-фабрика надувных SUP-досок в Циндао: разработка продукта, индивидуальное производство, собственная марка и контроль качества.' },
    { url: '/ru/products', title: 'Продукция: надувные SUP-доски', excerpt: 'Премиальные надувные SUP-доски: серии 11 ft, рыболовная SUP, mini SUP, гигантские командные доски и другое — изготовление по индивидуальному заказу OEM/ODM.' },
    { url: '/ru/solutions', title: 'Решения', excerpt: 'Программы OEM/ODM-производства SUP: индивидуальная разработка SUP, собственная марка, парки для курортов и клубов, прокат и розничные партнёры.' },
    { url: '/ru/projects', title: '', excerpt: '' },
    { url: '/ru/knowledge', title: '', excerpt: '' },
    { url: '/ru/gallery', title: 'Галерея', excerpt: 'Галерея фабрики и продукции iSupfactory: цеха, лаборатории качества, испытания тканей и SUP-доски в производстве.' },
  ],
  cs: [
    { url: '/cs', title: 'iSupfactory — OEM a ODM výroba nafukovacích SUP desek', excerpt: 'Továrna OEM/ODM nafukovacích SUP desek v Čching-tunu: vývoj produktu, výroba na míru, vlastní značka a kontrola kvality.' },
    { url: '/cs/products', title: 'Produkty: nafukovací SUP desky', excerpt: 'Prémiové nafukovací SUP desky: série 11 ft, rybářská SUP, mini SUP, obří týmové desky a další — výroba na míru v režimu OEM/ODM.' },
    { url: '/cs/solutions', title: 'Řešení', excerpt: 'Programy OEM/ODM výroby SUP: vývoj SUP na míru, vlastní značka, floty pro resorty a kluby, pronájem a maloobchodní partneři.' },
    { url: '/cs/projects', title: '', excerpt: '' },
    { url: '/cs/knowledge', title: '', excerpt: '' },
    { url: '/cs/gallery', title: 'Galerie', excerpt: 'Galerie továrny a produktů iSupfactory: dílny, laboratoře kvality, zkoušky tkanin a SUP desky ve výrobě.' },
  ],
  tr: [
    { url: '/tr', title: 'iSupfactory — Şişirilebilir SUP Üretimi (OEM ve ODM)', excerpt: 'Qingdao merkezinde şişirilebilir SUP tahtaları için OEM/ODM fabrikası: ürün geliştirme, özel üretim, özel marka ve kalite kontrolü.' },
    { url: '/tr/products', title: 'Ürünler: şişirilebilir SUP tahtaları', excerpt: 'Premium şişirilebilir SUP tahtaları: 11 ft seriler, balıkçılık SUP, mini SUP, dev takım tahtaları ve daha fazlası — OEM/ODM uyarlamasına hazır.' },
    { url: '/tr/solutions', title: 'Çözümler', excerpt: 'OEM/ODM SUP üretim programları: özel SUP geliştirme, özel marka, resort ve kulüp filoları, kiralama operatörleri ve perakende iş ortakları.' },
    { url: '/tr/projects', title: '', excerpt: '' },
    { url: '/tr/knowledge', title: '', excerpt: '' },
    { url: '/tr/gallery', title: 'Galeri', excerpt: 'iSupfactory fabrika ve ürün galerisi: atölyeler, kalite laboratuvarları, kumaş testleri ve üretimdeki SUP tahtaları.' },
  ],
  ro: [
    { url: '/ro', title: 'iSupfactory — Producție OEM și ODM de plăci SUP gonflabile', excerpt: 'Fabrică OEM/ODM de plăci SUP gonflabile în Qingdao: dezvoltare de produs, producție la comandă, marcă proprie și control al calității.' },
    { url: '/ro/products', title: 'Produse: plăci SUP gonflabile', excerpt: 'Plăci SUP gonflabile premium: seria 11 ft, SUP pentru pescuit, mini SUP, plăci gigante de echipă și multe altele — realizate pentru personalizare OEM/ODM.' },
    { url: '/ro/solutions', title: 'Soluții', excerpt: 'Programe de producție OEM/ODM de SUP: dezvoltare SUP la comandă, marcă proprie, flote pentru resorturi și cluburi, operatori de închiriere și parteneri de retail.' },
    { url: '/ro/projects', title: '', excerpt: '' },
    { url: '/ro/knowledge', title: '', excerpt: '' },
    { url: '/ro/gallery', title: 'Galerie', excerpt: 'Galeria fabricii și a produselor iSupfactory: ateliere, laboratoare de calitate, teste de materiale și plăci SUP în producție.' },
  ],
  hu: [
    { url: '/hu', title: 'iSupfactory — Felfújható SUP deszkák OEM és ODM gyártása', excerpt: 'Felfújható SUP deszkák OEM/ODM-gyártója Qingdaoban: termékfejlesztés, egyedi gyártás, saját márka és minőségbiztosítás.' },
    { url: '/hu/products', title: 'Termékek: felfújható SUP deszkák', excerpt: 'Prémium felfújható SUP deszkák: 11 ft sorozat, horgász SUP, mini SUP, óriás csapatdeszkák és még sok más — OEM/ODM testreszabásra készítve.' },
    { url: '/hu/solutions', title: 'Megoldások', excerpt: 'OEM/ODM SUP-gyártási programok: egyedi SUP-fejlesztés, saját márka, resortokhoz és klubokhoz való flották, bérbeadó üzemeltetők és retail partnerek.' },
    { url: '/hu/projects', title: '', excerpt: '' },
    { url: '/hu/knowledge', title: '', excerpt: '' },
    { url: '/hu/gallery', title: 'Galéria', excerpt: 'Az iSupfactory gyárának és termékeinek galériája: műhelyek, minőségi laboratóriumok, szövetvizsgálatok és gyártásban lévő SUP deszkák.' },
  ],
  ja: [
    { url: '/ja', title: 'iSupfactory — インフレータブルSUPのOEM・ODM製造', excerpt: '青島のSUP OEM/ODM工場: パドルボードブランド向けの製品開発、カスタム製造、プライベートラベル、品質管理。' },
    { url: '/ja/products', title: 'インフレータブルSUP製品', excerpt: 'プレミアムインフレータブルSUPボード: 11 ftシリーズ、フィッシングSUP、ミニSUP、巨大チームボードなど — OEM/ODMカスタマイズに対応。' },
    { url: '/ja/solutions', title: 'ソリューション', excerpt: 'OEM/ODM SUP製造プログラム: カスタムSUP開発、プライベートラベル、リゾート・クラブフリート、レンタル事業者、リテールパートナー。' },
    { url: '/ja/projects', title: '', excerpt: '' },
    { url: '/ja/knowledge', title: '', excerpt: '' },
    { url: '/ja/gallery', title: 'ギャラリー', excerpt: 'iSupfactoryの工場・製品ギャラリー: 作業場、品質ラボ、生地試験、生産中のSUPボード。' },
  ],
  ko: [
    { url: '/ko', title: 'iSupfactory — 인플래터블 SUP OEM·ODM 제조', excerpt: '칭다오의 SUP OEM/ODM 공장: 패들보드 브랜드를 위한 제품 개발, 커스텀 제조, 프라이빗 레이블, 품질 관리.' },
    { url: '/ko/products', title: '인플래터블 SUP 제품', excerpt: '프리미엄 인플래터블 SUP 보드: 11 ft 시리즈, 피싱 SUP, 미니 SUP, 대형 팀 보드 등 — OEM/ODM 커스터마이징 지원.' },
    { url: '/ko/solutions', title: '솔루션', excerpt: 'OEM/ODM SUP 제조 프로그램: 커스텀 SUP 개발, 프라이빗 레이블, 리조트·클럽 함대, 렌탈 사업자, 리테일 파트너.' },
    { url: '/ko/projects', title: '', excerpt: '' },
    { url: '/ko/knowledge', title: '', excerpt: '' },
    { url: '/ko/gallery', title: '갤러리', excerpt: 'iSupfactory 공장 및 제품 갤러리: 작업장, 품질 랩, 원단 시험, 생산 중인 SUP 보드.' },
  ],
  id: [
    { url: '/id', title: 'iSupfactory — Manufaktur OEM & ODM SUP Tiup', excerpt: 'Pabrik OEM/ODM SUP tiup di Qingdao: pengembangan produk, manufaktur kustom, private label, dan kontrol kualitas untuk merek papan paddle.' },
    { url: '/id/products', title: 'Produk SUP Tiup', excerpt: 'Papan SUP tiup premium: papan seri 11 ft, SUP fishing, mini SUP, papan tim raksasa, dan lainnya — dibangun untuk kustomisasi OEM/ODM.' },
    { url: '/id/solutions', title: 'Solusi', excerpt: 'Program manufaktur OEM/ODM SUP: pengembangan SUP kustom, private label, armada resor dan klub, operator sewa, serta mitra retail.' },
    { url: '/id/projects', title: '', excerpt: '' },
    { url: '/id/knowledge', title: '', excerpt: '' },
    { url: '/id/gallery', title: 'Galeri', excerpt: 'Galeri pabrik dan produk iSupfactory: workshop, lab kualitas, pengujian kain, dan papan SUP dalam produksi.' },
  ],
  th: [
    { url: '/th', title: 'iSupfactory — การผลิต OEM และ ODM บอร์ด SUP เปิดปีก', excerpt: 'โรงงาน OEM/ODM SUP เปิดปีกในชิงเต่า: การพัฒนาผลิตภัณฑ์ การผลิตพิเศษ ไพรเวตเลเบล และการควบคุมคุณภาพสำหรับแบรนด์บอร์ดพาเดิล' },
    { url: '/th/products', title: 'ผลิตภัณฑ์ SUP เปิดปีก', excerpt: 'บอร์ด SUP เปิดปีกระดับพรีเมียม: ซีรีส์ 11 ฟุต SUP ตกปลา มินิ SUP บอร์ดทีมขนาดใหญ่ และอื่น ๆ — รองรับการปรับแต่ง OEM/ODM' },
    { url: '/th/solutions', title: 'โซลูชัน', excerpt: 'โปรแกรมการผลิต OEM/ODM SUP: การพัฒนา SUP พิเศษ ไพรเวตเลเบล กองเรือรีสอร์ทและคลับ ผู้ประกอบการให้เช่า และพาร์ตเนอร์ค้าปลีก' },
    { url: '/th/projects', title: '', excerpt: '' },
    { url: '/th/knowledge', title: '', excerpt: '' },
    { url: '/th/gallery', title: 'แกลเลอรี', excerpt: 'แกลเลอรีโรงงานและผลิตภัณฑ์ iSupfactory: โรงผลิต ห้องแล็บคุณภาพ การทดสอบผ้า และบอร์ด SUP ที่อยู่ระหว่างการผลิต' },
  ],
  tl: [
    { url: '/tl', title: 'iSupfactory — Paggawa ng Inflatable SUP na OEM at ODM', excerpt: 'SUP OEM/ODM factory sa Qingdao: product development, custom manufacturing, private label at quality control para sa mga paddle board brand.' },
    { url: '/tl/products', title: 'Mga Produkto ng Inflatable SUP', excerpt: 'Mga premium na inflatable SUP board: mga board ng 11 ft series, fishing SUP, mini SUP, malalaking team board at higit pa — ginawa para sa OEM/ODM customization.' },
    { url: '/tl/solutions', title: 'Mga Solusyon', excerpt: 'Mga programang OEM/ODM SUP manufacturing: custom SUP development, private label, mga fleet ng resort at club, mga rental operator at retail partner.' },
    { url: '/tl/projects', title: '', excerpt: '' },
    { url: '/tl/knowledge', title: '', excerpt: '' },
    { url: '/tl/gallery', title: 'Gallery', excerpt: 'Gallery ng pabrika at produkto ng iSupfactory: mga workshop, quality lab, pagsubok sa tela at mga SUP board na nasa produksyon.' },
  ],
  el: [
    { url: '/el', title: 'iSupfactory — Κατασκευή φουσκωτών SUP OEM & ODM', excerpt: 'Εργοστάσιο SUP OEM/ODM στο Qingdao: ανάπτυξη προϊόντος, προσαρμοσμένη κατασκευή, ιδιωτική ετικέτα και έλεγχος ποιότητας για επωνυμίες paddle board.' },
    { url: '/el/products', title: 'Προϊόντα φουσκωτών SUP', excerpt: 'Σανίδια φουσκωτά SUP premium: σανίδια των σειρών 11 ft, SUP ψαρέματος, mini SUP, γιγάντια ομαδικά σανίδια και άλλα — κατασκευασμένα για προσαρμογή OEM/ODM.' },
    { url: '/el/solutions', title: 'Λύσεις', excerpt: 'Προγράμματα κατασκευής SUP OEM/ODM: ανάπτυξη προσαρμοσμένων SUP, ιδιωτική ετικέτα, στόλοι θερέτρων και συλλόγων, επιχειρήσεις ενοικίασης και εταίροι λιανικής.' },
    { url: '/el/projects', title: '', excerpt: '' },
    { url: '/el/knowledge', title: '', excerpt: '' },
    { url: '/el/gallery', title: 'Πινακοθήκη', excerpt: 'Πινακοθήκη εργοστασίου και προϊόντων iSupfactory: χώροι παραγωγής, εργαστήρια ποιότητας, δοκιμές υφασμάτων και σανίδια SUP σε παραγωγή.' },
  ],
  hr: [
    { url: '/hr', title: 'iSupfactory — Proizvodnja nadvodenih SUP OEM & ODM', excerpt: 'Tvornica SUP OEM/ODM u Qingdaou: razvoj proizvoda, prilagođena proizvodnja, private label i kontrola kvalitete za brendove daski za veslanje.' },
    { url: '/hr/products', title: 'Nadvodeni SUP proizvodi', excerpt: 'Premium nadvodene SUP daske: daske 11 ft serija, ribolovni SUP, mini SUP, divovske timske daske i više — izrađene za OEM/ODM prilagodbu.' },
    { url: '/hr/solutions', title: 'Rješenja', excerpt: 'OEM/ODM programi proizvodnje SUP: razvoj prilagođenih SUP-ova, private label, flote odmarališta i klubova, iznajmljivači i maloprodajni partneri.' },
    { url: '/hr/projects', title: '', excerpt: '' },
    { url: '/hr/knowledge', title: '', excerpt: '' },
    { url: '/hr/gallery', title: 'Galerija', excerpt: 'Galerija tvornice i proizvoda iSupfactory: radionice, laboratoriji kvalitete, ispitivanja tkanine i SUP daske u proizvodnji.' },
  ],
  sk: [
    { url: '/sk', title: 'iSupfactory — Výroba nafukovacích SUP OEM & ODM', excerpt: 'Továreň SUP OEM/ODM v Qingdao: vývoj produktov, vlastná výroba, súkromná značka a kontrola kvality pre značky pádlových dosiek.' },
    { url: '/sk/products', title: 'Nafukovacie SUP produkty', excerpt: 'Prémiové nafukovacie SUP dosky: dosky série 11 ft, rybárske SUP, mini SUP, obrovské tímové dosky a ďalšie — vyrobené pre prispôsobenie OEM/ODM.' },
    { url: '/sk/solutions', title: 'Riešenia', excerpt: 'Výrobné programy SUP OEM/ODM: vývoj vlastných SUP, súkromná značka, flotily pre rezorty a kluby, prevádzkovatelia prenájmu a maloobchodní partneri.' },
    { url: '/sk/projects', title: '', excerpt: '' },
    { url: '/sk/knowledge', title: '', excerpt: '' },
    { url: '/sk/gallery', title: 'Galéria', excerpt: 'Galéria továrne a produktov iSupfactory: dielne, laboratóriá kvality, skúšky látok a SUP dosky vo výrobe.' },
  ],
  bg: [
    { url: '/bg', title: 'iSupfactory — Производство на надуваеми SUP OEM & ODM', excerpt: 'Завод за SUP OEM/ODM в Циндао: разработка на продукти, производство по поръчка, частна марка и контрол на качеството за марки на дъски за гребане.' },
    { url: '/bg/products', title: 'Надуваеми SUP продукти', excerpt: 'Надуваеми SUP дъски от висока класа: дъски от серията 11 ft, риболовни SUP, mini SUP, огромни отборни дъски и още — създадени за OEM/ODM персонализация.' },
    { url: '/bg/solutions', title: 'Решения', excerpt: 'Производствени програми SUP OEM/ODM: разработка на персонализирани SUP, частна марка, флотилии за курорти и клубове, оператори за наемане и търговски партньори.' },
    { url: '/bg/projects', title: '', excerpt: '' },
    { url: '/bg/knowledge', title: '', excerpt: '' },
    { url: '/bg/gallery', title: 'Галерия', excerpt: 'Галерия на завода и продуктите на iSupfactory: цехове, лаборатории за качество, изпитвания на тъкани и SUP дъски в производство.' },
  ],
  sl: [
    { url: '/sl', title: 'iSupfactory — proizvodnja napihljivih SUP desek OEM & ODM', excerpt: 'Tovarna SUP OEM/ODM v Qingdaju: razvoj izdelkov, proizvodnja po meri, private label in kontrola kakovosti za blagovne znamke SUP desk.' },
    { url: '/sl/products', title: 'Napihljivi SUP izdelki', excerpt: 'Premium napihljive SUP deske: deske serije 11 ft, ribolovni SUP, mini SUP, orjaške ekipne deske in več — izdelane za prilagoditve OEM/ODM.' },
    { url: '/sl/solutions', title: 'Rešitve', excerpt: 'Programi proizvodnje SUP OEM/ODM: razvoj SUP po meri, private label, flote resortov in klubov, ponudniki najema in maloprodajni partnerji.' },
    { url: '/sl/projects', title: '', excerpt: '' },
    { url: '/sl/knowledge', title: '', excerpt: '' },
    { url: '/sl/gallery', title: 'Galerija', excerpt: 'Galerija tovarne in izdelkov iSupfactory: delavnice, laboratoriji kakovosti, preskušanje tkanin in SUP deske v proizvodnji.' },
  ],
  sr: [
    { url: '/sr', title: 'iSupfactory — производња надуваних SUP дасака OEM & ODM', excerpt: 'Фабрика SUP OEM/ODM у Ћингдау: развој производа, производња по мери, private label и контрола квалитета за брендове SUP дасака.' },
    { url: '/sr/products', title: 'Надувани SUP производи', excerpt: 'Premium надуване SUP даске: даске серије 11 ft, риболовни SUP, mini SUP, џиновске тимске даске и још — израђене за OEM/ODM прилагођавање.' },
    { url: '/sr/solutions', title: 'Решења', excerpt: 'Програми производње SUP OEM/ODM: развој SUP по мери, private label, флоте одмаралишта и клубова, оператори изнајмљивања и малопродајни партнери.' },
    { url: '/sr/projects', title: '', excerpt: '' },
    { url: '/sr/knowledge', title: '', excerpt: '' },
    { url: '/sr/gallery', title: 'Галерија', excerpt: 'Галерија фабрике и производа iSupfactory: радионице, лабораторије квалитета, испитивање тканина и SUP даске у производњи.' },
  ],
  he: [
    { url: '/he', title: 'iSupfactory — ייצור לוחות SUP מתנפחים OEM & ODM', excerpt: 'מפעל SUP OEM/ODM בצ׳ינגדאו: פיתוח מוצרים, ייצור מותאם אישית, מותג פרטי ובקרת איכות למותגי לוחות פאדל.' },
    { url: '/he/products', title: 'מוצרי SUP מתנפחים', excerpt: 'לוחות SUP מתנפחים פרימיום: לוחות סדרת 11 ft, SUP לדיג, mini SUP, לוחות צוות ענקיים ועוד — מיוצרים להתאמה אישית במודל OEM/ODM.' },
    { url: '/he/solutions', title: 'פתרונות', excerpt: 'תוכניות ייצור SUP במודל OEM/ODM: פיתוח SUP מותאם אישית, מותג פרטי, ציים לאתרי נופש ומועדונים, מפעילי השכרה ושותפים קמעונאים.' },
    { url: '/he/projects', title: '', excerpt: '' },
    { url: '/he/knowledge', title: '', excerpt: '' },
    { url: '/he/gallery', title: 'גלריה', excerpt: 'גלריית המפעל והמוצרים של iSupfactory: סדנאות, מעבדות איכות, בדיקות בד ולוחות SUP בייצור.' },
  ],
  ms: [
    { url: '/ms', title: 'iSupfactory — Pembuatan SUP Tiup OEM & ODM', excerpt: 'Kilang SUP OEM/ODM di Qingdao: pembangunan produk, pembuatan tersuai, label peribadi dan kawalan kualiti untuk jenama papan dayung.' },
    { url: '/ms/products', title: 'Produk SUP Tiup', excerpt: 'Papan SUP tiup premium: papan siri 11 ft, SUP memancing, mini SUP, papan pasukan gergasi dan banyak lagi — dibina untuk penerapan OEM/ODM.' },
    { url: '/ms/solutions', title: 'Penyelesaian', excerpt: 'Program pembuatan SUP OEM/ODM: pembangunan SUP tersuai, label peribadi, armada resort dan kelab, pengendali sewaan dan rakan peruncit.' },
    { url: '/ms/projects', title: '', excerpt: '' },
    { url: '/ms/knowledge', title: '', excerpt: '' },
    { url: '/ms/gallery', title: 'Galeri', excerpt: 'Galeri kilang dan produk iSupfactory: bengkel, makmal kualiti, pengujian fabrik dan papan SUP dalam pengeluaran.' },
  ],
  lt: [
    { url: '/lt', title: 'iSupfactory — Pripučiamų SUP OEM ir ODM gamyba', excerpt: 'SUP OEM/ODM gamykla Čingdao: produktų plėtra, individuali gamyba, privatus ženklinimas ir kokybės kontrolė irklo lentų prekės ženklams.' },
    { url: '/lt/products', title: 'Pripučiamų SUP produktai', excerpt: 'Premium pripučiamos SUP lentos: 11 ft serijos lentos, žūklės SUP, mini SUP, milžiniškos komandų lentos ir daugiau — sukurtos OEM/ODM pritaikymui.' },
    { url: '/lt/solutions', title: 'Sprendimai', excerpt: 'OEM/ODM SUP gamybos programos: individuali SUP plėtra, privatus ženklinimas, kurortų ir klubų flotilės, nuomos operatoriai ir mažmeninės prekybos partneriai.' },
    { url: '/lt/projects', title: '', excerpt: '' },
    { url: '/lt/knowledge', title: '', excerpt: '' },
    { url: '/lt/gallery', title: 'Galerija', excerpt: 'iSupfactory gamyklos ir produktų galerija: dirbtuvės, kokybės laboratorijos, audinių bandymai ir gamyboje esančios SUP lentos.' },
  ],
  lv: [
    { url: '/lv', title: 'iSupfactory — Piepūšamo SUP OEM un ODM ražošana', excerpt: 'SUP OEM/ODM rūpnīca Cindao: produktu izstrāde, pielāgota ražošana, privātā zīmola programmas un kvalitātes kontrole airu dēļu zīmoliem.' },
    { url: '/lv/products', title: 'Piepūšamo SUP produkti', excerpt: 'Premium piepūšamie SUP dēļi: 11 ft sērijas dēļi, makšķerēšanas SUP, mini SUP, milzīgās komandu dēļi un vairāk — radīti OEM/ODM pielāgošanai.' },
    { url: '/lv/solutions', title: 'Risinājumi', excerpt: 'OEM/ODM SUP ražošanas programmas: pielāgota SUP izstrāde, privātā zīmola programmas, kūortu un klubu flotes, nomas operatori un mazumtirdzniecības partneri.' },
    { url: '/lv/projects', title: '', excerpt: '' },
    { url: '/lv/knowledge', title: '', excerpt: '' },
    { url: '/lv/gallery', title: 'Galerija', excerpt: 'iSupfactory rūpnīcas un produktu galerija: darbnīcas, kvalitātes laboratorijas, audumu testēšana un ražošanā esošie SUP dēļi.' },
  ],
  et: [
    { url: '/et', title: 'iSupfactory — Täispuhutavate SUP-ide OEM ja ODM tootmine', excerpt: 'SUP-i OEM/ODM-tehas Qingdaos: toodete arendus, kohandatud tootmine, privaatbrändi programmid ja kvaliteedikontroll sõudelaudade brändidele.' },
    { url: '/et/products', title: 'Täispuhutavad SUP-tooted', excerpt: 'Premium täispuhutavad SUP-lauad: 11 ft seeria mudelid, kalastus-SUP, mini SUP, hiiglaslikud meeskonnalauad ja palju muud — loodud OEM/ODM-kohandamiseks.' },
    { url: '/et/solutions', title: 'Lahendused', excerpt: 'OEM/ODM SUP-tootmise programmid: kohandatud SUP-i arendus, privaatbrändi programmid, kuurortide ja klubide laevastikud, rendioperaatorid ja jaemüügipartnerid.' },
    { url: '/et/projects', title: '', excerpt: '' },
    { url: '/et/knowledge', title: '', excerpt: '' },
    { url: '/et/gallery', title: 'Galerii', excerpt: 'iSupfactory tehase ja toodete galerii: töökojad, kvaliteedilaborid, kangaste testimine ja tootmises olevad SUP-lauad.' },
  ],
}

export const CASE_STUDY_STATS = {
  boardWidth: '32"',
  factoryTested: '100%',
}

export const FAQ_EXCERPTS: Record<string, string> = {
  en: 'Frequently asked questions about inflatable SUP OEM/ODM manufacturing — materials, certifications, minimum order quantities and wholesale supply.',
  es: 'Preguntas frecuentes sobre fabricación OEM/ODM de SUP hinchables — materiales, certificaciones, cantidades mínimas de pedido y suministro al por mayor.',
  fr: 'Questions fréquentes sur la fabrication OEM/ODM de SUP gonflables — matériaux, certifications, quantités minimales de commande et approvisionnement en gros.',
  de: 'Häufig gestellte Fragen zur OEM/ODM-Fertigung aufblasbarer SUPs — Materialien, Zertifizierungen, Mindestbestellmengen und Großhandelsbelieferung.',
  it: 'Domande frequenti sulla produzione OEM/ODM di SUP gonfiabili — materiali, certificazioni, quantità minime d’ordine e fornitura all’ingrosso.',
  pt: 'Perguntas frequentes sobre a produção OEM/ODM de SUP insufláveis — materiais, certificações, quantidades mínimas de encomenda e fornecimento por grosso.',
  nl: 'Veelgestelde vragen over OEM/ODM-productie van opblaasbare SUPs — materialen, certificeringen, minimum bestelhoeveelheden en groothandelslevering.',
  sv: 'Vanliga frågor om OEM/ODM-tillverkning av uppblåsbara SUPar — material, certifieringar, minsta beställningskvantitet och partihandel.',
  no: 'Ofte stilte spørsmål om OEM/ODM-produksjon av oppblåsbare SUP-brett — materialer, sertifiseringer, minste bestillingskvantum og engros.',
  pl: 'Najczęściej zadawane pytania o produkcję OEM/ODM nadmuchiwanych desek SUP — materiały, certyfikacje, minimalne ilości zamówienia (MOQ) i sprzedaż hurtowa.',
  da: 'Ofte stillede spørgsmål om OEM/ODM-produktion af oppustelige SUP-bræt — materialer, certificeringer, minimumsordre (MOQ) og engros.',
  fi: 'Usein kysytyt kysymykset puhallettavien SUP-lautojen OEM/ODM-tuotannosta — materiaalit, sertifioinnit, minimitilaus (MOQ) ja tukkukauppa.',
  ru: 'Часто задаваемые вопросы о OEM/ODM-производстве надувных SUP-досок — материалы, сертификация, минимальный заказ (MOQ) и оптовая поставка.',
  cs: 'Často kladené dotazy o OEM/ODM výrobě nafukovacích SUP desek — materiály, certifikace, minimální objednávka (MOQ) a velkoobchodní dodávky.',
  tr: 'Şişirilebilir SUP OEM/ODM üretimi hakkında sıkça sorulan sorular — malzemeler, sertifikalar, minimum sipariş miktarı (MOQ) ve toptan tedarik.',
  ro: 'Întrebări frecvente despre producția OEM/ODM de plăci SUP gonflabile — materiale, certificări, cantități minime de comandă (MOQ) și livrări en gros.',
  hu: 'Gyakori kérdések a felfújható SUP deszkák OEM/ODM-gyártásáról — anyagok, tanúsítványok, minimális rendelési mennyiség (MOQ) és nagykereskedelmi szállítás.',
  ja: 'インフレータブルSUPのOEM/ODM製造に関するよくある質問 — 材料、認証、最小注文数（MOQ）、卸供給。',
  ko: '인플래터블 SUP OEM/ODM 제조에 관한 자주 묻는 질문 — 재료, 인증, 최소 주문 수량, 도매 공급.',
  id: 'Pertanyaan yang sering diajukan tentang manufaktur OEM/ODM SUP tiup — material, sertifikasi, jumlah pesanan minimum (MOQ), dan pasokan grosir.',
  th: 'คำถามที่พบบ่อยเกี่ยวกับการผลิต OEM/ODM บอร์ด SUP เปิดปีก — วัสดุ การรับรอง จำนวนสั่งซื้อขั้นต่ำ (MOQ) และการจัดหาแบบขายส่ง',
  tl: 'Mga madalas itanong tungkol sa inflatable SUP OEM/ODM manufacturing — mga materyal, sertipikasyon, pinakamababang dami ng order at wholesale supply.',
  el: 'Συχνές ερωτήσεις για την κατασκευή φουσκωτών SUP OEM/ODM — υλικά, πιστοποιήσεις, ελάχιστες ποσότητες παραγγελίας και χονδρική προμήθεια.',
  hr: 'Često postavljena pitanja o OEM/ODM proizvodnji nadvodenih SUP-ova — materijali, certifikati, minimalne količine narudžbe i veleprodajna opskrba.',
  sk: 'Časté otázky o výrobe nafukovacích SUP OEM/ODM — materiály, certifikácie, minimálne objednávky a veľkoobchodná dodávka.',
  bg: 'Често задавани въпроси за надуваемо SUP OEM/ODM производство — материали, сертификати, минимални количества за поръчка и търговска доставка на едро.',
  sl: 'Pogosta vprašanja o proizvodnji napihljivih SUP desk OEM/ODM — materiali, certifikati, minimalne količine naročila in veleprodajna oskrba.',
  sr: 'Често постављана питања о производњи надуваних SUP дасака OEM/ODM — материјали, сертификати, минималне количине поруџбине и велепродајна испорука.',
  he: 'שאלות נפוצות על ייצור לוחות SUP מתנפחים OEM/ODM — חומרים, הסמכות, כמויות הזמנה מינימליות ואספקה סיטונאית.',
  ms: 'Soalan lazim tentang pembuatan SUP tiup OEM/ODM — material, pensijilan, kuantiti pesanan minimum dan bekalan borong.',
  lt: 'Dažnai užduodami klausimai apie pripučiamų SUP OEM/ODM gamybą — medžiagas, sertifikatus, minimalius užsakymo kiekius ir didmeną.',
  lv: 'Bieži uzdotie jautājumi par piepūšamo SUP OEM/ODM ražošanu — materiāliem, sertifikātiem, minimālajiem pasūtījuma daudzumiem un vairumtirdzniecības piegādi.',
  et: 'Korduma kippuvad küsimused täispuhutavate SUP-ide OEM/ODM-tootmise kohta — materjalid, sertifikaadid, minimaalsed tellimuse kogused ja hulgimüük.',
}

export const STATIC_PAGE_CORPUS_TEXT =
  ' provides custom inflatable SUP manufacturing solutions.'

export const JSONLD_KEYWORDS: Record<string, { keywords: string[]; articleTitle?: string }> = {
  '/factory/quality-change-control': {
    keywords: ['SUP Manufacturing', 'Quality Management System', 'ISO 9001 Change Control', 'Airtightness Testing and Validation'],
    articleTitle: 'Stand-Up Paddleboard (SUP) Rework Process Parameter Change Control & Validation Standard',
  },
  '/factory/non-conforming-control': {
    keywords: ['SUP Manufacturing', 'Quality Management System', 'ISO 9001 Non-Conforming Output Control', 'Rework Re-Inspection and Scrap Disposition'],
  },
  '/oem-moq-guide': {
    keywords: ['SUP Manufacturing', 'Minimum Order Quantity', 'Drop-Stitch Fabric Roll Yields', 'Co-Branding and Flexible Branding'],
    articleTitle: 'Flexible Branding & Co-Branding MOQ Guide for Inflatable SUP Manufacturing',
  },
  '/oem-trust-assurance': {
    keywords: ['SUP Manufacturing', 'Factory Audit', 'OEM Trust and Supplier Verification', 'Third-Party Inspection (SGS, TUV, BV, Intertek)'],
    articleTitle: 'OEM Buyer Trust & Factory Assurance Guide for Inflatable SUP Manufacturing',
  },
  '/proof-center': {
    keywords: ['SUP Manufacturing', 'Factory Evidence and Certificate Scope', 'Entity Relationship (iSupfactory, content, Vatrad)', 'Batch Traceability and Record Keeping'],
    articleTitle: 'SUP Factory Proof Center: Evidence Behind Manufacturing Claims',
  },
}
