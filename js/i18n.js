/* TOBRIX EU — language by visitor IP (Cloudflare /cdn-cgi/trace), fallback browser language.
   EN is the source text; PL / SL / RO / ES / EL / CS are looked up by the English string.
   Order: ?lang=xx > manual choice (localStorage) > country of IP > browser language > EN. */
(function () {
  var SUP = ['en', 'pl', 'sl', 'ro', 'es', 'el', 'cs'];
  var PAIS = { PL: 'pl', SI: 'sl', RO: 'ro', MD: 'ro', ES: 'es', AD: 'es', GR: 'el', CY: 'el', CZ: 'cs' };
  var LOC = { en: 'en-GB', pl: 'pl-PL', sl: 'sl-SI', ro: 'ro-RO', es: 'es-ES', el: 'el-GR', cs: 'cs-CZ' };
  var ok = function (l) { return SUP.indexOf(l) >= 0 ? l : null; };
  var ler = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var guardar = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var nav = function () {
    var ls = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < ls.length; i++) { var l = ok(String(ls[i]).slice(0, 2).toLowerCase()); if (l && l !== 'en') return l; }
    return 'en';
  };

  // [pl, sl, ro]
  var D = {
    'TOBRIX · Cigarette tube filling machines': ['TOBRIX · Maszyny do nabijania gilz papierosowych', 'TOBRIX · Stroji za polnjenje cigaretnih tulcev', 'TOBRIX · Mașini de umplere a tuburilor de țigări'],
    'Cigarette tube filling machines up to 8,000 pcs/h, pack loading, wrapping machines, shredder hopper. Service, repair and spare parts. Delivery across Europe. TOBRIX.': ['Maszyny do nabijania gilz do 8000 szt./h, maszyny do pakowania w paczki, foliarki, zasobnik z rozdrabniaczem. Serwis, naprawy i części zamienne. Dostawa w całej Europie. TOBRIX.', 'Stroji za polnjenje cigaretnih tulcev do 8.000 kos/h, stroji za polaganje v škatlice, stroji za ovijanje, zalogovnik z drobilnikom. Servis, popravila in rezervni deli. Dostava po vsej Evropi. TOBRIX.', 'Mașini de umplere a tuburilor de țigări de până la 8.000 buc./h, mașini de încărcare în pachete, mașini de ambalat în folie, buncăr cu tocător. Service, reparații și piese de schimb. Livrare în toată Europa. TOBRIX.'],
    'Skip to catalogue': ['Przejdź do katalogu', 'Preskoči na katalog', 'Sari la catalog'],
    'Sections': ['Sekcje', 'Razdelki', 'Secțiuni'],
    'Machines': ['Maszyny', 'Stroji', 'Mașini'],
    'How it works': ['Jak to działa', 'Kako deluje', 'Cum funcționează'],
    'Service': ['Serwis', 'Servis', 'Service'],
    'Video': ['Wideo', 'Video', 'Video'],
    'TOBRIX, back to top': ['TOBRIX, do góry', 'TOBRIX, na vrh', 'TOBRIX, înapoi sus'],
    'Menu': ['Menu', 'Meni', 'Meniu'],
    'Catalogue': ['Katalog', 'Katalog', 'Catalog'],
    'Delivery': ['Dostawa', 'Dostava', 'Livrare'],
    'Contact': ['Kontakt', 'Kontakt', 'Contact'],
    'Language': ['Język', 'Jezik', 'Limbă'],
    'From tube': ['Od gilzy', 'Od tulca', 'De la tub'],
    'to pack.': ['do paczki.', 'do škatlice.', 'la pachet.'],
    'Tube filling and packing machines.': ['Maszyny do nabijania gilz i pakowania.', 'Stroji za polnjenje tulcev in pakiranje.', 'Mașini de umplere a tuburilor și de ambalare.'],
    'Up to 8,000 tubes per hour. In stock, delivered across Europe.': ['Do 8000 gilz na godzinę. Dostępne od ręki, dostawa w całej Europie.', 'Do 8.000 tulcev na uro. Na zalogi, z dostavo po vsej Evropi.', 'Până la 8.000 de tuburi pe oră. În stoc, cu livrare în toată Europa.'],
    'Choose a machine': ['Wybierz maszynę', 'Izberite stroj', 'Alege o mașină'],
    'Next': ['Dalej', 'Naprej', 'Următorul'],
    'Previous': ['Wstecz', 'Nazaj', 'Anterior'],
    'How the machine works · No. 01': ['Jak działa maszyna · Nr 01', 'Kako deluje stroj · Št. 01', 'Cum funcționează mașina · Nr. 01'],
    '8,000': ['8000', '8.000', '8.000'],
    'Tobacco into the hopper.': ['Tytoń do zasobnika.', 'Tobak v zalogovnik.', 'Tutunul în buncăr.'],
    'Pour tobacco into the clear hopper on top — the machine does the rest.': ['Wsyp tytoń do przezroczystego zasobnika na górze — resztę zrobi maszyna.', 'Tobak stresite v prozorni zalogovnik na vrhu — vse drugo naredi stroj.', 'Turnați tutunul în buncărul transparent de sus — mașina face restul.'],
    'The auger feeds it.': ['Ślimak go podaje.', 'Polž ga dovaja.', 'Melcul îl alimentează.'],
    'The auger loosens the tobacco and feeds it evenly into the filling chamber.': ['Ślimak spulchnia tytoń i równomiernie podaje go do komory napełniania.', 'Polž zrahlja tobak in ga enakomerno dovaja v polnilno komoro.', 'Melcul afânează tutunul și îl introduce uniform în camera de umplere.'],
    'Tube onto the nozzle.': ['Gilza na dyszę.', 'Tulec na šobo.', 'Tubul pe duză.'],
    'The machine takes an empty tube from the magazine and slides it onto the nozzle.': ['Maszyna pobiera pustą gilzę z magazynka i nasuwa ją na dyszę.', 'Stroj vzame prazen tulec iz zalogovnika in ga nasadi na šobo.', 'Mașina ia un tub gol din magazie și îl glisează pe duză.'],
    'The piston fills it.': ['Tłok ją napełnia.', 'Bat ga napolni.', 'Pistonul îl umple.'],
    'The piston pushes tobacco through the nozzle — the tube fills firmly and evenly.': ['Tłok wtłacza tytoń przez dyszę — gilza wypełnia się mocno i równo.', 'Bat potisne tobak skozi šobo — tulec se napolni čvrsto in enakomerno.', 'Pistonul împinge tutunul prin duză — tubul se umple ferm și uniform.'],
    'Done — into the tray.': ['Gotowe — do tacy.', 'Končano — v pladenj.', 'Gata — în tavă.'],
    'The cigarette drops into the tray and the counter adds it. Up to 8,000 per hour — one every 0.45 s.': ['Papieros spada do tacy, a licznik go dolicza. Do 8000 na godzinę — jeden co 0,45 s.', 'Cigareta pade v pladenj in števec jo prišteje. Do 8.000 na uro — ena vsakih 0,45 s.', 'Țigara cade în tavă, iar contorul o adaugă. Până la 8.000 pe oră — una la fiecare 0,45 s.'],
    'in stock.': ['od ręki.', 'na zalogi.', 'în stoc.'],
    'Tap a machine: output, price in euros, video in action and ordering in one touch.': ['Dotknij maszyny: wydajność, cena w euro, wideo z pracy i zamówienie jednym dotknięciem.', 'Tapnite stroj: zmogljivost, cena v evrih, video delovanja in naročilo z enim dotikom.', 'Atingeți o mașină: productivitate, preț în euro, video în funcțiune și comandă dintr-o atingere.'],
    'Machine type': ['Typ maszyny', 'Vrsta stroja', 'Tipul mașinii'],
    'All': ['Wszystkie', 'Vsi', 'Toate'],
    'Filling': ['Nabijanie', 'Polnjenje', 'Umplere'],
    'Pack loading': ['Pakowanie w paczki', 'Polaganje v škatlice', 'Încărcare în pachete'],
    'Wrapping': ['Foliowanie', 'Ovijanje', 'Ambalare în folie'],
    'Hopper': ['Zasobnik', 'Zalogovnik', 'Buncăr'],
    'Machines in action': ['Maszyny w pracy', 'Stroji v delovanju', 'Mașini în funcțiune'],
    'in action.': ['w pracy.', 'v delovanju.', 'în funcțiune.'],
    'Videos, scroll sideways': ['Filmy, przewiń w bok', 'Videi, podrsajte vstran', 'Videoclipuri, derulați lateral'],
    'Previous video': ['Poprzedni film', 'Prejšnji video', 'Videoclipul anterior'],
    'Next video': ['Następny film', 'Naslednji video', 'Videoclipul următor'],
    'Price, stock, delivery to the EU': ['Cena, dostępność, dostawa do UE', 'Cena, zaloga, dostava v EU', 'Preț, stoc, livrare în UE'],
    'One message': ['Jedna wiadomość', 'Eno sporočilo', 'Un singur mesaj'],
    'tells you everything.': ['i wiesz wszystko.', 'in veste vse.', 'și afli totul.'],
    'Message us on WhatsApp with the machine number from the catalogue.': ['Napisz do nas na WhatsApp, podając numer maszyny z katalogu.', 'Pišite nam na WhatsApp s številko stroja iz kataloga.', 'Scrieți-ne pe WhatsApp cu numărul mașinii din catalog.'],
    'Office': ['Biuro', 'Pisarna', 'Birou'],
    'After the purchase, we stay close': ['Po zakupie jesteśmy blisko', 'Tudi po nakupu smo ob vas', 'Și după cumpărare suntem alături'],
    'Service and repair': ['Serwis i naprawy', 'Servis in popravila', 'Service și reparații'],
    'Spare parts in stock': ['Części zamienne od ręki', 'Rezervni deli na zalogi', 'Piese de schimb în stoc'],
    'Matched to your volume': ['Dobór pod Twoją produkcję', 'Prilagojeno vašemu obsegu', 'Potrivite volumului dvs.'],
    'Delivery and payment': ['Dostawa i płatność', 'Dostava in plačilo', 'Livrare și plată'],
    'Shipping': ['Wysyłka', 'Pošiljanje', 'Expediere'],
    'Door to door, anywhere in Europe.': ['Od drzwi do drzwi, w dowolne miejsce w Europie.', 'Od vrat do vrat, kamor koli v Evropi.', 'Din ușă în ușă, oriunde în Europa.'],
    'Terms': ['Warunki', 'Pogoji', 'Condiții'],
    '100% upfront': ['100% z góry', '100% vnaprej', '100% în avans'],
    'Full payment before the machine ships.': ['Pełna płatność przed wysyłką maszyny.', 'Celotno plačilo pred odpremo stroja.', 'Plata integrală înainte de expedierea mașinii.'],
    'We accept': ['Akceptujemy', 'Sprejemamo', 'Acceptăm'],
    'Tether, bank transfer or Western Union.': ['Tether, przelew bankowy lub Western Union.', 'Tether, bančno nakazilo ali Western Union.', 'Tether, transfer bancar sau Western Union.'],
    'Top': ['Do góry', 'Na vrh', 'Sus'],
    'Video in action': ['Wideo z pracy', 'Video delovanja', 'Video în funcțiune'],
    'Output': ['Wydajność', 'Zmogljivost', 'Productivitate'],
    'pcs/h': ['szt./h', 'kos/h', 'buc./h'],
    'Price': ['Cena', 'Cena', 'Preț'],
    'Payment': ['Płatność', 'Plačilo', 'Plată'],
    '100% before shipping': ['100% przed wysyłką', '100% pred odpremo', '100% înainte de expediere'],
    'Close': ['Zamknij', 'Zapri', 'Închide'],
    // catalogue (site.js)
    'No.': ['Nr', 'Št.', 'Nr.'],
    'details': ['szczegóły', 'podrobnosti', 'detalii'],
    'Details and order': ['Szczegóły i zamówienie', 'Podrobnosti in naročilo', 'Detalii și comandă'],
    'Details →': ['Szczegóły →', 'Podrobnosti →', 'Detalii →'],
    'Price on request': ['Cena na zapytanie', 'Cena na povpraševanje', 'Preț la cerere'],
    'on request': ['na zapytanie', 'na povpraševanje', 'la cerere'],
    'ask': ['zapytaj', 'vprašajte', 'întrebați'],
    'Mechanical filling machine': ['Mechaniczna maszyna do nabijania', 'Mehanski stroj za polnjenje', 'Mașină mecanică de umplere'],
    'Pneumatic filling machine': ['Pneumatyczna maszyna do nabijania', 'Pnevmatski stroj za polnjenje', 'Mașină pneumatică de umplere'],
    'Pack loading machine, 2 rows': ['Maszyna do układania w paczki, 2 rzędy', 'Stroj za polaganje v škatlice, 2 vrsti', 'Mașină de încărcare în pachete, 2 rânduri'],
    'Pack loading machine, 3 rows': ['Maszyna do układania w paczki, 3 rzędy', 'Stroj za polaganje v škatlice, 3 vrste', 'Mașină de încărcare în pachete, 3 rânduri'],
    'Wrapping machine': ['Foliarka', 'Stroj za ovijanje', 'Mașină de ambalat în folie'],
    'Shredder hopper': ['Zasobnik z rozdrabniaczem', 'Zalogovnik z drobilnikom', 'Buncăr cu tocător'],
    'layout 10–10 pcs': ['układ 10–10 szt.', 'razporeditev 10–10 kos', 'aranjare 10–10 buc.'],
    'layout 7–6–7 pcs': ['układ 7–6–7 szt.', 'razporeditev 7–6–7 kos', 'aranjare 7–6–7 buc.'],
    'wraps the pack in film': ['owija paczkę folią', 'ovije škatlico s folijo', 'ambalează pachetul în folie'],
    '24 V auger · two motors': ['ślimak 24 V · dwa silniki', 'polž 24 V · dva motorja', 'melc 24 V · două motoare'],
    'Cigarette tube filling machine': ['Maszyna do nabijania gilz', 'Stroj za polnjenje cigaretnih tulcev', 'Mașină de umplere a tuburilor de țigări'],
    'Loading into packs': ['Układanie w paczki', 'Polaganje v škatlice', 'Încărcare în pachete'],
    'Film wrapping': ['Foliowanie', 'Ovijanje s folijo', 'Ambalare în folie'],
    'Accessory for all machines': ['Akcesorium do wszystkich maszyn', 'Dodatek za vse stroje', 'Accesoriu pentru toate mașinile'],
    'Fills ready-made tubes with tobacco. You pour tobacco into the hopper, the machine feeds each tube onto the nozzle and fills it — the operator only stacks the finished cigarettes.': ['Napełnia gotowe gilzy tytoniem. Wsypujesz tytoń do zasobnika, maszyna nasuwa każdą gilzę na dyszę i ją napełnia — operator tylko układa gotowe papierosy.', 'Napolni pripravljene tulce s tobakom. Tobak stresete v zalogovnik, stroj vsak tulec nasadi na šobo in ga napolni — upravljavec le zlaga gotove cigarete.', 'Umple tuburile gata făcute cu tutun. Turnați tutunul în buncăr, mașina pune fiecare tub pe duză și îl umple — operatorul doar așază țigările gata.'],
    'Lays finished cigarettes in rows, just like in an original pack — into a pack or a zip bag. Goes after the filling machine.': ['Układa gotowe papierosy w rzędach, jak w oryginalnej paczce — do paczki lub woreczka strunowego. Pracuje za maszyną do nabijania.', 'Gotove cigarete zloži v vrste, tako kot v originalni škatlici — v škatlico ali zip vrečko. Dela za strojem za polnjenje.', 'Așază țigările gata în rânduri, exact ca într-un pachet original — în pachet sau în pungă zip. Se folosește după mașina de umplere.'],
    'Wraps the pack in film: roll, feed and cut — all on one machine.': ['Owija paczkę folią: rolka, podawanie i cięcie — wszystko na jednej maszynie.', 'Škatlico ovije s folijo: rola, podajanje in rezanje — vse na enem stroju.', 'Ambalează pachetul în folie: rolă, alimentare și tăiere — totul pe o singură mașină.'],
    '24 V auger system with two motors: shreds and feeds tobacco evenly. Fits all our machines.': ['System ślimakowy 24 V z dwoma silnikami: rozdrabnia i równomiernie podaje tytoń. Pasuje do wszystkich naszych maszyn.', 'Polžni sistem 24 V z dvema motorjema: drobi in enakomerno dovaja tobak. Primeren za vse naše stroje.', 'Sistem cu melc de 24 V și două motoare: mărunțește și alimentează uniform tutunul. Compatibil cu toate mașinile noastre.'],
    // 3D machine labels (cig.js)
    'Auger': ['Ślimak', 'Polž', 'Melc'],
    'Tube magazine': ['Magazynek gilz', 'Zalogovnik tulcev', 'Magazia de tuburi'],
    'Piston · nozzle': ['Tłok · dysza', 'Bat · šoba', 'Piston · duză'],
    'Tray': ['Taca', 'Pladenj', 'Tavă']
  };
  // [es, el, cs]
  var D2 = {
    'TOBRIX · Cigarette tube filling machines': ['TOBRIX · Máquinas para llenar tubos de cigarrillos', 'TOBRIX · Μηχανές γεμίσματος σωληναρίων τσιγάρων', 'TOBRIX · Stroje na plnění cigaretových dutinek'],
    'Cigarette tube filling machines up to 8,000 pcs/h, pack loading, wrapping machines, shredder hopper. Service, repair and spare parts. Delivery across Europe. TOBRIX.': ['Máquinas para llenar tubos de cigarrillos de hasta 8.000 uds./h, encajetilladoras, envolvedoras, tolva con desmenuzador. Servicio técnico, reparación y repuestos. Envío a toda Europa. TOBRIX.', 'Μηχανές γεμίσματος σωληναρίων έως 8.000 τεμ./ώρα, μηχανές τοποθέτησης σε πακέτα, μηχανές περιτύλιξης, χοάνη με θρυμματιστή. Σέρβις, επισκευές και ανταλλακτικά. Αποστολή σε όλη την Ευρώπη. TOBRIX.', 'Stroje na plnění cigaretových dutinek až 8 000 ks/h, stroje na plnění krabiček, balicí stroje, zásobník s drtičem. Servis, opravy a náhradní díly. Doprava po celé Evropě. TOBRIX.'],
    'Skip to catalogue': ['Ir al catálogo', 'Μετάβαση στον κατάλογο', 'Přejít na katalog'],
    'Sections': ['Secciones', 'Ενότητες', 'Sekce'],
    'Machines': ['Máquinas', 'Μηχανές', 'Stroje'],
    'How it works': ['Cómo funciona', 'Πώς λειτουργεί', 'Jak to funguje'],
    'Service': ['Servicio', 'Σέρβις', 'Servis'],
    'Video': ['Vídeo', 'Βίντεο', 'Video'],
    'TOBRIX, back to top': ['TOBRIX, volver arriba', 'TOBRIX, επιστροφή στην αρχή', 'TOBRIX, zpět nahoru'],
    'Menu': ['Menú', 'Μενού', 'Menu'],
    'Catalogue': ['Catálogo', 'Κατάλογος', 'Katalog'],
    'Delivery': ['Envío', 'Αποστολή', 'Doprava'],
    'Contact': ['Contacto', 'Επικοινωνία', 'Kontakt'],
    'Language': ['Idioma', 'Γλώσσα', 'Jazyk'],
    'From tube': ['Del tubo', 'Από το σωληνάριο', 'Od dutinky'],
    'to pack.': ['a la cajetilla.', 'στο πακέτο.', 'po krabičku.'],
    'Tube filling and packing machines.': ['Máquinas para llenar tubos y empaquetar.', 'Μηχανές γεμίσματος σωληναρίων και συσκευασίας.', 'Stroje na plnění dutinek a balení.'],
    'Up to 8,000 tubes per hour. In stock, delivered across Europe.': ['Hasta 8.000 tubos por hora. En stock, con envío a toda Europa.', 'Έως 8.000 σωληνάρια την ώρα. Σε απόθεμα, με αποστολή σε όλη την Ευρώπη.', 'Až 8 000 dutinek za hodinu. Skladem, s doručením po celé Evropě.'],
    'Choose a machine': ['Elegir máquina', 'Επιλέξτε μηχανή', 'Vyberte stroj'],
    'Next': ['Siguiente', 'Επόμενο', 'Další'],
    'Previous': ['Anterior', 'Προηγούμενο', 'Předchozí'],
    'How the machine works · No. 01': ['Cómo funciona la máquina · N.º 01', 'Πώς λειτουργεί η μηχανή · Αρ. 01', 'Jak stroj funguje · Č. 01'],
    '8,000': ['8.000', '8.000', '8 000'],
    'Tobacco into the hopper.': ['Tabaco en la tolva.', 'Καπνός στη χοάνη.', 'Tabák do zásobníku.'],
    'Pour tobacco into the clear hopper on top — the machine does the rest.': ['Echa el tabaco en la tolva transparente de arriba: la máquina hace el resto.', 'Ρίξτε τον καπνό στη διάφανη χοάνη στο πάνω μέρος — η μηχανή κάνει τα υπόλοιπα.', 'Nasypte tabák do průhledného zásobníku nahoře — zbytek udělá stroj.'],
    'The auger feeds it.': ['El sinfín lo alimenta.', 'Ο κοχλίας τον τροφοδοτεί.', 'Šnek ho podává.'],
    'The auger loosens the tobacco and feeds it evenly into the filling chamber.': ['El sinfín suelta el tabaco y lo lleva de forma uniforme a la cámara de llenado.', 'Ο κοχλίας αφρατεύει τον καπνό και τον οδηγεί ομοιόμορφα στον θάλαμο γεμίσματος.', 'Šnek tabák nakypří a rovnoměrně ho podává do plnicí komory.'],
    'Tube onto the nozzle.': ['Tubo en la boquilla.', 'Σωληνάριο στο ακροφύσιο.', 'Dutinka na trysku.'],
    'The machine takes an empty tube from the magazine and slides it onto the nozzle.': ['La máquina toma un tubo vacío del cargador y lo coloca en la boquilla.', 'Η μηχανή παίρνει ένα άδειο σωληνάριο από την αποθήκη και το περνά στο ακροφύσιο.', 'Stroj vezme prázdnou dutinku ze zásobníku a nasune ji na trysku.'],
    'The piston fills it.': ['El pistón lo llena.', 'Το έμβολο το γεμίζει.', 'Píst ji naplní.'],
    'The piston pushes tobacco through the nozzle — the tube fills firmly and evenly.': ['El pistón empuja el tabaco por la boquilla: el tubo se llena firme y uniforme.', 'Το έμβολο σπρώχνει τον καπνό μέσα από το ακροφύσιο — το σωληνάριο γεμίζει σφιχτά και ομοιόμορφα.', 'Píst protlačí tabák tryskou — dutinka se naplní pevně a rovnoměrně.'],
    'Done — into the tray.': ['Listo: a la bandeja.', 'Έτοιμο — στον δίσκο.', 'Hotovo — do zásobníku.'],
    'The cigarette drops into the tray and the counter adds it. Up to 8,000 per hour — one every 0.45 s.': ['El cigarrillo cae en la bandeja y el contador lo suma. Hasta 8.000 por hora: uno cada 0,45 s.', 'Το τσιγάρο πέφτει στον δίσκο και ο μετρητής το προσθέτει. Έως 8.000 την ώρα — ένα κάθε 0,45 δευτ.', 'Cigareta spadne do zásobníku a počítadlo ji přičte. Až 8 000 za hodinu — jedna každých 0,45 s.'],
    'in stock.': ['en stock.', 'σε απόθεμα.', 'skladem.'],
    'Tap a machine: output, price in euros, video in action and ordering in one touch.': ['Toca una máquina: producción, precio en euros, vídeo en funcionamiento y pedido con un toque.', 'Πατήστε σε μια μηχανή: απόδοση, τιμή σε ευρώ, βίντεο λειτουργίας και παραγγελία με ένα άγγιγμα.', 'Klepněte na stroj: výkon, cena v eurech, video v provozu a objednávka jedním dotykem.'],
    'Machine type': ['Tipo de máquina', 'Τύπος μηχανής', 'Typ stroje'],
    'All': ['Todas', 'Όλες', 'Vše'],
    'Filling': ['Llenado', 'Γέμισμα', 'Plnění'],
    'Pack loading': ['Encajetillado', 'Τοποθέτηση σε πακέτα', 'Plnění krabiček'],
    'Wrapping': ['Envoltura', 'Περιτύλιξη', 'Balení do fólie'],
    'Hopper': ['Tolva', 'Χοάνη', 'Zásobník'],
    'Machines in action': ['Máquinas en funcionamiento', 'Μηχανές σε λειτουργία', 'Stroje v provozu'],
    'in action.': ['en marcha.', 'σε λειτουργία.', 'v provozu.'],
    'Videos, scroll sideways': ['Vídeos, desliza hacia el lado', 'Βίντεο, κύλιση στο πλάι', 'Videa, posouvejte do strany'],
    'Previous video': ['Vídeo anterior', 'Προηγούμενο βίντεο', 'Předchozí video'],
    'Next video': ['Vídeo siguiente', 'Επόμενο βίντεο', 'Další video'],
    'Price, stock, delivery to the EU': ['Precio, stock, envío a la UE', 'Τιμή, απόθεμα, αποστολή στην ΕΕ', 'Cena, sklad, doprava do EU'],
    'One message': ['Un mensaje', 'Ένα μήνυμα', 'Jedna zpráva'],
    'tells you everything.': ['y lo sabes todo.', 'και μαθαίνετε τα πάντα.', 'a víte všechno.'],
    'Message us on WhatsApp with the machine number from the catalogue.': ['Escríbenos por WhatsApp con el número de la máquina del catálogo.', 'Στείλτε μας μήνυμα στο WhatsApp με τον αριθμό της μηχανής από τον κατάλογο.', 'Napište nám na WhatsApp číslo stroje z katalogu.'],
    'Office': ['Oficina', 'Γραφείο', 'Kancelář'],
    'After the purchase, we stay close': ['Después de la compra, seguimos cerca', 'Και μετά την αγορά, είμαστε δίπλα σας', 'I po koupi jsme nablízku'],
    'Service and repair': ['Servicio técnico y reparación', 'Σέρβις και επισκευή', 'Servis a opravy'],
    'Spare parts in stock': ['Repuestos en stock', 'Ανταλλακτικά σε απόθεμα', 'Náhradní díly skladem'],
    'Matched to your volume': ['A la medida de tu producción', 'Ανάλογα με τον όγκο σας', 'Podle vašeho objemu'],
    'Delivery and payment': ['Envío y pago', 'Αποστολή και πληρωμή', 'Doprava a platba'],
    'Shipping': ['Envío', 'Αποστολή', 'Doprava'],
    'Door to door, anywhere in Europe.': ['Puerta a puerta, a cualquier lugar de Europa.', 'Από πόρτα σε πόρτα, οπουδήποτε στην Ευρώπη.', 'Od dveří ke dveřím, kamkoli v Evropě.'],
    'Terms': ['Condiciones', 'Όροι', 'Podmínky'],
    '100% upfront': ['100% por adelantado', '100% προκαταβολή', '100% předem'],
    'Full payment before the machine ships.': ['Pago completo antes del envío de la máquina.', 'Πλήρης εξόφληση πριν από την αποστολή της μηχανής.', 'Plná platba před odesláním stroje.'],
    'We accept': ['Aceptamos', 'Δεχόμαστε', 'Přijímáme'],
    'Tether, bank transfer or Western Union.': ['Tether, transferencia bancaria o Western Union.', 'Tether, τραπεζικό έμβασμα ή Western Union.', 'Tether, bankovní převod nebo Western Union.'],
    'Top': ['Arriba', 'Πάνω', 'Nahoru'],
    'Video in action': ['Vídeo en funcionamiento', 'Βίντεο λειτουργίας', 'Video v provozu'],
    'Output': ['Producción', 'Απόδοση', 'Výkon'],
    'pcs/h': ['uds./h', 'τεμ./ώρα', 'ks/h'],
    'Price': ['Precio', 'Τιμή', 'Cena'],
    'Payment': ['Pago', 'Πληρωμή', 'Platba'],
    '100% before shipping': ['100% antes del envío', '100% πριν την αποστολή', '100% před odesláním'],
    'Close': ['Cerrar', 'Κλείσιμο', 'Zavřít'],
    'No.': ['N.º', 'Αρ.', 'Č.'],
    'details': ['detalles', 'λεπτομέρειες', 'podrobnosti'],
    'Details and order': ['Detalles y pedido', 'Λεπτομέρειες και παραγγελία', 'Podrobnosti a objednávka'],
    'Details →': ['Detalles →', 'Λεπτομέρειες →', 'Podrobnosti →'],
    'Price on request': ['Precio a consultar', 'Τιμή κατόπιν αιτήματος', 'Cena na dotaz'],
    'on request': ['a consultar', 'κατόπιν αιτήματος', 'na dotaz'],
    'ask': ['consultar', 'ρωτήστε', 'dotaz'],
    'Mechanical filling machine': ['Llenadora mecánica', 'Μηχανική μηχανή γεμίσματος', 'Mechanický plnicí stroj'],
    'Pneumatic filling machine': ['Llenadora neumática', 'Πνευματική μηχανή γεμίσματος', 'Pneumatický plnicí stroj'],
    'Pack loading machine, 2 rows': ['Encajetilladora, 2 filas', 'Μηχανή τοποθέτησης σε πακέτα, 2 σειρές', 'Stroj na plnění krabiček, 2 řady'],
    'Pack loading machine, 3 rows': ['Encajetilladora, 3 filas', 'Μηχανή τοποθέτησης σε πακέτα, 3 σειρές', 'Stroj na plnění krabiček, 3 řady'],
    'Wrapping machine': ['Envolvedora', 'Μηχανή περιτύλιξης', 'Balicí stroj'],
    'Shredder hopper': ['Tolva con desmenuzador', 'Χοάνη με θρυμματιστή', 'Zásobník s drtičem'],
    'layout 10–10 pcs': ['disposición 10–10 uds.', 'διάταξη 10–10 τεμ.', 'rozložení 10–10 ks'],
    'layout 7–6–7 pcs': ['disposición 7–6–7 uds.', 'διάταξη 7–6–7 τεμ.', 'rozložení 7–6–7 ks'],
    'wraps the pack in film': ['envuelve la cajetilla en film', 'τυλίγει το πακέτο με μεμβράνη', 'balí krabičku do fólie'],
    '24 V auger · two motors': ['sinfín 24 V · dos motores', 'κοχλίας 24 V · δύο μοτέρ', 'šnek 24 V · dva motory'],
    'Cigarette tube filling machine': ['Llenadora de tubos de cigarrillos', 'Μηχανή γεμίσματος σωληναρίων', 'Stroj na plnění cigaretových dutinek'],
    'Loading into packs': ['Encajetillado', 'Τοποθέτηση σε πακέτα', 'Plnění do krabiček'],
    'Film wrapping': ['Envoltura en film', 'Περιτύλιξη με μεμβράνη', 'Balení do fólie'],
    'Accessory for all machines': ['Accesorio para todas las máquinas', 'Αξεσουάρ για όλες τις μηχανές', 'Příslušenství ke všem strojům'],
    'Fills ready-made tubes with tobacco. You pour tobacco into the hopper, the machine feeds each tube onto the nozzle and fills it — the operator only stacks the finished cigarettes.': ['Llena con tabaco tubos ya hechos. Echas el tabaco en la tolva, la máquina coloca cada tubo en la boquilla y lo llena: el operario solo apila los cigarrillos terminados.', 'Γεμίζει έτοιμα σωληνάρια με καπνό. Ρίχνετε τον καπνό στη χοάνη, η μηχανή περνά κάθε σωληνάριο στο ακροφύσιο και το γεμίζει — ο χειριστής απλώς στοιβάζει τα έτοιμα τσιγάρα.', 'Plní hotové dutinky tabákem. Tabák nasypete do zásobníku, stroj nasadí každou dutinku na trysku a naplní ji — obsluha jen skládá hotové cigarety.'],
    'Lays finished cigarettes in rows, just like in an original pack — into a pack or a zip bag. Goes after the filling machine.': ['Coloca los cigarrillos terminados en filas, como en una cajetilla original: en cajetilla o en bolsa zip. Va después de la llenadora.', 'Τοποθετεί τα έτοιμα τσιγάρα σε σειρές, όπως σε αυθεντικό πακέτο — σε πακέτο ή σακουλάκι zip. Μπαίνει μετά τη μηχανή γεμίσματος.', 'Skládá hotové cigarety do řad jako v originální krabičce — do krabičky nebo zip sáčku. Zařazuje se za plnicí stroj.'],
    'Wraps the pack in film: roll, feed and cut — all on one machine.': ['Envuelve la cajetilla en film: bobina, alimentación y corte, todo en una máquina.', 'Τυλίγει το πακέτο με μεμβράνη: ρολό, τροφοδοσία και κοπή — όλα σε μία μηχανή.', 'Balí krabičku do fólie: role, podávání a řez — vše na jednom stroji.'],
    '24 V auger system with two motors: shreds and feeds tobacco evenly. Fits all our machines.': ['Sistema de sinfín de 24 V con dos motores: desmenuza y alimenta el tabaco de forma uniforme. Compatible con todas nuestras máquinas.', 'Σύστημα κοχλία 24 V με δύο μοτέρ: θρυμματίζει και τροφοδοτεί ομοιόμορφα τον καπνό. Ταιριάζει σε όλες τις μηχανές μας.', 'Šnekový systém 24 V se dvěma motory: drtí a rovnoměrně podává tabák. Hodí se ke všem našim strojům.'],
    'Auger': ['Sinfín', 'Κοχλίας', 'Šnek'],
    'Tube magazine': ['Cargador de tubos', 'Αποθήκη σωληναρίων', 'Zásobník dutinek'],
    'Piston · nozzle': ['Pistón · boquilla', 'Έμβολο · ακροφύσιο', 'Píst · tryska'],
    'Tray': ['Bandeja', 'Δίσκος', 'Zásobník']
  };
  for (var k2 in D2) if (D[k2]) D[k2] = D[k2].concat(D2[k2]);
  var norm = function (s) { return s.replace(/ /g, ' ').replace(/\s+/g, ' ').trim(); };
  var N = {}; for (var k in D) N[norm(k)] = D[k];

  var lang = 'en';
  var t = function (s) { if (lang === 'en') return s; var r = N[norm(String(s))]; return (r && r[SUP.indexOf(lang) - 1]) || s; };
  window.t = t;
  window.tbxFmt = function (n) { return n.toLocaleString(LOC[lang]); };

  var traduzir = function () {
    var h = document.documentElement; h.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang; b.setAttribute('aria-current', on ? 'true' : 'false');
      b.addEventListener('click', function () { guardar('tbx-lang', b.getAttribute('data-lang')); location.replace(location.pathname + location.hash); });
    });
    if (lang === 'en') return;
    document.title = t(document.title);
    var md = document.querySelector('meta[name="description"]'); if (md) md.content = t(md.content);
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, v;
    while ((n = w.nextNode())) {
      v = n.nodeValue; if (!v.trim()) continue;
      var r = t(v); if (r !== v) n.nodeValue = v.replace(/^(\s*)[\s\S]*?(\s*)$/, function (_, a, b) { return a + r + b; });
    }
    document.querySelectorAll('[aria-label],[alt],[title]').forEach(function (el) {
      ['aria-label', 'alt', 'title'].forEach(function (a) { var x = el.getAttribute(a); if (x) el.setAttribute(a, t(x)); });
    });
  };

  var h = document.documentElement;
  var definir = function (l) { lang = ok(l) || 'en'; };
  var q = ok(((location.search.match(/[?&]lang=([a-z]{2})/i) || [])[1] || '').toLowerCase());
  if (q) guardar('tbx-lang', q);
  var escolha = q || ok(ler('tbx-lang')), geo = ler('tbx-geo');

  var pLang = new Promise(function (res) {
    if (escolha) return res(escolha);
    if (geo !== null) return res(ok(geo) || nav());
    // First visit: ask Cloudflare where the IP is. Page stays hidden at most ~1.2 s.
    h.classList.add('i18n-espera');
    var feito = false, fim = function (l) { if (!feito) { feito = true; res(l); } };
    setTimeout(function () { fim(nav()); }, 1200);
    fetch('/cdn-cgi/trace', { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (tx) {
      var m = tx.match(/^loc=([A-Z]{2})$/m); var g = m ? (PAIS[m[1]] || '') : '';
      if (m) guardar('tbx-geo', g);
      fim(g || nav());
    }).catch(function () { fim(nav()); });
  });
  var pDom = new Promise(function (res) {
    if (document.readyState !== 'loading') return res();
    document.addEventListener('readystatechange', function () { if (document.readyState !== 'loading') res(); });
  });
  window.TBX_PRONTO = Promise.all([pLang, pDom]).then(function (r) {
    definir(r[0]); traduzir(); h.classList.remove('i18n-espera'); return lang;
  });
})();
