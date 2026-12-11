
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
        src="assets/posters/${item.slug}.svg"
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

window.addEventListener("load", () => {
  startSplashAudio();
  setTimeout(() => {
    if (!splash) return;

    splash.classList.add("splash-out");
    splash.style.opacity = "0";

    setTimeout(() => splash.remove(), 750);
  }, 1400);
});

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
    {name:"Cavaleiro Sombrio",icon:"🛡️",color:"#9ba8b8",speed:3.0},
    {name:"Guardião de Prata",icon:"⚔️",color:"#c5d2df",speed:3.0},
    {name:"Tortugon Jovem",icon:"🐢",color:"#91bd57",speed:2.8},
    {name:"Herói H",icon:"🦸",color:"#e9e9ed",speed:3.1},
    {name:"Tortugon",icon:"🐢",color:"#72a94a",speed:2.6},
    {name:"Urso Polar",icon:"🐻‍❄️",color:"#e7edf0",speed:2.5},
    {name:"Pinguim Elegante",icon:"🐧",color:"#f0f0ed",speed:2.9},
    {name:"Pato de Cartola",icon:"🎩",color:"#f1eee1",speed:3.0},
    {name:"Lontra Mecânica",icon:"🦦",color:"#a87c55",speed:3.2},
    {name:"Tubarão Guerreiro",icon:"🦈",color:"#a6b5c0",speed:2.7}
  ];
  const saved = (()=>{try{return JSON.parse(localStorage.getItem("ppo-game-save")||"{}")}catch{return {}}})();
  let selected = Math.max(0,Math.min(roster.length-1,Number(saved.character)||0));
  let player = {x:W/2,y:H/2,hp:100,energy:100,xp:saved.xp||0,coins:saved.coins||0,level:saved.level||1,wood:saved.wood||0,stone:saved.stone||0,herb:saved.herb||0,crystal:saved.crystal||0,kills:saved.kills||0};
  let camera={x:0,y:0}, keys={}, monsters=[], drops=[], trees=[], rocks=[], herbs=[], gameRunning=false, last=0, toastTimer=0, attackFlash=0;
  const knightArt = new Image();
  knightArt.src = "assets/game/cavaleiro-sombrio.webp";
  const world={w:2600,h:1900};
  let questDone=player.kills>=3;
  const rand=(a,b)=>Math.random()*(b-a)+a;
  function buildWorld(){
    monsters=[];drops=[];trees=[];rocks=[];herbs=[];
    for(let i=0;i<75;i++) trees.push({x:rand(70,world.w-70),y:rand(70,world.h-70),r:rand(17,26)});
    for(let i=0;i<36;i++) rocks.push({x:rand(60,world.w-60),y:rand(60,world.h-60),r:rand(11,17)});
    for(let i=0;i<42;i++) herbs.push({x:rand(40,world.w-40),y:rand(40,world.h-40),taken:false});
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
    $("game-avatar").textContent=c.icon;$("game-player-name").textContent=c.name;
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
    let nearest=null,d=62,type="";
    [...trees.map(o=>({...o,type:"tree"})),...rocks.map(o=>({...o,type:"rock"})),...herbs.filter(o=>!o.taken).map(o=>({...o,type:"herb"})),...drops.map(o=>({...o,type:"drop"}))].forEach(o=>{const n=Math.hypot(o.x-player.x,o.y-player.y);if(n<d){d=n;nearest=o;type=o.type;}});
    if(!nearest){notify("Chegue mais perto de uma árvore, pedra ou recurso.");return;}
    if(type==="tree"){player.wood+=2;trees.splice(trees.findIndex(o=>o.x===nearest.x&&o.y===nearest.y),1);notify("+2 madeiras coletadas.");}
    if(type==="rock"){player.stone+=2;rocks.splice(rocks.findIndex(o=>o.x===nearest.x&&o.y===nearest.y),1);notify("+2 pedras coletadas.");}
    if(type==="herb"){const h=herbs.find(o=>o.x===nearest.x&&o.y===nearest.y);if(h)h.taken=true;player.herb++;player.hp=Math.min(100,player.hp+12);notify("Erva medicinal coletada. +12 de vida.");}
    if(type==="drop"){const ix=drops.findIndex(o=>o.x===nearest.x&&o.y===nearest.y);const item=drops.splice(ix,1)[0];if(item.type==="crystal"){player.crystal++;notify("+1 cristal sombrio.");}else{player.coins+=3;notify("+3 moedas.");}}
    updateHud();save();
  }
  function drawWorld(){
    ctx.fillStyle="#315d3e";ctx.fillRect(0,0,W,H);
    const ox=-camera.x%TILE,oy=-camera.y%TILE;
    for(let y=oy;y<H;y+=TILE)for(let x=ox;x<W;x+=TILE){ctx.fillStyle=((Math.floor((x-ox)/TILE)+Math.floor((y-oy)/TILE))%2)?"#356644":"#386b47";ctx.fillRect(x,y,TILE,TILE);if((Math.floor((x-ox)/TILE)*7+Math.floor((y-oy)/TILE)*13)%19===0){ctx.fillStyle="#91b36b55";ctx.fillRect(x+12,y+17,3,3);}}
    // trilha de terra serpenteando pelo mapa
    ctx.strokeStyle="#9a8657";ctx.lineWidth=54;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-camera.x+0,-camera.y+920);ctx.bezierCurveTo(500-camera.x,700-camera.y,600-camera.x,1200-camera.y,1300-camera.x,900-camera.y);ctx.bezierCurveTo(1800-camera.x,650-camera.y,1900-camera.x,1250-camera.y,2600-camera.x,820-camera.y);ctx.stroke();
    trees.forEach(t=>{const x=t.x-camera.x,y=t.y-camera.y;if(x<-40||x>W+40||y<-40||y>H+40)return;ctx.fillStyle="#4a3525";ctx.fillRect(x-5,y+3,10,18);ctx.fillStyle="#1d472d";ctx.beginPath();ctx.arc(x,y,t.r+5,0,Math.PI*2);ctx.fill();ctx.fillStyle="#397b46";ctx.beginPath();ctx.arc(x-3,y-5,t.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#75a85c";ctx.beginPath();ctx.arc(x-7,y-10,5,0,Math.PI*2);ctx.fill();});
    rocks.forEach(r=>{const x=r.x-camera.x,y=r.y-camera.y;if(x<-30||x>W+30||y<-30||y>H+30)return;ctx.fillStyle="#6b7774";ctx.beginPath();ctx.ellipse(x,y,r.r,r.r*.72,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#a4b1a7";ctx.fillRect(x-5,y-5,8,4);});
    herbs.forEach(h=>{if(h.taken)return;const x=h.x-camera.x,y=h.y-camera.y;if(x<-10||x>W+10||y<-10||y>H+10)return;ctx.fillStyle="#b9e66d";ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#e0f7a5";ctx.beginPath();ctx.moveTo(x,y+4);ctx.lineTo(x,y+11);ctx.stroke();});
    drops.forEach(d=>{const x=d.x-camera.x,y=d.y-camera.y;ctx.fillStyle=d.type==="crystal"?"#a68bff":"#f1cf69";ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();});
    monsters.forEach(m=>{if(!m.alive)return;const x=m.x-camera.x,y=m.y-camera.y;if(x<-35||x>W+35||y<-35||y>H+35)return;ctx.fillStyle="#291d2b";ctx.beginPath();ctx.arc(x,y,17,0,Math.PI*2);ctx.fill();ctx.fillStyle="#8b3e58";ctx.beginPath();ctx.arc(x-6,y-4,4,0,Math.PI*2);ctx.arc(x+6,y-4,4,0,Math.PI*2);ctx.fill();ctx.fillStyle="#100d16";ctx.fillRect(x-18,y-27,36,5);ctx.fillStyle="#db5967";ctx.fillRect(x-18,y-27,36*(m.hp/m.max),5);if(m.hit>0){ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,22,0,Math.PI*2);ctx.stroke();m.hit--; }});
    // jogador
    const px=player.x-camera.x,py=player.y-camera.y,c=roster[selected];
    ctx.fillStyle="#172019";ctx.beginPath();ctx.ellipse(px,py+15,16,7,0,0,Math.PI*2);ctx.fill();
    if(selected===0 && knightArt.complete && knightArt.naturalWidth){
      ctx.drawImage(knightArt,px-24,py-42,48,62);
    } else {
      ctx.fillStyle=c.color;ctx.beginPath();ctx.arc(px,py,14,0,Math.PI*2);ctx.fill();
      ctx.font="25px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(c.icon,px,py);
    }
    if(attackFlash>0){ctx.strokeStyle="#e8f5ff";ctx.lineWidth=4;ctx.beginPath();ctx.arc(px,py,33,-.8,1.8);ctx.stroke();attackFlash--;}
    // bordas e nomes de região
    ctx.fillStyle="#e0f2d9";ctx.font="bold 12px sans-serif";ctx.fillText("VALE DAS ORIGENS",18,26);
  }
  function update(dt){
    const c=roster[selected],speed=c.speed*(dt/16.67);
    let dx=(keys.right?1:0)-(keys.left?1:0),dy=(keys.down?1:0)-(keys.up?1:0);
    if(dx&&dy){dx*=.707;dy*=.707;}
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
