'use client';
export default function Page() {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, userScalable=false" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <title>Sola — Barista Tools</title>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: `
:root{--esp:#2C1A0E;--espm:#4A2E18;--espl:#7A5038;--cream:#F7F2EB;--creamd:#EDE5D8;--creamdd:#DDD0BE;--tm:#1A1108;--tmuted:#7A6855;--tlight:#A8917A;--white:#FFFFFF;--r:14px;--rsm:8px;}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
html,body{width:100%;height:100%;overflow:hidden;background:var(--cream);font-family:'DM Sans',sans-serif;color:var(--tm);}
#app{display:flex;flex-direction:column;height:100vh;width:100vw;}
#topbar{display:flex;align-items:center;justify-content:space-between;padding:12px 20px 10px;background:var(--esp);flex-shrink:0;}
.brand-name{font-family:'Playfair Display',serif;font-size:20px;font-weight:600;letter-spacing:.04em;color:var(--cream);}
.brand-sub{font-size:10px;color:rgba(247,242,235,.5);letter-spacing:.09em;text-transform:uppercase;margin-top:1px;}
.topbar-right{display:flex;align-items:center;gap:8px;}
.nav-pill{padding:6px 14px;border-radius:30px;font-size:12px;font-weight:500;border:1.5px solid rgba(247,242,235,.2);color:rgba(247,242,235,.6);background:transparent;cursor:pointer;transition:all .2s;font-family:'DM Sans',sans-serif;}
.nav-pill.active{background:var(--cream);color:var(--esp);border-color:var(--cream);}
.nav-div{width:1px;height:22px;background:rgba(247,242,235,.2);margin:0 3px;}
.screen{display:none;flex:1;overflow:hidden;}
.screen.active{display:flex;}

/* ── TASTING ── */
#screen-taste{flex-direction:row;}
#cp{flex:0 0 52%;display:flex;flex-direction:column;background:var(--white);border-right:1px solid var(--creamdd);overflow:hidden;position:relative;}
#ct{padding:12px 18px 8px;font-family:'Playfair Display',serif;font-size:14px;font-weight:500;color:var(--esp);border-bottom:1px solid var(--creamd);flex-shrink:0;}
#ct span{font-size:10px;font-family:'DM Sans',sans-serif;font-weight:400;color:var(--tmuted);margin-left:6px;}
#cw{flex:1;position:relative;overflow:hidden;}
#cc{position:absolute;top:0;left:0;}
.cdot{position:absolute;width:13px;height:13px;border-radius:50%;background:var(--esp);border:2.5px solid var(--white);box-shadow:0 0 0 2px var(--esp);transform:translate(-50%,-50%);pointer-events:none;transition:all .4s cubic-bezier(.34,1.56,.64,1);display:none;}
#tp{flex:1;display:flex;flex-direction:column;overflow:hidden;background:var(--cream);}
#zt{display:flex;gap:5px;padding:9px 13px 6px;flex-shrink:0;flex-wrap:wrap;}
.ztab{padding:5px 10px;border-radius:20px;font-size:11px;font-weight:500;border:1.5px solid transparent;cursor:pointer;transition:all .18s;}
.ztab[data-zone="all"]{background:rgba(44,26,14,.07);color:var(--espm);border-color:rgba(44,26,14,.2);}
.ztab[data-zone="all"].active{background:var(--esp);color:var(--cream);border-color:var(--esp);}
.ztab[data-zone="sweet"]{background:rgba(107,191,106,.12);color:#2a6b29;border-color:rgba(107,191,106,.4);}
.ztab[data-zone="sweet"].active{background:#6BBF6A;color:#fff;border-color:#6BBF6A;}
.ztab[data-zone="sour"]{background:rgba(55,138,221,.10);color:#185FA5;border-color:rgba(55,138,221,.35);}
.ztab[data-zone="sour"].active{background:#378ADD;color:#fff;border-color:#378ADD;}
.ztab[data-zone="bitter"]{background:rgba(226,75,74,.10);color:#A32D2D;border-color:rgba(226,75,74,.3);}
.ztab[data-zone="bitter"].active{background:#E24B4A;color:#fff;border-color:#E24B4A;}
.ztab[data-zone="body"]{background:rgba(186,117,23,.10);color:#633806;border-color:rgba(186,117,23,.35);}
.ztab[data-zone="body"].active{background:#BA7517;color:#fff;border-color:#BA7517;}
.ztab[data-zone="finish"]{background:rgba(127,119,221,.10);color:#3C3489;border-color:rgba(127,119,221,.3);}
.ztab[data-zone="finish"].active{background:#7F77DD;color:#fff;border-color:#7F77DD;}
#cs{flex:1;overflow-y:auto;padding:8px 13px 10px;-webkit-overflow-scrolling:touch;}
#cs::-webkit-scrollbar{display:none;}
.zsl{font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--tlight);margin-bottom:6px;margin-top:4px;}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;}
.chip{padding:6px 11px;border-radius:20px;font-size:12px;border:1.5px solid var(--creamdd);background:var(--white);color:var(--tm);cursor:pointer;transition:all .15s;user-select:none;-webkit-user-select:none;}
.chip:active{transform:scale(.95);}
.chip.sel-sweet{background:#EAF3DE;border-color:#639922;color:#27500A;}
.chip.sel-sour{background:#E6F1FB;border-color:#378ADD;color:#0C447C;}
.chip.sel-bitter{background:#FCEBEB;border-color:#E24B4A;color:#791F1F;}
.chip.sel-body{background:#FAEEDA;border-color:#BA7517;color:#633806;}
.chip.sel-finish{background:#EEEDFE;border-color:#7F77DD;color:#3C3489;}
#bb{padding:8px 13px 12px;flex-shrink:0;border-top:1px solid var(--creamdd);background:var(--cream);display:flex;flex-direction:column;gap:6px;}
.crow{display:flex;gap:6px;}
.cf{flex:1;}
.cf label{display:block;font-size:10px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:var(--tmuted);margin-bottom:3px;}
.cf input,.cf select,.cf textarea{width:100%;padding:7px 9px;border-radius:var(--rsm);border:1.5px solid var(--creamdd);background:var(--white);font-size:12px;font-family:'DM Sans',sans-serif;color:var(--tm);outline:none;-webkit-appearance:none;appearance:none;}
.cf textarea{resize:none;height:38px;}
.cf input:focus,.cf select:focus,.cf textarea:focus{border-color:var(--espl);}
.ar{display:flex;gap:6px;align-items:center;}
.ss{flex:1;font-size:11px;color:var(--tmuted);font-style:italic;}
.clr-btn{padding:7px 11px;border-radius:var(--rsm);font-size:12px;border:1.5px solid var(--creamdd);background:transparent;color:var(--tmuted);cursor:pointer;font-family:'DM Sans',sans-serif;}
.dx-btn{padding:8px 18px;border-radius:var(--rsm);font-size:13px;font-weight:500;border:none;background:var(--esp);color:var(--cream);cursor:pointer;font-family:'DM Sans',sans-serif;}
.dx-btn:disabled{opacity:.45;cursor:not-allowed;}

/* ── GRIND SCREEN ── */
#screen-grind{flex-direction:column;overflow-y:auto;background:var(--cream);-webkit-overflow-scrolling:touch;}
#screen-grind::-webkit-scrollbar{display:none;}
.gc{padding:20px;max-width:900px;margin:0 auto;width:100%;}
.gh h2{font-family:'Playfair Display',serif;font-size:21px;font-weight:500;color:var(--esp);margin-bottom:4px;}
.gh p{font-size:12px;color:var(--tmuted);margin-bottom:18px;}
.gg{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;margin-bottom:22px;}
.gcard{background:var(--white);border-radius:var(--r);border:1px solid var(--creamdd);overflow:hidden;}
.gcardh{padding:13px 15px 9px;border-bottom:1px solid var(--creamd);}
.gname{font-family:'Playfair Display',serif;font-size:14px;font-weight:500;color:var(--esp);}
.guse{font-size:10px;color:var(--tlight);text-transform:uppercase;letter-spacing:.07em;margin-top:2px;}
.gcur{padding:13px 15px;}
.curl{font-size:10px;font-weight:500;text-transform:uppercase;letter-spacing:.08em;color:var(--tmuted);margin-bottom:7px;}
.curn{font-family:'Playfair Display',serif;font-size:34px;font-weight:500;color:var(--esp);line-height:1;margin-bottom:3px;}
.curm{font-size:11px;color:var(--tlight);margin-bottom:11px;min-height:15px;}
.upd-btn{width:100%;padding:7px;border-radius:var(--rsm);font-size:12px;font-weight:500;border:1.5px solid var(--espl);background:transparent;color:var(--esp);cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .15s;}
.upd-btn:hover{background:var(--esp);color:var(--cream);}
.uf{padding:11px 15px;background:var(--cream);border-top:1px solid var(--creamd);display:none;flex-direction:column;gap:7px;}
.uf.open{display:flex;}
.ff{flex:1;}
.ff label{display:block;font-size:10px;font-weight:500;letter-spacing:.07em;text-transform:uppercase;color:var(--tmuted);margin-bottom:3px;}
.ff input{width:100%;padding:7px 9px;border-radius:var(--rsm);border:1.5px solid var(--creamdd);background:var(--white);font-size:13px;font-family:'DM Sans',sans-serif;color:var(--tm);outline:none;}
.ff input:focus{border-color:var(--espl);}
.fa{display:flex;gap:6px;}
.sv-btn{flex:1;padding:8px;border-radius:var(--rsm);font-size:12px;font-weight:500;border:none;background:var(--esp);color:var(--cream);cursor:pointer;font-family:'DM Sans',sans-serif;}
.cx-btn{padding:8px 12px;border-radius:var(--rsm);font-size:12px;border:1.5px solid var(--creamdd);background:transparent;color:var(--tmuted);cursor:pointer;font-family:'DM Sans',sans-serif;}
.htitle{font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.08em;color:var(--tmuted);margin-bottom:9px;}
.htable{width:100%;border-collapse:collapse;background:var(--white);border-radius:var(--r);overflow:hidden;border:1px solid var(--creamdd);}
.htable th{padding:8px 13px;text-align:left;font-size:10px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:var(--tmuted);background:var(--cream);border-bottom:1px solid var(--creamdd);}
.htable td{padding:9px 13px;font-size:12px;color:var(--tm);border-bottom:1px solid var(--creamd);}
.htable tr:last-child td{border-bottom:none;}
.htable tr:nth-child(even) td{background:rgba(247,242,235,.4);}
.gbadge{display:inline-block;padding:2px 7px;border-radius:10px;font-size:10px;font-weight:500;}
.ba{background:rgba(44,26,14,.10);color:var(--esp);}
.be{background:rgba(55,138,221,.12);color:#185FA5;}
.bk{background:rgba(107,191,106,.14);color:#2a6b29;}
.bs{background:rgba(136,135,128,.12);color:#5F5E5A;}
.eh{padding:26px;text-align:center;font-size:13px;color:var(--tlight);font-style:italic;}

/* ── OVERLAY ── */
#ro{position:fixed;inset:0;z-index:200;background:rgba(26,17,8,.55);display:flex;align-items:center;justify-content:center;padding:24px;opacity:0;pointer-events:none;transition:opacity .25s;}
#ro.visible{opacity:1;pointer-events:all;}
#rc{background:var(--white);border-radius:var(--r);max-width:540px;width:100%;max-height:80vh;overflow-y:auto;box-shadow:0 8px 40px rgba(44,26,14,.18);-webkit-overflow-scrolling:touch;}
#rc::-webkit-scrollbar{display:none;}
.rch{padding:17px 19px 13px;border-bottom:1px solid var(--creamd);display:flex;justify-content:space-between;align-items:flex-start;}
.rcd{font-family:'Playfair Display',serif;font-size:16px;font-weight:500;color:var(--esp);line-height:1.3;}
.rcc{font-size:10px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;margin-top:4px;}
.rcc.high{color:#3B6D11;}.rcc.medium{color:#854F0B;}.rcc.low{color:#A32D2D;}
.rclose{width:28px;height:28px;border-radius:50%;border:1.5px solid var(--creamdd);background:var(--cream);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;margin-left:10px;font-size:13px;color:var(--tmuted);}
.rcb{padding:15px 19px;}
.fi{display:flex;gap:9px;margin-bottom:11px;}
.fn{width:21px;height:21px;border-radius:50%;background:var(--esp);color:var(--cream);font-size:10px;font-weight:500;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;}
.ft{font-size:13px;font-weight:500;color:var(--tm);}
.fd{font-size:12px;color:var(--tmuted);line-height:1.55;margin-top:2px;}
.why{margin-top:13px;padding:11px 13px;background:var(--cream);border-radius:var(--rsm);}
.wl{font-size:10px;font-weight:500;text-transform:uppercase;letter-spacing:.09em;color:var(--tlight);margin-bottom:4px;}
.wt{font-size:12px;color:var(--tmuted);line-height:1.65;}
.ls{padding:34px 19px;text-align:center;}
.sp{width:28px;height:28px;border:2.5px solid var(--creamd);border-top-color:var(--esp);border-radius:50%;animation:spin .75s linear infinite;margin:0 auto 11px;}
@keyframes spin{to{transform:rotate(360deg);}}
.lt{font-size:13px;color:var(--tmuted);}
.eb{padding:15px 19px;font-size:13px;color:#A32D2D;}
        `}} />
      </head>
      <body>
        <div id="app">
          <div id="topbar">
            <div>
              <div className="brand-name">Sola</div>
              <div className="brand-sub">Barista Tools</div>
            </div>
            <div className="topbar-right">
              <button className="nav-pill active" id="nav-taste" onClick={() => window.showScreen('taste')}>Tasting Guide</button>
              <div className="nav-div"></div>
              <button className="nav-pill" id="nav-grind" onClick={() => window.showScreen('grind')}>Grind Settings</button>
            </div>
          </div>

          {/* TASTING */}
          <div className="screen active" id="screen-taste">
            <div id="cp">
              <div id="ct">Flavor map <span id="csub">Tap flavors to locate your brew on the compass</span></div>
              <div id="cw">
                <canvas id="cc"></canvas>
                <div className="cdot" id="cdot"></div>
              </div>
            </div>
            <div id="tp">
              <div id="zt">
                <div className="ztab active" data-zone="all" onClick={() => window.fz('all')}>All</div>
                <div className="ztab" data-zone="sweet" onClick={() => window.fz('sweet')}>Sweet</div>
                <div className="ztab" data-zone="sour" onClick={() => window.fz('sour')}>Sour</div>
                <div className="ztab" data-zone="bitter" onClick={() => window.fz('bitter')}>Bitter</div>
                <div className="ztab" data-zone="body" onClick={() => window.fz('body')}>Body</div>
                <div className="ztab" data-zone="finish" onClick={() => window.fz('finish')}>Finish</div>
              </div>
              <div id="cs"></div>
              <div id="bb">
                <div className="crow">
                  <div className="cf" style={{flex:'0 0 106px'}}>
                    <label>Method</label>
                    <select id="bm" onChange={() => window.omc()}>
                      <option value="espresso">House Espresso</option>
                      <option value="single_origin">Single Origin Esp.</option>
                      <option value="pourover">Pour Over</option>
                      <option value="batch">Batch Brew</option>
                      <option value="decaf">Decaf Espresso</option>
                    </select>
                  </div>
                  <div className="cf" style={{flex:'0 0 80px'}}>
                    <label>Time (sec)</label>
                    <input type="number" id="bt" placeholder="e.g. 29" min="5" max="360" inputMode="numeric" />
                  </div>
                  <div className="cf">
                    <label>Observation</label>
                    <select id="obs">
                      <option value="">— none —</option>
                      <option>Shot ran fast / channeling</option>
                      <option>Shot ran slow / choked</option>
                      <option>First shots of the day</option>
                      <option>Brew drained too fast</option>
                      <option>Brew drained too slow</option>
                      <option>Inconsistent cup to cup</option>
                      <option>Old beans / stale</option>
                    </select>
                  </div>
                </div>
                <div className="crow">
                  <div className="cf">
                    <label>Extra notes</label>
                    <textarea id="en" placeholder="Any other details…"></textarea>
                  </div>
                </div>
                <div className="ar">
                  <div className="ss" id="ss">Nothing selected</div>
                  <button className="clr-btn" onClick={() => window.clr()}>Clear</button>
                  <button className="dx-btn" id="dxb" onClick={() => window.dx()}>Diagnose &amp; fix →</button>
                </div>
              </div>
            </div>
          </div>

          {/* GRIND */}
          <div className="screen" id="screen-grind">
            <div className="gc">
              <div className="gh">
                <h2>Grind settings</h2>
                <p>Current dial positions — update after each adjustment so the next barista starts in the right place.</p>
              </div>
              <div className="gg">
                {['anfim','e65s','ek43','spare'].map(id => (
                  <div className="gcard" key={id} id={'card-'+id}>
                    <div className="gcardh">
                      <div className="gname" id={id+'-gname'}></div>
                      <div className="guse" id={id+'-guse'}></div>
                    </div>
                    <div className="gcur">
                      <div className="curl">Current setting</div>
                      <div className="curn" id={id+'-num'}>—</div>
                      <div className="curm" id={id+'-meta'}>No entry yet</div>
                      <button className="upd-btn" onClick={() => window.tf(id)}>Update setting</button>
                    </div>
                    <div className="uf" id={'form-'+id}>
                      <div className="crow">
                        <div className="ff" style={{flex:'0 0 90px'}}>
                          <label>Dial</label>
                          <input type="text" id={id+'-dial'} placeholder="e.g. 6.2" inputMode="decimal" />
                        </div>
                        <div className="ff">
                          <label>Brew time</label>
                          <input type="text" id={id+'-time'} placeholder="e.g. 29s" />
                        </div>
                      </div>
                      <div className="fa">
                        <button className="sv-btn" onClick={() => window.sg(id)}>Save</button>
                        <button className="cx-btn" onClick={() => window.tf(id)}>Cancel</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <div className="htitle">Change log</div>
                <table className="htable">
                  <thead><tr><th>Time</th><th>Grinder</th><th>Setting</th><th>Brew time</th></tr></thead>
                  <tbody id="hb"><tr><td colSpan="4" className="eh">No changes logged yet</td></tr></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div id="ro" onClick={(e) => window.cr(e)}>
          <div id="rc"></div>
        </div>

        <script dangerouslySetInnerHTML={{ __html: `
const RECIPES={
  espresso:{machine:'Linea Classic S',grinder:'Anfim Scody II',grinderId:'anfim',dose:'18.5g',yield:'40g',ratio:'1:2.16',time:'27-32 sec',ct:'esp'},
  single_origin:{machine:'Linea Classic S',grinder:'Mahlkonig E65S',grinderId:'e65s',dose:'18.5g',yield:'40g',ratio:'1:2.16',time:'27-32 sec',ct:'esp'},
  pourover:{machine:'Kalita Wave 185',grinder:'Mahlkonig E65S',grinderId:'e65s',dose:'21g',yield:'336g',ratio:'1:16',time:'3:00-3:45',ct:'fil'},
  batch:{machine:'Fetco XTS 2132',grinder:'Mahlkonig EK43',grinderId:'ek43',dose:'90g',yield:'1.5L',ratio:'1:16.7',time:'4-6 min',ct:'fil'},
  decaf:{machine:'Linea Classic S',grinder:'Mahlkonig EK43',grinderId:'ek43',dose:'18.5g',yield:'40g',ratio:'1:2.16',time:'27-32 sec',ct:'esp'},
};
const GM={anfim:{label:'Anfim Scody II',uses:'House Espresso',badge:'ba'},e65s:{label:'Mahlkonig E65S',uses:'Single Origin · Pour Over',badge:'be'},ek43:{label:'Mahlkonig EK43',uses:'Batch · Pour Over · Decaf',badge:'bk'},spare:{label:'Future Grinder',uses:'—',badge:'bs'}};
const EF=[
  {l:'Sour / sharp',z:'sour',ex:-.75,st:.0},{l:'Vinegary',z:'sour',ex:-.85,st:-.1},{l:'Salty',z:'sour',ex:-.55,st:.6},
  {l:'Harsh / astringent',z:'bitter',ex:.60,st:.5},{l:'Roasty / burnt',z:'bitter',ex:.70,st:.3},{l:'Bitter',z:'bitter',ex:.65,st:.1},{l:'Dry finish',z:'bitter',ex:.55,st:-.2},
  {l:'Sweet',z:'sweet',ex:.25,st:.2},{l:'Balanced',z:'sweet',ex:.10,st:.0},{l:'Fruity',z:'sweet',ex:.30,st:.1},{l:'Luscious',z:'sweet',ex:.20,st:.35},{l:'Plump',z:'sweet',ex:-.10,st:.55},
  {l:'Thick',z:'body',ex:.10,st:.65},{l:'Robust',z:'body',ex:-.05,st:.45},{l:'Thin / watery',z:'body',ex:-.20,st:-.65},{l:'Heavy / syrupy',z:'body',ex:.45,st:.55},{l:'Flat / dull',z:'body',ex:-.45,st:-.30},{l:'Silky / creamy',z:'body',ex:.15,st:.10},{l:'Gritty / chalky',z:'body',ex:.60,st:-.10},
  {l:'Quick / no finish',z:'finish',ex:-.55,st:-.35},{l:'Long lingering finish',z:'finish',ex:.20,st:.05},{l:'Grassy / vegetal',z:'finish',ex:-.70,st:-.15},{l:'Nutty / chocolatey',z:'finish',ex:.20,st:.20},
];
const FF=[
  {l:'Sour / sharp',z:'sour',ex:-.75,st:.0},{l:'Bright / acidic',z:'sour',ex:-.60,st:.1},{l:'Vinegary',z:'sour',ex:-.80,st:-.1},{l:'Salty',z:'sour',ex:-.50,st:.55},{l:'Vegetal / sour',z:'sour',ex:-.65,st:-.25},
  {l:'Bitter',z:'bitter',ex:.65,st:.1},{l:'Astringent / dry',z:'bitter',ex:.70,st:-.1},{l:'Harsh',z:'bitter',ex:.55,st:.55},{l:'Powdery',z:'bitter',ex:.60,st:-.35},
  {l:'Sweet / clean',z:'sweet',ex:.15,st:.10},{l:'Balanced',z:'sweet',ex:.05,st:.05},{l:'Fruity / floral',z:'sweet',ex:.25,st:.10},{l:'Luscious',z:'sweet',ex:.20,st:.35},{l:'Nuanced',z:'sweet',ex:.30,st:-.10},{l:'Aromatic',z:'sweet',ex:.25,st:-.20},{l:'Smooth',z:'sweet',ex:.10,st:.0},
  {l:'Heavy / muddy',z:'body',ex:.40,st:.55},{l:'Thin / weak',z:'body',ex:-.20,st:-.65},{l:'Flat / stale',z:'body',ex:-.40,st:-.40},{l:'Creamy / buttery',z:'body',ex:.10,st:.20},{l:'Watery / dilute',z:'body',ex:-.30,st:-.75},{l:'Robust / full',z:'body',ex:.05,st:.50},
  {l:'Clean finish',z:'finish',ex:.15,st:.0},{l:'No finish',z:'finish',ex:-.50,st:-.40},{l:'Papery / dusty',z:'finish',ex:.55,st:-.30},{l:'Grassy / vegetal',z:'finish',ex:-.65,st:-.20},{l:'Tastes old / stale',z:'finish',ex:-.45,st:-.50},
];
let sel=new Set(),zf='all';
const SK='sola_grind_v2';
function loadLog(){try{return JSON.parse(localStorage.getItem(SK)||'[]');}catch(e){return[];}}
function saveLog(l){try{localStorage.setItem(SK,JSON.stringify(l));}catch(e){}}
function cm(){return document.getElementById('bm').value;}
function rec(){return RECIPES[cm()];}
function flavs(){return rec().ct==='esp'?EF:FF;}

// init grinder card names — spare card styled muted
Object.keys(GM).forEach(id=>{
  document.getElementById(id+'-gname').textContent=GM[id].label;
  document.getElementById(id+'-guse').textContent=GM[id].uses;
  if(id==='spare'){
    document.getElementById(id+'-gname').style.color='var(--tlight)';
    document.getElementById('card-'+id).style.opacity='0.6';
  }
});

window.showScreen=function(s){
  document.querySelectorAll('.screen').forEach(el=>el.classList.toggle('active',el.id==='screen-'+s));
  document.querySelectorAll('.nav-pill').forEach(el=>el.classList.toggle('active',el.id==='nav-'+s));
  if(s==='grind')renderGrind();
};

// ── canvas ──
const cv=document.getElementById('cc'),ctx=cv.getContext('2d');
let cW=0,cH=0,cpt=null;
function rsz(){
  const w=document.getElementById('cw');
  cW=w.clientWidth;cH=w.clientHeight;
  cv.width=cW*devicePixelRatio;cv.height=cH*devicePixelRatio;
  cv.style.width=cW+'px';cv.style.height=cH+'px';
  ctx.setTransform(1,0,0,1,0,0);ctx.scale(devicePixelRatio,devicePixelRatio);
  dc();
}
function lp(a,b,t){return a+(b-a)*t;}
function lc(c1,c2,t){return 'rgba('+Math.round(lp(c1[0],c2[0],t))+','+Math.round(lp(c1[1],c2[1],t))+','+Math.round(lp(c1[2],c2[2],t))+','+(c1[3]!==undefined?lp(c1[3],c2[3],t):1)+')';}
function arw(x1,y1,x2,y2){
  ctx.strokeStyle='#1A1108';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  const a=Math.atan2(y2-y1,x2-x1),h=8;
  ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4));ctx.lineTo(x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4));ctx.closePath();ctx.fillStyle='#1A1108';ctx.fill();
}
function drawEsp(){
  const p=26,W=cW-p*2,H=cH-p*2,ox=p,oy=p,sk=W*.24;
  const BL=[ox,oy+H],BR=[ox+W-sk,oy+H],TR=[ox+W,oy],TL=[ox+sk,oy];
  function cp(nx,ny){
    const b=[BL[0]+(BR[0]-BL[0])*nx,BL[1]+(BR[1]-BL[1])*nx];
    const t=[TL[0]+(TR[0]-TL[0])*nx,TL[1]+(TR[1]-TL[1])*nx];
    return[b[0]+(t[0]-b[0])*ny,b[1]+(t[1]-b[1])*ny];
  }
  const s=55;
  for(let i=0;i<s;i++){for(let j=0;j<s;j++){
    const nx=j/s,ny=i/s,nx1=(j+1)/s,ny1=(i+1)/s;
    const p00=cp(nx,ny),p10=cp(nx1,ny),p01=cp(nx,ny1),p11=cp(nx1,ny1);
    const y=[232,212,77,.30],g=[107,191,106,.26],r=[224,112,96,.30];
    const col=lc(lc(g,r,nx),lc(y,g,nx),ny);
    ctx.fillStyle=col;
    ctx.beginPath();ctx.moveTo(p00[0],p00[1]);ctx.lineTo(p10[0],p10[1]);ctx.lineTo(p11[0],p11[1]);ctx.lineTo(p01[0],p01[1]);ctx.closePath();ctx.fill();
  }}
  ctx.strokeStyle='rgba(139,107,74,.45)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(...BL);ctx.lineTo(...BR);ctx.lineTo(...TR);ctx.lineTo(...TL);ctx.closePath();ctx.stroke();
  arw(ox-14,oy+H*.7,ox-14,oy+H*.2);
  arw(ox+W*.1,oy+H+14,ox+W*.65,oy+H+14);
  ctx.font='500 10px DM Sans';ctx.fillStyle='#1A1108';
  ctx.save();ctx.translate(ox-22,oy+H*.45);ctx.rotate(-Math.PI/2);ctx.textAlign='center';ctx.fillText('Strength',0,0);ctx.restore();
  ctx.textAlign='center';ctx.fillText('Extraction',ox+W*.38,oy+H+24);
  ctx.font='500 9px DM Sans';ctx.fillStyle='#1A1108';ctx.textAlign='center';
  arw(TL[0]-4,TL[1]-4,TL[0]-18,TL[1]-16);ctx.fillText('Decrease Yield',TL[0]-24,TL[1]-22);
  arw(TR[0]+4,TR[1]-4,TR[0]+18,TR[1]-16);ctx.fillText('Extract More',TR[0]+28,TR[1]-20);
  arw(BR[0]+4,BR[1]+4,BR[0]+18,BR[1]+16);ctx.fillText('Increase Yield',BR[0]+24,BR[1]+26);
  arw(BL[0]-4,BL[1]+4,BL[0]-18,BL[1]+16);ctx.fillText('Extract Less',BL[0]-24,BL[1]+26);
  const lbs=[
    ['Overwhelming',.16,.88],['Salty',.20,.80],['Sour',.24,.72],['Strong',.30,.65],
    ['Robust',.36,.70],['Plump',.34,.58],['Thick',.50,.84],
    ['Transparent',.44,.63],['Sweet',.52,.70],['Balanced',.44,.52],
    ['Luscious',.58,.63],['Rich',.52,.58],['Fruity',.62,.55],
    ['Tasty',.44,.43],['Ripe',.38,.48],['Creamy',.60,.47],
    ['Nuanced',.66,.40],['Substantial',.28,.52],
    ['Light',.42,.32],['Bland',.32,.24],['Thin',.40,.22],
    ['Bitter',.62,.20],['Dry',.55,.14],['Powdery',.52,.06],
    ['Fluffy',.68,.32],['Empty',.80,.12],['Watery',.44,-.02],
  ];
  ctx.font='400 8.5px DM Sans';ctx.textAlign='center';ctx.fillStyle='#1A1108';
  lbs.forEach(([t,nx,ny])=>{const pt=cp(nx,ny);if(pt[1]<oy-4||pt[1]>oy+H+4)return;ctx.fillText(t,pt[0],pt[1]);});
  return cp;
}
function drawFil(){
  const r=Math.min(cW,cH)*.34,cx=cW/2-10,cy=cH/2+6;
  const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
  g.addColorStop(0,'rgba(107,191,106,.28)');g.addColorStop(.6,'rgba(107,191,106,.12)');g.addColorStop(1,'rgba(107,191,106,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(90,173,89,.3)';ctx.lineWidth=1;ctx.stroke();
  ctx.strokeStyle='rgba(44,26,14,.08)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,r*1.55,0,Math.PI*2);ctx.stroke();
  ctx.font='500 10px DM Sans';ctx.fillStyle='#1A1108';
  ctx.textAlign='center';ctx.fillText('Strong',cx,cy-r*1.55-8);ctx.fillText('Weak',cx,cy+r*1.55+18);
  ctx.textAlign='right';ctx.fillText('Under-extracted',cx-r*1.55-4,cy+4);
  ctx.textAlign='left';ctx.fillText('Over-extracted',cx+r*1.55+6,cy+4);
  const d=r*1.45,dd=d*.72;
  arw(cx,cy,cx,cy-d);arw(cx,cy,cx,cy+d);arw(cx,cy,cx-d,cy);arw(cx,cy,cx+d,cy);
  arw(cx,cy,cx-dd,cy-dd);arw(cx,cy,cx+dd,cy-dd);arw(cx,cy,cx-dd,cy+dd);arw(cx,cy,cx+dd,cy+dd);
  const il=[
    ['Big',cx-20,cy-r*.72],['Hefty',cx+20,cy-r*.68],['Strong',cx-35,cy-r*.55],['Thick',cx+10,cy-r*.58],
    ['Heavy',cx-40,cy-r*.35],['Robust',cx-15,cy-r*.38],['Luscious',cx+30,cy-r*.28],['Rich',cx+50,cy-r*.15],
    ['Substantial',cx-60,cy-r*.15],['Plump',cx-50,cy+r*.02],['Mouth-filling',cx-30,cy+r*.12],['Fruity',cx+45,cy+r*.08],
    ['Sweet',cx+65,cy+r*.22],['Balanced',cx-20,cy+r*.22],['Smooth',cx-50,cy+r*.32],['Nuanced',cx-45,cy+r*.5],
    ['Tasty',cx+5,cy+r*.35],['Pleasing',cx+40,cy+r*.35],['Creamy',cx-15,cy+r*.52],['Aromatic',cx+25,cy+r*.52],
    ['Buttery',cx-60,cy+r*.18],['Sticky',cx-30,cy-r*.62],['Soft',cx-55,cy+r*.42],['Gentle',cx-10,cy+r*.62],
    ['Transparent',cx-50,cy+r*.65],['Thin',cx+10,cy+r*.68],['Delicate',cx+40,cy+r*.75],['Tea-like',cx-35,cy+r*.82],
    ['Slender',cx-10,cy+r*.88],['Muted',cx+20,cy+r*.90],['Faint',cx-20,cy+r],['Scrawny',cx+32,cy+r*.97],
  ];
  const ol=[
    ['Soupy',cx-55,cy-r-46],['Bulky',cx-25,cy-r-42],['Harsh',cx+15,cy-r-46],['Overwhelming',cx+45,cy-r-38],
    ['Beefy',cx-r-34,cy-53],['Intense',cx+r+16,cy-43],['Dull',cx-r-42,cy-8],['Dry',cx+r+18,cy-8],
    ['Quick Finish',cx-r-48,cy+28],['Bitter',cx+r+14,cy+28],['Salty',cx-r-33,cy+63],
    ['Sour',cx-r*.8,cy+r*.55],['Vegetal',cx-r*.85,cy+r*.7],['Nutty',cx-r*.7,cy+r*.85],['Bland',cx-r*.5,cy+r*.9],
    ['Underwhelming',cx-r*.2,cy+r+30],['Insipid',cx-r*.3,cy+r+44],['Watery',cx-r*.5,cy+r+56],
    ['Powdery',cx+r*.5,cy+r*.4],['Empty',cx+r*.7,cy+r*.55],['Dusty',cx+r*.55,cy+r+20],['Astringent',cx+r*.65,cy+r+36],
  ];
  ctx.font='400 8px DM Sans';ctx.fillStyle='#1A1108';
  il.forEach(([t,x,y])=>{ctx.textAlign='center';ctx.fillText(t,x,y);});
  ol.forEach(([t,x,y])=>{ctx.textAlign='center';ctx.fillStyle='rgba(26,17,8,.4)';ctx.fillText(t,x,y);});
  return function(ex,st){return[cx+ex*r*1.4,cy-st*r*1.4];};
}
function dc(){
  ctx.clearRect(0,0,cW,cH);
  cpt=rec().ct==='esp'?drawEsp():drawFil();
  ucd();
}
function ucd(){
  const dot=document.getElementById('cdot');
  if(!cpt||sel.size===0){dot.style.display='none';return;}
  const fl=flavs();let sx=0,sy=0,n=0;
  fl.forEach(f=>{if(sel.has(f.l)){sx+=f.ex;sy+=f.st;n++;}});
  if(!n){dot.style.display='none';return;}
  const ax=sx/n,ay=sy/n;
  let px,py;
  if(rec().ct==='esp'){const nx=(ax+1)/2,ny=(ay+1)/2,pt=cpt(nx,ny);px=pt[0];py=pt[1];}
  else{const pt=cpt(ax,ay);px=pt[0];py=pt[1];}
  dot.style.display='block';dot.style.left=px+'px';dot.style.top=py+'px';
}

window.omc=function(){
  sel.clear();
  const r=rec();
  document.getElementById('csub').textContent=r.ct==='esp'?'Espresso Compass — tap flavors to locate your shot':'Brewed Coffee Compass — tap flavors to locate your brew';
  rc2();us();dc();
};
window.fz=function(z){
  zf=z;
  document.querySelectorAll('.ztab').forEach(t=>t.classList.toggle('active',t.dataset.zone===z));
  rc2();
};
function rc2(){
  const fl=flavs();
  const zones=z=>z==='all'?['sweet','sour','bitter','body','finish']:[z];
  const zn={sweet:'Sweet / balanced',sour:'Sour / acidic',bitter:'Bitter / harsh',body:'Body & texture',finish:'Finish & aroma'};
  let h='';
  zones(zf).forEach(zone=>{
    const items=fl.filter(f=>f.z===zone);if(!items.length)return;
    if(zf==='all')h+='<div class="zsl">'+zn[zone]+'</div>';
    h+='<div class="chips">';
    items.forEach(f=>{const s=sel.has(f.l);h+='<div class="chip'+(s?' sel-'+f.z:'')+'" onclick="tc(\''+f.l.replace(/'/g,"\\'")+'\',\''+f.z+'\')">'+f.l+'</div>';});
    h+='</div>';
    if(zf==='all')h+='<div style="height:4px"></div>';
  });
  document.getElementById('cs').innerHTML=h;
}
function tc(l,z){if(sel.has(l))sel.delete(l);else sel.add(l);rc2();us();ucd();}
function us(){const n=sel.size;document.getElementById('ss').textContent=n===0?'Nothing selected':n+' descriptor'+(n>1?'s':'')+' selected';}
window.clr=function(){
  sel.clear();
  document.getElementById('bt').value='';document.getElementById('obs').value='';document.getElementById('en').value='';
  rc2();us();ucd();document.getElementById('ro').classList.remove('visible');
};

// ── GRIND ──
function renderGrind(){
  const log=loadLog();
  ['anfim','e65s','ek43','spare'].forEach(id=>{
    const entries=log.filter(e=>e.grinder===id);
    const latest=entries[entries.length-1];
    document.getElementById(id+'-num').textContent=latest?latest.dial:'—';
    document.getElementById(id+'-meta').textContent=latest?(latest.tb&&latest.tb!=='—'?latest.tb+' · ':'')+latest.ts:'No entry yet';
  });
  const tbody=document.getElementById('hb');
  const recent=[...log].reverse().slice(0,40);
  if(!recent.length){tbody.innerHTML='<tr><td colspan="4" class="eh">No changes logged yet</td></tr>';return;}
  tbody.innerHTML=recent.map(e=>'<tr><td>'+e.ts+'</td><td><span class="gbadge '+GM[e.grinder].badge+'">'+GM[e.grinder].label+'</span></td><td>'+e.dial+'</td><td>'+(e.tb||'—')+'</td></tr>').join('');
}
window.tf=function(id){
  const f=document.getElementById('form-'+id),open=f.classList.contains('open');
  ['anfim','e65s','ek43','spare'].forEach(g=>document.getElementById('form-'+g).classList.remove('open'));
  if(!open)f.classList.add('open');
};
window.sg=function(id){
  const dial=document.getElementById(id+'-dial').value.trim();
  const tb=document.getElementById(id+'-time').value.trim();
  if(!dial){alert('Enter a dial setting.');return;}
  const now=new Date();
  const ts=now.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' '+now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  const log=loadLog();
  log.push({grinder:id,dial,tb:tb||'—',ts});
  saveLog(log);
  document.getElementById(id+'-dial').value='';document.getElementById(id+'-time').value='';
  document.getElementById('form-'+id).classList.remove('open');
  renderGrind();
};

// ── DIAGNOSE ──
window.dx=async function(){
  const fvs=Array.from(sel);
  const notes=document.getElementById('en').value.trim();
  const time=document.getElementById('bt').value;
  const obs=document.getElementById('obs').value;
  if(!fvs.length&&!notes){alert('Select at least one flavor descriptor.');return;}
  const btn=document.getElementById('dxb');btn.disabled=true;
  const card=document.getElementById('rc');
  card.innerHTML='<div class="ls"><div class="sp"></div><p class="lt">Analyzing your tasting notes…</p></div>';
  document.getElementById('ro').classList.add('visible');
  const r=rec();
  const mn={espresso:'house espresso',single_origin:'single origin espresso',pourover:'pour over (Kalita Wave 185)',batch:'batch brew (Fetco XTS 2132)',decaf:'decaf espresso'};
  const log=loadLog();
  const ge=log.filter(e=>e.grinder===r.grinderId);
  const lg=ge.length?ge[ge.length-1]:null;
  const gctx=lg?'\\nCurrent grind on '+r.grinder+': dial '+lg.dial+(lg.tb&&lg.tb!=='—'?', brew time '+lg.tb:'')+' (logged '+lg.ts+')':'';
  const prompt='You are a specialty coffee expert helping baristas at Sola Coffee diagnose their '+mn[cm()]+'.\\n\\nSola recipe:\\n- Machine: '+r.machine+'\\n- Grinder: '+r.grinder+'\\n- Dose: '+r.dose+' | Yield: '+r.yield+' | Ratio: '+r.ratio+'\\n- Target brew time: '+r.time+(time?'\\n- Actual brew time: '+time+' seconds':'')+(obs?'\\n- Observed: '+obs:'')+gctx+'\\n\\nFlavor descriptors: '+fvs.join(', ')+(notes?'\\nNotes: '+notes:'')+'\\n\\nDiagnose this cup and tell the barista exactly how to fix it. Reference the current grind setting dial position in your fix if relevant.\\n\\nRespond ONLY with valid JSON (no markdown):\\n{"diagnosis":"Single sentence","confidence":"high|medium|low","fixes":[{"action":"4-6 word title","detail":"Specific instruction referencing Sola equipment, numbers, current dial"}],"why":"2-3 sentences of extraction science."}\\nProvide 2-4 fixes.';
  try{
    const resp=await fetch('/api/diagnose',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})});
    const data=await resp.json();
    const raw=(data.content?.find(b=>b.type==='text')?.text||'').replace(/\`\`\`json|\`\`\`/g,'').trim();
    const p=JSON.parse(raw);
    const cl={high:'High confidence',medium:'Medium confidence',low:'Low confidence — try one fix at a time'};
    const fh=p.fixes.map((f,i)=>'<div class="fi"><div class="fn">'+(i+1)+'</div><div><div class="ft">'+f.action+'</div><div class="fd">'+f.detail+'</div></div></div>').join('');
    card.innerHTML='<div class="rch"><div><div class="rcd">'+p.diagnosis+'</div><div class="rcc '+p.confidence+'">'+cl[p.confidence]+'</div></div><div class="rclose" onclick="window.cr()">✕</div></div><div class="rcb">'+fh+'<div class="why"><div class="wl">Why this happens</div><div class="wt">'+p.why+'</div></div></div>';
  }catch(e){card.innerHTML='<div class="eb">Something went wrong. Please try again.</div>';}
  btn.disabled=false;
};
window.cr=function(e){if(!e||e.target===document.getElementById('ro'))document.getElementById('ro').classList.remove('visible');};

window.addEventListener('resize',rsz);
rsz();rc2();us();
        `}} />
      </body>
    </html>
  );
}
