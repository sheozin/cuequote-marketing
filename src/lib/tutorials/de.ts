import type { Tutorial } from './types'

export const TUTORIALS_DE: Tutorial[] = [
  {
    slug: 'getting-started',
    title: 'Erste Schritte',
    description: 'Erstellen Sie Ihr CueQuote-Konto und versenden Sie Ihr erstes KI-gestütztes AV-Angebot in unter 10 Minuten.',
    duration: '5 Min.',
    difficulty: 'beginner',
    category: 'Grundlagen',
    mode: 'both',
    videoUrl: '/videos/cuequote-walkthrough-master.mp4',
    whatYouLearn: [
      'Wie Sie Ihr CueQuote-Konto erstellen',
      'Einrichtung Ihres Unternehmensprofils und Brandings',
      'Erstellung Ihres ersten KI-generierten Angebots',
      'Herunterladen eines professionellen PDFs',
    ],
    steps: [
      {
        title: 'Mit dem Kostenrechner beginnen (optional)',
        content: 'Wenn Sie unsicher sind, was Ihre Veranstaltung kosten sollte, öffnen Sie zuerst den AV-Kostenrechner auf cuequote.com. Wählen Sie das Land der Veranstaltung, legen Sie Teilnehmerzahl und Tage fest und wählen Sie Video, Licht und Bühne. Passt die Schätzung, klicken Sie auf „Mit dieser Schätzung fortfahren“. Ihre Konfiguration wird durch die Registrierung mitgenommen und Ihr erstes Angebot öffnet sich bereits ausgefüllt.',
        tip: 'Technik und Personal werden je Markt getrennt kalkuliert, sodass die Schätzung den tatsächlichen Veranstaltungsort abbildet statt eines globalen Mittelwerts.',
      },
      {
        title: 'Bei CueQuote registrieren',
        content: 'Rufen Sie app.cuequote.com auf und klicken Sie auf "Konto erstellen". Geben Sie Ihren vollständigen Namen, Ihre E-Mail-Adresse und ein Passwort (mindestens 8 Zeichen) ein. Sie erhalten eine Bestätigungs-E-Mail. Klicken Sie auf den Link, um Ihr Konto zu verifizieren. Der Bestätigungsbildschirm leitet Sie nach der Verifizierung automatisch weiter.',
        tip: 'Verwenden Sie Ihre geschäftliche E-Mail-Adresse, damit Kunden beim Versand von Angeboten einen professionellen Absender sehen.',
      },
      {
        title: 'Unternehmens-Onboarding abschließen',
        content: 'Wählen Sie nach der Verifizierung Ihrer E-Mail-Adresse „Wir senden Angebote“ oder „Wir holen Angebote ein“ (für Eventplaner). Geben Sie dann Firmenname, Land und Währung ein. Wenn Sie Angebote senden, beantworten Sie auch die Frage „Was bieten Sie an?“: AV-Technik und Crew, Eventvideo und Streaming, Dolmetschtechnik oder Andere Eventleistungen. Wenn Sie Andere Eventleistungen wählen oder „Ich habe eine Preisliste zum Hochladen“ ankreuzen, öffnet sich zuerst der Katalog, damit Sie Ihre Preise hinzufügen können. Der Schalter oben in der Seitenleiste zeigt danach Ihr Gewerk (AV, Video, Dolmetschen oder Leistungen) neben Planer. Das Gewerk ändern Sie in den Einstellungen im Tab Firma.',
      },
      {
        title: 'Firmenlogo hochladen',
        content: 'Gehen Sie in der Seitenleiste zu Einstellungen. Klicken Sie im Bereich Unternehmensprofil neben dem Logo-Platzhalter auf "Hochladen". Laden Sie eine PNG-, JPG- oder SVG-Datei hoch (max. 2 MB). Ihr Logo erscheint auf jedem Angebots-PDF und jeder Share-Seite und verleiht Ihren Angeboten ein professionelles Erscheinungsbild.',
        tip: 'Verwenden Sie ein quadratisches Logo mit transparentem Hintergrund für das beste Ergebnis auf hellen und dunklen PDF-Vorlagen.',
      },
      {
        title: 'Equipment zum Katalog hinzufügen',
        content: 'Gehen Sie in der Seitenleiste zu Katalog. Klicken Sie auf "Artikel hinzufügen" und geben Sie die Equipment-Details ein: Name, Kategorie (Audio, Video, Licht usw.), Standardeinheit (Tag, Stück, Set) und Standardpreis. Wenn die KI Angebote generiert, verwendet sie IHRE Katalogpreise anstelle generischer Schätzungen. Je mehr Artikel Sie hinzufügen, desto genauer werden Ihre Angebote.',
        tip: 'Beginnen Sie mit Ihren 10–20 am häufigsten angebotenen Artikeln. Sie können jederzeit weitere hinzufügen.',
      },
      {
        title: 'Erstes Angebot oder Budget erstellen',
        content: 'Ein neuer Workspace öffnet sich auf dem Startbildschirm. Tippen Sie auf die Art der Veranstaltung, geben Sie die Gästezahl ein und klicken Sie auf „Mein Angebot erstellen“ (Eventplaner sehen „Mein Budget erstellen“). Es dauert etwa eine Minute, das Ergebnis öffnet sich von selbst. Für eine eigene Beschreibung wählen Sie „Selbst beschreiben“ (Eventplaner: „Etwas anderes“). Für jedes weitere Angebot klicken Sie oben im Dashboard auf „Neues Angebot“ (Eventplaner: „Neues Budget“), beschreiben das Event und ergänzen Datum, Ort und Teilnehmerzahl.',
      },
      {
        title: 'Prüfen und anpassen',
        content: 'Nach der Generierung prüfen Sie die von der KI vorgeschlagenen Positionen, organisiert nach Kategorie (Audio, Video, Licht, Personal, Transport). Sie können Mengen und Preise bearbeiten, Artikel hinzufügen oder entfernen sowie Artikel als optional kennzeichnen. Wechseln Sie zum Tab "Bedingungen & Details", um Einschlüsse, Ausschlüsse, Zahlungsbedingungen und AGB für dieses spezifische Angebot anzupassen.',
      },
      {
        title: 'PDF herunterladen',
        content: 'Klicken Sie auf das Download-Symbol in der Angebotskopfzeile, um ein professionelles PDF zu erstellen. Ihre Markenfarbe, Ihr Logo, Ihre Firmendetails und alle Positionen werden in einem hochwertigen, mehrseitigen Dokument formatiert, mit Deckblatt, Equipment-Tabellen, Summen, Zahlungsplan, Unterschriftenblock für die Annahme sowie AGB.',
        tip: 'Testen Sie verschiedene PDF-Vorlagen (Modern, Bold, Classic, Minimal) in den Einstellungen, um die passende für Ihre Marke zu finden.',
      },
    ],
  },
  {
    slug: 'ai-proposal-generation',
    title: 'KI-Angebotserstellung',
    description: 'Lernen Sie, wie die KI von CueQuote Ihre Eventbeschreibung analysiert und eine vollständige Equipment-Liste mit präziser Preisgestaltung erstellt.',
    duration: '4 Min.',
    difficulty: 'beginner',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '/videos/getting-started.mp4',
    whatYouLearn: [
      'Wie Sie effektive Eventbeschreibungen für die KI verfassen',
      'Wie die KI Equipment auf Basis Ihres Katalogs auswählt',
      'Ihr monatliches KI-Generierungskontingent und wie Sie es nicht verschwenden',
      'Den Streaming-Generierungsprozess verstehen',
      'Wie der Eventkontext die generierten Bedingungen beeinflusst',
    ],
    steps: [
      {
        title: 'Neues Angebot starten',
        content: 'Klicken Sie in der Seitenleiste oder im Dashboard auf "Neues Angebot". Sie gelangen in den dreistufigen Assistenten: Beschreiben → Generieren → Prüfen. Im ersten Schritt teilen Sie der KI mit, worum es bei Ihrem Event geht.',
      },
      {
        title: 'Eine detaillierte Eventbeschreibung verfassen',
        content: 'Je mehr Details Sie angeben, desto besser das Ergebnis der KI. Nennen Sie: die Art des Events (Konferenz, Gala, Festival), spezifische Equipment-Anforderungen (z. B. "6 Sennheiser EW-D Lavaliermikrofone"), Raumgröße oder Layoutdetails sowie besondere Anforderungen (Streaming, Simultandolmetschen, Outdoor-Aufbau). Die KI folgt den Scoping-Regeln der AV-Branche: sie ergänzt automatisch Mischpulte, wenn Mikrofone angegeben sind, Videomischer für Multi-Source-Setups und Traversen für Overhead-Beleuchtung.',
        tip: 'Sie können das Briefing eines Kunden direkt in das Beschreibungsfeld einfügen. Die KI extrahiert daraus, was sie benötigt.',
      },
      {
        title: 'Eventdetails eingeben',
        content: 'Unterhalb der Beschreibung legen Sie Eventdatum, Veranstaltungsort/Stadt, erwartete Teilnehmerzahl und Dauer in Tagen fest. Diese Angaben helfen der KI, klügere Entscheidungen zu treffen: mehrtägige Events werden beim Personal mit der Anzahl der Tage multipliziert, große Events (500+ Teilnehmer) erhalten zusätzliche Sicherheitsüberlegungen, und der Veranstaltungsort hilft bei der Bestimmung der Transportanforderungen.',
      },
      {
        title: 'Anforderungsdateien anhängen',
        content: 'Laden Sie technische Rider als PDF, Gerätelisten in Excel, Event-Briefs in Word oder Bilder von Raumplänen zusammen mit Ihrer Eventbeschreibung hoch. CueQuote extrahiert den Text und übergibt ihn der KI als zusätzlichen Kontext, was präzisere Angebote ermöglicht.',
        tip: 'Kombinieren Sie eine kurze schriftliche Beschreibung mit einem angehängten Rider für beste Ergebnisse: die KI verbindet beide Quellen.',
      },
      {
        title: 'Kunden auswählen',
        content: 'Wählen Sie einen bestehenden Kunden aus oder überspringen Sie diesen Schritt. Wenn Sie einen Kunden auswählen, beeinflusst dessen Typ (Direct, Agency, Venue, Corporate) die von der KI generierten Zahlungsbedingungen. Agency-Kunden erhalten automatisch NET-30-Bedingungen, während Corporate-Kunden die Standard-Anzahlung von 50 % erhalten.',
        tip: 'Wenn Sie Kunden zuerst anlegen, werden deren Daten automatisch ins PDF übernommen: Name, Ansprechpartner, E-Mail, Telefon.',
      },
      {
        title: 'Währung auswählen',
        content: 'Wählen Sie im Dropdown die Währung für dieses Angebot (EUR, USD, GBP, PLN, AED, EGP, CHF). Diese kann von Ihrer Unternehmensstandardwährung abweichen, nützlich bei internationalen Kunden.',
      },
      {
        title: 'Bestätigen, bevor die KI startet',
        content: 'Bevor CueQuote Ihr Angebot generiert, erscheint ein Bestätigungsdialog: "Dies verbraucht 1 Ihrer X KI-Angebote in diesem Monat. Sie haben Y verbleibend in Ihrem <Plan>-Tarif." Jeder Tarif hat ein monatliches KI-Kontingent. Free: 3, Starter: 10, Pro: 40, Business: 120. Jede Generierung (einschließlich Wiederholungen) wird auf dieses Kontingent angerechnet, prüfen Sie daher Ihre Beschreibung vor der Bestätigung doppelt. Bei unbegrenzten Tarifen wird der Dialog übersprungen. Im Free-Tarif öffnet „Aus dem Katalog erstellen“ auch nach den 3 KI-Generierungen noch ein leeres Angebot, das Sie aus Ihrem Katalog füllen, solange Sie die 3 enthaltenen Angebote noch nicht erstellt haben. Lässt sich ein generiertes Angebot nicht speichern, hebt CueQuote es 24 Stunden lang in Ihrem Browser auf: Öffnen Sie erneut „Neues Angebot“, um es ohne weitere Generierung zu speichern.',
        tip: '30 zusätzliche Sekunden für eine präzisere Beschreibung sparen meist einen ganzen Slot: die KI belohnt Genauigkeit, und eine verschwendete Generierung kostet Sie ein komplettes Angebot aus Ihrem Monatskontingent.',
      },
      {
        title: 'Der KI bei der Generierung zusehen',
        content: 'Klicken Sie auf "Angebot generieren" und beobachten Sie, wie die KI Equipment-Positionen in Echtzeit streamt. Artikel erscheinen nach Kategorie geordnet mit Mengen, Einheiten und Preisen. Die KI verwendet Ihre Katalogartikel und -preise, wenn verfügbar, und schlägt marktübliche Preise für Artikel außerhalb Ihres Katalogs vor (mit geschätztem Preis gekennzeichnet). Eine laufende Gesamtsumme aktualisiert sich, während die Artikel eingehen.',
        tip: 'Die KI verwendet Claude Haiku für einfache Events (unter 50 Teilnehmern, ein Tag) und Claude Sonnet für komplexe, so werden Kosten optimiert, ohne Qualität einzubüßen.',
      },
      {
        title: 'Das generierte Angebot prüfen',
        content: 'Nach Abschluss der Generierung sehen Sie alle Positionen nach Kategorie gruppiert mit einer vollständigen Zwischensumme. Die KI generiert außerdem sinnvolle Einschlüsse (z. B. "Professioneller Auf- und Abbau"), Ausschlüsse (z. B. "Generator-Miete für Outdoor-Veranstaltungsort") und vorgeschlagene Zahlungsbedingungen basierend auf dem Eventkontext. Klicken Sie auf "Prüfen & Speichern", um das Angebot zu speichern und den vollständigen Editor zu öffnen.',
      },
      {
        title: 'Im Editor feinjustieren',
        content: 'Der Editor hat zwei Tabs: "Equipment" für Positionen (Mengen, Tage und Preise bearbeiten, Zeilen hinzufügen/entfernen) und "Bedingungen & Details" für Einschlüsse, Ausschlüsse, Zahlungsplan und AGB. Der Positionsbetrag ist Menge × Einzelpreis × Tage: Wenn Sie etwas länger mieten, ändern Sie die Tage, nicht den Preis. Alles, was die KI erzeugt hat, ist vollständig editierbar: Betrachten Sie es als intelligenten Ausgangspunkt, nicht als Endprodukt. Für einen Rabatt auf eine Position tragen Sie einen Prozentsatz unter Rabatt % ein: Der Einzelpreis bleibt Ihr Katalogpreis und der Kunde sieht den Rabatt.',
      },
    ],
  },
  {
    slug: 'customizing-pdf-templates',
    title: 'PDF-Vorlagen anpassen',
    description: 'Wechseln Sie zwischen 4 professionellen PDF-Stilen und verwenden Sie Ihre Markenfarbe für ein einheitliches Erscheinungsbild aller Angebote.',
    duration: '2 Min.',
    difficulty: 'beginner',
    category: 'Branding',
    mode: 'both',
    videoUrl: '/videos/pdf-templates.mp4',
    whatYouLearn: [
      'Die 4 PDF-Vorlagenstile und wann man welchen verwendet',
      'Wie die Markenfarbe das gesamte PDF beeinflusst',
      'Vorlagen vor dem Versand in der Vorschau ansehen',
    ],
    steps: [
      {
        title: 'Zu den Einstellungen gehen',
        content: 'Klicken Sie in der Seitenleiste auf "Einstellungen", um Ihre Unternehmenseinstellungen zu öffnen. Scrollen Sie zum Bereich "Angebots-Branding": hier steuern Sie das Erscheinungsbild jedes PDFs.',
      },
      {
        title: 'Markenfarbe festlegen',
        content: 'Klicken Sie auf die Farbauswahl oder geben Sie direkt einen Hex-Code ein. Ihre Markenfarbe prägt das gesamte PDF-Design: den Akzentstreifen oben, die Abschnittstitelbalken, Kategorie-Badges, die Hervorhebung des Gesamtbetrags, die Farben der Aufzählungspunkte und den Rand des Annahmekästchens. Wählen Sie eine Farbe, die Ihr Unternehmen repräsentiert.',
        tip: 'Testen Sie mit einer mittelgesättigten Farbe. Sehr helle Farben sind möglicherweise nicht sichtbar, und sehr dunkle Farben können zu schwer wirken.',
      },
      {
        title: 'PDF-Vorlage auswählen',
        content: 'Es werden vier Vorlagenkarten mit Mini-Vorschauen angezeigt. Modern: heller Hero-Bereich mit Karten und zebragestreiften Tabellen, klar und professionell. Bold: dunkler Hero-Bereich mit starker Betonung der Markenfarbe. Classic: traditioneller Briefkopf-Stil ohne Hero-Block, formal und zurückhaltend. Minimal: ultra-sauber mit dünnen Linien und maximalem Weißraum.',
      },
      {
        title: 'Jede Vorlage verstehen',
        content: 'Modern passt zu den meisten AV-Unternehmen: sie verbindet Professionalität mit visueller Wirkung. Bold ist ideal, wenn Ihre Markenfarbe markant ist und Sie Eindruck hinterlassen möchten. Classic eignet sich für Corporate-Kunden, die traditionelle Dokumentformate bevorzugen. Minimal funktioniert gut für High-End-Boutique-AV-Unternehmen.',
      },
      {
        title: 'Speichern und in Vorschau ansehen',
        content: 'Klicken Sie unten auf "Änderungen speichern". Öffnen Sie dann ein beliebiges Angebot und klicken Sie auf das Download-Symbol, um ein PDF zu erstellen. Öffnen Sie es, um Ihre Vorlage mit Ihrer Markenfarbe durchgängig angewendet zu sehen. Jedes neue Angebot verwendet diese Vorlage automatisch.',
      },
      {
        title: 'Vorlagen jederzeit wechseln',
        content: 'Sie können Vorlagen jederzeit in den Einstellungen ändern. Die Änderung wird sofort auf alle zukünftigen PDF-Downloads angewendet. Bereits geteilte Angebote verwenden die neue Vorlage beim nächsten Aufruf. So können Sie experimentieren, bis Sie das perfekte Erscheinungsbild gefunden haben.',
        tip: 'Testen Sie alle 4 Vorlagen mit einem echten Angebot, bevor Sie sich entscheiden. Die Mini-Vorschauen geben einen Hinweis, aber ein vollständiges PDF zu sehen, ist die beste Grundlage für die Wahl.',
      },
    ],
  },
  {
    slug: 'managing-equipment-catalog',
    title: 'Equipment-Katalog verwalten',
    description: 'Bauen Sie Ihre Equipment-Datenbank auf, damit die KI präzise Angebote mit Ihren tatsächlichen Preisen erstellt.',
    duration: '5 Min.',
    difficulty: 'intermediate',
    category: 'Setup',
    mode: 'av',
    videoUrl: '/videos/getting-started.mp4',
    whatYouLearn: [
      'Wie Sie Equipment-Artikel anlegen und organisieren',
      'Equipment-Kategorien verstehen',
      'Wie der Katalog KI-generierte Angebote antreibt',
      'Einkaufspreise und Margen für zugekauftes Equipment nachverfolgen',
      'Massenimport aus Tabellenkalkulationen',
    ],
    steps: [
      {
        title: 'Zum Katalog navigieren',
        content: 'Klicken Sie in der Seitenleiste auf „Katalog“. Sie sehen Ihre Geräteliste nach Kategorien geordnet. Ein neues AV-Unternehmen startet mit einem Starterkatalog zu CueQuote-Referenzpreisen für seinen Markt, jeder als „Referenzpreis“ markiert, damit Sie sofort ein erstes Angebot erstellen und senden können. Ändern Sie einen Preis auf Ihren eigenen Satz, und die Markierung verschwindet; ab dann kalkuliert die KI mit Ihrem Preis. Video- und Dolmetschtechnik-Firmen erhalten einen kürzeren Starterkatalog für ihr Gewerk. Andere Eventleistungen starten mit leerem Katalog: Laden Sie Ihre Preisliste hoch oder fügen Sie Artikel manuell hinzu.',
      },
      {
        title: 'Lassen Sie uns Ihre Preisliste laden',
        content: 'Klicken Sie auf „Preisliste hochladen“ und fügen Sie Ihre Preisliste als Tabelle, PDF, Word-Datei oder Foto hinzu. Wir lesen jeden Artikel mit Kategorie, Einheit und Preis aus und zeigen Ihnen einen Entwurf, meist in einer Minute, immer innerhalb von 24 Stunden. Sie können das Fenster solange schließen: Ein Hinweis auf der Katalogseite meldet, wenn er bereit ist. Prüfen Sie Namen, Einheiten und Preise, entfernen Sie Unerwünschtes und klicken Sie auf „Zum Katalog hinzufügen“. Nichts wird ohne Ihre Bestätigung hinzugefügt.',
        tip: 'Enthält Ihr Katalog noch die CueQuote-Referenzartikel, setzen Sie den Haken bei „CueQuote-Referenzartikel entfernen, die diese Liste nicht ersetzt“, damit nur Ihre eigenen Preise bleiben.',
      },
      {
        title: 'Ersten Artikel hinzufügen',
        content: 'Klicken Sie auf "Artikel hinzufügen" (oder die "+"-Schaltfläche). Geben Sie den Artikelnamen ein (z. B. "Sennheiser EW-D Lavaliermikrofon"), wählen Sie eine Kategorie (Audio), die Standardeinheit (Stk., Tag, Set, qm, Meter, Event, Fahrt) und den Standardmietpreis. Dies ist der Preis, den die KI verwendet, wenn sie diesen Artikel in ein Angebot aufnimmt.',
        tip: 'Verwenden Sie konkrete Modellbezeichnungen. "Sennheiser EW-D Lavalier" ist besser als "Funkmikrofon": es zeigt Kunden, dass Sie hochwertiges Equipment haben.',
      },
      {
        title: 'Kategorien verstehen',
        content: 'CueQuote hat 10 Equipment-Kategorien: Audio, Video, Licht, Simultandolmetschen, Streaming, Digital Signage, Bühne, Personal, Transport und Sonstiges. Die Kategorien bestimmen, wie Artikel in Angeboten und PDFs gruppiert werden. Die KI verwendet kategoriespezifische Scoping-Regeln: so ergänzt sie zum Beispiel automatisch ein Mischpult, wenn in der Kategorie Audio Mikrofone enthalten sind.',
      },
      {
        title: 'Genaue Standardpreise festlegen',
        content: 'Die Standardpreise sollten Ihre üblichen Miettarife widerspiegeln. Wenn die KI ein Angebot generiert, gleicht sie Artikel aus Ihrem Katalog anhand des Namens ab und verwendet Ihre Preise. Artikel, die nicht in Ihrem Katalog gefunden werden, erhalten geschätzte Marktpreise. Je mehr Artikel Sie mit korrekten Preisen hinzufügen, desto weniger müssen Sie nach der KI-Generierung nachbearbeiten.',
      },
      {
        title: 'Kosten und Margen verfolgen',
        content: 'Für Equipment, das Sie von anderen Anbietern zumieten, hinterlegen Sie Ihren Einkaufspreis im Katalog. Der Angebotseditor zeigt ein internes Margenpanel mit Umsatz, Kosten, Gewinn und Marge %, für Kunden niemals sichtbar. Lassen Sie die Kosten leer für Ihr eigenes Equipment.',
      },
      {
        title: 'Aus einer Tabellenkalkulation importieren',
        content: 'Für den Massenimport klicken Sie auf die Import-Schaltfläche und laden eine XLSX-Datei hoch. Ihre Tabelle sollte Spalten für Name, Kategorie, Einheit und Preis enthalten. Dies ist der schnellste Weg, Ihren Katalog zu füllen, wenn Sie bereits eine Equipment-Liste in Excel oder Google Sheets haben.',
      },
      {
        title: 'Aktive Artikel verwalten',
        content: 'Jeder Artikel hat einen Aktiv/Inaktiv-Schalter. Wird ein Artikel deaktiviert, bleibt er in Ihrer Datenbank, ist aber während der Angebotserstellung für die KI ausgeblendet. Nutzen Sie dies für saisonales Equipment oder vorübergehend nicht verfügbare Artikel. Sie können jederzeit reaktivieren.',
      },
      {
        title: 'Wie der Katalog die KI-Generierung speist',
        content: 'Wenn Sie ein Angebot erstellen, erhält die KI Ihren gesamten aktiven Katalog als Kontext. Sie gleicht Equipment aus der Eventbeschreibung mit Ihren Katalogartikeln ab und verwendet Ihre exakten Bezeichnungen und Preise. Wenn das Event etwas erfordert, das nicht im Katalog steht, fügt die KI es mit dem Präfix [CUSTOM] und einem geschätzten Preis hinzu; den Preis können Sie dann manuell anpassen.',
        tip: 'Ein Katalog mit 50–100 Artikeln deckt die meisten AV-Anforderungen ab. Beginnen Sie mit Ihrem Kern-Equipment und erweitern Sie ihn mit der Zeit.',
      },
    ],
  },
  {
    slug: 'client-management',
    title: 'Kundenverwaltung',
    description: 'Legen Sie Ihre Kunden an und organisieren Sie sie, damit Angebote automatisch mit deren Daten personalisiert werden.',
    duration: '3 Min.',
    difficulty: 'beginner',
    category: 'Grundlagen',
    mode: 'both',
    videoUrl: '/videos/client-management.mp4',
    whatYouLearn: [
      'Kundenprofile anlegen und bearbeiten',
      'Wie Kundentypen die KI-generierten Bedingungen beeinflussen',
      'Kunden mit Angeboten verknüpfen',
    ],
    steps: [
      {
        title: 'Zu Kunden gehen',
        content: 'Klicken Sie in der Seitenleiste auf "Kunden". Auf dieser Seite sehen Sie alle Ihre Kunden in einer durchsuchbaren Liste. Jede Kundenkarte zeigt Name, Ansprechpartner, E-Mail, Typ sowie die Anzahl der an ihn gesendeten Angebote.',
      },
      {
        title: 'Neuen Kunden anlegen',
        content: 'Klicken Sie auf "Kunden hinzufügen" und füllen Sie aus: Kunden-/Firmenname, Name des Ansprechpartners, E-Mail-Adresse, Telefonnummer und eventuelle Notizen. Alle diese Informationen erscheinen auf dem Angebots-PDF im Abschnitt "Angebot für"; achten Sie daher auf Korrektheit.',
      },
      {
        title: 'Den richtigen Kundentyp wählen',
        content: 'Wählen Sie einen von vier Typen: Direct (Endkunden, die Ihre Leistungen direkt buchen), Agency (Event-Agenturen, die die Kundenbeziehung betreuen), Venue (Hotels oder Veranstaltungsorte mit eigenem AV-Bedarf) oder Corporate (Unternehmen mit wiederkehrenden Eventprogrammen). Der Kundentyp ist nicht nur ein Etikett; er beeinflusst, wie die KI Zahlungsbedingungen generiert.',
        tip: 'Agency-Kunden erhalten automatisch NET-30-Zahlungsbedingungen (0 % Anzahlung, Restzahlung in 30 Tagen), da Agenturen typischerweise auf Rechnung zahlen. Corporate-Kunden erhalten die Standard-Anzahlung von 50 %.',
      },
      {
        title: 'Kunden mit Angeboten verknüpfen',
        content: 'Beim Erstellen eines neuen Angebots können Sie im Dropdown einen bestehenden Kunden auswählen. Name, Ansprechpartner, E-Mail und Telefon des Kunden erscheinen auf dem PDF-Deckblatt und im Abschnitt "Angebot für". Sie können auch direkt aus dem Angebotserstellungs-Workflow einen neuen Kunden anlegen.',
      },
      {
        title: 'Angebotsverlauf des Kunden ansehen',
        content: 'Klicken Sie auf einen beliebigen Kunden, um alle zugehörigen Angebote zu sehen. So erhalten Sie einen schnellen Überblick über die Geschäftsbeziehung: Anzahl der gesendeten Angebote, deren Status (Entwurf, gesendet, gewonnen, verloren) und Gesamtvolumen. Nützlich, wenn ein wiederkehrender Kunde nach einem neuen Angebot fragt.',
      },
      {
        title: 'Kundendaten bearbeiten',
        content: 'Klicken Sie auf die Bearbeiten-Schaltfläche auf einer Kundenkarte, um die Informationen zu aktualisieren. Änderungen wirken sich auf alle zukünftigen Angebote aus; bestehende Angebote behalten die Daten, die sie zum Zeitpunkt der Erstellung hatten. So bleiben versendete Angebote korrekt, selbst wenn sich die Kontaktdaten des Kunden ändern.',
      },
    ],
  },
  {
    slug: 'terms-details-editor',
    title: 'Bedingungen & Details-Editor',
    description: 'Passen Sie Einschlüsse, Ausschlüsse, Zahlungsbedingungen und AGB für jedes Angebot individuell an.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '/videos/sharing-and-tracking.mp4',
    whatYouLearn: [
      'Einschlüsse und Ausschlüsse pro Angebot bearbeiten',
      'Individuelle Zahlungsbedingungen festlegen',
      'AGB-Abschnitte verwalten',
      'Intelligente Warnungen zur Fehlervermeidung nutzen',
    ],
    steps: [
      {
        title: 'Tab "Bedingungen" öffnen',
        content: 'Öffnen Sie ein Angebot im Editor. Unterhalb der Kopfzeile sehen Sie zwei Tabs: "Equipment" (Standard, zeigt Positionen) und "Bedingungen & Details". Klicken Sie auf "Bedingungen & Details", um den Bedingungs-Editor zu öffnen. Jeder Abschnitt wird anhand Ihrer Eventbeschreibung von der KI vorausgefüllt oder aus Ihren Unternehmensstandards, wenn keine KI-Bedingungen generiert wurden.',
      },
      {
        title: 'Einschlüsse bearbeiten',
        content: 'Im Abschnitt "Was enthalten ist" ist alles aufgeführt, was Ihr Angebot abdeckt. Jeder Eintrag ist ein Textfeld; per Klick direkt bearbeiten. Einträge mit der X-Schaltfläche entfernen, neue mit "+ Einschluss hinzufügen" ergänzen. Typische Einschlüsse: oben gelistetes Equipment, professioneller Auf- und Abbau, technischer Support vor Ort, Equipment-Versicherung.',
      },
      {
        title: 'Ausschlüsse bearbeiten',
        content: 'Der Abschnitt "Was nicht enthalten ist" grenzt ab, was außerhalb des Leistungsumfangs liegt. Das verhindert spätere Streitigkeiten. Typische Ausschlüsse: Location-Gebühren und Genehmigungen, Stromanschlüsse über Standard hinaus, Content-Erstellung (Grafiken, Video), Änderungen weniger als 48 Stunden vor dem Event. Die KI fügt kontextspezifische Ausschlüsse hinzu: Outdoor-Events erhalten "Generator-Miete", internationale Events "Zoll und Einfuhrabgaben".',
        tip: 'Klare Ausschlüsse sind ebenso wichtig wie Einschlüsse. Sie schützen Sie vor Scope Creep und schaffen die richtigen Kundenerwartungen.',
      },
      {
        title: 'Zahlungsbedingungen festlegen',
        content: "Zwei Wege, die Anzahlung festzulegen: als Prozentsatz (0-100) oder als vereinbarter Betrag, umschaltbar mit dem kleinen Auswahlfeld daneben. Ein fester Betrag ist richtig, wenn die Zahl verhandelt und nicht berechnet wurde, und er bleibt unveraendert, wenn sich Positionen aendern. In beiden Faellen werden Anzahlung und Restbetrag als Geld neben Ihren Summen angezeigt, und die Zahlungsklausel in Ihren AGB schreibt sich selbst passend um, sodass ein Angebot nie zwei verschiedene Zahlen nennt. Haben Sie die Klausel selbst formuliert, bleibt sie unangetastet und ein Hinweis bietet die Aktualisierung an. Um den Preis auf mehr als zwei Zahlungen aufzuteilen, klicken Sie auf „Zahlung hinzufügen“. Jede Zahlung nach der Anzahlung hat einen eigenen Prozentsatz und Termin: eine Anzahl Tage vor der Veranstaltung, am Veranstaltungstag oder eine Anzahl Tage danach. Die Prozentsätze müssen 100 % ergeben, bevor etwas gespeichert wird; PDF, Freigabeseite und die Klausel Zahlungsbedingungen führen dann jede Zahlung mit ihrem Betrag auf. Ein Zahlungsplan funktioniert mit einer prozentualen Anzahlung; eine Anzahlung als fester Betrag behält die Aufteilung in zwei Zahlungen.",
      },
      {
        title: 'Auf-/Abbautage-Preisgestaltung',
        content: 'Konfigurieren Sie, wie Equipment an Auf- und Abbautagen berechnet wird. Wählen Sie 0 % (kostenlos), 50 % (halber Tarif) oder 100 % (voller Tarif) in den Einstellungen. Jedes Angebot kann den Standard überschreiben. Personal wird immer zum vollen Tagessatz für alle Tage berechnet.',
        tip: 'Die meisten AV-Unternehmen berechnen 50 % für Auf-/Abbautage; Kunden erwarten es, und es deckt ab, dass Ihr Equipment gebunden ist, ohne im Showbetrieb genutzt zu werden.',
      },
      {
        title: 'AGB bearbeiten',
        content: 'Der AGB-Bereich ist ein Akkordeon: klicken Sie auf einen Abschnittstitel, um ihn auszuklappen und zu bearbeiten. Standardabschnitte umfassen Gültigkeit, Zahlungsbedingungen, Stornierungsrichtlinie, Equipment & Schäden sowie Verfügbarkeit. Sie können Titel und Fließtext jedes Abschnitts bearbeiten, neue Abschnitte hinzufügen oder nicht benötigte entfernen.',
      },
      {
        title: 'Den Platzhalter {company_name} verwenden',
        content: 'Geben Sie in AGB-Texten {company_name} ein und er wird im PDF automatisch durch den tatsächlichen Namen Ihres Unternehmens ersetzt. Zum Beispiel: "Das gesamte Equipment bleibt Eigentum von {company_name}" wird im generierten PDF zu "Das gesamte Equipment bleibt Eigentum von AVE Events".',
      },
      {
        title: 'Auf Unternehmensstandards zurücksetzen',
        content: 'Jeder Abschnitt hat in der Kopfzeile einen Link "Auf Standard zurücksetzen". Ein Klick stellt diesen Abschnitt auf Ihre unternehmensweiten Standards zurück (in Einstellungen → Angebots-Standards festgelegt). Das ist nützlich, wenn Sie Bedingungen für einen Kunden angepasst haben und für einen anderen frisch starten möchten.',
      },
      {
        title: 'Auf intelligente Warnungen achten',
        content: 'Gelbe Warnbanner erscheinen oben im Tab "Bedingungen", wenn etwas Ihre Aufmerksamkeit verdient. Warnungen umfassen: 0 % Anzahlung bei Angeboten über 5.000 (riskant), leere Einschlüsse (können zu Streit führen), fehlende AGB (unprofessionell) sowie ein Veranstaltungsort, der von Ihrer Unternehmensadresse abweicht (internationale Bedingungen in Betracht ziehen). Diese Hinweise sind rein informativ; Sie können sie schließen, wenn sie nicht zutreffen.',
      },
    ],
  },
  {
    slug: 'sharing-tracking-proposals',
    title: 'Angebote teilen & nachverfolgen',
    description: 'Senden Sie Angebote an Kunden und verfolgen Sie, wann diese sie ansehen, annehmen oder ablehnen.',
    duration: '3 Min.',
    difficulty: 'beginner',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '/videos/sharing-and-tracking.mp4',
    whatYouLearn: [
      'Angebote per E-Mail versenden',
      'Per Link teilen',
      'Kundenengagement nachverfolgen',
      'Wie Kunden annehmen oder ablehnen',
    ],
    steps: [
      {
        title: 'Senden-Dialog öffnen',
        content: 'Klicken Sie im Angebots-Editor oben rechts auf die grüne Schaltfläche "Senden". Es öffnet sich ein Dialog, in dem Sie die E-Mail zu Ihrem Angebot verfassen können. Ist ein Kunde verknüpft, wird dessen E-Mail-Adresse vorausgefüllt.',
        tip: 'Im Free-Tarif kann eine neue Eventfirma ein Kundenangebot per E-Mail oder Link senden, mit dem CueQuote-Wasserzeichen. Es erneut zu senden ist kostenlos.',
      },
      {
        title: 'Personalisierte Begrüßung: automatisch ausgefüllt',
        content: 'CueQuote füllt automatisch eine personalisierte Begrüßung aus, die Ihren Kunden namentlich anspricht und den Angebotstitel erwähnt. Die E-Mail weist den Kunden darauf hin, den Link zur Überprüfung und Beantwortung zu nutzen, und wird mit Ihrem Firmennamen unterzeichnet. Sie können die Nachricht vor dem Senden bearbeiten oder löschen. Die E-Mail enthält Ihr Firmenlogo, Angebotsdetails, den Gesamtpreis und eine auffällige Schaltfläche „Angebot ansehen".',
      },
      {
        title: 'Senden oder Link kopieren',
        content: 'Klicken Sie auf "Senden", um die E-Mail zu versenden, oder auf das Link-Symbol, um die Share-URL zu kopieren. Der Share-Link funktioniert ohne Login: jeder mit dem Link kann das Angebot ansehen. Nutzen Sie die Option Link kopieren für WhatsApp, Slack oder andere Messaging-Kanäle.',
        tip: 'Der Angebotsstatus wechselt beim E-Mail-Versand automatisch auf "Gesendet".',
      },
      {
        title: 'Verfolgen, wann Kunden ansehen',
        content: 'Zurück im Dashboard und in der Angebotsliste sehen Sie Statusaktualisierungen. Öffnet ein Kunde Ihr Angebot, wechselt der Status auf "Angesehen" und Sie sehen das Datum der ersten Ansicht, das Datum der letzten Ansicht sowie die Gesamtzahl der Aufrufe. So wissen Sie, ob Ihr Angebot aktiv geprüft wird.',
      },
      {
        title: 'Kunde prüft das Angebot',
        content: 'Die Share-Seite zeigt eine professionelle, gebrandete Ansicht Ihres Angebots: Firmenkopf, Eventdetails, alle Equipment-Positionen nach Kategorie mit Preisen, Summen, Einschlüsse/Ausschlüsse, Zahlungsbedingungen und einen Notizbereich. Sie ist bewusst wie ein formales Geschäftsdokument gestaltet und nicht wie ein schlichter Kostenvoranschlag.',
      },
      {
        title: 'Kunde nimmt an oder lehnt ab',
        content: 'Am Ende der Share-Seite sieht der Kunde die Schaltflächen "Angebot annehmen" und "Ablehnen". Klickt er auf Annehmen, wechselt der Angebotsstatus in Ihrem Dashboard auf "Gewonnen". Lehnt er ab, wird er zu "Verloren". Sie werden über beide Antworten informiert, und der Status ist in der Angebotsliste sichtbar.',
      },
      {
        title: 'E-Signatur bei der Annahme',
        content: 'Bei der Annahme zeichnet der Kunde seine Unterschrift auf einer Zeichenfläche, gibt seinen vollständigen Namen ein und bestätigt, dass er den Bedingungen zustimmt. Die gezeichnete Unterschrift, der Zeitstempel und die Geräteinformationen werden als rechtlicher Nachweis gespeichert und erscheinen im heruntergeladenen PDF.',
      },
      {
        title: 'Kundenengagement verfolgen',
        content: 'Nachdem ein Kunde Ihr Angebot angesehen hat, zeigt der Angebots-Editor ein Analyse-Panel mit der Gesamtverweildauer, Scrolltiefe, Aufrufen, PDF-Downloads und einer Aufschlüsselung der Zeit pro Abschnitt. Nutzen Sie diese Erkenntnisse für eine effektive Nachverfolgung.',
      },
      {
        title: 'Jederzeit das PDF herunterladen',
        content: 'Klicken Sie auf das Download-Symbol in der Angebotskopfzeile, um das PDF zu erstellen. Das PDF enthält alles: Deckblatt mit Firmen-Branding, Leistungsumfang, Equipment-Tabellen nach Kategorie, Summen-Karte, Einschlüsse/Ausschlüsse, Zahlungsplan, Unterschriftenblock und vollständige AGB. Teilen Sie das PDF als Anhang oder drucken Sie es für persönliche Termine aus.',
      },
      {
        title: 'Risikobewertungsplan',
        content: 'Erstellen Sie eine KI-gestützte Risikobewertung für Ihr Event im Tab Risikoplan. Die KI analysiert Ihr Equipment, den Veranstaltungsort und die Teilnehmerzahl, um Risiken und Maßnahmenpläne in 8 Kategorien zu identifizieren: Geräteausfall, Stromausfall, Netzwerk, Dolmetschen, Wetter, Crew, Zeitplan und Sicherheit. Starter-Tarife erhalten 3 Basiskategorien; Pro schaltet alle 8 mit Bearbeitung und PDF-Einbindung frei.',
      },
      {
        title: 'Angebote regenerieren',
        content: 'Müssen Sie ein Angebot aktualisieren? Nutzen Sie Regenerieren im Mehr-Menü, anstatt ein neues zu erstellen. Wählen Sie Vollständig (alle Positionen ersetzen), Intelligent (Ihre Bearbeitungen beibehalten) oder Aus Datei (aktualisierte Spezifikation hochladen). Ihr Kunde, Termine, Veranstaltungsort und Konditionen bleiben erhalten. Die Regenerierung wird nicht auf Ihr monatliches Angebotskontingent angerechnet.',
      },
      {
        title: 'Ablauf-Erinnerungen gehen automatisch raus',
        content: 'Jedes neue Angebot hat ein Gültigkeitsdatum, standardmäßig 30 Tage im Voraus, im Reiter Bedingungen & Details. Passen Sie es an oder löschen Sie es für ein unbefristetes Angebot. Drei Tage vor diesem Datum schickt CueQuote Ihrem Kunden eine Erinnerung mit dem Link, im Namen Ihres Unternehmens und mit Antworten zurück an Sie, und setzt gleichzeitig einen Hinweis auf Ihr Dashboard. Verstreicht das Datum ohne Antwort, wechselt das Angebot auf Abgelaufen und der Kunde wird informiert.',
        tip: 'Verlängern Sie das Gültigkeitsdatum, wird die Erinnerung zurückgesetzt: ein nachverhandeltes Angebot bekommt so seinen eigenen Hinweis, statt still zu bleiben.',
      },
    ],
  },
  {
    slug: 'billing-subscription',
    title: 'Abrechnung & Abonnement',
    description: 'Verstehen Sie die Tarife von CueQuote, upgraden Sie Ihr Konto und verwalten Sie Ihre Abrechnung.',
    duration: '3 Min.',
    difficulty: 'intermediate',
    category: 'Konto',
    mode: 'both',
    videoUrl: '/videos/billing-and-subscriptions.mp4',
    whatYouLearn: [
      'Die 4 Abo-Tarife vergleichen',
      'Wie Sie auf einen kostenpflichtigen Tarif upgraden',
      'Zahlungsmethoden und Rechnungen verwalten',
    ],
    steps: [
      {
        title: 'Zu Abrechnung gehen',
        content: 'Klicken Sie in der Seitenleiste auf "Abrechnung". Die Abrechnungsseite zeigt Ihren aktuellen Tarif, die in diesem Monat verbrauchten Angebote und alle verfügbaren Tarife. Im Free-Tarif kann eine neue Eventfirma 3 Entwürfe erstellen und ein Kundenangebot senden oder herunterladen.',
      },
      {
        title: 'Tarife vergleichen',
        content: 'Vier Tarife stehen zur Auswahl: Free (3 Entwürfe und ein Kundenangebot für neue Eventfirmen), Starter für €29 pro Monat (10 KI-Generierungen/Monat, unbegrenzt Angebote, vollständiges Branding, Kundenverwaltung), Pro für €79 pro Monat (40 KI-Generierungen/Monat, unbegrenzt Angebote, individuelle Vorlagen, Analytics) und Business für €179 pro Monat (120 KI-Generierungen/Monat, unbegrenzt Angebote, API-Zugriff, Premium-Support). Wechseln Sie zwischen monatlicher und jährlicher Abrechnung; die jährliche spart 20 %.',
        tip: 'Ab Starter senden Sie Angebote und Rechnungen unbegrenzt und ohne CueQuote-Wasserzeichen an Kunden. Neue Eventfirmen haben ein kostenloses Kundenangebot mit Wasserzeichen und können ihre erste Zahlung innerhalb von 30 Tagen zurückverlangen.',
      },
      {
        title: 'Auf einen kostenpflichtigen Tarif upgraden',
        content: 'Klicken Sie bei einem kostenpflichtigen Tarif auf "Kostenlos starten". Sie werden zum Stripe Checkout weitergeleitet, wo Sie Ihre Zahlungsdaten eingeben. Ihr Abonnement beginnt sofort nach der Zahlung.',
        tip: 'Nach dem Upgrade erhalten Sie eine Bestätigungs-E-Mail mit Ihren Tarifdetails und Funktionen.',
      },
      {
        title: 'Geschenk- oder Startcode einlösen',
        content: 'Sie haben einen Geschenk- oder Startcode von CueQuote? Geben Sie ihn auf der Seite Abrechnung unter Geschenk- oder Startcode ein und klicken Sie auf Einlösen, oder tragen Sie ihn bei der Registrierung unter Haben Sie einen Geschenk- oder Startcode? ein. Der Tarif startet sofort, und die Karte zeigt, bis wann er läuft; danach wechselt das Konto zurück zu Free, sofern Sie kein Abo abschließen. Ein Startcode gilt nur für Unternehmen in seinem Land, tragen Sie also zuerst das Land Ihres Unternehmens unter Einstellungen, Firma ein.',
      },
      {
        title: 'Abonnement verwalten',
        content: 'Nach Abschluss des Abos klicken Sie auf "Abrechnung verwalten", um das Stripe Customer Portal zu öffnen. Hier können Sie Ihre Zahlungsmethode aktualisieren, frühere Rechnungen einsehen und herunterladen, zwischen Tarifen wechseln oder Ihr Abonnement kündigen. Alle Änderungen werden zum Ende des aktuellen Abrechnungszeitraums wirksam.',
      },
      {
        title: 'Rechnungen herunterladen',
        content: 'Klicken Sie im Stripe-Portal auf eine frühere Zahlung, um die Rechnung als PDF anzusehen und herunterzuladen. Die Rechnungen enthalten Firmenname, Adresse, USt-IdNr. und Zahlungsdetails, fertig für Ihre Buchhaltung.',
      },
      {
        title: 'Nutzung überwachen',
        content: 'Die Abrechnungsseite zeigt, wie viele Angebote Sie in diesem Monat verbraucht haben. Der Angebotszähler wird an Ihrem Abrechnungsdatum zurückgesetzt. Wenn Sie Ihr Limit erreichen, können Sie auf einen höheren Tarif upgraden.',
      },
    ],
  },
  {
    slug: 'client-portal',
    title: 'Kundenportal',
    description: 'Bieten Sie Ihren Kunden einen eigenen Zugang, um alle ihre Angebote und Rechnungen einzusehen.',
    duration: '2 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '/videos/client-portal.mp4',
    whatYouLearn: [
      'Wie sich Kunden für das Portal registrieren',
      'Was Kunden in ihrem Portal-Dashboard sehen',
      'Kundenzugang und Berechtigungen verwalten',
      'Kundenzugang bei Bedarf widerrufen',
    ],
    steps: [
      {
        title: 'Kundenregistrierung',
        content: 'Wenn Sie ein Angebot senden, erhält der Kunde eine Einladung zur Erstellung eines Portal-Kontos. Er klickt auf den Link in der E-Mail, legt ein Passwort fest und erhält Zugang zu seinem persönlichen Dashboard. Hat der Kunde bereits ein Konto, erscheint das neue Angebot automatisch.',
      },
      {
        title: 'Was Kunden sehen',
        content: 'Im Portal sehen Kunden ein Dashboard mit allen Angeboten und Rechnungen, die Sie mit ihnen geteilt haben. Jeder Eintrag zeigt Titel, Datum, Status und Gesamtbetrag. Kunden können jedes Angebot öffnen, um es zu prüfen, anzunehmen oder abzulehnen, das PDF herunterzuladen und Rechnungen einzusehen, alles an einem Ort.',
      },
      {
        title: 'Kundenzugang verwalten',
        content: 'Gehen Sie in Ihrem CueQuote-Dashboard zu Kunden und wählen Sie einen Kunden aus, um seinen Portal-Status zu sehen. Sie können die Einladung erneut senden, das Passwort zurücksetzen oder den Zugang vollständig widerrufen. Das Widerrufen des Zugangs deaktiviert die Anmeldung sofort; der Kunde kann Angebote und Rechnungen erst wieder einsehen, wenn Sie den Zugang wiederherstellen.',
      },
    ],
  },
  {
    slug: 'invoice-payments-corrections',
    title: 'Zahlungen & Rechnungskorrekturen',
    description: 'Teilzahlungen erfassen, Zahlungsverlauf verfolgen, Korrekturrechnungen ausstellen und Rechnungsstatus verwalten.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Rechnungen',
    mode: 'both',
    videoUrl: '/videos/invoice-payments.mp4',
    whatYouLearn: [
      'Voll- und Teilzahlungen auf Rechnungen erfassen',
      'Zahlungsverlauf einsehen und Bezahlt-Status zurücksetzen',
      'Korrekturrechnungen mit Vorher/Nachher-Nachverfolgung ausstellen',
      'Rechnungsstatus manuell ändern',
    ],
    steps: [
      {
        title: 'Zahlung erfassen',
        content: 'Öffnen Sie eine beliebige Rechnung und sehen Sie sich die Zusammenfassungs-Seitenleiste rechts an. Unter „Offener Betrag" klicken Sie auf die grüne Schaltfläche „Zahlung erfassen". Geben Sie den erhaltenen Betrag ein, wählen Sie das Datum, eine Zahlungsmethode (Überweisung, Bargeld, Karte, Scheck oder Sonstige) und optional eine Referenznummer. Klicken Sie auf „Zahlung speichern"; die Rechnung wird automatisch auf „Teilweise" gesetzt, wenn der Betrag unter dem Gesamtbetrag liegt, oder auf „Bezahlt", wenn vollständig beglichen.',
        tip: 'Sie können mehrere Teilzahlungen über die Zeit erfassen. Jede wird separat im Zahlungsverlauf unterhalb der Notizen nachverfolgt.',
      },
      {
        title: 'Zahlungsverlauf einsehen',
        content: 'Scrollen Sie unter den Notizbereich, um die Zahlungsverlauf-Karte zu sehen. Jede erfasste Zahlung zeigt den Betrag, das Datum, ein Zahlungsmethoden-Badge und Referenznotizen. Die Summe aller Zahlungen wird unten angezeigt. Sie können einzelne Zahlungseinträge löschen, falls diese fehlerhaft eingegeben wurden: klicken Sie auf das Papierkorb-Symbol neben der jeweiligen Zahlung.',
      },
      {
        title: 'Bezahlte Rechnung zurücksetzen',
        content: 'Wenn Sie eine Rechnung versehentlich als bezahlt markiert haben, sehen Sie in der Zusammenfassungs-Seitenleiste unter dem grünen „Bezahlt"-Badge den Link „Rückgängig: als unbezahlt markieren". Klicken Sie darauf und bestätigen Sie. Die Rechnung wird auf den korrekten Status basierend auf den tatsächlich erfassten Zahlungen zurückgesetzt: „Teilweise" bei vorhandenen Zahlungen, „Gesendet" bei vorherigem Versand oder andernfalls „Entwurf".',
      },
      {
        title: 'Rechnungsstatus ändern',
        content: 'Klicken Sie auf das farbige Status-Badge neben der Rechnungsnummer (z. B. „Entwurf", „Gesendet"). Ein Dropdown erscheint mit allen verfügbaren Status: Entwurf, Gesendet, Angesehen, Teilweise, Bezahlt, Überfällig und Storniert. Wählen Sie den neuen Status; er wird sofort gespeichert. Bei Wechsel zu „Gesendet" wird der Versandzeitstempel automatisch erfasst.',
        tip: 'Nutzen Sie dies, um Rechnungen manuell als „Überfällig" zu markieren oder einen Status bei Bedarf zurückzusetzen.',
      },
      {
        title: 'Korrekturrechnung ausstellen',
        content: 'Klicken Sie auf einer versendeten oder bezahlten Rechnung oben auf Rechnung korrigieren. Geben Sie den Grund ein (zum Beispiel "Zusätzliche Positionen, ein Preis korrigiert") und klicken Sie auf Korrektur erstellen. Die Korrekturrechnung erhält eine eigene Nummer, KOR-0001 für Unternehmen in Polen, Deutschland, Österreich und der Schweiz (sonst COR-0001), und enthält alle Positionen der ursprünglichen Rechnung.',
      },
      {
        title: 'Korrektur bearbeiten',
        content: 'Bearbeiten Sie die Positionen genau wie in einem Angebot: Klicken Sie auf eine Position, um Text, Menge, Tage oder Preis zu ändern, fügen Sie Artikel aus dem Katalog hinzu oder löschen Sie eine Position. Geänderte Positionen sind als GEÄNDERT markiert, mit durchgestrichenem alten Betrag, neue als NEU, und entfernte bleiben als ENTFERNT mit der Schaltfläche Wiederherstellen sichtbar.',
        tip: 'In ein Zahlenfeld klicken und wieder hinaus ändert nichts. Gespeichert wird nur, was Sie eintippen.',
      },
      {
        title: 'Prüfen, was der Kunde zahlt',
        content: 'In der Zusammenfassung zeigt Bezahlt unter INV-xxxx, was der Kunde auf die ursprüngliche Rechnung bereits gezahlt hat, und der offene Betrag ist nur die Differenz. Ist die neue Summe niedriger als das Bezahlte, zeigt die Rechnung stattdessen ein Guthaben für den Kunden.',
      },
      {
        title: 'Versenden und Zahlung erfassen',
        content: 'Versenden Sie die Korrekturrechnung. PDF und E-Mail nennen die korrigierte Rechnung mit Datum, und die ursprüngliche Rechnung verschickt keine Erinnerungen mehr. Zahlt der Kunde die Differenz, klicken Sie auf der Korrekturrechnung auf Zahlung erfassen. Erfassen Sie die Zahlung auf die ursprüngliche Rechnung nie ein zweites Mal.',
        tip: 'Polen: Korrekturen können noch nicht aus CueQuote an KSeF gesendet werden. Bitte wie gewohnt übermitteln.',
      },
    ],
  },
  {
    slug: 'invoicing',
    title: 'Rechnungen erstellen',
    description: 'Erstellen Sie professionelle Rechnungen aus Ihren angenommenen Angeboten mit Ihren Zahlungsdetails und versenden Sie sie an Kunden.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Rechnungen',
    mode: 'both',
    videoUrl: '/videos/invoicing.mp4',
    whatYouLearn: [
      'Wie Sie Rechnungen aus Angeboten erstellen',
      'Einrichtung Ihrer Zahlungsmethoden (Bank, PayPal)',
      'Rechnungen versenden und Zahlungen nachverfolgen',
      'Anzahlungs- vs. Gesamtrechnungen',
      'Auf-/Abbautage-Preisgestaltung',
    ],
    steps: [
      {
        title: 'Zahlungsmethoden hinzufügen',
        content: 'Gehen Sie zu Einstellungen → Tab Zahlungen. Klicken Sie auf „Zahlungsmethode hinzufügen" und geben Sie Ihre Bankdaten ein (Kontoinhaber, Bank, IBAN, SWIFT) oder Ihre PayPal-E-Mail. Diese Angaben erscheinen auf jeder Rechnung, die Sie versenden. Sie können mehrere Methoden hinzufügen und eine als Standard festlegen.',
        tip: 'Fügen Sie mindestens ein Bankkonto hinzu; die meisten B2B-Kunden bevorzugen Banküberweisung für AV-Equipment-Zahlungen.',
      },
      {
        title: 'Rechnung aus einem Angebot erstellen',
        content: "Öffnen Sie ein gesendetes oder angenommenes Angebot und klicken Sie im Kopfbereich auf „Rechnung erstellen“. Wählen Sie „Anzahlungsrechnung erstellen“ für die festgelegte Anzahlung (Prozentsatz oder fester Betrag), „Restbetragsrechnung erstellen“ für alles danach oder eine Proforma-Rechnung. Hat das Angebot einen Zahlungsplan, erhält jede spätere Zahlung eine eigene Schaltfläche, etwa „Rechnung für Zahlung 2 von 3 erstellen“, und die Rechnung trägt die abgerechnete Zahlung im Titel, damit der Kunde weiß, welchen Teil er bezahlt. CueQuote übernimmt Kundendaten und Preise aus dem Angebot. Anzahlungs-, Restbetrags- und Zahlungsrechnungen haben je eine einzige Position, die den Anteil und das Angebot nennt, etwa „Anzahlung 50 % auf das Angebot:“, „Restzahlung 50 % auf das Angebot:“ oder „Zahlung 2 von 3, 30 % auf das Angebot:“ gefolgt vom Angebotstitel, statt jeder Position zu einem anteiligen Preis. Die Zusammenfassung ordnet den Anteil in den ganzen Auftrag ein: „Gesamter Auftragswert“, dann „Abzüglich erhaltener Anzahlung“ („Abzüglich berechneter, noch nicht erhaltener Anzahlung“, solange die Anzahlung offen ist) oder „Abzüglich früherer Zahlungen“, dann „Diese Restzahlung“ oder „Zahlung 2 von 3“ mit dem Prozentsatz. Eine Zahlung in der Mitte eines Zahlungsplans zeigt außerdem „Abzüglich späterer Zahlungen, gesondert berechnet“. Nur „Gesamtrechnung erstellen (100%)“ übernimmt alle Positionen.",
      },
      {
        title: "Den Kunden nicht doppelt belasten",
        content: "Hat das Angebot bereits Rechnungen, zeigt „Gesamtrechnung erstellen (100%)“ zuerst eine Warnung: „Für dieses Angebot gibt es bereits Rechnungen“. Sie listet jede bereits erstellte Rechnung und den Betrag „Noch zu berechnen“ auf und bietet zuerst die Rechnung für den Rest an: „Restbetragsrechnung erstellen“ oder die nächste Zahlung, etwa „Rechnung für Zahlung 2 von 3 erstellen“. „Trotzdem Gesamtrechnung erstellen“ bleibt verfügbar, wenn Sie es wirklich so wollen. Wer aus einer Proforma, deren Angebot bereits berechnet ist, die Rechnung ausstellt, sieht dieselbe Liste unter „Zu diesem Angebot bereits erstellte Rechnungen“, mit „Rechnung trotzdem ausstellen“.",
        tip: "Ersetzen Sie frühere Rechnungen durch eine Gesamtrechnung? Stornieren oder korrigieren Sie diese zuerst, damit der Kunde nie doppelt zahlt.",
      },
      {
        title: 'Rechnung prüfen und anpassen',
        content: "Der Rechnungseditor öffnet sich mit vorausgefüllten Daten aus dem Angebot. Prüfen Sie die Rechnungsnummer (automatisch generiert als INV-0001, INV-0002...), Ausstellungsdatum, Fälligkeitsdatum und Positionen. Sie können jedes Feld bearbeiten, Artikel hinzufügen oder entfernen sowie Mengen oder Preise anpassen. Füllen Sie „Leistungsdatum“ nur aus, wenn es vom Ausstellungsdatum abweicht. Eine Rechnung, die Sie mit „Neue Rechnung“ von Grund auf erstellen, beginnt mit dem Standard-Mehrwertsteuersatz des Landes Ihres Unternehmens, für den Kunden genauso angepasst wie bei Angeboten. Bei Unternehmen in Polen wird ein „Leistungsdatum“, das vom Ausstellungsdatum abweicht, auch an KSeF übermittelt.",
      },
      {
        title: 'Zahlungsmethode auswählen',
        content: 'Wählen Sie im Dropdown aus, welche Zahlungsmethode auf der Rechnung angezeigt werden soll. Die Details der gewählten Methode (IBAN, SWIFT usw.) erscheinen im Abschnitt „Zahlungshinweise" des Rechnungs-PDFs zusammen mit der Rechnungsnummer als Referenz.',
      },
      {
        title: 'Rechnungs-PDF herunterladen',
        content: 'Klicken Sie auf die Download-Schaltfläche, um ein professionelles Rechnungs-PDF zu erstellen. Es enthält Ihr Unternehmens-Branding, eine formelle „RECHNUNG"-Kopfzeile, Positionstabelle, Summen mit MwSt., Zahlungshinweise mit Ihren Bankdaten und eine Referenznummer. Wenn eine Rechnung als bezahlt markiert ist, erscheint ein grünes „BEZAHLT"-Wasserzeichen.',
      },
      {
        title: 'Rechnung senden und nachverfolgen',
        content: 'Klicken Sie auf „Senden", um die Rechnung per E-Mail an Ihren Kunden zu versenden, mit dem PDF im Anhang. CueQuote ergänzt automatisch eine personalisierte Begrüßung mit dem Namen Ihres Kunden. Der Rechnungsstatus wechselt von Entwurf auf Gesendet, und CueQuote zeigt, an wen die Rechnung ging, und bestätigt, dass das PDF angehängt war. Um eine auf anderem Weg zugestellte Rechnung zu erfassen, öffnen Sie in Ihrer Rechnungsliste das Drei-Punkte-Menü neben dem Entwurf und wählen „Als gesendet markieren (ohne E-Mail)“: Der Status wechselt auf Gesendet, und es wird keine E-Mail verschickt. Sobald Sie die Zahlung erhalten, klicken Sie auf „Als bezahlt markieren", um sie zu erfassen. Sie können auch Teilzahlungen erfassen.',
        tip: 'Bitten Sie Ihre Kunden in einer Notiz, die Rechnungsnummer als Zahlungsreferenz anzugeben; das erleichtert den Abgleich erheblich.',
      },
      {
        title: 'Auf-/Abbautage-Preisgestaltung',
        content: 'CueQuote unterscheidet zwischen Eventtagen und Aufbau- (Installation) sowie Abbautagen (Demontage). Equipment wird an Auf-/Abbautagen zu einem konfigurierbaren Satz berechnet: 0 % (kostenlos), 50 % (halber Tarif) oder 100 % (voller Tarif). Personal wird immer zum vollen Tagessatz für alle Tage berechnet. Ihren Unternehmensstandard legen Sie unter Einstellungen > Angebote fest.',
        tip: 'In Polen sind 50 % Equipment-Satz an Aufbautagen üblich. Im Golf und MENA-Raum sind 100 % typisch. Legen Sie Ihren Standard einmal fest und vergessen Sie es.',
      },
      {
        title: 'Eine Proforma erstellen, wenn es kein Angebot gibt',
        content: "Eine Proforma fordert Zahlung, ohne eine Steuerrechnung zu sein, genau das Richtige für eine Anzahlung auf telefonisch vereinbarte Arbeit. Klicken Sie auf der Rechnungsseite auf Neue Proforma und füllen Sie sie aus wie eine Rechnung. Sie erhält eine eigene PI-Nummer, damit Ihre INV-Serie lückenlos bleibt, sie verweigert Zahlungen und wird nie an KSeF übermittelt. Bestätigt der Kunde, erstellt In Rechnung umwandeln eine echte Rechnung mit der nächsten Nummer Ihrer Serie und dem heutigen Datum und hält die Proforma damit verknüpft. Hat ihr Angebot bereits Rechnungen, listet CueQuote diese vor dem Ausstellen auf, damit der Kunde nicht doppelt belastet wird.",
        tip: 'Wandeln Sie bei der Bestätigung um, nicht beim Versand. Der Steuerzeitpunkt ist die Zusage des Kunden, und ein zu frühes Umwandeln vergibt eine Nummer für Arbeit, die vielleicht nicht stattfindet.',
      },
      {
        title: "Rechnungswährung wählen",
        content: "Jede Rechnung und Proforma hat eine eigene Währung, festgelegt unter Details. Sie beginnt mit der Standardwährung aus den Einstellungen, aber Sie können für ein Dokument eine andere wählen, ohne Ihren Standard zu ändern, etwa USD für einen Kunden, während Ihre Buchhaltung in EGP bleibt. Im Entwurf können Sie sie noch ändern: CueQuote zeigt jede Position zum heutigen Kurs umgerechnet und ändert nichts, bevor Sie bestätigen. Eine aus einem Angebot erstellte Rechnung behält dessen Währung, ändern Sie also das Angebot.",
        tip: "Wählen Sie die Währung, bevor Sie Positionen hinzufügen. Eine spätere Änderung rechnet die Preise zum heutigen Kurs um, was nicht der mit dem Kunden vereinbarte Betrag sein muss.",
      },
    ],
  },
  {
    slug: 'team-management',
    title: 'Teamverwaltung',
    description: 'Laden Sie Teammitglieder ein, weisen Sie Rollen zu und arbeiten Sie gemeinsam an Angeboten in Ihrem Unternehmen.',
    duration: '3 Min.',
    difficulty: 'intermediate',
    category: 'Konto',
    mode: 'both',
    videoUrl: '/videos/team-management.mp4',
    whatYouLearn: [
      'Wie Sie Teammitglieder zu Ihrem Workspace einladen',
      'Die fünf Rollen und was jede darf',
      'Teammitglieder verwalten und entfernen',
      'Wie Daten beim Beitritt eines Mitglieds migriert werden',
    ],
    steps: [
      {
        title: 'Teamseite aufrufen',
        content: 'Gehen Sie in der Seitenleiste zu Team. Sie sehen eine Liste aller aktuellen Teammitglieder mit Namen, E-Mail-Adressen, Rollen und dem Beitrittsdatum.',
      },
      {
        title: 'Neues Mitglied einladen',
        content: 'Klicken Sie auf „Mitglied einladen" und geben Sie die E-Mail-Adresse der Person ein. Wählen Sie eine Rolle: Owner (Vollzugriff einschließlich Abrechnung), Admin (Vollzugriff außer Abrechnung), Sales (Angebote erstellen, Kunden und Katalog verwalten) oder Viewer (nur Dashboard-Lesezugriff). Die Rolle Warehouse (Lager) erscheint in dieser Liste, sobald Sie sie unter Einstellungen, Funktionen einschalten.',
        tip: 'Verwenden Sie die Sales-Rolle für Ihr Angebotsteam; sie können Angebote erstellen und Kunden verwalten, aber keine Abrechnungs- oder Unternehmenseinstellungen ändern.',
      },
      {
        title: 'Teammitglied tritt bei',
        content: 'Die eingeladene Person erhält eine E-Mail mit einem Link. Hat sie bereits ein CueQuote-Konto, klickt sie auf den Link, meldet sich an und sieht eine Seite zum Annehmen/Ablehnen. Ist sie neu, registriert sie sich zuerst und nimmt dann die Einladung an.',
      },
      {
        title: 'Ein Workspace wird hinzugefügt, nicht zusammengeführt',
        content: 'Wenn ein Teammitglied Ihre Einladung annimmt, wird Ihr Unternehmen ein weiterer Workspace, dem es angehört. Sein eigenes Unternehmen und alle zugehörigen Daten bleiben genau so erhalten, wie sie waren: Nichts wird verschoben oder gelöscht. Seine Rolle in Ihrem Team ergibt sich aus der Einladung. Es wechselt über das Workspace-Menü in der Seitenleiste zwischen den Workspaces, das erscheint, sobald es zwei oder mehr Workspaces hat.',
        tip: 'Das bedeutet, neue Mitarbeiter können weiterhin auf ihrem eigenen Konto Angebote erstellen und bei Bedarf einfach über das Workspace-Menü zu Ihrem Team wechseln.',
      },
      {
        title: 'Rollen ändern oder Mitglieder entfernen',
        content: 'Klicken Sie auf ein Teammitglied, um dessen Rolle zu ändern oder es aus Ihrem Workspace zu entfernen. Nur Owner können andere Teammitglieder verwalten. Das Entfernen eines Mitglieds entzieht sofort den Zugriff.',
      },
      {
        title: 'Lagerpersonal die Lager-Rolle geben',
        content: 'Schalten Sie die Lager-Rolle unter Einstellungen, Funktionen ein und laden Sie Ihr Lagerpersonal als Lager ein. Es sieht Aufträge, Inventar, Crew, Katalog und Lieferanten: was zu packen ist, Ein- und Ausscannen, Rückgaben, wer auf welchem Auftrag ist und wie Lieferanten erreichbar sind. Preise, Kosten, Angebote und Rechnungen sieht es nie, und das setzt das System durch, nicht nur die Oberfläche. Wird die Funktion später ausgeschaltet, sind keine neuen Lager-Einladungen mehr möglich, bestehende Mitglieder bleiben unverändert, und die Einstellungen zeigen, wer die Rolle noch hat.',
      },
    ],
  },
  {
    slug: 'scope-templates',
    title: 'Scope-Vorlagen',
    description: 'Speichern und verwenden Sie Angebotskonfigurationen für wiederkehrende Eventtypen wieder, um schneller Angebote zu erstellen.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '/videos/scope-templates.mp4',
    whatYouLearn: [
      'Vorlagen von Grund auf erstellen',
      'Bestehende Angebote als Vorlage speichern',
      'Scope-only vs. vollständige Vorlagen (mit Positionen)',
      'Vorlagen nutzen, um schneller Angebote zu erstellen',
    ],
    steps: [
      {
        title: 'Vorlagenseite aufrufen',
        content: 'Gehen Sie in der Seitenleiste zu Vorlagen. Hier sehen Sie alle gespeicherten Vorlagen mit Eventtyp, Beschreibung, Teilnehmerbereich und ob sie vorkonfigurierte Positionen enthalten.',
      },
      {
        title: 'Vorlage von Grund auf erstellen',
        content: 'Klicken Sie auf „Neue Vorlage" und konfigurieren Sie Eventtyp, Name, Beschreibung und Teilnehmerbereich. Optional können Sie Positionen mit Mengen und Preisen hinzufügen, um eine vollständige Vorlage zu erstellen.',
        tip: 'Beginnen Sie mit Ihrem häufigsten Eventtyp: Konferenzen, Gala-Dinners oder Produktpräsentationen. Jede Vorlage spart Ihnen 5–10 Minuten pro Angebot.',
      },
      {
        title: 'Angebot als Vorlage speichern',
        content: 'Öffnen Sie ein fertiges Angebot im Editor und klicken Sie auf „Als Vorlage speichern". Alle Positionen, Mengen und Preise werden übernommen. Geben Sie einen aussagekräftigen Namen ein und speichern Sie.',
      },
      {
        title: 'Vorlage beim Erstellen eines Angebots verwenden',
        content: 'Beim Erstellen eines neuen Angebots erscheinen Ihre Vorlagen als Schnellstart-Karten über dem Beschreibungsfeld. Klicken Sie auf eine, um Beschreibung und Einstellungen vorzufüllen. Handelt es sich um eine vollständige Vorlage mit Positionen, können Sie die KI-Generierung komplett überspringen.',
      },
      {
        title: 'Scope-only vs. vollständige Vorlagen',
        content: 'Scope-only-Vorlagen füllen die Eventbeschreibung vor, nutzen aber dennoch die KI, um die Equipment-Liste zu generieren. Vollständige Vorlagen enthalten vorkonfigurierte Positionen und überspringen die KI-Generierung; klicken Sie auf „Vorlage verwenden" für ein sofortiges Angebot ohne KI-Kosten.',
        tip: 'Verwenden Sie vollständige Vorlagen für Events, die Sie jedes Mal identisch anbieten (z. B. einen Standard-Konferenzraum-Aufbau). Verwenden Sie Scope-only-Vorlagen, wenn die Beschreibung ähnlich ist, aber das Equipment variiert.',
      },
    ],
  },
  {
    slug: 'smart-suggestions',
    title: 'Intelligente Vorschläge',
    description: 'CueQuote analysiert Ihre bisherigen Angebote, um fehlende Artikel vorzuschlagen, Preisinkonsistenzen zu erkennen und Kataloglücken zu identifizieren.',
    duration: '3 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '/videos/smart-suggestions.mp4',
    whatYouLearn: [
      'Intelligente Vorschläge in Angeboten aktivieren',
      'Häufig verwendete Artikel hinzufügen, die möglicherweise fehlen',
      'Preise anhand Ihrer historischen Durchschnittswerte anpassen',
      'Ihren Katalog aus echten Angebotsdaten erweitern',
    ],
    steps: [
      {
        title: 'Intelligente Vorschläge aktivieren',
        content: 'Öffnen Sie ein beliebiges Angebot und sehen Sie sich die Tab-Leiste an (Equipment | Bedingungen & Details | Risikoplan). Auf der rechten Seite finden Sie einen Glühbirnen-Toggle „Smart". Klicken Sie darauf, um Vorschläge zu aktivieren; er wird bernsteinfarben, wenn aktiv. Ihre Einstellung wird automatisch gespeichert und gilt für alle Angebote.',
        tip: 'Intelligente Vorschläge benötigen mindestens 3 gesendete Angebote mit ähnlichen Artikeln, um aussagekräftige Empfehlungen zu generieren. Je mehr Angebote Sie erstellen, desto intelligenter wird es.',
      },
      {
        title: 'Fehlende Artikel prüfen',
        content: 'Klicken Sie auf das Banner „Intelligente Vorschläge" über der Equipment-Tabelle, um es aufzuklappen. Der Tab „Fehlende Artikel" zeigt Artikel, die Sie häufig in ähnlichen Angeboten verwenden, aber in diesem noch nicht hinzugefügt haben. Jeder Vorschlag zeigt einen Konfidenzprozentsatz (z. B. „85 %" bedeutet, dass Sie ihn in 85 % Ihrer vergangenen Angebote verwenden), durchschnittliche Preise aus Ihrer Historie und mit welchen aktuellen Artikeln er üblicherweise kombiniert wird. Klicken Sie auf „Hinzufügen", um einen Vorschlag mit seinem Durchschnittspreis einzufügen.',
      },
      {
        title: 'Preishinweise prüfen',
        content: 'Wechseln Sie zum Tab „Preisanpassung". Hier werden Artikel in Ihrem aktuellen Angebot markiert, die mehr als 15 % über oder unter Ihrem üblichen Preis liegen. Jeder Hinweis zeigt Ihren aktuellen Preis im Vergleich zum historischen Durchschnitt sowie die Min-Max-Spanne aus vergangenen Angeboten. Ein roter Pfeil bedeutet, dass Sie mehr als üblich berechnen; ein grüner weniger. Klicken Sie auf „Durchschnitt verwenden", um Ihren historischen Durchschnittspreis anzuwenden.',
        tip: 'Dies ist besonders nützlich, wenn Sie Artikel über mehrere Angebote wiederverwenden; es erkennt versehentliche Preisänderungen oder veraltete Tarife.',
      },
      {
        title: 'Kataloglücken füllen',
        content: 'Der Tab „Zum Katalog hinzufügen" zeigt Artikel, die Sie in 2 oder mehr Angeboten verwendet, aber nie in Ihren Equipment-Katalog aufgenommen haben. Jeder Eintrag zeigt, wie oft Sie ihn verwendet haben, und den Durchschnittspreis. Klicken Sie auf „Zum Katalog hinzufügen", um einen Katalogeintrag mit dem vorausgefüllten Durchschnittspreis zu erstellen; beim nächsten Mal können Sie ihn aus Ihrem Katalog auswählen, anstatt ihn manuell einzugeben.',
      },
    ],
  },
  {
    slug: 'inventory-management',
    title: 'Inventar und QR-Etiketten',
    description: 'Geben Sie jedem Gerät, das Sie besitzen, eine Anlagennummer und ein QR-Etikett, und führen Sie für jede Einheit Status und vollständigen Verlauf. Und sehen Sie, was Ihre Angebote reservieren und was an jedem Tag frei ist.',
    duration: '12 Min.',
    difficulty: 'intermediate',
    category: 'Setup',
    mode: 'av',
    whatYouLearn: [
      'Erfasste Einheiten oder Sammelposten für jeden Katalogartikel wählen',
      'Inventar einrichten: mit Stückzahlen, eingefügten Seriennummern oder CSV-Import',
      'QR-Etiketten auf A4-Bögen oder Etikettenrollen drucken',
      'Reparatur, verloren und gefunden, Ausmustern und der Verlauf einer Einheit',
      'Was beim Scannen eines Etiketts angezeigt wird, und Ihr Planlimit',
      'Wie Angebote Ihr Equipment reservieren, vorläufig oder fest',
      'Einen Hinweis auf fehlenden Bestand und das Badge „Fehlbestand“ lesen',
      'Im Tab Verfügbarkeit sehen, was an jedem Tag frei ist',
      'Einen Job im Tab Jobs finden und seinen Zustand lesen',
      'Technik per Kamera, Barcodescanner oder Anlagennummer aus- und einscannen',
      'Eine Rückgabe als beschädigt markieren, einen Scan rückgängig machen und die Rückgabe abschließen',
    ],
    steps: [
      {
        title: 'Festlegen, wie jeder Artikel erfasst wird',
        content: 'Öffnen Sie Ihren Katalog und bearbeiten Sie einen Artikel, den Sie besitzen. Wählen Sie unter Inventarerfassung „Erfasste Einheiten, je ein Etikett“ für Technik, die Sie Stück für Stück verfolgen wollen, etwa Mikrofone, Projektoren oder Moving Heads: Jede Einheit erhält eine eigene Anlagennummer und ein QR-Etikett. Wählen Sie „Sammelposten, ein Etikett und eine Menge“ für Dinge, die Sie zählen statt verfolgen, etwa Kabel oder Schellen. Crew, Transport und Dienstleistungen bleiben nicht erfasst.',
        tip: 'Erfassen Sie, was Sie je wiederfinden müssen. Wenn Sie fragen würden, welches Exemplar beschädigt zurückkam, erfassen Sie die Einheiten.',
      },
      {
        title: 'Den Einrichtungsassistenten starten',
        content: 'Öffnen Sie Inventar in der Seitenleiste und klicken Sie auf „Inventar einrichten“. Schritt 1, „Was besitzen Sie?“: Markieren Sie die Katalogartikel, die Sie besitzen, und legen Sie das Präfix der Anlagennummer fest. Nummern sehen aus wie INV-00001, sofern Sie kein eigenes Präfix wählen. Schritt 2, „Wie viele von jedem?“: Geben Sie für jeden erfassten Artikel eine Anzahl ein oder fügen Sie Seriennummern ein, eine pro Zeile, um je Seriennummer eine Einheit anzulegen. Schritt 3 druckt die Etiketten.',
        tip: 'Das Präfix gilt nur für neue Einheiten. Legen Sie es daher fest, bevor Sie die ersten Einheiten anlegen.',
      },
      {
        title: 'Später Einheiten hinzufügen oder eine Tabelle importieren',
        content: 'Klicken Sie auf der Inventarseite auf „Einheiten hinzufügen“, wählen Sie das Gerät und geben Sie eine Anzahl ein oder fügen Sie Seriennummern ein. Um eine vorhandene Liste zu übernehmen, nutzen Sie „Aus Tabelle importieren (CSV)“ mit den Spalten equipment, serial, purchase_date (JJJJ-MM-TT), purchase_price und code. Das Gerät muss einem Katalogartikel entsprechen, der auf erfasste Einheiten eingestellt ist; nicht passende Zeilen werden übersprungen und aufgelistet, damit Sie sie korrigieren können.',
      },
      {
        title: 'QR-Etiketten drucken',
        content: 'Klicken Sie auf „Etiketten drucken“ und wählen Sie eine Etikettengröße: A4-Bögen mit 70 × 37 mm (24 pro Bogen), 48,5 × 25,4 mm (40 pro Bogen) oder 99,1 × 38,1 mm (14 pro Bogen), einen benutzerdefinierten A4-Bogen mit eigener Etikettengröße, Spalten, Zeilen und Abständen, oder eine Etikettenrolle mit 62 × 29 mm oder 50 × 25 mm. CueQuote erstellt ein PDF, das auf jedem Drucker druckt. Bei einem angebrochenen Bogen überspringen Sie mit „An Position beginnen“ die bereits verwendeten Etiketten. Haken Sie im Dialog Kategorie und Modell an, um auch diese zu drucken: das Modell am Katalogartikel festlegen oder an einem einzelnen Exemplar, wenn es abweicht.',
        tip: 'Drucken Sie zuerst eine Seite auf normalem Papier und halten Sie sie gegen Ihren Etikettenbogen, um die Ausrichtung zu prüfen.',
      },
      {
        title: 'Eine Einheit verwalten',
        content: 'Klicken Sie auf eine Einheit, um ihre Seite zu öffnen: Anlagennummer, Seriennummer, Kaufdaten, Zustand und Status (Verfügbar, In Reparatur, Verloren oder Ausgemustert). Nutzen Sie „Als beschädigt markieren“, „Zur Reparatur schicken“ und „Aus der Reparatur zurück“, „Als verloren markieren“ und „Als gefunden markieren“ oder „Ausmustern“. Jede Änderung landet im Verlauf der Einheit, mit einer Notiz, wenn Sie eine schreiben. Unter „Weitere Codes auf dieser Einheit“ ergänzen Sie alte Aufkleber oder Hersteller-Barcodes, die dieselbe Einheit finden sollen.',
        tip: 'Ausmustern ist endgültig: Die Einheit verlässt Ihren Bestand, und ihre Anlagennummer wird nie wieder vergeben. Der Verlauf bleibt erhalten.',
      },
      {
        title: 'Was beim Scannen eines Etiketts passiert',
        content: 'Ein Etikett lässt sich mit jeder Handykamera scannen. Ein angemeldetes Mitglied Ihres Teams landet direkt bei dieser Einheit. Alle anderen sehen nur Ihren Firmennamen, die Anlagennummer und wie man Sie erreicht: keine Preise, Kunden oder Jobs. Wird eine als verloren markierte Einheit gescannt, zeigt die Seite an, dass sie als vermisst gemeldet ist, und Sie werden benachrichtigt. Telefon und E-Mail für diese Seite legen Sie unter Einstellungen, Inventar fest; bleiben die Felder leer, werden Telefon und E-Mail Ihrer Firma verwendet.',
      },
      {
        title: 'Wie Angebote Equipment reservieren',
        content: 'Ein Angebot reserviert das erfasste Equipment darin für seinen Reservierungszeitraum: die Aufbautage vor dem Veranstaltungsdatum, die Veranstaltung selbst und die Abbautage nach ihrem Ende. Angebote mit dem Status Gesendet, Angesehen und In Verhandlung reservieren vorläufig, gewonnene Angebote reservieren fest. Entwürfe, als Optional markierte Positionen und Angebote ohne Veranstaltungsdatum reservieren nichts. Es zählen nur Positionen, die Sie aus dem Katalog gewählt haben: Eine von Hand eingetippte Position zeigt „Nicht mit dem Inventar verknüpft“. Hat ein Angebot mehrere Versionen, reserviert nur die neueste Version, die kein Entwurf ist.',
        tip: 'Soll eine Position Bestand reservieren? Wählen Sie sie aus dem Katalog, statt sie einzutippen, und tragen Sie im Angebot das Veranstaltungsdatum ein.',
      },
      {
        title: 'Einen Fehlbestand-Hinweis lesen',
        content: 'Braucht eine Position im Angebotseditor mehr, als frei ist, erscheint ein Hinweis wie „1 fehlend von 21. Sept. bis 23. Sept.: 3 im Bestand, 2 bei bestätigten Aufträgen“. Er zeigt, wie viele fehlen, an welchen Tagen und warum. Steht dasselbe Equipment auch auf anderen, noch vorläufigen Angeboten, ergänzt der Hinweis „auch bei 2 vorläufigen Angeboten“. Nichts wird blockiert: Sie können das Angebot trotzdem senden oder als gewonnen markieren. In der Angebotsliste kennzeichnet das Badge „Fehlbestand“ jedes Angebot, bei dem etwas fehlt.',
        tip: 'Ein Engpass, der schon beim Kalkulieren auffällt, ist am leichtesten zu lösen: Sie haben noch Zeit, zuzumieten, Geräte zu tauschen oder Mengen anzupassen.',
      },
      {
        title: 'Verfügbarkeit Tag für Tag prüfen',
        content: 'Das Inventar hat jetzt zwei Tabs: Bestand und Verfügbarkeit. Verfügbarkeit ist ein Raster mit einer Zeile pro Artikel und einer Spalte pro Tag, und jede Zahl zeigt, wie viele Einheiten an diesem Tag frei sind. Lassen Sie 2, 3 oder 4 Wochen anzeigen und blättern Sie mit Vorherige Woche, Nächste Woche und Diese Woche. Der heutige Tag ist hervorgehoben. Ein roter Tag bedeutet Fehlbestand. Ein gelber Tag bedeutet, dass Ihre bestätigten Aufträge noch passen, die vorläufigen Angebote aber überbuchen würden.',
      },
      {
        title: 'Sehen, was einen Tag belegt',
        content: 'Klicken Sie auf einen Tag, um zu sehen, wie sich seine Zahl zusammensetzt: im Bestand, in Reparatur, verloren, bei bestätigten Aufträgen, bei vorläufigen Angeboten, nicht von Aufträgen zurück und frei. Darunter stehen die Angebote, die das Equipment an diesem Tag belegen, jeweils verlinkt. Frei kann unter null fallen, wenn Sie überbucht sind: Dann sehen Sie genau, wie viele Einheiten Ihnen noch fehlen.',
      },
      {
        title: 'Planlimits',
        content: 'Free umfasst 10 Inventarartikel, Starter 50, Pro und höher sind unbegrenzt. Jede erfasste Einheit zählt als ein Artikel, jeder Sammelposten zählt unabhängig von der Menge einmal, und ausgemusterte Einheiten zählen nicht.',
      },
      {
        title: 'Einen Job im Tab Jobs finden',
        content: 'Inventar hat drei Tabs: Bestand, Jobs und Verfügbarkeit. Jobs listet jedes gewonnene Angebot mit erfasster Technik nach Datum auf, mit seinem Zustand: Nicht begonnen, Packen, Draußen, Teilweise zurück, Zurück oder Überfällig. Überfällige Jobs stehen unabhängig vom Datum ganz oben, denn um sie muss sich jemand kümmern. Wechseln Sie zwischen Kommende Jobs und Vergangene Jobs. Öffnen Sie einen Job, um seine Packliste, die Scan-Schaltflächen und Rückgabe abschließen zu sehen.',
        tip: 'Ein gewonnenes Angebot ohne Eventdatum lässt sich noch nicht packen. Tragen Sie das Datum im Angebot ein, und die Packliste füllt sich.',
      },
      {
        title: 'Technik auscannen',
        content: 'Öffnen Sie einen Job und klicken Sie auf „Auscannen“. Die Packliste zeigt, was der Job braucht, was gepackt ist und was noch zu packen ist. Scannen Sie ein Etikett mit der Handykamera, halten Sie einen Bluetooth- oder USB-Barcodescanner darauf, oder tippen Sie die Anlagennummer ein und klicken Sie auf Hinzufügen. Bei Sammelposten wird nach der Menge gefragt. Eine Einheit, die bereits auf einem anderen Job draußen ist, wird abgelehnt, und die Meldung nennt diesen Job, damit Sie wissen, wo Sie suchen müssen. Etwas, das nicht auf der Liste dieses Jobs steht, wird trotzdem angenommen, mit einem gelben Hinweis, und als Zusatz erfasst: blockiert wird nie etwas.',
        tip: 'Sie bleiben jetzt vier Stunden echter Inaktivität angemeldet, und ein geöffnetes PDF oder eine laufende Anfrage zählt als Nutzung, sodass ein langer Packvorgang Sie nicht mitten im Scannen abmeldet.',
      },
      {
        title: 'Wieder einscannen und die Rückgabe abschließen',
        content: 'Kommt die Technik zurück, öffnen Sie denselben Job und klicken Sie auf „Einscannen“. Setzen Sie den Haken bei „Was ich einscanne, als beschädigt markieren“ und schreiben Sie eine Notiz, um sofort festzuhalten, was mit einer Einheit nicht stimmt. Falsch gescannt? „Rückgängig“ dreht den Scan zurück, und aus der Historie verschwindet nie etwas: die Bewegung und ihre Rücknahme bleiben beide im Protokoll. Ist der Transporter leer, klicken Sie auf „Rückgabe abschließen“: Sie sehen alles, was noch draußen ist, und markieren jedes Teil als noch vor Ort oder als verloren, auf Wunsch mit einer Notiz.',
      },
    ],
  },
  {
    slug: 'supplier-work-orders',
    title: 'Arbeit an Dienstleister vergeben',
    description: 'Stellen Sie einem H\u00e4ndler oder Verleih einen Auftrag aus: sein Umfang, sein Preis und nichts \u00fcber Ihren Kunden.',
    duration: '6 min',
    difficulty: 'intermediate',
    category: 'Setup',
    mode: 'both',
    videoUrl: '',
    whatYouLearn: [
      'Aufträge aus einem Job heraus ausstellen, im Modus Ihres Gewerks und im Planer-Modus',
      'Was ein Dienstleister sieht \u2014 und welche Kundendaten nie herausgehen',
      'Versicherung gegen Ihren Abbautag gepr\u00fcft, nicht gegen heute',
      'Annehmen, widerrufen und was am Auftrag festgehalten wird',
      'Wie viele Auftr\u00e4ge jeder Tarif gleichzeitig aktiv halten kann',
    ],
    steps: [
      {
        title: '\u00d6ffnen Sie den Tab Dienstleister',
        content: 'Öffnen Sie einen Job mit Positionen, gehen Sie auf den Tab Dienstleister und klicken Sie „Arbeit vergeben“. Im Modus Ihres Gewerks (AV, Video, Dolmetschen oder Leistungen) haken Sie einzelne Positionen an. Im Planer-Modus vergeben Sie einen ganzen Abschnitt auf einmal, etwa Catering, Produktion oder Transport.',
        tip: 'Dienstleister entstehen innerhalb eines Jobs und sonst nirgends, Sie starten also nie vor einem leeren Verzeichnis.',
      },
      {
        title: 'Dienstleister w\u00e4hlen oder anlegen',
        content: 'W\u00e4hlen Sie einen vorhandenen Dienstleister oder legen Sie einen mit blo\u00dfem Namen an. Tragen Sie gleich das Ablaufdatum der Haftpflicht ein: ohne Versicherungsdatum l\u00e4sst sich kein Auftrag senden, und dies ist der eine Moment, in dem Sie die Antwort vor sich haben.',
      },
      {
        title: 'Pr\u00fcfen Sie den Umfang',
        content: 'Der Umfangstext entsteht aus den gew\u00e4hlten Positionen und beschreibt, was der Dienstleister liefert, nicht worum es bei der Veranstaltung geht. \u00c4ndern Sie ihn bei Bedarf \u2014 er ist das, was unterschrieben wird. Nennt er Ihren Kunden, verweigert CueQuote die Ausstellung und nennt die Zeile.',
        tip: 'Positionsbeschreibungen sind f\u00fcr Ihren Kunden geschrieben und werden mit \u00fcbernommen. Deshalb pr\u00fcft die Kontrolle auch sie, nicht nur Ihren eigenen Text.',
      },
      {
        title: 'Link senden und Antwort erhalten',
        content: 'Kopieren Sie den Link zum Dienstleister. Er \u00f6ffnet ihn ohne Login und sieht Umfang, Preis, Location, Load-in-Fenster und den Ansprechpartner vor Ort \u2014 nie den Endkunden und nie Ihren Verkaufspreis. Er nimmt per Namenseingabe an; Datum, Uhrzeit und Antwort werden am Auftrag festgehalten.',
      },
      {
        title: 'Widerrufen, wenn sich etwas \u00e4ndert',
        content: '\u00c4ndert sich der Job oder wurde der Link weitergeleitet, widerrufen Sie ihn. Lesen und Annehmen enden sofort, und der Dienstleister sieht dieselbe Meldung wie bei einem falschen Link. Ein Widerruf gibt zudem einen Platz frei: Gratis 2 aktive Auftr\u00e4ge, Starter 10, Pro und h\u00f6her unbegrenzt.',
        tip: 'Ein widerrufener Link, der noch eine Buchung best\u00e4tigen k\u00f6nnte, w\u00e4re schlimmer als einer, der noch einen Standort zeigt \u2014 deshalb schlie\u00dfen beide H\u00e4lften gemeinsam.',
      },
    ],
  },
  {
    slug: 'crew-scheduling',
    title: 'Crew-Einsatzplanung',
    description: 'Verwalten Sie Ihr technisches Personal, Festangestellte und Freelancer, weisen Sie es Veranstaltungen zu, erstellen Sie Crew-Vorbereitungsbögen und verfolgen Sie den Verfügbarkeitskalender.',
    duration: '8 Min.',
    difficulty: 'intermediate',
    category: 'Setup',
    mode: 'av',
    whatYouLearn: [
      'Crew-Mitglieder mit Rollen, Honoraren und Verfügbarkeit anlegen',
      'Crew-Liste nach Spezialisierung, Beschäftigungsstatus und Verfügbarkeit filtern',
      'Crew zu Veranstaltungen mit Rollen und Arbeitszeiten zuweisen',
      'Crew-Vorbereitungsbögen mit Zeitplan und Equipment-Liste generieren',
      'Crew-Verfügbarkeitskalender einsehen, um Konflikte zu vermeiden',
      'Was die Crew sieht: Crew-Call, Ort in Karten und Kalendereintrag',
      'Gruppiertes und eingefärbtes Equipment mit Beschreibungen und gemeinsamen Haken',
      'Der Crew-Bogen als PDF, und warum Haken und Scans zwei Zahlen bleiben',
      'Eine Buchung bearbeiten, tauschen und auflösen, und was ein Crew-Datensatz hält',
    ],
    steps: [
      {
        title: 'Crew-Mitglieder hinzufügen',
        content: "Gehen Sie in der Seitenleiste zum Bereich Crew und klicken Sie auf „Crew-Mitglied hinzufügen\". Geben Sie Vor- und Nachname, Spezialisierung (Tontechniker, Lichttechniker, Videotechniker, Technischer Leiter, Fahrer usw.), Tages- oder Stundenhonorar, Kontaktdaten und Beschäftigungsart (Festangestellt oder Freelancer) ein. Optional können Sie Notizen zu Zertifikaten oder Spezialfähigkeiten hinzufügen. Der Tagessatz ist ein Kostenwert, nie ein Preis: Eine Personalposition, die pro Tag oder pro Person berechnet wird und keine Kosten enthält, übernimmt den Tagessatz der aktiven Crew-Mitglieder, deren Rolle zum Positionsnamen passt, in der Währung des Angebots, und erscheint unter „Kosten & Margen anzeigen“. Der Preis für den Kunden ändert sich nicht. Mitglieder, die keine Kosten sehen dürfen, sehen statt des Tagessatzes einen Strich und können weder Crew-Links kopieren noch Crew-Verträge per E-Mail senden.",
        tip: 'Hinterlegen Sie die private Telefonnummer jedes Technikers; das ist unerlässlich bei kurzfristigen Crew-Änderungen kurz vor einer Veranstaltung.',
      },
      {
        title: 'Crew-Liste filtern',
        content: 'Die Crew-Liste lässt sich nach Spezialisierung, Beschäftigungsstatus (Festangestellt/Freelancer) und Verfügbarkeit in einem bestimmten Zeitraum filtern. So finden Sie schnell geeignete Techniker, ohne die gesamte Liste manuell durchzusehen. Jede Karte zeigt den aktuellen Verfügbarkeitsstatus der betreffenden Person.',
      },
      {
        title: 'Crew zu Veranstaltungen zuweisen',
        content: 'Wechseln Sie in der Veranstaltungsansicht zum Tab Crew und klicken Sie auf „Crew-Mitglieder zuweisen". Wählen Sie Techniker aus der Liste verfügbarer Ressourcen, legen Sie die Rolle für diese konkrete Veranstaltung fest und geben Sie die geplanten Arbeitsstunden ein. Die Zuweisung warnt nicht vor überlappenden Terminen. Prüfen Sie deshalb vor dem Bestätigen im Crew-Kalender, ob der Techniker bereits eingeplant ist.',
        tip: 'Bestimmen Sie für jede Veranstaltung einen technischen Leiter; das verbessert die Kommunikation vor Ort und erleichtert die Logistikkoordination.',
      },
      {
        title: 'Crew-Vorbereitungsbögen generieren',
        content: 'Nach Abschluss der Crew-Zusammenstellung klicken Sie auf „Crew-Vorbereitungsbogen generieren", um ein PDF mit dem vollständigen Zeitplan herunterzuladen. Das Dokument enthält die zugewiesenen Techniker mit ihren Rollen, den Zeitplan für Anreise und Pausen, die Equipment-Liste für die Beladung, Kontaktdaten des Veranstaltungsortes sowie Sonderanweisungen. Die Bögen können direkt per E-Mail an jeden Techniker versendet werden.',
      },
      {
        title: 'Crew-Kalender einsehen',
        content: 'Der Mini-Crew-Kalender zeigt die aktuelle Woche von Montag bis Freitag für Ihre aktiven Crew-Mitglieder: Grün bedeutet, dass die Person an diesem Tag frei ist, ein farbiges Feld, dass sie eingeplant ist, mit einer Farbe pro Veranstaltung.',
      },
      {
        title: 'Was die Crew auf ihrem Link sieht',
        content: 'Jede eingeteilte Person bekommt ihren eigenen Link. Er beginnt mit ihrer Crew-Call-Zeit, dem Veranstaltungsort mit einer Schaltfläche, die ihn in Karten öffnet, und „Zum Kalender hinzufügen": direkt in Google Kalender oder als Datei für Apple Kalender und Outlook. Der Zeitplan steht mit echten Daten da, etwa „Aufbau, Mo 12. Okt.", statt mit Tageszählern. Das Equipment ist in „Technik zum Laden", „Druck und Verbrauchsmaterial" und „Personen und Dienstleistungen" gruppiert, nach Kategorie genauso eingefärbt wie im Angebotseditor, und jede Position lässt sich für ihre vollständige Beschreibung aufklappen. Kundenpreise erscheinen nirgends darauf.',
      },
      {
        title: 'Gemeinsame Packhaken',
        content: 'Die Crew hakt Positionen ab, während sie lädt, und diese Haken sind gemeinsam: Alle, die einen Link zu diesem Job haben, sehen denselben Fortschritt, und das Büro sieht ihn auf der Jobseite im Inventar ebenfalls. Festangestellte werden nicht mehr gebeten, einen Job anzunehmen, für den ihr Arbeitgeber sie eingeteilt hat; ihr Link sagt ihnen schlicht, dass sie dabei sind. Freelancer bestätigen oder sagen weiterhin ab, und ihre Antwort wird mit Datum festgehalten.',
      },
      {
        title: 'Den Crew-Bogen als PDF herunterladen',
        content: 'Der Crew-Bogen ist ein druckbares Dokument, herunterladbar von der Jobseite im Inventar, vom Crew-Vorbereitungsbogen und vom Crew-Link selbst. Er enthält die Angaben des Dispo-Zettels, jede Position mit ihrer vollständigen Beschreibung, wer wann bestätigt hat, und leere Unterschriftszeilen für die Übergabe. Die Haken der Crew und die Summen des Scanners stehen nebeneinander und werden nie zu einer Zahl verschmolzen: Der Haken ist, was die Crew markiert hat, der Scan ist, was das Lager tatsächlich verlassen hat.',
        tip: 'Drucken Sie ihn aus und lassen Sie ihn bei der Übergabe unterschreiben. Jedes Exemplar trägt den Zeitpunkt seiner Erstellung, sodass sich zwei Ausdrucke desselben Jobs unterscheiden lassen.',
      },
      {
        title: 'Eine Buchung ändern',
        content: 'Das Bearbeiten einer Zuweisung (Rolle, Daten, Crew-Call, Notizen, wer die Crew leitet) erhält den Link der Person und ihre Bestätigung, und ihr Link zeigt, was sich wann geändert hat, damit sie es mit Ihnen klären kann. Ein Personenwechsel stellt einen neuen Link aus und entwertet den alten, sodass der Link des Vorgängers nicht mehr funktioniert. Das Entfernen aus der Einteilung ist ein Klick. Der Datensatz eines Crew-Mitglieds hält jetzt auch Fähigkeiten und Zertifikate mit Ablaufdatum, Wohnort, ob die Person fährt, Shirtgröße, Notfallkontakt und Notizen.',
      },
    ],
  },
  {
    slug: 'crew-badges',
    title: "Crew-Ausweise und Namensetiketten",
    description: "Richten Sie Zutrittszonen und Ausweiskategorien ein und drucken Sie Namensetiketten für alle auf einem Auftrag oder einer Crew-Veranstaltung, auf jedem Etikettendrucker.",
    duration: "6 Min.",
    difficulty: 'intermediate',
    category: 'Setup',
    mode: 'av',
    videoUrl: '',
    whatYouLearn: [
      "Zutrittszonen und Ausweiskategorien einrichten",
      "Einen Ausweis vor dem Druck ansehen",
      "Jeder Person Kategorie, Crew-Nummer und Zonen geben",
      "Ein Etikett oder die ganze Crew drucken, auf Brother, Zebra, DYMO oder A4-Bögen",
      "Crew-Veranstaltungen ohne Angebot",
      "Eine Crew-Liste per CSV importieren",
    ],
    steps: [
      {
        title: "Zonen und Kategorien einrichten",
        content: "Öffnen Sie Einstellungen, dann Ausweise. Klicken Sie Standardsatz hinzufügen für sechs Zutrittszonen und zwei Kategorien, AV Crew und Staff, oder legen Sie eigene an. Jede Kategorie hat eine Farbe, standardmäßig gewährte Zonen und kann Standard für Festangestellte oder Freelancer sein.",
        tip: "Jede Kategorie zeigt eine Live-Vorschau mit Ihrem Logo und Ihren Farben, sodass Sie das Ergebnis vor dem Druck sehen.",
      },
      {
        title: "Etikettengröße wählen",
        content: "Wählen Sie im selben Tab die Etiketten Ihres Druckers: 62 × 29 mm und andere Rollen, A4-Bögen oder eine eigene Breite und Höhe. Das ist der Firmenstandard; jeder Laptop kann beim Drucken einen eigenen wählen, weil der Drucker daran hängt.",
      },
      {
        title: "Crew-Liste im Auftrag öffnen",
        content: "Im Auftrag listet die Karte Ausweise und Etiketten alle Gebuchten. Jede Person erhält die Kategorie ihres Typs, sofern Sie keine andere wählen. Setzen Sie eine Nummer oder klicken Sie Crew nummerieren, und klicken Sie eine Zone, um sie zu gewähren oder zu entziehen.",
        tip: "Zonen der Kategorie setzt eine Person auf die Standardzonen zurück, sodass spätere Änderungen der Kategorie sie mit erfassen.",
      },
      {
        title: "Vorschau und Druck",
        content: "Klicken Sie das Augensymbol für den Ausweis einer Person. Das Druckersymbol druckt ein Etikett, Etiketten drucken alle. Wählen Sie im Druckfenster die Größe und drucken Sie zuerst ein Testetikett: Sitzt es versetzt, verschieben Sie es um ein, zwei Millimeter, und der Laptop merkt es sich.",
        tip: "Namen, die nicht in lesbarer Größe passen, werden vor dem Druck markiert und nicht winzig gedruckt.",
      },
      {
        title: "Veranstaltungen ohne Auftrag",
        content: "Manche Veranstaltungen laufen nie über ein Angebot. Öffnen Sie Crew, dann Crew-Veranstaltungen, und legen Sie eine mit Name, Daten und Ort an. Sie hat dieselbe Crew-Liste wie ein Auftrag: Personen hinzufügen, nummerieren und drucken.",
      },
      {
        title: "Crew-Liste importieren",
        content: "Klicken Sie CSV importieren mit den Spalten name, email, role, category, crew number und zones. Personen aus Ihrer Crew werden per E-Mail, dann per Name zugeordnet; alle anderen werden hinzugefügt. Eine Vorschau zeigt jede Zeile, und fehlerhafte Zeilen werden mit Grund aufgeführt, bevor etwas gespeichert wird.",
      },
    ],
  },
  {
    slug: 'badge-print-file',
    title: "Ausweis-Layouts und die Druckdatei",
    description: "Wählen Sie ein Ausweis-Layout in Ihren Farben, gestalten Sie die Rückseite und exportieren Sie ein PDF, das Ihre Druckerei direkt verwenden kann.",
    duration: "4 min",
    difficulty: 'intermediate',
    category: 'Setup',
    mode: 'av',
    videoUrl: '',
    whatYouLearn: [
      "Ein Layout mit Ihrem eigenen Logo und Ihren Farben wählen",
      "Die Rückseite: Überschrift, Crew-Kodex, Slogan und QR-Code",
      "Die Druckfarbe jeder Kategorie in CMYK",
      "Die Druckdatei aus den Einstellungen oder einem Auftrag exportieren",
      "Was die Druckerei erhält: Beschnitt, Schnittmarken und Schneidlinie",
    ],
    steps: [
      {
        title: "Layout wählen",
        content: "Öffnen Sie Einstellungen, dann Ausweise. Klicken Sie unter Ausweis-Layout auf eines der vier Layouts: Farbband quer oder hoch oder Vollfarbe quer oder hoch. Jedes wird mit Ihrem Logo und der Farbe Ihrer ersten Kategorie gezeigt.",
        tip: "Das freie Feld auf der Vorderseite ist für das Namensetikett, passend zu Ihrem Etikett.",
      },
      {
        title: "Schneidlinie festlegen",
        content: "Wählen Sie abgerundete oder eckige Ecken und den Namen, den Ihre Druckerei für die Schneidlinie nutzt: Die, CutContour oder Thru-cut. Fragen Sie im Zweifel vor dem Versand nach.",
      },
      {
        title: "Branding",
        content: "Laden Sie unter Ausweis-Branding eine weiße oder helle Version Ihres Logos für die farbigen Flächen hoch, schreiben Sie einen Slogan für die Rückseite und legen Sie den QR-Link fest. Leer gelassen wird Ihre Website verwendet.",
      },
      {
        title: "Kategorien vervollständigen",
        content: "Bearbeiten Sie eine Kategorie: Druckfarbe als vier CMYK-Werte, eine Überschrift für die Rückseite und bis zu drei Zeilen, etwa Ihren Crew-Kodex. Die Vorschau zeigt Vorder- und Rückseite während der Eingabe.",
        tip: "Ohne CMYK-Werte wird die Bildschirmfarbe umgerechnet und der Druck weicht ab.",
      },
      {
        title: "Druckdatei exportieren",
        content: "Klicken Sie unter Ausweiskategorien auf Druckdatei für ein Design je Kategorie. In einem Auftrag oder einer Crew-Veranstaltung entsteht ein Design je Kategorie und gebuchtem Zonensatz, mit der Kartenzahl. Lesen Sie die Hinweise, laden Sie das PDF herunter und senden Sie es an Ihre Druckerei.",
        tip: "Bitten Sie vor der Auflage um einen gedruckten Proof und prüfen Sie Farbe, Schnitt und Lanyard-Schlitz.",
      },
    ],
  },
  {
    slug: 'proposal-comparison',
    title: 'Angebotsvergleich',
    description: 'Vergleichen Sie Angebote mehrerer Lieferanten nebeneinander: Positionen, Preise, Konditionen und eine Zusammenfassung des besten Werts, damit Sie schnell entscheiden.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'both',
    whatYouLearn: [
      'Lieferantenangebote über Share-Links zum Vergleich hinzufügen',
      'Lieferantenkarten mit Wertebewertungen und Kennzahlen einsehen',
      'Kostenpositionen über Lieferantenangebote hinweg vergleichen',
      'Zahlungskonditionen, Vertragsstrafen und Haftungsausschlüsse gegenüberstellen',
    ],
    steps: [
      {
        title: 'Angebote zum Vergleich hinzufügen',
        content: 'Der Vergleich hat keinen Eintrag in der Seitenleiste. Öffnen Sie app.cuequote.com/compare oder klicken Sie unten auf der Freigabeseite eines Angebots auf „Mit einem anderen Angebot vergleichen“: Der Vergleich öffnet sich mit diesem Angebot bereits darin. Fügen Sie einen weiteren CueQuote-Freigabelink oder nur dessen Token in „Weiteren Share-Link einfügen...“ ein und klicken Sie auf „Hinzufügen“ oder drücken Sie Enter. Jedes Angebot erscheint als Chip mit dem Firmennamen; mit dem x entfernen Sie es. Alles läuft über Freigabelinks, niemand muss sich anmelden.',
        tip: 'Um zwei eigene Angebote zu vergleichen, kopieren Sie den Freigabelink von jedem und fügen Sie beide hier ein.',
      },
      {
        title: 'Lieferantenkarten einsehen',
        content: 'Jeder Lieferant wird auf einer eigenen Karte mit automatisch berechnetem Wert-Score (0–100), Gesamtpreis, Positionsanzahl und Kernangebots-Parametern angezeigt. Der Wert-Score berücksichtigt das Preis-Leistungs-Verhältnis und die Qualität der Konditionen. Karten können nach Preis, Wert-Score oder Lieferantenname sortiert werden.',
      },
      {
        title: 'Kostenpositionen vergleichen',
        content: 'Die Positionsvergleichsansicht stellt jede Kostenposition aus allen Angeboten in einer Tabelle gegenüber. Fehlende Positionen (wenn ein Lieferant etwas berechnet hat, was ein anderer nicht berücksichtigt hat) werden klar markiert, was die Beurteilung der Leistungsumfänge erleichtert. Die Ansicht kann nach Kategorie (Audio, Video, Licht usw.) gefiltert oder nach Preisdifferenz sortiert werden.',
      },
      {
        title: 'Konditionen und Ausschlüsse gegenüberstellen',
        content: 'Der Tab Konditionen stellt Zahlungspläne, Stornierungsrichtlinien, Haftungsausschlüsse und Angebotsgültigkeiten aller Lieferanten nebeneinander dar. Unterschiede werden automatisch gelb hervorgehoben, damit Sie keine wesentlichen Abweichungen in den Vertragsbedingungen übersehen.',
      },
      {
        title: 'Zusammenfassung lesen',
        content: 'Unter den Konditionen nennt die Zusammenfassung das Angebot mit der höchsten Wertbewertung und vergleicht es mit dem nächsten nach Preis und Anzahl der Positionen. Die Wertbewertung ist eine feste Formel: Preis 40 %, Umfang 35 % und Zahlungsbedingungen 25 %. Mit „Prüfen und annehmen“ öffnen Sie dieses Angebot, wo es angenommen werden kann. „Teilen“ kopiert einen Link zu diesem Vergleich, „Exportieren“ lädt ihn als CSV-Datei herunter.',
      },
    ],
  },
  {
    slug: 'proposal-comments',
    title: 'Angebots-Kommentare',
    description: 'Kunden können direkt im Angebot kommentieren, auf einzelne Positionen verweisen, Revisionsanfragen stellen, und der Kontoinhaber kann antworten.',
    duration: '3 Min.',
    difficulty: 'beginner',
    category: 'Angebote',
    mode: 'both',
    whatYouLearn: [
      'Wie Kunden Kommentare zu einem Angebot hinzufügen und auf Positionen verweisen',
      'Formalisierte Revisionsanfragen mit Änderungsbeschreibung einreichen',
      'Auf Kundenkommentare aus dem Angebots-Editor heraus antworten',
      'Revisionen als erledigt markieren und den Änderungsverlauf verwalten',
    ],
    steps: [
      {
        title: 'Kundenkommentare',
        content: 'Auf der Angebots-Share-Seite sieht der Kunde ein Kommentar-Symbol neben jeder Position sowie einen Button „Kommentar hinzufügen" im Gesamtbereich. Ein Klick öffnet das Kommentar-Panel, in dem der Kunde seine Bedenken oder Fragen beschreiben kann. Der Kommentar erscheint sofort im Angebots-Editor des Kontoinhabers, ohne Seitenaktualisierung.',
        tip: 'Informieren Sie Ihren Kunden beim Versand des Angebots über die Kommentarfunktion; sie verkürzt die Revisionsdauer erheblich im Vergleich zur E-Mail-Korrespondenz.',
      },
      {
        title: 'Revisionsanfragen',
        content: 'Der Kunde kann eine Änderungsanfrage formalisieren, indem er bei einer bestimmten Position oder für das gesamte Angebot auf „Revision anfordern" klickt. Im Formular beschreibt er die gewünschten Änderungen (z. B. Mengenänderung, Positionsersatz, Anpassung der Zahlungskonditionen). Die Anfrage gelangt als Aufmerksamkeit-erfordernder Eintrag mit einer Referenznummer zur Nachverfolgung in den Angebots-Editor.',
      },
      {
        title: 'Antworten des Kontoinhabers',
        content: 'Öffnen Sie das Angebot im Editor und wechseln Sie zum Tab Kommentare. Neben jedem Kundenkommentar wird ein Antwortfeld angezeigt. Sie können mit einer Erklärung antworten, eine vorgenommene Änderung bestätigen oder um Präzisierung bitten. Die Antwort ist sofort auf der Angebots-Share-Seite für den Kunden sichtbar. Die gesamte Korrespondenz wird in einem chronologischen Thread archiviert.',
      },
      {
        title: 'Revisionen abschließen',
        content: 'Nach Umsetzung der gewünschten Änderungen klicken Sie bei der jeweiligen Revisionsanfrage auf „Als erledigt markieren". Der Status wechselt zu Erledigt und ist sowohl für Sie als auch für den Kunden sichtbar. Kommentare können nach Status gefiltert werden (Offen, Erledigt, Alle), was die Nachverfolgung des Verhandlungsfortschritts und den Abschluss des Dokuments erleichtert.',
      },
    ],
  },
  {
    slug: 'costing-margins',
    title: 'Kalkulation & Margen',
    description: 'Konfigurieren Sie die Kostensichtbarkeit, legen Sie Margenziele fest, hinterlegen Sie Einkaufspreise, überwachen Sie Margenwarnungen und verfolgen Sie Gewinne; Kosten werden Kunden niemals angezeigt.',
    duration: '5 Min.',
    difficulty: 'advanced',
    category: 'Setup',
    mode: 'av',
    whatYouLearn: [
      'Kostensichtbarkeit und Zugriff auf das Margenpanel nach Teamrollen konfigurieren',
      'Unternehmensweit und je Angebot individuelle Margen-Schwellwerte festlegen',
      'Einkaufspreise zu Katalog- und Angebotspositionen hinzufügen',
      'Margenwarnungen überwachen und Positionen unterhalb der Rentabilitätsschwelle beheben',
      'Bruttogewinn und Gesamtmarge im Analyse-Dashboard verfolgen',
    ],
    steps: [
      {
        title: 'Kostensichtbarkeit konfigurieren',
        content: "Gehen Sie zu Einstellungen → Tab Angebote und suchen Sie den Abschnitt „Kostensichtbarkeit\". Wählen Sie „Nur Inhaber & Admin\" oder „Inhaber, Admin & Vertrieb\", um festzulegen, wer Kosten und Margen im Angebots-Editor sieht. Kosten und Margen werden niemals in das PDF exportiert oder auf der Share-Seite angezeigt: Sie sind ausschließlich ein internes Analysetool Ihres Unternehmens. Dieselbe Einstellung legt fest, wer die Tagessätze der Crew sieht.",
        tip: 'Beschränken Sie die Kostensichtbarkeit auf die Rollen Owner und Admin, wenn Sie möchten, dass das Vertriebsteam sich auf den Angebotswert konzentriert und nicht auf die Margen.',
      },
      {
        title: 'Margenziele festlegen',
        content: 'Im Bereich Kosten & Margen in den Einstellungen legen Sie den unternehmensweiten Margen-Zielwert fest (z. B. 35 %). Diesen Zielwert können Sie für ein konkretes Angebot direkt im Editor überschreiben. Fällt die Marge eines Angebots unter den Schwellenwert, erscheint im Editor-Header ein gelbes Alert-Banner, das nur für autorisierte Nutzer sichtbar ist. Der Zielwert wird auch als Referenzlinie im Margendiagramm angezeigt.',
      },
      {
        title: 'Einkaufspreise hinzufügen',
        content: "Einkaufspreise können auf zwei Ebenen hinterlegt werden: im Equipment-Katalog (als Standardkosten für eine bestimmte Position) und direkt im Angebots-Editor für eine konkrete Position. Klicken Sie auf das Kostensymbol bei einer beliebigen Angebotsposition, um den Einkaufspreis einzugeben oder zu bearbeiten. Der Einkaufspreis wird beim Hinzufügen einer Position automatisch aus dem Katalog übernommen; er kann für ein einzelnes Angebot überschrieben werden. Personalpositionen füllen sich aus Ihrer Crew: Eine Position, die pro Tag oder pro Person berechnet wird und keine Kosten hat, übernimmt den „Tagessatz“ der aktiven Crew-Mitglieder, deren Rolle zu ihrem Namen passt, in der Währung des Angebots. Die spezifischste Rolle gewinnt, und bei mehreren Personen gilt der Median. Selbst eingegebene Kosten oder die Kosten des Katalogartikels haben immer Vorrang, und der Preis für den Kunden ändert sich nie.",
        tip: 'Für eigenes Equipment lassen Sie die Kosten leer oder tragen den Abschreibungswert ein. Für zugekauftes Equipment erfassen Sie stets den aktuellen Lieferantenpreis.',
      },
      {
        title: 'Margen und Warnungen überwachen',
        content: 'Das Margenpanel im Angebots-Editor zeigt für jede Position: Erlös, Kosten, Gewinn und Marge %. Positionen unterhalb des Margensziels sind mit einem roten Warnsymbol gekennzeichnet. Am unteren Rand des Panels erscheint eine Gesamtzusammenfassung: Gesamterlös, Gesamtkosten, Bruttogewinn und Gesamtmarge, verglichen mit dem Zielwert. Klicken Sie auf eine Position, um deren Einkaufspreis oder Verkaufspreis direkt zu bearbeiten.',
      },
      {
        title: 'Gewinne im Dashboard verfolgen',
        content: 'Das Analyse-Dashboard (Einstellungen → Analysen oder das dedizierte Dashboard-Tab) zeigt monatliche und quartalsweise Bruttogewinnübersichten aus allen gesendeten und gewonnenen Angeboten. Trenddiagramme visualisieren Margenveränderungen über die Zeit, und ein Positions-Ranking identifiziert Ihr rentabelstes und unrentabelstes Equipment. Die Daten lassen sich nach Angebotsstatus, Kunde und Zeitraum filtern.',
      },
    ],
  },
  {
    slug: 'vendor-management',
    title: 'Lieferantenverwaltung',
    description: 'Fügen Sie AV-Dienstleister zu Ihrem Netzwerk hinzu, verwalten Sie Ansprechpartner und verfolgen Sie Lieferantenbeziehungen, damit Sie immer wissen, wen Sie bei Equipmentbedarf kontaktieren.',
    duration: '4 Min.',
    difficulty: 'beginner',
    category: 'Planer',
    mode: 'planner',
    icon: '🏪',
    whatYouLearn: [
      'Unternehmen und Kontakte zur Lieferantenliste hinzufügen',
      'Lieferanten denselben Bereichen zuordnen wie Ihre Budgets, etwa Location & Gelände, Catering und Produktion',
      'Lieferanten bewerten und interne Notizen festhalten',
      'Angebote bei Lieferanten über den Tab Dienstleister eines Budgets anfragen',
      'Die bevorzugte Lieferantenliste aktuell und übersichtlich halten',
    ],
    steps: [
      {
        title: 'Zum Bereich Lieferanten navigieren',
        content: 'Klicken Sie in der Seitenleiste auf „Lieferanten“. Karten oben zählen Ihre Lieferanten insgesamt und für jeden genutzten Budgetbereich. Darunter steht jeder Lieferant in einer Zeile mit Name, Ansprechpartner, E-Mail, Telefon, Kategorie und Sternebewertung. Suchen Sie nach Name, Ansprechpartner oder E-Mail oder grenzen Sie die Liste mit den Kategorie-Schaltflächen ein: Alle, dann die Budgetbereiche Location & Gelände, Catering, Produktion, Ausstattung & Branding, Medienbetreuung, Gästeerlebnis, Logistik, Crew & Personal, Transport und Sonstiges.',
      },
      {
        title: 'Neuen Lieferanten anlegen',
        content: 'Klicken Sie auf „Lieferant hinzufügen“ und füllen Sie Lieferantenname, Ansprechpartner, E-Mail, Telefon und Website aus. Nur der Name ist Pflicht, und jeder Lieferant hat einen Ansprechpartner. Tragen Sie die E-Mail ein, wenn Sie Angebotsanfragen an ihn senden möchten: Ohne sie weist CueQuote Sie darauf hin, den Link selbst zu schicken.',
        tip: 'Legen Sie Lieferanten an, sobald Sie sie entdecken, auch vor der ersten Zusammenarbeit. Eine breite Liste gibt Ihnen bei ungewöhnlichen Veranstaltungen mehr Auswahl.',
      },
      {
        title: 'Kategorie und Bewertung festlegen',
        content: 'Wählen Sie im selben Formular eine Kategorie. Im Planer-Modus sind die Kategorien die Bereiche, in die Ihre Budgets gegliedert sind, von Location & Gelände bis Sonstiges: Ein Caterer gehört zu Catering, eine Tontechnikfirma zu Produktion. Früher unter AV / Produktion gespeicherte Lieferanten erscheinen unter Produktion, Fotografie unter Medienbetreuung. Danach richten sich die Schaltflächen und Zähler auf der Seite Lieferanten. Klicken Sie unter Bewertung auf die Sterne, um einen bis fünf Sterne zu vergeben; ein erneuter Klick auf denselben Stern entfernt die Bewertung. Die Bewertung erscheint in der Liste.',
      },
      {
        title: 'Notizen hinterlegen',
        content: 'Nutzen Sie das Feld Notizen für alles, was Ihr Team wissen sollte: übliche Vorlaufzeiten, Mindestbestellwerte, bevorzugter Kontaktweg, frühere Probleme. Um Notizen oder andere Angaben später zu ändern, klicken Sie auf das Stiftsymbol in der Zeile des Lieferanten. Notizen sind intern; Lieferanten sehen sie nie.',
        tip: 'Notieren Sie, wie schnell der Lieferant üblicherweise auf Angebotsanfragen antwortet. So wissen Sie, wie früh Sie anfragen sollten.',
      },
      {
        title: 'Angebot beim Lieferanten anfragen',
        content: 'Angebotsanfragen starten im Budget, nicht in der Lieferantenliste. Öffnen Sie das Budget, wechseln Sie zum Tab Dienstleister und klicken Sie auf „Angebote einholen“. Haken Sie die Lieferanten an, wählen Sie den Bereich und die zu kalkulierenden Positionen, legen Sie „Preis benötigt bis“ fest und klicken Sie auf „Anfrage senden“. Jeder Lieferant erhält einen eigenen Link mit Mengen und Terminen, nie mit Ihren Preisen oder dem Namen Ihres Kunden.',
      },
      {
        title: 'Anfragen und Antworten verfolgen',
        content: 'Die Liste Angebote im Tab Dienstleister zeigt jede Anfrage: „Noch nicht geöffnet“, „Geöffnet, noch nicht kalkuliert“, einen abgegebenen Preis oder „Angebot abgelehnt“. Sie erhalten eine Benachrichtigung in der App, wenn ein Lieferant ein Angebot abgibt oder ablehnt. Angebote, die per E-Mail oder als Datei kommen, erfassen Sie auf der Seite Erhaltene Angebote mit „Angebot hinzufügen“ und führen sie als Erhalten, In Prüfung, Angenommen oder Abgelehnt.',
        tip: 'Fragen Sie mindestens 2-3 Lieferanten pro Bereich an. Wettbewerb hält Preise fair und gibt Ihnen eine Alternative, wenn Ihr bevorzugter Lieferant nicht verfügbar ist.',
      },
      {
        title: 'Ein Lieferanten-Briefing senden',
        content: 'Klicken Sie in einem Budget auf Lieferanten-Briefing kopieren. Legen Sie die Angebotsfrist fest, standardmäßig sieben Tage ab heute, oder leeren Sie das Datum, um sie wegzulassen, und klicken Sie auf Briefing kopieren. Das Briefing nennt Veranstaltungsdatum, Location, Teilnehmerzahl, Beschreibung und was Sie brauchen, bittet um das Angebot bis zu Ihrer Frist und endet mit einer Kontaktzeile mit Ihrem Firmennamen und Ihrer E-Mail. Fügen Sie es in eine E-Mail oder Nachricht an einen beliebigen Lieferanten ein.',
      },
    ],
  },
  {
    slug: 'quote-comparison',
    title: 'Lieferantenangebote vergleichen',
    description: 'Lassen Sie mehrere Lieferanten denselben Bereich Ihres Budgets über ihren eigenen Link kalkulieren, vergleichen Sie die Antworten Position für Position und vergeben Sie den Bereich. Per E-Mail erhaltene Angebote erfassen Sie auf der Seite Erhaltene Angebote.',
    duration: '5 Min.',
    difficulty: 'intermediate',
    category: 'Planer',
    mode: 'planner',
    icon: '📊',
    whatYouLearn: [
      'Mehrere Lieferanten über den Tab Dienstleister um einen Preis für einen Bereich bitten',
      'Was ein Lieferant auf seinem eigenen Link ausfüllt',
      'Die Antworten nebeneinander lesen, mit dem günstigsten Preis je Position hervorgehoben',
      'Ein Angebot vergeben und einen Auftrag senden, den der Lieferant per Link annimmt',
      'Außerhalb von CueQuote erhaltene Angebote auf der Seite Erhaltene Angebote erfassen',
      'CueQuote-Angebote per Share-Link auf der Vergleichsseite gegenüberstellen',
    ],
    steps: [
      {
        title: 'Den Tab Dienstleister im Budget öffnen',
        content: 'Öffnen Sie das Budget im Editor. Sobald es Positionen enthält, erscheint unter den Tabs des Editors der Tab Dienstleister. Klicken Sie auf „Angebote einholen“, um „Lieferanten nach einem Preis fragen“ zu öffnen.',
        tip: 'Die Lieferanten, die Sie fragen können, stammen aus Ihrer Liste Lieferanten. Legen Sie sie dort zuerst mit E-Mail-Adresse an, damit die Anfrage per E-Mail an sie gehen kann.',
      },
      {
        title: 'Lieferanten und Bereich wählen',
        content: 'Haken Sie unter „Wen fragen“ die Lieferanten an. Wählen Sie einen Bereich, etwa Catering oder Produktion, und markieren Sie die Positionen unter „Was kalkuliert werden soll“. Der Text unter „Was der Lieferant liest“ entsteht aus diesen Positionen und nennt Ihren Kunden nie: Findet CueQuote den Namen Ihres Kunden darin, wird nicht gesendet. Legen Sie „Preis benötigt bis“ fest, fügen Sie bei Bedarf eine „Begleitnotiz“ hinzu und klicken Sie auf „Anfrage senden“. Mengen und Termine gehen mit, Ihre Preise nicht.',
        tip: 'Jeder Lieferant erhält seinen eigenen Link. Lieferanten mit hinterlegter E-Mail bekommen ihn per E-Mail. Allen anderen senden Sie ihn selbst, über „Link kopieren“ im Fenster „Anfragen gesendet“.',
      },
      {
        title: 'Was der Lieferant auf seinem Link tut',
        content: 'Der Lieferant öffnet den Link ohne Anmeldung, trägt für jede Position einen Stückpreis ein, kann eine Position als nicht lieferbar markieren, ergänzt Notizen und eine Vorlaufzeit und sendet mit seinem Namen ab. Bis Sie den Auftrag vergeben, kann er seinen Preis noch ändern oder mit Begründung ablehnen. Sie erhalten eine Benachrichtigung in der App, wenn ein Lieferant zum ersten Mal ein Angebot abgibt und wenn er ablehnt.',
      },
      {
        title: 'Die Antworten vergleichen',
        content: 'Im Tab Dienstleister zeigt die Liste Angebote, wie viele der angefragten Lieferanten geantwortet haben. Die Angebote sind nach Preis sortiert, das günstigste Gesamtangebot ist mit Günstigstes markiert, und ein Angebot, das nicht alle Positionen abdeckt, nennt die Zahl der fehlenden. „Was sie kalkuliert haben“ zeigt die Preise eines Lieferanten Position für Position. Die Tabelle „Gegenüberstellung“ gibt jedem Lieferanten eine eigene Spalte und hebt den günstigsten Preis je Position hervor; ein Strich bedeutet, dass dieser Lieferant die Position nicht liefern kann. Offene Anfragen zeigen „Noch nicht geöffnet“ oder „Geöffnet, noch nicht kalkuliert“, mit „Link kopieren“ und „Zurückziehen“.',
        tip: 'Eine niedrigere Summe mit Strichen ist kein vergleichbares Angebot. Prüfen Sie, was fehlt, bevor Sie vergeben.',
      },
      {
        title: 'Den Bereich vergeben',
        content: 'Klicken Sie beim gewählten Lieferanten auf „Dieses Angebot vergeben“. Es wird zu einem Auftrag zu seinen Preisen, nur für die Positionen, die er kalkuliert hat, und beim Angebot steht „Wurde zum Auftrag“. Aufträge werden im selben Tab aufgelistet. Der neue Auftrag steht zunächst auf „Nicht gesendet“: Klicken Sie bei ihm auf „Senden“. CueQuote prüft zuerst die Unterlagen des Lieferanten; fehlt etwas, können Sie mit Begründung trotzdem senden oder den Lieferanten darum bitten. Der Lieferant erhält einen Link, per E-Mail, wenn eine Adresse hinterlegt ist, auf dem er den Auftrag annimmt oder ablehnt. Der Link zeigt Leistungsumfang, Termine, Angaben zum Veranstaltungsort und seinen Preis, nie Ihren Kunden.',
      },
      {
        title: 'Per E-Mail erhaltene Angebote erfassen',
        content: 'Angebote, die Ihnen ein Lieferant außerhalb von CueQuote schickt, gehören auf die Seite Erhaltene Angebote in der Seitenleiste. Klicken Sie auf „Angebot hinzufügen“ und füllen Sie Angebotstitel, Von Lieferant, Gesamtbetrag und Währung, Status, Eingangsdatum, einen Link zur Datei und Notizen aus. Führen Sie jedes Angebot als Erhalten, In Prüfung, Angenommen oder Abgelehnt, und filtern Sie nach Status oder suchen Sie. Diese Seite ist ein Register: Sie vergleicht die Angebote nicht mit Ihrem Budget.',
        tip: 'Die Zahl der erfassbaren Angebote ist in den Tarifen Free und Starter begrenzt.',
      },
      {
        title: 'CueQuote-Angebote per Share-Link vergleichen',
        content: 'Haben Ihnen Lieferanten Angebote aus CueQuote geschickt, öffnen Sie app.cuequote.com/compare, fügen Sie jeden Share-Link ein und klicken Sie auf „Hinzufügen“, um sie samt Bedingungen nebeneinander zu sehen. Die Zusammenfassung nennt das Angebot mit dem höchsten Wert-Score, einer festen Formel aus Preis 40 %, Leistungsumfang 35 % und Zahlungsbedingungen 25 %. Das ist eine Berechnung, keine KI-Bewertung. „Prüfen und annehmen“ öffnet die Seite dieses Angebots, auf der es angenommen werden kann. „Teilen“ kopiert einen Link zum Vergleich, „Exportieren“ lädt ihn als CSV-Datei herunter.',
      },
    ],
  },
  {
    slug: 'market-rate-budgets',
    title: 'Marktübliche Budgetschätzungen',
    description: 'Verstehen Sie, wie CueQuotes KI realistische AV-Budgetbandbreiten für Ihre Veranstaltungen erstellt, und nutzen Sie diese Schätzungen zur frühzeitigen Planung vor der Lieferantenauswahl.',
    duration: '4 Min.',
    difficulty: 'beginner',
    category: 'Planer',
    mode: 'planner',
    icon: '💰',
    whatYouLearn: [
      'Wie die KI niedrige und hohe Budgetbandbreiten für AV-Veranstaltungen generiert',
      'Welche Faktoren die Schätzung bestimmen (Teilnehmerzahl, Venue, Equipmentart)',
      'Budgetaufschlüsselung nach Kategorie lesen',
      'Schätzungen in der frühen Planungsphase nutzen',
      'Crew-Empfehlungen aus der Schätzung verstehen',
      'Wann von einer Schätzung zu einem Live-Lieferantenangebot wechseln',
    ],
    steps: [
      {
        title: 'Veranstaltung anlegen und Budgetschätzung anfordern',
        content: 'Klicken Sie im Planer-Dashboard auf „Neue Veranstaltung" und tragen Sie die Grunddaten ein: Name, Art (Konferenz, Gala, Produktlaunch usw.), Datum, Venue-Name und -Stadt sowie die erwartete Teilnehmerzahl. Nach dem Erstellen der Veranstaltung wechseln Sie zum Tab Budget und klicken auf „Budgetschätzung generieren". Beschreiben Sie im Textfeld Ihre AV-Anforderungen; je mehr Details, desto genauer die Bandbreite.',
        tip: 'Selbst eine grobe Beschreibung wie „Unternehmenskonferenz für 300 Personen, Hauptbühne, Breakout-Räume" gibt der KI genug Kontext für eine brauchbare Schätzung. Sie können später verfeinern.',
      },
      {
        title: 'Bandbreite verstehen: Niedrig und Hoch',
        content: 'CueQuote gibt die Budgetschätzung als Bandbreite aus, nicht als Einzelzahl, zum Beispiel „14.500 USD – 22.000 USD". Der untere Wert spiegelt ein schlankes Setup mit Standardequipment und einem lokalen Lieferanten wider; der obere Wert steht für Premium-Equipment, mehrfach redundante Systeme und einen Full-Service-Dienstleister mit eigenem Crew. Ihr tatsächliches Angebot liegt erfahrungsgemäß irgendwo dazwischen, abhängig von Lieferantenwahl und finaler Spezifikation.',
      },
      {
        title: 'Aufschlüsselung nach Kategorie lesen',
        content: 'Unterhalb der Hauptbandbreite wird die Schätzung nach AV-Kategorien aufgegliedert: Audio, Video, Licht, Bühne, Simultandolmetschen (falls relevant), Arbeit und Transport. Jede Kategorie hat eine eigene Niedrig-Hoch-Bandbreite und einen prozentualen Anteil am Gesamtbudget. Diese Aufschlüsselung hilft bei der Priorisierung: hat ein Kunde ein fixes Budget, sehen Sie sofort, wo gekürzt werden kann (z. B. Lichtbudget reduzieren, um das Audiobudget bei einer keynote-lastigen Veranstaltung zu schützen).',
        tip: 'Arbeit macht typischerweise 25–35 % eines Full-Service-AV-Budgets aus. Erscheint die Arbeitsposition in Ihrer Schätzung zu niedrig, prüfen Sie, ob mehrtägiger Auf- und Abbau in der Veranstaltungsbeschreibung berücksichtigt wurde.',
      },
      {
        title: 'Crew-Empfehlungen prüfen',
        content: 'Die Schätzung enthält eine empfohlene Crew-Liste für Ihre Veranstaltung: Rollen (FOH-Ingenieur, Lichtoperator, Videotechniker, Bühnenmanager usw.), empfohlene Personenzahl je Rolle und Anzahl der benötigten Arbeitstage. Die Empfehlungen basieren auf Teilnehmerzahl, Veranstaltungsart und technischer Komplexität. Nutzen Sie sie als Personalplanung beim Briefing von Lieferanten oder beim Prüfen von Crew-Positionen in eingehenden Angeboten.',
      },
      {
        title: 'Schätzung in Kundengesprächen nutzen',
        content: 'Teilen Sie die Budgetschätzung früh im Planungsprozess mit dem Kunden, um AV-Ausgaben vor der Marktanfrage abzustimmen. Die Schätzung wird als saubere Zusammenfassung formatiert, die Sie kopieren oder exportieren können, mit Bandbreite, Kategorienaufschlüsselung und dem Hinweis, dass die finale Preisgestaltung vom Lieferanten und der endgültigen Spezifikation abhängt. Frühzeitige Budgeterwartungen verhindern schwierige Gespräche, wenn Live-Angebote eintreffen.',
        tip: 'Liegt das genannte Kundenbudget deutlich unterhalb des Schätzungs-Minimums, sprechen Sie das sofort an. Umfang oder Erwartungen vor dem Versand von Anfragen anzupassen ist besser als danach.',
      },
      {
        title: 'Wissen, wann von der Schätzung zum Live-Angebot zu wechseln ist',
        content: 'Budgetschätzungen sind Planungsinstrumente; sie ersetzen keine Lieferantenangebote. Verwenden Sie Schätzungen in der frühen Planungsphase, bei Budget-Kundengesprächen und internen Budget-Freigaben. Sobald das Veranstaltungs-Briefing abgeschlossen ist (Venue bestätigt, Agenda festgelegt, technischer Rider verfügbar), wechseln Sie über den Tab Lieferanten zur Live-Beschaffung. Die Schätzung gibt Ihnen die Gewissheit, dass die eingehenden Angebote im marktüblichen Rahmen liegen.',
      },
    ],
  },
  {
    slug: 'feedback-support',
    title: 'Feedback & Support',
    description: 'Melden Sie Fehler, beantragen Sie Funktionen oder erhalten Sie Support, ohne die App zu verlassen.',
    duration: '3 Min.',
    difficulty: 'beginner',
    category: 'Grundlagen',
    mode: 'both',
    videoUrl: '',
    whatYouLearn: [
      'Wie Sie Feedback, Fehlerberichte und Funktionsanfragen senden',
      'Den Status Ihrer Anfragen verfolgen',
      'Direkt aus der App Support erhalten',
      'Das Help Center für schnelle Antworten nutzen',
    ],
    steps: [
      {
        title: 'Zu Feedback & Support navigieren',
        content: 'Klicken Sie in der Seitenleiste auf „Feedback & Support", Ihre direkte Verbindung zum CueQuote-Team.',
      },
      {
        title: 'Feedback-Typ auswählen',
        content: 'Wählen Sie aus: Fehlerbericht, Funktionsanfrage, Allgemeines Feedback oder Support-Anfrage. Das Formular passt sich an.',
        tip: 'Die App erfasst automatisch Ihren Browser, Plan und Seitenkontext beim Senden.',
      },
      {
        title: 'Details ausfüllen und senden',
        content: 'Geben Sie Betreff und Beschreibung ein und klicken Sie „Senden"; Ihre Anfrage wird sofort erfasst und im Tab Meine Anfragen angezeigt.',
      },
      {
        title: 'Anfragen verfolgen',
        content: 'Im Tab „Meine Anfragen" sehen Sie alle bisherigen Anfragen mit Status-Badges: Eingereicht, In Prüfung, Geplant oder Umgesetzt.',
      },
      {
        title: 'Das Help Center nutzen',
        content: 'Im Tab „Help Center" finden Sie Links zu Tutorials, Dokumentation und häufig gestellten Fragen.',
      },
    ],
  },
  {
    slug: 'catalog-suggestions',
    title: 'Katalog mit KI erweitern',
    description: 'Wenn die KI Elemente verwendet, die nicht in Ihrem Katalog sind, fügen Sie sie mit einem Klick hinzu.',
    duration: '2 Min.',
    difficulty: 'beginner',
    category: 'Einrichtung',
    mode: 'av',
    videoUrl: '',
    whatYouLearn: [
      'Wie die KI Elemente kennzeichnet, die nicht in Ihrem Katalog sind',
      'Vorgeschlagene Elemente mit einem Klick zum Katalog hinzufügen',
      'Alle Vorschläge auf einmal hinzufügen',
      'Warum Katalogpreise zukünftige Angebote genauer machen',
    ],
    steps: [
      {
        title: 'Angebot mit KI erstellen',
        content: 'Erstellen Sie ein neues Angebot. Elemente außerhalb Ihres Katalogs werden mit [CUSTOM] und einem geschätzten Marktpreis markiert.',
      },
      {
        title: 'Vorschlagsleiste prüfen',
        content: 'Nach der Generierung erscheint eine bernsteinfarbene Vorschlagsleiste im Prüfschritt. Klicken Sie darauf, um neue Elemente mit KI-vorgeschlagenen Preisen einzusehen.',
        tip: 'Der vorgeschlagene Preis basiert auf Marktpreisen; passen Sie ihn nach dem Hinzufügen zum Katalog an.',
      },
      {
        title: 'Elemente zum Katalog hinzufügen',
        content: 'Klicken Sie „Zum Katalog hinzufügen" für einzelne Elemente oder „Alle hinzufügen", um alles auf einmal zu speichern.',
      },
      {
        title: 'Zukünftige Angebote nutzen Ihre genauen Preise',
        content: 'Sobald Elemente im Katalog sind, verwendet die KI beim nächsten Angebot Ihren Katalogpreis statt einer Schätzung.',
      },
    ],
  },
  {
    slug: 'planner-budget-review',
    title: 'Ihr Veranstaltungsbudget verstehen',
    description: 'Lesen und nutzen Sie den KI-generierten Budgetplan im Planner-Modus.',
    duration: '7 Min.',
    difficulty: 'beginner',
    category: 'Planer',
    mode: 'planner',
    videoUrl: '',
    whatYouLearn: [
      'Den Plan nach Abschnitten lesen und die Abschnitte selbst benennen',
      'Budget-Übersicht mit Niedrig-Hoch-Spanne lesen',
      'Crew-Empfehlungen und Rollen verstehen',
      'Den Veranstaltungszeitplan für die Planung nutzen',
      'Profitipps bei der Arbeit mit AV-Dienstleistern anwenden',
      'Inklusivleistungen und Ausschlüsse verstehen',
      'Auf- und Abbautage so kalkulieren, wie ein Veranstalter sie bezahlt',
      'Planungsnotizen im Editor kl\u00e4ren und erkennen, wann sie veraltet sind',
      'Die Marktpreispr\u00fcfung und die Liste offener Leistungen lesen',
    ],
    steps: [
      {
        title: 'Budgetplan generieren',
        content: 'Wechseln Sie in den Planner-Modus, beschreiben Sie Ihre Veranstaltung und klicken Sie auf „Generieren" für einen vollständigen Budgetplan mit Marktpreisen.',
      },
      {
        title: 'Budget-Übersicht prüfen',
        content: 'Der obere Abschnitt zeigt Ihr geschätztes Gesamtbudget als Spanne, z. B. 12.500 € - 18.200 €. Das untere Ende steht für ein schlankes Setup, das obere für Premium-Ausrüstung und Full-Service.',
        tip: 'Nutzen Sie die Spanne für Kundenerwartungen vor dem Marktzugang.',
      },
      {
        title: 'Crew-Empfehlungen prüfen',
        content: 'Der Abschnitt Crew-Empfehlungen listet benötigte Rollen, Anzahl der Personen und typische Tagesratespannen auf.',
      },
      {
        title: 'Veranstaltungszeitplan prüfen',
        content: 'Der Zeitplan-Abschnitt zeigt vorgeschlagene Aufbau-, Show- und Abbauphasen mit Zeitschätzungen und technischen Meilensteinen.',
      },
      {
        title: 'Profitipps und Inklusivleistungen/Ausschlüsse lesen',
        content: 'Praxistipps speziell für Ihren Veranstaltungstyp und eine Übersicht, was die Schätzung abdeckt und was nicht.',
      },
      {
        title: 'Sagen Sie dem Plan, wie lange Sie zum Auf- und Abbau haben',
        content: 'Im Formular f\u00fcr ein neues Budget sind Aufbautage und Abbautage die Tage, an denen die Location vor und nach der Veranstaltung Ihnen geh\u00f6rt. Im Planner-Modus werden sie dort kalkuliert, wo ein Veranstalter tats\u00e4chlich zahlt \u2014 Hallenbelegung und Crew-Zeit \u2014 und nicht als zus\u00e4tzliche Miettage f\u00fcr Technik; deshalb steht daneben auch keine Ger\u00e4tesatz-Option. L\u00e4sst sich die Veranstaltung realistisch nicht am letzten Abend r\u00e4umen und haben Sie den Abbau auf null gelassen, weist der Plan darauf hin.',
        tip: 'Fragen Sie vorher die Location nach den Load-in- und Load-out-Fenstern. Ein Raum, den Sie erst um 6 Uhr am Showtag bekommen, ist ein ganz anderes Budget als einer, den Sie am Vorabend haben.',
      },
      {
        title: 'Lesen Sie den Plan nach Abschnitten \u2014 und benennen Sie sie selbst',
        content: '\u00d6ffnen Sie das Budget: Der Tab Plan gruppiert Ihre Positionen so, wie ein Veranstalter \u00fcber ein Budget denkt \u2014 Location, Catering, Produktion, Personal, Transport und so weiter, in dieser Reihenfolge, mit Sonstiges am Ende. Klicken Sie auf einen Abschnittstitel, um ihn umzubenennen: Aus \u201eCatering\u201c wird \u201eSpeisen & Getr\u00e4nke\u201c, wenn Ihr Kunde es so nennt. Die gew\u00e4hlten Namen erscheinen im PDF und in dem Link, den Sie mit dem Kunden teilen.',
        tip: 'Benennen Sie Abschnitte vor dem Versand um, nicht danach. Der Kunde liest Ihre Formulierung, und wenn sie zur Sprache seiner eigenen Budgettabelle passt, spart das eine R\u00fcckfragerunde.',
      },
      {
        title: 'Halten Sie die Planungsnotizen beim Bearbeiten in Gebrauch',
        content: '\u00d6ffnen Sie das Budget, und die Planungsnotizen stehen im Tab Plan \u00fcber Ihren Positionen \u2014 als Punkte zum Kl\u00e4ren, nicht als Text zum \u00dcberscrollen. Haken Sie einen Punkt ab, sobald Sie ihn best\u00e4tigt haben, oder markieren Sie ihn als nicht zutreffend. \u00c4ndern Sie danach Teilnehmerzahl, Tage, Budget oder Datum, benennt das Panel genau, was sich verschoben hat \u2014 so wissen Sie, dass der Rat auf anderen Zahlen beruhte.',
        tip: 'Die Notizen sind die Fragen, die die KI nicht f\u00fcr Sie beantworten konnte: Stromversorgung, Load-in-Fenster, Genehmigungen. Genau dort wird aus einer Sch\u00e4tzung ein echtes Budget.',
      },
      {
        title: 'Pr\u00fcfen Sie markierte Preise und L\u00fccken im Leistungsumfang',
        content: 'Dasselbe Panel meldet zwei weitere Dinge. Eine Preispr\u00fcfung vergleicht jede Position mit dem, was dieser Posten in der Region Ihrer Veranstaltung \u00fcblicherweise kostet, wobei Ger\u00e4te- und Crew-S\u00e4tze getrennt bewertet werden \u2014 so f\u00e4llt ein als Stundensatz eingetragener Tagessatz sofort auf. Eine Umfangsliste zeigt alles, was Ihr angeh\u00e4ngtes Briefing verlangt hat und der Plan noch nicht abdeckt \u2014 Catering, Genehmigungen, Fotografie, G\u00e4stetransport \u2014 und jeder Eintrag verschwindet, sobald Sie die passende Position erg\u00e4nzen.',
        tip: 'Die Preisspannen sind bewusst weit. Sie fangen eine fehlende Null ab, nicht 15% Meinungsverschiedenheit \u2014 lesen Sie eine Markierung als \u201enochmal ansehen\u201c, nicht als \u201edas ist falsch\u201c.',
      },
    ],
  },
  {
    slug: 'planner-budget-tracking',
    title: 'Budget verfolgen: Zeitplan, beauftragt und bezahlt',
    description: 'Behalten Sie den Ablauf des Veranstaltungstags beim Budget, verknüpfen Sie Angebote von Dienstleistern damit, erfassen Sie Zahlungen und sehen Sie, was sich seit der Annahme geändert hat.',
    duration: '7 min',
    difficulty: 'intermediate',
    category: 'Planer',
    mode: 'planner',
    videoUrl: '',
    whatYouLearn: [
      'Den Veranstaltungszeitplan bearbeiten und festlegen, ob er im PDF und auf der Freigabeseite erscheint',
      'Geplant, Beauftragt, Bezahlt und Verbleibend im Tab Plan lesen',
      'Unter Erhaltene Angebote erfasste Angebote mit einem Budget und Bereich verknüpfen',
      'Ein Angebot oder einen Auftrag als bezahlt markieren',
      'Das Budget heute mit der angenommenen Fassung vergleichen',
      'Einen Zahlungsplan mit Raten und einer Stornofrist anlegen',
      'Sehen, was in den nächsten 30 Tagen fällig und was überfällig ist',
    ],
    steps: [
      {
        title: 'Zeitplan und Team beim Budget behalten',
        content: 'Öffnen Sie ein gespeichertes Planer-Budget. Im Tab Plan behält das Planer-Panel den Veranstaltungszeitplan und das Empfohlene Team aus dem KI-Plan. Klicken Sie auf Zeitplan bearbeiten, um Zeilen zu ändern, hinzuzufügen oder zu entfernen; jede Änderung wird beim Verlassen des Feldes gespeichert. Mit Im PDF und auf der Freigabeseite zeigen sieht auch die freigebende Person den Zeitplan; ohne Haken bleibt er bei Ihnen.',
        tip: 'Das Empfohlene Team ist mit Nur für dich sichtbar markiert und erscheint nie im PDF oder auf der Freigabeseite.',
      },
      {
        title: 'Die vier Zahlen lesen',
        content: 'Der Budget-Tracker im selben Panel zeigt Geplant, die Summe der Planpositionen ohne optionale; Beauftragt, was Sie mit Dienstleistern vereinbart haben; Bezahlt, was Sie als bezahlt markiert haben; und Verbleibend, Ihr Zielbudget abzüglich des Beauftragten.',
        tip: 'Verbleibend erscheint nur, wenn das Budget einen Zielbetrag hat. Bei einem Budget ohne Location verringern Location-Aufträge den Wert nicht.',
      },
      {
        title: 'Vereinbarten Preis hinzufügen',
        content: 'Nennt Ihnen ein Dienstleister telefonisch oder per E-Mail einen Preis, klicken Sie im Budget-Tracker auf „Vereinbarten Preis hinzufügen“. Wählen Sie die Budgetposition, nennen Sie den Dienstleister und geben Sie den Preis ein. Sie sehen sofort, wie weit er über oder unter Plan liegt. Nach dem Speichern zählt er als beauftragt und erscheint auch unter Erhaltene Angebote, wo Sie ihn bearbeiten oder löschen können.',
      },
      {
        title: 'Unter Erhaltene Angebote erfasste Angebote verknüpfen',
        content: 'Klicken Sie unter Erhaltene Angebote auf Angebot hinzufügen oder bearbeiten Sie ein Angebot. Wählen Sie unter Budget das Planer-Budget, zu dem es gehört, und auf Wunsch einen Bereich wie Catering. Sobald der Status Angenommen ist, zählt der Betrag in diesem Budget als beauftragt, und der Budgetname steht unter dem Angebotstitel.',
      },
      {
        title: 'Aufträge zählen als beauftragt',
        content: 'Aufträge im Tab Lieferanten des Budgets, auch einer, der beim Vergeben eines Lieferantenangebots entsteht, zählen in ihrem Bereich als beauftragt, sofern sie nicht abgelehnt oder storniert sind. Ein Auftrag, dessen Kosten Sie nicht sehen dürfen, wird ohne Betrag gezählt, und der Tracker nennt deren Anzahl.',
      },
      {
        title: 'Zahlungen erfassen',
        content: 'Öffnen Sie die beauftragten Positionen. Jede ist als Erfasstes Angebot oder Auftrag gekennzeichnet. Klicken Sie auf Als bezahlt markieren, geben Sie den bezahlten Betrag und das Zahlungsdatum ein und speichern Sie. Zahlung bearbeiten ändert sie, Nicht bezahlt entfernt sie.',
        tip: 'Beträge in einer anderen Währung als das Budget werden nie umgerechnet. Sie fließen in keine Zahl ein und werden unter dem Tracker aufgeführt.',
      },
      {
        title: 'Mit dem angenommenen Budget vergleichen',
        content: 'Wenn das Budget angenommen wird, speichert CueQuote eine Kopie der Gesamtsumme und der Bereichssummen. Der Tracker zeigt dann den freigegebenen Betrag und das Datum neben der heutigen geplanten Summe mit der Differenz, und die Tabelle Nach Bereich erhält eine Spalte Freigegeben, damit Sie sehen, welcher Bereich sich verändert hat.',
      },
      {
        title: 'Dem Kunden zeigen, was sich geändert hat',
        content: 'Hat ein Kunde das Budget über Ihren CueQuote-Link angenommen und ändert sich danach eine Position, listet der Tracker jede neue, geänderte oder entfernte Position auf. Schreiben Sie einen kurzen Grund zu den Positionen, die Sie erklären möchten, setzen Sie das Häkchen bei „Diese Änderungen dem Kunden zeigen“ und klicken Sie auf Speichern. Oben auf der Seite, die Ihr Kunde über Ihren Link öffnet, sieht er die freigegebene Summe, die heutige Summe, die Differenz und jede geänderte Position mit Ihrem Grund.',
        tip: 'Ohne das Häkchen wird nichts gezeigt, und es wird keine E-Mail gesendet. Bitten Sie Ihren Kunden, den Link erneut zu öffnen. Ein Budget wird nur einmal angenommen; bitten Sie ihn daher, per Kommentar auf die Änderungen zu antworten.',
      },
      {
        title: 'Einen Zahlungsplan anlegen',
        content: 'Unter jeder beauftragten Position gibt es einen Zahlungsplan. Klicken Sie auf Rate hinzufügen, geben Sie eine Bezeichnung wie Anzahlung ein, wählen Sie einen Betrag oder einen Prozentsatz der Summe, legen Sie das Fälligkeitsdatum fest und wie viele Tage vorher Sie erinnert werden möchten, und speichern Sie. Jede Rate wird einzeln als bezahlt markiert, und die Position zeigt, was bisher bezahlt ist, sowie die nächste fällige oder die überfällige Rate.',
        tip: 'Bezahlte Raten zählen zu Bezahlt. Eine bezahlte Rate lässt sich erst entfernen, wenn Sie ihre Zahlung zurücknehmen.',
      },
      {
        title: 'Eine Stornofrist eintragen',
        content: 'Klicken Sie bei der Position auf Stornofrist hinzufügen, geben Sie den letzten Tag ein, an dem Sie stornieren können, eine Notiz wie Kostenlose Stornierung bis zu diesem Datum und wie viele Tage vorher Sie erinnert werden möchten. Ist das Datum vorbei, zeigt die Position das an.',
      },
      {
        title: 'Fälligkeiten im Blick behalten',
        content: 'Sobald eine Position einen Zahlungsplan hat, zeigt der Tracker zusätzlich Fällig in den nächsten 30 Tagen und, wenn eine Zahlung zu spät ist, Überfällig. Erinnerungen kommen per E-Mail und in den Benachrichtigungen vor jedem unbezahlten Fälligkeitsdatum, am Tag selbst und vor jeder Stornofrist. Sie gehen an die Person, die das Budget angelegt hat, sonst an den Inhaber des Workspace.',
        tip: 'Fällig in den nächsten 30 Tagen und Überfällig zählen nur Beträge in der Währung des Budgets.',
      },
    ],
  },
  {
    slug: 'planner-tasks',
    title: 'Planer-Aufgaben und die Übergabe an CueDeck',
    description: 'Führen Sie zu jedem Budget eine Aufgabenliste mit Fälligkeiten, Verantwortlichen und Erinnerungen, machen Sie aus KI-Tipps Aufgaben und öffnen Sie Ihre Veranstaltung für den Veranstaltungstag in CueDeck.',
    duration: '4 min',
    difficulty: 'beginner',
    category: 'Planer',
    mode: 'planner',
    videoUrl: '',
    whatYouLearn: [
      'Eine Aufgabe mit Fälligkeit, Verantwortlichem und Notiz anlegen',
      'Einen KI-Tipp als Aufgabe übernehmen',
      'Die Gruppen Überfällig, Diese Woche fällig, Später und Erledigt lesen',
      'Wer Aufgabenerinnerungen bekommt und wann',
      'CueDeck Check-in mit vorausgefüllten Veranstaltungsdaten öffnen',
    ],
    steps: [
      {
        title: 'Eine Aufgabe anlegen',
        content: 'Öffnen Sie ein gespeichertes Planer-Budget. Die Liste Aufgaben steht im Planer-Panel im Tab Plan. Klicken Sie auf Aufgabe hinzufügen, schreiben Sie, was zu tun ist, und legen Sie bei Bedarf ein Fälligkeitsdatum, eine verantwortliche Person aus Ihrem Workspace und eine Notiz fest. Verantwortlich sind Sie, sofern Sie niemand anderen wählen. Klicken Sie auf Aufgabe speichern.',
      },
      {
        title: 'Einen Tipp als Aufgabe übernehmen',
        content: 'Jeder Tipp aus dem KI-Plan hat die Schaltfläche Als Aufgabe übernehmen. Ein Klick fügt den Tipp als Aufgabe ohne Fälligkeit zur Liste hinzu. Bearbeiten Sie die Aufgabe, um Datum und Verantwortlichen festzulegen.',
        tip: 'Hat ein Tipp bereits eine Aufgabe, verschwindet seine Schaltfläche, sodass derselbe Tipp nicht doppelt hinzugefügt wird.',
      },
      {
        title: 'Die Gruppen abarbeiten',
        content: 'Aufgaben sind in Überfällig, Diese Woche fällig, Später und Erledigt gruppiert. Markieren Sie eine Aufgabe als erledigt, sobald sie fertig ist; sie wandert dann nach Erledigt, das eingeklappt bleibt und die Anzahl zeigt. Jede Aufgabe lässt sich bearbeiten oder löschen.',
      },
      {
        title: 'Erinnerungen an Aufgaben',
        content: 'Die verantwortliche Person bekommt eine Erinnerung in den Benachrichtigungen am Tag vor der Fälligkeit und am Fälligkeitstag, solange die Aufgabe nicht erledigt ist. Aufgabenerinnerungen werden nicht per E-Mail verschickt.',
      },
      {
        title: 'Den Veranstaltungstag an CueDeck übergeben',
        content: 'Unter dem Planer-Panel verweist die Karte Den Veranstaltungstag mit CueDeck steuern auf unser Schwesterprodukt für Online-Registrierung, Check-in-Schalter und Kiosk, Badge-Druck und einen Live-Ablaufplan. Klicken Sie auf CueDeck öffnen: CueDeck Check-in öffnet sich, und nach der Anmeldung ist der Dialog für eine neue Veranstaltung mit Name, Datum, Location, Stadt und Teilnehmerzahl aus Ihrem Budget vorausgefüllt. In CueDeck wird nichts angelegt, bis Sie die Veranstaltung dort selbst erstellen.',
        tip: 'Der Link enthält nur diese Veranstaltungsdaten, nie Ihren Namen, Ihren Kunden oder Preise. Mit Ausblenden entfernen Sie die Karte in diesem Browser.',
      },
    ],
  },
  {
    slug: 'multi-currency-pricing',
    title: 'Mehrwährungspreise',
    description: 'Legen Sie währungsspezifische Preise in Ihrem Katalog fest, damit Angebote automatisch den richtigen Kurs für jede Währung verwenden – ohne manuelle Umrechnung.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Einrichtung',
    mode: 'both',
    icon: '💱',
    whatYouLearn: [
      'Wie Sie USD-, EUR- und andere Währungspreise zu Katalogpositionen hinzufügen',
      'Wie die Angebotserstellung den richtigen Währungspreis auswählt',
      'Wie die automatische Umrechnungs-Fallback-Funktion bei fehlendem Lokalpreis funktioniert',
      'Best Practices zur Aktualisierung von Mehrwährungspreisen',
    ],
    steps: [
      {
        title: 'Katalogposition zur Bearbeitung öffnen',
        content: 'Gehen Sie über die Seitenleiste zu Katalog und klicken Sie auf eine beliebige Position, um das Detailpanel zu öffnen, dann auf Bearbeiten. Unterhalb des Standard-Preisfeldes sehen Sie den Abschnitt „Mehrwährungspreise". Hier können Sie Preise in weiteren Währungen über die Firmenstandard-Währung hinaus festlegen.',
        tip: 'Beginnen Sie mit den Währungen, die Sie am häufigsten verwenden, in der Regel EUR, USD und GBP für international tätige AV-Unternehmen.',
      },
      {
        title: 'Preis für jede Währung hinzufügen',
        content: 'Klicken Sie auf „Währungspreis hinzufügen" und wählen Sie eine Währung aus der Dropdown-Liste (EUR, USD, GBP, PLN, AED, EGP, CHF). Geben Sie den Mietpreis in dieser Währung ein. Wiederholen Sie dies für jede weitere Währung. Jeder eingetragene Preis ist ein fester Kurs, keine Umrechnung. So können Sie lokale Marktpreise und ausgehandelte Preise für verschiedene Regionen abbilden.',
      },
      {
        title: 'Verstehen, wie die Angebotserstellung den Preis auswählt',
        content: 'Wenn die KI ein Angebot in einer bestimmten Währung erstellt, sucht sie zuerst nach einem passenden Katalogpreis in derselben Währung. Haben Sie für eine Position einen USD-Preis festgelegt und das Angebot ist in USD, wird genau dieser Preis verwendet. So spiegeln Ihre Angebote immer Ihre tatsächlichen Sätze für jeden Markt wider, keine schwankenden Wechselkurse.',
        tip: 'Legen Sie realistische lokale Marktpreise fest, anstatt Ihre Heimatwährung umzurechnen. Ein PA-System, das in Polen für 500 €/Tag vermietet wird, kann in den USA einen anderen Marktpreis von 600 $/Tag haben.',
      },
      {
        title: 'Automatische Umrechnungs-Fallback',
        content: 'Wenn ein Angebot eine Währung verwendet, für die Sie keinen Preis für eine Katalogposition festgelegt haben, rechnet CueQuote automatisch Ihren Standard-Währungspreis zum aktuellen Markt-Wechselkurs um. Der umgerechnete Preis wird im Angebotseditor mit einem kleinen Wechselkurs-Symbol markiert, damit Sie ihn vor dem Versand prüfen können. Sie können jeden automatisch umgerechneten Preis manuell im Editor überschreiben.',
      },
      {
        title: 'Preise aktuell halten',
        content: 'Mehrwährungspreise sind statisch; sie aktualisieren sich nicht automatisch mit Wechselkursbewegungen. Überprüfen Sie sie regelmäßig (vierteljährlich empfohlen) und aktualisieren Sie Positionen, die erheblich von aktuellen Marktpreisen abgewichen sind. Für zugekaufte Positionen stimmen Sie Ihre Katalog-Währungspreise mit der Abrechnungswährung des Lieferanten ab, um Ihre Margen zu schützen.',
        tip: 'Setzen Sie eine vierteljährliche Kalendererinnerung, um Ihre 20 wichtigsten Katalogpositionen in allen Währungen zu überprüfen. Fünf Minuten Preispflege verhindern unangenehme Margenüberraschungen bei großen Angeboten.',
      },
    ],
  },
  {
    slug: 'proposal-approval-workflow',
    title: 'Angebots-Freigabeprozess',
    description: 'Aktivieren Sie die interne Freigabe, damit Angebote vor dem Versand an Kunden von einem Manager geprüft und genehmigt werden.',
    duration: '5 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'both',
    icon: '✅',
    whatYouLearn: [
      'Freigabeprozess in den Einstellungen aktivieren',
      'Wie Sie ein Angebot zur Freigabe einreichen',
      'Der Manager-Überprüfungsprozess und interne Kommentare',
      'Freigabestatus verstehen (ausstehend, genehmigt, abgelehnt)',
      'Was nach der Genehmigung oder Ablehnung mit einem Angebot passiert',
    ],
    steps: [
      {
        title: 'Freigabe in den Einstellungen aktivieren',
        content: 'Gehen Sie über die Seitenleiste zu Einstellungen und öffnen Sie den Tab „Angebote". Aktivieren Sie „Freigabe vor dem Versand erforderlich". Sobald aktiviert, muss jedes von einem Vertriebsmitarbeiter erstellte Angebot von einem Admin oder Inhaber genehmigt werden, bevor es an einen Kunden versendet werden kann. Inhaber und Admins können Angebote direkt versenden, ohne den Freigabeprozess zu durchlaufen.',
        tip: 'Aktivieren Sie die Freigabe, wenn Sie ein Vertriebsteam haben, das Angebote erstellt; so haben Manager eine Qualitätsstufe, bevor etwas die Kunden erreicht.',
      },
      {
        title: 'Angebot zur Freigabe einreichen',
        content: 'Wenn ein Vertriebsmitarbeiter ein Angebot fertiggestellt hat, klickt er auf „Zur Freigabe einreichen" statt auf „Senden". Dadurch wird das Angebot für weitere Bearbeitungen gesperrt und der Status auf „Freigabe ausstehend" geändert. Das Angebot erscheint sofort in der Freigabe-Warteschlange des Managers. Der Einreichende kann eine optionale Notiz hinzufügen, die dem Prüfer wichtige Informationen erläutert.',
      },
      {
        title: 'Manager prüft das Angebot',
        content: 'Manager (Admins und Inhaber) sehen eine Benachrichtigung in der App und einen E-Mail-Alert, wenn ein Angebot in ihre Freigabe-Warteschlange gelangt. Sie öffnen das Angebot in der vollständigen Nur-Lese-Ansicht: alle Positionen, Preise, Konditionen, Inklusivleistungen, Ausschlüsse und Gesamtbeträge sind sichtbar. Der Manager kann auch die PDF-Vorschau herunterladen, um genau zu sehen, was der Kunde erhalten würde.',
        tip: 'Prüfen Sie den Gesamtbetrag des Angebots, die Zahlungsbedingungen und die AGB sorgfältig: das sind die drei Bereiche, die vor dem Versand an Kunden am häufigsten angepasst werden müssen.',
      },
      {
        title: 'Interne Kommentare hinterlassen',
        content: 'Im Freigabe-Panel auf der rechten Seite des Angebots können Manager interne Kommentare hinterlassen, die nur für das Team sichtbar sind, nicht für den Kunden. Verwenden Sie Kommentare, um zu erläutern, was geändert werden muss: „Rabatt auf maximal 10% reduzieren" oder „Generatorausschluss für Außenveranstaltungen in die Konditionen aufnehmen". Der Einreichende sieht diese Kommentare sofort und kann das Angebot für Korrekturen entsperren.',
      },
      {
        title: 'Genehmigen oder ablehnen',
        content: 'Nach der Prüfung klickt der Manager auf „Genehmigen" oder „Ablehnen". Eine Genehmigung entsperrt die Schaltfläche „Senden" für den Einreichenden; er erhält eine Benachrichtigung, dass das Angebot versandbereit ist. Eine Ablehnung sendet das Angebot mit den sichtbaren Kommentaren des Managers zurück in den Entwurfsstatus, damit der Einreichende genau weiß, was vor der erneuten Einreichung zu beheben ist.',
      },
      {
        title: 'Freigabestatus auf einen Blick',
        content: 'Angebote im Freigabeprozess zeigen in der Angebotsliste einen von vier Status: Entwurf (noch nicht eingereicht), Freigabe ausstehend (wartet auf Manager-Prüfung), Genehmigt (versandbereit) oder Abgelehnt (zur Überarbeitung zurückgesendet). Filtern Sie die Angebotsliste nach Status, um Ihre gesamte Freigabe-Warteschlange auf einmal zu sehen. Genehmigte und versendete Angebote folgen dann dem normalen Ablauf: Gesendet → Angesehen → Gewonnen/Verloren.',
        tip: 'Legen Sie im Team eine Norm für die Bearbeitungszeit der Freigabe fest; 4 Arbeitsstunden ist ein häufiges Ziel. Verzögerte Freigaben können zeitkritische Angebote gefährden.',
      },
    ],
  },
  {
    slug: 'price-sync',
    title: 'Preisabgleich: Katalog- und Angebotspreise synchronisieren',
    description: 'Erkennen und beheben Sie automatisch Preisabweichungen zwischen Ihrem Gerätekatalog und aktiven Angeboten.',
    duration: '3 Min.',
    difficulty: 'intermediate',
    category: 'Angebote',
    mode: 'av',
    icon: '🔄',
    videoUrl: '',
    whatYouLearn: [
      'Wie Sie Preisabweichungen zwischen Katalog und Angebotspositionen erkennen',
      'Verwendung von „Katalogpreis verwenden" zur Aktualisierung des Angebots',
      'Verwendung von „Katalog aktualisieren" zum Festlegen eines neuen Standards',
      'Massenabgleich aller abweichenden Positionen auf einmal',
    ],
    steps: [
      {
        title: 'Angebot öffnen: Preisabgleich-Banner erscheint',
        content: 'Öffnen Sie ein Angebot im Editor. Weichen ein oder mehrere Positionspreise vom Gerätekatalog ab, erscheint über der Positionstabelle ein blauer „Preisabgleich"-Banner. Der Banner zeigt die Anzahl der nicht synchronisierten Positionen.',
        tip: 'Der Preisabgleich ist besonders nützlich direkt nach der KI-Generierung; die KI gleicht Katalogpositionen ab, kann aber gelegentlich leicht abweichende Preise verwenden.',
      },
      {
        title: 'Abweichungen überprüfen',
        content: 'Klicken Sie auf den Banner, um das Preisabgleich-Panel zu öffnen. Jede abweichende Position wird mit Name, aktuellem Angebotspreis, Katalogpreis und prozentualem Unterschied aufgelistet. Positionen mit mehr als 10% Unterschied sind rot markiert; kleinere Abweichungen erscheinen in Gelb.',
      },
      {
        title: 'Aktion pro Position wählen',
        content: 'Für jede abweichende Position stehen zwei Aktionen zur Auswahl: „Katalogpreis verwenden" aktualisiert die Angebotsposition auf den Katalogpreis; verwenden Sie dies, wenn der Katalog korrekt ist. „Katalog aktualisieren" setzt den Angebotspreis als neuen Standard im Katalog; verwenden Sie dies, wenn Sie den Preis für diesen Auftrag bewusst geändert haben.',
        tip: 'Verwenden Sie „Katalog aktualisieren" sparsam; es ändert den Preis für alle zukünftigen Angebote. Nur bei bewusst neuem Tarif verwenden, nicht bei Einmalrabatten.',
      },
      {
        title: 'Alle Positionen auf einmal abgleichen',
        content: 'Um alle Abweichungen auf einmal zu beheben, klicken Sie oben im Preisabgleich-Panel auf „Alle mit Katalog abgleichen". CueQuote aktualisiert alle abweichenden Positionen auf den Katalogpreis. Grüne Häkchen erscheinen neben jeder Position während der Synchronisation. Der Banner verschwindet, sobald alle Positionen synchronisiert sind.',
      },
    ],
  },
  {
    slug: 'production-budget-planning',
    title: 'Produktionsbudgetplanung für Veranstaltungsplaner',
    description: 'Generieren Sie umfassende AV-Produktionsbudgets mit Geräte-, Team- und Terminempfehlungen, die auf Ihre Veranstaltung zugeschnitten sind.',
    duration: '5 min',
    difficulty: 'beginner',
    category: 'Planer',
    mode: 'planner',
    videoUrl: '',
    whatYouLearn: [
      'Umschalten in den Planer-Modus für Veranstaltungsproduktionsbudgetierung',
      'Beschreiben Ihrer Veranstaltung für genaue KI-generierte Budgetschätzungen',
      'Lesen und Interpretieren der AV-Karte mit gruppierten Kategorien',
      'Verstehen von Budgetspannen und Teamempfehlungen',
      'Verwendung des Produktionszeitplans und Tipps für Lieferantengespräche',
    ],
    steps: [
      {
        title: 'Wechsel in den Planer-Modus',
        content: 'Klicken Sie im Schalter oben in der Seitenleiste auf „Planer“. Die andere Seite des Schalters zeigt Ihr Gewerk (AV, Video, Dolmetschen oder Leistungen): Dort erstellen Sie Angebote aus Ihrem eigenen Katalog. Der Planer-Modus verwendet Marktpreise statt Ihres Katalogs und ist ideal für Veranstaltungsprofis, die unabhängige Budgetanleitungen benötigen.',
        tip: 'Sie können jederzeit zwischen den Modi wechseln; Budgets und Einstellungen jedes Modus bleiben getrennt.',
      },
      {
        title: 'Neues Produktionsbudget erstellen',
        content: 'In der Seitenleiste steht Budgets unter Planung. Klicken Sie auf „Neues Budget“ und beschreiben Sie Ihre Veranstaltung in eigenen Worten: Art der Veranstaltung (Konferenz, Gala, Festival usw.), Name und Art der Location, erwartete Teilnehmerzahl, Datum und Dauer und was Sie brauchen (Präsentationen, Live-Musik, Streaming, Simultandolmetschen, Branding). Klicken Sie dann auf „Produktionsbudget erstellen“. Je mehr Details, desto genauer der KI-Plan.',
        tip: 'Sie können eine RFP oder ein Veranstaltungs-Brief direkt in die Beschreibung einfügen; die KI extrahiert die Schlüsselanforderungen automatisch.',
      },
      {
        title: 'Wählen Sie eine Vorlage',
        content: 'Wählen Sie im Schnellstart den Veranstaltungstyp, der Ihrer Veranstaltung am nächsten kommt: Konferenz, Hochzeit, Produktvorstellung, Galadinner, Workshop, Konzert, Hybridveranstaltung, Ausstellung, Kongress oder Mitgliederversammlung, Offsite oder Incentive-Reise, Benefizveranstaltung oder Jahresabschlussfeier. Die Vorlage füllt eine erste Beschreibung, die Teilnehmerzahl und die Anzahl der Tage aus, die Sie vor dem Erstellen ändern können. Sie können die Vorlagen auch überspringen und selbst beschreiben.',
        tip: 'Eine Vorlage ist ein Ausgangspunkt. Passen Sie die Beschreibung vor dem Erstellen an Ihre Veranstaltung an.',
      },
      {
        title: 'Überprüfen Sie die AV-Karte',
        content: 'Nach der Generierung zeigt der erste Abschnitt eine Karte "AV & Technical" an, die Audio, Video, Beleuchtung und Staging zusammenfasst. Diese Karte zeigt die Gesamtanzahl der Elemente für alle AV-Kategorien, die Budgetspanne (niedrig-hoch) und eine Zwischensumme. Klicken Sie auf die Karte, um sie zu erweitern und einzelne Positionen mit Beschreibungen, Mengen und Budgetspannen pro Element zu sehen. Diese einheitliche Ansicht macht es einfach, Ihre gesamten technischen Produktionskosten auf einen Blick zu verstehen.',
        tip: 'Die Budgetspanne spiegelt Marktschwankungen wider: das untere Ende ist für Standard-Geräte mit lokalen Lieferanten, das obere Ende für Premium-Lösungen mit Team-Redundanz.',
      },
      {
        title: 'Überprüfen Sie Teamempfehlungen und Zeitplan',
        content: 'Scrollen Sie nach unten, um den Abschnitt "Teamempfehlungen" (Rollen, Personalzahl pro Rolle, Tagessätze) und den "Veranstaltungszeitplan" (empfohlene Aufbautage, Veranstaltungstage, Abbau und technische Meilensteine) zu überprüfen. Verwenden Sie diese zur Unterrichtung Ihrer Angebotsanfragen bei Lieferanten und um realistische Erwartungen mit Ihrem Kunden bezüglich Arbeit und Zeitplanung zu setzen. Speichern oder exportieren Sie den gesamten Plan als PDF, um ihn mit Stakeholdern zu teilen.',
        tip: 'Teilen Sie die Budgetspanne frühzeitig mit Ihrem Kunden, um die Ausgaben abzustimmen, bevor Sie zum Markt gehen; dies verhindert Preisschock, wenn Lieferantenangebote eintreffen.',
      },
    ],
  },
  {
    slug: 'event-layout-designer',
    title: 'Veranstaltungs-Layout-Designer',
    description: 'Gestalten Sie Ihren Veranstaltungsgrundriss visuell: wählen Sie eine Veranstaltungsort-Vorlage, platzieren Sie AV-Equipment-Formen und exportieren Sie ein professionelles Layout als PDF oder PNG.',
    duration: '4 Min.',
    difficulty: 'intermediate',
    category: 'Proposals',
    mode: 'av',
    videoUrl: '',
    whatYouLearn: [
      'Öffnen des Layout-Tabs in einem Angebot',
      'Auswählen einer Veranstaltungsort-Vorlage als Ausgangspunkt',
      'Hinzufügen und Positionieren von AV-Equipment-Formen',
      'Speichern des Layouts im Angebot',
      'Exportieren des Layouts als PDF oder PNG',
    ],
    steps: [
      {
        title: 'Öffnen Sie den Layout-Tab',
        content: 'Öffnen Sie ein beliebiges Angebot im Editor. Klicken Sie in der Tab-Leiste oben (Ausrüstung | Bedingungen & Details | Risikoplan | Layout) auf "Layout". Der Layout-Designer öffnet sich als vollbreite Leinwand, leer für neue Angebote oder mit einem zuvor gespeicherten Layout.',
      },
      {
        title: 'Wählen Sie eine Veranstaltungsort-Vorlage',
        content: 'Klicken Sie im linken Panel auf "Vorlagen" und durchsuchen Sie die verfügbaren Veranstaltungsort-Vorlagen: Ballsaal, Konferenzraum, Theater, Freilichtbühne, Konferenzraum und Ausstellungshalle. Klicken Sie auf eine Vorlage, um sie als Ausgangspunkt auf die Leinwand zu laden. Die Vorlage zeichnet vorab die Raumgrenzen, den Bühnenbereich und standardmäßige Sitzreihen.',
        tip: 'Vorlagen sind Ausgangspunkte, keine festen Layouts; jedes Element kann nach dem Laden verschoben, in der Größe verändert oder gelöscht werden.',
      },
      {
        title: 'Fügen Sie AV-Equipment-Formen hinzu',
        content: 'Wechseln Sie im linken Panel zum Tab "AV-Elemente". Formen sind nach Kategorie gruppiert: Audio (Lautsprecher, Subwoofer, Mischpult-Position), Video (Bildschirme, LED-Panels, Projektoren, Kameras), Beleuchtung (Moving Heads, PAR-Strahler, Verfolger) und Bühnenbau (Bühnenblöcke, Podium, Traverse). Ziehen Sie eine beliebige Form auf die Leinwand und positionieren Sie sie per Drag.',
      },
      {
        title: 'Speichern Sie das Layout',
        content: 'Klicken Sie oben rechts im Designer auf "Layout speichern". Das Layout wird an dieses Angebot angehängt und ist für den Kunden auf der Freigabeseite unterhalb der Ausrüstungstabelle sichtbar. Das Speichern hat keinen Einfluss auf Ihre Ausrüstungszeilen; es ist ein visuelles Begleitdokument zum Angebot.',
      },
      {
        title: 'Als PDF oder PNG exportieren',
        content: 'Klicken Sie auf "Exportieren" und wählen Sie PDF (druckqualitätsgemäße Ausgabe, geeignet für die Aufnahme in ein Angebotspaket) oder PNG (zum Einbetten in E-Mails, Präsentationen oder WhatsApp). Die exportierte Datei enthält Ihr Firmenlogo in der Ecke, den Veranstaltungsnamen und eine Legende, die jede AV-Form identifiziert.',
        tip: 'Fügen Sie das Layout-PDF bei Angeboten für große oder komplexe Veranstaltungen dem Angebot-PDF bei; Kunden schätzen es zu sehen, wo jedes Gerät platziert wird.',
      },
    ],
  },
  {
    slug: 'two-factor-authentication',
    title: 'Zwei-Faktor-Authentifizierung',
    description: 'Fügen Sie Ihrem Konto eine zusätzliche Sicherheitsebene hinzu, indem Sie die Zwei-Faktor-Authentifizierung (2FA) mit einer Authentifizierungs-App aktivieren.',
    duration: '3 Min.',
    difficulty: 'beginner',
    category: 'Account',
    mode: 'both',
    videoUrl: '',
    whatYouLearn: [
      '2FA in den Kontoeinstellungen aktivieren',
      'QR-Code mit einer Authentifizierungs-App scannen',
      '6-stelligen Code zur Bestätigung der Einrichtung eingeben',
      'Backup-Codes sicher aufbewahren',
    ],
    steps: [
      {
        title: 'Gehen Sie zu Kontoeinstellungen',
        content: 'Klicken Sie in der Seitenleiste auf "Konto" (oder klicken Sie auf Ihr Profilbild unten links und wählen Sie "Kontoeinstellungen"). Scrollen Sie zum Abschnitt "Sicherheit". Sie sehen eine Karte "Zwei-Faktor-Authentifizierung", die den aktuellen Status anzeigt, standardmäßig deaktiviert.',
      },
      {
        title: 'Klicken Sie auf 2FA aktivieren',
        content: 'Klicken Sie auf die Schaltfläche "2FA aktivieren". Ein Einrichtungsdialog öffnet sich mit einem QR-Code und einem manuellen Einrichtungsschlüssel darunter. Öffnen Sie Ihre Authentifizierungs-App (Google Authenticator, Authy, 1Password oder eine TOTP-kompatible App) und scannen Sie den QR-Code. Wenn Ihre App kein QR-Scannen unterstützt, tippen Sie auf "Code manuell eingeben" und geben Sie den angezeigten Schlüssel ein.',
      },
      {
        title: 'Geben Sie den 6-stelligen Code ein',
        content: 'Ihre Authentifizierungs-App zeigt einen zeitbasierten 6-stelligen Code an, der alle 30 Sekunden aktualisiert wird. Geben Sie den aktuellen Code in das Bestätigungsfeld in CueQuote ein und klicken Sie auf "Verifizieren und aktivieren". Nach der Verifizierung ist 2FA sofort aktiv: jede zukünftige Anmeldung erfordert Ihr Passwort plus einen Code aus Ihrer Authentifizierungs-App.',
        tip: 'Geben Sie den Code zügig ein; TOTP-Codes laufen nach 30 Sekunden ab. Wenn der Code abgelehnt wird, warten Sie auf den nächsten Code in Ihrer App und versuchen Sie es erneut.',
      },
      {
        title: 'Backup-Codes speichern',
        content: 'Nach der Aktivierung von 2FA zeigt CueQuote 8 Einmal-Backup-Codes. Laden Sie diese herunter oder kopieren Sie sie und bewahren Sie sie an einem sicheren Ort auf (Passwort-Manager, ausgedrucktes Blatt in einem Safe). Wenn Sie jemals den Zugang zu Ihrer Authentifizierungs-App verlieren, ermöglicht Ihnen ein Backup-Code die Anmeldung und das Deaktivieren oder Zurücksetzen von 2FA. Jeder Code kann nur einmal verwendet werden.',
        tip: 'Bewahren Sie Backup-Codes niemals am selben Ort wie Ihr Passwort auf. Ein Passwort-Manager mit einer separaten Notiz für 2FA-Codes ist ein guter Ansatz.',
      },
    ],
  },
  {
    slug: 'ocr-file-attachments',
    title: 'OCR-Dateianhänge',
    description: 'Fügen Sie gescannte PDFs oder Bilder zu einem Angebot hinzu und lassen Sie CueQuote automatisch Text extrahieren, damit die KI technische Rider und Ausrüstungslisten lesen und verwenden kann.',
    duration: '3 Min.',
    difficulty: 'beginner',
    category: 'Proposals',
    mode: 'both',
    videoUrl: '',
    whatYouLearn: [
      'Anhängen von Dateien an ein neues Angebot',
      'Automatisches Ausführen von OCR bei gescannten Dokumenten',
      'Überprüfen des extrahierten Textes vor der Generierung',
      'Unterstützte Dateitypen und Sprachen',
    ],
    steps: [
      {
        title: 'Klicken Sie auf Anhänge in einem neuen Angebot',
        content: 'Starten Sie ein neues Angebot und navigieren Sie zum Abschnitt "Anhänge" unterhalb des Ereignisbeschreibungsfeldes. Klicken Sie auf "Datei hochladen" oder ziehen Sie eine Datei in die Upload-Zone. Unterstützte Formate sind PDF, JPG, PNG und TIFF. Sie können bis zu 5 Dateien pro Angebot anhängen; jede Datei kann bis zu 10 MB groß sein.',
      },
      {
        title: 'Laden Sie ein gescanntes PDF oder Bild hoch',
        content: 'Wählen Sie Ihren gescannten technischen Rider, Ihre Ausrüstungsliste, Ihren Grundriss oder Ihr Veranstaltungs-Briefing. Bereits maschinenlesbare PDFs (exportiert aus Word, Excel oder einem Design-Tool) werden sofort verarbeitet. Gescannte Dokumente und Bilder werden automatisch an die OCR-Engine gesendet, die den gesamten Text aus der Datei erkennt und extrahiert.',
      },
      {
        title: 'Überprüfen Sie den extrahierten Text',
        content: 'Nach Abschluss der OCR klicken Sie auf den Anhang-Chip, um die Vorschau des extrahierten Textes zu erweitern. Überprüfen Sie die Ausgabe, um sicherzustellen, dass wichtige Details (Ausrüstungsnamen, Mengen, technische Spezifikationen) korrekt erfasst wurden. Sie können den extrahierten Text direkt im Vorschaufeld bearbeiten, bevor Sie das Angebot generieren.',
        tip: 'Für beste OCR-Genauigkeit verwenden Sie Scans mit 300 DPI oder höher. Vermeiden Sie Dateien, bei denen Text Grafiken überlagert oder sehr kleine Schriftarten verwendet werden.',
      },
      {
        title: 'Generieren Sie das Angebot mit extrahiertem Inhalt',
        content: 'Klicken Sie auf "Angebot generieren". Die KI erhält sowohl Ihre schriftliche Beschreibung als auch den vollständigen extrahierten Text aus allen Anhängen als kombinierten Kontext. Sie fügt beide Quellen intelligent zusammen, dabei werden spezifische Modellnummern, Mengen und technische Anforderungen aus dem Rider aufgegriffen.',
        tip: 'OCR unterstützt englischen und arabischen Text. Mehrsprachige Dokumente (z. B. ein arabischer Rider mit englischen Gerätemodellnamen) werden korrekt verarbeitet; die KI liest beide Sprachen im selben Dokument.',
      },
    ],
  },
  {
    slug: 'real-time-comment-notifications',
    title: 'Echtzeit-Kommentar-Benachrichtigungen',
    description: 'Erhalten Sie sofortige Benachrichtigungen, wenn Kunden Ihre freigegebenen Angebote kommentieren, damit Sie wichtige Rückmeldungen oder Überarbeitungsanfragen nie verpassen.',
    duration: '2 Min.',
    difficulty: 'beginner',
    category: 'Angebote',
    mode: 'both',
    videoUrl: '',
    whatYouLearn: [
      'Wie Echtzeit-Benachrichtigungen funktionieren, wenn Kunden kommentieren',
      'Was Sie in der Toast-Benachrichtigung sehen',
      'Wie Sie auf Kommentare über das Glockensymbol zugreifen',
      'Direkt vom Editor aus auf Kommentare antworten',
    ],
    steps: [
      {
        title: 'Kunde kommentiert Ihr freigegebenes Angebot',
        content: 'Wenn Sie ein Angebot an einen Kunden senden, erhält dieser einen Freigabe-Link. Auf der Freigabe-Seite kann er Kommentare im Kommentar-Bereich unten hinterlassen. Jeder Kommentar wird mit einem Zeitstempel versehen und dem Namen des Kunden zugeordnet. In dem Moment, in dem er seinen Kommentar absendet, erhalten Sie sofort eine Benachrichtigung.',
      },
      {
        title: 'Sie erhalten sofort eine Toast-Benachrichtigung',
        content: 'Eine Toast-Benachrichtigung erscheint in der unteren rechten Ecke Ihres Bildschirms und zeigt den Namen des Kunden, eine Vorschau seines Kommentars (erste ~50 Zeichen) und den Angebotstitel. Die Benachrichtigung ist farbcodiert nach Priorität: Überarbeitungsanfragen erscheinen in Bernsteinfarbe, allgemeine Kommentare in Blau. Der Toast verschwindet nach 5 Sekunden automatisch, aber Sie können darauf klicken, um direkt zum Angebot zu springen.',
        tip: 'Halten Sie die CueQuote-App aktiv in Ihrem Browser, um Toast-Benachrichtigungen zu sehen. Wenn die App nicht offen ist, erhalten Sie weiterhin eine E-Mail-Benachrichtigung und das Glockensymbol.',
      },
      {
        title: 'Rufen Sie Kommentare über das Glockensymbol auf',
        content: 'Klicken Sie auf das Glockensymbol (🔔) in der oberen rechten Ecke der Navigationsleiste. Ein Dropdown-Menü erscheint, das alle ungelesenen Kommentare und Benachrichtigungen anzeigt, gruppiert nach Angebot. Jede Zeile zeigt den Namen des Kunden, einen Vorschautext und den Angebotstitel. Klicken Sie auf einen Kommentar, um das Angebot zu öffnen und zum Kommentar-Tab zu springen. Sobald Sie den Kommentar-Tab öffnen, sinkt der Benachrichtigungs-Zähler an der Glocke.',
      },
      {
        title: 'Klicken Sie auf "Ansicht & Antwort", um zu antworten',
        content: 'Klicken Sie in der Toast-Benachrichtigung oder im Dropdown der Glocke auf den Link "Ansicht & Antwort", um direkt zum Angebots-Editor mit dem geöffneten Kommentar-Tab zu springen. Alle Kundenkommentare erscheinen in chronologischer Reihenfolge. Geben Sie Ihre Antwort in das Textfeld unter einem beliebigen Kommentar ein und drücken Sie Senden. Ihre Antwort ist für den Kunden sofort auf der Freigabe-Seite sichtbar.',
        tip: 'Kunden sehen ein rotes Abzeichen auf dem Kommentar-Bereich, das anzeigt, wie viele ungelesene Antworten von Ihnen vorhanden sind. Schnelle Antworten halten das Gespräch aktiv.',
      },
    ],
  },
  {
    slug: 'website-quote-form',
    title: 'Angebotsformular auf Ihrer Website',
    description: 'Besucher beschreiben ihre Veranstaltung auf Ihrer eigenen Website und erhalten sofort eine Budgetspanne; Sie erhalten den Kontakt und ein kalkuliertes Angebot als Entwurf.',
    duration: '4 Min.',
    difficulty: 'beginner',
    category: 'Setup',
    mode: 'av',
    whatYouLearn: [
      'Einen Widget-Schlüssel für Ihre Domains anlegen',
      'Das Formular in die Website einfügen',
      'Was Besucher sehen und was privat bleibt',
      'Eingehende Anfragen bearbeiten',
    ],
    steps: [
      {
        title: 'Formular in den Einstellungen anlegen',
        content: 'Öffnen Sie die Einstellungen und suchen Sie „Angebotsformular für die Website". Klicken Sie auf „Formular einrichten", vergeben Sie einen Namen wie „Hauptwebsite" und tragen Sie die Domains ein, auf denen es laufen soll. Tragen Sie ihrefirma.de und www.ihrefirma.de ein, wenn Ihre Seite auf beiden antwortet; das Formular läuft nur auf den eingetragenen Domains, und ein fehlendes www ist der häufigste Grund, warum scheinbar nichts passiert.',
        tip: 'Das Widget ist ab dem Pro-Plan verfügbar.',
      },
      {
        title: 'Script-Tag kopieren',
        content: 'CueQuote zeigt ein fertiges Script-Tag mit Ihrem Schlüssel und Ihrer Markenfarbe. Kopieren Sie es; es gibt nichts zu bearbeiten.',
        tip: 'Der Schlüssel beginnt mit cq_pub_ und ist für die Öffentlichkeit gedacht. Fügen Sie niemals einen cq_live_ API-Schlüssel auf einer Website ein; der ist geheim.',
      },
      {
        title: 'In die Website einfügen',
        content: 'Setzen Sie das Tag auf die Seite, wo das Formular erscheinen soll. In WordPress nutzen Sie einen Custom-HTML-Block, in Squarespace einen Code-Block, in Wix oder Webflow ein Embed-Element. Das Formular erscheint genau dort, wo das Tag steht, oder per data-target an einer bestimmten Stelle.',
        tip: 'Es rendert in einem isolierten Shadow Root: Es kann Ihr Layout nicht zerstören und Ihr CSS kann es nicht zerstören.',
      },
      {
        title: 'Wie ein Besucher testen',
        content: 'Laden Sie die Seite, beschreiben Sie eine echte Veranstaltung, geben Sie Gästezahl sowie Ihren Namen und Ihre E-Mail an und senden Sie ab. Innerhalb einer Minute sollten Sie eine Budgetspanne mit Aufschlüsselung nach Kategorien sehen.',
        tip: 'Erscheint „This key is not enabled for…", steht die getestete Domain nicht auf der Liste; ergänzen Sie sie in den Einstellungen.',
      },
      {
        title: 'Die Anfrage bearbeiten',
        content: 'Sie erhalten sofort eine E-Mail mit den Daten des Besuchers, der gezeigten Spanne und einem Button zum Entwurf. In CueQuote wartet ein vollständig kalkuliertes Angebot mit bereits zugeordnetem Kunden. Preise prüfen, anpassen, senden.',
        tip: 'Besucher sehen ausschließlich Spannen. Ihre Einzelpreise und Ihre Geräteliste erscheinen nie auf Ihrer öffentlichen Seite.',
      },
    ],
  },
  {
    slug: 'webhooks',
    title: 'Angebotsereignisse an Ihr CRM senden',
    description: 'Erhalten Sie einen sofortigen signierten Rückruf, wenn ein Kunde ein Angebot ansieht, annimmt oder ablehnt, so bleiben Ihre eigenen Systeme auf dem Stand, ohne dass jemand etwas abtippt.',
    duration: '5 Min.',
    difficulty: 'advanced',
    category: 'Setup',
    mode: 'av',
    whatYouLearn: [
      'Einen Endpunkt hinzufügen und Ereignisse auswählen',
      'Ihr Signaturgeheimnis sicher aufbewahren',
      'Prüfen, ob eine Anfrage wirklich von CueQuote stammt',
      'Einen Endpunkt erkennen, der nicht mehr funktioniert',
    ],
    steps: [
      {
        title: 'Endpunkt hinzufügen',
        content: 'Öffnen Sie die Einstellungen und suchen Sie „Webhooks“. Klicken Sie auf „Endpunkt hinzufügen“ und fügen Sie die https-URL ein, die die Ereignisse empfangen soll. Haken Sie die gewünschten Ereignisse an; die meisten beginnen mit proposal.accepted, denn das ist das Ereignis, das ein CRM wissen sollte.',
        tip: 'Webhooks sind im Business-Tarif enthalten. Die URL muss https sein; einfaches http wird abgelehnt.',
      },
      {
        title: 'Signaturgeheimnis kopieren',
        content: 'Sobald der Endpunkt angelegt ist, wird Ihnen ein Geheimnis angezeigt, das mit whsec_ beginnt. Kopieren Sie es jetzt in Ihre Umgebungsvariablen; es wird genau einmal angezeigt und kann nicht erneut aufgerufen werden.',
        tip: 'Verloren? Löschen Sie den Endpunkt und legen Sie ihn neu an. Sie erhalten ein neues Geheimnis.',
      },
      {
        title: 'Signatur prüfen',
        content: 'Jede Anfrage enthält einen X-CueQuote-Signature-Header mit einem Zeitstempel und einem HMAC-SHA256 aus diesem Zeitstempel und dem Rohtext, signiert mit Ihrem Geheimnis. Berechnen Sie ihn neu und vergleichen Sie, bevor Sie irgendetwas vertrauen. Ohne diese Prüfung kann jeder, der Ihre URL kennt, Ihnen gefälschte Angebote schicken.',
        tip: 'Hashen Sie die rohen Bytes. Das JSON zu parsen und neu zu serialisieren ändert die Bytes, und die Signatur passt nie; das ist der mit Abstand häufigste Fehler.',
      },
      {
        title: 'Schnell antworten',
        content: 'Geben Sie einen beliebigen 2xx-Status zurück, sobald Sie das Payload angenommen haben, und erledigen Sie die langsame Arbeit danach. Wir brechen nach 10 Sekunden ab, und eine Zeitüberschreitung wird als Fehler erfasst.',
        tip: 'Behandeln Sie Ihren Handler als idempotent: richten Sie sich nach Angebots-ID und Ereignis, statt davon auszugehen, dass jedes Ereignis genau einmal ankommt.',
      },
      {
        title: 'Auf Fehler achten',
        content: 'In den Einstellungen zeigt jeder Endpunkt, wie viele Zustellungen er in den letzten 7 Tagen erhalten hat und wie viele fehlgeschlagen sind. Ein rotes „Fehlerhaft“-Abzeichen bedeutet, dass Ihr Endpunkt einen Fehler zurückgab oder das Zeitlimit überschritt.',
        tip: 'Ein gelegentlicher Blick lohnt sich: Wenn eine CRM-Integration stillschweigend ausfällt, sagt Ihnen nichts anderes Bescheid; es kommen einfach keine Angebote mehr an.',
      },
    ],
  },
  {
    slug: 'getting-supplier-quotes',
    title: 'Angebote von Lieferanten einholen',
    description: 'Fragen Sie mehrere Subunternehmer nach ihrem Preis, vergleichen Sie die Antworten nebeneinander und vergeben Sie, ohne dass einer Ihre Preise oder Ihren Kunden sieht.',
    duration: '5 Min.',
    difficulty: 'intermediate',
    category: 'Einrichtung',
    mode: 'both',
    whatYouLearn: [
      'Mehrere Lieferanten in einem Schritt um einen Preis bitten',
      'Was ein Lieferant beim Öffnen des Links sieht',
      'Angebote vergleichen, auch die nicht direkt vergleichbaren',
      'Ein Angebot vergeben und in einen Auftrag verwandeln',
      'Wie viele offene Anfragen jeder Tarif erlaubt',
    ],
    steps: [
      {
        title: 'Reiter Lieferanten öffnen, „Angebote einholen“ klicken',
        content: 'Öffnen Sie einen Auftrag mit Positionen, gehen Sie auf den Reiter Lieferanten und klicken Sie „Angebote einholen“. Der Knopf steht neben „Fremdvergabe“ und davor, weil die Frage nach dem Preis der Zusage vorausgeht.',
        tip: 'Im Modus Ihres Gewerks (AV, Video, Dolmetschen oder Leistungen) haken Sie einzelne Positionen an. Im Planer-Modus wählen Sie einen ganzen Bereich, genau wie bei Aufträgen.',
      },
      {
        title: 'Mehr als einen Lieferanten wählen',
        content: 'Die Liste ist bewusst mehrfach auswählbar. Einzeln zu fragen endet mit einem Angebot und nichts zum Vergleichen. Haken Sie jedes Dry-Hire-Haus oder Gewerk an, von dem Sie einen Preis wollen, und jeder erhält seinen eigenen Link.',
      },
      {
        title: 'Sagen, bis wann Sie den Preis brauchen',
        content: 'Setzen Sie ein „Preis benötigt bis“-Datum und ergänzen Sie eine Notiz, falls die Zahl von etwas abhängt: Anlieferung inklusive, Personal nicht, solche Dinge. Der Leistungstext entsteht aus den gewählten Positionen und beschreibt, was geliefert wird, nicht worum es bei der Veranstaltung geht.',
        tip: 'Nennt der Text oder Ihre Notiz Ihren Kunden, verweigert CueQuote den Versand und nennt das Wort. Eine Anfrage verlässt das Haus genau wie ein Auftrag.',
      },
      {
        title: 'Senden und Links weitergeben',
        content: 'Jeder Lieferant bekommt seinen eigenen Link mit Kopier-Knopf. Er sieht Mengen, Termine und den Ort. Nie Ihre Preise, nie Ihren Kunden, nie wen Sie sonst gefragt haben.',
      },
      {
        title: 'Den Vergleich richtig lesen',
        content: 'Die Angebote laufen im selben Reiter ein, das günstigste zuerst, mit dem Abstand zum nächsten in Euro statt zum Selbstausrechnen. Positionen, die ein Lieferant nicht liefern kann, sind auf seiner Karte markiert.',
        tip: 'Ein Angebot, dem zwei Ihrer sechs Positionen fehlen, ist nicht das günstigste; es ist ein anderes. Darum die Markierung, statt eine kleinere Summe für sich sprechen zu lassen.',
      },
      {
        title: 'Eines vergeben',
        content: '„Dieses Angebot vergeben“ macht daraus einen Auftrag zu dem Preis, den dieser Lieferant genannt hat, nicht zu Ihrer Schätzung. Sein Link erlischt, und der Auftrag verhält sich wie jeder direkt erstellte: gleiche Versicherungsprüfung, gleiche Annahme, gleiche Unterschrift.',
        tip: 'Free erlaubt 6 offene Anfragen gleichzeitig, Starter 30, ab Pro unbegrenzt. Eine zurückgezogene Anfrage gibt den Platz frei.',
      },
    ],
  },
  {
    slug: 'supplier-compliance',
    title: 'Lieferantenzertifikate und Ablauf-Warnungen',
    description: 'Sammeln Sie Haftpflicht, LOLER und den Rest je Lieferant, geben Sie sie selbst frei, und erfahren Sie es, bevor sie ablaufen.',
    duration: '6 Min.',
    difficulty: 'intermediate',
    category: 'Einrichtung',
    mode: 'both',
    whatYouLearn: [
      'Sehen, was ein Lieferant hat und was für diesen Auftrag fehlt',
      'Einen Lieferanten ohne Konto hochladen lassen',
      'Einen Upload freigeben, bevor er zählt',
      'Warum gegen Ihren Abbau geprüft wird',
      'Ablauf-Erinnerungen und wer sie bekommt',
    ],
    steps: [
      {
        title: 'Sehen, was fehlt',
        content: 'Öffnen Sie im Auftrag den Reiter Lieferanten und wählen Sie einen Lieferanten. Über den Aufträgen steht, was vorliegt und was fehlt, datiert auf den Tag, an dem Ihr Team vor Ort ist, nicht auf heute.',
        tip: 'Deckung, die bei der Buchung gilt und in der Veranstaltungswoche ausläuft, ist genau der Fall dafür. Eine Prüfung gegen heute winkt sie durch.',
      },
      {
        title: 'Das Fehlende anfordern',
        content: 'Klicken Sie „Dokumente anfordern“. Was fehlt, ist bereits angehakt; ergänzen Sie, was Sie sonst hinterlegt haben möchten. Sie erhalten einen Link zum Versenden.',
        tip: 'Fordern Sie an, was Sie wirklich brauchen. Jedes Mal alles anzufordern bringt Lieferanten bei, Ihre Anfragen zu ignorieren.',
      },
      {
        title: 'Der Lieferant lädt hoch',
        content: 'Er öffnet den Link ohne Konto und ohne Passwort und lädt jedes Zertifikat mit Ausstellungs- und Ablaufdatum hoch. Das Ablaufdatum ist Pflicht: ein Nachweis ohne Ablauf kann eine gegen den Abbau datierte Prüfung nicht erfüllen, ihn anzunehmen wäre ein Upload ohne Wirkung.',
      },
      {
        title: 'Vor dem Zählen freigeben',
        content: 'Ein Upload steht auf „Wartet auf Ihre Prüfung“. Er öffnet die Sperre erst nach Ihrer Freigabe, damit kein Lieferant seinen eigenen Auftrag mit einem leeren PDF freischaltet. Eine Ablehnung hält den Grund fest.',
        tip: 'Das ist Absicht. Der Bildschirm zeigt nie ein Dokument als erfüllend an, das die Datenbank nicht anerkennt.',
      },
      {
        title: 'Blockiert? Anfordern statt übergehen',
        content: 'Ist ein Auftrag blockiert, haben Sie drei Wege: mit festgehaltener Begründung übergehen, den Lieferanten wechseln, oder „Beim Lieferanten anfordern“. Das sendet den Upload-Link, ohne den Entwurf anzufassen. Nur der letzte behebt das Problem wirklich.',
      },
      {
        title: 'Ablauf-Erinnerungen',
        content: 'Ab Pro werden Sie 30 Tage, 7 Tage und am Tag selbst gewarnt, aber nur für Lieferanten, mit denen Sie im letzten Jahr tatsächlich gearbeitet haben. Ein Zertifikat von jemandem, den Sie 2024 einmal eingesetzt haben, ist keine Nachricht, und eine Erinnerung, die grundlos ruft, landet im Papierkorb.',
        tip: 'Der Bestand selbst (Upload, Ablage, Freigabe und die Sendesperre) ist in jedem Tarif kostenlos. Die bezahlten Tarife ergänzen Breite und die automatischen Erinnerungen.',
      },
    ],
  },
]
