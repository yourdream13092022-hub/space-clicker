let score = 0;

let clickPower = 1;

let autoIncome = 0;

let globalMultiplier = 1;

let costLaser = 10;

let costEngine = 100;

let costProbe = 50;

let costSatellite = 400;

let costReactor = 2000;

let costAi = 15000;

const scoreDisplay = document.getElementById('score-display');

const statsDisplay = document.getElementById('stats-display');

const openShopBtn = document.getElementById('open-shop-btn');

const closeShopBtn = document.getElementById('close-shop-btn');

const shopPanel = document.getElementById('shop-panel');

const gameContainer = document.getElementById('game-container');


function loadGame() {
  if (localStorage.getItem('space_clicker_save')) {
    const save = JSON.parse(localStorage.getItem('space_clicker_save'));
    score = save.score || 0;
    clickPower = save.clickPower || 1;
    autoIncome = save.autoIncome || 0;
    globalMultiplier = save.globalMultiplier || 1;
    costLaser = save.costLaser || 10;
    costEngine = save.costEngine || 100;
    costProbe = save.costProbe || 50;
    costSatellite = save.costSatellite || 400;
    costReactor = save.costReactor || 2000;
    costAi = save.costAi || 15000;
    
    document.getElementById('btn-laser').innerText = costLaser;
    document.getElementById('btn-engine').innerText = costEngine;
    document.getElementById('btn-probe').innerText = costProbe;
    document.getElementById('btn-satellite').innerText = costSatellite;
    document.getElementById('btn-reactor').innerText = costReactor;
    document.getElementById('btn-ai').innerText = costAi;
  }
}


function saveGame() {
  const save = {
    score: score,
    clickPower: clickPower,
    autoIncome: autoIncome,
    globalMultiplier: globalMultiplier,
    costLaser: costLaser,
    costEngine: costEngine,
    costProbe: costProbe,
    costSatellite: costSatellite,
    costReactor: costReactor,
    costAi: costAi
  };
  localStorage.setItem('space_clicker_save', JSON.stringify(save));
}


function showYandexAd() {
  if (typeof YaGames !== 'undefined') {
    YaGames.init().then(function(ys) {
      ys.adv.showFullscreenAdv({
        callbacks: {
          onClose: function() { console.log('Ad closed'); },
          onError: function() { console.log('Ad error'); }
        }
      });
    });
  }
}


openShopBtn.addEventListener('click', function(event) {
  event.stopPropagation();
  
  shopPanel.classList.add('open');
  
  if (typeof YaGames !== 'undefined') {
    showYandexAd();
  }
});

closeShopBtn.addEventListener('click', function(event) {
  event.stopPropagation();
  shopPanel.classList.remove('open');
});

shopPanel.addEventListener('click', function(event) {
  event.stopPropagation();
});

gameContainer.addEventListener('pointerdown', function(event) {
  score = score + (clickPower * globalMultiplier);
  updateUI();
  createPopText(event.clientX, event.clientY);
});

document.getElementById('btn-laser').addEventListener('click', function() {
  if (score >= costLaser) {
    score = score - costLaser;
    clickPower = clickPower + 1;
    costLaser = Math.round(costLaser * 1.6);
    document.getElementById('btn-laser').innerText = costLaser;
    updateUI();
    saveGame();
  }
});

document.getElementById('btn-engine').addEventListener('click', function() {
  if (score >= costEngine) {
    score = score - costEngine;
    clickPower = clickPower + 5;
    costEngine = Math.round(costEngine * 1.6);
    document.getElementById('btn-engine').innerText = costEngine;
    updateUI();
    saveGame();
  }
});

document.getElementById('btn-probe').addEventListener('click', function() {
  if (score >= costProbe) {
    score = score - costProbe;
    autoIncome = autoIncome + 1;
    costProbe = Math.round(costProbe * 1.6);
    document.getElementById('btn-probe').innerText = costProbe;
    updateUI();
    saveGame();
  }
});

document.getElementById('btn-satellite').addEventListener('click', function() {
  if (score >= costSatellite) {
    score = score - costSatellite;
    autoIncome = autoIncome + 8;
    costSatellite = Math.round(costSatellite * 1.6);
    document.getElementById('btn-satellite').innerText = costSatellite;
    updateUI();
    saveGame();
  }
});

document.getElementById('btn-reactor').addEventListener('click', function() {
  if (score >= costReactor) {
    score = score - costReactor;
    globalMultiplier = globalMultiplier * 2;
    costReactor = Math.round(costReactor * 1.6);
    document.getElementById('btn-reactor').innerText = costReactor;
    updateUI();
    saveGame();
  }
});

document.getElementById('btn-ai').addEventListener('click', function() {
  if (score >= costAi) {
    score = score - costAi;
    globalMultiplier = globalMultiplier * 3;
    costAi = Math.round(costAi * 1.6);
    document.getElementById('btn-ai').innerText = costAi;
    updateUI();
    saveGame();
  }
});

setInterval(function() {
  if (autoIncome > 0) {
    score = score + (autoIncome * globalMultiplier);
    updateUI();
  }
}, 1000);

setInterval(function() {
  saveGame();
}, 5000);

function updateUI() {
  scoreDisplay.innerText = score;
  statsDisplay.innerText = 'Клик: +' + (clickPower * globalMultiplier) + ' | Авто: +' + (autoIncome * globalMultiplier) + '/с';
}

function createPopText(clientX, clientY) {
  const popText = document.createElement('div');
  popText.className = 'pop-text';
  popText.innerText = '+' + (clickPower * globalMultiplier);
  const rect = gameContainer.getBoundingClientRect();
  const posX = clientX - rect.left;
  const posY = clientY - rect.top;
  popText.style.left = (posX - 20) + 'px';
  popText.style.top = (posY - 30) + 'px';
  gameContainer.appendChild(popText);
  setTimeout(function() { popText.remove(); }, 450);
}

loadGame();

updateUI();
