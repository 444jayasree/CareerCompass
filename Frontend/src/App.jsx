import React, { useEffect, useMemo, useState } from "react";
import { Compass, Search, MessageCircle, GraduationCap, Route, GitCompareArrows, Sparkles, Send, Menu, X, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080/api";
const categories = ["All", "Technology", "Data", "Design", "Business", "Security"];
const skillsList = ["Java", "Python", "JavaScript", "HTML", "CSS", "SQL", "Excel", "Communication", "Problem Solving", "Machine Learning", "Statistics", "Figma", "Cloud", "Networking", "Cybersecurity"];

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const body = await response.json(); message = body.message || body.error || message; } catch {}
    throw new Error(message);
  }
  return response.json();
}

export default function App() {
  const [careers, setCareers] = useState([]);
  const [active, setActive] = useState("Explore");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedSkills, setSelectedSkills] = useState(["Java", "Python"]);
  const [education, setEducation] = useState("B.Tech");
  const [interest, setInterest] = useState("Technology");
  const [matches, setMatches] = useState([]);
  const [chat, setChat] = useState([{ role: "assistant", text: "Hello! I'm your CareerCompass guide. Tell me about your interests, skills, education or career doubts. I'll help you explore your next step." }]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [assessment, setAssessment] = useState({ education: "B.Tech", interest: "Technology", strength: "Problem Solving", workStyle: "Building things", goal: "Get a job" });
  const [assessmentResult, setAssessmentResult] = useState(null);
  const [compare, setCompare] = useState([]);

  useEffect(() => {
    request("/careers").then(setCareers).catch(e => setNotice(`${e.message}. Start the backend and refresh this page.`));
  }, []);

  const visibleCareers = useMemo(() => careers.filter(c =>
    (category === "All" || c.category === category) &&
    `${c.title} ${c.description} ${(c.skills || []).join(" ")}`.toLowerCase().includes(search.toLowerCase())
  ), [careers, category, search]);

  const toggleSkill = skill => setSelectedSkills(old => old.includes(skill) ? old.filter(s => s !== skill) : [...old, skill]);
  const runMatcher = async e => {
    e.preventDefault(); setBusy(true); setNotice("");
    try { setMatches(await request("/career-matcher/recommendations", { method: "POST", body: JSON.stringify({ education, interest, skills: selectedSkills }) })); }
    catch (err) { setNotice(err.message); } finally { setBusy(false); }
  };
  const sendChat = async e => {
    e.preventDefault(); const text = message.trim(); if (!text || busy) return;
    setChat(old => [...old, { role: "user", text }]); setMessage(""); setBusy(true);
    try {
      const result = await request("/chat", { method: "POST", body: JSON.stringify({ message: text }) });
      setChat(old => [...old, { role: "assistant", text: result.reply }]);
    } catch (err) { setChat(old => [...old, { role: "assistant", text: `I couldn't reach the server: ${err.message}. Please check that the backend is running.` }]); }
    finally { setBusy(false); }
  };
  const runAssessment = async e => {
    e.preventDefault(); setBusy(true);
    try {
      const result = await request("/assessment", { method: "POST", body: JSON.stringify(assessment) });
      setAssessmentResult(result);
    } catch (err) { setNotice(err.message); }
    finally { setBusy(false); }
  };

  const nav = ["Explore", "Assessment", "Career Matcher", "AI Advisor", "Compare"];
  const openCareer = c => { setAssessmentResult({ title: c.title, description: c.description, skills: c.skills, roadmap: c.roadmap, score: 100 }); setActive("Assessment"); };

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={e => { e.preventDefault(); setActive("Explore"); }}><span className="brand-mark"><Compass size={22}/></span><span>Career<span className="brand-accent">Compass</span><small>Find your direction</small></span></a>
      <nav>{nav.map(n => <button key={n} className={active === n ? "nav-link active" : "nav-link"} onClick={() => setActive(n)}>{n}</button>)}</nav>
      <button className="mobile-menu" onClick={() => setActive(active === "AI Advisor" ? "Explore" : "AI Advisor")}><Menu/></button>
    </header>

    <main>
      {notice && <div className="notice"><AlertCircle size={18}/>{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
      {active === "Explore" && <>
        <section className="hero">
          <div className="eyebrow"><Sparkles size={15}/> YOUR FUTURE, WITH CLARITY</div>
          <h1>Discover a career<br/><span>that fits you.</span></h1>
          <p className="hero-copy">Explore career paths, understand the skills you need, and turn your interests into a practical plan.</p>
          <div className="hero-actions"><button className="primary" onClick={() => setActive("Assessment")}>Start career assessment <ArrowRight size={17}/></button><button className="secondary" onClick={() => setActive("AI Advisor")}><MessageCircle size={17}/> Talk to Career Advisor</button></div>
          <div className="hero-stats"><div><b>{careers.length || "12"}+</b><span>Career paths</span></div><div><b>3</b><span>Learning levels</span></div><div><b>Free</b><span>To get started</span></div></div>
        </section>
        <section className="section">
          <div className="section-heading"><div><div className="eyebrow">EXPLORE POSSIBILITIES</div><h2>Find your career path</h2><p>Browse career options and discover what each path involves.</p></div><span className="count">{visibleCareers.length} careers</span></div>
          <div className="filters"><div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search careers or skills..."/></div><div className="category-list">{categories.map(c => <button key={c} className={category === c ? "chip chosen" : "chip"} onClick={() => setCategory(c)}>{c}</button>)}</div></div>
          <div className="career-grid">{visibleCareers.map(c => <article className="career-card" key={c.id}><div className="career-icon">{c.icon || "✦"}</div><span className="tag">{c.category}</span><h3>{c.title}</h3><p>{c.description}</p><div className="skill-tags">{(c.skills || []).slice(0,4).map(s => <span key={s}>{s}</span>)}</div><button className="text-action" onClick={() => openCareer(c)}>Explore roadmap <ArrowRight size={16}/></button></article>)}</div>
          {visibleCareers.length === 0 && <div className="empty">No careers match that search. Try another keyword or category.</div>}
        </section>
      </>}

      {active === "Assessment" && <section className="workspace"><div className="eyebrow">CAREER DISCOVERY</div><h1 className="page-title">Your career assessment</h1><p className="page-subtitle">Share a few details to get a starting recommendation and a practical roadmap.</p><form className="panel form-panel" onSubmit={runAssessment}>
        <div className="form-grid">
          <label>Education<select value={assessment.education} onChange={e => setAssessment({...assessment, education:e.target.value})}><option>B.Tech</option><option>B.Sc</option><option>BCA</option><option>Diploma</option><option>12th</option><option>Other</option></select></label>
          <label>Area of interest<select value={assessment.interest} onChange={e => setAssessment({...assessment, interest:e.target.value})}>{["Technology","Data","Design","Business","Security","Healthcare"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Your strongest area<select value={assessment.strength} onChange={e => setAssessment({...assessment, strength:e.target.value})}>{["Problem Solving","Creativity","Communication","Analysis","Organization","Technical Skills"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Work you enjoy<select value={assessment.workStyle} onChange={e => setAssessment({...assessment, workStyle:e.target.value})}>{["Building things","Working with data","Designing experiences","Helping people","Researching ideas","Managing projects"].map(x=><option key={x}>{x}</option>)}</select></label>
          <label className="wide">Your current goal<select value={assessment.goal} onChange={e => setAssessment({...assessment, goal:e.target.value})}>{["Get a job","Get an internship","Explore career options","Improve my skills","Change my career"].map(x=><option key={x}>{x}</option>)}</select></label>
        </div><button className="primary" disabled={busy}>{busy ? "Creating your guidance..." : "Get my career guidance"} <ArrowRight size={17}/></button>
      </form>{assessmentResult && <ResultCard result={assessmentResult}/>}</section>}

      {active === "Career Matcher" && <section className="workspace"><div className="eyebrow">SKILL-BASED GUIDANCE</div><h1 className="page-title">Match skills to careers</h1><p className="page-subtitle">Choose your education, interests and skills. We'll show career paths with matching skills and skills to build next.</p><form className="panel form-panel" onSubmit={runMatcher}><div className="form-grid"><label>Education<select value={education} onChange={e=>setEducation(e.target.value)}><option>B.Tech</option><option>B.Sc</option><option>BCA</option><option>Diploma</option><option>12th</option><option>Other</option></select></label><label>Interest<select value={interest} onChange={e=>setInterest(e.target.value)}>{["Technology","Data","Design","Business","Security"].map(x=><option key={x}>{x}</option>)}</select></label></div><label className="skill-label">Select your skills</label><div className="skill-picker">{skillsList.map(s=><button type="button" key={s} className={selectedSkills.includes(s)?"skill-option selected":"skill-option"} onClick={()=>toggleSkill(s)}>{selectedSkills.includes(s)?"✓ ":"＋ "}{s}</button>)}</div><button className="primary" disabled={busy || selectedSkills.length===0}>{busy?"Finding matches...":"Find my career matches"} <ArrowRight size={17}/></button></form><div className="results">{matches.map((m,i)=><article className="match-card" key={m.careerKey || i}><div className="match-top"><div><span className="tag">{m.category}</span><h3>{m.title}</h3></div><strong className="score">{m.score}%<small>match</small></strong></div><p>{m.description}</p><p><b>Matching skills:</b> {(m.matchingSkills||[]).join(", ") || "Build foundational skills"}</p><p><b>Skills to learn:</b> {(m.missingSkills||[]).join(", ") || "Keep strengthening your skills"}</p><Roadmap steps={m.roadmap}/></article>)}</div></section>}

      {active === "AI Advisor" && <section className="workspace chat-workspace"><div className="eyebrow">YOUR CAREER COMPANION</div><h1 className="page-title">Talk to your career advisor</h1><p className="page-subtitle">Ask about career choices, skills, learning plans, interviews or your next step.</p><div className="chat-panel"><div className="chat-header"><div className="advisor-avatar"><Sparkles/></div><div><b>CareerCompass Advisor</b><small><span className="online-dot"/> Available • Free guidance</small></div></div><div className="chat-messages">{chat.map((m,i)=><div key={i} className={`message ${m.role}`}><div className="message-avatar">{m.role==="assistant"?"✦":"You"}</div><p>{m.text}</p></div>)}{busy&&<div className="typing">Advisor is thinking...</div>}</div><form className="chat-input" onSubmit={sendChat}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask a career question..." aria-label="Your message"/><button className="send-button" disabled={busy || !message.trim()} aria-label="Send message"><Send size={18}/></button></form><div className="suggestions">{["Which career suits my skills?","How do I become a software developer?","Help me prepare for interviews"].map(s=><button key={s} onClick={()=>setMessage(s)}>{s}</button>)}</div></div><p className="disclaimer">CareerCompass provides educational guidance, not a guarantee of employment. Verify important career and course decisions independently.</p></section>}

      {active === "Compare" && <section className="workspace"><div className="eyebrow">MAKE AN INFORMED CHOICE</div><h1 className="page-title">Compare career paths</h1><p className="page-subtitle">Select up to three careers to compare their focus, skills and learning steps.</p><div className="panel compare-picker"><label>Choose careers</label><div className="skill-picker">{careers.map(c=><button key={c.id} className={compare.includes(c.careerKey)?"skill-option selected":"skill-option"} onClick={()=>setCompare(old=>old.includes(c.careerKey)?old.filter(x=>x!==c.careerKey):old.length<3?[...old,c.careerKey]:old)}>{compare.includes(c.careerKey)?"✓ ":"＋ "}{c.title}</button>)}</div><small>{compare.length}/3 selected</small></div><div className="compare-grid">{careers.filter(c=>compare.includes(c.careerKey)).map(c=><article className="career-card" key={c.id}><div className="career-icon">{c.icon}</div><h3>{c.title}</h3><p>{c.description}</p><b>Key skills</b><div className="skill-tags">{c.skills.map(s=><span key={s}>{s}</span>)}</div><Roadmap steps={c.roadmap}/></article>)}</div></section>}
    </main>
    <footer><div className="brand footer-brand"><span className="brand-mark"><Compass size={20}/></span><span>Career<span className="brand-accent">Compass</span><small>Find your direction</small></span></div><p>Explore with curiosity. Build your future with confidence.</p><small>© {new Date().getFullYear()} CareerCompass • Free educational career guidance</small></footer>
  </div>;
}

function Roadmap({steps=[]}) { return <div className="roadmap"><b><Route size={16}/> Suggested roadmap</b><ol>{steps.map((s,i)=><li key={i}>{s}</li>)}</ol></div>; }
function ResultCard({result}) { return <article className="panel result-card"><div className="eyebrow">YOUR GUIDANCE</div><h2>{result.title || "Your suggested direction"}</h2><p>{result.description}</p>{result.skills?.length>0&&<p><b>Skills to focus on:</b> {result.skills.join(", ")}</p>}<Roadmap steps={result.roadmap || []}/></article>; }
