
const $ = (id) => document.getElementById(id);
const PROFILE_STORAGE_KEY = "ppo-estudios-perfis";

// Traduz o idioma salvo no perfil para exibição no seletor.
function languageLabel(language) {
  const labels = {
    "pt-BR": "Português",
    en: "English",
    es: "Español"
  };
  return labels[language] || labels["pt-BR"];
}



  // Termos de Uso: acesso pelo rodapé do catálogo.
  const termsDialog = $("terms-dialog");
  $("open-terms")?.addEventListener("click", () => termsDialog?.showModal());
  $("close-terms")?.addEventListener("click", () => termsDialog?.close());
  termsDialog?.addEventListener("click", event => {
    if (event.target === termsDialog) termsDialog.close();
  });

// ========================================
// CATÁLOGO PPO ESTÚDIOS
// ========================================

const TITLES = [
  {
    slug: "pedro-prime-origens",
    name: "PEDRO PRIME: ORIGENS",
    type: "FILME",
    tagline: "O INÍCIO DE UM LEGADO",
    description: "Após encontrar uma misteriosa pedra de origem interdimensional, Pedro entra em contato com uma força extraordinária que transforma sua vida para sempre. Enquanto aprende a compreender seus novos poderes e as responsabilidades que vêm com eles, precisa proteger New City de ameaças capazes de colocar toda a cidade em risco. Entre descobertas, desafios e escolhas difíceis, começa a jornada de Pedro Prime."
  },
  {
    slug: "ditador-jp-a-verdade",
    name: "DITADOR JP: A VERDADE",
    type: "FILME",
    tagline: "A VERDADE SERÁ REVELADA",
    description: "Uma investigação sobre acontecimentos, segredos e revelações que prometem mudar a forma como tudo foi compreendido até aqui. Cada informação pode revelar uma nova peça de um mistério maior, conduzindo o público a descobrir o que realmente aconteceu. Por trás de toda história, existe uma verdade esperando para ser revelada."
  },
  {
    slug: "a-origem-de-jan-exe",
    name: "A ORIGEM DE JAN.EXE",
    type: "FILME",
    tagline: "TODA ORIGEM TEM UM SEGREDO",
    description: "Recrutado por agentes da Agência Multiversal, Jan é levado a uma organização que enfrenta ameaças de diferentes realidades. Ao lado de C-14, sua inteligência artificial, parte em busca de sua maior ameaça até então: JAN.EXE. Com a ajuda de Bavi e Davi, Jan precisará superar desafios extraordinários e dar os primeiros passos para se tornar um dos grandes heróis do multiverso."
  },
  {
    slug: "marcos-a-era-de-aetherion",
    name: "MARCOS: A ERA DE AETHERION",
    type: "FILME",
    tagline: "UMA NOVA ERA COMEÇA",
    description: "Após enfrentar conflitos e uma profunda crise familiar, Marcos é enviado para Aetherion, onde precisa aprender a viver por conta própria. Ao ingressar no exército, conhece Arthur, que se torna seu grande companheiro. Juntos, encaram aventuras extraordinárias, enfrentam criaturas em arenas e lutam para sobreviver em um mundo repleto de perigos. Em meio a desafios e descobertas, Marcos inicia uma jornada que mudará seu destino."
  },
  {
    slug: "sir-barnabe-o-pato-dourado",
    name: "SIR BARNABÉ: O PATO DOURADO",
    type: "SÉRIE",
    episodes: ["O BLEFE DE OURO", "A QUEDA DAS AÇÕES", "A DÍVIDA DA CASA", "FUSÕES E AQUISIÇÕES", "SÓCIOS MAJORITÁRIOS", "TUDO OU NADA"],
    tagline: "O BLEFE MAIS VALIOSO",
    description: "Sir Barnabé é um pato apostador que aprecia cassinos e grandes jogadas. Ao lado de Valter e Clara, envolve-se em missões e confrontos contra vilões que ameaçam Crownbay City. Mas Barnabé esconde um segredo: sua identidade heroica, o Pato Dourado. Enquanto tenta preservar essa vida dupla, Clara começa a investigar quem ele realmente é — e pode estar mais perto da resposta do que imagina."
  },
  {
    slug: "os-novos-herois",
    name: "OS NOVOS HERÓIS DA PPO ESTÚDIOS",
    type: "FILME",
    tagline: "O FUTURO TEM NOVOS HERÓIS",
    description: "Depois de acontecimentos que abalam sua família, Simon Brooks decide honrar o legado de seu pai, Robert. Para isso, assume a armadura Vanguard, desenvolvida a partir de um antigo projeto da Helix, e reúne uma nova equipe ao lado de Sinistro Superior e Homem de Prata. Com os heróis veteranos afastados em férias, Simon terá de assumir responsabilidades inesperadas e provar que uma nova geração também pode proteger o mundo."
  },
  {
    slug: "the-superheroes-a-origem-de-tudo",
    name: "THE SUPERHEROES: A ORIGEM DE TUDO",
    type: "FILME",
    tagline: "ANTES DE TODOS",
    description: "Velocity, Maya Allen, Vector e Phantom unem forças e formam uma aliança que amplia os limites do trabalho em equipe. Ao lado de Simon Brooks, esses heróis passam a enfrentar ameaças cada vez maiores, incluindo a misteriosa ANINA. Em meio a perigos, descobertas e desafios, a equipe precisará aprender a confiar uns nos outros e compreender a dimensão daquilo que está por vir."
  },
  {
    slug: "ruckus-o-guardiao-das-mares",
    name: "RUCKUS: O GUARDIÃO DAS MARÉS",
    type: "SÉRIE",
    episodes: ["OSTRAS, PÓLVORA E MARÉ ALTA", "FANTASMAS NA FOSSA MARIANA", "AS MINAS DA FOSSA ABISSAL", "ESCAMAS, VAPOR E CHUMBO QUENTE", "FOGO NA ÁGUA E MARÉ DE AÇO", "A ÚLTIMA MARÉ"],
    tagline: "O DESTINO ESTÁ NAS MARÉS",
    description: "Ruckus, uma lontra-marinha de espírito aventureiro, parte em uma jornada pelo oceano a bordo de seu próprio navio. Durante suas viagens, enfrenta criaturas marinhas, descobre novos lugares e passa por transformações que colocam sua coragem à prova. Ao encontrar Kael, Piper, Krag e Sparky, forma uma equipe unida por um objetivo: encarar missões perigosas e proteger os mares, mesmo quando o perigo parece maior do que todos eles."
  },
  {
    slug: "marcos-a-era-de-aetherion-2",
    name: "MARCOS: A ERA DE AETHERION 2",
    type: "FILME",
    tagline: "A SAGA CONTINUA",
    description: "Depois das experiências que transformaram suas vidas em Aetherion, Marcos e Arthur decidem ir além e explorar regiões ainda desconhecidas do universo. A nova jornada os coloca diante de ameaças espaciais de grande escala e perigos que desafiam tudo o que aprenderam até então. Longe de suas antigas zonas de segurança, os dois precisarão confiar um no outro para enfrentar o que os espera."
  },
  {
    slug: "helix-galactic-guardians",
    name: "THE HELIX GALACTIC GUARDIANS: OS PRIMEIROS GUARDIÕES",
    type: "FILME",
    tagline: "A PROTEÇÃO DA GALÁXIA COMEÇA",
    description: "Antes de se tornarem conhecidos como guardiões, os primeiros integrantes da Helix Galactic Guardians precisaram descobrir seu lugar em meio a um universo vasto e imprevisível. Esta é a história de origem da equipe: o início de uma missão que dará forma a uma nova geração de protetores e estabelecerá os primeiros passos de seu legado galáctico."
  }
,
  {
    slug: "codigo-mayday-esquadrao-horizonte",
    name: "CÓDIGO MAYDAY: O ESQUADRÃO HORIZONTE",
    type: "PRODUÇÃO",
    tagline: "UMA NOVA MISSÃO COMEÇA",
    description: "CÓDIGO MAYDAY: O ESQUADRÃO HORIZONTE. Em breve, mais informações sobre esta produção da PPO Estúdios."
  },
  {
    slug: "as-aventuras-de-joaozinho",
    name: "AS AVENTURAS DE JOÃOZINHO",
    type: "PRODUÇÃO",
    tagline: "NOVAS AVENTURAS ESTÃO CHEGANDO",
    description: "AS AVENTURAS DE JOÃOZINHO. Em breve, mais informações sobre esta produção da PPO Estúdios."
  },
  {
    slug: "patrulha-das-renas",
    name: "PATRULHA DAS RENAS",
    type: "FILME",
    collection: "NATAL",
    tagline: "UMA MISSÃO NATALINA",
    description: "PATRULHA DAS RENAS. Uma das histórias da seleção especial de Natal da PPO Estúdios. Mais detalhes em breve."
  },
  {
    slug: "operacao-natal",
    name: "OPERAÇÃO NATAL",
    type: "FILME",
    collection: "NATAL",
    tagline: "O NATAL ESTÁ EM JOGO",
    description: "OPERAÇÃO NATAL. Uma das histórias da seleção especial de Natal da PPO Estúdios. Mais detalhes em breve."
  },
  {
    slug: "os-guardioes-da-estrela-de-natal",
    name: "OS GUARDIÕES DA ESTRELA DE NATAL",
    type: "FILME",
    collection: "NATAL",
    tagline: "PROTEGENDO A MAGIA DO NATAL",
    description: "OS GUARDIÕES DA ESTRELA DE NATAL. Uma das histórias da seleção especial de Natal da PPO Estúdios. Mais detalhes em breve."
  },
  {
    slug: "duendes-em-apuros",
    name: "DUENDES EM APUROS",
    type: "FILME",
    collection: "NATAL",
    tagline: "CONFUSÃO NO POLO NORTE",
    description: "DUENDES EM APUROS. Uma das histórias da seleção especial de Natal da PPO Estúdios. Mais detalhes em breve."
  }];

// ========================================
// ESTADO DA APLICAÇÃO
// ========================================

let profiles = [];
let activeProfile = null;
let editingProfileId = null;
let toastTimer = null;

// ========================================
// AVISOS E TELAS
// ========================================

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

function showScreen(id) {
  [
    "profiles-screen",
    "profile-editor-screen",
    "streaming-app",
    "series-screen",
    "ppo-game-screen"
  ].forEach((screenId) => {
    const screen = $(screenId);
    if (screen) {
      screen.classList.toggle("is-hidden", screenId !== id);
    }
  });
}

function setBusy(form, busy) {
  const button = form.querySelector('button[type="submit"]');
  if (!button) return;

  button.disabled = busy;

  if (!button.dataset.originalText) {
    button.dataset.originalText = button.textContent;
  }

  button.textContent = busy
    ? "AGUARDE..."
    : button.dataset.originalText;
}

// ========================================
// SEGURANÇA DE TEXTO
// ========================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

// ========================================
// CATÁLOGO E CARTAZES
// ========================================

function renderPosters(targetId, items) {
  const target = $(targetId);
  if (!target) return;

  if (!items.length) {
    target.innerHTML =
      '<div class="empty-state">Nenhum título encontrado.</div>';
    return;
  }

  target.innerHTML = items.map((item) => `
    <article
      class="poster-card"
      tabindex="0"
      role="button"
      data-slug="${item.slug}"
      aria-label="Ver ${escapeHTML(item.name)}"
    >
      <img
        class="poster-image"
        src="assets/posters/${item.slug}${["pedro-prime-origens", "ditador-jp-a-verdade"].includes(item.slug) ? ".webp" : ".svg"}"
        alt="Cartaz de ${escapeHTML(item.name)}"
        loading="lazy"
      >
      <p class="poster-name">${escapeHTML(item.name)}</p>
      <p class="poster-meta">${item.type} · PPO ESTÚDIOS</p>
    </article>
  `).join("");
}

function renderCatalog(filter = "") {
  const query = filter.trim().toLocaleLowerCase("pt-BR");

  const filtered = TITLES.filter((title) =>
    `${title.name} ${title.type}`
      .toLocaleLowerCase("pt-BR")
      .includes(query)
  );

  renderPosters("all-titles", filtered);

  renderPosters(
    "series-titles",
    filtered.filter((title) => title.type === "SÉRIE")
  );

  renderPosters(
    "movie-titles",
    filtered.filter((title) => title.type === "FILME" && title.collection !== "NATAL")
  );

  renderPosters(
    "christmas-titles",
    filtered.filter((title) => title.collection === "NATAL")
  );

  const count = $("catalog-count");
  if (count) count.textContent = `${TITLES.length} PRODUÇÕES`;
}

function openSeriesPage(item) {
  const page = $("series-page-content");
  if (!page) return;
  const profileName = activeProfile?.name || localStorage.getItem("ppo-estudios-perfil-ativo-nome") || "PERFIL PPO";
  $("series-profile-name").textContent = `PERFIL: ${profileName.toLocaleUpperCase("pt-BR")}`;
  $("series-year").textContent = new Date().getFullYear();
  const episodes = Array.isArray(item.episodes) ? item.episodes : [];
  const cover = `assets/posters/${item.slug}.svg`;
  page.innerHTML = `
    <section class="series-hero">
      <img class="series-cover" src="${cover}" alt="Pôster ${escapeHTML(item.name)}">
      <div class="series-info">
        <p class="series-eyebrow">PPO ESTÚDIOS ORIGINAL • SÉRIE</p>
        <h1>${escapeHTML(item.name)}</h1>
        <p class="series-description">${escapeHTML(item.description)}</p>
        <span class="series-tagline">${escapeHTML(item.tagline || "UMA SÉRIE PPO ORIGINAL")}</span>
        <p class="series-profile-note">SUA CENTRAL PERSONALIZADA PPO • CATÁLOGO DE EPISÓDIOS</p>
      </div>
    </section>
    <section class="series-episodes-section">
      <div class="series-episodes-head"><div><p class="series-eyebrow">TEMPORADA 01</p><h2>EPISÓDIOS</h2></div><span>${episodes.length} EPISÓDIOS</span></div>
      <div class="series-episode-grid">${episodes.map((episode, i) => `
        <button class="series-episode-card" type="button" data-series-episode="${i}">
          <span class="series-episode-number">${String(i + 1).padStart(2, "0")}</span>
          <span class="series-episode-text"><strong>${escapeHTML(episode)}</strong><small>EPISÓDIO • PPO ESTÚDIOS</small></span>
        </button>`).join("")}</div>
      <div id="series-episode-details" class="series-episode-details" aria-live="polite"></div>
    </section>`;
  page.querySelectorAll("[data-series-episode]").forEach(button => button.addEventListener("click", () => {
    const episode = episodes[Number(button.dataset.seriesEpisode)];
    const details = $("series-episode-details");
    details.innerHTML = `<h3>${escapeHTML(episode)}</h3><p>Este episódio está cadastrado no catálogo da série. A reprodução será liberada quando o vídeo for publicado.</p>`;
    details.classList.add("visible");
    details.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }));
  showScreen("series-screen");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTitle(slug) {
  const item = TITLES.find((title) => title.slug === slug);
  if (!item) return;

  // Séries abrem dentro do próprio site, sem nova aba ou recarregamento.
  if (item.type === "SÉRIE") {
    openSeriesPage(item);
    return;
  }

  $("dialog-title").textContent = item.name;
  $("dialog-description").textContent = item.description;
  $("dialog-type").textContent =
    `${item.type} • ${item.tagline}`;

  const episodeSection = $("dialog-episodes");
  if (episodeSection) {
    if (Array.isArray(item.episodes)) {
      episodeSection.innerHTML = `
        <h3>EPISÓDIOS</h3>
        <ol class="episode-list">
          ${item.episodes.map((episode) => `<li>${escapeHTML(episode)}</li>`).join("")}
        </ol>
        <p class="episode-note">EPISÓDIOS DISPONÍVEIS PARA CONHECER — VÍDEOS EM BREVE.</p>
      `;
      episodeSection.classList.remove("is-hidden");
    } else {
      episodeSection.innerHTML = "";
      episodeSection.classList.add("is-hidden");
    }
  }
  const coming = document.querySelector(".dialog-coming");
  if (coming) coming.textContent = item.episodes
    ? "CATÁLOGO DE EPISÓDIOS • SEM REPRODUÇÃO DE VÍDEO"
    : "DETALHES DO FILME • REPRODUÇÃO EM BREVE";

  $("title-dialog").showModal();
}

document.addEventListener("click", (event) => {
  const card = event.target.closest(".poster-card");

  if (card) {
    openTitle(card.dataset.slug);
  }
});

document.addEventListener("keydown", (event) => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches(".poster-card")
  ) {
    event.preventDefault();
    openTitle(event.target.dataset.slug);
  }
});

// ========================================
// PERFIS
// ========================================

function loadProfiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_STORAGE_KEY) || "[]");
    profiles = Array.isArray(saved) ? saved : [];
  } catch {
    profiles = [];
  }

  renderProfiles();

  // Se já existem perfis, primeiro exibe a seleção.
  // Se for a primeira visita, abre diretamente a criação do primeiro perfil.
  if (profiles.length) {
    showScreen("profiles-screen");
  } else {
    openProfileEditor();
  }
}

function saveProfiles() {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profiles));
}

function renderProfiles() {
  const list = $("profiles-list");
  if (!list) return;

  list.innerHTML = profiles.map((profile) => `
    <button
      class="profile-card"
      type="button"
      data-profile-id="${profile.id}"
    >
      <span class="avatar">
        ${escapeHTML(
          profile.name.trim().charAt(0).toLocaleUpperCase("pt-BR")
        )}
      </span>
      <strong>${escapeHTML(profile.name)}</strong>
      <small>${escapeHTML(languageLabel(profile.language))}</small>
    </button>
  `).join("") + `
    <button class="profile-card" type="button" id="new-profile-card">
      <span class="avatar add">＋</span>
      <strong>Adicionar perfil</strong>
      <small>Criar novo perfil</small>
    </button>
  `;

  list.querySelectorAll("[data-profile-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectProfile(button.dataset.profileId);
    });
  });

  $("new-profile-card").addEventListener("click", () => {
    openProfileEditor();
  });
}

function selectProfile(id) {
  activeProfile = profiles.find((profile) => profile.id === id);

  if (!activeProfile) return;

  localStorage.setItem("ppo-estudios-perfil-ativo", activeProfile.id);
  $("profile-label").textContent = activeProfile.name;
  $("profile-button")?.setAttribute("aria-label", `Perfil ativo: ${activeProfile.name}`);

  $("profile-initial").textContent =
    activeProfile.name.trim()
      .charAt(0)
      .toLocaleUpperCase("pt-BR");

  renderCatalog();
  showScreen("streaming-app");
}

function openProfileEditor(profile = null) {
  editingProfileId = profile?.id || null;

  $("profile-editor-title").textContent =
    profile ? "Configurações do perfil" : "Adicionar perfil";

  const saveButton = $("profile-save-button");
  if (saveButton) {
    saveButton.textContent = profile ? "SALVAR ALTERAÇÕES" : "CRIAR PERFIL";
  }

  $("profile-name").value = profile?.name || "";
  $("profile-language").value = profile?.language || "pt-BR";
  $("profile-birthday").value = profile?.birth_date || "";

  $("delete-profile").classList.toggle("is-hidden", !profile);

  showScreen("profile-editor-screen");
}

$("add-profile").addEventListener("click", () => {
  openProfileEditor();
});

// Atalhos do cabeçalho: editar o perfil atual ou trocar de perfil.
$("profile-settings")?.addEventListener("click", () => {
  if (!activeProfile || activeProfile.id === "public-visitor") {
    showToast("Selecione ou crie um perfil primeiro.");
    showScreen("profiles-screen");
    return;
  }
  openProfileEditor(activeProfile);
});

$("change-profile")?.addEventListener("click", () => {
  activeProfile = null;
  renderProfiles();
  showScreen("profiles-screen");
});

// O catálogo é público: o identificador "Visitante" é automático e não abre cadastro.

$("cancel-profile").addEventListener("click", () => {
  if (activeProfile) {
    showScreen("streaming-app");
  } else {
    showScreen("profiles-screen");
  }
});

// ========================================
// SALVAR PERFIL
// ========================================

$("profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const payload = {
    id: editingProfileId || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name: $("profile-name").value.trim(),
    language: $("profile-language").value,
    birth_date: $("profile-birthday").value
  };
  if (!payload.name || !payload.birth_date) {
    showToast("Preencha todos os campos.");
    return;
  }
  if (editingProfileId) {
    profiles = profiles.map((profile) => profile.id === editingProfileId ? payload : profile);
  } else {
    profiles.push(payload);
  }
  saveProfiles();
  editingProfileId = null;
  showToast("Perfil salvo neste dispositivo!");
  selectProfile(payload.id);
});

// ========================================
// EXCLUIR PERFIL
// ========================================

$("delete-profile").addEventListener("click", () => {
  if (!editingProfileId || !confirm("Tem certeza de que deseja excluir este perfil?")) return;
  profiles = profiles.filter((profile) => profile.id !== editingProfileId);
  saveProfiles();
  activeProfile = null;
  editingProfileId = null;
  showToast("Perfil excluído deste dispositivo.");
  if (profiles.length) {
    renderProfiles();
    showScreen("profiles-screen");
  } else {
    openProfileEditor();
  }
});

$("sign-out").addEventListener("click", () => {
  activeProfile = null;
  renderProfiles();
  showScreen("profiles-screen");
});

// ========================================
// PESQUISA
// ========================================

// Cenas exclusivas de Pedro Prime — vídeo hospedado junto aos arquivos do site.
const exclusiveScenesDialog = $("exclusive-scenes-dialog");
const exclusiveScenesVideo = $("exclusive-scenes-video");

$("open-exclusive-scenes")?.addEventListener("click", () => {
  if (!exclusiveScenesDialog) return;
  exclusiveScenesDialog.showModal();
});

function closeExclusiveScenes() {
  if (exclusiveScenesVideo) {
    exclusiveScenesVideo.pause();
    exclusiveScenesVideo.currentTime = 0;
  }
  if (exclusiveScenesDialog?.open) exclusiveScenesDialog.close();
}

$("close-exclusive-scenes")?.addEventListener("click", closeExclusiveScenes);
exclusiveScenesDialog?.addEventListener("click", (event) => {
  if (event.target === exclusiveScenesDialog) closeExclusiveScenes();
});
exclusiveScenesDialog?.addEventListener("close", () => {
  if (exclusiveScenesVideo) {
    exclusiveScenesVideo.pause();
    exclusiveScenesVideo.currentTime = 0;
  }
});

$("search-button").addEventListener("click", () => {
  const panel = $("search-panel");

  panel.classList.toggle("is-hidden");

  if (!panel.classList.contains("is-hidden")) {
    $("catalog-search").focus();
  }
});

$("catalog-search").addEventListener("input", (event) => {
  renderCatalog(event.target.value);
});

$("clear-search").addEventListener("click", () => {
  $("catalog-search").value = "";
  renderCatalog();
  $("catalog-search").focus();
});

$("series-back")?.addEventListener("click", () => {
  showScreen("streaming-app");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
$("series-brand-home")?.addEventListener("click", (event) => {
  event.preventDefault();
  showScreen("streaming-app");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ========================================
// ANO DO RODAPÉ
// ========================================


// PPO PLAY — hub de navegação estilo console
(() => {
  const $ = id => document.getElementById(id);
  const screen = $('ppo-play-screen');
  if (!screen) return;
  let selected = 'campaign';
  let soundOn = false;
  const gameData = {
    campaign: {title:'PEDRO PRIME',subtitle:'A GUERRA DOS MUNDOS',description:'Reúna a Força Prime e atravesse mundos em uma campanha de ação e aventura 2D.',detail:'Pedro Prime: A Guerra dos Mundos',text:'Escolha seu herói, avance pelas missões e descubra uma ameaça que atravessa universos.',index:'01'},
    adventure: {title:'JOGO DA PPO',subtitle:'VALE DAS ORIGENS',description:'Explore o Vale das Origens, descubra recursos e enfrente criaturas sombrias.',detail:'Jogo da PPO: Vale das Origens',text:'Explore o mundo, complete objetivos e desenvolva seu personagem.',index:'02'}
  };
  function openHub(){
    screen.classList.remove('is-hidden');
    document.body.classList.add('ppoh-active');
    $('streaming-app')?.classList.add('is-hidden');
    $('series-screen')?.classList.add('is-hidden');
    $('ppo-game-screen')?.classList.add('is-hidden');
    $('ppo-game2-screen')?.classList.add('is-hidden');
    showGame(selected);
  }
  function closeHub(){
    screen.classList.add('is-hidden');
    document.body.classList.remove('ppoh-active');
    $('streaming-app')?.classList.remove('is-hidden');
    window.scrollTo(0,0);
  }
  function showGame(key){
    selected=key;
    const d=gameData[key];
    $('ppoh-feature-title').textContent=d.title;
    $('ppoh-feature-subtitle').textContent=d.subtitle;
    $('ppoh-feature-description').textContent=d.description;
    $('ppoh-detail-title').textContent=d.detail;
    $('ppoh-detail-text').textContent=d.text;
    $('ppoh-index').textContent=d.index;
    $('ppoh-hero').style.backgroundImage=key==='campaign'
      ? 'linear-gradient(90deg,#06152af7 0%,#06152ad9 40%,#06152a25 100%),url("assets/posters/pedro-prime-origens.webp")'
      : 'linear-gradient(90deg,#06152af7 0%,#06152ad9 40%,#06152a25 100%),url("assets/game/cavaleiro-sombrio.webp")';
    document.querySelectorAll('.ppoh-game-tile').forEach(tile=>{
      const active=tile.dataset.ppohGame===key;
      tile.classList.toggle('is-selected',active);
      tile.setAttribute('aria-selected',String(active));
    });
  }
  function showTab(name){
    document.querySelectorAll('[data-ppoh-panel]').forEach(p=>p.classList.toggle('is-hidden',p.dataset.ppohPanel!==name));
    document.querySelectorAll('[data-ppoh-tab]').forEach(b=>b.classList.toggle('is-active',b.dataset.ppohTab===name));
  }
  function launchSelected(){
    closeHub();
    if(selected==='campaign') $('open-ppo-game-2')?.click();
    else $('open-ppo-game')?.click();
  }
  $('open-ppo-play')?.addEventListener('click',openHub);
  $('ppoh-exit')?.addEventListener('click',closeHub);
  $('ppoh-control-home')?.addEventListener('click',closeHub);
  $('ppoh-play-selected')?.addEventListener('click',launchSelected);
  document.querySelectorAll('[data-ppoh-game]').forEach(tile=>{
    tile.addEventListener('click',()=>showGame(tile.dataset.ppohGame));
    tile.addEventListener('dblclick',launchSelected);
  });
  document.querySelectorAll('[data-ppoh-tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.ppohTab)));
  document.querySelectorAll('[data-ppoh-tab-jump]').forEach(b=>b.addEventListener('click',()=>{$('ppoh-control').classList.add('is-hidden');showTab(b.dataset.ppohTabJump);}));
  $('ppoh-more')?.addEventListener('click',()=>$('ppoh-details').scrollIntoView({behavior:'smooth',block:'center'}));
  $('ppoh-control-open')?.addEventListener('click',()=>$('ppoh-control').classList.toggle('is-hidden'));
  $('ppoh-control-open-bottom')?.addEventListener('click',()=>$('ppoh-control').classList.toggle('is-hidden'));
  $('ppoh-control-close')?.addEventListener('click',()=>$('ppoh-control').classList.add('is-hidden'));
  document.querySelectorAll('[data-ppoh-theme]').forEach(b=>b.addEventListener('click',()=>{
    screen.classList.remove('ppoh-violet','ppoh-gold');
    if(b.dataset.ppohTheme==='violet')screen.classList.add('ppoh-violet');
    if(b.dataset.ppohTheme==='gold')screen.classList.add('ppoh-gold');
  }));
  $('ppoh-profile')?.addEventListener('change',e=>{const name=$('ppoh-profile-name');if(name)name.textContent=e.target.value;const avatar=name?.closest('.ppoh-user')?.querySelector('.ppoh-avatar');if(avatar)avatar.textContent=e.target.value.charAt(0);});
  $('ppoh-sound-toggle')?.addEventListener('click',e=>{soundOn=!soundOn;e.currentTarget.textContent=soundOn?'ATIVADO':'DESATIVADO';e.currentTarget.setAttribute('aria-pressed',String(soundOn));});
  window.addEventListener('keydown',e=>{
    if(screen.classList.contains('is-hidden'))return;
    if(e.key==='Escape'){
      if(!$('ppoh-control').classList.contains('is-hidden'))$('ppoh-control').classList.add('is-hidden');
      else closeHub();
      return;
    }
    if(['ArrowLeft','ArrowRight'].includes(e.key)&&!document.querySelector('[data-ppoh-panel="games"]').classList.contains('is-hidden')){
      e.preventDefault();showGame(selected==='campaign'?'adventure':'campaign');
    }
    if(e.key==='Enter'&&document.activeElement?.classList.contains('ppoh-game-tile'))launchSelected();
  });
})();

$("year").textContent = new Date().getFullYear();

// ========================================
// INICIALIZAÇÃO
// ========================================

function boot() {
  renderCatalog();

  [
    "auth-screen",
    "profiles-screen",
    "profile-editor-screen",
    "streaming-app",
    "series-screen",
    "ppo-game-screen"
  ].forEach((screenId) => {
    const screen = $(screenId);
    if (screen) screen.classList.add("is-hidden");
  });

  // Os perfis ficam salvos neste navegador. Não apaga nem recria os dados
  // quando o site é atualizado ou publicado novamente no GitHub Pages.
  loadProfiles();
}


// ========================================
// ANIMAÇÃO DE ABERTURA
// ========================================

const splash = $("splash");
const splashAudio = $("splash-audio");
let splashAudioStarted = false;

function startSplashAudio() {
  if (!splashAudio || splashAudioStarted) return;
  if (splash && (!splash.isConnected || splash.classList.contains("splash-out"))) return;
  splashAudio.volume = 0.62;
  const playback = splashAudio.play();
  if (playback && typeof playback.then === "function") {
    playback.then(() => {
      splashAudioStarted = true;
    }).catch(() => {
      // Navegadores podem bloquear áudio automático; tentamos novamente
      // na primeira interação real do visitante.
    });
  }
}

let splashDismissed = false;
function dismissSplash() {
  if (!splash || splashDismissed) return;
  splashDismissed = true;
  splash.classList.add("splash-out");
  splash.style.opacity = "0";
  setTimeout(() => splash.remove(), 750);
}

// A abertura não pode bloquear o site caso algum recurso demore a carregar.
window.addEventListener("load", () => {
  startSplashAudio();
  setTimeout(dismissSplash, 1400);
});
// Fallback independente do evento load (rede lenta, áudio ou recurso externo).
setTimeout(dismissSplash, 5000);

["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
  window.addEventListener(eventName, startSplashAudio, { once: true, passive: true });
});

boot();


// ========================================
// JOGO DA PPO — aventura 2D top-down
// ========================================
(() => {
  const screen = $("ppo-game-screen");
  const canvas = $("ppo-game-canvas");
  if (!screen || !canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height, TILE = 48;
  const roster = [
    {name:"Simon Brooks (Vanguard)",icon:"SB",color:"#9ba8b8",speed:3.0},
    {name:"Homem de Prata",icon:"HP",color:"#c5d2df",speed:3.0},
    {name:"Tortugon",icon:"T",color:"#72a94a",speed:2.6},
    {name:"Capitão Helix",icon:"CH",color:"#e9e9ed",speed:3.1},
    {name:"Targon",icon:"TG",color:"#587c55",speed:2.4},
    {name:"Krag",icon:"KR",color:"#718b9a",speed:2.5},
    {name:"Valter",icon:"VA",color:"#f0f0ed",speed:2.9},
    {name:"Sir Barnabé",icon:"SB",color:"#d7bd76",speed:3.0},
    {name:"Piper",icon:"PI",color:"#a87c55",speed:2.8},
    {name:"Kael",icon:"KA",color:"#416d9a",speed:3.2},
    {name:"Mãe de Ruckus",icon:"MR",color:"#98735e",speed:2.7}
  ];
  const saved = (()=>{try{return JSON.parse(localStorage.getItem("ppo-game-save")||"{}")}catch{return {}}})();
  let selected = Math.max(0,Math.min(roster.length-1,Number(saved.character)||0));
  let player = {x:W/2,y:H/2,hp:100,energy:100,xp:saved.xp||0,coins:saved.coins||0,level:saved.level||1,wood:saved.wood||0,stone:saved.stone||0,herb:saved.herb||0,crystal:saved.crystal||0,kills:saved.kills||0};
  let camera={x:0,y:0}, keys={}, monsters=[], drops=[], trees=[], rocks=[], herbs=[], gameRunning=false, last=0, toastTimer=0, attackFlash=0, walkPhase=0, facing=1;
  const destinations=["Flight Bury","Crownbay City","New City","Pelagia","Reino de Abissaria","Planeta de Kronax","Planeta de Erebus"];
  let currentLocation="Vale das Origens";
  const knightArt = new Image();
  knightArt.src = "assets/game/cavaleiro-sombrio.webp";
  const world={w:2600,h:1900};
  const buildings=[
    {x:1280,y:390,type:"castle"},{x:740,y:1120,type:"house"},{x:930,y:1160,type:"house"},
    {x:1840,y:1050,type:"tower"},{x:2050,y:480,type:"ruin"},{x:380,y:1450,type:"house"}
  ];
  let questDone=player.kills>=3;
  const rand=(a,b)=>Math.random()*(b-a)+a;
  function buildWorld(){
    monsters=[];drops=[];trees=[];rocks=[];herbs=[];
    const clearOfBuildings=(x,y,pad=150)=>buildings.every(b=>Math.hypot(x-b.x,y-b.y)>pad);
    for(let i=0;i<105;i++){let x=rand(70,world.w-70),y=rand(70,world.h-70);if(clearOfBuildings(x,y,125))trees.push({x,y,r:rand(19,29)});}
    for(let i=0;i<58;i++){let x=rand(60,world.w-60),y=rand(60,world.h-60);if(clearOfBuildings(x,y,75))rocks.push({x,y,r:rand(12,19)});}
    for(let i=0;i<70;i++){let x=rand(40,world.w-40),y=rand(40,world.h-40);if(clearOfBuildings(x,y,65))herbs.push({x,y,taken:false});}
    for(let i=0;i<24;i++) spawnMonster();
  }
  function spawnMonster(){monsters.push({x:rand(100,world.w-100),y:rand(100,world.h-100),hp:40,max:40,alive:true,hit:0,cd:0});}
  function save(){
    localStorage.setItem("ppo-game-save",JSON.stringify({...player,character:selected}));
    $("game-save-status").textContent="PROGRESSO SALVO";
  }
  function notify(msg){
    const el=$("game-toast");el.textContent=msg;el.classList.add("show");
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2100);
  }
  function updateHud(){
    const c=roster[selected];
    $("game-location").textContent=currentLocation.toUpperCase();
    $("game-avatar").textContent=c.icon;$("game-avatar").style.background=`linear-gradient(145deg,${c.color},#17251d)`;$("game-player-name").textContent=c.name;
    $("game-health-label").textContent=`${Math.ceil(player.hp)} / 100`;
    $("game-health-bar").style.width=`${player.hp}%`;
    $("game-energy-label").textContent=`${Math.ceil(player.energy)} / 100`;
    $("game-energy-bar").style.width=`${player.energy}%`;
    $("game-level").textContent=player.level;$("game-xp").textContent=player.xp;
    $("game-coins").textContent=player.coins;
    $("res-wood").textContent=player.wood;$("res-stone").textContent=player.stone;
    $("res-herb").textContent=player.herb;$("res-crystal").textContent=player.crystal;
    $("game-quest-title").textContent=questDone?"O vale está protegido":"O primeiro chamado";
    $("game-quest-text").textContent=questDone?"Você derrotou as criaturas. Continue explorando e reúna recursos.":`Derrote 3 criaturas sombrias. Progresso: ${Math.min(3,player.kills)}/3.`;
    $("game-objective").textContent=questDone?"Explore e descubra novos recursos.":`Criaturas derrotadas: ${Math.min(3,player.kills)}/3`;
  }
  const characterSelect = $("game-character-select");
  if (characterSelect) {
    characterSelect.innerHTML = roster.map((c,i)=>`<option value="${i}">${c.name}</option>`).join("");
    characterSelect.value = String(selected);
    characterSelect.addEventListener("change",()=>{
      selected = Number(characterSelect.value)||0;
      updateHud();save();notify(`${roster[selected].name} escolhido!`);
    });
  }
  const starMap=$("game-star-map"), characterGallery=$("game-character-gallery"), achievementsPanel=$("game-achievements");
  function closePanels(){[starMap,characterGallery,achievementsPanel].forEach(el=>el?.classList.add("is-hidden"));}
  function openPanel(el){closePanels();el?.classList.remove("is-hidden");}
  function renderGallery(){
    const grid=$("game-character-grid"); if(!grid)return;
    grid.innerHTML=Array.from({length:70},(_,i)=>{
      const c=roster[i];
      return `<button type="button" class="character-tile ${c?"unlocked":"locked"}" data-character="${i}" ${c?"":"disabled"}><span>${c?c.icon:"?"}</span><b>${c?c.name:"Personagem desconhecido"}</b><small>${c?"DISPONÍVEL":"BLOQUEADO · EXPLORE O UNIVERSO"}</small></button>`;
    }).join("");
    grid.querySelectorAll("[data-character]").forEach(btn=>btn.addEventListener("click",()=>{selected=Number(btn.dataset.character);characterSelect.value=String(selected);updateHud();save();closePanels();notify(`${roster[selected].name} selecionado!`);}));
  }
  function travelTo(place){
    if(place==="Planeta de Erebus"&&player.level<200){notify("Acesso bloqueado: alcance o Nível 200 para entrar em Erebus.");return;}
    currentLocation=place; player.x=world.w/2;player.y=world.h/2;camera.x=0;camera.y=0;
    closePanels();updateHud();save();notify(`NAVE EM ROTA · ${place.toUpperCase()}`);
  }
  $("game-open-map")?.addEventListener("click",()=>openPanel(starMap));
  $("game-open-characters")?.addEventListener("click",()=>{renderGallery();openPanel(characterGallery);});
  $("game-open-achievements")?.addEventListener("click",()=>{const box=$("game-achievement-list");if(box)box.innerHTML=`<p>🏆 Primeiros passos — explore o Vale das Origens</p><p>${player.kills>=3?"🏆":"🔒"} Caçador — derrote 3 criaturas (${Math.min(3,player.kills)}/3)</p><p>${player.level>=200?"🏆":"🔒"} Além dos limites — alcance o nível 200 (${player.level}/200)</p><p>💰 Tesouro acumulado — ${player.coins} moedas</p>`;openPanel(achievementsPanel);});
  document.querySelectorAll("[data-destination]").forEach(btn=>btn.addEventListener("click",()=>travelTo(btn.dataset.destination)));
  document.querySelectorAll("[data-panel-close]").forEach(btn=>btn.addEventListener("click",closePanels));
  window.addEventListener("keydown",e=>{if(!gameRunning)return;const k=e.key.toLowerCase();if(k==="t"){renderGallery();openPanel(characterGallery);}if(k==="p"){$("game-open-achievements")?.click();}if(k==="m"){$("game-open-map")?.click();}if(k==="escape")closePanels();});
  function startGame(){
    screen.classList.remove("is-hidden");$("streaming-app").classList.add("is-hidden");$("series-screen").classList.add("is-hidden");
    gameRunning=true;last=performance.now();updateHud();requestAnimationFrame(loop);
  }
  $("open-ppo-game")?.addEventListener("click",startGame);
  $("game-back")?.addEventListener("click",()=>{gameRunning=false;save();screen.classList.add("is-hidden");$("streaming-app").classList.remove("is-hidden");window.scrollTo(0,0)});
  $("game-reset")?.addEventListener("click",()=>{if(!confirm("Recomeçar do início? Todo o progresso salvo será apagado."))return;localStorage.removeItem("ppo-game-save");player={x:W/2,y:H/2,hp:100,energy:100,xp:0,coins:0,level:1,wood:0,stone:0,herb:0,crystal:0,kills:0};selected=0;questDone=false;buildWorld();updateHud();notify("Uma nova aventura começa!");});
  function setMove(name,on){keys[name]=on;}
  window.addEventListener("keydown",e=>{
    const k=e.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k))e.preventDefault();
    if(k==="w"||k==="arrowup")keys.up=true;if(k==="s"||k==="arrowdown")keys.down=true;
    if(k==="a"||k==="arrowleft")keys.left=true;if(k==="d"||k==="arrowright")keys.right=true;
    if(k===" "&&!e.repeat)attack();if(k==="e"&&!e.repeat)interact();
  });
  window.addEventListener("keyup",e=>{const k=e.key.toLowerCase();if(k==="w"||k==="arrowup")keys.up=false;if(k==="s"||k==="arrowdown")keys.down=false;if(k==="a"||k==="arrowleft")keys.left=false;if(k==="d"||k==="arrowright")keys.right=false;});
  document.querySelectorAll("[data-move]").forEach(btn=>{
    const key=btn.dataset.move;
    btn.addEventListener("pointerdown",e=>{e.preventDefault();setMove(key,true);btn.setPointerCapture?.(e.pointerId)});
    ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>btn.addEventListener(ev,()=>setMove(key,false)));
  });
  $("mobile-attack")?.addEventListener("pointerdown",e=>{e.preventDefault();attack()});
  $("mobile-interact")?.addEventListener("pointerdown",e=>{e.preventDefault();interact()});
  function attack(){
    if(!gameRunning||player.energy<8)return;
    player.energy-=8;attackFlash=12;
    let target=null,dist=72;
    monsters.forEach(m=>{if(!m.alive)return;const d=Math.hypot(m.x-player.x,m.y-player.y);if(d<dist){dist=d;target=m;}});
    if(target){target.hp-=25+(player.level-1)*3;target.hit=10;if(target.hp<=0){target.alive=false;player.kills++;player.xp+=20;player.coins+=5;drops.push({x:target.x,y:target.y,type:Math.random()<.5?"crystal":"coin"});if(player.xp>=player.level*60){player.xp=0;player.level++;player.hp=100;notify("SUBIU DE NÍVEL! Vida restaurada.");}else notify("Criatura derrotada! +20 XP e +5 moedas.");if(player.kills>=3&&!questDone){questDone=true;notify("MISSÃO CONCLUÍDA! O Vale das Origens está mais seguro.");}if(monsters.filter(m=>m.alive).length<12)spawnMonster();}}
    updateHud();save();
  }
  function interact(){
    let nearest=null,d=100,type="";
    [...trees.map(o=>({...o,type:"tree"})),...rocks.map(o=>({...o,type:"rock"})),...herbs.filter(o=>!o.taken).map(o=>({...o,type:"herb"})),...drops.map(o=>({...o,type:"drop"}))].forEach(o=>{const n=Math.hypot(o.x-player.x,o.y-player.y);if(n<d){d=n;nearest=o;type=o.type;}});
    if(!nearest){notify("Chegue mais perto de uma árvore, pedra ou recurso.");return;}
    if(type==="tree"){player.wood+=2;trees.splice(trees.findIndex(o=>o.x===nearest.x&&o.y===nearest.y),1);notify("+2 madeiras coletadas.");}
    if(type==="rock"){player.stone+=2;rocks.splice(rocks.findIndex(o=>o.x===nearest.x&&o.y===nearest.y),1);notify("+2 pedras coletadas.");}
    if(type==="herb"){const h=herbs.find(o=>o.x===nearest.x&&o.y===nearest.y);if(h)h.taken=true;player.herb++;player.hp=Math.min(100,player.hp+12);notify("Erva medicinal coletada. +12 de vida.");}
    if(type==="drop"){const ix=drops.findIndex(o=>o.x===nearest.x&&o.y===nearest.y);const item=drops.splice(ix,1)[0];if(item.type==="crystal"){player.crystal++;notify("+1 cristal sombrio.");}else{player.coins+=3;notify("+3 moedas.");}}
    updateHud();save();
  }
  function drawCharacter(x,y,index,step=0){
    const c=roster[index], bob=Math.sin(step/5)*2;
    ctx.save();ctx.translate(x,y+bob);
    ctx.fillStyle="#10181288";ctx.beginPath();ctx.ellipse(0,17,17,7,0,0,Math.PI*2);ctx.fill();
    // Pernas articuladas: o balanço acompanha a velocidade real do personagem.
    const stride=Math.sin(step)*5, legColor=(index===2||index===4)?"#426b32":"#242b35";
    ctx.strokeStyle=legColor;ctx.lineWidth=6;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(-5,4);ctx.lineTo(-6+stride,14);ctx.moveTo(5,4);ctx.lineTo(6-stride,14);ctx.stroke();
    ctx.strokeStyle="#17191e";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-6+stride,14);ctx.lineTo(-10+stride,17);ctx.moveTo(6-stride,14);ctx.lineTo(10-stride,17);ctx.stroke();
    // capa
    ctx.fillStyle=index===0?"#24202f":index===1?"#536b83":index===2||index===4?"#4c7138":"#743b35";
    ctx.beginPath();ctx.moveTo(-10,-9);ctx.lineTo(-17,12);ctx.lineTo(16,12);ctx.lineTo(10,-9);ctx.closePath();ctx.fill();
    // tronco / armadura
    ctx.fillStyle=c.color;ctx.strokeStyle="#202a2c";ctx.lineWidth=2;
    if(index===2||index===4){ctx.fillStyle="#5d873c";ctx.beginPath();ctx.ellipse(0,-1,16,13,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle="#8cb85a";ctx.beginPath();ctx.ellipse(0,-1,10,9,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#36532b";ctx.beginPath();ctx.moveTo(-7,-7);ctx.lineTo(7,7);ctx.moveTo(7,-7);ctx.lineTo(-7,7);ctx.stroke();}
    else {ctx.fillStyle=index===6?"#202a36":index===7?"#d7c28b":c.color;ctx.beginPath();ctx.roundRect(-11,-12,22,23,5);ctx.fill();ctx.stroke();ctx.fillStyle="#e0c77c";ctx.fillRect(-8,-5,16,3);}
    // braços
    ctx.fillStyle=c.color;ctx.fillRect(-16,-9,6,15);ctx.fillRect(10,-9,6,15);
    // cabeça e rosto
    ctx.fillStyle=index===2||index===4?"#78a84a":index===6?"#d9e0e4":index===7?"#e7c98b":index===9?"#718b9a":"#d4b69a";
    ctx.beginPath();ctx.ellipse(0,-17,9,10,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#30343a";ctx.stroke();
    ctx.fillStyle="#20242a";ctx.fillRect(-4,-19,2,2);ctx.fillRect(3,-19,2,2);
    // elmos / acessórios distintos
    if(index===0||index===1){ctx.fillStyle=index===0?"#303945":"#b9c6d0";ctx.beginPath();ctx.moveTo(-10,-18);ctx.lineTo(-7,-29);ctx.lineTo(0,-32);ctx.lineTo(8,-28);ctx.lineTo(10,-18);ctx.closePath();ctx.fill();ctx.fillStyle="#e1bd69";ctx.fillRect(-7,-20,14,3);}
    if(index===3){ctx.fillStyle="#a83238";ctx.fillRect(-10,-25,20,5);ctx.fillRect(-4,-30,8,5);}
    if(index===6){ctx.fillStyle="#111923";ctx.beginPath();ctx.ellipse(0,-25,11,7,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#e6e8e8";ctx.fillRect(-4,-12,8,9);}
    if(index===7){ctx.fillStyle="#282323";ctx.fillRect(-9,-30,18,4);ctx.fillRect(-6,-39,12,10);}
    if(index===8){ctx.strokeStyle="#d69a42";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-17,12,Math.PI,Math.PI*2);ctx.stroke();ctx.fillStyle="#59636a";ctx.fillRect(-5,-6,10,5);}
    if(index===9){ctx.fillStyle="#91a8b5";ctx.beginPath();ctx.moveTo(-9,-24);ctx.lineTo(-5,-34);ctx.lineTo(0,-26);ctx.lineTo(5,-34);ctx.lineTo(10,-24);ctx.fill();}
    ctx.restore();
  }
  function drawBuilding(b){
    const x=b.x-camera.x,y=b.y-camera.y;
    if(x<-220||x>W+220||y<-200||y>H+200)return;
    ctx.save();ctx.translate(x,y);
    ctx.fillStyle="#10171366";ctx.beginPath();ctx.ellipse(0,55,b.type==="castle"?150:75,28,0,0,Math.PI*2);ctx.fill();
    if(b.type==="castle"){
      // muralhas e torreões do castelo
      ctx.fillStyle="#777d7b";ctx.fillRect(-132,-12,264,82);ctx.fillStyle="#a5aaa2";ctx.fillRect(-120,-20,240,12);
      for(let i=-112;i<=108;i+=32){ctx.fillStyle="#c0c2b9";ctx.fillRect(i,-29,16,14);}
      ctx.fillStyle="#8c938e";ctx.fillRect(-92,-115,48,185);ctx.fillRect(44,-115,48,185);ctx.fillRect(-35,-82,70,152);
      ctx.fillStyle="#555f61";ctx.beginPath();ctx.moveTo(-100,-115);ctx.lineTo(-68,-164);ctx.lineTo(-36,-115);ctx.fill();ctx.beginPath();ctx.moveTo(36,-115);ctx.lineTo(68,-164);ctx.lineTo(100,-115);ctx.fill();ctx.beginPath();ctx.moveTo(-40,-82);ctx.lineTo(0,-139);ctx.lineTo(40,-82);ctx.fill();
      ctx.fillStyle="#292e31";ctx.fillRect(-17,25,34,45);ctx.fillStyle="#d8b96e";ctx.fillRect(-4,-60,8,13);ctx.fillRect(-72,-90,8,12);ctx.fillRect(64,-90,8,12);
      ctx.fillStyle="#8b2833";ctx.fillRect(-2,-180,4,38);ctx.beginPath();ctx.moveTo(2,-180);ctx.lineTo(42,-168);ctx.lineTo(2,-156);ctx.fill();
    }else if(b.type==="tower"){
      ctx.fillStyle="#777e7c";ctx.fillRect(-32,-80,64,140);ctx.fillStyle="#4a5558";ctx.beginPath();ctx.moveTo(-42,-80);ctx.lineTo(0,-135);ctx.lineTo(42,-80);ctx.fill();ctx.fillStyle="#20272b";ctx.fillRect(-9,20,18,40);ctx.fillRect(-6,-50,12,20);
    }else if(b.type==="ruin"){
      ctx.fillStyle="#777c78";ctx.fillRect(-75,-5,24,70);ctx.fillRect(51,-5,24,70);ctx.fillRect(-75,-18,150,18);ctx.fillRect(-55,-70,18,55);ctx.fillRect(38,-80,18,62);ctx.fillStyle="#252d2c";ctx.fillRect(-8,18,16,47);
    }else{
      ctx.fillStyle="#98734e";ctx.fillRect(-45,-8,90,68);ctx.fillStyle="#71483b";ctx.beginPath();ctx.moveTo(-55,-8);ctx.lineTo(0,-55);ctx.lineTo(55,-8);ctx.closePath();ctx.fill();ctx.fillStyle="#302a27";ctx.fillRect(-10,22,20,38);ctx.fillStyle="#d9bb78";ctx.fillRect(-34,8,15,18);ctx.fillRect(19,8,15,18);
    }
    ctx.restore();
  }
  function drawWorld(){
    // chão natural com variação de grama, terra e pequenas pedras
    const terrain={"Vale das Origens":"#416d3d","Flight Bury":"#394b42","Crownbay City":"#242b39","New City":"#343b43","Pelagia":"#315b68","Reino de Abissaria":"#174f61","Planeta de Kronax":"#55443c","Planeta de Erebus":"#332b3b"};
    ctx.fillStyle=terrain[currentLocation]||"#416d3d";ctx.fillRect(0,0,W,H);
    if(currentLocation!=="Vale das Origens") {ctx.fillStyle="#07111b66";ctx.fillRect(0,0,W,H);ctx.fillStyle="#e4d6ad";ctx.font="bold 18px sans-serif";ctx.textAlign="left";ctx.fillText(currentLocation.toUpperCase(),22,34);}
    const ox=-camera.x%48,oy=-camera.y%48;
    for(let y=oy;y<H;y+=48)for(let x=ox;x<W;x+=48){
      const wx=Math.floor((x+camera.x)/48),wy=Math.floor((y+camera.y)/48),seed=(wx*73856093^wy*19349663)>>>0;
      ctx.fillStyle=(seed%5===0)?"#497844":(seed%3===0)?"#3e693a":"#456f3d";ctx.fillRect(x,y,48,48);
      for(let j=0;j<5;j++){const px=x+((seed>>(j*3))%43)+2,py=y+((seed>>(j*4+5))%43)+2;ctx.fillStyle=j%2?"#82a95a55":"#233f2b55";ctx.fillRect(px,py,2,4);}
    }
    // estrada principal com bordas de cascalho
    ctx.lineCap="round";ctx.strokeStyle="#756447";ctx.lineWidth=76;ctx.beginPath();ctx.moveTo(-camera.x+0,-camera.y+920);ctx.bezierCurveTo(500-camera.x,700-camera.y,600-camera.x,1200-camera.y,1300-camera.x,900-camera.y);ctx.bezierCurveTo(1800-camera.x,650-camera.y,1900-camera.x,1250-camera.y,2600-camera.x,820-camera.y);ctx.stroke();
    ctx.strokeStyle="#b69b69";ctx.lineWidth=61;ctx.beginPath();ctx.moveTo(-camera.x+0,-camera.y+920);ctx.bezierCurveTo(500-camera.x,700-camera.y,600-camera.x,1200-camera.y,1300-camera.x,900-camera.y);ctx.bezierCurveTo(1800-camera.x,650-camera.y,1900-camera.x,1250-camera.y,2600-camera.x,820-camera.y);ctx.stroke();
    buildings.forEach(drawBuilding);
    // Marcos urbanos próprios para cada destino: silhuetas e pontos de luz ao fundo.
    if(currentLocation!=="Vale das Origens"){
      const skyline=currentLocation==="Crownbay City"||currentLocation==="New City"||currentLocation==="Flight Bury";
      if(skyline){
        for(let i=0;i<13;i++){
          const sx=((i*137-camera.x*.22)%(W+150))-70, sh=70+((i*53)%115);
          ctx.fillStyle=currentLocation==="Crownbay City"?"#101522":"#17262c";
          ctx.fillRect(sx,90,48,sh);
          ctx.fillStyle=currentLocation==="Crownbay City"?"#d2ae6a88":"#8bc6c088";
          for(let wy=102;wy<90+sh-8;wy+=17)for(let wx=sx+8;wx<sx+42;wx+=13)ctx.fillRect(wx,wy,4,6);
        }
      }else if(currentLocation==="Pelagia"||currentLocation==="Reino de Abissaria"){
        ctx.fillStyle="#78d4d755";for(let i=0;i<18;i++){const bx=(i*71-camera.x*.15)%(W+40),by=90+(i*47)%360;ctx.beginPath();ctx.arc(bx,by,2+(i%3),0,Math.PI*2);ctx.fill();}
      }else if(currentLocation==="Planeta de Kronax"||currentLocation==="Planeta de Erebus"){
        ctx.fillStyle=currentLocation==="Planeta de Erebus"?"#e05d3a33":"#d58b4a33";ctx.beginPath();ctx.arc(W-130,125,76,0,Math.PI*2);ctx.fill();
        ctx.fillStyle="#17151d";for(let i=0;i<7;i++){const sx=i*155-camera.x*.12;ctx.beginPath();ctx.moveTo(sx,240);ctx.lineTo(sx+45,115+(i%3)*24);ctx.lineTo(sx+100,240);ctx.fill();}
      }
    }
    trees.forEach(t=>{const x=t.x-camera.x,y=t.y-camera.y;if(x<-50||x>W+50||y<-60||y>H+60)return;ctx.fillStyle="#30291f";ctx.fillRect(x-6,y+4,12,23);ctx.fillStyle="#21472c";ctx.beginPath();ctx.arc(x+2,y-2,t.r+8,0,Math.PI*2);ctx.fill();ctx.fillStyle="#397a43";ctx.beginPath();ctx.arc(x-4,y-8,t.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#75a95a";ctx.beginPath();ctx.arc(x-10,y-14,7,0,Math.PI*2);ctx.fill();});
    rocks.forEach(r=>{const x=r.x-camera.x,y=r.y-camera.y;if(x<-35||x>W+35||y<-35||y>H+35)return;ctx.fillStyle="#626c68";ctx.beginPath();ctx.ellipse(x,y,r.r,r.r*.72,-.2,0,Math.PI*2);ctx.fill();ctx.fillStyle="#aeb6a8";ctx.beginPath();ctx.ellipse(x-4,y-4,r.r*.45,r.r*.22,-.3,0,Math.PI*2);ctx.fill();});
    herbs.forEach(h=>{if(h.taken)return;const x=h.x-camera.x,y=h.y-camera.y;if(x<-15||x>W+15||y<-15||y>H+15)return;ctx.strokeStyle="#b8dc68";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y+8);ctx.lineTo(x-5,y-2);ctx.moveTo(x,y+8);ctx.lineTo(x+6,y-5);ctx.stroke();ctx.fillStyle="#8ebc4f";ctx.beginPath();ctx.ellipse(x-5,y-3,4,7,-.7,0,Math.PI*2);ctx.ellipse(x+6,y-5,4,7,.7,0,Math.PI*2);ctx.fill();});
    drops.forEach(d=>{const x=d.x-camera.x,y=d.y-camera.y;ctx.fillStyle=d.type==="crystal"?"#9c82ff":"#f1c85c";ctx.beginPath();if(d.type==="crystal"){ctx.moveTo(x,y-10);ctx.lineTo(x+8,y);ctx.lineTo(x,y+10);ctx.lineTo(x-8,y);ctx.closePath();}else ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();});
    monsters.forEach(m=>{if(!m.alive)return;const x=m.x-camera.x,y=m.y-camera.y;if(x<-40||x>W+40||y<-40||y>H+40)return;ctx.fillStyle="#211c29";ctx.beginPath();ctx.ellipse(x,y,17,20,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#8c3b56";ctx.beginPath();ctx.moveTo(x-13,y-12);ctx.lineTo(x-17,y-26);ctx.lineTo(x-5,y-18);ctx.moveTo(x+13,y-12);ctx.lineTo(x+17,y-26);ctx.lineTo(x+5,y-18);ctx.fill();ctx.fillStyle="#ff5a69";ctx.fillRect(x-7,y-4,4,4);ctx.fillRect(x+4,y-4,4,4);ctx.fillStyle="#101014";ctx.fillRect(x-19,y-31,38,5);ctx.fillStyle="#d84b61";ctx.fillRect(x-19,y-31,38*(m.hp/m.max),5);if(m.hit>0){ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,24,0,Math.PI*2);ctx.stroke();m.hit--;}});
    const px=player.x-camera.x,py=player.y-camera.y;
    if(selected===0&&knightArt.complete&&knightArt.naturalWidth){
      ctx.fillStyle="#10181288";ctx.beginPath();ctx.ellipse(px,py+17,18,7,0,0,Math.PI*2);ctx.fill();
      ctx.save();ctx.translate(px,py);ctx.scale(facing,1);ctx.drawImage(knightArt,-27,-46,54,62);ctx.restore();
      // botas/pernas em primeiro plano para dar leitura de caminhada ao sprite do Simon
      const stride=Math.sin(walkPhase)*5;ctx.strokeStyle="#202631";ctx.lineWidth=6;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(px-6,py+5);ctx.lineTo(px-7+stride,py+15);ctx.moveTo(px+6,py+5);ctx.lineTo(px+7-stride,py+15);ctx.stroke();
    }else drawCharacter(px,py,selected,walkPhase);
    if(attackFlash>0){ctx.strokeStyle="#f5e6b2";ctx.lineWidth=4;ctx.beginPath();ctx.arc(px,py,38,-.9,1.7);ctx.stroke();attackFlash--;}
    // dica contextual de coleta
    let close=false;for(const o of [...trees,...rocks,...herbs.filter(h=>!h.taken),...drops])if(Math.hypot(o.x-player.x,o.y-player.y)<100){close=true;break;}
    if(close){ctx.fillStyle="#101b16dd";ctx.fillRect(px-78,py-72,156,25);ctx.strokeStyle="#d8c27b";ctx.strokeRect(px-78,py-72,156,25);ctx.fillStyle="#fff4d2";ctx.font="bold 12px sans-serif";ctx.textAlign="center";ctx.fillText("APERTE E PARA COLETAR",px,py-55);}
    ctx.fillStyle="#e7f3d7";ctx.font="bold 13px sans-serif";ctx.textAlign="left";ctx.fillText(currentLocation.toUpperCase(),18,26);
    // Vinheta cinematográfica e barras discretas de enquadramento.
    const vignette=ctx.createRadialGradient(W/2,H/2,H*.22,W/2,H/2,H*.78);vignette.addColorStop(0,"#00000000");vignette.addColorStop(1,"#02060b88");ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#02060bc9";ctx.fillRect(0,0,W,7);ctx.fillRect(0,H-7,W,7);
  }
  function update(dt){
    const c=roster[selected],speed=c.speed*(dt/16.67);
    let dx=(keys.right?1:0)-(keys.left?1:0),dy=(keys.down?1:0)-(keys.up?1:0);
    if(dx&&dy){dx*=.707;dy*=.707;}
    if(dx!==0||dy!==0){walkPhase+=dt/65;if(dx!==0)facing=Math.sign(dx);} 
    player.x=Math.max(24,Math.min(world.w-24,player.x+dx*speed));
    player.y=Math.max(24,Math.min(world.h-24,player.y+dy*speed));
    player.energy=Math.min(100,player.energy+.08*dt/16.67);
    monsters.forEach(m=>{if(!m.alive)return;const d=Math.hypot(player.x-m.x,player.y-m.y);if(d<260&&d>28){m.x+=(player.x-m.x)/d*.55*dt/16.67;m.y+=(player.y-m.y)/d*.55*dt/16.67;}if(d<32){m.cd-=dt;if(m.cd<=0){player.hp=Math.max(0,player.hp-5);m.cd=900;if(player.hp<=0){player.hp=100;player.x=W/2;player.y=H/2;player.coins=Math.max(0,player.coins-5);notify("Você foi derrotado e voltou ao acampamento. -5 moedas.");}updateHud();}}});
    camera.x=Math.max(0,Math.min(world.w-W,player.x-W/2));camera.y=Math.max(0,Math.min(world.h-H,player.y-H/2));
  }
  function loop(now){if(!gameRunning)return;const dt=Math.min(40,now-last||16);last=now;update(dt);drawWorld();requestAnimationFrame(loop);}
  buildWorld();updateHud();
  notify("O vale está em perigo. O ancião pediu sua ajuda: derrote 3 criaturas sombrias!");
})();


// ========================================
// JOGO DA PPO 2 — PEDRO PRIME: CAMPANHA 2D
// ========================================
(() => {
  const $ = id => document.getElementById(id);
  const screen=$('ppo-game2-screen'), canvas=$('pp2-canvas');
  if(!screen||!canvas)return;
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,floor=H-82;
  const heroes=[
    {name:'PEDRO PRIME',role:'Mobilidade · eletricidade',color:'#35b9ef',accent:'#d8f7ff',speed:4.3,jump:12.8,damage:25,range:125},
    {name:'TORTUGON',role:'Defesa · alcance · água',color:'#398b50',accent:'#8bd7e9',speed:3.35,jump:10.8,damage:36,range:145},
    {name:'JOÃOZINHO',role:'Furtividade · força bruta',color:'#c78b58',accent:'#f3d2a4',speed:3.6,jump:11.2,damage:40,range:105}
  ];
  const missions=[
    {act:1,world:'FLORESTA DE NEW CITY',name:'Pouso desajeitado',objective:'Conclua o treino e alcance a esfera de origem.',enemy:'Criatura sombria',count:2,boss:false,theme:'forest',story:'A jornada começa na floresta de New City. Pedro ainda está aprendendo a controlar a energia que despertou.'},
    {act:1,world:'MEKTHARR',name:'Fuga da prisão',objective:'Abra caminho pela prisão e encontre Joãozinho.',enemy:'Guarda de Mektharr',count:4,theme:'prison',story:'Entre alarmes e corredores estreitos, Joãozinho precisa usar dutos e distrações para ajudar na fuga.'},
    {act:1,world:'NEW CITY',name:'Avenida em perigo',objective:'Derrote Zog e Kaelos e proteja a avenida.',enemy:'Soldado de Zog',count:3,boss:'ZOG E KAELOS',theme:'city',story:'A Força Prime se reúne pela primeira vez para defender a cidade.'},
    {act:2,world:'NEW CITY',name:'Voltaico',objective:'Use os postes para sobrecarregar Voltaico.',enemy:'Drone Sifão',count:2,boss:'VOLTAICO',theme:'city',puzzle:'electric',story:'Atacar Voltaico diretamente alimenta sua armadura. Conduza a energia do cenário e devolva a carga.'},
    {act:2,world:'SUBSOLO DE NEW CITY',name:'Malha-Negra',objective:'Faça Malha-Negra atingir as máquinas de mineração.',enemy:'Perfurador Clandestino',count:2,boss:'MALHA-NEGRA',theme:'cave',puzzle:'machine',story:'O inimigo devolve golpes frontais. Use o cenário para quebrar sua defesa.'},
    {act:3,world:'TORRE DE DAELOS',name:'Queda dos 90 andares',objective:'Atravesse a torre em colapso e alcance a saída.',enemy:'Sentinela da Torre',count:4,theme:'tower',story:'A torre desaba andar por andar. O caminho é vertical e cada plataforma pode ceder.'},
    {act:3,world:'FLIGHT BURY',name:'Sobrecarga',objective:'Segure a estrutura e impeça a sobrecarga de Pedro.',enemy:'Drone de Flight Bury',count:3,boss:'SOBRECARGA DE PEDRO',theme:'flight',story:'A fúria de Pedro ameaça todos ao redor. Tortugon e Joãozinho precisam alcançá-lo e trazê-lo de volta.'},
    {act:4,world:'KRONAX · VALE DAS COLUNAS',name:'Os três obeliscos',objective:'Desative os três obeliscos sem destruir a torre.',enemy:'Fagulha Corrompida',count:3,theme:'desert',story:'Kronax reage à corrupção. O objetivo é desligar os obeliscos, não destruir o planeta.'},
    {act:4,world:'KRONAX',name:'Vharak',objective:'Purifique o dragão em vez de derrotá-lo.',enemy:'Guardião corrompido',count:1,boss:'VHARAK DESPERTO',theme:'desert',puzzle:'purify',story:'O dragão Vharak ainda pode ser salvo. Sinergia e precisão são mais importantes que força.'},
    {act:5,world:'CROWN BAY CITY',name:'Cassino Olimpo',objective:'Abra um corredor seguro para os civis.',enemy:'Ceifador de Cinza',count:4,theme:'crownbay',story:'O Círculo dos Corvos segura a frente terrestre. Sir Barnabé abre caminho enquanto Valter e Clara coordenam a evacuação.'},
    {act:5,world:'BAÍA DE CORAL',name:'Arcos da Baía',objective:'Atravesse os recifes e abra a rota do ancoradouro.',enemy:'Batedor de fluxo',count:3,theme:'coral',story:'O horizonte está aberto, mas os bancos de areia mudam com a maré. Escolha entre a rota alta e o canal raso.'},
    {act:5,world:'PELAGIA',name:'Defesa da orla',objective:'Proteja a ponte de contenção e retire os civis.',enemy:'Quebra-dique',count:4,theme:'pelagia',story:'A cidade litorânea está sob ataque. A equipe precisa manter a ponte e retirar os moradores.'},
    {act:5,world:'ABISSÁRIA',name:'Correnteza profunda',objective:'Feche as comportas e atravesse as câmaras.',enemy:'Quebra-dique',count:4,theme:'underwater',story:'A correnteza empurra heróis e inimigos. Tortugon conduz a equipe pelas câmaras alagadas.'},
    {act:5,world:'CORRENTES ESPACIAIS',name:'Queda no vazio',objective:'Resgate Joãozinho e alcance o Santuário.',enemy:'Batedor de Erebus',count:4,theme:'space',story:'A gravidade falha. Trocar de herói no ar é a única maneira de salvar quem cai.'},
    {act:5,world:'SANTUÁRIO',name:'Erebus',objective:'Una os poderes da Força Prime e enfrente o Deus da Escuridão.',enemy:'Servo do Submundo',count:3,boss:'EREBUS',theme:'sanctuary',story:'Erebus, o Deus da Escuridão expulso do Submundo, arranca a Pedra de Prime. A batalha final exige união.'}
  ];
  let missionIndex=0,hero=0,hp=100,x=100,y=floor-62,vy=0,facing=1,camera=0,keys={},active=false,last=0,attackTimer=0,assistTimer=0,damageCooldown=0,won=false,dead=false,enemies=[],kills=0,messageTimer=0,worldWidth=2500,platforms=[],puzzleHits=0,progress=0;
  const palette={forest:['#17251d','#526b43','#8c9564'],prison:['#111923','#343d48','#8b6b43'],city:['#202b3b','#52606b','#8b8170'],cave:['#14191e','#343c3d','#71604b'],tower:['#28283b','#6b665c','#b69b71'],flight:['#343b49','#64636a','#c16d42'],desert:['#554033','#a47b48','#d4b36b'],crownbay:['#20222c','#595347','#b08b4c'],coral:['#58a6a6','#9ac9bd','#e6d6ae'],pelagia:['#354e5e','#708d91','#c2a987'],underwater:['#082b3b','#17647a','#8bc6c5'],space:['#080d29','#22274e','#b45f45'],sanctuary:['#d0c8b5','#7d7a78','#292a35'],coliseum:['#17151c','#514336','#8c6d4c'],hub:['#4b493e','#9b7650','#d4a66b']};
  const stageLabel=()=>missions[missionIndex];
  function say(t){const e=$('pp2-message');e.textContent=t;e.classList.remove('hide');messageTimer=230;}
  function unlockedMission(){try{return Math.max(0,Math.min(missions.length-1,Number(localStorage.getItem('ppoPedroPrimeMission')||0)));}catch(_){return 0;}}
  function buildMenu(){const grid=$('pp2-act-grid');grid.innerHTML='';const unlocked=unlockedMission();[1,2,3,4,5].forEach(a=>{const list=missions.map((m,i)=>({...m,index:i})).filter(m=>m.act===a);const card=document.createElement('article');card.className='pp2-act-card';card.innerHTML=`<small>ATO ${a}</small><b>${['TREINO E RECRUTAMENTO','RUAS DE NEW CITY','QUEDA DA TORRE','VALE DAS COLUNAS','GUERRA ESPACIAL E SANTUÁRIO'][a-1]}</b><div class="pp2-mission-list">${list.map(m=>`<button type="button" data-mission="${m.index}" ${m.index>unlocked?'disabled':''}><span>${String(m.index+1).padStart(2,'0')} · ${m.name}</span><small>${m.index<unlocked?'CONCLUÍDA':m.index===unlocked?'DISPONÍVEL':'BLOQUEADA'}</small></button>`).join('')}</div>`;grid.appendChild(card);});grid.querySelectorAll('[data-mission]').forEach(b=>b.addEventListener('click',()=>{missionIndex=Number(b.dataset.mission);launch();}));}
  function updateHud(){const m=stageLabel();$('pp2-name').textContent=heroes[hero].name;$('pp2-role').textContent=heroes[hero].role;$('pp2-life-label').textContent=`${hp} / 100`;$('pp2-life-bar').style.width=hp+'%';$('pp2-progress').textContent=`${m.boss||m.enemy}: ${kills} / ${m.count}`;$('pp2-objective').textContent=m.objective;$('pp2-status').textContent=`ATO ${m.act} · ${m.world}`;document.querySelectorAll('#pp2-team button').forEach((b,i)=>b.classList.toggle('active',i===hero));$('pp2-stage-label').textContent=`ATO ${m.act} · ${m.world} · MISSÃO ${String(missionIndex+1).padStart(2,'0')}`;const head=document.querySelector('.pp2-stage-head span:first-child');if(head)head.textContent=`ATO ${m.act} — ${m.world}`;}
  function reset(){const m=stageLabel();hero=0;hp=100;x=100;y=floor-62;vy=0;facing=1;camera=0;kills=0;won=false;dead=false;puzzleHits=0;progress=0;attackTimer=assistTimer=damageCooldown=0;worldWidth=2500;platforms=Array.from({length:8},(_,i)=>({x:360+i*285,y:floor-70-(i%3)*34,w:135+(i%2)*35}));enemies=Array.from({length:m.count},(_,i)=>({x:510+i*490,y:floor-48,hp:m.boss?(m.puzzle?115:150):65,max:m.boss?(m.puzzle?115:150):65,alive:true,boss:!!m.boss,hit:0}));$('pp2-result').classList.add('is-hidden');$('pp2-hub-panel').classList.add('is-hidden');$('pp2-layout').classList.remove('is-hidden');$('pp2-campaign').classList.add('is-hidden');updateHud();say(m.story);draw();}
  function switchHero(n){if(n<0||n>2||n===hero||won)return;hero=n;updateHud();say(`${heroes[hero].name} em ação!`);}
  function attack(){if(!active||won||attackTimer>0)return;attackTimer=17;let target=null,dist=heroes[hero].range;enemies.forEach(e=>{if(!e.alive)return;const d=Math.abs(e.x-x);if(d<dist&&Math.abs(e.y-y)<100){dist=d;target=e;}});if(target){const m=stageLabel();let damage=heroes[hero].damage;if(m.puzzle==='electric'&&hero!==0){damage*=.45;say('A armadura absorve o golpe. Use a energia dos postes!');}else if(m.puzzle==='machine'&&hero===0){damage*=.5;say('Malha-Negra devolve o ataque elétrico. Use o cenário!');}else if(m.puzzle==='purify'){damage=hero===0?14:hero===1?18:12;say('Purificação em andamento: mantenha a sinergia!');}target.hp-=damage;target.hit=8;if(target.hp<=0){target.alive=false;kills++;say(m.boss?`${m.boss} foi vencido!`:'Inimigo neutralizado. Avance!');}else if(!m.puzzle)say('Golpe certeiro!');}else say(hero===0?'REDE ELÉTRICA!':hero===1?'ESPADA DE TUBARÃO!':'AGARRE PESADO!');updateHud();}
  function assist(){if(!active||won||assistTimer>0)return;assistTimer=65;const e=enemies.find(q=>q.alive&&Math.abs(q.x-x)<260);if(e){e.hp-=hero===0?18:22;if(e.hp<=0){e.alive=false;kills++;}say('ASSISTÊNCIA DA FORÇA PRIME!');updateHud();}else say('O aliado está pronto para apoiar.');}
  function special(){if(!active||won||assistTimer>0)return;assistTimer=80;const m=stageLabel();let target=null,dist=heroes[hero].range*1.9;enemies.forEach(e=>{if(!e.alive)return;const d=Math.abs(e.x-x);if(d<dist&&Math.abs(e.y-y)<120){dist=d;target=e;}});if(target){let damage=hero===0?42:hero===1?48:45;if(m.puzzle==='electric'&&hero!==0)damage*=.25;if(m.puzzle==='machine'&&hero===0)damage*=.25;if(m.puzzle==='purify')damage=hero===1?34:18;target.hp-=damage;target.hit=10;if(target.hp<=0){target.alive=false;kills++;say('GOLPE ESPECIAL! SINERGIA DA FORÇA PRIME!');}else say('GOLPE ESPECIAL — continue combinando os heróis!');}else say(hero===0?'SALTO ELÉTRICO!':hero===1?'ONDA PRESSURIZADA!':'AGARRE DE IMPACTO!');updateHud();}
  function defend(){if(!active||won)return;damageCooldown=Math.max(damageCooldown,35);say(hero===1?'ESCUDO DE ÁGUA!':hero===0?'DESVIO ELÉTRICO!':'JOÃOZINHO SE PREPARA PARA O IMPACTO!');}
  function dash(){if(!active||won)return;x=Math.max(24,Math.min(worldWidth-45,x+facing*145));say('AVANÇO!');}
  function jump(){if(active&&!won&&y>=floor-63){vy=-heroes[hero].jump;}}
  function finish(){won=true;try{localStorage.setItem('ppoPedroPrimeMission',String(Math.min(missions.length-1,missionIndex+1)));localStorage.setItem('ppoPedroPrimeRecords',String(Math.min(missions.length,Number(localStorage.getItem('ppoPedroPrimeRecords')||0)+1)));}catch(_){};buildMenu();updateHud();const final=missionIndex===missions.length-1;$('pp2-result-title').textContent=final?'A GUERRA TERMINOU':'MISSÃO CONCLUÍDA';$('pp2-result-copy').textContent=final?'Erebus foi derrotado. A memória de quem caiu permanece. O cais de Abissária guarda as relíquias e o slot de Tortugon continua vazio.':`${stageLabel().name} — ${stageLabel().world}. A Força Prime avançou. Volte à Maré Baixa para se preparar.`;$('pp2-next').textContent=final?'VER EPÍLOGO':'PRÓXIMA MISSÃO';$('pp2-result').classList.remove('is-hidden');say(final?'A vitória não apaga o preço da guerra.':'Setor protegido.');}
  function update(){if(!active||won)return;const h=heroes[hero],left=keys.left||keys.a,right=keys.right||keys.d;const vx=left?-h.speed:right?h.speed:0;if(vx)facing=vx>0?1:-1;x=Math.max(24,Math.min(worldWidth-45,x+vx));if(keys.jump){jump();keys.jump=false;}vy+=.62;y+=vy;if(y+62>=floor){y=floor-62;vy=0;}platforms.forEach(p=>{if(vy>=0&&x+18>p.x&&x-18<p.x+p.w&&y+62>=p.y&&y+62-vy<=p.y+8){y=p.y-62;vy=0;}});if(y>H+120){x=Math.max(40,x-250);y=floor-62;vy=0;hp=Math.max(1,hp-15);say('Queda! O aliado conseguiu puxar você para uma plataforma segura.');}
    enemies.forEach(e=>{if(!e.alive)return;if(Math.abs(e.x-x)<280)e.x+=Math.sign(x-e.x)*(e.boss ? 0.55 : 0.72);if(Math.abs(e.x-x)<39&&Math.abs(e.y-y)<68&&damageCooldown<=0){hp=Math.max(0,hp-(e.boss?10:6));damageCooldown=42;say('Você foi atingido! Defenda-se e troque de herói.');}});if(damageCooldown>0)damageCooldown--;if(attackTimer>0)attackTimer--;if(assistTimer>0)assistTimer--;camera=Math.max(0,Math.min(worldWidth-W,x-W*.34));if(kills>=stageLabel().count)finish();if(hp<=0){hp=100;x=110;y=floor-62;enemies.forEach(e=>{if(e.alive)e.x+=180;});say('A equipe recuou para um ponto seguro. Tente novamente.');}if(messageTimer>0&&--messageTimer===0)$('pp2-message').classList.add('hide');updateHud();}
  function drawHero(px,py,index=hero){const h=heroes[index];ctx.save();ctx.translate(px,py);ctx.scale(facing,1);ctx.fillStyle='#0008';ctx.beginPath();ctx.ellipse(0,61,22,6,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=h.color;ctx.fillRect(-15,18,30,35);ctx.fillRect(-13,49,10,13);ctx.fillRect(4,49,10,13);ctx.fillStyle=h.accent;ctx.fillRect(-12,22,24,6);ctx.fillRect(-7,32,14,12);ctx.fillStyle='#e5c2a4';ctx.beginPath();ctx.arc(0,8,13,0,Math.PI*2);ctx.fill();ctx.fillStyle='#172033';ctx.fillRect(-13,-1,26,7);if(index===1){ctx.fillStyle='#286c48';ctx.beginPath();ctx.ellipse(-2,39,22,19,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#8bd7e9';ctx.lineWidth=3;ctx.stroke();}if(index===2){ctx.fillStyle='#e7c39c';ctx.fillRect(-19,28,8,12);ctx.fillRect(12,28,8,12);}ctx.restore();}
  function drawArchitecture(theme,cam){
    const par=(v)=>((v-cam)%W+W)%W;
    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
    const line=(x1,y1,x2,y2,c,w=3)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
    if(theme==='forest'){
      for(let i=0;i<13;i++){let x=par(i*120);rect(x+34,150,25,330,'#493d2b');ctx.fillStyle=i%2?'#315a3d':'#3e7047';ctx.beginPath();ctx.arc(x+45,145,82,0,Math.PI*2);ctx.fill();ctx.fillStyle='#65834b';ctx.beginPath();ctx.arc(x+5,118,48,0,Math.PI*2);ctx.fill();}
      for(let i=0;i<5;i++){let x=par(i*245+80);line(x,0,x+110,250,'#e9df9a55',13);}rect(0,floor-8,W,8,'#81945a');
    } else if(theme==='prison'){
      rect(0,95,W,18,'#68717a');for(let i=0;i<12;i++){let x=par(i*95);rect(x,100,7,390,'#6b7278');rect(x+52,100,5,390,'#515b65');}for(let i=0;i<4;i++){let x=par(i*280+50);rect(x,165,175,105,'#222c36');rect(x+12,177,151,80,'#111923');for(let k=0;k<6;k++)rect(x+25+k*23,177,5,80,'#77818a');rect(x+70,145,34,8,'#d69a42');}rect(0,floor-18,W,18,'#505b64');
    } else if(theme==='city'||theme==='flight'){
      for(let i=0;i<12;i++){let x=par(i*170),h=170+(i*43%170);rect(x,floor-h,126,h,theme==='flight'?'#41464e':'#3a4856');rect(x+8,floor-h+10,110,h-20,'#273541');for(let yy=floor-h+22;yy<floor-24;yy+=26)for(let xx=x+18;xx<x+112;xx+=27)rect(xx,yy,10,12,theme==='flight'?'#e19a55':'#d7b86d');if(theme==='flight'){line(x+15,floor-h+35,x+118,floor-20,'#d4774d',5);rect(x+28,floor-h-12,65,12,'#8b5745');}}
      for(let i=0;i<4;i++){let x=par(i*300+100);rect(x,floor-245,8,245,'#4c555c');line(x-25,floor-235,x+35,floor-235,'#e0bd5f',5);line(x+4,floor-215,x+85,floor-145,'#e3ad4c',3);}
      if(theme==='flight'){for(let i=0;i<5;i++){let x=par(i*210+40);rect(x,floor-95,120,14,'#8b6551');line(x+10,floor-81,x+110,floor-30,'#d27648',5);} }
    } else if(theme==='crownbay'){
      for(let i=0;i<9;i++){let x=par(i*190),h=190+(i*37%120);rect(x,floor-h,150,h,'#343640');rect(x+10,floor-h+10,130,h-20,'#6d685d');rect(x+18,floor-h+18,114,h-36,'#252b34');for(let yy=floor-h+30;yy<floor-45;yy+=34)rect(x+28,yy,94,5,'#d3b875');}
      let cx=par(260);rect(cx,floor-190,310,150,'#6e5b3d');rect(cx+12,floor-178,286,124,'#282a31');rect(cx+35,floor-164,240,78,'#b58c48');ctx.strokeStyle='#f2d58b';ctx.lineWidth=5;ctx.beginPath();ctx.arc(cx+155,floor-128,46,Math.PI,Math.PI*2);ctx.stroke();for(let i=0;i<5;i++){let x=par(i*215+80);line(x,floor-275,x+35,floor-170,'#e4cf94',3);ctx.fillStyle='#e8d49a';ctx.beginPath();ctx.arc(x+18,floor-275,17,0,Math.PI*2);ctx.fill();}
    } else if(theme==='cave'){
      ctx.fillStyle='#33352f';ctx.beginPath();ctx.moveTo(0,0);for(let x=0;x<=W;x+=55)ctx.lineTo(x,70+Math.sin(x*.025)*35);ctx.lineTo(W,0);ctx.fill();for(let i=0;i<9;i++){let x=par(i*150);ctx.fillStyle='#5b5041';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+38,0);ctx.lineTo(x+20,150+(i%3)*35);ctx.fill();rect(x+75,floor-120,45,120,'#4a453d');rect(x+80,floor-130,35,12,'#d1a24f');}
    } else if(theme==='tower'){
      rect(0,70,W,18,'#b5a47f');for(let i=0;i<7;i++){let x=par(i*175);rect(x,85,18,floor-85,'#b7a985');rect(x+110,85,15,floor-85,'#6f6858');rect(x+20,170+(i%3)*60,90,12,'#d5c59c');}for(let i=0;i<5;i++){let x=par(i*230+30);ctx.strokeStyle='#4b91bd';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x+45,260,38,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#d9c58b';ctx.font='bold 24px serif';ctx.fillText('✧',x+34,268);}
    } else if(theme==='desert'){
      for(let i=0;i<6;i++){let x=par(i*205+40);rect(x,floor-310,42,310,'#a58b60');rect(x-18,floor-320,78,16,'#d0b17a');line(x+20,floor-290,x+20,floor-35,'#6f5b4c',4);}for(let i=0;i<3;i++){let x=par(170+i*330);rect(x,floor-220,52,220,'#79604f');rect(x-8,floor-228,68,12,'#b59b6c');ctx.fillStyle='#8d3d79';ctx.shadowColor='#b34aa4';ctx.shadowBlur=15;ctx.fillRect(x+15,floor-180,22,150);ctx.shadowBlur=0;}for(let i=0;i<4;i++){let x=par(i*290+70);ctx.fillStyle='#7b5c4a';ctx.beginPath();ctx.moveTo(x,floor);ctx.lineTo(x+70,floor-95);ctx.lineTo(x+145,floor);ctx.fill();}
    } else if(theme==='coral'||theme==='pelagia'){
      rect(0,100,W,250,theme==='coral'?'#4e9d9d':'#496c7b');for(let i=0;i<8;i++){let x=par(i*155);if(theme==='coral'){ctx.fillStyle=i%2?'#e4a58a':'#d4c2a1';ctx.beginPath();ctx.moveTo(x,floor);ctx.lineTo(x+42,floor-90-(i%3)*22);ctx.lineTo(x+100,floor);ctx.fill();rect(x+42,floor-65,7,65,'#f2d6b1');}else{rect(x,floor-155,165,18,'#9a8770');rect(x+8,floor-137,148,115,'#7e8d8d');line(x,floor-155,x+160,floor-155,'#e5cba1',6);rect(x+55,floor-260,9,105,'#7a7166');}}
      if(theme==='pelagia'){for(let i=0;i<4;i++){let x=par(i*250+40);line(x,floor-220,x+140,floor-220,'#c5b18e',8);line(x+20,floor-220,x+20,floor-70,'#786f63',7);line(x+120,floor-220,x+120,floor-70,'#786f63',7);}}
      else {for(let i=0;i<6;i++){let x=par(i*170+30);ctx.fillStyle='#b5d4c4';ctx.beginPath();ctx.ellipse(x,floor-12,72,18,0,0,Math.PI*2);ctx.fill();}}
    } else if(theme==='underwater'){
      rect(0,100,W,5,'#4c9ba2');for(let i=0;i<8;i++){let x=par(i*150);rect(x,floor-150,120,150,'#28566a');rect(x+15,floor-132,90,15,'#5a8e91');rect(x+15,floor-117,9,105,'#5a8e91');rect(x+100,floor-117,9,105,'#5a8e91');ctx.strokeStyle='#b8e4df88';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+55,180+(i%3)*65,30+(i%3)*10,0,Math.PI*2);ctx.stroke();}for(let i=0;i<7;i++){let x=par(i*170+40);ctx.fillStyle='#347d78';ctx.beginPath();ctx.moveTo(x,floor);ctx.quadraticCurveTo(x-20,floor-90,x+12,floor-150);ctx.quadraticCurveTo(x+42,floor-65,x+28,floor);ctx.fill();}
    } else if(theme==='space'){
      for(let i=0;i<8;i++){let x=par(i*190+30),y=100+(i*61%260);ctx.save();ctx.translate(x,y);ctx.rotate((i%2?-.35:.35));rect(-70,-12,140,24,'#7d8497');rect(-48,-38,30,76,'#424b67');rect(28,-38,30,76,'#424b67');rect(-12,-55,24,110,'#b15f4b');ctx.restore();}for(let i=0;i<4;i++){let x=par(i*260+100);ctx.strokeStyle='#9ca9d4';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(x,300,120,26,.2,0,Math.PI*2);ctx.stroke();}
    } else if(theme==='sanctuary'){
      for(let i=0;i<7;i++){let x=par(i*180+70);rect(x,85,34,floor-85,'#a9a397');rect(x-12,80,58,18,'#e0d7c4');rect(x-8,floor-95,50,18,'#807d79');}rect(0,floor-12,W,12,'#c9c2b4');for(let i=0;i<5;i++){let x=par(i*230+50);line(x,floor-210,x+35,floor-180,'#55515a',3);}
    } else if(theme==='coliseum'){
      for(let i=0;i<8;i++){let x=par(i*135);rect(x,floor-235,28,235,'#5b4a38');rect(x-7,floor-245,42,14,'#9b7b51');rect(x+3,floor-220,4,205,'#b18a57');}for(let i=0;i<4;i++){let x=par(125+i*245);rect(x,floor-155,18,155,'#8a6a45');rect(x-8,floor-164,34,12,'#b29160');ctx.strokeStyle='#b89a6d';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x+9,floor-154,46,Math.PI,Math.PI*2);ctx.stroke();}rect(0,floor-7,W,7,'#a58b65');
    } else if(theme==='hub'){
      rect(0,floor-165,W,165,'#72563d');for(let i=0;i<10;i++){let x=par(i*105);line(x,floor-160,x+40,floor,'#b68b5d',5);}for(let i=0;i<4;i++){let x=par(i*260+45);rect(x,floor-230,150,65,'#4a4035');rect(x+8,floor-222,134,48,'#a36f45');rect(x+18,floor-214,114,31,'#272b31');}for(let i=0;i<5;i++){let x=par(i*190+60);ctx.fillStyle='#f2c77c';ctx.beginPath();ctx.arc(x,floor-275,13,0,Math.PI*2);ctx.fill();line(x,floor-260,x,floor-220,'#d9a96c',3);}
    }
  }
  function draw(){
    ctx.clearRect(0,0,W,H);const m=stageLabel(),pal=palette[m.theme]||palette.city;
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,pal[0]);sky.addColorStop(.72,pal[1]);sky.addColorStop(1,pal[2]);ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    // Profundidade atmosférica e partículas próprias de cada mundo.
    if(m.theme==='space'||m.theme==='sanctuary'){for(let i=0;i<125;i++){ctx.fillStyle=i%5?'#dce2ff77':'#fff';ctx.fillRect((i*137-camera*.08)%W,(i*71)% (H-100),i%9===0?3:1.5,i%9===0?3:1.5);}}
    if(m.theme==='underwater'){for(let i=0;i<20;i++){ctx.strokeStyle='#a9edf366';ctx.lineWidth=2;ctx.beginPath();ctx.arc((i*97-camera*.2)%W,70+(i*41)%390,14+(i%4)*11,0,Math.PI*2);ctx.stroke();}}
    if(m.theme==='forest'){for(let i=0;i<5;i++){let x=(i*245-camera*.1)%W;ctx.fillStyle='#f1df9b22';ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+85,0);ctx.lineTo(x+210,300);ctx.lineTo(x+145,300);ctx.fill();}}
    if(m.theme==='flight'){for(let i=0;i<12;i++){ctx.fillStyle='#d18b5b22';ctx.beginPath();ctx.ellipse((i*101-camera*.16)%W,120+(i*39)%270,75,15,.15,0,Math.PI*2);ctx.fill();}}
    if(m.theme==='coral'||m.theme==='pelagia'){ctx.fillStyle='#d4f0e733';ctx.fillRect(0,120,W,120);for(let i=0;i<9;i++){ctx.fillStyle='#f3e5c655';ctx.beginPath();ctx.ellipse((i*137-camera*.13)%W,320+(i%3)*25,48,8,0,0,Math.PI*2);ctx.fill();}}
    if(m.theme==='desert'){for(let i=0;i<7;i++){ctx.strokeStyle='#b28b9d55';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo((i*170-camera*.12)%W,120+i*22);ctx.lineTo((i*170+95-camera*.12)%W,260+i*15);ctx.stroke();}}
    drawArchitecture(m.theme,camera);
    const groundColor={forest:'#566b42',prison:'#3c4851',city:'#343d48',flight:'#55545a',cave:'#554b3d',tower:'#9d8d6c',desert:'#9b7952',crownbay:'#48464a',coral:'#c9b58f',pelagia:'#63777a',underwater:'#1a5364',space:'#292c4b',sanctuary:'#b9b2a5'}[m.theme]||'#45465a';
    ctx.fillStyle=groundColor;ctx.fillRect(0,floor,W,H-floor);ctx.fillStyle=m.theme==='underwater'?'#9bd6d0':m.theme==='coral'?'#eee0bd':m.theme==='sanctuary'?'#e5ded0':'#85849a';ctx.fillRect(0,floor,W,7);
    // Detalhe de piso identifica o material e os riscos do cenário.
    if(['city','flight','crownbay','pelagia','prison'].includes(m.theme)){ctx.strokeStyle=m.theme==='flight'?'#d58a54':'#aeb4b7';ctx.lineWidth=2;for(let i=0;i<9;i++){let xx=(i*140-camera*.8)%W;ctx.beginPath();ctx.moveTo(xx,floor+10);ctx.lineTo(xx+65,floor+62);ctx.stroke();}}
    if(m.theme==='underwater'||m.theme==='coral'){ctx.strokeStyle='#b4e9df88';ctx.lineWidth=3;for(let i=0;i<8;i++){let xx=(i*150-camera*.7)%W;ctx.beginPath();ctx.moveTo(xx,floor+25);ctx.quadraticCurveTo(xx+45,floor+6,xx+90,floor+38);ctx.stroke();}}
    if(m.theme==='space'){ctx.fillStyle='#a5aac7';for(let i=0;i<8;i++){let xx=(i*145-camera*.7)%W;ctx.fillRect(xx,floor+20,65,5);}}
    platforms.forEach(p=>{let px=p.x-camera;const platformColor={forest:'#8a7951',prison:'#667078',city:'#697681',flight:'#9a6d55',cave:'#79684e',tower:'#d0bd91',desert:'#b59a6c',crownbay:'#b39a69',coral:'#e4d4af',pelagia:'#b5a58c',underwater:'#64a9ad',space:'#8b91ad',sanctuary:'#d5cec0'}[m.theme]||'#62627a';ctx.fillStyle=platformColor;ctx.fillRect(px,p.y,p.w,12);ctx.fillStyle='#34384e';ctx.fillRect(px+8,p.y+12,p.w-16,9);});
    enemies.forEach(e=>{if(!e.alive)return;let ex=e.x-camera;if(ex<-70||ex>W+70)return;const enemyTint={forest:['#465d37','#9aaa72'],prison:['#59636c','#c08b45'],city:['#45566b','#d18a5d'],flight:['#51434a','#e17c4f'],cave:['#574b3b','#c59a4e'],tower:['#76674f','#d5c394'],desert:['#593f56','#b45b91'],crownbay:['#39363a','#c5aa72'],coral:['#477d78','#e4b9a0'],pelagia:['#665a4b','#d1b68d'],underwater:['#22566c','#8ac7c7'],space:['#34365d','#c16d55'],sanctuary:['#34313a','#d4c6ad']};const tint=enemyTint[m.theme]||['#6d294e','#b45b80'];ctx.fillStyle=e.boss?tint[0]:tint[1];ctx.fillRect(ex-(e.boss?27:17),e.y+16,e.boss?54:34,31);ctx.fillStyle=e.boss?tint[1]:'#f0d4ba';ctx.fillRect(ex-(e.boss?20:11),e.y+5,e.boss?40:22,18);ctx.fillStyle='#17152b';ctx.fillRect(ex-8,e.y+11,5,4);ctx.fillRect(ex+3,e.y+11,5,4);ctx.fillStyle='#261d32';ctx.fillRect(ex-(e.boss?32:20),e.y-10,e.boss?64:40,5);ctx.fillStyle='#ed7186';ctx.fillRect(ex-(e.boss?32:20),e.y-10,(e.boss?64:40)*Math.max(0,e.hp/e.max),5);if(e.boss){ctx.fillStyle='#fff';ctx.font='bold 10px Arial';ctx.fillText(m.boss,ex-35,e.y-18);}});
    drawHero(x-camera,y);if(attackTimer>0){ctx.strokeStyle=heroes[hero].accent;ctx.lineWidth=5;ctx.beginPath();ctx.arc(x-camera+facing*27,y+31,48,-.9,.9);ctx.stroke();}if(assistTimer>0){ctx.strokeStyle='#d7c0ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x-camera,y+30,58,0,Math.PI*2);ctx.stroke();}
    ctx.fillStyle='#fff';ctx.font='bold 11px Arial';ctx.fillText(m.world,22,28);ctx.fillStyle='#e6e1d5';ctx.font='10px Arial';ctx.fillText(m.name.toUpperCase()+' · '+m.objective.toUpperCase(),22,45);
  }
  function loop(now){if(!active)return;last=now;update();draw();requestAnimationFrame(loop);}
  function showCampaign(){active=false;missionIndex=unlockedMission();buildMenu();$('pp2-layout').classList.add('is-hidden');$('pp2-result').classList.add('is-hidden');$('pp2-hub-panel').classList.add('is-hidden');$('pp2-campaign').classList.remove('is-hidden');}
  function start(){ $('streaming-app')?.classList.add('is-hidden');$('series-screen')?.classList.add('is-hidden');$('ppo-game-screen')?.classList.add('is-hidden');screen.classList.remove('is-hidden');showCampaign();}
  function launch(){active=false;reset();$('pp2-campaign').classList.add('is-hidden');$('pp2-layout').classList.remove('is-hidden');$('pp2-result').classList.add('is-hidden');$('pp2-hub-panel').classList.add('is-hidden');active=true;last=performance.now();requestAnimationFrame(loop);}
  function stop(){active=false;keys={};screen.classList.add('is-hidden');$('streaming-app')?.classList.remove('is-hidden');$('series-screen')?.classList.add('is-hidden');$('ppo-game-screen')?.classList.add('is-hidden');window.scrollTo({top:0,behavior:'instant'});}
  function next(){if(missionIndex<missions.length-1){missionIndex++;try{localStorage.setItem('ppoPedroPrimeMission',String(missionIndex));}catch(_){};launch();}else{say('EPÍLOGO — A memória dos heróis permanece.');$('pp2-result-copy').textContent='A campanha terminou. O memorial continua em Abissária. Nenhuma viagem desfaz as perdas.';$('pp2-next').textContent='VOLTAR À PPO';$('pp2-next').onclick=stop;}}
  document.querySelectorAll('[data-module]').forEach(b=>b.addEventListener('click',()=>{const names={coil:'Bobina de Poste',keel:'Quilha de Abissária',patch:'Remendo Reforçado',filter:'Filtro da Helix'};try{localStorage.setItem('ppoPedroPrimeModule',b.dataset.module);}catch(_){};$('pp2-module-status').textContent=`Módulo equipado: ${names[b.dataset.module]}.`;say(`${names[b.dataset.module]} equipada para a próxima missão.`);}));
  $('pp2-training')?.addEventListener('click',()=>{hero=0;updateHud();say('TREINO: use 1/2/3 para trocar, Q para assistência e K para golpe especial.');$('pp2-hub-panel').classList.add('is-hidden');});
  $('pp2-hub')?.addEventListener('click',()=>{let records=0;try{records=Number(localStorage.getItem('ppoPedroPrimeRecords')||0);}catch(_){};$('pp2-record-status').textContent=`${records} de ${missions.length} registros de missão`;$('pp2-module-status').textContent='Módulo equipado: '+({coil:'Bobina de Poste',keel:'Quilha de Abissária',patch:'Remendo Reforçado',filter:'Filtro da Helix'}[localStorage.getItem('ppoPedroPrimeModule')]||'Nenhum')+'.';$('pp2-hub-panel').classList.remove('is-hidden');});
  $('open-ppo-game-2')?.addEventListener('click',start);
  // Os botões principais da tela inicial da campanha também precisam iniciar uma fase.
  $('pp2-continue')?.addEventListener('click',()=>{missionIndex=unlockedMission();launch();});
  $('pp2-newgame')?.addEventListener('click',()=>{missionIndex=0;try{localStorage.setItem('ppoPedroPrimeMission','0');localStorage.setItem('ppoPedroPrimeRecords','0');}catch(_){}launch();});
  $('pp2-back')?.addEventListener('click',stop);$('pp2-restart')?.addEventListener('click',reset);$('pp2-next')?.addEventListener('click',next);$('pp2-result-menu')?.addEventListener('click',showCampaign);$('pp2-campaign-back')?.addEventListener('click',showCampaign);$('pp2-hub-return')?.addEventListener('click',()=>$('pp2-hub-panel').classList.add('is-hidden'));
  document.querySelectorAll('#pp2-team [data-hero]').forEach(b=>b.addEventListener('click',()=>switchHero(Number(b.dataset.hero))));
  window.addEventListener('keydown',e=>{if(!screen.classList.contains('is-hidden')&&e.key==='Escape'){e.preventDefault();stop();return;}if(!active)return;const k=e.key.toLowerCase();if(['arrowleft','arrowright',' '].includes(k))e.preventDefault();if(k==='a'||k==='arrowleft')keys.left=true;if(k==='d'||k==='arrowright')keys.right=true;if(k===' ')keys.jump=true;if(k==='j')attack();if(k==='k')special();if(k==='q')assist();if(k==='u')defend();if(k==='shift')dash();if(['1','2','3'].includes(k))switchHero(Number(k)-1);});
  window.addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(k==='a'||k==='arrowleft')keys.left=false;if(k==='d'||k==='arrowright')keys.right=false;});
  document.querySelectorAll('[data-pp2-move]').forEach(b=>{const dir=b.dataset.pp2Move;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[dir]=true;});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>keys[dir]=false));});
  document.querySelectorAll('[data-pp2-action]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();b.dataset.pp2Action==='jump'?jump():attack();}));
  // Biblioteca de músicas: reprodução incorporada no próprio site via YouTube.
  const musicTracks=[
    {name:'Hope',artist:'XXXTENTACION',id:'KyAcMpQUY5s',search:''},
    {name:'O Vagabundo e a Dama',artist:'Oriente',id:'JLtBi--FJL8',search:''},
    {name:'Black Beatles (feat. Gucci Mane)',artist:'Rae Sremmurd',id:'b8m9zhNAgKs',search:''},
    {name:'Jovem Estrela do Rock',artist:'Malagueta MC & Linguini',id:'h7NuG9rSMq0',search:''},
    {name:'NUTS',artist:'Lil Peep feat. rainy bear',id:'osPq9Yb8xm8',search:'Lil Peep nuts feat rainy bear official audio'},
    {name:'Posso Até Não Te Dar Flores',artist:'MC Ryan SP, MC Jacaré e MC Meno K',id:'n5DbjaZMNSE',search:''},
    {name:'Lucid Dreams',artist:'Juice WRLD',id:'mzB1VGEGcSU',search:''},
    {name:'Dark Knight Dummo',artist:'Trippie Redd feat. Travis Scott',id:'wrvN87l3s08',search:'Trippie Redd Travis Scott Dark Knight Dummo official music video'},
    {name:'Bound 2',artist:'Kanye West',id:'BBAtAM7vtgc',search:''},
    {name:'Como Tudo Deve Ser',artist:'Charlie Brown Jr.',id:'1JtPSIppxSA',search:''},
    {name:'Miss The Rage',artist:'Trippie Redd feat. Playboi Carti',id:'lqrVRKlVLXM',search:'Trippie Redd Playboi Carti Miss The Rage official lyric video'},
    {name:'Karina Yago Vegano',artist:'',id:'',search:'Karina Yago Vegano música'},
    {name:'Prata',artist:'pumapjl & SonoTWS',id:'wSQe8vV3UCQ',search:'pumapjl SonoTWS Prata official'},
    {name:'Diário de um Detento',artist:"Racionais MC's",id:'dGFxdmuDA4A',search:''},
    {name:'Imprevisto',artist:'Yago Oproprio',id:'GfTtgIyQzWM',search:'Yago Oproprio Rô Rosa Imprevisto áudio oficial'},
    {name:'O Samba Morreu',artist:'Link do Zap',id:'',search:'Link do Zap O Samba Morreu áudio oficial'},
    {name:'Nights',artist:'Frank Ocean',id:'',search:'Frank Ocean Nights official audio'},
    {name:'Noites',artist:'Franco Água Salgada',id:'',search:'Franco Água Salgada Noites música'},
    {name:'Poesia Acústica 9',artist:'Pineapple StormTV',id:'e1tZUSriYM8',search:'Poesia Acústica 9 Melhor Forma Pineapple StormTV'},
    {name:'Fabio Brazza',artist:'Fabio Brazza',id:'',search:'Fabio Brazza música'},
    {name:'Amor',artist:'Emmanuel Cortes',id:'',search:'Emmanuel Cortes Amor música'},
    {name:'As Flores e o Louco',artist:'Fabio Brazza (prod. WEY)',id:'-YOOjdk6cpQ',search:'Fabio Brazza As Flores e o Louco Prod WEY official'},
    {name:'A Divina Comédia',artist:'Fabio Brazza, Zeus, Gigante no Mic, Nocivo Shomon & Léo Casa 1 (Rap Box)',id:'Ns0D6ZX8AYg',search:'Rap Box A Divina Comedia Fabio Brazza Zeus Gigante no Mic Nocivo Shomon Leo Casa 1'},
    {name:'Anos Luz',artist:'Matuê',id:'',search:'Matuê Anos Luz áudio oficial'},
    {name:'Só Uma Noite',artist:'Fabio Brazza e Péricles',id:'xAE9OH258AM',search:''},
    {name:'Dollar',artist:'Only (ou dupla Dollar)',id:'',search:'Only Dollar música'},
  ];

  musicTracks.forEach(track=>{if(!track.search)track.search=[track.name,track.artist].filter(Boolean).join(' ')+' música';});
  const musicPanel=$('pp2-music-panel');let currentVideoId=null,wasMusicPlaying=false;
  const tracks=$('pp2-track-list');
  if(tracks){
    tracks.innerHTML=musicTracks.map((track,i)=>`<button type="button" class="pp2-track-row" data-video="${track.id}" data-search="${track.search}"><span class="pp2-track-number">${String(i+1).padStart(2,'0')}</span><span class="pp2-track-meta"><b>${track.name}</b><small>${track.artist||'PPO ESTÚDIOS'}</small></span><span class="pp2-track-play">${track.id?'▶ TOCAR':'▶ YOUTUBE'}</span></button>`).join('');
    tracks.querySelectorAll('.pp2-track-row').forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.video,query=button.dataset.search||button.querySelector('b')?.textContent||'música',frame=$('pp2-youtube-player');
      if(!frame)return;
      const fallback=$('pp2-music-fallback');
      if(fallback){fallback.href=`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;fallback.textContent=`SE O VÍDEO NÃO ABRIR, BUSQUE "${query}" NO YOUTUBE ↗`;}
      if(id){currentVideoId=id;frame.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;}
      else{currentVideoId=null;frame.src='about:blank';if(fallback){fallback.hidden=false;fallback.href=`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;}}
      tracks.querySelectorAll('.pp2-track-row').forEach(row=>row.classList.toggle('is-playing',row===button));
      say(id?`Abrindo no player: ${button.querySelector('b')?.textContent||'música'}`:`Use o link para encontrar: ${query}`);
    }));
  }
  // Delegação em captura para os botões do menu da campanha.
  const campaign = $('pp2-campaign');
  campaign?.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'pp2-continue') {
      event.preventDefault(); event.stopImmediatePropagation(); launch();
    } else if (button.id === 'pp2-newgame') {
      event.preventDefault(); event.stopImmediatePropagation();
      missionIndex = 0;
      try { localStorage.setItem('ppoPedroPrimeMission', '0'); } catch (_) {}
      launch();
    } else if (button.id === 'pp2-open-music-campaign') {
      event.preventDefault(); event.stopImmediatePropagation();
      musicPanel?.classList.remove('is-hidden');
    }
  }, true);
  $('pp2-open-music')?.addEventListener('click', (event) => { event.preventDefault(); musicPanel?.classList.remove('is-hidden'); });
  $('pp2-open-music-campaign')?.addEventListener('click', (event) => { event.preventDefault(); musicPanel?.classList.remove('is-hidden'); });
  $('pp2-music-close')?.addEventListener('click', () => musicPanel?.classList.add('is-hidden'));
  // Pausa em qualquer abertura de cartaz/pôster/modal e retoma ao fechar.
  function sendYoutubeCommand(func){const frame=$('pp2-youtube-player');if(frame?.contentWindow)frame.contentWindow.postMessage(JSON.stringify({event:'command',func,args:[]}),'*');}
  function pauseGameMusic(){if(currentVideoId){wasMusicPlaying=true;sendYoutubeCommand('pauseVideo');}}
  function resumeGameMusic(){if(wasMusicPlaying&&currentVideoId)sendYoutubeCommand('playVideo');wasMusicPlaying=false;}
  document.addEventListener('click',e=>{const open=e.target.closest('.poster-card,[data-poster],.poster-image');if(open)pauseGameMusic();});
  document.querySelectorAll('dialog').forEach(d=>{d.addEventListener('close',resumeGameMusic);d.addEventListener('click',e=>{if(e.target===d)resumeGameMusic();});});
  const titleDialog=$('title-dialog');if(titleDialog){const observer=new MutationObserver(()=>{if(titleDialog.open)pauseGameMusic();});observer.observe(titleDialog,{attributes:true,attributeFilter:['open']});}
  buildMenu();
})();
