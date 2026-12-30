import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Clapperboard, WandSparkles, Film, Mic2, Image as ImageIcon, Download, Clock3, Sparkles, Play, ChevronRight, CheckCircle2 } from "lucide-react";
import "./style.css";

function App() {
  const [topic, setTopic] = useState("");
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("English");
  const [voice, setVoice] = useState("en-US-Neural2-F");
  const [tone, setTone] = useState("Cinematic and factual");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const brief = useMemo(() => ({
    project: title.trim() || topic.trim(),
    topic: topic.trim(),
    format: "Historical documentary",
    duration_seconds: 600,
    duration_label: "10 minutes",
    resolution: "1920x1080",
    aspect_ratio: "16:9",
    fps: 30,
    language,
    google_tts_voice: voice,
    narration_tone: tone,
    pipeline: ["AI research and script", "scene plan", "visual generation", "Google Text-to-Speech", "Remotion + Three.js render", "MP4 export"]
  }), [title, topic, language, voice, tone]);

  function prepare() {
    if (topic.trim().length < 12) { setError("Please enter a more detailed topic (at least 12 characters)."); setReady(false); return; }
    setError(""); setReady(true);
  }
  function downloadBrief() {
    const blob = new Blob([JSON.stringify(brief, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "documentary-render-brief.json"; a.click(); URL.revokeObjectURL(url);
  }
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brandmark"><Clapperboard size={21}/></div><div><b>FRAMEFORGE</b><small>AI DOCUMENTARY STUDIO</small></div></div>
      <div className="navlabel">WORKSPACE</div>
      <div className="nav active"><Film size={17}/> Video creator</div>
      <div className="nav"><Mic2 size={17}/> Voice studio <span className="soon">SETUP</span></div>
      <div className="nav"><ImageIcon size={17}/> Visual library <span className="soon">SETUP</span></div>
      <div className="sidebottom"><div className="statusdot"/> <span>Project workspace</span><small>v0.1 · Build preview</small></div>
    </aside>
    <main className="main">
      <header><div><div className="eyebrow">CREATION WORKSPACE <span> / </span> NEW PROJECT</div><h1>Make a documentary.</h1><p className="sub">Turn a historical idea into a cinematic production brief.</p></div><div className="profile"><span>SD</span><div><b>Studio account</b><small>Cloud render pipeline</small></div></div></header>
      <section className="hero"><div className="hero-copy"><div className="pill"><Sparkles size={13}/> AI-POWERED VIDEO WORKFLOW</div><h2>Stories worth<br/><em>remembering.</em></h2><p>Build a 10-minute historical documentary with narration, cinematic scenes and a polished 1080p export.</p><div className="hero-tags"><span><Clock3 size={14}/> 10:00 minutes</span><span><Film size={14}/> 16:9 · 1080p</span><span><Mic2 size={14}/> Neural narration</span></div></div><div className="hero-art"><div className="orb orb1"/><div className="orb orb2"/><div className="artframe"><div className="arttop">ARCHIVE FILM <span>NO. 001</span></div><div className="artmountain"/><div className="artcaption">THE PAST<br/>IS NEVER<br/><i>STILL.</i></div><div className="artbottom"><span>HISTORICAL SERIES</span><span>◉  REC</span></div></div></div></section>
      <div className="sectionhead"><div><div className="eyebrow">PROJECT SETUP</div><h3>Describe your story</h3></div><span className="step">01 <i>/</i> 03</span></div>
      <section className="workspace">
        <div className="formcard">
          <label>DOCUMENTARY TITLE <span>OPTIONAL</span></label><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. The Empire That Changed the World"/>
          <label>WHAT IS THE STORY ABOUT? <b>*</b></label><textarea value={topic} onChange={e=>{setTopic(e.target.value);setReady(false)}} placeholder="Describe the historical event, person, civilization or mystery. Include the key facts you want the documentary to explore..." rows="5"/>
          <div className="fieldrow"><div><label>NARRATION LANGUAGE</label><select value={language} onChange={e=>setLanguage(e.target.value)}><option>English</option><option>Khmer</option><option>French</option><option>Spanish</option><option>Portuguese</option></select></div><div><label>GOOGLE TTS VOICE</label><select value={voice} onChange={e=>setVoice(e.target.value)}><option value="en-US-Neural2-F">Neural2 · Female</option><option value="en-US-Neural2-D">Neural2 · Male</option><option value="en-GB-Neural2-A">British · Female</option><option value="en-GB-Neural2-B">British · Male</option></select></div></div>
          <label>NARRATION STYLE</label><select value={tone} onChange={e=>setTone(e.target.value)}><option>Cinematic and factual</option><option>Investigative and suspenseful</option><option>Educational and engaging</option><option>Dramatic historical storytelling</option></select>
          {error && <div className="error">{error}</div>}
          <button className="primary" onClick={prepare}><WandSparkles size={17}/> Prepare production brief <ChevronRight size={17}/></button>
          <p className="fine">Your project is configured for a 10-minute, 1080p documentary.</p>
        </div>
        <div className="summarycard"><div className="summarytitle">YOUR PRODUCTION <span className="live">● READY TO CONFIGURE</span></div><div className="preview"><div className="previewplay"><Play size={19} fill="currentColor"/></div><div><b>Historical documentary</b><small>10-minute cinematic film</small></div></div><div className="spec"><span>Duration</span><b>10:00</b></div><div className="spec"><span>Resolution</span><b>Full HD · 1080p</b></div><div className="spec"><span>Frame rate</span><b>30 FPS</b></div><div className="spec"><span>Video engine</span><b>Remotion + Three.js</b></div><div className="spec"><span>Voice engine</span><b>Google Cloud TTS</b></div><div className="pipeline"><b>Production pipeline</b>{["Script & research","Storyboard & visuals","Narration & sound","Render MP4"].map((s,i)=><div className="pipe" key={s}><span>{i+1}</span>{s}<small>{i===0?"PLANNED":"NEXT"}</small></div>)}</div></div>
      </section>
      {ready && <section className="result"><div className="resulticon"><CheckCircle2 size={22}/></div><div><b>Production brief prepared</b><p>Review the project settings and download the JSON brief. Cloud AI generation and MP4 rendering still require the connected API credentials and render workflow to be configured.</p></div><button onClick={downloadBrief}><Download size={16}/> Download brief</button></section>}
      <footer><span>FRAMEFORGE STUDIO</span><span>Built for cinematic storytelling · 2026</span></footer>
    </main>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);