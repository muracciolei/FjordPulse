(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={no:{htmlLang:`nb`,locale:`nb-NO`,ogLocale:`nb_NO`},en:{htmlLang:`en`,locale:`en-GB`,ogLocale:`en_GB`}},t={no:{brand:{sub:`C++ / Norsk ingeniørkunst`},meta:{title:`FjordPulse — C++ og norsk ingeniørkunst`,description:`Et interaktivt dypdykk i C++, norsk ingeniørkunst og kraftbalansen som holder Norge oppe. Kjør den lokale C++-kjernen i nettleseren. Fungerer offline.`},nav:{skip:`Hopp til innhold`,homeAria:`FjordPulse – til toppen`,mainAria:`Hovedmeny`,simulator:`Simulator`,notes:`Feltnotater`,code:`Koden`,linkedin:`LinkedIn`,install:`Installer`,installLong:`Installer app`,installed:`Installert`,switchLangAria:`Bytt språk`},hero:{kicker:`Norsk ingeniørkunst · C++20 · 60°N`,titleHtml:`Kraften<br>ligger i<br><em>detaljene.</em>`,lede:`Et interaktivt dypdykk i møtet mellom C++, norsk ingeniørkunst og kraften som holder Norge oppe. Dra i spakene. Kjernen er ekte C++, kompilert til WebAssembly og kjører helt lokalt – også uten nett.`,ctaPrimary:`Utforsk simulatoren`,ctaSecondary:`Hent LinkedIn-innlegg`,meta1:`C++20 → WASM`,meta2:`NO / EN`,meta3:`Offline-først`,scroll:`Rull for å utforske`,sceneAlt:`Animert illustrasjon av en norsk fjord med nordlys, vindturbiner, vannkraftverk og snø som endrer seg med kraftbalansen.`,console:{title:`Live kraftbalanse`,local:`Kjører lokalt`,frequency:`Nettfrekvens`,target:`Mål: 50,00 Hz`,gaugeAria:`Frekvensmåler fra 49,0 til 50,2 hertz`,error:`Kunne ikke laste C++-kjernen.`,status:{balanced:`I balanse`,tight:`Stramt`,strained:`Anstrengt`},bars:{hydro:`Vannkraft`,wind:`Vindkraft`,import:`Import`,export:`Eksport`,reserve:`Reserve`},stats:{demand:`Behov`,reserve:`Reserve`,co2:`CO₂`},sliders:{temp:`Kuldebølge`,wind:`Vind`,inflow:`Vannmagasin`},presetsLabel:`Hurtigscenario`,presets:{normal:`Normalvinter`,cold:`Kuldebølge`,storm:`Storm`,spring:`Vårløsning`},presetAria:`Velg scenario`,note:`Pedagogisk modell – ikke driftstall for det norske nettet.`}},ticker:[`C++20`,`WebAssembly`,`Norsk ingeniørkunst`,`Offline-først`,`Norsk / English`,`60°N`],notes:{eyebrow:`Feltnotater`,titleHtml:`Tre steder der koden<br>møter <em>naturen.</em>`,lede:`Norsk ingeniørkunst vokser ikke i et vakuum. Den står i fjæra, i fjellet og under vann – der marginene er små og været bestemmer dagsordenen. Tre feltnotater om håndverket, og hvor C++ kommer inn.`,imageTag:`Illustrasjon`,cards:[{num:`01`,tag:`Vannkraft`,title:`Batteriet i fjellet`,body:`Nesten ni av ti kilowattimer i Norge kommer fra vannkraft. Når vinden løyer og kulda biter, må vannet svare på sekunder. Det gjør kraftbalansen til et sanntidsproblem: mindre feil, raskere beregninger, tryggere marginer.`,image:`./images/hydropower.webp`,alt:`Vannkraftverk innerst i en smal, tåkefylt fjord`,factValue:`~90 %`,factLabel:`av norsk strømproduksjon`,code:`constexpr double kHydroCapGW = 27.5;`},{num:`02`,tag:`Fjordkryssing`,title:`Veien over dypet`,body:`E39 binder kysten sammen over om lag 1 100 kilometer, men fjordene står i veien. Hver kryssing er en kamp mot dybde, vind, salt og tidevann. Bak tegningene ligger simuleringer som må være raske, forutsigbare og ærlige om usikkerhet.`,image:`./images/fjord-crossing.webp`,alt:`Moderne bro over en dyp fjord mellom bratte fjell`,factValue:`1 100 km`,factLabel:`E39 langs norskekysten`,code:`constexpr double kInterconnectGW = 3.0;`},{num:`03`,tag:`Hav og dyphav`,title:`Kontroll i mørket`,body:`Under overflaten jobber sensorer, roboter og styringssystemer døgnet rundt. Sognefjorden alene går 1 308 meter ned. I kaldt, salt vann må koden tåle avbrudd, forsinkelser og små feil – og likevel holde kursen.`,image:`./images/the-deep.webp`,alt:`Undervannsrobot under en forskningsbåt i en snøkledd fjord`,factValue:`1 308 m`,factLabel:`Sognefjordens største dyp`,code:`clamp(margin * 0.9, -1.2, 0.0)`}],source:`Kilder: NVE, Statens vegvesen, Store norske leksikon.`,principle:{kicker:`Arbeidsprinsipp`,quote:`Rask kode er ikke nok. Den må være til å stole på <em>når det blåser som verst.</em>`,by:`FjordPulse — designprinsipp`,codeCaption:`Koden må vite når nok er nok.`}},code:{eyebrow:`Under panseret`,titleHtml:`Ekte C++.<br>Kompilert for <em>nettleseren.</em>`,lede:`Simuleringen er ingen kulisse. <code>grid_core.cpp</code> er en frittstående C++20-kjerne på under 2 kB kompilert til WebAssembly. Ingen avhengigheter, ingen skjulte servere – den kjører på din egen maskin.`,pillars:[{title:`Freestanding C++20`,body:`Ingen biblioteker, ingen import. Bare rene beregninger og en smal C-grenseflate.`},{title:`{kb} kB med WebAssembly`,body:`Kompilert med clang++ og LTO. Laste ned, instansiere, kjør.`},{title:`Offline først`,body:`En Service Worker cacher app, fonter, bilder og selve WASM-kjernen. Etter første besøk fungerer alt uten nett.`}],pipeline:[`C++20-kilde`,`clang++ · LTO`,`WebAssembly`,`Nettleser`],benchmarkTitle:`Live benchmark i nettleseren din`,benchmarkPending:`Måler C++-kjernen …`,benchmarkError:`Kunne ikke kjøre WASM-kjernen i denne nettleseren.`,benchmarkNote:`10 000 kall til compute() direkte i WebAssembly.`,benchmarkResult:e=>`10 000 kall på ${e} ms`,annotation:`Ingen server. Ingen mock. Samme kjerne i hver nettleser.`,codeAria:`Kodevisning`,tabsLabel:`Kildefiler`,copy:`Kopier`,copied:`Kopiert`,footLeft:`$ npm run build:wasm`,footRight:`C++20 · wasm32 · 0 importer`},studio:{eyebrow:`Publiser`,titleHtml:`Klart for <em>LinkedIn.</em>`,lede:`Velg en vinkel og språket i innlegget. Rediger teksten fritt. Last ned det grafiske kortet, og åpne LinkedIn med teksten klar til å limes inn.`,angleTitle:`Velg vinkel`,anglesLabel:`Vinkel på innlegget`,angles:[{key:`builder`,title:`Byggerhistorien`,desc:`Hvorfor jeg bygget det – og hva jeg lærte.`},{key:`engineering`,title:`Ingeniørfaget`,desc:`Kraftbalansen, C++ og ansvaret bak tallene.`},{key:`short`,title:`Kort fortalt`,desc:`Tre avsnitt. Én tydelig invitasjon.`}],langLabel:`Språk i innlegget`,langNo:`Norsk`,langEn:`English`,howTitle:`Slik deler du`,howSteps:[`Velg vinkel og språk.`,`Rediger teksten og last ned bildet.`,`Åpne LinkedIn, lim inn og legg ved bildet.`],privacy:`Alt skjer lokalt i nettleseren din. Teksten og bildet forlater aldri enheten før du selv deler.`,preview:{name:`FjordPulse`,subtitle:`Norsk ingeniørkunst · C++ · WebAssembly`,now:`Nå`,textAria:`Tekst til LinkedIn-innlegget. Kan redigeres.`,visualAlt:`Grafisk kort til LinkedIn-innlegget med tittelen Kraften ligger i detaljene.`,attachment:`Vedlegg · 1080 × 1350 PNG`,download:`Last ned bildet`,charUnit:`tegn`,copy:`Kopier teksten`,open:`Åpne LinkedIn`,hint:`Teksten kopieres automatisk når du åpner LinkedIn. Lim den inn i innlegget og legg ved bildet.`}},footer:{ctaHtml:`Laget i Norge.<br>Skrevet i <em>C++.</em><br>Kjører i nettleseren.`,ctaText:`Installer FjordPulse og ta med deg kraftbalansen offline. Ingen konto, ingen sporing, ingen server.`,install:`Installer appen`,top:`Til toppen`,blurb:`Et åpent eksperiment i skjæringspunktet mellom C++, norsk ingeniørkunst og offline-først nett.`,exploreTitle:`Utforsk`,aboutTitle:`Om`,aboutLinks:[`C++20 + WebAssembly`,`Norsk / English`,`Fungerer offline`],sourceNote:`Modell og innhold er pedagogisk illustrasjon.`,statusReady:`Offline-klar`,statusOffline:`Offline – alt kjører lokalt`,copyright:`© 2026 FjordPulse · 60°N`},install:{title:`Installer FjordPulse`,close:`Lukk`,intro:`Nettleseren tilbyr ikke automatisk installasjon akkurat nå. Slik gjør du det manuelt:`,steps:[`Chrome eller Edge på datamaskin: velg installasjonsikonet i adressefeltet, eller menyen ⋮ → Installer FjordPulse.`,`Android: menyen ⋮ → Legg til på startskjermen.`,`iPhone eller iPad (Safari): Del → Legg til på Hjem-skjerm.`],note:`Etterpå åpnes FjordPulse som en egen app – også uten nett.`},toasts:{copied:`Teksten er kopiert.`,copyFailed:`Kunne ikke kopiere automatisk. Merk teksten og kopier manuelt.`,downloaded:`Bildet er lastet ned som PNG.`,linkedinOpened:`LinkedIn åpnes i en ny fane. Teksten er kopiert.`,linkedinNoCopy:`LinkedIn åpnes. Kopier teksten manuelt om den ikke ligger på utklippstavlen.`,installed:`FjordPulse er installert.`,offlineReady:`Klar for offline bruk.`,codeCopied:`Koden er kopiert.`}},en:{brand:{sub:`C++ / Norwegian engineering`},meta:{title:`FjordPulse — C++ and Norwegian engineering`,description:`An interactive look at C++, Norwegian engineering and the power balance that keeps Norway running. Run the local C++ core in your browser. Works offline.`},nav:{skip:`Skip to content`,homeAria:`FjordPulse – back to top`,mainAria:`Main menu`,simulator:`Simulator`,notes:`Field notes`,code:`The code`,linkedin:`LinkedIn`,install:`Install`,installLong:`Install app`,installed:`Installed`,switchLangAria:`Switch language`},hero:{kicker:`Norwegian engineering · C++20 · 60°N`,titleHtml:`The power<br>is in the<br><em>details.</em>`,lede:`An interactive look at where C++, Norwegian engineering and the power that keeps Norway running meet. Move the controls. The core is real C++, compiled to WebAssembly and running fully on your device – even offline.`,ctaPrimary:`Explore the simulator`,ctaSecondary:`Get the LinkedIn post`,meta1:`C++20 → WASM`,meta2:`NO / EN`,meta3:`Offline-first`,scroll:`Scroll to explore`,sceneAlt:`Animated illustration of a Norwegian fjord with northern lights, wind turbines, a hydropower station and snow that respond to the power balance.`,console:{title:`Live power balance`,local:`Runs locally`,frequency:`Grid frequency`,target:`Target: 50.00 Hz`,gaugeAria:`Frequency gauge from 49.0 to 50.2 hertz`,error:`Could not load the C++ core.`,status:{balanced:`In balance`,tight:`Tight`,strained:`Strained`},bars:{hydro:`Hydropower`,wind:`Wind power`,import:`Import`,export:`Export`,reserve:`Reserve`},stats:{demand:`Demand`,reserve:`Reserve`,co2:`CO₂`},sliders:{temp:`Cold snap`,wind:`Wind`,inflow:`Reservoirs`},presetsLabel:`Quick scenario`,presets:{normal:`Normal winter`,cold:`Cold snap`,storm:`Storm`,spring:`Spring thaw`},presetAria:`Choose scenario`,note:`Educational model – not operational data for the Norwegian grid.`}},ticker:[`C++20`,`WebAssembly`,`Norwegian engineering`,`Offline-first`,`Norsk / English`,`60°N`],notes:{eyebrow:`Field notes`,titleHtml:`Three places where code<br>meets <em>nature.</em>`,lede:`Norwegian engineering does not grow in a vacuum. It stands on the shoreline, in the mountains and under water – where margins are small and the weather sets the agenda. Three field notes on the craft, and where C++ enters.`,imageTag:`Illustration`,cards:[{num:`01`,tag:`Hydropower`,title:`The battery in the mountain`,body:`Nearly nine in ten kilowatt-hours in Norway come from hydropower. When the wind drops and the cold bites, the water must answer within seconds. That turns the power balance into a real-time problem: fewer errors, faster calculations, safer margins.`,image:`./images/hydropower.webp`,alt:`Hydroelectric power station deep inside a narrow, misty fjord`,factValue:`~90%`,factLabel:`of Norwegian electricity generation`,code:`constexpr double kHydroCapGW = 27.5;`},{num:`02`,tag:`Fjord crossing`,title:`The road across the deep`,body:`The E39 ties the coast together across roughly 1,100 kilometres, but the fjords stand in the way. Every crossing is a fight against depth, wind, salt and tides. Behind the drawings sit simulations that must be fast, predictable and honest about uncertainty.`,image:`./images/fjord-crossing.webp`,alt:`Modern bridge across a deep fjord between steep mountains`,factValue:`1,100 km`,factLabel:`E39 along the Norwegian coast`,code:`constexpr double kInterconnectGW = 3.0;`},{num:`03`,tag:`Ocean engineering`,title:`Control in the dark`,body:`Below the surface, sensors, robots and control systems work around the clock. Sognefjorden alone drops 1,308 metres. In cold, salty water, code must survive interruptions, delays and small faults – and still hold its course.`,image:`./images/the-deep.webp`,alt:`Underwater robot beneath a research vessel in a snow-covered fjord`,factValue:`1,308 m`,factLabel:`greatest depth of Sognefjorden`,code:`clamp(margin * 0.9, -1.2, 0.0)`}],source:`Sources: NVE, Statens vegvesen, Store norske leksikon.`,principle:{kicker:`Working principle`,quote:`Fast code is not enough. It has to be dependable <em>when the wind is at its worst.</em>`,by:`FjordPulse — design principle`,codeCaption:`The code must know when enough is enough.`}},code:{eyebrow:`Under the hood`,titleHtml:`Real C++.<br>Compiled for <em>the browser.</em>`,lede:`The simulation is not a backdrop. <code>grid_core.cpp</code> is a freestanding C++20 core under 2 kB, compiled to WebAssembly. No dependencies, no hidden servers – it runs on your own machine.`,pillars:[{title:`Freestanding C++20`,body:`No libraries, no imports. Just pure calculations and a narrow C ABI boundary.`},{title:`{kb} kB of WebAssembly`,body:`Built with clang++ and LTO. Fetch, instantiate, run.`},{title:`Offline first`,body:`A service worker caches the app, fonts, images and the WASM core itself. After the first visit, everything works offline.`}],pipeline:[`C++20 source`,`clang++ · LTO`,`WebAssembly`,`Browser`],benchmarkTitle:`Live benchmark in your browser`,benchmarkPending:`Measuring the C++ core …`,benchmarkError:`Could not run the WASM core in this browser.`,benchmarkNote:`10,000 calls to compute(), straight in WebAssembly.`,benchmarkResult:e=>`10,000 calls in ${e} ms`,annotation:`No server. No mock. The same core in every browser.`,codeAria:`Code viewer`,tabsLabel:`Source files`,copy:`Copy`,copied:`Copied`,footLeft:`$ npm run build:wasm`,footRight:`C++20 · wasm32 · 0 imports`},studio:{eyebrow:`Publish`,titleHtml:`Ready for <em>LinkedIn.</em>`,lede:`Pick an angle and a language for the post. Edit the text freely. Download the visual card, then open LinkedIn with the text ready to paste.`,angleTitle:`Pick an angle`,anglesLabel:`Post angle`,angles:[{key:`builder`,title:`The builder story`,desc:`Why I built it – and what I learned.`},{key:`engineering`,title:`The engineering`,desc:`The power balance, C++ and the responsibility behind the numbers.`},{key:`short`,title:`Short and sharp`,desc:`Three paragraphs. One clear invitation.`}],langLabel:`Post language`,langNo:`Norsk`,langEn:`English`,howTitle:`How to share`,howSteps:[`Pick an angle and a language.`,`Edit the text and download the image.`,`Open LinkedIn, paste the text and attach the image.`],privacy:`Everything happens locally in your browser. The text and image never leave your device until you share them yourself.`,preview:{name:`FjordPulse`,subtitle:`Norwegian engineering · C++ · WebAssembly`,now:`Now`,textAria:`Text for the LinkedIn post. Editable.`,visualAlt:`Visual card for the LinkedIn post with the title The power is in the details.`,attachment:`Attachment · 1080 × 1350 PNG`,download:`Download image`,charUnit:`characters`,copy:`Copy text`,open:`Open LinkedIn`,hint:`The text is copied automatically when you open LinkedIn. Paste it into the post and attach the image.`}},footer:{ctaHtml:`Made in Norway.<br>Written in <em>C++.</em><br>Runs in the browser.`,ctaText:`Install FjordPulse and take the power balance offline. No account, no tracking, no server.`,install:`Install the app`,top:`Back to top`,blurb:`An open experiment where C++, Norwegian engineering and an offline-first web meet.`,exploreTitle:`Explore`,aboutTitle:`About`,aboutLinks:[`C++20 + WebAssembly`,`Norwegian / English`,`Works offline`],sourceNote:`Model and content are an educational illustration.`,statusReady:`Offline ready`,statusOffline:`Offline – everything runs locally`,copyright:`© 2026 FjordPulse · 60°N`},install:{title:`Install FjordPulse`,close:`Close`,intro:`This browser does not offer automatic installation right now. Here is how to do it manually:`,steps:[`Chrome or Edge on desktop: choose the install icon in the address bar, or the ⋮ menu → Install FjordPulse.`,`Android: the ⋮ menu → Add to Home screen.`,`iPhone or iPad (Safari): Share → Add to Home Screen.`],note:`FjordPulse then opens as its own app – and works offline.`},toasts:{copied:`The text has been copied.`,copyFailed:`Could not copy automatically. Select the text and copy it manually.`,downloaded:`The image has been downloaded as a PNG.`,linkedinOpened:`LinkedIn opens in a new tab. The text has been copied.`,linkedinNoCopy:`LinkedIn opens. Copy the text manually if it is not on your clipboard.`,installed:`FjordPulse has been installed.`,offlineReady:`Ready for offline use.`,codeCopied:`The code has been copied.`}}};function n(e,n){let r=t[e];for(let e of n.split(`.`))if(r&&typeof r==`object`&&e in r)r=r[e];else return n;return typeof r==`string`?r:n}var r={no:{builder:`Jeg har bygget FjordPulse: et interaktivt dypdykk i møtet mellom C++, norsk ingeniørkunst og kraften som holder Norge oppe.

En digital tvilling av kraftbalansen kjører helt i nettleseren. Ikke som en animasjon – kjernen er skrevet i C++20, kompilert til WebAssembly og regner ut behov, vind, vannkraft og frekvens mens du drar i spakene.

Alt fungerer offline. Alt er på norsk og engelsk. Og alt ligger i én installerbar PWA.

Det jeg liker best? Når modellen må håndtere kuldebølger, vindkast og en frekvens som helst skal ligge rundt 50,00 Hz. Da blir ingeniørfag ikke bare teori. Det blir ansvar.

Prøv kuldebølgen og si meg hva du ville bygget videre.

#Cpp #WebAssembly #PWA #Ingeniørkunst #Norge`,engineering:`Norge har et batteri bygget av fjell og vann. Rundt ni av ti kilowattimer kommer fra vannkraft. Når vinden løyer og kulda biter, må resten av systemet svare på sekunder.

Derfor bygget jeg FjordPulse. Den levende modellen viser hva som skjer når temperatur, vind og vannmagasin endrer seg: behovet stiger, vindkraften svinger, vannkraften holder balansen – og frekvensen avslører hvor stramt det egentlig er.

Motoren er ekte C++20 kompilert til WebAssembly. Den kjører lokalt i nettleseren, også uten nett. Ingen skjulte servere, ingen mock-tall.

For meg er dette kjernen i norsk ingeniørkunst: store naturkrefter, presise beregninger og ansvar for hver hundredels hertz.

Prøv den selv. Hva overrasker deg mest når kulda kommer?

#Cpp #WebAssembly #Vannkraft #Ingeniørfag #Norge`,short:`C++20. WebAssembly. Norsk ingeniørkunst. Én installerbar PWA.

FjordPulse er en levende modell av den norske kraftbalansen. Dra i temperatur, vind og vannmagasin – se hvordan 50,00 Hz holdes, eller hvor raskt marginen forsvinner.

Norsk og engelsk. Fungerer offline. Kjører overalt.

Prøv den og gi meg gjerne en teknisk tilbakemelding.

#Cpp #WebAssembly #PWA #Norge`},en:{builder:`I built FjordPulse: an interactive look at where C++, Norwegian engineering and the power that keeps Norway running meet.

A live digital twin of the power balance runs entirely in the browser. It is not an animation – the core is written in C++20, compiled to WebAssembly and calculates demand, wind, hydropower and grid frequency as you move the controls.

Everything works offline. Everything is in Norwegian and English. And the whole thing is one installable PWA.

What I enjoy most? When the model has to handle cold snaps, gusts and a frequency that should stay close to 50.00 Hz. Engineering stops being theory. It becomes responsibility.

Try the cold snap and tell me what you would build next.

#Cpp #WebAssembly #PWA #Engineering #Norway`,engineering:`Norway has a battery built from mountains and water. Roughly nine in ten kilowatt-hours come from hydropower. When the wind drops and the cold bites, the rest of the system has to answer within seconds.

So I built FjordPulse. The live model shows what happens when temperature, wind and reservoir levels change: demand rises, wind power swings, hydropower holds the balance – and the frequency reveals how tight things really are.

The engine is real C++20 compiled to WebAssembly. It runs locally in the browser, even offline. No hidden servers, no mock numbers.

To me, this is the core of Norwegian engineering: vast natural forces, precise calculations and responsibility for every hundredth of a hertz.

Try it yourself. What surprises you most when the cold arrives?

#Cpp #WebAssembly #Hydropower #Engineering #Norway`,short:`C++20. WebAssembly. Norwegian engineering. One installable PWA.

FjordPulse is a live model of the Norwegian power balance. Move temperature, wind and reservoir levels – see how 50.00 Hz is held, or how quickly the margin disappears.

Norwegian and English. Works offline. Runs everywhere.

Try it and send me a technical note.

#Cpp #WebAssembly #PWA #Norway`}},i=null,a=0;async function o(){let e=await fetch(`./wasm/grid_core.wasm`);if(!e.ok)throw Error(`WASM request failed with ${e.status}`);let t=await e.arrayBuffer();a=t.byteLength;let{instance:n}=await WebAssembly.instantiate(t,{});i=n.exports}function s(){return a}function c(e,t,n){if(!i)throw Error(`The C++ core is not loaded yet.`);return i.compute(e,t,n),{demandGW:i.get_result(0),windGW:i.get_result(1),hydroGW:i.get_result(2),deficitGW:i.get_result(3),surplusGW:i.get_result(4),frequencyHz:i.get_result(5),renewablePct:i.get_result(6),co2gKwh:i.get_result(7),reservePct:i.get_result(8),status:i.get_result(9),hydroCapGW:i.get_result(10),windCapGW:i.get_result(11)}}function l(e=1e4){if(!i)throw Error(`The C++ core is not loaded yet.`);let t=0,n=performance.now();for(let n=0;n<e;n+=1)i.compute(-4+n%20,3+n%17,40+n%60),t+=i.get_result(5);let r=performance.now()-n;if(!Number.isFinite(t))throw Error(`Unexpected benchmark result.`);return r}var u=Math.PI*2,d=[150,255,222],f=[255,180,100],ee=[108,208,242],te=[255,110,84],ne=[170,246,224],re=[255,166,110],p=[243,240,230],ie=[{x:.02,w:.22,h:.27},{x:.19,w:.16,h:.4},{x:.34,w:.17,h:.26},{x:.52,w:.2,h:.46},{x:.71,w:.17,h:.3},{x:.9,w:.22,h:.38}],ae=[{x:-.04,w:.24,h:.2},{x:.16,w:.17,h:.3},{x:.35,w:.14,h:.2},{x:.52,w:.19,h:.24},{x:.7,w:.2,h:.34},{x:.94,w:.24,h:.26}];function m(e,t,n){return Math.min(n,Math.max(t,e))}function h(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function g(e,t){return`rgba(${Math.round(e[0])},${Math.round(e[1])},${Math.round(e[2])},${t})`}function oe(e){return e-Math.floor(e)}function _(e){return oe(Math.sin(e*127.1+311.7)*43758.5453)}function se(e,t,n){let r=0;for(let n of t){let t=Math.abs(e-n.x)/n.w;if(t<1){let e=n.h*(1-t)**1.3;e>r&&(r=e)}}let i=Math.sin(e*37+n)*.012+Math.sin(e*91+n*2.1)*.006+Math.sin(e*17+n*.7)*.01;return Math.max(.012,r+i*Math.min(1,r*9+.25))}var v=class{canvas;ctx;ro;motion;w=0;h=0;dpr=1;time=0;last=0;raf=0;running=!1;target={temp:-4,wind:9,inflow:72,status:0};cur={...this.target};stars=[];flakes=[];constructor(e){this.canvas=e;let t=e.getContext(`2d`,{alpha:!1});if(!t)throw Error(`2D canvas is not available.`);this.ctx=t,this.motion=window.matchMedia(`(prefers-reduced-motion: reduce)`);for(let e=0;e<90;e+=1)this.stars.push({x:_(e*1.13+1),y:_(e*2.71+5)*.9,r:.45+_(e*3.3+2)*1.2,a:.25+_(e*4.4+7)*.62,phase:_(e*5.5)*u,speed:.35+_(e*6.1)*1.1});for(let e=0;e<100;e+=1)this.flakes.push({x:_(e*2.17+3),y:_(e*3.91+8),r:.7+_(e*4.7+1)*1.8,v:.02+_(e*5.3+4)*.045,drift:_(e*6.9+2),phase:_(e*7.7+9)*u,a:.35+_(e*8.1+3)*.5});this.ro=new ResizeObserver(()=>{this.resize(),this.running||(this.snap(),this.render(0))}),this.motion.addEventListener(`change`,this.onMotionChange)}onMotionChange=()=>{this.motion.matches?(this.stop(),this.snap(),this.resize(),this.render(0)):this.start()};start(){this.ro.observe(this.canvas),this.resize(),this.motion.matches?(this.snap(),this.render(0)):this.running||(this.running=!0,this.last=performance.now(),this.raf=requestAnimationFrame(this.tick))}stop(){this.running=!1,cancelAnimationFrame(this.raf)}setState(e){this.target={...this.target,...e},this.motion.matches&&(this.snap(),this.render(0))}snap(){this.cur={...this.target}}tick=e=>{if(!this.running)return;let t=m((e-this.last)/1e3,0,.05);this.last=e,this.time+=t,this.ease(t),this.render(t),this.raf=requestAnimationFrame(this.tick)};ease(e){let t=1-Math.exp(-e*4.5),n=1-Math.exp(-e*2.4);this.cur.temp+=(this.target.temp-this.cur.temp)*t,this.cur.wind+=(this.target.wind-this.cur.wind)*t,this.cur.inflow+=(this.target.inflow-this.cur.inflow)*t,this.cur.status+=(this.target.status-this.cur.status)*n}resize(){let e=this.canvas.getBoundingClientRect(),t=Math.max(1,Math.round(e.width)),n=Math.max(1,Math.round(e.height)),r=Math.min(window.devicePixelRatio||1,2);this.w=t,this.h=n,this.dpr=r;let i=Math.round(t*r),a=Math.round(n*r);(this.canvas.width!==i||this.canvas.height!==a)&&(this.canvas.width=i,this.canvas.height=a),this.ctx.setTransform(r,0,0,r,0,0)}horizon(){return Math.min(this.h*.56,this.w*.58+180)}auroraY(e,t,n){let r=this.horizon(),i=.17+t*.105,a=t%2==0?1:-1;return r*(i+(.05*Math.sin(e*(4.6+t*1.2)+n*.1*a+t*1.9)+.022*Math.sin(e*10.4-n*.075+t*2.2)))}render(e){let{ctx:t,w:n,h:r,time:i}=this;if(n<2||r<2)return;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.globalCompositeOperation=`source-over`,t.globalAlpha=1;let a=n<960,o=this.horizon(),s=m(this.cur.status/2,0,1),c=1-s,l=h(ne,re,s),v=t.createLinearGradient(0,0,0,o);v.addColorStop(0,`#03100f`),v.addColorStop(.45,g(h([9,33,34],[34,26,22],s*.55),1)),v.addColorStop(.8,g(h([20,60,63],[96,50,36],s*.75),1)),v.addColorStop(1,g(h([30,82,84],[152,74,46],s*.85),1)),t.fillStyle=v,t.fillRect(0,0,n,o+2),t.save(),t.globalCompositeOperation=`screen`;let y=h(d,f,s),b=n*.7,x=o*.36,S=Math.max(n*.42,o*.72),C=t.createRadialGradient(b,x,0,b,x,S);C.addColorStop(0,g(y,.28)),C.addColorStop(.5,g(y,.1)),C.addColorStop(1,g(y,0)),t.fillStyle=C,t.fillRect(0,0,n,o+16),t.restore();for(let e of this.stars){let r=e.y*o;if(r>o*.92)continue;let a=.55+.45*Math.sin(i*e.speed+e.phase);t.beginPath(),t.arc(e.x*n,r,e.r,0,u),t.fillStyle=g(p,e.a*a*(.65+.35*c)),t.fill()}t.save(),t.globalCompositeOperation=`screen`;for(let e=0;e<3;e+=1){let r=e===1?h(ee,te,s):h(d,f,s),a=[168,104,52,16],l=[.03,.065,.105,.14];for(let o=0;o<4;o+=1){t.beginPath();let s=n>900?26:18;for(let r=-60;r<=n+60;r+=s){let a=r/n,s=o===3?Math.sin(a*21+i*.22+e*1.4)*(4+2*e):0,c=this.auroraY(a,e,i)+s;r===-60?t.moveTo(r,c):t.lineTo(r,c)}t.strokeStyle=g(r,l[o]*(.72+.28*c)),t.lineWidth=a[o],t.lineJoin=`round`,t.lineCap=`round`,t.stroke()}for(let a=0;a<9;a+=1){let s=(a+.5)/9+(_(a*3.1+e*7.7)-.5)*.05,l=s*n,u=this.auroraY(s,e,i)-8,d=o*(.07+_(a*5.3+e)*.1),f=t.createLinearGradient(0,u,0,u+d);f.addColorStop(0,g(r,.17*(.55+.45*c))),f.addColorStop(1,g(r,0)),t.fillStyle=f,t.fillRect(l-2.2,u,4.4,d)}}t.restore();let w=a?n*.76:n*.575,T=o*.235,E=m(n*.028,22,44),D=t.createRadialGradient(w,T,E*.2,w,T,E*6);D.addColorStop(0,g(p,.42)),D.addColorStop(.38,g(p,.14)),D.addColorStop(1,g(p,0)),t.fillStyle=D,t.fillRect(w-E*6.5,T-E*6.5,E*13,E*13);let ce=t.createRadialGradient(w-E*.35,T-E*.35,E*.1,w+E*.2,T+E*.25,E*1.35);ce.addColorStop(0,`#fffef9`),ce.addColorStop(.55,`#f6f2e2`),ce.addColorStop(1,`#d2dcd1`),t.beginPath(),t.arc(w,T,E,0,u),t.fillStyle=ce,t.fill(),t.beginPath(),t.arc(w,T,E+1.5,0,u),t.strokeStyle=`rgba(255, 253, 242, 0.35)`,t.lineWidth=1.5,t.stroke();let le=(e,r,i,a)=>{let s=Math.max(56,Math.round(n/22));t.beginPath(),t.moveTo(-2,o+2);for(let i=0;i<=s;i+=1){let a=i/s;t.lineTo(a*n,o-se(a,e,r)*o)}t.lineTo(n+2,o+2),t.closePath(),t.fillStyle=i,t.fill(),t.beginPath();for(let i=0;i<=s;i+=1){let a=i/s,c=a*n,l=o-se(a,e,r)*o;i===0?t.moveTo(c,l):t.lineTo(c,l)}t.strokeStyle=g([214,242,234],a),t.lineWidth=1,t.stroke()};le(ie,1.3,g(h([26,76,79],[82,54,41],s*.35),1),.2),le(ae,4.1,g(h([13,45,48],[42,34,30],s*.22),1),.1);let O=t.createLinearGradient(0,o,0,r);O.addColorStop(0,g(h([32,96,98],[142,72,48],s*.75),1)),O.addColorStop(.3,g(h([13,48,50],[48,34,29],s*.55),1)),O.addColorStop(1,`#03100f`),t.fillStyle=O,t.fillRect(0,o,n,r-o);let k=t.createLinearGradient(0,o-8,0,o+30);k.addColorStop(0,g(l,0)),k.addColorStop(.35,g(l,.36)),k.addColorStop(1,g(l,0)),t.fillStyle=k,t.fillRect(0,o-8,n,38);let A=Math.min(r-o,o*.92+40);for(let e=0;e<28;e+=1){let n=e/27,r=o+7+n*n*A,a=(10+n*74)*(1+.32*Math.sin(i*1.25+e*.9)),c=Math.max(4,a*(.62+.38*Math.sin(e*2.7+i*.7))),l=Math.sin(i*.65+e*1.31)*(5+n*12);t.beginPath(),t.moveTo(w+l-c,r),t.lineTo(w+l+c,r),t.strokeStyle=g(h(p,[255,200,150],s),.24*(1-n)+.04),t.lineWidth=1.7-n,t.stroke()}for(let e=0;e<38;e+=1){let a=_(e*1.31+4),s=_(e*4.7+2),c=o+10+s*Math.max(20,r-o)*.85,u=(18+a*68)*(.45+s*.8),d=n+u,f=oe(a+i*(3+6*s)/d)*d-u;t.beginPath(),t.moveTo(f,c),t.lineTo(f+u,c),t.strokeStyle=g(l,(.07+a*.045)*(1-s*.4)),t.lineWidth=1,t.stroke()}let ue=(e,n,r,a)=>{let o=this.cur.wind<3?.12:this.cur.wind>23.5?.08:.22+this.cur.wind*.085,s=a+i*o,c=n-r,l=r*.43,d=l*.115;t.beginPath(),t.moveTo(e-2.6,n),t.lineTo(e-.9,c),t.lineTo(e+.9,c),t.lineTo(e+2.6,n),t.closePath(),t.fillStyle=`#03110f`,t.fill(),t.beginPath(),t.moveTo(e+.9,c),t.lineTo(e+2.4,n),t.strokeStyle=`rgba(190, 235, 224, 0.28)`,t.lineWidth=.8,t.stroke(),t.save(),t.translate(e,c),t.rotate(s);for(let e=0;e<3;e+=1)t.rotate(u/3),t.beginPath(),t.moveTo(-1.4,0),t.quadraticCurveTo(l*.28,-d,l,-d*.12),t.quadraticCurveTo(l*.42,d*.36,1.6,0),t.closePath(),t.fillStyle=`#041311`,t.fill(),t.strokeStyle=`rgba(170, 228, 215, 0.26)`,t.lineWidth=.7,t.stroke();t.restore(),t.beginPath(),t.arc(e,c,Math.max(2.3,r*.024),0,u),t.fillStyle=`#03110f`,t.fill();let f=.4+.6*Math.max(0,Math.sin(i*1.4+a))**8;t.save(),t.shadowColor=`rgba(255, 122, 69, 0.95)`,t.shadowBlur=8,t.fillStyle=`rgba(255, 138, 86, ${.35+.65*f})`,t.beginPath(),t.arc(e,c-4.5,1.6,0,u),t.fill(),t.restore()},j=a?[.57,.68,.79]:[.452,.505,.558],M=[.92,1.08,.84],de=[.4,2.2,4.1],N=m(o*.215,58,132),et=o-o*.035;j.forEach((e,t)=>{ue(e*n,et,N*M[t],de[t])});let P=a?n*.2:n*.4,F=o+2,I=m(o/500,.8,1.08),L=m(this.cur.inflow/100,.3,1);t.save(),t.globalCompositeOperation=`screen`;let R=t.createRadialGradient(P,F-26*I,0,P,F-26*I,96*I);R.addColorStop(0,`rgba(255, 176, 88, ${.2-s*.06})`),R.addColorStop(1,`rgba(255, 176, 88, 0)`),t.fillStyle=R,t.fillRect(P-110*I,F-130*I,220*I,200*I),t.restore();let z=150*I,B=13*I;t.fillStyle=g(h([7,24,24],[16,20,19],s*.5),1),t.fillRect(P-z/2,F-B,z,B+2*I),t.fillStyle=`rgba(215, 240, 232, 0.16)`,t.fillRect(P-z/2,F-B,z,Math.max(1,1.2*I)),t.fillStyle=`rgba(0, 0, 0, 0.22)`;for(let e=0;e<5;e+=1){let n=P-z/2+(e+1)*z/6;t.fillRect(n-I,F-B+2*I,2*I,B-2*I)}let V=48*I,H=17*I,U=P-V/2,W=F-B-H;t.fillStyle=`#071b1a`,t.fillRect(U-3*I,W-2*I,V+6*I,2*I),t.fillStyle=`#0c2624`,t.fillRect(U,W,V,H),t.fillStyle=`rgba(216, 255, 82, 0.42)`,t.fillRect(U,W,V,Math.max(1,1.4*I)),t.save(),t.shadowColor=`rgba(255, 178, 92, 0.9)`,t.shadowBlur=8*I,t.fillStyle=`rgba(255, 196, 116, 0.98)`;let G=3.2*I,tt=2.4*I,nt=P-(6*G+5*tt)/2;for(let e=0;e<6;e+=1)t.fillRect(nt+e*(G+tt),W+H*.32,G,5*I);t.restore();let rt=[-z*.36,-z*.23,z*.23,z*.36];t.save(),t.lineCap=`round`,rt.forEach((e,n)=>{let r=P+e,a=F-B*.15,o=F+(15+5*L)*I,s=(.22+.45*L)*(.8+.2*Math.sin(i*1.6+n));for(let e=0;e<3;e+=1){let c=Math.sin(i*(2.1+e*.4)+n*1.8+e*1.3)*(2.2+2.2*L)*I;t.beginPath(),t.moveTo(r+(e-1)*2.4*I,a),t.quadraticCurveTo(r+(e-1)*3.6*I+c*.4,(a+o)/2,r+(e-1)*4.2*I+c,o),t.strokeStyle=`rgba(224, 247, 240, ${s*(e===1?.95:.55)})`,t.lineWidth=(e===1?2.6:1.5)*I,t.stroke()}}),t.restore(),t.save(),t.globalCompositeOperation=`screen`,t.translate(P,F+12*I),t.scale(1,.32);let it=t.createRadialGradient(0,0,0,0,0,46*I);it.addColorStop(0,`rgba(224, 247, 240, ${.15*L})`),it.addColorStop(1,`rgba(224, 247, 240, 0)`),t.fillStyle=it,t.beginPath(),t.arc(0,0,46*I,0,u),t.fill(),t.restore(),t.save(),t.globalCompositeOperation=`screen`;for(let e=0;e<5;e+=1){let n=F+16*I+e*5*I;if(n>r)break;let a=V*.5*(1-e*.11)+Math.sin(i*1.3+e)*3*I;t.beginPath(),t.moveTo(P-a,n),t.lineTo(P+a,n),t.strokeStyle=`rgba(255, 185, 98, ${.16-e*.028})`,t.lineWidth=1.6*I,t.stroke()}t.restore();let K=this.cur.temp<=0?m((0-this.cur.temp)/16+.35,0,1):0;if(K>.02){let a=Math.round(this.flakes.length*K);for(let o=0;o<a;o+=1){let a=this.flakes[o];e>0&&(a.y+=a.v*e,a.x+=(.012+a.drift*.01+this.cur.wind*.018+Math.sin(i*1.2+a.phase)*.008)*e,a.y>1.02&&(a.y-=1.04),a.x>1.02&&(a.x-=1.04));let s=a.x*n,c=a.y*r,l=a.r*(.85+K*.45);this.cur.wind>14?(t.beginPath(),t.moveTo(s,c),t.lineTo(s-Math.min(11,this.cur.wind*.34),c-1),t.strokeStyle=g(p,a.a*.48),t.lineWidth=l,t.lineCap=`round`,t.stroke()):(t.beginPath(),t.arc(s,c,l,0,u),t.fillStyle=g(p,a.a*(.64+.36*K)),t.fill())}}let q=Math.min(150,r*.22),at=t.createLinearGradient(0,r-q,0,r);at.addColorStop(0,`rgba(3, 14, 12, 0)`),at.addColorStop(1,`rgba(3, 14, 12, 0.62)`),t.fillStyle=at,t.fillRect(0,r-q,n,q)}},y=1080,b=1350,x=Math.PI*2,S=[243,240,230],C=`#d8ff52`,w=`#8ff5d3`;function T(e,t){return`rgba(${e[0]},${e[1]},${e[2]},${t})`}function E(e,t){e.letterSpacing=t}function D(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function ce(e,t,n,r){e.save(),e.translate(t,n),e.scale(r/512,r/512);let i=e.createLinearGradient(0,0,512,512);i.addColorStop(0,`#143f38`),i.addColorStop(1,`#04110f`),e.fillStyle=i,D(e,0,0,512,512,116),e.fill();let a=e.createLinearGradient(80,0,430,0);a.addColorStop(0,w),a.addColorStop(1,C),e.strokeStyle=a,e.lineWidth=36,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(88,278),e.lineTo(168,278),e.lineTo(208,196),e.lineTo(252,336),e.lineTo(298,150),e.lineTo(338,278),e.lineTo(424,278),e.stroke(),e.strokeStyle=`#f3f0e6`,e.lineWidth=20,e.globalAlpha=.88,e.beginPath(),e.moveTo(116,390),e.bezierCurveTo(162,362,198,414,246,390),e.bezierCurveTo(294,366,334,414,398,390),e.stroke(),e.globalAlpha=1,e.fillStyle=`#ff7a45`,e.beginPath(),e.arc(412,106,14,0,x),e.fill(),e.restore()}function le(e,t){e.save(),D(e,72,712,936,452,28),e.clip();let n=e.createLinearGradient(0,712,0,1050);n.addColorStop(0,`#082422`),n.addColorStop(.55,`#164744`),n.addColorStop(1,`#4b7569`),e.fillStyle=n,e.fillRect(72,712,936,452),e.save(),e.globalCompositeOperation=`screen`;for(let t=0;t<2;t+=1){let n=t===0?`143, 245, 211`:`105, 205, 230`,r=[46,18];for(let i=0;i<2;i+=1){e.beginPath();for(let n=52;n<=1028;n+=18){let r=(n-72)/936,i=790+t*36+Math.sin(r*5.2+t*1.8)*(30+t*10)+Math.sin(r*11-t)*10;n===52?e.moveTo(n,i):e.lineTo(n,i)}e.strokeStyle=`rgba(${n}, ${i===0?.11:.14})`,e.lineWidth=r[i],e.lineCap=`round`,e.stroke()}}e.restore();let r=e.createRadialGradient(828,842,20,828,842,250);r.addColorStop(0,`rgba(216, 255, 82, 0.28)`),r.addColorStop(.45,`rgba(216, 255, 82, 0.08)`),r.addColorStop(1,`rgba(216, 255, 82, 0)`),e.fillStyle=r,e.fillRect(568,582,520,520);let i=e.createLinearGradient(0,764,0,920);i.addColorStop(0,`#f8ffdf`),i.addColorStop(1,`#cdf24a`),e.beginPath(),e.arc(828,842,78,0,x),e.fillStyle=i,e.fill(),e.beginPath(),e.moveTo(72,1048),e.lineTo(122,1014),e.lineTo(182,1028),e.lineTo(250,976),e.lineTo(322,1012),e.lineTo(386,964),e.lineTo(454,1004),e.lineTo(530,1026),e.lineTo(620,988),e.lineTo(690,1012),e.lineTo(770,970),e.lineTo(850,1002),e.lineTo(930,964),e.lineTo(1008,996),e.lineTo(1008,1052),e.lineTo(72,1052),e.closePath(),e.fillStyle=`#164344`,e.fill(),e.strokeStyle=`rgba(220, 244, 236, 0.16)`,e.lineWidth=1.5,e.stroke(),e.beginPath(),e.moveTo(72,1048),e.lineTo(150,1028),e.lineTo(232,1034),e.lineTo(318,1006),e.lineTo(402,1030),e.lineTo(488,1014),e.lineTo(580,1036),e.lineTo(672,1016),e.lineTo(760,1032),e.lineTo(850,1004),e.lineTo(922,1024),e.lineTo(1008,1012),e.lineTo(1008,1052),e.lineTo(72,1052),e.closePath(),e.fillStyle=`#0b2a2b`,e.fill();let a=e.createLinearGradient(0,1040,0,1164);a.addColorStop(0,`#17494a`),a.addColorStop(.35,`#0c2e2f`),a.addColorStop(1,`#041512`),e.fillStyle=a,e.fillRect(72,1040,936,124);let o=e.createLinearGradient(0,1030,0,1064);o.addColorStop(0,`rgba(160, 240, 216, 0)`),o.addColorStop(.45,`rgba(160, 240, 216, 0.32)`),o.addColorStop(1,`rgba(160, 240, 216, 0)`),e.fillStyle=o,e.fillRect(72,1030,936,34);for(let t=0;t<15;t+=1){let n=t/14,r=1050+n*88,i=16+n*54+Math.sin(t*2.3)*10,a=Math.sin(t*1.7)*14;e.beginPath(),e.moveTo(828+a-i,r),e.lineTo(828+a+i,r),e.strokeStyle=`rgba(216, 255, 82, ${.34*(1-n)+.05})`,e.lineWidth=3.2-n*1.6,e.lineCap=`round`,e.stroke()}for(let t=0;t<22;t+=1){let n=92+t*137.5%880,r=1054+t*53.7%84,i=26+t*29%56;e.beginPath(),e.moveTo(n,r),e.lineTo(n+i,r),e.strokeStyle=`rgba(160, 240, 216, ${.06+t%5*.018})`,e.lineWidth=2,e.stroke()}let s=(t,n,r)=>{let i=1044,a=i-n,o=n*.44,s=o*.12;e.beginPath(),e.moveTo(t-3.2,i),e.lineTo(t-1.1,a),e.lineTo(t+1.1,a),e.lineTo(t+3.2,i),e.closePath(),e.fillStyle=`#041411`,e.fill(),e.save(),e.translate(t,a),e.rotate(r);for(let t=0;t<3;t+=1)e.rotate(x/3),e.beginPath(),e.moveTo(-1.8,0),e.quadraticCurveTo(o*.3,-s,o,-s*.12),e.quadraticCurveTo(o*.44,s*.36,2,0),e.closePath(),e.fillStyle=`#041411`,e.fill(),e.strokeStyle=`rgba(170, 228, 215, 0.2)`,e.lineWidth=1,e.stroke();e.restore(),e.beginPath(),e.arc(t,a,3.4,0,x),e.fillStyle=`#041411`,e.fill()};s(552,92,-.55),s(634,116,.6),s(712,84,2.3),e.save(),e.globalCompositeOperation=`screen`;let c=e.createRadialGradient(202,1020,0,202,1020,96);c.addColorStop(0,`rgba(255, 176, 88, 0.34)`),c.addColorStop(1,`rgba(255, 176, 88, 0)`),e.fillStyle=c,e.fillRect(92,916,220,200),e.restore(),e.fillStyle=`#071c1b`,e.fillRect(134,1034,136,15),e.fillStyle=`rgba(215, 240, 232, 0.2)`,e.fillRect(134,1034,136,2),e.fillStyle=`#071c1b`,e.fillRect(176,1016,52,2.5),e.fillStyle=`#0c2825`,e.fillRect(179,1018,46,16),e.save(),e.shadowColor=`rgba(255, 178, 92, 0.95)`,e.shadowBlur=10,e.fillStyle=`rgba(255, 198, 120, 0.98)`;for(let t=0;t<5;t+=1)e.fillRect(184+t*8,1024,4,6);e.restore(),e.save(),e.lineCap=`round`,[-46,-34,34,46].forEach((t,n)=>{for(let r=0;r<2;r+=1)e.beginPath(),e.moveTo(202+t+r*2-1,1038),e.quadraticCurveTo(202+t+3+n*.5,1058,202+t+5+r*2,1080),e.strokeStyle=`rgba(224, 247, 240, ${r===0?.6:.34})`,e.lineWidth=r===0?3.2:2,e.stroke()}),e.restore();let l=e.createLinearGradient(0,1e3,0,1164);l.addColorStop(0,`rgba(3, 14, 12, 0)`),l.addColorStop(.55,`rgba(3, 14, 12, 0.58)`),l.addColorStop(1,`rgba(3, 14, 12, 0.9)`),e.fillStyle=l,e.fillRect(72,1e3,936,164);let u=e.createLinearGradient(72,0,502,0);u.addColorStop(0,`rgba(3, 14, 12, 0.62)`),u.addColorStop(1,`rgba(3, 14, 12, 0)`),e.fillStyle=u,e.fillRect(72,832,430,332);let d=t===`no`?`DIGITAL TVILLING`:`DIGITAL TWIN`;e.font=`600 18px "JetBrains Mono", monospace`,E(e,`2.4px`);let f=e.measureText(d).width+70;e.fillStyle=`rgba(4, 16, 14, 0.62)`,D(e,96,740,f,44,22),e.fill(),e.strokeStyle=`rgba(243, 240, 230, 0.22)`,e.lineWidth=1.2,e.stroke(),e.beginPath(),e.arc(120,762,5,0,x),e.fillStyle=C,e.fill(),e.fillStyle=T(S,.92),e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillText(d,138,768),e.font=`500 18px "JetBrains Mono", monospace`,E(e,`2.6px`),e.fillStyle=w,e.fillText(t===`no`?`MÅLVERDI`:`TARGET`,106,1090),e.font=`600 64px "JetBrains Mono", monospace`,E(e,`-2px`);let ee=t===`no`?`50,00`:`50.00`;e.fillStyle=T(S,1),e.fillText(ee,102,1148);let te=e.measureText(ee).width;e.font=`500 26px "JetBrains Mono", monospace`,E(e,`0px`),e.fillStyle=C,e.fillText(`Hz`,102+te+14,1146),E(e,`0px`),e.restore(),D(e,72,712,936,452,28),e.strokeStyle=`rgba(243, 240, 230, 0.24)`,e.lineWidth=1.5,e.stroke()}function O(e,t){let n=e.getContext(`2d`);if(!n)return;e.width!==y&&(e.width=y),e.height!==b&&(e.height=b),n.save(),n.textAlign=`left`,n.textBaseline=`alphabetic`,E(n,`0px`);let r=n.createLinearGradient(0,0,y,b);r.addColorStop(0,`#061713`),r.addColorStop(.55,`#04120f`),r.addColorStop(1,`#071a16`),n.fillStyle=r,n.fillRect(0,0,y,b),n.save(),n.globalCompositeOperation=`screen`;let i=n.createRadialGradient(960,70,0,960,70,640);i.addColorStop(0,`rgba(143, 245, 211, 0.18)`),i.addColorStop(1,`rgba(143, 245, 211, 0)`),n.fillStyle=i,n.fillRect(0,0,y,720);let a=n.createRadialGradient(40,1280,0,40,1280,560);a.addColorStop(0,`rgba(255, 122, 69, 0.15)`),a.addColorStop(1,`rgba(255, 122, 69, 0)`),n.fillStyle=a,n.fillRect(0,700,700,650),n.restore(),n.strokeStyle=`rgba(243, 240, 230, 0.035)`,n.lineWidth=1;for(let e=108;e<y;e+=108)n.beginPath(),n.moveTo(e+.5,0),n.lineTo(e+.5,b),n.stroke();for(let e=108;e<b;e+=108)n.beginPath(),n.moveTo(0,e+.5),n.lineTo(y,e+.5),n.stroke();ce(n,72,82,52),n.fillStyle=T(S,.95),n.font=`600 26px "JetBrains Mono", monospace`,E(n,`4.5px`),n.fillText(`FJORDPULSE`,142,118),n.textAlign=`right`,n.font=`500 18px "JetBrains Mono", monospace`,E(n,`2px`),n.fillStyle=T(S,.56),n.fillText(t===`no`?`NORSK INGENIØRKUNST · C++20`:`NORWEGIAN ENGINEERING · C++20`,1008,117),n.textAlign=`left`;let o=t===`no`?[`Kraften`,`ligger i`,`detaljene.`]:[`The power`,`is in the`,`details.`];E(n,`-3px`),n.font=`400 176px "Instrument Serif", Georgia, serif`,n.fillStyle=T(S,.98),n.fillText(o[0],72,344),n.fillText(o[1],72,502),n.font=`italic 400 176px "Instrument Serif", Georgia, serif`,n.fillStyle=C,n.fillText(o[2],72,660),E(n,`0px`),le(n,t),n.textAlign=`center`,n.font=`italic 400 42px "Instrument Serif", Georgia, serif`,n.fillStyle=T(S,.92),n.fillText(t===`no`?`Dra i spakene. Se hva som skjer.`:`Move the controls. See what happens.`,y/2,1247),n.strokeStyle=T(S,.14),n.lineWidth=1.5,n.beginPath(),n.moveTo(72,1279),n.lineTo(1008,1279),n.stroke(),n.font=`500 16px "JetBrains Mono", monospace`,E(n,`1.5px`),n.fillStyle=T(S,.56),n.textAlign=`left`,n.fillText(`C++20 · WEBASSEMBLY · OFFLINE PWA`,74,1314),n.textAlign=`right`,n.fillText(`FJORDPULSE · 60°N`,1006,1314),E(n,`0px`),n.restore()}var k={cpp:`alignas alignof auto bool break case catch char class const consteval constexpr const_cast continue default delete do double else enum explicit export extern false float for friend if inline int long mutable namespace new noexcept nullptr operator private protected public register return short signed sizeof static static_assert static_cast struct switch template this throw true try typedef typename union unsigned using virtual void volatile wchar_t while`,ts:`import export from const let var function return if else for while new async await try catch finally throw typeof instanceof interface type class extends implements as default switch case break continue null undefined true false void this of in delete static get set readonly enum public private protected declare satisfies`,js:`import export from const let var function return if else for while new async await try catch finally throw typeof instanceof class extends default switch case break continue null undefined true false void this of in delete static get set`};function A(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function ue(e,t){let n=k[t],r=/(\/\/[^\n]*|\/\*[^\n]*?\*\/|#[A-Za-z_]+|`[^`\n]*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b[A-Za-z_]\w*(?=\s*\())|(\b[A-Za-z_]\w*\b)|(\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?[fFlLuU]*\b)/g,i=``,a=0,o;for(;(o=r.exec(e))!==null;){i+=A(e.slice(a,o.index));let[t,r,s,c,l]=o;r?r.startsWith(`//`)||r.startsWith(`/*`)?i+=`<span class="tok-com">${A(t)}</span>`:r.startsWith(`#`)?i+=`<span class="tok-key">${A(t)}</span>`:i+=`<span class="tok-str">${A(t)}</span>`:s?i+=`<span class="tok-fn">${A(t)}</span>`:c?n.split(` `).includes(c)?i+=`<span class="tok-key">${A(t)}</span>`:/^[A-Z][A-Z0-9_]{1,}$/.test(c)?i+=`<span class="tok-type">${A(t)}</span>`:i+=A(t):i+=l?`<span class="tok-num">${A(t)}</span>`:A(t),a=o.index+t.length}return i+=A(e.slice(a))}var j=e=>{let t=document.querySelector(e);if(!t)throw Error(`Missing element: ${e}`);return t},M=e=>Array.from(document.querySelectorAll(e)),de={normal:{temp:-4,wind:9,inflow:72},cold:{temp:-22,wind:3,inflow:40},storm:{temp:2,wind:25,inflow:85},spring:{temp:10,wind:16,inflow:100}},N=[`cpp`,`core`,`sw`],et={cpp:`cpp`,core:`ts`,sw:`js`},P={cpp:`tab-cpp`,core:`tab-core`,sw:`tab-sw`},F=[`balanced`,`tight`,`strained`],I=new URLSearchParams(window.location.search).get(`lang`),L=I===`en`||I===`no`?I:function(){try{let e=localStorage.getItem(`fjordpulse-lang`);return e===`no`||e===`en`?e:null}catch{return null}}()??`no`,R=L,z=`builder`,B=`normal`,V=`cpp`,H=null,U=!1,W=null,G=!1,tt=1.4,nt={},rt={cpp:`// FjordPulse — grid_core.cpp
// Freestanding C++20 core. Compiles to WebAssembly with zero imports.
// Model: a simplified Norwegian power balance for interactive exploration.

namespace fp {

constexpr double kBaseDemandGW = 13.4;
constexpr double kHeatThresholdC = 10.0;
constexpr double kHeatGWPerC = 0.36;
constexpr double kWarmGWPerC = 0.12;
constexpr double kWindCapGW = 5.6;
constexpr double kHydroCapGW = 27.5;
constexpr double kInterconnectGW = 3.0;
constexpr double kRenewableLifecycle = 18.0;  // g CO2e / kWh
constexpr double kMarginalFossil = 480.0;     // g CO2e / kWh
constexpr double kTargetHz = 50.0;

enum class Status : int { Balanced = 0, Tight = 1, Strained = 2 };

struct Input {
  double temp_c;
  double wind_ms;
  double inflow_pct;
};

struct Output {
  double demand_gw;
  double wind_gw;
  double hydro_gw;
  double deficit_gw;
  double surplus_gw;
  double frequency_hz;
  double renewable_pct;
  double co2_g_kwh;
  double reserve_pct;
  Status status;
  double hydro_cap_gw;
  double wind_cap_gw;
};

constexpr double clamp(double v, double lo, double hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

constexpr double smoothstep(double edge0, double edge1, double x) {
  const double t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

// Wind output rises from cut-in (3 m/s) towards rated speed (13 m/s).
// Above 22 m/s the turbines are curtailed to protect the hardware.
constexpr double wind_capacity_factor(double wind_ms) {
  if (wind_ms < 3.0) return 0.0;
  double cf = 0.85 * smoothstep(3.0, 13.0, wind_ms);
  if (wind_ms > 22.0) {
    cf *= 1.0 - 0.75 * clamp((wind_ms - 22.0) / 3.0, 0.0, 1.0);
  }
  return cf;
}

constexpr Output solve(Input in) {
  const double temp = clamp(in.temp_c, -25.0, 15.0);
  const double wind = clamp(in.wind_ms, 0.0, 25.0);
  const double inflow = clamp(in.inflow_pct, 30.0, 100.0);

  // 1. Demand. Cold weather drives electric heating; mild days add little load.
  const double heating = (temp < kHeatThresholdC ? kHeatThresholdC - temp : 0.0) * kHeatGWPerC;
  const double cooling = (temp > kHeatThresholdC ? temp - kHeatThresholdC : 0.0) * kWarmGWPerC;
  const double demand = kBaseDemandGW + heating + cooling;

  // 2. Supply. Wind is must-run; dispatchable hydro follows the residual load.
  const double wind_gw = kWindCapGW * wind_capacity_factor(wind);
  const double hydro_cap = kHydroCapGW * (inflow / 100.0);
  const double after_wind = demand - wind_gw;
  const double hydro_gw = clamp(after_wind, 0.0, hydro_cap);
  const double deficit = (after_wind > hydro_cap ? after_wind - hydro_cap : 0.0);
  const double headroom = (hydro_cap > hydro_gw ? hydro_cap - hydro_gw : 0.0);
  const double excess_wind = (wind_gw > demand ? wind_gw - demand : 0.0);
  const double surplus = clamp(headroom + excess_wind, 0.0, kInterconnectGW);

  // 3. Frequency. A negative margin means imports cover a real deficit,
  // so inertia and primary reserves are under pressure.
  const double margin = (wind_gw + hydro_cap - demand) / demand;
  const double deviation = margin >= 0.0
    ? (margin * 0.25 < 0.05 ? margin * 0.25 : 0.05)
    : clamp(margin * 0.9, -1.2, 0.0);
  const double frequency_hz = kTargetHz + deviation;

  Status status = Status::Balanced;
  if (frequency_hz < 49.90) status = Status::Strained;
  else if (margin < 0.06) status = Status::Tight;

  const double served_renewable = wind_gw + hydro_gw;
  const double carbon_share = deficit / demand;

  return Output{
    demand,
    wind_gw,
    hydro_gw,
    deficit,
    surplus,
    frequency_hz,
    clamp(served_renewable / demand * 100.0, 0.0, 100.0),
    kRenewableLifecycle + carbon_share * kMarginalFossil,
    margin * 100.0,
    status,
    hydro_cap,
    wind_gw
  };
}

Output g_last{};

}  // namespace fp

#if defined(__wasm__)
#define FP_EXPORT(name) __attribute__((export_name(name), used))
#else
#define FP_EXPORT(name)
#endif

extern "C" {

FP_EXPORT("core_version")
int core_version() { return 120; }

FP_EXPORT("result_count")
int result_count() { return 12; }

FP_EXPORT("compute")
void compute(double temp_c, double wind_ms, double inflow_pct) {
  fp::g_last = fp::solve(fp::Input{temp_c, wind_ms, inflow_pct});
}

FP_EXPORT("get_result")
double get_result(int index) {
  const fp::Output& o = fp::g_last;
  switch (index) {
    case 0: return o.demand_gw;
    case 1: return o.wind_gw;
    case 2: return o.hydro_gw;
    case 3: return o.deficit_gw;
    case 4: return o.surplus_gw;
    case 5: return o.frequency_hz;
    case 6: return o.renewable_pct;
    case 7: return o.co2_g_kwh;
    case 8: return o.reserve_pct;
    case 9: return static_cast<double>(o.status);
    case 10: return o.hydro_cap_gw;
    case 11: return o.wind_cap_gw;
    default: return 0.0;
  }
}

}  // extern "C"
`,core:`/**
 * Loader for the freestanding C++ core (public/wasm/grid_core.wasm).
 * Written as a small, dependency-free wrapper around the C ABI exports.
 */

export type CoreStatus = 0 | 1 | 2;

export interface GridResult {
  demandGW: number;
  windGW: number;
  hydroGW: number;
  deficitGW: number;
  surplusGW: number;
  frequencyHz: number;
  renewablePct: number;
  co2gKwh: number;
  reservePct: number;
  status: CoreStatus;
  hydroCapGW: number;
  windCapGW: number;
}

interface CoreExports extends WebAssembly.Exports {
  memory: WebAssembly.Memory;
  core_version(): number;
  result_count(): number;
  compute(tempC: number, windMs: number, inflowPct: number): void;
  get_result(index: number): number;
}

let core: CoreExports | null = null;
let wasmBytes = 0;

export async function loadCore(): Promise<void> {
  const url = \`\${import.meta.env.BASE_URL}wasm/grid_core.wasm\`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(\`WASM request failed with \${response.status}\`);
  }
  const buffer = await response.arrayBuffer();
  wasmBytes = buffer.byteLength;
  const { instance } = await WebAssembly.instantiate(buffer, {});
  core = instance.exports as unknown as CoreExports;
}

export function isCoreLoaded(): boolean {
  return core !== null;
}

export function getWasmBytes(): number {
  return wasmBytes;
}

export function solveCore(tempC: number, windMs: number, inflowPct: number): GridResult {
  if (!core) {
    throw new Error('The C++ core is not loaded yet.');
  }
  core.compute(tempC, windMs, inflowPct);
  return {
    demandGW: core.get_result(0),
    windGW: core.get_result(1),
    hydroGW: core.get_result(2),
    deficitGW: core.get_result(3),
    surplusGW: core.get_result(4),
    frequencyHz: core.get_result(5),
    renewablePct: core.get_result(6),
    co2gKwh: core.get_result(7),
    reservePct: core.get_result(8),
    status: core.get_result(9) as CoreStatus,
    hydroCapGW: core.get_result(10),
    windCapGW: core.get_result(11),
  };
}

/** Measure 10,000 real compute() calls. Returns total milliseconds. */
export function benchmarkCore(iterations = 10_000): number {
  if (!core) {
    throw new Error('The C++ core is not loaded yet.');
  }
  let sink = 0;
  const started = performance.now();
  for (let i = 0; i < iterations; i += 1) {
    core.compute(-4 + (i % 20), 3 + (i % 17), 40 + (i % 60));
    sink += core.get_result(5);
  }
  const elapsed = performance.now() - started;
  // Keep the optimiser honest and the result observable.
  if (!Number.isFinite(sink)) {
    throw new Error('Unexpected benchmark result.');
  }
  return elapsed;
}
`,sw:``},it=document.documentElement,K=j(`#simulator`),q=j(`#status-pill`),at=j(`#status-text`),ot=j(`#freq-value`),st=j(`#freq-marker`),ct=j(`#stat-demand`),lt=j(`#stat-reserve`),ut=j(`#stat-co2`),dt=j(`#third-bar`),en=j(`#third-label`),tn=j(`#bar-hydro`),nn=j(`#bar-wind`),rn=j(`#bar-third`),an=j(`#val-hydro`),on=j(`#val-wind`),sn=j(`#val-third`),cn=j(`#temp-range`),ln=j(`#wind-range`),un=j(`#inflow-range`),dn=j(`#temp-out`),er=j(`#wind-out`),tr=j(`#inflow-out`),J=j(`#post-text`),nr=j(`#share-canvas`),rr=j(`#post-counter`),ir=j(`#open-linkedin`),Y=j(`#install-dialog`),ar=j(`#site-header`),or=j(`#scroll-progress-bar`),sr=null;try{sr=new v(j(`#fjord-canvas`))}catch(e){console.warn(`Fjord scene is unavailable.`,e)}function X(t,n=0,r={}){return new Intl.NumberFormat(e[L].locale,{minimumFractionDigits:n,maximumFractionDigits:n,...r}).format(t)}function Z(e,t,n){let r=document.head.querySelector(`meta[${e}="${t}"]`);r&&r.setAttribute(`content`,n)}var cr=0;function Q(e){let t=j(`#toast`);t.textContent=e,t.classList.add(`is-visible`),window.clearTimeout(cr),cr=window.setTimeout(()=>t.classList.remove(`is-visible`),3600)}async function lr(e){try{if(navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.top=`-1000px`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),t.setSelectionRange(0,e.length);let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}function ur(){return{temp:Number(cn.value),wind:Number(ln.value),inflow:Number(un.value)}}function dr(){let e=M(`[data-gauge]`),t={min:X(49,1),mid:X(50,1),max:X(50.2,1)};e.forEach(e=>{let n=e.dataset.gauge;n&&n in t&&(e.textContent=t[n])})}function ei(){let{temp:e,wind:t,inflow:n}=ur(),r=function(e){return`${X(e,0).replace(`-`,`−`)} °C`}(e),i=`${X(t,0)} m/s`,a=`${X(n,0)} %`;dn.textContent=r,er.textContent=i,tr.textContent=a,cn.setAttribute(`aria-valuetext`,r),ln.setAttribute(`aria-valuetext`,i),un.setAttribute(`aria-valuetext`,a),dr()}function ti(e){let n=t[L].hero.console,r=Math.max(0,Math.min(2,Math.round(e.status))),i=F[r];K.dataset.status=i,q.dataset.status=i,at.textContent=n.status[i],ot.textContent=X(e.frequencyHz,2);let a=Math.max(2,Math.min(98,(e.frequencyHz-49)/1.2*100));st.style.left=`${a.toFixed(2)}%`;let o=Math.max(e.demandGW,.01),s=Math.max(0,Math.min(100,e.hydroGW/o*100)),c=Math.max(0,Math.min(100,e.windGW/o*100)),l=`reserve`,u=Math.max(0,e.reservePct/100*e.demandGW),d=n.bars.reserve;e.deficitGW>.02?(l=`import`,u=e.deficitGW,d=n.bars.import):e.surplusGW>.25&&(l=`export`,u=e.surplusGW,d=n.bars.export);let f=Math.max(0,Math.min(100,u/o*100));tn.style.width=`${s.toFixed(1)}%`,nn.style.width=`${c.toFixed(1)}%`,rn.style.width=`${f.toFixed(1)}%`,dt.dataset.kind=l,en.textContent=d,an.textContent=`${X(e.hydroGW,1)} GW`,on.textContent=`${X(e.windGW,1)} GW`,sn.textContent=`${X(u,1)} GW`,ct.textContent=`${X(e.demandGW,1)} GW`,lt.textContent=function(e){let t=Math.round(e);return t>0?`+${X(t,0)} %`:t<0?`−${X(Math.abs(t),0)} %`:`${X(0,0)} %`}(e.reservePct),lt.classList.toggle(`is-negative`,e.reservePct<0),ut.textContent=`${X(e.co2gKwh,0)} g/kWh`;let ee=ur();sr?.setState({...ee,status:r})}function ni(){let e=ur();if(ei(),!U)sr?.setState({...e,status:0});else try{H=c(e.temp,e.wind,e.inflow),ti(H)}catch(e){console.error(e),ri()}}function ri(){K.dataset.status=`error`,q.dataset.status=`error`,at.textContent=`—`,ot.textContent=`—`,st.style.left=`2%`,Q(t[L].hero.console.error)}function ii(){M(`.preset`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.preset===B)})}function ai(){let e=t[L].notes;j(`#notes-grid`).innerHTML=e.cards.map((t,n)=>`
      <article class="note-card" data-reveal style="--reveal-delay:${n*90}ms">
        <div class="note-card__media">
          <img src="${t.image}" alt="${A(t.alt)}" width="1184" height="880" loading="lazy" decoding="async" />
          <span class="note-card__num" aria-hidden="true">${A(t.num)}</span>
          <span class="note-card__imglabel">${A(e.imageTag)}</span>
        </div>
        <div class="note-card__body">
          <span class="note-card__tag">${A(t.tag)}</span>
          <h3 class="note-card__title">${A(t.title)}</h3>
          <p class="note-card__text">${A(t.body)}</p>
          <div class="note-card__fact">
            <div class="note-card__fact-inner">
              <strong>${A(t.factValue)}</strong>
              <span>${A(t.factLabel)}</span>
            </div>
          </div>
          <p class="note-card__code"><code>${ue(t.code,`cpp`)}</code></p>
        </div>
      </article>`).join(``),ro()}function oi(){let e=t[L].code,n=X(tt,1);j(`#pillars`).innerHTML=e.pillars.map((e,t)=>`
      <div class="pillar">
        <span class="pillar__num" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span>
        <div>
          <h3 class="pillar__title">${A(e.title.replace(`{kb}`,n))}</h3>
          <p class="pillar__body">${A(e.body)}</p>
        </div>
      </div>`).join(``),j(`#pipeline`).innerHTML=e.pipeline.map((t,n)=>`<span class="pipeline__step${n===2?` pipeline__step--accent`:``}">${A(t)}</span>${n<e.pipeline.length-1?`<span class="pipeline__arrow" aria-hidden="true">→</span>`:``}`).join(``)}function si(){let e=j(`#bench-value`),n=t[L].code;e.textContent=G?n.benchmarkError:W===null?n.benchmarkPending:n.benchmarkResult(X(W,2))}function ci(){let e=rt[V],t=j(`#code-view`);t.innerHTML=e?function(e,t){return e.replace(/\s+$/,``).split(`
`).map((e,n)=>`<span class="code-line"><span class="ln" aria-hidden="true">${n+1}</span><span class="lc">${ue(e,t)||` `}</span></span>`).join(``)}(e,et[V]):`<span class="code-line"><span class="ln" aria-hidden="true">1</span><span class="lc">// loading sw.js …</span></span>`,j(`#code-panel`).setAttribute(`aria-labelledby`,P[V]),M(`.code-tab`).forEach(e=>{let t=e.dataset.tab===V;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-selected`,String(t)),e.tabIndex=t?0:-1})}function li(){let e=t[L].studio;j(`#angle-options`).innerHTML=e.angles.map(e=>`
      <label class="angle-option${e.key===z?` is-active`:``}">
        <input type="radio" name="angle" value="${e.key}" class="sr-only" ${e.key===z?`checked`:``} />
        <span class="angle-option__mark" aria-hidden="true"></span>
        <span class="angle-option__text">
          <span class="angle-option__title">${A(e.title)}</span>
          <span class="angle-option__desc">${A(e.desc)}</span>
        </span>
      </label>`).join(``)}function ui(){M(`.post-lang-btn`).forEach(e=>{let t=e.dataset.postLang===R;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-pressed`,String(t))})}function di(){return`${R}:${z}`}function ea(){let e=J.value.length,n=t[R].studio.preview;rr.textContent=`${X(e,0)} / ${X(3e3,0)} ${n.charUnit}`}function ta(){ir.href=`https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(J.value)}`}function na(){O(nr,R)}function ra(){let e=t[R].studio.preview;j(`#post-name`).textContent=e.name,j(`#post-subtitle`).textContent=e.subtitle,j(`#post-now`).textContent=e.now,j(`#attachment-label`).textContent=e.attachment,nr.setAttribute(`aria-label`,e.visualAlt)}function ia(){J.value=nt[di()]??r[R][z],J.setAttribute(`lang`,e[R].htmlLang),ea(),ta(),na()}function aa(){M(`[data-i18n]`).forEach(e=>{let t=e.dataset.i18n;if(!t)return;let r=n(L,t),i=e.dataset.i18nAttr;i?e.setAttribute(i,r):e.textContent=r}),M(`[data-i18n-html]`).forEach(e=>{let t=e.dataset.i18nHtml;t&&(e.innerHTML=n(L,t))})}function oa(){let n=e[L],r=t[L],i=H===null&&!U;it.lang=n.htmlLang,document.title=r.meta.title,Z(`name`,`description`,r.meta.description),Z(`property`,`og:title`,r.meta.title),Z(`property`,`og:description`,r.meta.description),Z(`property`,`og:locale`,n.ogLocale),Z(`name`,`twitter:title`,r.meta.title),Z(`name`,`twitter:description`,r.meta.description),aa(),M(`.lang-btn`).forEach(e=>{let t=e.dataset.lang===L;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-pressed`,String(t))}),function(){let e=t[L].ticker.map(e=>`<span class="ticker__item">${A(e)}</span><span class="ticker__sep" aria-hidden="true">✦</span>`).join(``);j(`#ticker-track`).innerHTML=e+e}(),ai(),oi(),si(),ci(),j(`#how-list`).innerHTML=t[L].studio.howSteps.map(e=>`<li><span>${A(e)}</span></li>`).join(``),li(),j(`#footer-about-links`).innerHTML=t[L].footer.aboutLinks.map(e=>`<li><span>${A(e)}</span></li>`).join(``),j(`#install-steps`).innerHTML=t[L].install.steps.map(e=>`<li>${A(e)}</li>`).join(``),ra(),ui(),ia(),ei(),H&&!i?ti(H):U&&H===null&&ni(),to(),da(),ro()}function sa(e,t=!0){let n=L;if(L=e,R===n&&(R=e),t)try{localStorage.setItem(`fjordpulse-lang`,L)}catch{}oa()}var $=null,ca=!1,la=!1;function ua(){return window.matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0}function da(){let e=ca||ua(),n=j(`#header-install`),r=j(`#header-install-label`),i=j(`#footer-install`),a=j(`#footer-install-label`);n.classList.toggle(`is-installed`,e),i.classList.toggle(`is-installed`,e),n.disabled=e,i.disabled=e,e?(r.textContent=t[L].nav.installed,n.setAttribute(`aria-label`,t[L].nav.installed),a.textContent=t[L].nav.installed):(r.textContent=t[L].nav.install,n.setAttribute(`aria-label`,t[L].nav.installLong),a.textContent=t[L].footer.install)}async function eo(){if(!(ca||ua())){if($){let e=$;$=null;try{await e.prompt(),(await e.userChoice).outcome===`accepted`&&Q(t[L].toasts.installed)}catch(e){console.warn(`Install prompt failed.`,e)}}else typeof Y.showModal==`function`?Y.showModal():Y.setAttribute(`open`,``)}}function to(){let e=j(`#pwa-status`),n=j(`#pwa-status-text`),r=!navigator.onLine;!la&&!r?e.hidden=!0:(e.hidden=!1,e.classList.toggle(`is-offline`,r),n.textContent=r?t[L].footer.statusOffline:t[L].footer.statusReady)}var no=null;function ro(){let e=M(`[data-reveal]:not(.is-visible)`);`IntersectionObserver`in window?(no||=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-visible`),no?.unobserve(e.target))})},{rootMargin:`0px 0px -7% 0px`,threshold:.08}),e.forEach(e=>no?.observe(e))):e.forEach(e=>e.classList.add(`is-visible`))}var io=!1;function ao(){let e=window.scrollY||0;ar.classList.toggle(`is-scrolled`,e>24);let t=Math.max(1,document.documentElement.scrollHeight-window.innerHeight),n=Math.min(1,Math.max(0,e/t));or.style.transform=`scaleX(${n.toFixed(4)})`,io=!1}M(`.lang-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.lang;(t===`no`||t===`en`)&&t!==L&&sa(t)})}),M(`.post-lang-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.postLang;t!==`no`&&t!==`en`||t===R||(R=t,ui(),ra(),ia())})}),j(`#angle-options`).addEventListener(`change`,e=>{let t=e.target;t.name===`angle`&&(z=t.value,M(`.angle-option`).forEach(e=>{let t=e.querySelector(`input`);e.classList.toggle(`is-active`,t?.checked===!0)}),ia())}),J.addEventListener(`input`,()=>{nt[di()]=J.value,ea(),ta()}),j(`#copy-post`).addEventListener(`click`,async()=>{Q(await lr(J.value)?t[L].toasts.copied:t[L].toasts.copyFailed)}),ir.addEventListener(`click`,()=>{lr(J.value).then(e=>{Q(e?t[L].toasts.linkedinOpened:t[L].toasts.linkedinNoCopy)})}),j(`#download-card`).addEventListener(`click`,()=>{na(),nr.toBlob(e=>{if(!e)return;let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=`fjordpulse-linkedin-${R}.png`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),3e3),Q(t[L].toasts.downloaded)},`image/png`)}),[cn,ln,un].forEach(e=>{e.addEventListener(`input`,()=>{B=null,ii(),ni()})}),M(`.preset`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.preset;t&&t in de&&function(e){let t=de[e];cn.value=String(t.temp),ln.value=String(t.wind),un.value=String(t.inflow),B=e,ii(),ni()}(t)})}),M(`.code-tab`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.tab;t&&N.includes(t)&&(V=t,ci())}),e.addEventListener(`keydown`,e=>{let t=e.key;if(![`ArrowRight`,`ArrowLeft`,`Home`,`End`].includes(t))return;e.preventDefault();let n=N.indexOf(V),r=n;t===`ArrowRight`&&(r=(n+1)%N.length),t===`ArrowLeft`&&(r=(n-1+N.length)%N.length),t===`Home`&&(r=0),t===`End`&&(r=N.length-1),V=N[r],ci(),j(`#${P[V]}`).focus()})}),j(`#copy-code`).addEventListener(`click`,async()=>{let e=await lr(rt[V]);if(Q(e?t[L].toasts.codeCopied:t[L].toasts.copyFailed),!e)return;let n=j(`#copy-code-label`),r=j(`#copy-code`);n.textContent=t[L].code.copied,r.setAttribute(`aria-label`,t[L].code.copied),window.setTimeout(()=>{n.textContent=t[L].code.copy,r.setAttribute(`aria-label`,t[L].code.copy)},1800)}),window.addEventListener(`scroll`,()=>{io||(io=!0,requestAnimationFrame(ao))},{passive:!0}),ao(),function(){let e=M(`.nav a`);if(!(`IntersectionObserver`in window)||e.length===0)return;let t=new IntersectionObserver(t=>{t.forEach(t=>{if(!t.isIntersecting)return;let n=t.target.id;e.forEach(e=>e.classList.toggle(`is-active`,e.dataset.nav===n))})},{rootMargin:`-38% 0px -55% 0px`,threshold:0});[`simulator`,`feltnotater`,`koden`,`linkedin`].forEach(e=>{let n=document.getElementById(e);n&&t.observe(n)})}(),window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),$=e}),window.addEventListener(`appinstalled`,()=>{$=null,ca=!0,da(),Q(t[L].toasts.installed)}),j(`#header-install`).addEventListener(`click`,()=>{eo()}),j(`#footer-install`).addEventListener(`click`,()=>{eo()}),j(`#install-close`).addEventListener(`click`,()=>Y.close()),Y.addEventListener(`click`,e=>{e.target===Y&&Y.close()}),oa(),sr?.setState({...ur(),status:0}),sr?.start(),fetch(`./sw.js`).then(e=>e.ok?e.text():``).then(e=>{e&&(rt.sw=e,V===`sw`&&ci())}).catch(()=>{}),function(){if(window.addEventListener(`online`,to),window.addEventListener(`offline`,to),!(`serviceWorker`in navigator)){to();return}let e=()=>{navigator.serviceWorker.register(`./sw.js`).then(()=>navigator.serviceWorker.ready).then(()=>{la=!0,to()}).catch(e=>console.warn(`Service worker registration failed.`,e))};document.readyState===`complete`?e():window.addEventListener(`load`,e,{once:!0})}(),async function(){`fonts`in document&&await Promise.all([[`600 64px "JetBrains Mono"`,`50,00 Hz 0123456789`],[`500 18px "JetBrains Mono"`,`MÅLVERDI TARGET 50,00`],[`400 176px "Instrument Serif"`,`Kraften ligger i The power is in the`],[`italic 400 176px "Instrument Serif"`,`detaljene. details. Se hva som skjer.`]].map(([e,t])=>document.fonts.load(e,t)))}().then(()=>na()),async function(){try{await o(),U=!0;let e=s();e>0&&(tt=e/1e3),oi();try{W=l(1e4),G=!1}catch(e){console.error(e),G=!0}si(),ni()}catch(e){console.error(e),U=!1,G=!0,si(),ri()}}();