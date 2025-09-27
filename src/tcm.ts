export type ElementKey = 'Holz' | 'Feuer' | 'Erde' | 'Metall' | 'Wasser'

export const ELEMENTS: ElementKey[] = ['Holz','Feuer','Erde','Metall','Wasser']

// 125 Items (25 je Element), Skala 0–4
export const TCM_ITEMS: { prompt: string, element: ElementKey }[] = [
  // --- Holz (25) ---
  { prompt: "Ich brauche regelmäßige Bewegung und Dehnen, um mich wohl zu fühlen.", element: 'Holz' },
  { prompt: "Unter Druck werde ich leicht reizbar oder frustriert.", element: 'Holz' },
  { prompt: "Verspannungen in Nacken/Schultern treten bei Stress häufiger auf.", element: 'Holz' },
  { prompt: "Ein tiefes Seufzen bringt mir spürbare Erleichterung.", element: 'Holz' },
  { prompt: "Nach Bewegung fühlt sich mein Brustkorb freier an.", element: 'Holz' },
  { prompt: "Ich plane gern voraus und brauche Ziele; ohne sie stagniere ich.", element: 'Holz' },
  { prompt: "Ich reagiere empfindlich auf Windzug (z. B. im Nacken).", element: 'Holz' },
  { prompt: "Meine Stimmung hellt sich durch frische Luft und Aktivität auf.", element: 'Holz' },
  { prompt: "Saurer Geschmack (z. B. Zitrus, Fermentiertes) bekommt mir in Maßen.", element: 'Holz' },
  { prompt: "Bei Enge/Frust hilft mir kurze, intensive Bewegung.", element: 'Holz' },
  { prompt: "Ich neige zu Seitenstechen/Flankenspannung bei Anspannung.", element: 'Holz' },
  { prompt: "Ich neige zu Kopfschmerzen, die sich mit Bewegung bessern.", element: 'Holz' },
  { prompt: "Ich habe manchmal trockene oder müde Augen am Abend.", element: 'Holz' },
  { prompt: "Ich knirsche oder presse bei Stress die Zähne.", element: 'Holz' },
  { prompt: "Ich vertrage kleine, häufige Pausen besser als lange Sitzphasen.", element: 'Holz' },
  { prompt: "Ich reagiere sensibel auf Ärger/Unrecht und will es „in Bewegung bringen“.", element: 'Holz' },
  { prompt: "Ich empfinde Stretching/Yoga als besonders wohltuend.", element: 'Holz' },
  { prompt: "Meine Nägel wirken empfindlich oder brechen leicht bei Stress.", element: 'Holz' },
  { prompt: "Ich spüre innere Unruhe, wenn Pläne kurzfristig geändert werden.", element: 'Holz' },
  { prompt: "Ich neige zu wechselndem Appetit je nach Stressniveau.", element: 'Holz' },
  { prompt: "Ich fühle mich im Frühling besonders antriebsvoll oder unruhig.", element: 'Holz' },
  { prompt: "Mir hilft es, Struktur festzulegen und dann flexibel auszuführen.", element: 'Holz' },
  { prompt: "Meine Verdauung reagiert auf Emotionen (z. B. Stress/Druck).", element: 'Holz' },
  { prompt: "Ich reagiere körperlich mit Anspannung, bevor ich es mental merke.", element: 'Holz' },
  { prompt: "Ich brauche Ventile (Sport/Spaziergang), um Spannung loszulassen.", element: 'Holz' },

  // --- Feuer (25) ---
  { prompt: "Ich bin kontaktfreudig und erhole mich durch Austausch mit anderen.", element: 'Feuer' },
  { prompt: "Ich neige zu innerer Hitze (z. B. rasches Warmwerden, Schweiß).", element: 'Feuer' },
  { prompt: "Ich habe gelegentlich unruhigen Schlaf oder späte Gedankenkarusselle.", element: 'Feuer' },
  { prompt: "Bittere Komponenten (z. B. Rucola, Chicorée) empfinde ich als angenehm.", element: 'Feuer' },
  { prompt: "Ich erhitze mich schnell bei Aufregung oder Sport.", element: 'Feuer' },
  { prompt: "Ich spreche gern und lebhaft, wenn ich mich wohlfühle.", element: 'Feuer' },
  { prompt: "Ich spüre manchmal Herzklopfen in Stresssituationen.", element: 'Feuer' },
  { prompt: "Ich neige zu Mund-/Zungenempfindlichkeit bei sehr scharfen Speisen.", element: 'Feuer' },
  { prompt: "Ich habe öfter Durst und trinke gern in kleinen Schlucken.", element: 'Feuer' },
  { prompt: "Leichte, klare Brühen/Tees beruhigen mich.", element: 'Feuer' },
  { prompt: "Ich reagiere sensibel auf Hitzeperioden im Sommer.", element: 'Feuer' },
  { prompt: "Ich neige in Phasen intensiver Arbeit zu leichter Unruhe.", element: 'Feuer' },
  { prompt: "Ich erhole mich gut durch Zeiten der Stille trotz Geselligkeit.", element: 'Feuer' },
  { prompt: "Ich habe Phasen von starker Begeisterung und großem Tatendrang.", element: 'Feuer' },
  { prompt: "Ich neige zu röteren Wangen bei Aufregung oder Wärme.", element: 'Feuer' },
  { prompt: "Ich bemerke gelegentlich leichten Nachtschweiß.", element: 'Feuer' },
  { prompt: "Ich profitiere von Entspannungsritualen am Abend.", element: 'Feuer' },
  { prompt: "Ich neige dazu, mich schnell zu begeistern und ebenso schnell zu ermüden.", element: 'Feuer' },
  { prompt: "Starke Emotionen (Freude/Ärger) wirken sofort auf meinen Körper.", element: 'Feuer' },
  { prompt: "Ich reagiere empfindlich auf koffeinhaltige Getränke am späten Tag.", element: 'Feuer' },
  { prompt: "Ich brauche eine Balance aus Aktivität und ruhiger Ausrichtung.", element: 'Feuer' },
  { prompt: "Ich neige bei Überlastung zu Gereiztheit/Überhitzung.", element: 'Feuer' },
  { prompt: "Ich mag leichte bittere Tees (z. B. Kräuter) in Maßen.", element: 'Feuer' },
  { prompt: "Ich spüre meine Grenzen, wenn ich mich „überhitzt“ fühle.", element: 'Feuer' },
  { prompt: "Ich profitiere von Abkühlung (frische Luft, lauwarme Getränke).", element: 'Feuer' },

  // --- Erde (25) ---
  { prompt: "Warme, gekochte Mahlzeiten bekommen mir besser als viel Rohkost.", element: 'Erde' },
  { prompt: "Nach kalten Getränken oder Eis fühle ich mich eher schwer/müde.", element: 'Erde' },
  { prompt: "Regelmäßige Essenszeiten stabilisieren mein Energielevel.", element: 'Erde' },
  { prompt: "Ich neige in Stressphasen zu Süßhunger und Backwaren.", element: 'Erde' },
  { prompt: "Ich fühle mich bei feucht-kaltem Wetter schwer und antriebslos.", element: 'Erde' },
  { prompt: "Ich fühle mich stabil, wenn ich Frühstück/Lunch nicht auslasse.", element: 'Erde' },
  { prompt: "Ich neige zu Völlegefühl, wenn ich hastig oder nebenbei esse.", element: 'Erde' },
  { prompt: "Ich profitiere von Suppen/Eintöpfen als Hauptmahlzeit.", element: 'Erde' },
  { prompt: "Ich friere leichter, wenn ich tagsüber zu wenig gegessen habe.", element: 'Erde' },
  { prompt: "Nach großen, schweren Mahlzeiten werde ich schläfrig.", element: 'Erde' },
  { prompt: "Ich vertrage ballaststoffreiche Kost, wenn sie gut gegart ist.", element: 'Erde' },
  { prompt: "Ich mag gedämpfte/geschmorte Speisen mehr als sehr trockene.", element: 'Erde' },
  { prompt: "Ich gebe meinem Essen gern eine einfache, klare Struktur.", element: 'Erde' },
  { prompt: "Ich neige zu Wassereinlagerungen/Schwere in den Beinen bei Wetterwechsel.", element: 'Erde' },
  { prompt: "Ich fühle mich wohler mit Mahlzeiten, die süßlich-mild sind (z. B. Kürbis).", element: 'Erde' },
  { prompt: "Ich profitiere von ruhigem Essen ohne Bildschirm/Multitasking.", element: 'Erde' },
  { prompt: "Wenn ich durcheinander esse, reagiere ich mit Blähungen/Unwohlsein.", element: 'Erde' },
  { prompt: "Ich mag Getreidebreie/Hafer als warmes Frühstück.", element: 'Erde' },
  { prompt: "Ich spüre schnell, wenn mir „zu viel Durcheinander“ geschadet hat.", element: 'Erde' },
  { prompt: "Ich tue mir gut mit Meal-Prep und vorheriger Planung.", element: 'Erde' },
  { prompt: "Ich erreiche meine Ziele besser mit kleinen, stetigen Schritten.", element: 'Erde' },
  { prompt: "Ich brauche Zeit, um nach dem Essen wieder in Schwung zu kommen.", element: 'Erde' },
  { prompt: "Ich profitiere von milden Gewürzen statt viel Schärfe.", element: 'Erde' },
  { prompt: "Ich neige zu Heißhunger, wenn ich zu lange nichts esse.", element: 'Erde' },
  { prompt: "Ich merke, dass warmes Wasser/Tees meine Verdauung unterstützen.", element: 'Erde' },

  // --- Metall (25) ---
  { prompt: "Ich mag klare Routinen; Unordnung bringt mich aus dem Takt.", element: 'Metall' },
  { prompt: "Ich brauche regelmäßig frische Luft; Atmen im Freien tut mir gut.", element: 'Metall' },
  { prompt: "Leichte Schärfe (Ingwer, Pfeffer) klärt mich spürbar.", element: 'Metall' },
  { prompt: "Ich neige zu trockener Haut oder trockenen Lippen.", element: 'Metall' },
  { prompt: "Ich bin sensibel gegenüber Rauch/Staub oder stickigen Räumen.", element: 'Metall' },
  { prompt: "Ich fühle mich mit einfachen, klaren Speiseplänen am wohlsten.", element: 'Metall' },
  { prompt: "Ich neige zu trockenem Husten in sehr trockener Luft.", element: 'Metall' },
  { prompt: "Ich profitiere von Atemübungen oder bewussten Ausatmungen.", element: 'Metall' },
  { prompt: "Ich neige zu Verstopfung, wenn ich zu wenig trinke/fette.", element: 'Metall' },
  { prompt: "Ich brauche Abschlüsse/Übergangsrituale, um gut loslassen zu können.", element: 'Metall' },
  { prompt: "Ich mag knackiges, frisches Gemüse mit etwas Schärfe.", element: 'Metall' },
  { prompt: "Herbstliche, trockene Kälte spüre ich rasch an Haut/Schleimhäuten.", element: 'Metall' },
  { prompt: "Ich habe gern Ordnung auf dem Teller (klare Komponenten).", element: 'Metall' },
  { prompt: "Ich nehme Gerüche/Qualität der Luft sehr bewusst wahr.", element: 'Metall' },
  { prompt: "Ich profitiere von befeuchtenden Speisen (Birne, Sesam, Tofu).", element: 'Metall' },
  { prompt: "Ich spüre schnell, wenn ich zu viel Rohes/Knackiges gegessen habe.", element: 'Metall' },
  { prompt: "Ich erhole mich durch Struktur (Tagesplan, Liste, Routine).", element: 'Metall' },
  { prompt: "Ich neige zu kritischem Blick, der mir Orientierung gibt.", element: 'Metall' },
  { prompt: "Ich bemerke, dass zu viel Trockenes (Cracker/Knäckebrot) mir nicht bekommt.", element: 'Metall' },
  { prompt: "Ich mag klare, einfache Aromen mehr als komplexe Mischungen.", element: 'Metall' },
  { prompt: "Ich brauche Pausen, um bewusst durchzuatmen.", element: 'Metall' },
  { prompt: "Ich reagiere sensibel auf Jahreszeitenwechsel in Richtung Herbst.", element: 'Metall' },
  { prompt: "Ich fühle mich wohler, wenn ich Ballast abwerfe (Dinge/Gewohnheiten).", element: 'Metall' },
  { prompt: "Ich profitiere von warmen, leicht öligen Speisen bei Trockenheit.", element: 'Metall' },
  { prompt: "Ich mag wärmende Gewürze in moderater Menge.", element: 'Metall' },

  // --- Wasser (25) ---
  { prompt: "Ich friere leicht an Füßen/unterem Rücken und brauche Wärme.", element: 'Wasser' },
  { prompt: "Ich habe abends eher weniger Energie als morgens.", element: 'Wasser' },
  { prompt: "Ich mag salzig‑umami in Maßen (z. B. Miso, Brühen).", element: 'Wasser' },
  { prompt: "Kälte/Winter strengt mich mehr an als andere.", element: 'Wasser' },
  { prompt: "Ich profitiere von regelmäßigem, ausreichendem Schlaf.", element: 'Wasser' },
  { prompt: "Ich neige zu trockenen Haaren oder empfindlicher Kopfhaut im Winter.", element: 'Wasser' },
  { prompt: "Ich brauche mehr Erholungspausen nach intensiven Tagen.", element: 'Wasser' },
  { prompt: "Ich spüre Kälte besonders in Knien/unterem Rücken.", element: 'Wasser' },
  { prompt: "Ich trinke lieber warm/zimmerwarm als eiskalt.", element: 'Wasser' },
  { prompt: "Ich plane Phasen bewusster Regeneration ein.", element: 'Wasser' },
  { prompt: "Ich neige bei Überlastung zu Unsicherheit oder innerer Erschöpfung.", element: 'Wasser' },
  { prompt: "Ich erhole mich gut durch ruhige Aktivitäten (Lesen, Spazieren).", element: 'Wasser' },
  { prompt: "Ich reagiere sensibel auf laute/überfüllte Umgebungen.", element: 'Wasser' },
  { prompt: "Ich profitiere von warmen Eintöpfen/Brühen im Winter.", element: 'Wasser' },
  { prompt: "Ich vermeide kalte Rohkost abends, weil sie mich auskühlt.", element: 'Wasser' },
  { prompt: "Ich fühle mich mit ruhigem, stetigem Training (z. B. Gehen) gut.", element: 'Wasser' },
  { prompt: "Ich neige zu trockener Kälteempfindlichkeit an Händen/Füßen.", element: 'Wasser' },
  { prompt: "Ich brauche verlässliche Routinen, um mich sicher zu fühlen.", element: 'Wasser' },
  { prompt: "Ich mag tiefere, herzhafte Aromen (umami) lieber als sehr scharf.", element: 'Wasser' },
  { prompt: "Ich neige zu späten Energieeinbrüchen am Nachmittag/Abend.", element: 'Wasser' },
  { prompt: "Ich profitiere von Wärmeauflagen/Bad bei Kältegefühl.", element: 'Wasser' },
  { prompt: "Ich erhole mich durch Stille/Dunkelheit vor dem Schlaf.", element: 'Wasser' },
  { prompt: "Ich spüre schnell, wenn ich mich „verausgabt“ habe.", element: 'Wasser' },
  { prompt: "Ich vertrage kaltes, nasses Wetter schlechter als warmes, trockenes.", element: 'Wasser' },
  { prompt: "Ich achte auf Salz maßvoll und qualitativ (z. B. in Brühen).", element: 'Wasser' },

]

export function tcmScore(values: number[]) {
  const counts: Record<ElementKey, number> = { Holz:0, Feuer:0, Erde:0, Metall:0, Wasser:0 }
  const sums:   Record<ElementKey, number> = { Holz:0, Feuer:0, Erde:0, Metall:0, Wasser:0 }
  TCM_ITEMS.forEach((it, i)=>{ counts[it.element]++; sums[it.element] += Number(values[i]||0) })
  const norm: Record<ElementKey, number> = { Holz:0, Feuer:0, Erde:0, Metall:0, Wasser:0 }
  for (const el of ELEMENTS){
    const max = 4 * counts[el] // 0..4 Likert
    norm[el] = max? (sums[el] / max) * 100 : 0
  }
  return { sums, norm }
}

export function tcmRecommendations(norm: Record<ElementKey, number>) {
  const entries = Object.entries(norm) as [ElementKey, number][]
  const sorted = entries.sort((a,b)=>b[1]-a[1])
  const dominant = sorted[0][0]
  const low = sorted[sorted.length-1][0]

  const tips: string[] = [
    'Allgemein: warm gegarte, bekömmliche Kost; individuelle Verträglichkeit beachten; ärztliche Therapieempfehlungen haben Vorrang.',
  ]

  const map: Record<ElementKey, string[]> = {
    Holz: [
      'Holz: Rhythmus & Bewegung (Spaziergänge, Dehnen); leicht sauer in Maßen (Zitrus, fermentiertes Gemüse).',
      'Bei Stagnation: bittere Grünkost in kleinen Mengen, warme Kochmethoden (Wok, Dünsten).'
    ],
    Feuer: [
      'Feuer: bitter-herbe Komponenten (Rucola, Chicorée, Kräutertees) einbauen; Überreizung (viel Alkohol, sehr scharf) reduzieren.',
      'Schlafhygiene & Entspannung (Atem, Tagebuch).'
    ],
    Erde: [
      'Erde: regelmäßige warme Mahlzeiten (Suppen, Eintöpfe), wenig Rohkost/Kaltgetränke bei Neigung zu Blähungen/Schwere.',
      'Süße natürlich und maßvoll (Süßkartoffel, Kürbis); Mehl-/Zucker-Spitzen dämpfen.'
    ],
    Metall: [
      'Metall: milde Schärfe (Ingwer, Pfeffer) in Maßen; befeuchtende Speisen/Öle bei Trockenheit (Sesam, Birne).',
      'Atmung/Frischluft, klare Routinen; sehr trocknende Diäten meiden.'
    ],
    Wasser: [
      'Wasser: warm halten (bes. Füße/Rücken); salzig‑umami maßvoll (Algenbrühe, Miso).',
      'Regeneration planen (Schlaf, Pausen); Überlastung vermeiden.'
    ]
  }

  tips.push(...map[dominant])
  tips.push(`Zusätzlich schwaches Element unterstützen: ${low}.`)
  tips.push(...map[low].slice(0,1))

  return { dominant, low, tips }
}
