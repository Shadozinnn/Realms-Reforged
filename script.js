// =====================
// DADOS DOS MODS
// =====================
const MODS = {
  "⚙️ Tecnologia & Máquinas": {
    icon: "⚙️",
    mods: [
      { name: "Create", diff: "medio" },
      { name: "Create Crafts & Additions", diff: "medio" },
      { name: "Mekanism", diff: "dificil" },
      { name: "Mekanism: Generators", diff: "dificil" },
      { name: "Mekanism: Tools", diff: "medio" },
      { name: "Industrial Foregoing", diff: "dificil" },
      { name: "Industrial Foregoing Souls", diff: "medio" },
      { name: "More Industrial Foregoing Addons", diff: "medio" },
      { name: "Powah", diff: "medio" },
      { name: "Thermal Expansion", diff: "dificil" },
      { name: "Thermal Dynamics", diff: "dificil" },
      { name: "Thermal Foundation", diff: "facil" },
      { name: "Iron Furnaces", diff: "facil" },
      { name: "Pipez", diff: "medio" },
      { name: "Mob Grinding Utils", diff: "medio" },
      { name: "Torchmaster", diff: "facil" },
      { name: "Trash Cans", diff: "facil" },
    ]
  },
  "📦 Armazenamento": {
    icon: "📦",
    mods: [
      { name: "Applied Energistics 2", diff: "dificil" },
      { name: "Refined Storage", diff: "dificil" },
      { name: "Tom's Simple Storage Mod", diff: "facil" },
      { name: "Sophisticated Storage", diff: "medio" },
      { name: "Sophisticated Backpacks", diff: "facil" },
      { name: "Functional Storage", diff: "medio" },
      { name: "PrettyPipes", diff: "medio" },
    ]
  },
  "🪄 Magia": {
    icon: "🪄",
    mods: [
      { name: "Ars Nouveau", diff: "medio" },
      { name: "Blood Magic", diff: "dificil" },
      { name: "Botania", diff: "medio" },
      { name: "Iron's Spells 'n Spellbooks", diff: "medio" },
      { name: "Wizard's Reborn", diff: "medio" },
      { name: "Enigmatic Legacy", diff: "dificil" },
      { name: "Spellbound Weapons", diff: "medio" },
      { name: "Occultism", diff: "dificil" },
    ]
  },
  "⚔️ Combate & Armas": {
    icon: "⚔️",
    mods: [
      { name: "Tinkers' Construct", diff: "medio" },
      { name: "Silent Gear", diff: "medio" },
      { name: "Simply Swords", diff: "facil" },
      { name: "Simply Swords: Cataclysm", diff: "dificil" },
      { name: "Spartan Weaponry", diff: "facil" },
      { name: "Better Combat", diff: "facil" },
      { name: "Apotheosis", diff: "medio" },
      { name: "Relics", diff: "medio" },
      { name: "Reliquary", diff: "medio" },
      { name: "Artifacts", diff: "facil" },
    ]
  },
  "🦕 Criaturas & Dinossauros": {
    icon: "🦕",
    mods: [
      { name: "Alex's Mobs", diff: "facil" },
      { name: "Prehistoric Fauna", diff: "facil" },
      { name: "Fossils and Archeology: Revival", diff: "medio" },
      { name: "Ice and Fire", diff: "medio" },
      { name: "Mowzie's Mobs", diff: "facil" },
      { name: "Aquamirae", diff: "medio" },
      { name: "Fluffy Fur", diff: "facil" },
    ]
  },
  "🗺️ Exploração & Dimensões": {
    icon: "🗺️",
    mods: [
      { name: "The Twilight Forest", diff: "medio" },
      { name: "Deeper and Darker", diff: "medio" },
      { name: "Terralith", diff: "facil" },
      { name: "When Dungeons Arise", diff: "facil" },
      { name: "Dungeons and Taverns", diff: "facil" },
      { name: "Repurposed Structures", diff: "facil" },
      { name: "YUNG's Better Dungeons", diff: "facil" },
      { name: "YUNG's Better Desert Temples", diff: "facil" },
      { name: "YUNG's Better Jungle Temples", diff: "facil" },
      { name: "YUNG's Better Mineshafts", diff: "facil" },
      { name: "YUNG's Better Nether Fortresses", diff: "facil" },
      { name: "YUNG's Better Ocean Monuments", diff: "facil" },
      { name: "YUNG's Better Strongholds", diff: "facil" },
      { name: "YUNG's Better Witch Huts", diff: "facil" },
      { name: "YUNG's Better End Island", diff: "facil" },
      { name: "cataclysm", diff: "dificil" },
    ]
  },
  "🎨 Visual & Interface": {
    icon: "🎨",
    mods: [
      { name: "Embeddium", diff: "facil" },
      { name: "Oculus", diff: "facil" },
      { name: "3d-Skin-Layers", diff: "facil" },
      { name: "Entity Model Features", diff: "facil" },
      { name: "Entity Texture Features", diff: "facil" },
      { name: "Continuity", diff: "facil" },
      { name: "Chipped", diff: "facil" },
      { name: "Rechiseled", diff: "facil" },
      { name: "Macaw's Bridges", diff: "facil" },
      { name: "Macaw's Doors", diff: "facil" },
      { name: "Macaw's Fences and Walls", diff: "facil" },
      { name: "Macaw's Roofs", diff: "facil" },
      { name: "Macaw's Stairs and Balconies", diff: "facil" },
      { name: "Macaw's Windows", diff: "facil" },
      { name: "Sound Physics Remastered", diff: "facil" },
      { name: "SimpleHats", diff: "facil" },
      { name: "Apothic Attributes", diff: "facil" },
      { name: "Item Borders", diff: "facil" },
      { name: "Prism", diff: "facil" },
    ]
  },
  "🧭 Qualidade de Vida": {
    icon: "🧭",
    mods: [
      { name: "Just Enough Items", diff: "facil" },
      { name: "Jade", diff: "facil" },
      { name: "Xaero's Minimap", diff: "facil" },
      { name: "Xaero's World Map", diff: "facil" },
      { name: "Waystones", diff: "facil" },
      { name: "Scaling Health", diff: "facil" },
      { name: "AppleSkin", diff: "facil" },
      { name: "Mouse Tweaks", diff: "facil" },
      { name: "Controlling", diff: "facil" },
      { name: "Explorer's Compass", diff: "facil" },
      { name: "Nature's Compass", diff: "facil" },
      { name: "FTB Quests", diff: "facil" },
      { name: "FTB Chunks", diff: "facil" },
      { name: "FTB Ultimine", diff: "facil" },
      { name: "Lootr", diff: "facil" },
      { name: "Clumps", diff: "facil" },
      { name: "morehitboxes", diff: "facil" },
    ]
  },
  "🔧 Dependências & APIs": {
    icon: "🔧",
    mods: [
      { name: "GeckoLib 4", diff: "dep" },
      { name: "Architectury", diff: "dep" },
      { name: "Cloth Config v10 API", diff: "dep" },
      { name: "Curios API", diff: "dep" },
      { name: "Caelus API", diff: "dep" },
      { name: "Patchouli", diff: "dep" },
      { name: "Mantle", diff: "dep" },
      { name: "Citadel", diff: "dep" },
      { name: "Balm", diff: "dep" },
      { name: "Placebo", diff: "dep" },
      { name: "Bookshelf", diff: "dep" },
      { name: "CoFH Core", diff: "dep" },
      { name: "TerraBlender", diff: "dep" },
      { name: "YUNG's API", diff: "dep" },
      { name: "GuideME", diff: "dep" },
      { name: "Iceberg", diff: "dep" },
      { name: "Iron's Lib", diff: "dep" },
      { name: "LionfishAPI", diff: "dep" },
      { name: "Athena", diff: "dep" },
      { name: "AttributeFix", diff: "dep" },
      { name: "Resourceful Lib", diff: "dep" },
      { name: "Silent Lib", diff: "dep" },
      { name: "Titanium", diff: "dep" },
      { name: "Player Animator", diff: "dep" },
      { name: "Sophisticated Core", diff: "dep" },
      { name: "Obscure API", diff: "dep" },
      { name: "OctoLib", diff: "dep" },
      { name: "Runelic", diff: "dep" },
      { name: "Sinytra Connector", diff: "dep" },
      { name: "Forgified Fabric API", diff: "dep" },
      { name: "FTB Library", diff: "dep" },
      { name: "FTB Teams", diff: "dep" },
      { name: "Accessories", diff: "dep" },
      { name: "Searchables", diff: "dep" },
      { name: "SuperMartijn642's Config Library", diff: "dep" },
      { name: "SuperMartijn642's Core Lib", diff: "dep" },
      { name: "DarkUtilities", diff: "dep" },
      { name: "PigPen", diff: "dep" },
      { name: ".connector", diff: "dep" },
    ]
  },
  "⚡ Performance": {
    icon: "⚡",
    mods: [
      { name: "Ferrite Core", diff: "facil" },
      { name: "ModernFix", diff: "facil" },
      { name: "Memory Leak Fix", diff: "facil" },
      { name: "EntityCulling", diff: "facil" },
      { name: "ImmediatelyFast", diff: "facil" },
      { name: "BadOptimizations", diff: "facil" },
      { name: "Fusion", diff: "facil" },
    ]
  }
};

// =====================
// CONSTANTES
// =====================
const diffLabels = { facil: "Fácil", medio: "Médio", dificil: "Difícil", dep: "Dependência" };
const diffClass  = { facil: "easy",  medio: "med",   dificil: "hard",    dep: "dep" };

let currentMod  = null;
let isStreaming  = false;

// =====================
// MONTA SIDEBAR
// =====================
function buildSidebar() {
  const container = document.getElementById('modList');

  for (const [cat, data] of Object.entries(MODS)) {
    const group = document.createElement('div');
    group.className = 'cat-group';
    group.dataset.cat = cat;

    const header = document.createElement('div');
    header.className = 'cat-header';
    header.innerHTML = `<span>${cat}</span><span class="arrow">▾</span>`;

    const list = document.createElement('div');
    list.className = 'mod-list';
    list.dataset.catList = cat;

    header.onclick = () => {
      header.classList.toggle('collapsed');
      list.classList.toggle('hidden');
    };

    for (const mod of data.mods) {
      const item = document.createElement('div');
      item.className = 'mod-item';
      item.dataset.mod  = mod.name;
      item.dataset.cat  = cat;
      item.dataset.diff = mod.diff;
      item.innerHTML    = mod.name + (mod.diff === 'dep' ? '<span class="dep-badge">dep</span>' : '');
      item.onclick      = () => selectMod(mod.name, cat, mod.diff);
      list.appendChild(item);
    }

    group.appendChild(header);
    group.appendChild(list);
    container.appendChild(group);
  }
}

// =====================
// FILTRO DE BUSCA
// =====================
function filterMods(query) {
  const q = query.toLowerCase().trim();

  for (const item of document.querySelectorAll('.mod-item')) {
    item.style.display = item.dataset.mod.toLowerCase().includes(q) ? '' : 'none';
  }

  for (const group of document.querySelectorAll('.cat-group')) {
    const hasVisible = [...group.querySelectorAll('.mod-item')].some(i => i.style.display !== 'none');
    group.style.display = hasVisible ? '' : 'none';
  }
}

// =====================
// SELECIONA MOD E GERA TUTORIAL
// =====================
async function selectMod(modName, catName, diff) {
  if (isStreaming) return;

  // Atualiza item ativo
  document.querySelectorAll('.mod-item').forEach(i => i.classList.remove('active'));
  const activeItem = document.querySelector(`.mod-item[data-mod="${modName}"]`);
  if (activeItem) activeItem.classList.add('active');

  currentMod = modName;

  const main     = document.getElementById('mainPanel');
  const catLabel = catName.replace(/^[^\s]+\s/, '');

  main.innerHTML = `
    <div class="tutorial-panel" id="tutorialPanel">
      <div class="tutorial-header">
        <div class="tutorial-header-left">
          <div class="mod-name">${modName}</div>
          <div class="mod-tags">
            <span class="tag tag-cat">${catLabel}</span>
            <span class="tag tag-${diffClass[diff]}">${diffLabels[diff]}</span>
          </div>
        </div>
        <button class="regen-btn" id="regenBtn" onclick="selectMod('${modName}', '${catName}', '${diff}')">
          ↻ Regenerar
        </button>
      </div>
      <div class="loading-state" id="loadingState">
        <div class="spinner"></div>
        <div class="loading-text">Gerando tutorial com IA...</div>
      </div>
      <div class="tutorial-content" id="tutorialContent" style="display:none"></div>
    </div>
  `;

  isStreaming = true;
  document.getElementById('regenBtn').disabled = true;

  const prompt = `Você é um especialista em Minecraft modpack. Escreva um tutorial completo em português brasileiro sobre o mod "${modName}" para o jogo Minecraft, no contexto do modpack "Chaos & Cogs" (Forge 1.20.1) com mods de tecnologia, magia, exploração e combate.

O tutorial deve ter:

# ${modName}

## O que é este mod?
(explique o que o mod faz, para que serve, qual o tema/foco dele)

## Por que usar no modpack?
(como ele se encaixa no contexto de Chaos & Cogs e como combina com outros mods do pack)

## Como começar
(primeiros passos — o que craftar primeiro, como dar início ao mod)

## Mecânicas principais
(explique as mecânicas mais importantes com exemplos práticos)

## Dicas e truques
(dicas úteis para jogar em grupo, coisas que muita gente não sabe)

## Combina bem com...
(cite 2-3 outros mods do pack que combinam bem com esse)

Use linguagem casual e amigável, como se fosse um amigo explicando. Seja prático e direto. Use **negrito** para termos importantes. Use listas quando necessário. Não escreva em markdown puro — escreva em HTML simples usando apenas: <h1>, <h2>, <h3>, <p>, <ul>, <ol>, <li>, <strong>, <em>, <code>. Não inclua <html>, <body>, <head> ou qualquer tag de estrutura. Apenas o conteúdo interno.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        stream: true,
        messages: [{ role: "user", content: prompt }]
      })
    });

    if (!response.ok) throw new Error('API error');

    document.getElementById('loadingState').style.display = 'none';
    const contentDiv = document.getElementById('tutorialContent');
    contentDiv.style.display = 'block';

    let htmlBuffer = '';
    contentDiv.innerHTML = '<span class="stream-cursor"></span>';

    const reader  = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const lines = decoder.decode(value).split('\n');

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const data = line.slice(6).trim();
        if (data === '[DONE]') continue;
        try {
          const parsed = JSON.parse(data);
          if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
            htmlBuffer += parsed.delta.text;
            contentDiv.innerHTML = htmlBuffer + '<span class="stream-cursor"></span>';
            contentDiv.scrollTop = contentDiv.scrollHeight;
          }
        } catch { /* ignora linhas inválidas */ }
      }
    }

    // Render final sem cursor
    contentDiv.innerHTML = htmlBuffer;

  } catch (err) {
    document.getElementById('loadingState').innerHTML = `
      <div style="color: var(--danger); text-align:center;">
        <div style="font-size: 32px; margin-bottom: 12px;">⚠️</div>
        <p>Erro ao gerar tutorial.</p>
        <p style="font-size:12px; color: var(--muted); margin-top:8px;">Verifique sua conexão e tente novamente.</p>
      </div>
    `;
  } finally {
    isStreaming = false;
    const btn = document.getElementById('regenBtn');
    if (btn) btn.disabled = false;
  }
}

// =====================
// INIT
// =====================
buildSidebar();
