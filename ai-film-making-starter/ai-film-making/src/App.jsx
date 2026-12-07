import { useMemo, useState } from "react";
import {
  Aperture, ArrowDown, ArrowUpRight, Camera, Check, ChevronDown, Clapperboard,
  Copy, Film, Lightbulb, Menu, Search, SlidersHorizontal, Sparkles, WandSparkles,
  X
} from "lucide-react";

const techniques = [
  { id:"wide", category:"Shot types", name:"Extreme Wide Shot", short:"Establish scale, isolation, and geography.", description:"Frames the subject very small within a large environment. The setting becomes a major part of the story, often making a character feel isolated, overwhelmed, or insignificant.", use:"Use it to open a scene, establish geography, reveal scale, or emphasize loneliness.", example:"A lone traveler crossing a vast desert beneath an enormous sky.", keywords:"extreme wide shot, tiny lone subject, vast environment, cinematic scale", tags:["establishing","scale","isolation"] },
  { id:"wide-shot", category:"Shot types", name:"Wide Shot", short:"Show the subject's full body and surroundings.", description:"Includes the full subject and enough of the environment to understand where the action is happening.", use:"Useful for entrances, physical action, blocking, and showing how a character relates to their surroundings.", example:"A detective enters a dim apartment; the camera sees the full room and the detective head to toe.", keywords:"wide shot, full body, environmental context, balanced composition", tags:["blocking","environment","action"] },
  { id:"medium", category:"Shot types", name:"Medium Shot", short:"Balance expression with body language.", description:"Usually frames a subject from the waist or chest up. It gives the audience facial information while preserving gestures and posture.", use:"A versatile choice for dialogue, interviews, and character interaction.", example:"Two colleagues discuss a secret across a desk, framed from the waist up.", keywords:"medium shot, waist-up framing, natural perspective, character dialogue", tags:["dialogue","coverage","character"] },
  { id:"closeup", category:"Shot types", name:"Close-Up", short:"Bring attention to emotion or a key detail.", description:"Fills much of the frame with a face or important object, directing attention to subtle expression and detail.", use:"Use for emotional turning points, reactions, reveals, and important objects.", example:"A trembling hand hovers over an unopened letter.", keywords:"close-up, intimate framing, shallow depth of field, emotional detail", tags:["emotion","detail","reaction"] },
  { id:"ecu", category:"Shot types", name:"Extreme Close-Up", short:"Make a tiny detail feel significant.", description:"Shows a very small area, such as an eye, fingertip, or object detail. It creates intensity and can make ordinary details feel symbolic.", use:"Use for suspense, tactile detail, clues, or heightened emotional beats.", example:"A single tear gathers at the edge of an eye.", keywords:"extreme close-up, macro detail, dramatic texture, intense focus", tags:["suspense","macro","detail"] },
  { id:"ots", category:"Shot types", name:"Over-the-Shoulder", short:"Connect two characters in a conversation.", description:"Frames one character from behind or beside the shoulder of another. It establishes spatial relationships and point of attention.", use:"Common in dialogue scenes, confrontations, interviews, and moments of shared focus.", example:"Over one character's shoulder, we see the other character hesitate before answering.", keywords:"over the shoulder shot, foreground shoulder, conversational coverage", tags:["dialogue","relationship","coverage"] },
  { id:"pov", category:"Shot types", name:"Point of View (POV)", short:"Let the audience see through a character's eyes.", description:"The camera represents what a character sees, aligning the viewer with their experience.", use:"Use to create immersion, subjectivity, discovery, or suspense.", example:"A character slowly opens a door; the audience sees the dark room from their perspective.", keywords:"first person POV, subjective camera, immersive perspective", tags:["immersion","suspense","subjective"] },
  { id:"dutch", category:"Camera angles", name:"Dutch Angle", short:"Make the world feel unstable or uneasy.", description:"The camera is tilted off its horizontal axis, creating diagonal lines and a subtly disorienting composition.", use:"Use sparingly for psychological tension, confusion, danger, or a distorted point of view.", example:"A nervous character stands in a hallway that appears to slope around them.", keywords:"dutch angle, tilted horizon, diagonal composition, psychological tension", tags:["unease","stylized","tension"] },
  { id:"low", category:"Camera angles", name:"Low Angle", short:"Give a subject power or imposing presence.", description:"The camera looks upward at the subject. This can make a person or object feel dominant, heroic, threatening, or monumental.", use:"Use when a character gains power, intimidates someone, or appears larger than life.", example:"A leader stands above the camera in a towering doorway.", keywords:"low angle, looking upward, imposing subject, dramatic perspective", tags:["power","dominance","heroic"] },
  { id:"high", category:"Camera angles", name:"High Angle", short:"Make a subject seem vulnerable or observed.", description:"The camera looks down on the subject, often reducing their visual power or revealing spatial patterns.", use:"Use to communicate vulnerability, surveillance, isolation, or geography.", example:"A character sits alone at the center of a huge empty hall.", keywords:"high angle, looking down, vulnerable subject, overhead perspective", tags:["vulnerability","surveillance","space"] },
  { id:"eye", category:"Camera angles", name:"Eye-Level Angle", short:"Create a neutral, direct connection.", description:"Places the camera at approximately the subject's eye height, producing a familiar and relatively neutral perspective.", use:"A reliable default for grounded dialogue, portraits, and naturalistic scenes.", example:"A quiet, direct conversation filmed at the characters' eye level.", keywords:"eye level angle, natural perspective, neutral composition", tags:["natural","dialogue","grounded"] },
  { id:"push", category:"Camera movements", name:"Dolly In / Push In", short:"Move closer to build focus and intensity.", description:"The camera physically travels toward the subject. Unlike a zoom, perspective changes as the camera moves through space.", use:"Use to draw attention to a realization, intensify emotion, or reveal a detail gradually.", example:"A slow push toward a character as they realize the message is a threat.", keywords:"slow dolly in, camera physically pushes forward, increasing intensity", tags:["reveal","emotion","emphasis"] },
  { id:"pull", category:"Camera movements", name:"Dolly Out / Pull Back", short:"Reveal context or create emotional distance.", description:"The camera physically moves away from the subject, often exposing more of the environment or making the subject feel isolated.", use:"Use for reveals, endings, transitions, and moments of emotional separation.", example:"The camera pulls away from a character sitting alone in a vast station.", keywords:"slow dolly out, camera pulls backward, environment reveal, emotional distance", tags:["reveal","ending","isolation"] },
  { id:"pan", category:"Camera movements", name:"Pan", short:"Rotate horizontally to follow or reveal.", description:"The camera rotates left or right from a fixed position, scanning a scene or following movement.", use:"Use to follow a moving subject, reveal information, or connect elements within a space.", example:"A measured pan reveals an empty chair beside the protagonist.", keywords:"smooth horizontal pan, controlled camera rotation, cinematic reveal", tags:["follow","reveal","movement"] },
  { id:"tilt", category:"Camera movements", name:"Tilt", short:"Look up or down to reveal vertical space.", description:"The camera rotates vertically from a fixed position, moving the frame upward or downward.", use:"Use to reveal height, follow a rising subject, or uncover an object from top to bottom.", example:"A slow tilt rises from a character's shoes to their expression.", keywords:"slow vertical tilt, upward camera movement, dramatic reveal", tags:["height","reveal","vertical"] },
  { id:"tracking", category:"Camera movements", name:"Tracking Shot", short:"Travel with a subject through the scene.", description:"The camera moves through the environment alongside, ahead of, or behind a subject, maintaining a dynamic relationship.", use:"Use for walking conversations, journeys, entrances, and immersive action.", example:"The camera tracks beside a runner through a crowded night market.", keywords:"fluid tracking shot, camera travels alongside subject, immersive movement", tags:["follow","journey","immersive"] },
  { id:"handheld", category:"Camera movements", name:"Handheld", short:"Add immediacy, energy, and human texture.", description:"The camera is operated by hand, allowing natural micro-movements and an organic, less controlled feel.", use:"Use for documentary realism, urgency, chaotic action, or subjective scenes.", example:"A handheld camera follows a journalist through a chaotic street.", keywords:"handheld camera, organic movement, subtle camera shake, documentary realism", tags:["realism","urgency","documentary"] },
  { id:"steadicam", category:"Camera movements", name:"Steadicam / Gimbal", short:"Create smooth movement through complex spaces.", description:"A stabilization system keeps the camera fluid while the operator moves, often creating a floating sensation.", use:"Use for graceful follow shots, long takes, and movement through tight spaces.", example:"A smooth floating shot follows a waiter through a busy restaurant.", keywords:"smooth stabilized tracking shot, floating camera movement, continuous take", tags:["smooth","long take","follow"] },
  { id:"golden", category:"Lighting", name:"Golden Hour Light", short:"Use warm, low-angle natural sunlight.", description:"Soft, warm sunlight near sunrise or sunset creates long shadows, gentle contrast, and a romantic or nostalgic atmosphere.", use:"Use for outdoor portraits, memory sequences, romance, and warm establishing shots.", example:"Two figures talk on a rooftop in amber sunset light.", keywords:"golden hour lighting, warm amber sunlight, long soft shadows, cinematic atmosphere", tags:["warm","natural","romantic"] },
  { id:"rembrandt", category:"Lighting", name:"Rembrandt Lighting", short:"Shape a face with dramatic portrait contrast.", description:"A portrait lighting pattern characterized by a small triangle of light on the shadow-side cheek, often produced by a key light placed high and to one side.", use:"Use for dramatic interviews, character portraits, and dimensional facial modeling.", example:"A thoughtful subject sits in a dark room with a soft triangular highlight on one cheek.", keywords:"Rembrandt lighting, chiaroscuro portrait, soft key light, triangular cheek highlight", tags:["portrait","dramatic","contrast"] },
  { id:"silhouette", category:"Lighting", name:"Silhouette / Backlight", short:"Turn a subject into a striking shape.", description:"A bright background or backlight exposes the outline of a subject while keeping the front comparatively dark.", use:"Use for mystery, separation, graphic composition, and emotional transitions.", example:"A figure stands in a doorway filled with bright morning light.", keywords:"dramatic backlighting, silhouette subject, bright background, strong outline", tags:["mystery","graphic","dramatic"] },
  { id:"neon", category:"Lighting", name:"Neon Practical Lighting", short:"Create a vivid, modern night atmosphere.", description:"Visible light sources such as neon signs or LED tubes motivate colored illumination within the scene.", use:"Use for nightlife, sci-fi, urban drama, music videos, and stylized interiors.", example:"A character waits beneath magenta and cyan signage in a rainy alley.", keywords:"neon practical lighting, magenta cyan glow, wet reflections, night atmosphere", tags:["neon","night","stylized"] },
  { id:"deepfocus", category:"Lens & focus", name:"Deep Focus", short:"Keep foreground and background readable.", description:"A focus approach where near and far elements remain acceptably sharp, allowing the viewer to explore the full composition.", use:"Use when multiple layers of action or important background information should remain visible.", example:"A conversation in the foreground while a meaningful event unfolds in the background.", keywords:"deep focus cinematography, sharp foreground and background, layered composition", tags:["layers","storytelling","clarity"] },
  { id:"shallow", category:"Lens & focus", name:"Shallow Depth of Field", short:"Separate the subject with soft background blur.", description:"A narrow zone of focus keeps the subject sharp while foreground or background falls out of focus.", use:"Use to isolate a face, guide attention, or create intimacy and visual softness.", example:"A sharply focused face against a softly blurred city at night.", keywords:"shallow depth of field, creamy bokeh, isolated subject, cinematic focus", tags:["portrait","isolation","bokeh"] }
];

const categories = ["All techniques", "Shot types", "Camera angles", "Camera movements", "Lighting", "Lens & focus"];

function App() {
  const [category, setCategory] = useState("All techniques");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(techniques[0]);
  const [subject, setSubject] = useState("A detective discovers a hidden room");
  const [mood, setMood] = useState("Tense and mysterious");
  const [style, setStyle] = useState("Cinematic realism");
  const [extra, setExtra] = useState("");
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => techniques.filter(t =>
    (category === "All techniques" || t.category === category) &&
    (t.name + " " + t.description + " " + t.tags.join(" ")).toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const prompt = `${subject}. ${selected.name}: ${selected.keywords}. Mood: ${mood}. Visual style: ${style}.${extra ? " Additional direction: " + extra + "." : ""} High-quality cinematic composition, intentional lighting, detailed environment, professional film still.`;

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Aperture size={19}/></span><span>FRAMECRAFT</span><small>AI FILMMAKING STUDIO</small></a>
        <nav className="top-links"><a href="#explore">Explore</a><a href="#prompt">Prompt studio</a><a href="#about">About</a></nav>
        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X/> : <Menu/>}</button>
        <div className="top-right"><span className="status-dot"/> CREATIVE TOOLKIT <span className="version">BETA</span></div>
      </header>
      {mobileOpen && <div className="mobile-links"><a href="#explore" onClick={()=>setMobileOpen(false)}>Explore</a><a href="#prompt" onClick={()=>setMobileOpen(false)}>Prompt studio</a><a href="#about" onClick={()=>setMobileOpen(false)}>About</a></div>}

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span/> YOUR CINEMATIC PLAYGROUND</div>
            <h1>Think like a<br/><em>filmmaker.</em></h1>
            <p>Explore the language of cinema. Learn the techniques, understand when to use them, and turn your vision into a production-ready AI prompt.</p>
            <a className="hero-cta" href="#explore">Explore techniques <ArrowDown size={15}/></a>
          </div>
          <div className="hero-art" aria-label="Abstract cinematic film still">
            <div className="art-grid"/>
            <div className="art-sun"/>
            <div className="art-horizon"/>
            <div className="art-silhouette"/>
            <div className="art-caption"><span>01 / VISUAL LANGUAGE</span><b>THE ART OF THE FRAME</b></div>
            <div className="art-side">FRAMECRAFT — 24 FPS</div>
          </div>
          <div className="hero-index"><span>01</span><i/> EXPLORE THE LANGUAGE OF CINEMA</div>
        </section>

        <section className="section" id="explore">
          <div className="section-heading">
            <div><div className="eyebrow">THE FILMMAKER'S FIELD GUIDE</div><h2>Explore the <em>toolkit.</em></h2></div>
            <p>Every choice tells a story. Pick a technique to learn what it does, when to use it, and how to describe it in your next prompt.</p>
          </div>
          <div className="explorer">
            <aside className="sidebar">
              <div className="side-label">CATEGORIES <SlidersHorizontal size={13}/></div>
              {categories.map((c, i) => <button key={c} className={`category-btn ${category===c?"active":""}`} onClick={()=>setCategory(c)}><span className="category-num">0{i+1}</span>{c}<span className="category-arrow">↗</span></button>)}
              <div className="sidebar-note"><Film size={17}/><span><b>23 techniques</b><small>Across 6 filmmaking disciplines</small></span></div>
            </aside>
            <div className="tech-list">
              <div className="list-top"><span>{category.toUpperCase()}</span><span>{filtered.length.toString().padStart(2,"0")} RESULTS</span></div>
              <div className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search techniques, moods, or keywords..."/>{search && <button onClick={()=>setSearch("")}><X size={14}/></button>}</div>
              <div className="tech-items">
                {filtered.map((t,i)=><button key={t.id} onClick={()=>setSelected(t)} className={`tech-item ${selected.id===t.id?"selected":""}`}><span className="tech-number">{String(i+1).padStart(2,"0")}</span><span className="tech-info"><b>{t.name}</b><small>{t.short}</small></span><ArrowUpRight size={16} className="item-arrow"/></button>)}
                {!filtered.length && <div className="empty">No techniques found. Try another search.</div>}
              </div>
            </div>
            <article className="detail-panel">
              <div className="detail-kicker"><span className="live-dot"/> TECHNIQUE BREAKDOWN <span className="detail-index">/ {selected.category.toUpperCase()}</span></div>
              <div className="detail-visual">
                <div className={`visual-scene scene-${selected.category === "Lighting" ? "light" : selected.category === "Camera movements" ? "move" : selected.category === "Camera angles" ? "angle" : selected.category === "Lens & focus" ? "focus" : "shot"}`}>
                  <div className="scene-glow"/><div className="scene-frame"><div className="scene-person"/><div className="scene-ground"/></div>
                  <span className="scene-label">VISUAL STUDY / {selected.id.toUpperCase()}</span>
                </div>
              </div>
              <div className="detail-title-row"><div><div className="eyebrow">SELECTED TECHNIQUE</div><h3>{selected.name}</h3></div><span className="detail-count">#{String(techniques.findIndex(t=>t.id===selected.id)+1).padStart(2,"0")}</span></div>
              <p className="detail-description">{selected.description}</p>
              <div className="detail-block"><div className="block-heading"><Lightbulb size={15}/> WHEN TO USE IT</div><p>{selected.use}</p></div>
              <div className="detail-block example"><div className="block-heading"><Clapperboard size={15}/> CINEMATIC EXAMPLE</div><p>{selected.example}</p></div>
              <button className="use-technique" onClick={()=>{document.getElementById("prompt").scrollIntoView({behavior:"smooth"});}}>Use in prompt studio <ArrowUpRight size={15}/></button>
            </article>
          </div>
        </section>

        <section className="prompt-section" id="prompt">
          <div className="prompt-heading"><div><div className="eyebrow">FROM IDEA TO IMAGE</div><h2>Build your <em>shot.</em></h2></div><p>Combine story, technique, and atmosphere into a clear visual direction for your AI image or video tool.</p></div>
          <div className="prompt-layout">
            <div className="prompt-controls">
              <label>01 <span>WHAT'S HAPPENING?</span></label>
              <textarea value={subject} onChange={e=>setSubject(e.target.value)} rows="3" placeholder="Describe your scene or subject..."/>
              <div className="control-grid">
                <div><label>02 <span>MOOD & ATMOSPHERE</span></label><div className="select-wrap"><select value={mood} onChange={e=>setMood(e.target.value)}>{["Tense and mysterious","Dreamy and nostalgic","Epic and heroic","Melancholic and quiet","Energetic and chaotic","Romantic and warm","Dark and unsettling"].map(x=><option>{x}</option>)}</select><ChevronDown size={15}/></div></div>
                <div><label>03 <span>VISUAL STYLE</span></label><div className="select-wrap"><select value={style} onChange={e=>setStyle(e.target.value)}>{["Cinematic realism","Neo-noir","Documentary","Vintage 35mm film","Science fiction","Fantasy","Minimalist art-house"].map(x=><option>{x}</option>)}</select><ChevronDown size={15}/></div></div>
              </div>
              <label>04 <span>ADDITIONAL DIRECTION <small>OPTIONAL</small></span></label>
              <input className="extra-input" value={extra} onChange={e=>setExtra(e.target.value)} placeholder="e.g. anamorphic lens, rainy streets, film grain..."/>
              <div className="selected-tech"><span>ACTIVE TECHNIQUE</span><b>{selected.name}</b><button onClick={()=>document.getElementById("explore").scrollIntoView({behavior:"smooth"})}>Change <ArrowUpRight size={13}/></button></div>
            </div>
            <div className="prompt-output">
              <div className="output-top"><span><Sparkles size={15}/> GENERATED PROMPT</span><span className="output-live">LIVE PREVIEW</span></div>
              <div className="prompt-text">{prompt}</div>
              <div className="prompt-meta"><span><i/> PROMPT READY</span><span>{prompt.length} CHARACTERS</span></div>
              <button className="copy-btn" onClick={copyPrompt}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?"Copied to clipboard":"Copy prompt"} <ArrowUpRight size={15}/></button>
              <p className="output-hint"><WandSparkles size={13}/> Works as a starting point for your preferred AI image or video generator.</p>
            </div>
          </div>
        </section>

        <section className="closing" id="about"><div className="closing-icon"><Aperture size={22}/></div><div><div className="eyebrow">MAKE EVERY FRAME COUNT</div><h2>Great stories start with <em>intentional choices.</em></h2></div><a href="#explore">Back to toolkit <ArrowUpRight size={15}/></a></section>
      </main>
      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Aperture size={17}/></span><span>FRAMECRAFT</span></a><span>AN INDEPENDENT FILMMAKING REFERENCE TOOL</span><span>© 2026 FRAMECRAFT</span></footer>
    </div>
  );
}

export default App;