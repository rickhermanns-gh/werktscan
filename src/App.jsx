import { useState } from "react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, PolarRadiusAxis } from "recharts";

// ─── BRAND TOKENS ────────────────────────────────────────────────────────────
const C = {
  delfts:    "#0F4C81",
  nacht:     "#071e3d",
  midden:    "#7da8d0",
  licht:     "#e8f0fb",
  wit:       "#ffffff",
  grijs:     "#f5f5f5",
  tekst:     "#111111",
};
const FONT = "'Century Gothic', Futura, 'Trebuchet MS', sans-serif";

// ─── SVG ICON COMPONENTS ─────────────────────────────────────────────────────

const SvgIcon = ({ children, size = 24, color = C.delfts }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const IconTarget = ({ size, color }) => <SvgIcon size={size} color={color}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill={color || C.delfts} stroke="none"/></SvgIcon>;
const IconPeople = ({ size, color }) => <SvgIcon size={size} color={color}><circle cx="9" cy="7" r="3"/><path d="M3 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0-3-3.87"/></SvgIcon>;
const IconShield = ({ size, color }) => <SvgIcon size={size} color={color}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></SvgIcon>;
const IconGear = ({ size, color }) => <SvgIcon size={size} color={color}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></SvgIcon>;
const IconLightbulb = ({ size, color }) => <SvgIcon size={size} color={color}><path d="M9 21h6"/><path d="M12 3a6 6 0 0 1 6 6c0 2.5-1.5 4.5-3 6H9c-1.5-1.5-3-3.5-3-6a6 6 0 0 1 6-6z"/><path d="M9 17h6"/></SvgIcon>;
const IconWrench = ({ size, color }) => <SvgIcon size={size} color={color}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></SvgIcon>;
const IconRefresh = ({ size, color }) => <SvgIcon size={size} color={color}><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></SvgIcon>;
const IconBuilding = ({ size, color }) => <SvgIcon size={size} color={color}><rect x="3" y="9" width="18" height="13" rx="1"/><path d="M3 9l9-6 9 6"/><rect x="9" y="14" width="6" height="8"/></SvgIcon>;
const IconPerson = ({ size, color }) => <SvgIcon size={size} color={color}><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></SvgIcon>;
const IconChart = ({ size, color }) => <SvgIcon size={size} color={color}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></SvgIcon>;
const IconMail = ({ size, color }) => <SvgIcon size={size} color={color}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></SvgIcon>;
const IconArrowRight = ({ size, color }) => <SvgIcon size={size} color={color}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></SvgIcon>;
const IconArrowLeft = ({ size, color }) => <SvgIcon size={size} color={color}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="11 18 5 12 11 6"/></SvgIcon>;
const IconRadar = ({ size, color }) => <SvgIcon size={size} color={color}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></SvgIcon>;
const IconRocket = ({ size, color }) => <SvgIcon size={size} color={color}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></SvgIcon>;
const IconCalendar = ({ size, color }) => <SvgIcon size={size} color={color}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/></SvgIcon>;

// ─── DE ZAAIER LOGO ──────────────────────────────────────────────────────────
const ZaaierLogo = ({ size = 48, color = C.wit, onDark = true }) => {
  const textColor = onDark ? C.wit : C.nacht;
  const subColor = onDark ? C.midden : C.midden;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none"
        stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="9" r="4.5"/>
        <line x1="24" y1="13.5" x2="24" y2="29"/>
        <line x1="24" y1="18" x2="10" y2="23"/>
        <line x1="24" y1="18" x2="36" y2="15"/>
        <line x1="24" y1="29" x2="17" y2="42"/>
        <line x1="24" y1="29" x2="31" y2="42"/>
        <circle cx="6" cy="27" r="1.8" fill={color} stroke="none"/>
        <circle cx="4" cy="21" r="1.3" fill={color} stroke="none"/>
        <circle cx="10" cy="32" r="1.1" fill={color} stroke="none"/>
        <circle cx="3" cy="31" r="1" fill={color} stroke="none"/>
        <circle cx="8" cy="36" r="1.2" fill={color} stroke="none"/>
      </svg>
      <div style={{ fontFamily: FONT, lineHeight: 1 }}>
        <div style={{ fontSize: size * 0.36, fontWeight: 900, color: textColor, letterSpacing: "-0.02em" }}>
          ai-werkers
        </div>
        <div style={{ fontSize: size * 0.17, fontWeight: 400, color: subColor, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 3 }}>
          Hands-on AI voor het MKB
        </div>
      </div>
    </div>
  );
};

// ─── DATA ────────────────────────────────────────────────────────────────────

const OWNER_DOMAINS = [
  { id: "A", label: "Visie & Richting", weight: 0.25, Icon: IconTarget,
    intro: "AI begint bij een keuze. Bedrijven die AI als bijzaak behandelen, halen er structureel minder uit.",
    questions: [
      { id: "A1", text: "Ik heb een helder beeld van wat AI concreet kan betekenen voor de kernactiviteiten van ons bedrijf.", why: "Eigenaren die niet weten waar AI past, delegeren te vroeg of te laat. Helderheid voorkomt geld- en tijdverlies." },
      { id: "A2", text: "We hebben bepaald welke processen of taken we als eerste willen aanpakken met AI — en waarom.", why: "Prioritering is het verschil tussen een gerichte investering en 'shoppen' bij elke tool die voorbijkomt." },
      { id: "A3", text: "Ik bespreek AI-ontwikkelingen actief met mijn managementteam of sleutelfunctionarissen — minimaal eens per kwartaal.", why: "Als AI niet op de agenda staat, staat het ook niet in de praktijk." },
      { id: "A4", text: "Wij volgen actief wat concurrenten of koplopers in onze sector met AI doen, en trekken daar lessen uit.", why: "Sectorkennis over AI-toepassing is een onderschatte voorsprong. Bedrijven die afwachten, lopen achter zonder het te beseffen." }
    ]
  },
  { id: "B", label: "Mensen & Draagvlak", weight: 0.25, Icon: IconPeople,
    intro: "AI is geen IT-project. Het is een leiderschapsvraagstuk. De bereidheid van medewerkers bepaalt of de investering iets oplevert.",
    questions: [
      { id: "B1", text: "Ik communiceer actief met mijn medewerkers over wat AI voor ons bedrijf gaat betekenen — ook als het antwoord nog niet volledig helder is.", why: "Stilte over AI voedt onzekerheid en weerstand. Open communicatie, ook bij onzekerheid, is effectiever dan wachten op het perfecte verhaal." },
      { id: "B2", text: "Onze medewerkers hebben de ruimte om AI-tools uit te proberen en daarin fouten te maken zonder negatieve consequenties.", why: "Organisaties die foutmarge niet toestaan, creëren medewerkers die AI-tools vermijden uit risicoaversie." },
      { id: "B3", text: "Ik gebruik zelf aantoonbaar AI-tools in mijn dagelijks werk.", why: "Voorbeeldgedrag van de eigenaar is de sterkste hefboom voor adoptie. Medewerkers kijken naar wat de baas doet — niet naar wat hij zegt." },
      { id: "B4", text: "We investeren actief in training of bijscholing zodat medewerkers AI-tools effectief kunnen gebruiken.", why: "Een tool aanschaffen zonder training is geld weggooien. De meeste adoptie-mislukkingen hebben niets met technologie te maken — maar met het ontbreken van begeleiding." }
    ]
  },
  { id: "C", label: "Regels & Verantwoordelijkheid", weight: 0.20, Icon: IconShield,
    intro: "De EU AI Act geldt ook voor het MKB. En de AVG is al jaren van kracht. Bedrijven zonder grip lopen financieel risico.",
    questions: [
      { id: "C1", text: "Wij weten welke AI-tools we gebruiken in ons bedrijf en wie er verantwoordelijk voor is.", why: "Verrassend veel MKB-bedrijven gebruiken AI-tools zonder dat iemand weet wie ze gebruikt en waar de data naartoe gaat. Dat is een direct AVG-risico." },
      { id: "C2", text: "We hebben medewerkers duidelijk gemaakt wat wel en niet mag met AI-tools — bijvoorbeeld over klantgegevens of bedrijfsgevoelige informatie.", why: "Één medewerker die vertrouwelijke data in een publieke AI-chatbot plakt, kan een datalek veroorzaken. Beleid hoeft niet complex te zijn — maar het moet er zijn." },
      { id: "C3", text: "We weten of de AI-tools die wij gebruiken of inkopen vallen onder de verplichtingen van de EU AI Act.", why: "De EU AI Act verplicht ook bedrijven die AI-systemen van anderen gebruiken tot bepaalde verplichtingen. Niet weten is geen verweer." },
      { id: "C4", text: "Er is binnen ons bedrijf iemand — al is het deeltijds — die verantwoordelijkheid draagt voor verantwoord AI-gebruik.", why: "In het MKB volstaat het om iemand aan te wijzen die het bijhoudt. Zonder eigenaarschap valt AI-governance standaard terug op 'niemand'." }
    ]
  },
  { id: "D", label: "Praktische Inzet", weight: 0.10, Icon: IconGear,
    intro: "Intentie is geen gebruik. Dit domein meet of AI daadwerkelijk is ingebouwd in de dagelijkse werkpraktijk.",
    questions: [
      { id: "D1", text: "Er zijn in ons bedrijf concrete processen of taken waarbij AI structureel wordt gebruikt — niet incidenteel.", why: "Bedrijven die AI uitsluitend incidenteel gebruiken halen minder dan 20% van de potentiële waarde op." },
      { id: "D2", text: "We meten — hoe simpel ook — wat AI ons oplevert: in tijd, kwaliteit of klantwaarde.", why: "Zonder enige meting weet je niet of je investering rendeert, en kun je de volgende stap niet onderbouwen." },
      { id: "D3", text: "Ons bedrijf deelt intern kennis over wat werkt met AI — medewerkers leren van elkaars ervaringen.", why: "In het MKB is kennisdeling het meest onderbenutte groeimechanisme. Één effectieve werkwijze die niet wordt gedeeld, is gemiste organisatiewaarde." }
    ]
  }
];

const EMPLOYEE_QUESTIONS = [
  { id: "E1", domain: "E", domainLabel: "Begrip & Bewustzijn", DomainIcon: IconLightbulb,
    situation: "Een collega zegt: 'Die AI geeft altijd het goede antwoord, ik controleer de uitkomst nooit meer.' Wat doe jij?",
    optionA: "Je knikt en denkt: dat is ook mijn ervaring, moderne AI maakt zelden fouten.",
    optionB: "Je legt uit dat AI-tools regelmatig plausibel klinkende maar onjuiste antwoorden kunnen geven, en dat controleren noodzakelijk blijft.",
    measures: "Meet of de medewerker begrijpt dat AI kan 'hallucineren' — één van de meest onderschatte risico's." },
  { id: "E2", domain: "E", domainLabel: "Begrip & Bewustzijn", DomainIcon: IconLightbulb,
    situation: "Je wilt een AI-tool gebruiken voor een klantenbrief. De tool vraagt je om klantgegevens in te voeren. Wat doe jij?",
    optionA: "Je vult de klantgegevens in — de tool is handig en je bedrijf gebruikt het al langer.",
    optionB: "Je controleert eerst of de tool voldoet aan de AVG en of er een verwerkersovereenkomst is, voordat je persoonsgegevens invoert.",
    measures: "Meet bewustzijn van privacy-verplichtingen bij AI-gebruik." },
  { id: "E3", domain: "E", domainLabel: "Begrip & Bewustzijn", DomainIcon: IconLightbulb,
    situation: "Een AI-tool geeft een antwoord dat heel overtuigend klinkt maar waarvan jij niet zeker bent of het klopt. Wat doe jij?",
    optionA: "Je gebruikt het antwoord — het klinkt professioneel en de tool staat erom bekend betrouwbaar te zijn.",
    optionB: "Je verifieert het antwoord via een andere bron voordat je het deelt of gebruikt in je werk.",
    measures: "Meet kritisch denkvermogen bij AI-output." },
  { id: "F1", domain: "F", domainLabel: "Vaardigheden in de Praktijk", DomainIcon: IconWrench,
    situation: "Je krijgt een complexe taak waarvoor je normaal een uur nodig hebt. Je denkt dat AI je kan helpen. Wat doe jij?",
    optionA: "Je vraagt de AI om de taak te doen, plakt het resultaat in je document en levert het in.",
    optionB: "Je gebruikt AI als startpunt, bewerkt de output op basis van jouw kennis en context, en controleert het eindresultaat.",
    measures: "Meet of de medewerker AI als hulpmiddel ziet dat menselijk oordeel vereist." },
  { id: "F2", domain: "F", domainLabel: "Vaardigheden in de Praktijk", DomainIcon: IconWrench,
    situation: "Je hebt een AI-tool geprobeerd voor een werkproces, maar het resultaat voldeed niet aan je verwachting. Wat doe jij?",
    optionA: "Je stopt met de tool — als het niet meteen werkt, is het waarschijnlijk niet geschikt voor jouw werk.",
    optionB: "Je past je instructies aan, probeert een andere aanpak en vraagt eventueel een collega hoe zij de tool gebruiken.",
    measures: "Meet doorzettingsvermogen en aanpassingsvermogen bij AI-gebruik." },
  { id: "V1", domain: "V", domainLabel: "Veranderbereidheid", DomainIcon: IconRefresh,
    situation: "Jij hebt een handige AI-aanpak ontdekt voor een terugkerende taak. Wat doe jij?",
    optionA: "Niets bijzonders — iedereen leert in zijn eigen tempo en het is niet jouw taak om anderen te coachen.",
    optionB: "Je vraagt je leidinggevende of je een korte interne sessie mag organiseren om je aanpak te delen.",
    measures: "Meet proactieve kennisoverdracht versus individueel leren." },
  { id: "V2", domain: "V", domainLabel: "Veranderbereidheid", DomainIcon: IconRefresh,
    situation: "Je volgt een interne training over AI. De trainer heeft een andere mening dan jij op basis van je eigen ervaring. Wat doe jij?",
    optionA: "Je zegt niets — je wil niet lastig overkomen en de trainer zal het wel beter weten.",
    optionB: "Je brengt je ervaring in, vraagt om de redenering achter het standpunt van de trainer, en bent bereid je mening bij te stellen.",
    measures: "Meet assertief lerend gedrag versus passieve conformiteit." },
  { id: "V3", domain: "V", domainLabel: "Veranderbereidheid", DomainIcon: IconRefresh,
    situation: "Je bedrijf heeft besloten om AI in te voeren, maar de directie heeft nog niet gecommuniceerd wat dit voor jouw functie betekent. Wat doe jij?",
    optionA: "Je wacht af — als het relevant is voor jou, zullen ze het wel vertellen.",
    optionB: "Je stelt proactief vragen aan je leidinggevende over wat dit voor jouw werk betekent en hoe je je kunt voorbereiden.",
    measures: "Beoordeelt proactief informatiegedrag — de meest praktische predictor van succesvolle adoptie." }
];

const SCALE_LABELS = { 1: "Helemaal niet van toepassing", 2: "Nauwelijks van toepassing", 3: "Gedeeltelijk van toepassing", 4: "Grotendeels van toepassing", 5: "Volledig van toepassing" };

function getScoreInterpretation(score) {
  if (score < 2)   return { label: "AI staat nog op nul",          color: "#c0392b", advice: "Jij bent het startpunt. Maak AI concreet voor jezelf: kies één taak in je eigen werk en begin daar vandaag mee. Dat is het krachtigste signaal dat je aan je organisatie kunt geven." };
  if (score < 3)   return { label: "Bewust maar niet klaar",       color: "#d97706", advice: "Er zijn losse initiatieven. Nu de boel structureren en prioriteren." };
  if (score < 4)   return { label: "Op weg, maar ongecoördineerd", color: "#ca8a04", advice: "Goede basis, maar zonder regie verlies je momentum. Focus en borging nodig." };
  if (score < 4.5) return { label: "Bijna klaar",                  color: "#16a34a", advice: "Schaal de successen op. Zorg dat het geen hobby van een enkeling blijft." };
  return             { label: "AI-gereed",                         color: "#15803d", advice: "Benchmark-positie. Gebruik deze voorsprong als concurrentievoordeel." };
}

// ─── SHARED UI ───────────────────────────────────────────────────────────────

function ScoreBar({ score }) {
  const { color } = getScoreInterpretation(score);
  return (
    <div style={{ background: C.licht, borderRadius: 99, height: 6 }}>
      <div style={{ width: `${(score / 5) * 100}%`, height: "100%", background: color, borderRadius: 99, transition: "width 1s ease" }} />
    </div>
  );
}

function ProgressBar({ current, total, label }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontFamily: FONT, fontSize: 10, color: C.midden, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</span>
        <span style={{ fontFamily: FONT, fontSize: 11, color: C.delfts, fontWeight: 700 }}>{current} / {total}</span>
      </div>
      <div style={{ background: C.licht, borderRadius: 99, height: 4 }}>
        <div style={{ width: `${(current / total) * 100}%`, height: "100%", background: C.delfts, borderRadius: 99, transition: "width 0.35s ease" }} />
      </div>
    </div>
  );
}

function LikertButton({ value, selected, onChange }) {
  const on = selected === value;
  const labels = { 1: "Helemaal niet", 2: "Nauwelijks", 3: "Gedeeltelijk", 4: "Grotendeels", 5: "Volledig" };
  return (
    <button onClick={() => onChange(value)} style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
      padding: "12px 6px", borderRadius: 10, cursor: "pointer", flex: 1,
      border: on ? `2px solid ${C.delfts}` : `2px solid ${C.licht}`,
      background: on ? C.licht : C.wit, transition: "all 0.15s", minWidth: 0
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: "50%",
        background: on ? C.delfts : C.grijs,
        fontFamily: FONT, fontWeight: 900, fontSize: 15,
        color: on ? C.wit : C.midden,
        display: "flex", alignItems: "center", justifyContent: "center"
      }}>{value}</div>
      <span style={{ fontFamily: FONT, fontSize: 9, color: on ? C.delfts : C.midden, textAlign: "center", lineHeight: 1.2, fontWeight: on ? 700 : 400, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {labels[value]}
      </span>
    </button>
  );
}

function ABButton({ option, label, selected, onChange }) {
  const on = selected === option;
  return (
    <button onClick={() => onChange(option)} style={{
      textAlign: "left", padding: "16px 18px", borderRadius: 10, cursor: "pointer",
      border: on ? `2px solid ${C.delfts}` : `2px solid ${C.licht}`,
      background: on ? C.licht : C.wit, transition: "all 0.15s",
      display: "flex", gap: 14, alignItems: "flex-start", width: "100%"
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: "50%", flexShrink: 0, marginTop: 1,
        background: on ? C.delfts : C.grijs, color: on ? C.wit : C.midden,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: FONT, fontWeight: 900, fontSize: 13
      }}>{option}</div>
      <span style={{ fontFamily: FONT, fontSize: 14, color: on ? C.nacht : "#374151", lineHeight: 1.6, fontWeight: on ? 700 : 400 }}>{label}</span>
    </button>
  );
}

// ─── SCREENS ─────────────────────────────────────────────────────────────────

function LandingScreen({ onStart }) {
  return (
    <div style={{ minHeight: "100vh", background: C.nacht, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 560, width: "100%", textAlign: "center" }}>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 44 }}>
          <ZaaierLogo size={50} color={C.wit} onDark={true} />
        </div>

        <div style={{ marginBottom: 36 }}>
          <div style={{ fontFamily: FONT, fontSize: 10, color: C.midden, letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700, marginBottom: 16 }}>
            versie 1.0 · april 2026 · uitsluitend voor gebruik in nederland
          </div>
          <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 900, color: C.wit, lineHeight: 0.95, marginBottom: 8, letterSpacing: "-0.025em" }}>
            WerktScan
          </div>
          <div style={{ fontFamily: FONT, fontSize: 11, color: C.midden, fontWeight: 400, marginBottom: 22, letterSpacing: "0.15em", textTransform: "uppercase" }}>
            door ai-werkers
          </div>
          <div style={{ fontFamily: FONT, fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.75, maxWidth: 420, margin: "0 auto" }}>
            Geen consultancyjargon, geen vinkjeslijst. Een directe, eerlijke spiegel van waar jouw organisatie staat.
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 36 }}>
          {[
            { Ic: IconRadar, label: "6 domeinen", sub: "A t/m F" },
            { Ic: IconCalendar, label: "15–20 min", sub: "eigenaar" },
            { Ic: IconRocket, label: "90-dagenplan", sub: "na de scan" }
          ].map(item => (
            <div key={item.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "18px 10px", border: `1px solid rgba(125,168,208,0.15)` }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                <item.Ic size={22} color={C.midden} />
              </div>
              <div style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, color: C.wit }}>{item.label}</div>
              <div style={{ fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>{item.sub}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: FONT, fontSize: 10, color: C.midden, marginBottom: 14, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em" }}>
            Ik ben de…
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <button onClick={() => onStart("owner")} style={{
              flex: 1, padding: "20px 14px", borderRadius: 12, cursor: "pointer",
              background: C.delfts, border: `2px solid ${C.delfts}`, color: C.wit,
              fontFamily: FONT, fontWeight: 700, fontSize: 14, transition: "background 0.15s"
            }}
              onMouseEnter={e => e.currentTarget.style.background = "#1260a0"}
              onMouseLeave={e => e.currentTarget.style.background = C.delfts}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                <IconBuilding size={26} color={C.wit} />
              </div>
              Eigenaar / Directeur
              <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.65, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>15 vragen · ca. 20 min</div>
            </button>
            <button onClick={() => onStart("employee")} style={{
              flex: 1, padding: "20px 14px", borderRadius: 12, cursor: "pointer",
              background: "transparent", border: `2px solid rgba(125,168,208,0.4)`,
              color: C.wit, fontFamily: FONT, fontWeight: 700, fontSize: 14, transition: "border-color 0.15s"
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.midden}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(125,168,208,0.4)"}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                <IconPerson size={26} color={C.midden} />
              </div>
              Medewerker
              <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.65, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>8 situaties · ca. 15 min</div>
            </button>
          </div>
        </div>

        <div style={{ fontFamily: FONT, fontSize: 10, color: "rgba(125,168,208,0.4)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          © 2026 ai-werkers · rick@ai-werkers.nl · Utrecht
        </div>
      </div>
    </div>
  );
}

function TopBar({ role }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
      <ZaaierLogo size={30} color={C.delfts} onDark={false} />
      <div style={{ fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
        {role}
      </div>
    </div>
  );
}

function OwnerSurvey({ onComplete }) {
  const [domainIdx, setDomainIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [showWhy, setShowWhy] = useState(false);

  const domain = OWNER_DOMAINS[domainIdx];
  const question = domain.questions[questionIdx];
  const totalQ = OWNER_DOMAINS.reduce((s, d) => s + d.questions.length, 0);
  const answeredQ = Object.keys(answers).length;
  const qNumber = OWNER_DOMAINS.slice(0, domainIdx).reduce((s, d) => s + d.questions.length, 0) + questionIdx + 1;

  function handleNext() {
    if (!selected) return;
    const na = { ...answers, [question.id]: selected };
    setAnswers(na);
    if (questionIdx < domain.questions.length - 1) {
      setQuestionIdx(questionIdx + 1); setSelected(na[domain.questions[questionIdx + 1]?.id] || null); setShowWhy(false);
    } else if (domainIdx < OWNER_DOMAINS.length - 1) {
      setDomainIdx(domainIdx + 1); setQuestionIdx(0); setSelected(null); setShowWhy(false);
    } else { onComplete(na); }
  }

  function handleBack() {
    if (questionIdx > 0) { setQuestionIdx(questionIdx - 1); setSelected(answers[domain.questions[questionIdx - 1].id] || null); setShowWhy(false); }
    else if (domainIdx > 0) {
      const prev = OWNER_DOMAINS[domainIdx - 1];
      setDomainIdx(domainIdx - 1); setQuestionIdx(prev.questions.length - 1);
      setSelected(answers[prev.questions[prev.questions.length - 1].id] || null); setShowWhy(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: C.grijs, display: "flex", justifyContent: "center", padding: "28px 16px" }}>
      <div style={{ maxWidth: 640, width: "100%" }}>
        <TopBar role="Eigenaar / Directeur" />

        {/* Domain tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
          {OWNER_DOMAINS.map((d, i) => (
            <div key={d.id} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8,
              background: i === domainIdx ? C.delfts : C.licht
            }}>
              <d.Icon size={15} color={i === domainIdx ? C.wit : C.midden} />
              <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 700, color: i === domainIdx ? C.wit : C.delfts }}>
                {d.id}: {d.label.split(" ")[0]}
              </span>
            </div>
          ))}
        </div>

        <ProgressBar current={answeredQ + (selected ? 1 : 0)} total={totalQ} label="Voortgang eigenaar scan" />

        {questionIdx === 0 && (
          <div style={{ background: C.licht, borderLeft: `3px solid ${C.delfts}`, borderRadius: "0 8px 8px 0", padding: "12px 16px", marginBottom: 16 }}>
            <div style={{ fontFamily: FONT, fontSize: 13, color: C.delfts, lineHeight: 1.65 }}>{domain.intro}</div>
          </div>
        )}

        <div style={{ background: C.wit, borderRadius: 14, padding: "26px 26px 20px", boxShadow: "0 1px 12px rgba(15,76,129,0.07)", marginBottom: 12, borderTop: `3px solid ${C.delfts}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: C.licht, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <domain.Icon size={16} color={C.delfts} />
            </div>
            <div style={{ fontFamily: FONT, fontSize: 9, color: C.midden, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>
              Vraag {qNumber} van {totalQ} · {domain.label}
            </div>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 17, fontWeight: 700, color: C.nacht, lineHeight: 1.65, marginBottom: 24 }}>
            {question.text}
          </div>
          <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
            {[1,2,3,4,5].map(v => <LikertButton key={v} value={v} selected={selected} onChange={setSelected} />)}
          </div>
          {selected && (
            <div style={{ background: C.licht, borderRadius: 8, padding: "8px 14px", fontFamily: FONT, fontSize: 12, color: C.delfts, fontWeight: 600 }}>
              {SCALE_LABELS[selected]}
            </div>
          )}
        </div>

        <button onClick={() => setShowWhy(!showWhy)} style={{
          background: "none", border: "none", cursor: "pointer", fontFamily: FONT, fontSize: 10,
          color: C.midden, fontWeight: 700, marginBottom: showWhy ? 8 : 16, padding: 0,
          textTransform: "uppercase", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6
        }}>
          <IconLightbulb size={13} color={C.midden} />
          {showWhy ? "Verberg toelichting" : "Waarom telt dit?"}
        </button>
        {showWhy && (
          <div style={{ background: C.wit, borderRadius: 8, padding: "12px 16px", marginBottom: 14, fontFamily: FONT, fontSize: 13, color: "#4a5568", lineHeight: 1.7, borderLeft: `3px solid ${C.midden}` }}>
            {question.why}
          </div>
        )}

        <div style={{ display: "flex", gap: 12 }}>
          {(domainIdx > 0 || questionIdx > 0) && (
            <button onClick={handleBack} style={{ padding: "13px 18px", borderRadius: 10, border: `2px solid ${C.licht}`, background: C.wit, cursor: "pointer", fontFamily: FONT, fontWeight: 700, color: C.midden, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <IconArrowLeft size={15} color={C.midden} /> Terug
            </button>
          )}
          <button onClick={handleNext} disabled={!selected} style={{
            flex: 1, padding: "13px 20px", borderRadius: 10, border: "none", cursor: selected ? "pointer" : "not-allowed",
            background: selected ? C.delfts : C.licht, color: selected ? C.wit : C.midden,
            fontFamily: FONT, fontWeight: 700, fontSize: 14,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 10, transition: "all 0.15s"
          }}>
            {domainIdx === OWNER_DOMAINS.length - 1 && questionIdx === domain.questions.length - 1
              ? <><IconChart size={17} color={selected ? C.wit : C.midden} /> Resultaten bekijken</>
              : <>Volgende <IconArrowRight size={17} color={selected ? C.wit : C.midden} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}

function EmployeeSurvey({ onComplete }) {
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const q = EMPLOYEE_QUESTIONS[qIdx];

  function handleNext() {
    if (!selected) return;
    const na = { ...answers, [q.id]: selected };
    setAnswers(na);
    if (qIdx < EMPLOYEE_QUESTIONS.length - 1) { setQIdx(qIdx + 1); setSelected(na[EMPLOYEE_QUESTIONS[qIdx + 1]?.id] || null); }
    else { onComplete(na); }
  }

  return (
    <div style={{ minHeight: "100vh", background: C.grijs, display: "flex", justifyContent: "center", padding: "28px 16px" }}>
      <div style={{ maxWidth: 640, width: "100%" }}>
        <TopBar role="Medewerker" />
        <ProgressBar current={qIdx + (selected ? 1 : 0)} total={EMPLOYEE_QUESTIONS.length} label="Voortgang medewerker scan" />

        <div style={{ background: C.wit, borderRadius: 14, padding: "26px 26px 20px", boxShadow: "0 1px 12px rgba(15,76,129,0.07)", marginBottom: 12, borderTop: `3px solid ${C.delfts}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: C.licht, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <q.DomainIcon size={16} color={C.delfts} />
            </div>
            <div style={{ fontFamily: FONT, fontSize: 9, color: C.midden, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>
              Situatie {qIdx + 1} van {EMPLOYEE_QUESTIONS.length} · {q.domainLabel}
            </div>
          </div>
          <div style={{ background: C.licht, borderRadius: 8, padding: "14px 16px", marginBottom: 20, borderLeft: `3px solid ${C.delfts}` }}>
            <div style={{ fontFamily: FONT, fontSize: 9, color: C.midden, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>De situatie</div>
            <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, color: C.nacht, lineHeight: 1.65 }}>{q.situation}</div>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 9, color: C.midden, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10 }}>Wat zou jij doen?</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ABButton option="A" label={q.optionA} selected={selected} onChange={setSelected} />
            <ABButton option="B" label={q.optionB} selected={selected} onChange={setSelected} />
          </div>
        </div>

        <div style={{ fontFamily: FONT, fontSize: 11, color: C.midden, marginBottom: 14, textAlign: "center" }}>
          Kies wat je daadwerkelijk zou doen — niet wat je 'zou moeten' doen.
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {qIdx > 0 && (
            <button onClick={() => { setQIdx(qIdx - 1); setSelected(answers[EMPLOYEE_QUESTIONS[qIdx - 1].id] || null); }} style={{ padding: "13px 18px", borderRadius: 10, border: `2px solid ${C.licht}`, background: C.wit, cursor: "pointer", fontFamily: FONT, fontWeight: 700, color: C.midden, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <IconArrowLeft size={15} color={C.midden} /> Terug
            </button>
          )}
          <button onClick={handleNext} disabled={!selected} style={{
            flex: 1, padding: "13px 20px", borderRadius: 10, border: "none", cursor: selected ? "pointer" : "not-allowed",
            background: selected ? C.delfts : C.licht, color: selected ? C.wit : C.midden,
            fontFamily: FONT, fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 10
          }}>
            {qIdx === EMPLOYEE_QUESTIONS.length - 1
              ? <><IconChart size={17} color={selected ? C.wit : C.midden} /> Resultaten bekijken</>
              : <>Volgende <IconArrowRight size={17} color={selected ? C.wit : C.midden} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}

function OwnerResults({ answers, onRestart }) {
  const domainScores = OWNER_DOMAINS.map(d => {
    const scores = d.questions.map(q => answers[q.id] || 0).filter(s => s > 0);
    return { ...d, score: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0 };
  });
  const totalScore = domainScores.reduce((sum, d) => sum + d.score * d.weight, 0);
  const interp = getScoreInterpretation(totalScore);
  const weakest = [...domainScores].sort((a, b) => a.score - b.score)[0];
  const radarData = domainScores.map(d => ({ domain: `${d.id}: ${d.label.split(" ")[0]}`, score: Math.round(d.score * 20), fullMark: 100 }));

  return (
    <div style={{ minHeight: "100vh", background: C.grijs, padding: "28px 16px" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>

        <div style={{ background: C.nacht, borderRadius: 16, padding: "28px 28px 24px", marginBottom: 16, color: C.wit }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <ZaaierLogo size={38} color={C.wit} onDark={true} />
            <div style={{ fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
              WerktScan · Resultaten eigenaar
            </div>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.02em", marginBottom: 4 }}>
            {totalScore.toFixed(1)}<span style={{ fontSize: 18, fontWeight: 400, opacity: 0.45 }}> / 5.0</span>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 19, fontWeight: 700, color: interp.color, marginBottom: 8 }}>{interp.label}</div>
          <div style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>{interp.advice}</div>
        </div>

        <div style={{ background: C.wit, borderRadius: 14, padding: 22, marginBottom: 14, boxShadow: "0 1px 8px rgba(15,76,129,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
            <IconRadar size={17} color={C.delfts} />
            <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 700, color: C.delfts, textTransform: "uppercase", letterSpacing: "0.09em" }}>Score per domein</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={C.licht} />
              <PolarAngleAxis dataKey="domain" tick={{ fontFamily: FONT, fontSize: 10, fill: C.midden }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar dataKey="score" stroke={C.delfts} fill={C.delfts} fillOpacity={0.14} strokeWidth={2} dot={{ r: 4, fill: C.delfts }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: C.wit, borderRadius: 14, padding: 22, marginBottom: 14, boxShadow: "0 1px 8px rgba(15,76,129,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 18 }}>
            <IconChart size={17} color={C.delfts} />
            <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 700, color: C.delfts, textTransform: "uppercase", letterSpacing: "0.09em" }}>Domein detail</span>
          </div>
          {domainScores.map(d => {
            const di = getScoreInterpretation(d.score);
            return (
              <div key={d.id} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                  <div style={{ display: "flex", gap: 9, alignItems: "center" }}>
                    <div style={{ width: 26, height: 26, borderRadius: 6, background: C.licht, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <d.Icon size={14} color={C.delfts} />
                    </div>
                    <span style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, color: C.nacht }}>{d.label}</span>
                    <span style={{ fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.05em" }}>({Math.round(d.weight * 100)}%)</span>
                  </div>
                  <span style={{ fontFamily: FONT, fontSize: 15, fontWeight: 900, color: di.color }}>{d.score.toFixed(1)}</span>
                </div>
                <ScoreBar score={d.score} />
              </div>
            );
          })}
        </div>

        <div style={{ background: C.licht, border: `2px solid ${C.delfts}`, borderRadius: 14, padding: "18px 22px", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
            <weakest.Icon size={16} color={C.delfts} />
            <span style={{ fontFamily: FONT, fontSize: 10, fontWeight: 700, color: C.delfts, textTransform: "uppercase", letterSpacing: "0.12em" }}>Prioriteit 1 — Begin hier</span>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, color: C.nacht, marginBottom: 6 }}>{weakest.label} — score {weakest.score.toFixed(1)}</div>
          <div style={{ fontFamily: FONT, fontSize: 13, color: "#4a5568", lineHeight: 1.7 }}>{getScoreInterpretation(weakest.score).advice}</div>
        </div>

        <div style={{ background: C.wit, borderRadius: 14, padding: 22, marginBottom: 18, boxShadow: "0 1px 8px rgba(15,76,129,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
            <IconRocket size={17} color={C.delfts} />
            <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 700, color: C.delfts, textTransform: "uppercase", letterSpacing: "0.09em" }}>90-Daagse AI-Gereedheid Sprint</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { n: "1", title: "Foundation", period: "Week 1–2", desc: "Scan verwerken, AI-trekker aanwijzen, spelregels opstellen" },
              { n: "2", title: "Execution", period: "Week 3–6", desc: "Eerste pilots uitvoeren, medewerkers trainen" },
              { n: "3", title: "Expansion", period: "Week 7–10", desc: "Successen uitrollen, structuur aanbrengen" },
              { n: "4", title: "Recalibrate", period: "Week 11–12", desc: "WerktScan herhalen, volgende sprint plannen" }
            ].map(f => (
              <div key={f.n} style={{ background: C.grijs, borderRadius: 10, padding: "12px 14px", borderLeft: `3px solid ${C.delfts}` }}>
                <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 5 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: C.delfts, color: C.wit, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900, fontFamily: FONT, flexShrink: 0 }}>{f.n}</div>
                  <div>
                    <div style={{ fontFamily: FONT, fontSize: 12, fontWeight: 700, color: C.delfts }}>{f.title}</div>
                    <div style={{ fontFamily: FONT, fontSize: 9, color: C.midden, textTransform: "uppercase", letterSpacing: "0.06em" }}>{f.period}</div>
                  </div>
                </div>
                <div style={{ fontFamily: FONT, fontSize: 12, color: "#4a5568", lineHeight: 1.5 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ fontFamily: FONT, fontSize: 13, color: "#4a5568", marginBottom: 14, lineHeight: 1.7 }}>
            Wil je weten hoe jouw scores zich verhouden tot andere MKB-bedrijven in jouw sector?
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:rick@ai-werkers.nl?subject=WerktScan%20bespreking" style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "13px 24px", borderRadius: 10, background: C.delfts, color: C.wit, fontFamily: FONT, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
              <IconMail size={16} color={C.wit} /> Gesprek aanvragen
            </a>
            <button onClick={onRestart} style={{ padding: "13px 24px", borderRadius: 10, border: `2px solid ${C.licht}`, background: C.wit, cursor: "pointer", fontFamily: FONT, fontWeight: 700, color: C.midden, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <IconRefresh size={15} color={C.midden} /> Opnieuw beginnen
            </button>
          </div>
        </div>

        <div style={{ textAlign: "center", fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.1em" }}>
          © 2026 ai-werkers · rick@ai-werkers.nl · Utrecht
        </div>
      </div>
    </div>
  );
}

function EmployeeResults({ answers, onRestart }) {
  const scoreB = Object.values(answers).filter(v => v === "B").length;
  const total = Object.keys(answers).length;
  const pct = total ? (scoreB / total) * 5 : 0;

  const domainScores = {};
  EMPLOYEE_QUESTIONS.forEach(q => {
    if (!domainScores[q.domain]) domainScores[q.domain] = { label: q.domainLabel, Icon: q.DomainIcon, b: 0, total: 0 };
    if (answers[q.id]) { domainScores[q.domain].total++; if (answers[q.id] === "B") domainScores[q.domain].b++; }
  });

  const resLabel = pct >= 4 ? "Sterke AI-adoptie houding" : pct >= 2.5 ? "Groeiende bewustwording" : "Ruimte voor ontwikkeling";
  const resAdvice = pct >= 4 ? "Je toont proactief gedrag en kritisch denkvermogen bij AI. Precies de eigenschappen die succesvolle adoptie bepalen."
    : pct >= 2.5 ? "Je bent bewust bezig met AI maar er is ruimte om proactievere keuzes te maken in de praktijk."
    : "Investeer in meer kennis over hoe AI werkt en oefen met kritische vragen bij AI-output.";
  const resColor = pct >= 4 ? "#4ade80" : pct >= 2.5 ? "#fbbf24" : "#f87171";

  return (
    <div style={{ minHeight: "100vh", background: C.grijs, padding: "28px 16px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>

        <div style={{ background: C.nacht, borderRadius: 16, padding: "28px 28px 24px", marginBottom: 16, color: C.wit }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <ZaaierLogo size={38} color={C.wit} onDark={true} />
            <div style={{ fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
              WerktScan · Resultaten medewerker
            </div>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 900, lineHeight: 1, letterSpacing: "-0.02em", marginBottom: 4 }}>
            {scoreB}<span style={{ fontSize: 17, fontWeight: 400, opacity: 0.45 }}> / {total}</span>
          </div>
          <div style={{ fontFamily: FONT, fontSize: 17, fontWeight: 700, color: resColor, marginBottom: 8 }}>{resLabel}</div>
          <div style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}>{resAdvice}</div>
        </div>

        <div style={{ background: C.wit, borderRadius: 14, padding: 22, marginBottom: 16, boxShadow: "0 1px 8px rgba(15,76,129,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 16 }}>
            <IconChart size={17} color={C.delfts} />
            <span style={{ fontFamily: FONT, fontSize: 11, fontWeight: 700, color: C.delfts, textTransform: "uppercase", letterSpacing: "0.09em" }}>Per domein</span>
          </div>
          {Object.entries(domainScores).map(([key, d]) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
                <div style={{ display: "flex", gap: 9, alignItems: "center" }}>
                  <div style={{ width: 26, height: 26, borderRadius: 6, background: C.licht, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <d.Icon size={14} color={C.delfts} />
                  </div>
                  <span style={{ fontFamily: FONT, fontSize: 13, fontWeight: 700, color: C.nacht }}>{d.label}</span>
                </div>
                <span style={{ fontFamily: FONT, fontSize: 14, fontWeight: 900, color: C.delfts }}>{d.b}/{d.total}</span>
              </div>
              <div style={{ background: C.licht, borderRadius: 99, height: 6 }}>
                <div style={{ width: `${d.total ? (d.b / d.total) * 100 : 0}%`, height: "100%", background: C.delfts, borderRadius: 99 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:rick@ai-werkers.nl?subject=WerktScan%20medewerkerssessie" style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "13px 24px", borderRadius: 10, background: C.delfts, color: C.wit, fontFamily: FONT, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
              <IconMail size={16} color={C.wit} /> Teamtraining aanvragen
            </a>
            <button onClick={onRestart} style={{ padding: "13px 24px", borderRadius: 10, border: `2px solid ${C.licht}`, background: C.wit, cursor: "pointer", fontFamily: FONT, fontWeight: 700, color: C.midden, fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <IconRefresh size={15} color={C.midden} /> Opnieuw beginnen
            </button>
          </div>
        </div>

        <div style={{ textAlign: "center", fontFamily: FONT, fontSize: 10, color: C.midden, textTransform: "uppercase", letterSpacing: "0.1em" }}>
          © 2026 ai-werkers · rick@ai-werkers.nl · Utrecht
        </div>
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function WerktScanApp() {
  const [screen, setScreen] = useState("landing");
  const [role, setRole] = useState(null);
  const [ownerAnswers, setOwnerAnswers] = useState(null);
  const [employeeAnswers, setEmployeeAnswers] = useState(null);

  function handleStart(r) { setRole(r); setScreen("survey"); }

  if (screen === "landing") return <LandingScreen onStart={handleStart} />;
  if (screen === "survey") {
    if (role === "owner") return <OwnerSurvey onComplete={ans => { setOwnerAnswers(ans); setScreen("results"); }} />;
    if (role === "employee") return <EmployeeSurvey onComplete={ans => { setEmployeeAnswers(ans); setScreen("results"); }} />;
  }
  if (screen === "results") {
    if (role === "owner") return <OwnerResults answers={ownerAnswers} onRestart={() => setScreen("landing")} />;
    if (role === "employee") return <EmployeeResults answers={employeeAnswers} onRestart={() => setScreen("landing")} />;
  }
  return null;
}
