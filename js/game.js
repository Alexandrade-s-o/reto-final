// ============================================================
// CHEF SNACK INTELIGENTE — Game Logic (Canvas Image Edition + Refined Gameplay)
// ============================================================

// ===== IMAGE GENERATION VIA CANVAS =====
const INGREDIENT_COLORS = {
  'pina':      ['#FFF176','#FF8F00'], 'manzana': ['#EF9A9A','#C62828'],
  'pera':      ['#E6EE9C','#558B2F'], 'naranja':  ['#FFCC80','#E65100'],
  'dulces':    ['#F48FB1','#880E4F'], 'soda':     ['#80DEEA','#00838F'],
  'yogur':     ['#E1F5FE','#0277BD'], 'granola':  ['#FFCC80','#6D4C41'],
  'nueces':    ['#D7CCC8','#4E342E'], 'galletas': ['#FFECB3','#F57F17'],
  'chocolate': ['#BCAAA4','#3E2723'], 'zanahoria':['#FFAB40','#BF360C'],
  'apio':      ['#C8E6C9','#2E7D32'], 'tomate':   ['#EF9A9A','#B71C1C'],
  'hummus':    ['#FFF9C4','#F9A825'], 'papas':    ['#FFF176','#F57F17'],
  'mayo':      ['#FFFDE7','#F9A825'], 'almendras':['#FFE0B2','#BF360C'],
  'pasas':     ['#CE93D8','#6A1B9A'], 'chips':    ['#FFCC02','#E65100'],
  'miel':      ['#FFE57F','#FF6F00'], 'cupcake':  ['#F8BBD9','#AD1457'],
  'aguacate':  ['#A5D6A7','#1B5E20'], 'limon':    ['#FFF9C4','#F9A825'],
  'tostada':   ['#FFCC80','#6D4C41'], 'queso':    ['#FFF176','#F9A825'],
  'avena':     ['#DCE775','#827717']
};

const RECIPE_COLORS = {
  'frutas':    ['#FF8A65','#D84315'], 'yogur':    ['#4FC3F7','#0277BD'],
  'hummus':    ['#FFB74D','#E65100'], 'frutos':   ['#A1887F','#4E342E'],
  'avena':     ['#DCE775','#558B2F'], 'guacamole':['#81C784','#1B5E20']
};

const IMG_CACHE = {};

function generateFoodImg(emoji, colors, size, label) {
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Shadow
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = size * 0.1;
  ctx.shadowOffsetY = size * 0.04;

  // Gradient circle
  const grad = ctx.createRadialGradient(size*0.4, size*0.35, size*0.05, size/2, size/2, size/2);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(1, colors[1]);
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2 - size*0.04, 0, Math.PI*2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Highlight
  ctx.shadowColor = 'transparent';
  const hl = ctx.createRadialGradient(size*0.35, size*0.3, 0, size*0.4, size*0.35, size*0.28);
  hl.addColorStop(0, 'rgba(255,255,255,0.55)');
  hl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2 - size*0.04, 0, Math.PI*2);
  ctx.fillStyle = hl;
  ctx.fill();

  // Emoji
  const emojiSize = label ? size * 0.45 : size * 0.52;
  const emojiY    = label ? size * 0.47 : size * 0.54;
  ctx.font = `${emojiSize}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, size/2, emojiY);

  // Label (for recipes)
  if (label) {
    ctx.font = `bold ${size*0.09}px Nunito,sans-serif`;
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillText(label, size/2, size * 0.88);
  }

  return canvas.toDataURL();
}

function preGenerateImages() {
  Object.values(INGREDIENTS_DB).forEach(ing => {
    const c = INGREDIENT_COLORS[ing.id] || ['#CFD8DC','#607D8B'];
    IMG_CACHE['ing_' + ing.id] = generateFoodImg(ing.emoji, c, 180, null);
  });
  RECIPES.forEach(r => {
    const c = RECIPE_COLORS[r.id] || ['#FF8A65','#D84315'];
    IMG_CACHE['rec_' + r.id] = generateFoodImg(r.emoji, c, 260, r.name);
  });
}

// ===== DATA =====
const INGREDIENTS_DB = {
  'pina':      { id:'pina',      name:'Piña',        emoji:'🍍' },
  'manzana':   { id:'manzana',   name:'Manzana',     emoji:'🍎' },
  'pera':      { id:'pera',      name:'Pera',        emoji:'🍐' },
  'naranja':   { id:'naranja',   name:'Naranja',     emoji:'🍊' },
  'dulces':    { id:'dulces',    name:'Dulces',      emoji:'🍬' },
  'soda':      { id:'soda',      name:'Soda',        emoji:'🥤' },
  'yogur':     { id:'yogur',     name:'Yogur',       emoji:'🥛' },
  'granola':   { id:'granola',   name:'Granola',     emoji:'🌾' },
  'nueces':    { id:'nueces',    name:'Nueces',      emoji:'🥜' },
  'galletas':  { id:'galletas',  name:'Galletas',    emoji:'🍪' },
  'chocolate': { id:'chocolate', name:'Chocolate',   emoji:'🍫' },
  'zanahoria': { id:'zanahoria', name:'Zanahoria',   emoji:'🥕' },
  'apio':      { id:'apio',      name:'Apio',        emoji:'🥬' },
  'tomate':    { id:'tomate',    name:'Tomate',      emoji:'🍅' },
  'hummus':    { id:'hummus',    name:'Hummus',      emoji:'🫙' },
  'papas':     { id:'papas',     name:'Papas Fritas',emoji:'🍟' },
  'mayo':      { id:'mayo',      name:'Mayonesa',    emoji:'🥫' },
  'almendras': { id:'almendras', name:'Almendras',   emoji:'🌰' },
  'pasas':     { id:'pasas',     name:'Pasas',       emoji:'🍇' },
  'chips':     { id:'chips',     name:'Chips',       emoji:'🍿' },
  'miel':      { id:'miel',      name:'Miel',        emoji:'🍯' },
  'cupcake':   { id:'cupcake',   name:'Cupcake',     emoji:'🧁' },
  'aguacate':  { id:'aguacate',  name:'Aguacate',    emoji:'🥑' },
  'limon':     { id:'limon',     name:'Limón',       emoji:'🍋' },
  'tostada':   { id:'tostada',   name:'Tostada',     emoji:'🫓' },
  'queso':     { id:'queso',     name:'Queso',       emoji:'🧀' },
  'avena':     { id:'avena',     name:'Avena',       emoji:'🌾' }
};

const RECIPES = [
  {
    id:'frutas', name:'Frutas Frescas', emoji:'🍍',
    instruction:'Combina frutas naturales',
    correct:['pina','manzana','pera','naranja'],
    wrong:['dulces','soda'],
    hint:'Piña, Manzana, Pera, Naranja'
  },
  {
    id:'yogur', name:'Yogur con Nueces', emoji:'🥛',
    instruction:'Mezcla yogur con ingredientes sanos',
    correct:['yogur','granola','nueces'],
    wrong:['galletas','chocolate'],
    hint:'Yogur, Granola, Nueces'
  },
  {
    id:'hummus', name:'Verduras con Hummus', emoji:'🥕',
    instruction:'Prepara verduras crujientes',
    correct:['zanahoria','apio','tomate','hummus'],
    wrong:['papas','mayo'],
    hint:'Zanahoria, Apio, Tomate, Hummus'
  },
  {
    id:'frutos', name:'Mix Frutos Secos', emoji:'🥜',
    instruction:'Mezcla los frutos secos correctos',
    correct:['almendras','nueces','pasas'],
    wrong:['chips'],
    hint:'Almendras, Nueces, Pasas'
  },
  {
    id:'avena', name:'Palitos de Avena', emoji:'🌾',
    instruction:'Elige los ingredientes correctos',
    correct:['avena','miel','nueces'],
    wrong:['chocolate','cupcake'],
    hint:'Avena, Miel, Nueces'
  },
  {
    id:'guacamole', name:'Guacamole con Tostadas', emoji:'🥑',
    instruction:'Prepara el guacamole perfecto',
    correct:['aguacate','limon','tomate','tostada'],
    wrong:['queso','mayo'],
    hint:'Aguacate, Limón, Tomate, Tostada'
  }
];

const BADGES = [
  {id:'guac',    emoji:'🥑', name:'Master Aguacate',  condition: s => s.recipeDone.includes('guacamole')},
  {id:'veggie',  emoji:'🥕', name:'Veggie Lover',     condition: s => s.recipeDone.includes('hummus')},
  {id:'nut',     emoji:'🥜', name:'Experto en Nueces',condition: s => s.recipeDone.includes('frutos')},
  {id:'heart',   emoji:'❤️', name:'Salud Perfecta',   condition: s => s.health >= 80},
  {id:'streak3', emoji:'🔥', name:'Racha x3',         condition: s => s.streak >= 3},
  {id:'chef100', emoji:'👨‍🍳', name:'Chef Estrella',    condition: s => s.points >= 100}
];

const AVATARS = ['👨‍🍳','👩‍🍳','🧑‍🍳','👦','👧','🧑','👨','👩','🦸','🦸‍♀️','🧙','🧚'];

const CHALLENGES = [
  {id:'c1', icon:'🍽️', title:'Haz 3 snacks perfectos', desc:'Sin equivocarte',   goal:3, key:'perfectRecipes', reward:'+50 ⭐'},
  {id:'c2', icon:'🎮', title:'Juega 2 lecciones',      desc:'Completa 2 recetas',goal:2, key:'gamesPlayed',    reward:'+30 ⭐'},
  {id:'c3', icon:'❤️', title:'Mantén tu salud alta',   desc:'Termina con 100',   goal:1, key:'perfectHealth',  reward:'+100 ⭐'}
];

// ===== STATE =====
let state = {
  points:0, streak:0, health:100, recipeDone:[],
  perfectRecipes:0, gamesPlayed:0, perfectHealth:0,
  name:'Chef Saludable', avatar:'👨‍🍳',
  lastPlayed:null, badges:[]
};

function loadState(){
  try{
    const s = JSON.parse(localStorage.getItem('chefSnackV2') || '{}');
    state = Object.assign(state, s);
    if(state.avatar && state.avatar.includes('http')) state.avatar = '👨‍🍳';
  }catch(e){}
}
function saveState(){ localStorage.setItem('chefSnackV2', JSON.stringify(state)); }

// ===== GAME STATE =====
let currentRecipe = null;
let droppedIngredients = [];
let gameActive = false;
let allIngredients = [];

// New Gameplay Variables
let lives = 3;
let currentLevel = 1;
const maxLevels = 6;
let recipeOrder = [];
let gameScore = 0;

// Timer
let timerInterval;
const MAX_TIME = 45;
let timeLeft = MAX_TIME;

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  preGenerateImages();
  renderMascot();
  setTimeout(() => {
    const splash = document.getElementById('splash');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.classList.add('hidden');
      document.getElementById('app').classList.remove('hidden');
      updateAllUI();
    }, 500);
  }, 1500);
});

function renderMascot() {
  document.querySelectorAll('.mascot-big-img').forEach(el => { 
    el.src = 'Recurso%201.png'; 
    // Asegurar que si hay fallback se oculte
    if(el.nextElementSibling && el.nextElementSibling.classList.contains('fallback')) {
      el.nextElementSibling.style.display = 'none';
    }
  });

  const bSize = 160;
  const bc = document.createElement('canvas');
  bc.width = bSize; bc.height = bSize;
  const bx = bc.getContext('2d');
  const bg = bx.createRadialGradient(bSize*0.4, bSize*0.35, 5, bSize/2, bSize/2, bSize/2);
  bg.addColorStop(0, '#FFF9E7'); bg.addColorStop(1, '#D4A017');
  bx.beginPath();
  bx.arc(bSize/2, bSize/2, bSize/2-5, 0, Math.PI*2);
  bx.fillStyle = bg; bx.fill();
  bx.font = `${bSize*0.55}px "Segoe UI Emoji","Apple Color Emoji",sans-serif`;
  bx.textAlign = 'center'; bx.textBaseline = 'middle';
  bx.fillText('🥣', bSize/2, bSize/2+5);
  const bowlUrl = bc.toDataURL();
  document.querySelectorAll('.bowl-png').forEach(el => { el.src = bowlUrl; });
}

function updateAllUI(){
  document.getElementById('header-health').textContent = state.health;
  document.getElementById('streak-count').textContent  = state.streak;
  document.getElementById('header-points').textContent = state.points;
  renderHomeUI();
  renderChallenges();
  renderProfile();
}

function navigate(screen){
  if(gameActive && screen !== 'jugar') {
    if(!confirm("¿Abandonar la partida actual?")) return;
    stopTimer();
    gameActive = false;
  }
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('screen-' + screen).classList.add('active');
  document.getElementById('nav-' + screen).classList.add('active');
  
  if(screen === 'jugar' && !gameActive) startGame();
  if(screen === 'home')    renderHomeUI();
  if(screen === 'retos')   renderChallenges();
  if(screen === 'perfil')  renderProfile();
}

function renderHomeUI(){
  document.getElementById('home-health-bar').style.width = state.health + '%';
  const grid = document.getElementById('home-recipes-grid');
  grid.innerHTML = '';
  RECIPES.forEach(r => {
    const unlocked = state.recipeDone.includes(r.id);
    grid.innerHTML += `<div class="recipe-chip" style="opacity:${unlocked?1:0.4}">${r.emoji} ${r.name}</div>`;
  });
}

// ===== GAMEPLAY LOOP =====
function startGame(){
  lives = 3;
  currentLevel = 1;
  gameScore = 0;
  recipeOrder = [...RECIPES];
  shuffle(recipeOrder);
  recipeOrder = recipeOrder.slice(0, maxLevels);
  
  state.gamesPlayed++;
  saveState();
  
  nextLevel();
}

function nextLevel() {
  if (lives <= 0) {
    finishGame(false);
    return;
  }
  if (currentLevel > maxLevels) {
    finishGame(true);
    return;
  }

  loadRecipe(recipeOrder[currentLevel - 1]);
  updateLivesUI();
  document.getElementById('recipe-counter').textContent = `${currentLevel} / ${maxLevels}`;
  startTimer();
}

function loadRecipe(recipe){
  currentRecipe = recipe;
  droppedIngredients = [];
  gameActive = true;

  const imgEl   = document.getElementById('recipe-img');
  imgEl.src = IMG_CACHE['rec_' + recipe.id];

  document.getElementById('recipe-name').textContent        = recipe.name;
  document.getElementById('recipe-instruction').textContent = recipe.instruction;
  document.getElementById('correct-hint').textContent       = '💡 ' + recipe.hint;
  document.getElementById('dropped-items').innerHTML        = '';
  document.getElementById('game-overlay').classList.add('hidden');

  allIngredients = [];
  recipe.correct.forEach(id => {
    if(INGREDIENTS_DB[id]) allIngredients.push({...INGREDIENTS_DB[id], isCorrect:true});
  });
  
  // Add some random wrong ingredients to increase difficulty later
  let wrongOptions = [...recipe.wrong];
  // Add random extra wrong items
  const allOtherIds = Object.keys(INGREDIENTS_DB).filter(id => !recipe.correct.includes(id) && !recipe.wrong.includes(id));
  shuffle(allOtherIds);
  wrongOptions = wrongOptions.concat(allOtherIds.slice(0, 3));
  
  wrongOptions.forEach(id => {
    if(INGREDIENTS_DB[id]) allIngredients.push({...INGREDIENTS_DB[id], isCorrect:false});
  });
  
  shuffle(allIngredients);
  renderIngredients();
}

function renderIngredients(){
  const tray = document.getElementById('ingredients-tray');
  tray.innerHTML = '';
  allIngredients.forEach((ing, i) => {
    const div = document.createElement('div');
    div.className = 'ingredient-item';
    div.id = 'ing-' + i;
    div.innerHTML = `<img src="${IMG_CACHE['ing_' + ing.id]}" class="ingredient-png" alt="${ing.name}"><span class="ing-label">${ing.name}</span>`;
    div.addEventListener('click', () => addIngredient(i));
    tray.appendChild(div);
  });
}

function addIngredient(idx){
  if(!gameActive) return;
  const ing = allIngredients[idx];
  if(!ing) return;
  const el = document.getElementById('ing-' + idx);
  if(el.classList.contains('used')) return;
  el.classList.add('used');

  droppedIngredients.push(ing);
  const dropped = document.getElementById('dropped-items');
  const div = document.createElement('div');
  div.className = 'dropped-wrapper';
  div.innerHTML = `<img src="${IMG_CACHE['ing_' + ing.id]}" class="dropped-png" alt="${ing.name}">`;
  dropped.appendChild(div);
}

function clearBowl(){
  if(!gameActive) return;
  droppedIngredients = [];
  document.getElementById('dropped-items').innerHTML = '';
  document.querySelectorAll('.ingredient-item').forEach(e => e.classList.remove('used'));
}

function checkRecipe(){
  if(!gameActive) return;
  if(droppedIngredients.length === 0) return showToast('Añade ingredientes primero');
  
  const correctOnes = currentRecipe.correct;
  const droppedIds  = droppedIngredients.map(i => i.id);
  
  let matched = 0;
  correctOnes.forEach(c => { if(droppedIds.includes(c)) matched++; });
  const hasWrong = droppedIngredients.some(i => !i.isCorrect);
  const perfect  = (matched === correctOnes.length && !hasWrong);
  
  if(perfect){
    stopTimer();
    const pointsEarned = 50 + (timeLeft > 20 ? 20 : 0);
    gameScore += pointsEarned;
    state.points += pointsEarned;
    state.perfectRecipes++;
    if(!state.recipeDone.includes(currentRecipe.id)) state.recipeDone.push(currentRecipe.id);
    
    showScorePopup(`+${pointsEarned} ⭐`);
    currentLevel++;
    setTimeout(() => {
      if(currentLevel > maxLevels) finishGame(true);
      else nextLevel();
    }, 1200);
    
  } else {
    // Shake effect
    const zone = document.getElementById('drop-zone');
    zone.classList.remove('shake');
    void zone.offsetWidth; // trigger reflow
    zone.classList.add('shake');
    
    lives--;
    state.health = Math.max(0, state.health - 5);
    updateLivesUI();
    updateAllUI();
    
    if (lives <= 0) {
      stopTimer();
      finishGame(false);
    } else {
      showToast('❌ Algo falta o sobra.');
      clearBowl();
    }
  }
}

// ===== TIMER LOGIC =====
function startTimer() {
  stopTimer();
  timeLeft = MAX_TIME - (currentLevel * 2); // gets slightly faster
  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if(timeLeft <= 0) {
      stopTimer();
      lives--;
      updateLivesUI();
      if(lives <= 0) finishGame(false);
      else {
        showToast('⏰ ¡Tiempo agotado!');
        clearBowl();
        startTimer();
      }
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function updateTimerUI() {
  document.getElementById('timer-val').textContent = timeLeft;
  const bar = document.getElementById('timer-bar');
  const pct = (timeLeft / (MAX_TIME - (currentLevel * 2))) * 100;
  bar.style.width = `${Math.max(0, pct)}%`;
  if(timeLeft <= 10) bar.classList.add('danger');
  else bar.classList.remove('danger');
}

function updateLivesUI() {
  let text = '';
  for(let i=0; i<3; i++) text += i < lives ? '❤️' : '🖤';
  document.getElementById('lives-display').textContent = text;
}

function showScorePopup(text) {
  const popup = document.getElementById('score-popup');
  popup.textContent = text;
  popup.classList.remove('hidden');
  popup.style.animation = 'none';
  void popup.offsetWidth;
  popup.style.animation = 'floatUp 1s ease-out forwards';
  setTimeout(() => popup.classList.add('hidden'), 1000);
}

// ===== GAME OVER =====
function finishGame(success){
  gameActive = false;
  const card = document.getElementById('overlay-card');
  card.className = 'overlay-card ' + (success ? 'success' : 'fail');
  
  if(success){
    document.getElementById('overlay-icon').textContent  = '🏆';
    document.getElementById('overlay-title').textContent = '¡Nivel Completado!';
    document.getElementById('overlay-msg').textContent   = `Ganaste ${gameScore} ⭐ puntos`;
    
    let stars = '';
    for(let i=0; i<lives; i++) stars += '⭐ ';
    document.getElementById('overlay-stars').textContent = stars;
    document.getElementById('overlay-stars').style.fontSize = '2rem';
    document.getElementById('overlay-stars').style.marginBottom = '1rem';
    document.getElementById('overlay-stars').style.color = 'var(--yellow)';
    
    if(lives === 3) state.perfectHealth++;
    state.streak++;
  } else {
    document.getElementById('overlay-icon').textContent  = '💔';
    document.getElementById('overlay-title').textContent = '¡Sin vidas!';
    document.getElementById('overlay-msg').textContent   = 'Repasa las recetas y vuelve a intentar.';
    document.getElementById('overlay-stars').textContent = '';
    state.streak = 0;
  }
  
  checkBadges();
  saveState();
  updateAllUI();
  
  document.getElementById('btn-next').onclick = () => {
    document.getElementById('game-overlay').classList.add('hidden');
    navigate('home');
  };
  document.getElementById('game-overlay').classList.remove('hidden');
}


// ===== REST OF LOGIC =====
function renderChallenges(){
  const list = document.getElementById('challenges-list');
  list.innerHTML = '';
  CHALLENGES.forEach(ch => {
    const val = Math.min(state[ch.key] || 0, ch.goal);
    const pct = (val / ch.goal) * 100;
    list.innerHTML += `
    <div class="challenge-card">
      <div class="challenge-icon">${ch.icon}</div>
      <div class="challenge-info">
        <div class="challenge-title">${ch.title}</div>
        <div class="challenge-progress"><div class="challenge-fill" style="width:${pct}%"></div></div>
        <div class="challenge-reward">${val}/${ch.goal} • ${ch.reward}</div>
      </div>
    </div>`;
  });
}

function renderProfile(){
  document.getElementById('profile-avatar').textContent = state.avatar;
  document.getElementById('profile-name').textContent   = state.name;
  document.getElementById('p-points').textContent       = state.points;
  document.getElementById('p-recipes').textContent      = state.recipeDone.length;
  document.getElementById('p-streak').textContent       = state.streak;
  document.getElementById('p-badges').textContent       = state.badges.length;

  const grid = document.getElementById('profile-badges');
  grid.innerHTML = '';
  BADGES.forEach(b => {
    const earned = state.badges.includes(b.id);
    grid.innerHTML += `
    <div class="badge-card ${earned ? 'earned' : 'locked'}">
      <div class="badge-em">${b.emoji}</div>
      <div class="badge-name">${b.name}</div>
    </div>`;
  });
}

function checkBadges(){
  BADGES.forEach(b => {
    if(!state.badges.includes(b.id) && b.condition(state)){
      state.badges.push(b.id);
      showToast('🏆 ¡Nueva insignia: ' + b.name + '!');
    }
  });
}

function editProfile(){
  document.getElementById('modal-name').value = state.name !== 'Chef Saludable' ? state.name : '';
  const picker = document.getElementById('avatar-picker');
  picker.innerHTML = '';
  AVATARS.forEach(emoji => {
    const div = document.createElement('div');
    div.className = 'avatar-option' + (emoji === state.avatar ? ' selected' : '');
    div.textContent = emoji;
    div.onclick = () => {
      document.querySelectorAll('.avatar-option').forEach(x => x.classList.remove('selected'));
      div.classList.add('selected');
    };
    picker.appendChild(div);
  });
  document.getElementById('profile-modal').classList.remove('hidden');
}

function saveProfile(){
  const name = document.getElementById('modal-name').value.trim();
  if(name) state.name = name;
  const sel = document.querySelector('.avatar-option.selected');
  if(sel) state.avatar = sel.textContent;
  saveState();
  updateAllUI();
  closeModal();
}

function closeModal(){ document.getElementById('profile-modal').classList.add('hidden'); }

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add('hidden'), 2500);
}

function resetProgress() {
  if(confirm("¿Estás seguro de que deseas borrar todo tu progreso? Esto te dejará en nivel 0, como recién abierto.")) {
    localStorage.removeItem('chefSnackV2');
    location.reload();
  }
}

function shuffle(arr){
  for(let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
}
