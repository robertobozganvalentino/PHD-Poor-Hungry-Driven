const lessons = [
  { phase: "FUNDAMENT", title: "Inventarul adevărului", lead: "Nu poți schimba ceea ce eviți să măsori. Astăzi nu repari nimic. Doar vezi clar punctul din care pleci.", idea: "Claritatea nu apare când te gândești mai mult, ci când pui realitatea pe hârtie.", challenge: "Scrie trei lucruri care merg bine, trei care te țin pe loc și un singur rezultat pe care îl vrei în următoarele 30 de zile." },
  { phase: "FUNDAMENT", title: "Motivul din spatele motivului", lead: "Un obiectiv împrumutat de la alții obosește repede. Găsește miza care este cu adevărat a ta.", idea: "Un «de ce» sincer rezistă mai mult decât o doză de entuziasm.", challenge: "Alege obiectivul tău și întreabă de cinci ori «de ce contează?». Păstrează ultimul răspuns." },
  { phase: "FUNDAMENT", title: "Taie zgomotul", lead: "Atenția este capital. Dacă o împrăștii peste tot, nu mai rămâne suficientă pentru ce contează.", idea: "Progresul cere mai puține opțiuni și mai multe limite asumate.", challenge: "Elimină pentru 24 de ore o aplicație, o notificare sau un obicei care îți fragmentează atenția." },
  { phase: "FUNDAMENT", title: "Ora ta de putere", lead: "Nu ai nevoie de o zi perfectă. Ai nevoie de o fereastră protejată în care lucrul important se întâmplă.", idea: "Ce intră primul în calendar are cele mai mari șanse să existe.", challenge: "Blochează în calendar 45 de minute pentru obiectivul tău și tratează intervalul ca pe o întâlnire plătită." },
  { phase: "FUNDAMENT", title: "Fă-l ridicol de mic", lead: "Obiceiurile mari mor din cauza fricțiunii. Începutul bun este atât de mic încât nu-l poți refuza.", idea: "Consistența bate intensitatea pe care n-o poți repeta.", challenge: "Micșorează acțiunea principală până încape în 10 minute. Fă versiunea aceea chiar acum." },
  { phase: "FUNDAMENT", title: "Dovada, nu promisiunea", lead: "Încrederea în tine nu vine din afirmații, ci din dovezile pe care ți le oferi prin comportament.", idea: "Fiecare promisiune mică ținută devine o cărămidă în identitatea ta.", challenge: "Alege o promisiune de azi care durează sub 15 minute. Termin-o înainte de culcare." },
  { phase: "FUNDAMENT", title: "Revizia fără scuze", lead: "O săptămână bună nu este una fără greșeli, ci una din care extragi ceva folositor.", idea: "Feedbackul devine putere doar când nu-l confunzi cu valoarea ta personală.", challenge: "Notează: ce continui, ce oprești și ce schimbi în următoarele șapte zile." },
  { phase: "VÂNZARE", title: "Vânează probleme", lead: "O afacere începe rar cu o idee genială. Începe cu o problemă suficient de reală încât cineva vrea s-o rezolve.", idea: "Oamenii nu cumpără ideea ta; cumpără o situație mai bună pentru ei.", challenge: "Întreabă trei persoane: «Ce lucru îți consumă timp sau bani în fiecare săptămână?»" },
  { phase: "VÂNZARE", title: "Prima ofertă", lead: "Nu construi luni întregi în liniște. Formulează rezultatul, cui îi este destinat și ce costă.", idea: "O ofertă clară poate fi refuzată; una confuză va fi ignorată.", challenge: "Scrie oferta într-o propoziție: Ajut [cine] să obțină [rezultat] fără [obstacol]." },
  { phase: "VÂNZARE", title: "Cere un nu", lead: "Teama de refuz te face invizibil. O conversație reală valorează mai mult decât zece presupuneri.", idea: "Refuzul este informație, nu verdict.", challenge: "Prezintă oferta unei persoane potrivite și cere un răspuns sincer, fără să încerci s-o convingi." },
  { phase: "VÂNZARE", title: "Ascultă cu creionul", lead: "Cuvintele clientului îți arată ce contează. Rolul tău este să surprinzi limbajul, nu să-l acoperi.", idea: "Cea mai bună comunicare începe cu atenție disciplinată.", challenge: "În următoarea conversație, notează exact trei expresii folosite de celălalt pentru problema lui." },
  { phase: "VÂNZARE", title: "Prețul valorii", lead: "Prețul nu pornește de la cât ai muncit, ci de la valoarea schimbării pe care o poți produce.", idea: "Timpul tău are un cost; problema clientului are o miză.", challenge: "Calculează ce economisește sau câștigă clientul ideal dacă problema se rezolvă." },
  { phase: "VÂNZARE", title: "Livrare peste așteptări", lead: "Marketingul face prima promisiune. Experiența decide dacă omul vorbește despre tine mai departe.", idea: "Reputația este diferența dintre ce ai promis și ce ai livrat.", challenge: "Adaugă un detaliu util, neașteptat și ieftin experienței pe care o oferi." },
  { phase: "VÂNZARE", title: "Validarea", lead: "Înainte să scalezi, caută dovada că cineva plătește, folosește și recomandă.", idea: "Venitul este feedback; entuziasmul prietenilor nu este cerere.", challenge: "Definește o dovadă măsurabilă pentru ideea ta: o plată, o rezervare sau o recomandare." },
  { phase: "RELAȚII", title: "Capitalul social", lead: "Oportunitățile circulă prin oameni. Relațiile bune se construiesc înainte să ai nevoie de ele.", idea: "Nu colecționa contacte. Devino o persoană pe care ceilalți vor s-o contacteze.", challenge: "Trimite un mesaj sincer unei persoane pe care o respecți, fără să ceri nimic." },
  { phase: "RELAȚII", title: "Oferă primul", lead: "Cel mai bun început de conversație profesională este o contribuție concretă, mică și relevantă.", idea: "Generozitatea utilă deschide uși pe care insistența le închide.", challenge: "Trimite cuiva o resursă, o introducere sau o observație care îi poate economisi timp." },
  { phase: "RELAȚII", title: "Întrebarea bună", lead: "Întrebările vagi primesc răspunsuri vagi. Respectă timpul celuilalt pregătindu-te.", idea: "O întrebare bună demonstrează că ai făcut deja prima parte din muncă.", challenge: "Formulează o întrebare pentru un mentor: context, ce ai încercat și blocajul exact — în maximum 60 de cuvinte." },
  { phase: "RELAȚII", title: "Reputația de luni", lead: "Brandul personal nu este un logo. Este ce se așteaptă oamenii să faci când ai spus că faci.", idea: "Fiabilitatea este o formă rară de carismă.", challenge: "Închide astăzi o buclă deschisă: un răspuns, o livrare sau o promisiune amânată." },
  { phase: "RELAȚII", title: "Camera potrivită", lead: "Mediul îți normalizează standardele. Alege oameni lângă care acțiunea pare firească.", idea: "Nu ai nevoie doar de susținere; ai nevoie de standarde mai înalte.", challenge: "Identifică o comunitate, un eveniment sau un grup relevant și fă primul pas de intrare." },
  { phase: "RELAȚII", title: "Conversația dificilă", lead: "Evitarea protejează confortul de azi și taxează încrederea de mâine.", idea: "Claritatea spusă cu respect este mai blândă decât ambiguitatea prelungită.", challenge: "Pregătește o conversație amânată folosind formula: observ, simt, am nevoie, propun." },
  { phase: "RELAȚII", title: "Cercul de cinci", lead: "Relațiile cer întreținere, nu doar intenții bune. Creează un sistem simplu pentru oamenii importanți.", idea: "Atenția constantă transformă cunoștințele în relații.", challenge: "Alege cinci oameni importanți și programează câte un contact autentic în următoarele 30 de zile." },
  { phase: "TERMEN LUNG", title: "Banii au o misiune", lead: "Fără un rol clar, banii dispar între impulsuri. Dă fiecărui leu o responsabilitate.", idea: "Controlul financiar începe cu vizibilitate, nu cu venit spectaculos.", challenge: "Împarte venitul lunar în patru roluri: trai, rezervă, creștere și bucurie." },
  { phase: "TERMEN LUNG", title: "Plasa de siguranță", lead: "Curajul calculat este mai ușor când o greșeală nu îți distruge viața.", idea: "Rezerva nu este frică. Este libertate de negociere.", challenge: "Calculează costul minim al unei luni și primul prag realist pentru fondul tău de siguranță." },
  { phase: "TERMEN LUNG", title: "Riscul inteligent", lead: "Nu evita riscul; limitează pierderea și păstrează posibilitatea unui câștig mare.", idea: "O decizie bună poate avea un rezultat prost. Evaluează procesul, nu doar norocul.", challenge: "Pentru o decizie actuală, scrie cel mai bun caz, cel mai rău caz și cum limitezi paguba." },
  { phase: "TERMEN LUNG", title: "Eșecul ieftin", lead: "Experimentele mici cumpără informație fără să pariezi totul pe o singură idee.", idea: "Testează presupunerea cea mai riscantă înainte să construiești restul.", challenge: "Proiectează un test de 48 de ore care costă puțin și poate infirma ideea ta." },
  { phase: "TERMEN LUNG", title: "Sistem, nu eroism", lead: "Dacă rezultatul depinde mereu de o zi extraordinară, nu ai încă un proces repetabil.", idea: "Un sistem bun produce progres și într-o zi mediocră.", challenge: "Transformă o activitate repetată într-un checklist de maximum șapte pași." },
  { phase: "TERMEN LUNG", title: "Multiplică-te", lead: "Creșterea apare când munca ta poate continua prin instrumente, capital sau oameni.", idea: "Nu automatiza haosul. Clarifică, repetă, apoi multiplică.", challenge: "Alege o sarcină repetitivă și decide: elimin, automatizez, deleg sau păstrez." },
  { phase: "TERMEN LUNG", title: "Ziua fără aplauze", lead: "Munca importantă are perioade în care nimeni nu vede și nimic nu pare să se miște.", idea: "Răbdarea activă înseamnă să continui să îmbunătățești, nu doar să aștepți.", challenge: "Fă 30 de minute de muncă invizibilă: proces, practică sau îmbunătățire fără publicare." },
  { phase: "TERMEN LUNG", title: "Planul de 90 de zile", lead: "Un an este abstract. Nouăzeci de zile sunt suficient de lungi pentru rezultat și suficient de scurte pentru urgență.", idea: "O direcție devine plan când are rezultat, măsură și ritm săptămânal.", challenge: "Definește un rezultat pentru 90 de zile, trei repere lunare și o acțiune săptămânală." },
  { phase: "FINISH", title: "Contractul cu tine", lead: "Ai terminat programul. Acum alegi ce fel de om continui să fii când nu mai există o lecție nouă mâine.", idea: "Finalul unui program bun este începutul unui standard personal.", challenge: "Scrie și semnează cinci reguli după care vei lucra în următoarele 90 de zile." }
];

const daysEl = document.querySelector('#days');
const completed = new Set(JSON.parse(localStorage.getItem('ritm-completed') || '[]'));
let selected = 0;

function renderDays() {
  daysEl.innerHTML = lessons.map((lesson, index) => {
    const unlocked = index < 3 || completed.has(index - 1) || completed.has(index);
    return `<button class="day-item ${index === selected ? 'active' : ''}" data-day="${index}" ${unlocked ? '' : 'disabled'}>
      <span>${String(index + 1).padStart(2, '0')}</span><strong>${lesson.title}</strong><i>${completed.has(index) ? '✓' : unlocked ? '→' : '⌕'}</i>
    </button>`;
  }).join('');

  daysEl.querySelectorAll('[data-day]').forEach(button => button.addEventListener('click', () => selectDay(Number(button.dataset.day))));
  document.querySelector('#completed-count').textContent = completed.size;
  document.querySelector('#progress-bar').style.width = `${completed.size / 30 * 100}%`;
}

function selectDay(index) {
  selected = index;
  const lesson = lessons[index];
  document.querySelector('#lesson-tag').textContent = lesson.phase;
  document.querySelector('#lesson-number').textContent = `ZIUA ${String(index + 1).padStart(2, '0')} / 30`;
  document.querySelector('#lesson-title').textContent = lesson.title;
  document.querySelector('#lesson-lead').textContent = lesson.lead;
  document.querySelector('#lesson-idea').textContent = lesson.idea;
  document.querySelector('#lesson-challenge').textContent = lesson.challenge;
  document.querySelector('#reflection').value = localStorage.getItem(`ritm-note-${index}`) || '';
  const completeButton = document.querySelector('#complete-day');
  completeButton.innerHTML = completed.has(index) ? 'Zi terminată <span>✓</span>' : 'Marchează ziua ca terminată <span>✓</span>';
  renderDays();
}

document.querySelector('#reflection').addEventListener('input', event => localStorage.setItem(`ritm-note-${selected}`, event.target.value));
document.querySelector('#complete-day').addEventListener('click', () => {
  completed.add(selected);
  localStorage.setItem('ritm-completed', JSON.stringify([...completed]));
  selectDay(selected);
  showToast('Excelent. Pasul de azi este făcut.');
});

const modal = document.querySelector('#checkout-modal');
document.querySelectorAll('[data-open-checkout]').forEach(button => button.addEventListener('click', () => modal.showModal()));
document.querySelector('.modal-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
document.querySelector('#checkout-form').addEventListener('submit', event => {
  event.preventDefault();
  modal.close();
  showToast('Perfect — formularul demonstrativ funcționează.');
});
document.querySelector('[data-start-demo]').addEventListener('click', () => document.querySelector('#demo').scrollIntoView({ behavior: 'smooth', block: 'center' }));

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

renderDays();
selectDay(0);
