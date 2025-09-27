import React, { useMemo, useState, useEffect } from 'react'
import forms from './forms.json'
import { ELEMENTS, TCM_ITEMS, tcmScore, tcmRecommendations } from './tcm'

type Sex = 'weiblich' | 'männlich' | 'divers' | 'keine Angabe'

type Patient = {
  vorname: string
  alter: number
  groesseCm: number
  gewichtKg: number
  beruf: string
  sex: Sex
}

type DietEntry = {
  date: string
  meal: 'Frühstück' | 'Mittag' | 'Abend' | 'Snack'
  time: string
  description: string
  portionsFruitVeg?: number
  sugaryDrinks?: number
  kcal?: number
}

type Answers = {
  pattern: 'omnivor' | 'vegetarisch' | 'vegan' | 'pescetarisch'
  goals: string[]

  fruitPerDay: number
  vegPerDay: number
  wholeGrainPerDay: number
  legumesPerWeek: number
  nutsPerWeek: number
  fishPerWeek: number
  dairyPerDay: number
  redProcessedMeatPerWeek: number
  sweetsPerWeek: number
  saltySnacksPerWeek: number
  fastFoodPerWeek: number
  ssbPerWeek: number
  alcoholDrinksPerWeek: number
  waterGlassesPerDay: number

  breakfastDaysPerWeek: number
  lateNightDaysPerWeek: number
  mealRegularity: number
  mindfulEating: number
  cookAtHomeDaysPerWeek: number

  bloating: number
  heartburn: number
  constipationDays: number
  diarrheaDays: number
  energyDipAfterMeals: number
  sweetCravings: number
  saltyCravings: number
  stress: number
  sleepHours: number

  mnaSf: number[]
  tfeq: number[]
  tcm: number[]

  log: DietEntry[]
}

const clamp = (v: number, min=0, max=100) => Math.min(max, Math.max(min, v))
const toNum = (v: any) => (v===''||v===null||v===undefined?0:Number(v))
const fmt1 = (n: number) => n.toFixed(1)

const defaultPatient: Patient = {
  vorname: '',
  alter: 35,
  groesseCm: 170,
  gewichtKg: 70,
  beruf: '',
  sex: 'keine Angabe'
}

const defaultAnswers: Answers = {
  pattern: 'omnivor',
  goals: [],
  fruitPerDay: 2, vegPerDay: 3, wholeGrainPerDay: 1,
  legumesPerWeek: 2, nutsPerWeek: 3, fishPerWeek: 1,
  dairyPerDay: 1, redProcessedMeatPerWeek: 3, sweetsPerWeek: 4,
  saltySnacksPerWeek: 2, fastFoodPerWeek: 1, ssbPerWeek: 2,
  alcoholDrinksPerWeek: 2, waterGlassesPerDay: 6,
  breakfastDaysPerWeek: 5, lateNightDaysPerWeek: 2,
  mealRegularity: 3, mindfulEating: 3, cookAtHomeDaysPerWeek: 5,
  bloating: 1, heartburn: 0, constipationDays: 1, diarrheaDays: 0,
  energyDipAfterMeals: 1, sweetCravings: 1, saltyCravings: 0,
  stress: 1, sleepHours: 7,
  mnaSf: Array(6).fill(0),
  tfeq: Array(18).fill(2),
  tcm: Array(125).fill(0),
  log: []
}

function bmi(groesseCm: number, gewichtKg: number){
  const h = toNum(groesseCm)/100
  if (!h) return { bmi: 0, cat: '–'}
  const b = gewichtKg/(h*h)
  let cat = 'Normalgewicht'
  if (b < 18.5) cat = 'Untergewicht'
  else if (b < 25) cat = 'Normalgewicht'
  else if (b < 30) cat = 'Übergewicht'
  else cat = 'Adipositas'
  return { bmi: b, cat }
}

function healthyDietScore(a: Answers){
  let p = 0
  p += clamp((a.fruitPerDay/3)*10,0,10)
  p += clamp((a.vegPerDay/4)*10,0,10)
  p += clamp((a.wholeGrainPerDay/3)*10,0,10)
  p += clamp((a.legumesPerWeek/4)*8,0,8)
  p += clamp((a.nutsPerWeek/5)*6,0,6)
  p += clamp((a.fishPerWeek/2)*6,0,6)
  const dairyIdeal = a.dairyPerDay<=3? (a.dairyPerDay/3)*6 : (3/a.dairyPerDay)*6
  p += clamp(dairyIdeal,0,6)
  p += clamp((Math.max(7-a.redProcessedMeatPerWeek,0)/7)*8,0,8)
  p += clamp((Math.max(7-a.ssbPerWeek,0)/7)*8,0,8)
  p += clamp((Math.max(7-a.sweetsPerWeek,0)/7)*4,0,4)
  p += clamp((Math.max(7-a.saltySnacksPerWeek,0)/7)*4,0,4)
  p += clamp((Math.max(4-a.fastFoodPerWeek,0)/4)*6,0,6)
  p += clamp((a.waterGlassesPerDay/8)*6,0,6)
  return clamp(p,0,100)
}

function behaviorScore(a: Answers){
  let p = 0
  p += clamp((a.breakfastDaysPerWeek/7)*20,0,20)
  p += clamp(((7-a.lateNightDaysPerWeek)/7)*20,0,20)
  p += clamp(((a.mealRegularity-1)/4)*20,0,20)
  p += clamp(((a.mindfulEating-1)/4)*20,0,20)
  p += clamp((a.cookAtHomeDaysPerWeek/7)*20,0,20)
  return clamp(p,0,100)
}

function mnaClass(sfSum: number){
  if (sfSum <= 7) return 'MNA-SF: Mangelernährung wahrscheinlich (0–7)'
  if (sfSum <= 11) return 'MNA-SF: Risiko für Mangelernährung (8–11)'
  return 'MNA-SF: Ernährungszustand unauffällig (12–14)'
}

function tfeqScores(items: number[]){
  const MAP = { CR:[1,2,5,7,10,13], UE:[3,4,8,9,12,14,16,18], EE:[6,11,15,17] }
  const vals = items.map(v=>Math.min(4,Math.max(1,Number(v)||1)))
  const score = (idx: number[])=>{
    const z = idx.map(i=>i-1)
    const raw = z.reduce((s,i)=>s+vals[i],0)
    const min = 1*idx.length
    const max = 4*idx.length
    return ((raw-min)/(max-min))*100
  }
  return { CR: score(MAP.CR), UE: score(MAP.UE), EE: score(MAP.EE) }
}

function logMetrics(log: DietEntry[]){
  if (!log.length) return { days: 0, mealsPerDay: 0, avgFruitVeg: 0, avgSugary: 0, kcalPerDay: 0 }
  const days = Array.from(new Set(log.map(x=>x.date)))
  const byDay: Record<string, DietEntry[]> = {}
  for (const e of log){ (byDay[e.date] ||= []).push(e) }
  const mealsPerDay = days.map(d=>byDay[d].length).reduce((a,b)=>a+b,0)/days.length
  const avgFruitVeg = days.map(d=>byDay[d].reduce((s,x)=>s+(x.portionsFruitVeg||0),0)).reduce((a,b)=>a+b,0)/days.length
  const avgSugary = days.map(d=>byDay[d].reduce((s,x)=>s+(x.sugaryDrinks||0),0)).reduce((a,b)=>a+b,0)/days.length
  const kcalPerDay = days.map(d=>byDay[d].reduce((s,x)=>s+(x.kcal||0),0)).reduce((a,b)=>a+b,0)/days.length
  return { days: days.length, mealsPerDay, avgFruitVeg, avgSugary, kcalPerDay }
}

function asMarkdown(p: Patient, a: Answers, summary: any){
  const lines: string[] = []
  const b = bmi(p.groesseCm, p.gewichtKg)
  lines.push(`# Ernährungsanamnese & Auswertung`,'')
  lines.push(`**Patient:** ${p.vorname || '—'}  |  **Alter:** ${p.alter}  |  **Geschlecht:** ${p.sex}`)
  lines.push(`**Größe:** ${p.groesseCm} cm  |  **Gewicht:** ${p.gewichtKg} kg  |  **BMI:** ${fmt1(b.bmi)} (${b.cat})`)
  lines.push(`**Beruf:** ${p.beruf || '—'}`,'')
  lines.push(`## Scores`)
  lines.push(`- Ernährung: **${fmt1(summary.diet)} / 100**`)
  lines.push(`- Essverhalten: **${fmt1(summary.beh)} / 100**`)
  lines.push(`- MNA‑SF Summe: **${summary.mnaSum}** — ${mnaClass(summary.mnaSum)}`)
  lines.push(`- TFEQ‑R18 — CR: **${fmt1(summary.tfeq.CR)}**, UE: **${fmt1(summary.tfeq.UE)}**, EE: **${fmt1(summary.tfeq.EE)}**`)
  if (summary.tcm){
    lines.push('',`## TCM Fünf‑Elemente (0–4 Skala, 25 Items/Element)`)
    lines.push(`- Dominant: **${summary.tcm.dominant}**  |  Niedrig: **${summary.tcm.low}**`)
    ELEMENTS.forEach(el=>{ lines.push(`- ${el}: ${fmt1(summary.tcm.norm[el])} / 100`) })
    lines.push('',`### TCM‑Hinweise`)
    summary.tcm.tips.forEach((t:string)=>lines.push(`- ${t}`))
  }
  if (summary.recs?.length){
    lines.push('','## Handlungsempfehlungen (Ernährung & Verhalten)')
    summary.recs.forEach((x:string)=>lines.push(`- ${x}`))
  }
  if (summary.log?.days){
    lines.push('','## 3‑Tage‑Protokoll (Zusammenfassung)')
    lines.push(`- Erfasste Tage: ${summary.log.days}`)
    lines.push(`- Ø Mahlzeiten/Tag: ${fmt1(summary.log.mealsPerDay)}`)
    lines.push(`- Ø Obst+Gemüse/Tag: ${fmt1(summary.log.avgFruitVeg)} Portionen`)
    lines.push(`- Ø zuckerhaltige Getränke/Tag: ${fmt1(summary.log.avgSugary)}`)
    if (summary.log.kcalPerDay) lines.push(`- Ø geschätzte kcal/Tag: ${fmt1(summary.log.kcalPerDay)}`)
  }
  lines.push('','> Hinweis: Diese Hinweise dienen der Orientierung (Ernährung/TCM) und ersetzen keine medizinische Beratung, Diagnose oder Therapie.')
  return lines.join('\n')
}

export default function App(){
  const [patient, setPatient] = useState<Patient>(()=> JSON.parse(localStorage.getItem('patient_v1')||'null') || { ...defaultPatient })
  const [a, setA] = useState<Answers>(()=> JSON.parse(localStorage.getItem('answers_v5')||'null') || { ...defaultAnswers })
  const [report, setReport] = useState<any | null>(null)

  useEffect(()=>{ localStorage.setItem('patient_v1', JSON.stringify(patient)) }, [patient])
  useEffect(()=>{ localStorage.setItem('answers_v5', JSON.stringify(a)) }, [a])

  const bObj = useMemo(()=>bmi(patient.groesseCm, patient.gewichtKg),[patient.groesseCm, patient.gewichtKg])
  const diet = useMemo(()=>healthyDietScore(a),[a])
  const beh = useMemo(()=>behaviorScore(a),[a])
  const mnaSum = useMemo(()=>a.mnaSf.reduce((s,x)=>s+toNum(x),0),[a.mnaSf])
  const tfeq = useMemo(()=>tfeqScores(a.tfeq),[a.tfeq])
  const lmetrics = useMemo(()=>logMetrics(a.log),[a.log])
  const tcm = useMemo(()=>{
    const sc = tcmScore(a.tcm)
    const rec = tcmRecommendations(sc.norm)
    return { ...sc, ...rec }
  },[a.tcm])

  function analyze(){
    const recs: string[] = []
    if (a.fruitPerDay + a.vegPerDay < 5) recs.push('Obst & Gemüse auf ≥5 Portionen/Tag steigern (bunt variieren).')
    if (a.wholeGrainPerDay < 3) recs.push('Vollkorn auf ca. 3 Portionen/Tag erhöhen (Hafer, Vollkornbrot, Naturreis).')
    if (a.legumesPerWeek < 2) recs.push('Hülsenfrüchte ≥2×/Woche einplanen.')
    if (a.nutsPerWeek < 3) recs.push('Nüsse/Samen an ≥3 Tagen/Woche.')
    if (a.fishPerWeek < 1) recs.push('1–2×/Woche Fisch (fettreich bevorzugt).')
    if (a.redProcessedMeatPerWeek > 2) recs.push('Rotes/verarbeitetes Fleisch auf ≤2×/Woche begrenzen.')
    if (a.ssbPerWeek > 1) recs.push('Zuckerhaltige Getränke reduzieren.')
    if (a.fastFoodPerWeek > 1) recs.push('Fastfood verringern; einfache Koch‑Alternativen.')
    if (a.waterGlassesPerDay < 8) recs.push('Trinkmenge auf ~8 Gläser/Tag erhöhen.')
    if (a.breakfastDaysPerWeek < 4) recs.push('Frühstück häufiger einplanen.')
    if (a.lateNightDaysPerWeek > 2) recs.push('Spätes Essen reduzieren.')
    if (a.mealRegularity < 3) recs.push('Regelmäßige Mahlzeiten (2–4/Tag).')
    if (a.mindfulEating < 3) recs.push('Achtsames Essen üben.')
    if (a.cookAtHomeDaysPerWeek < 3) recs.push('Mehr Zuhause kochen — Planung & Batch‑Cooking.')

    const summary = { diet, beh, mnaSum, tfeq, log: lmetrics, tcm }
    setReport({ ...summary, recs })
    window.scrollTo({top:0, behavior:'smooth'})
  }

  async function sendEmail(){
    if (!report){
      alert('Bitte erst die Auswertung erstellen.')
      return
    }
    const md = asMarkdown(patient, a, report)
    const res = await fetch('/api/send-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patient, answers: a, report, markdown: md })
    })
    if (!res.ok){
      const msg = await res.text()
      alert('E-Mail-Versand fehlgeschlagen: ' + msg)
    } else {
      alert('E-Mail versendet.')
    }
  }

  function Likert({value, onChange}:{value:number, onChange:(v:number)=>void}){
    return (
      <div className="flex gap-2 text-xs">
        {[0,1,2,3,4].map(v=>(
          <label key={v} className={`badge ${value===v? 'bg-emerald-100 border-emerald-400':'bg-white'}`}>
            <input type="radio" className="mr-1" checked={value===v} onChange={()=>onChange(v)}/>
            {v}
          </label>
        ))}
        <span className="text-gray-500 ml-1">(0=nein … 4=stark)</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-teal-50 text-gray-900">
      <header className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl md:text-3xl font-bold">Ernährungsanamnese & Analyse</h1>
        <p className="text-sm text-gray-600 mt-1">MNA‑SF (Punkteeingabe), TFEQ‑R18 (Likert 1–4, ohne Itemwortlaut) und TCM Fünf‑Elemente (25 Items/Element, 0–4). E‑Mail‑Versand über Server.</p>
      </header>

      <main className="max-w-5xl mx-auto px-4 pb-24">
        <section className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">1) Patientendaten</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1"><span className="text-sm">Vorname</span><input className="input" value={patient.vorname} onChange={e=>setPatient({...patient, vorname: e.target.value})}/></label>
            <label className="flex flex-col gap-1"><span className="text-sm">Geschlecht</span><select className="input" value={patient.sex} onChange={e=>setPatient({...patient, sex: e.target.value as Sex})}><option>keine Angabe</option><option>weiblich</option><option>männlich</option><option>divers</option></select></label>
            <label className="flex flex-col gap-1"><span className="text-sm">Alter (Jahre)</span><input type="number" className="input" value={patient.alter} onChange={e=>setPatient({...patient, alter: toNum(e.target.value)})}/></label>
            <label className="flex flex-col gap-1"><span className="text-sm">Beruf</span><input className="input" value={patient.beruf} onChange={e=>setPatient({...patient, beruf: e.target.value})}/></label>
            <label className="flex flex-col gap-1"><span className="text-sm">Größe (cm)</span><input type="number" className="input" value={patient.groesseCm} onChange={e=>setPatient({...patient, groesseCm: toNum(e.target.value)})}/></label>
            <label className="flex flex-col gap-1"><span className="text-sm">Gewicht (kg)</span><input type="number" className="input" value={patient.gewichtKg} onChange={e=>setPatient({...patient, gewichtKg: toNum(e.target.value)})}/></label>
          </div>
        </section>

        <section className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">2) MNA‑SF (Punkteeingabe)</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {a.mnaSf.map((v,i)=>(
              <label key={i} className="flex flex-col gap-1">
                <span className="text-sm">{forms.MNA_SF.items[i]}</span>
                <input type="number" className="input" value={v} onChange={e=>{ const arr=[...a.mnaSf]; arr[i]=toNum(e.target.value); setA({...a, mnaSf: arr}) }}/>
              </label>
            ))}
          </div>
          <div className="text-sm text-gray-600 mt-2">Summe: <strong>{mnaSum}</strong> — {mnaClass(mnaSum)}</div>
        </section>

        <section className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">3) TFEQ‑R18 (Likert 1–4, ohne Itemwortlaut)</h2>
          <div className="grid md:grid-cols-3 gap-3">
            {a.tfeq.map((v,i)=>(
              <label key={i} className="flex flex-col gap-1">
                <span className="text-sm">{forms.TFEQ_R18.items[i]}</span>
                <input type="number" min={1} max={4} className="input" value={v} onChange={e=>{ const arr=[...a.tfeq]; arr[i]=toNum(e.target.value); setA({...a, tfeq: arr}) }}/>
              </label>
            ))}
          </div>
        </section>

        <section className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">4) TCM Fünf‑Elemente (25 Items je Element, 0–4)</h2>
          <p className="text-xs text-gray-600 mb-3">Skala 0–4 (0=trifft nicht zu … 4=trifft stark zu). Der Test ist eigenständig formuliert und dient der Orientierung in der TCM‑Ernährungsberatung.</p>
          <div className="grid md:grid-cols-2 gap-3">
            {TCM_ITEMS.map((it, i)=>(
              <label key={i} className="flex flex-col gap-1">
                <span className="text-sm">{i+1}. {it.prompt} <span className="badge">{it.element}</span></span>
                <Likert value={a.tcm[i]} onChange={(v:number)=>{ const arr=[...a.tcm]; arr[i]=v; setA({...a, tcm: arr}) }} />
              </label>
            ))}
          </div>
        </section>

        <section className="card mb-6">
          <h2 className="text-xl font-semibold mb-2">5) 3‑Tage‑Ernährungsprotokoll</h2>
          <LogUI a={a} setA={setA} />
        </section>

        <div className="flex flex-wrap gap-3">
          <button className="btn-primary" onClick={analyze}>Auswertung erstellen</button>
          {report && <button className="btn" onClick={sendEmail}>Ergebnis per E‑Mail (Server)</button>}
          <button className="btn-outline" onClick={()=>{ localStorage.removeItem('patient_v1'); localStorage.removeItem('answers_v5'); location.reload() }}>Zurücksetzen</button>
        </div>

        {report && (
          <div className="mt-8 space-y-6">
            <section className="card">
              <h2 className="text-xl font-semibold mb-2">Ergebnis — Übersicht</h2>
              <p className="text-sm text-gray-700"><strong>Ernährung:</strong> {fmt1(report.diet)}/100 · <strong>Essverhalten:</strong> {fmt1(report.beh)}/100 · <strong>MNA‑SF:</strong> {report.mnaSum}</p>
              <p className="text-sm text-gray-700"><strong>TCM:</strong> Dominant {report.tcm.dominant} · Niedrig {report.tcm.low}</p>
              <div className="mt-2 text-xs text-gray-600">{ELEMENTS.map((el: any)=>(<span key={el} className="mr-3">{el}: {fmt1(report.tcm.norm[el])}</span>))}</div>
            </section>
            <section className="card">
              <h2 className="text-xl font-semibold mb-2">TCM‑bezogene Hinweise</h2>
              <ul className="list-disc pl-5 text-sm text-gray-700">
                {report.tcm.tips.map((r: string, i: number)=>(<li key={i}>{r}</li>))}
              </ul>
              <p className="text-xs text-gray-500 mt-3">Hinweis: Bildung/Orientierung. Kein Ersatz für medizinische Beratung/Diagnose/Therapie.</p>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}

function LogUI({a, setA}:{a: Answers, setA: (x: Answers)=>void}){
  const [draft, setDraft] = useState({date:'', meal:'Frühstück' as const, time:'', description:'', portionsFruitVeg:0, sugaryDrinks:0, kcal:0})
  return (
    <div>
      <div className="grid md:grid-cols-3 gap-3 mb-3">
        <label className="flex flex-col gap-1"><span className="text-sm">Datum (YYYY-MM-DD)</span><input className="input" value={draft.date} onChange={e=>setDraft({...draft, date:e.target.value})}/></label>
        <label className="flex flex-col gap-1"><span className="text-sm">Zeit</span><input className="input" value={draft.time} onChange={e=>setDraft({...draft, time:e.target.value})}/></label>
        <label className="flex flex-col gap-1"><span className="text-sm">Mahlzeit</span><select className="input" value={draft.meal} onChange={e=>setDraft({...draft, meal: e.target.value as any})}><option>Frühstück</option><option>Mittag</option><option>Abend</option><option>Snack</option></select></label>
        <label className="flex flex-col gap-1 md:col-span-3"><span className="text-sm">Beschreibung</span><input className="input" value={draft.description} onChange={e=>setDraft({...draft, description:e.target.value})}/></label>
        <label className="flex flex-col gap-1"><span className="text-sm">Obst+Gemüse (Port.)</span><input type="number" className="input" value={draft.portionsFruitVeg} onChange={e=>setDraft({...draft, portionsFruitVeg: Number(e.target.value)})}/></label>
        <label className="flex flex-col gap-1"><span className="text-sm">Zuckerhaltige Getränke</span><input type="number" className="input" value={draft.sugaryDrinks} onChange={e=>setDraft({...draft, sugaryDrinks: Number(e.target.value)})}/></label>
        <label className="flex flex-col gap-1"><span className="text-sm">Schätzwert kcal</span><input type="number" className="input" value={draft.kcal} onChange={e=>setDraft({...draft, kcal: Number(e.target.value)})}/></label>
      </div>
      <button className="btn" onClick={()=>{ setA({...a, log: [...a.log, draft as any]}); setDraft({date:'', meal:'Frühstück', time:'', description:'', portionsFruitVeg:0, sugaryDrinks:0, kcal:0}) }}>Eintrag speichern</button>
      {a.log.length>0 && (
        <ul className="list-disc pl-5 text-sm mt-3">
          {a.log.map((e,i)=>(<li key={i}>{e.date} {e.time} — {e.meal}: {e.description}</li>))}
        </ul>
      )}
    </div>
  )
}
