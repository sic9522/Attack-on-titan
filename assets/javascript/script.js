const pages = document.querySelectorAll(".page");

const homePage = document.getElementById("homePage");
const personaggiPage = document.getElementById("personaggiPage");
const stagioniPage = document.getElementById("stagioniPage");
const corpiPage = document.getElementById("corpiPage");

const homeLink = document.getElementById("homeLink");
const personaggiLink = document.getElementById("personaggiLink");
const stagioniLink = document.getElementById("stagioniLink");
const corpiLink = document.getElementById("corpiLink");

const footerHomeLink = document.getElementById("footerHomeLink");
const footerPersonaggiLink = document.getElementById("footerPersonaggiLink");
const footerStagioniLink = document.getElementById("footerStagioniLink");
const footerCorpiLink = document.getElementById("footerCorpiLink");


fetch('./assets/json/episodi.json')
  .then(res => res.json())
  .then(episodi => {
    buildStagioniCards(episodi);
  })
  .catch (err => console.error('Errore caricamento JSON:', err));

const descrizioneStagioni = {
  "Stagione 1": "L'umanità vive rinchiusa dentro enormi mura per proteggersi dai giganti. Quando la Wall Maria viene abbattuta, Eren, Mikasa e Armin si ritrovano catapultati in una guerra senza pietà per la sopravvivenza.",
  "Stagione 2": "Nuovi giganti appaiono all'interno delle mura. Il Corpo di Ricerca scopre verità sconvolgenti sui propri compagni, mentre la minaccia si rivela ben più vicina di quanto si potesse immaginare.",
  "Stagione 3": "Il governo nasconde segreti oscuri e il passato torna a galla. La battaglia per riconquistare Shiganshina porta a rivelazioni che cambieranno per sempre la visione del mondo.",
  "Stagione 4": "La guerra si sposta oltre le mura. Eren e i suoi si trovano di fronte a un nemico che è anche un popolo intero, mentre il confine tra giusto e sbagliato si fa sempre più sottile fino a scomparire."
};

function hidePages() {
  pages.forEach((page) => page.classList.remove("active"));
}

function showPage(page) {
    hidePages();
    page.classList.add("active");
    window.scrollTo(0, 0);
    
    if (page === personaggiPage) {
        document.querySelector('header').classList.add('no-sticky');
    } else {
        document.querySelector('header').classList.remove('no-sticky');
    }
}

homeLink.addEventListener("click", (e) => { e.preventDefault(); showPage(homePage); });
personaggiLink.addEventListener("click", (e) => { e.preventDefault(); showPage(personaggiPage); });
stagioniLink.addEventListener("click", (e) => { e.preventDefault(); showPage(stagioniPage); });
corpiLink.addEventListener("click", (e) => { e.preventDefault(); showPage(corpiPage); });

footerHomeLink.addEventListener("click", (e) => { e.preventDefault(); showPage(homePage); });
footerPersonaggiLink.addEventListener("click", (e) => { e.preventDefault(); showPage(personaggiPage); });
footerStagioniLink.addEventListener("click", (e) => { e.preventDefault(); showPage(stagioniPage); });
footerCorpiLink.addEventListener("click", (e) => { e.preventDefault(); showPage(corpiPage); });

function groupByStagione(episodi) {
  return episodi.reduce((acc, ep) => {
    if (!acc[ep.stagione]) acc[ep.stagione] = [];
    acc[ep.stagione].push(ep);
    return acc;
  }, {});
}

function buildStagioniCards(episodi) {
  const container = document.getElementById("stagioniContainer");
  const grouped = groupByStagione(episodi);

  Object.entries(grouped).forEach(([stagione, epList]) => {

    const card = document.createElement("div");
    card.classList.add("cardStagioni");

    const titolo = document.createElement("h2");
    titolo.textContent = stagione;

    const desc = document.createElement("p");
    desc.textContent = descrizioneStagioni[stagione] || "";

    const info = document.createElement("span");
    info.classList.add("infoEpisodi");
    info.textContent = `${epList.length} episodi`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.classList.add("buttonEpisodi");
    btn.textContent = "Mostra episodi";

    const lista = document.createElement("div");
    lista.classList.add("listaEpisodi");

    const ul = document.createElement("ul");
    epList.forEach((ep) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="epNumero">Ep. ${ep.numeroPuntata}</span> ${ep.nomeEpisodio}`;
      ul.appendChild(li);
    });

    lista.appendChild(ul);


    btn.addEventListener("click", () => {
      const aperta = lista.classList.toggle("aperta");
      btn.textContent = aperta ? "Nascondi episodi" : "Mostra episodi";
    });

    card.appendChild(titolo);
    card.appendChild(desc);
    card.appendChild(info);
    card.appendChild(btn);
    card.appendChild(lista);
    container.appendChild(card);
  });
};

document.querySelectorAll('.cardCorpo').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});

document.querySelectorAll('.cardPersonaggi').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
});