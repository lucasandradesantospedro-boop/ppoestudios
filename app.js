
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
    "series-screen"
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
    "series-screen"
  ].forEach((screenId) => {
    const screen = $(screenId);
    if (screen) screen.classList.add("is-hidden");
  });

  // Os perfis ficam salvos neste navegador. Não apaga nem recria os dados
  // quando o site é atualizado ou publicado novamente no GitHub Pages.
  loadProfiles();
}


// ========================================
// ANIMAÇÃO DE ABERTURA — COM SAÍDA GARANTIDA
// ========================================

const splash = $("splash");
const splashAudio = $("splash-audio");
let splashAudioStarted = false;
let splashFinished = false;

function startSplashAudio() {
  if (!splashAudio || splashAudioStarted || splashFinished) return;
  if (splash && !splash.isConnected) return;

  splashAudio.volume = 0.62;
  const playback = splashAudio.play();

  if (playback && typeof playback.then === "function") {
    playback.then(() => {
      splashAudioStarted = true;
    }).catch(() => {
      // O navegador pode bloquear a reprodução automática.
      // Uma nova tentativa será feita no primeiro toque/clique.
    });
  }
}

function finishSplash() {
  if (splashFinished) return;
  splashFinished = true;

  if (!splash) return;
  splash.classList.add("splash-out");
  splash.style.opacity = "0";
  splash.style.pointerEvents = "none";

  // Interrompe o áudio da abertura quando a tela termina.
  if (splashAudio && !splashAudioStarted) {
    splashAudio.pause();
    splashAudio.currentTime = 0;
  }

  setTimeout(() => {
    if (splash.isConnected) splash.remove();
  }, 800);
}

// Não espera imagens, fontes ou o áudio terminarem de carregar.
// A abertura começa a fechar assim que o HTML estiver pronto.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    startSplashAudio();
    setTimeout(finishSplash, 1500);
  }, { once: true });
} else {
  startSplashAudio();
  setTimeout(finishSplash, 1500);
}

// Plano de segurança: mesmo que algum recurso ou script atrase,
// a tela de carregamento nunca deve ficar presa.
setTimeout(finishSplash, 5000);

["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
  window.addEventListener(eventName, startSplashAudio, { once: true, passive: true });
});
