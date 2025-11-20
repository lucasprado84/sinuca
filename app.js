// Game data
const gameData = {
  "skills": {
    "programming": {
      "name": "Programação",
      "color": "#00ffff",
      "questions": [
        {
          "question": "Qual linguagem é mais usada para desenvolvimento web front-end?",
          "options": ["A) Python", "B) JavaScript", "C) Java", "D) C++"],
          "correct": 1
        },
        {
          "question": "O que significa 'API' em programação?",
          "options": ["A) Advanced Programming Interface", "B) Application Programming Interface", "C) Automated Process Integration", "D) Application Process Interface"],
          "correct": 1
        },
        {
          "question": "Qual é o principal uso do Git?",
          "options": ["A) Edição de texto", "B) Controle de versão", "C) Banco de dados", "D) Interface gráfica"],
          "correct": 1
        },
        {
          "question": "O que é uma função recursiva?",
          "options": ["A) Função que nunca termina", "B) Função que chama a si mesma", "C) Função com múltiplos parâmetros", "D) Função sem retorno"],
          "correct": 1
        },
        {
          "question": "Qual estrutura de dados segue LIFO?",
          "options": ["A) Queue", "B) Array", "C) Stack", "D) List"],
          "correct": 2
        }
      ]
    },
    "leadership": {
      "name": "Liderança",
      "color": "#ff0080",
      "questions": [
        {
          "question": "Qual é a principal característica de um líder eficaz?",
          "options": ["A) Autoritarismo", "B) Comunicação clara", "C) Microgerenciamento", "D) Individualismo"],
          "correct": 1
        },
        {
          "question": "O que significa 'empoderamento' na liderança?",
          "options": ["A) Controlar tudo", "B) Delegar responsabilidades", "C) Tomar todas as decisões", "D) Evitar conflitos"],
          "correct": 1
        },
        {
          "question": "Como um líder deve lidar com conflitos?",
          "options": ["A) Ignorar", "B) Mediar e resolver", "C) Impor sua vontade", "D) Evitar a todo custo"],
          "correct": 1
        },
        {
          "question": "Qual é o foco principal da liderança servidora?",
          "options": ["A) Poder pessoal", "B) Servir à equipe", "C) Resultados imediatos", "D) Controle rígido"],
          "correct": 1
        },
        {
          "question": "O que é inteligência emocional na liderança?",
          "options": ["A) Ser frio e calculista", "B) Reconhecer e gerir emoções", "C) Evitar emoções", "D) Mostrar superioridade"],
          "correct": 1
        }
      ]
    },
    "communication": {
      "name": "Comunicação",
      "color": "#00ff00",
      "questions": [
        {
          "question": "Qual é o elemento mais importante da comunicação?",
          "options": ["A) Falar alto", "B) Escuta ativa", "C) Vocabulário técnico", "D) Rapidez na fala"],
          "correct": 1
        },
        {
          "question": "O que é comunicação não-verbal?",
          "options": ["A) Mensagens de texto", "B) Gestos e expressões", "C) Comunicação escrita", "D) Silêncio total"],
          "correct": 1
        },
        {
          "question": "Como dar feedback eficaz?",
          "options": ["A) Ser vago", "B) Ser específico e construtivo", "C) Criticar apenas", "D) Dar apenas elogios"],
          "correct": 1
        },
        {
          "question": "Qual é a regra 7-38-55 da comunicação?",
          "options": ["A) Palavras-Tom-Corporal", "B) Tempo de fala", "C) Número de pessoas", "D) Tipos de mídia"],
          "correct": 0
        },
        {
          "question": "O que é empatia na comunicação?",
          "options": ["A) Concordar sempre", "B) Entender o ponto de vista do outro", "C) Impor sua opinião", "D) Evitar conflitos"],
          "correct": 1
        }
      ]
    },
    "marketing": {
      "name": "Marketing",
      "color": "#ffff00",
      "questions": [
        {
          "question": "O que são os 4 Ps do marketing?",
          "options": ["A) Preço-Produto-Praça-Promoção", "B) Pessoas-Processo-Produto-Preço", "C) Propaganda-Preço-Produto-Pessoa", "D) Produto-Preço-Praça-Publicidade"],
          "correct": 0
        },
        {
          "question": "O que é branding?",
          "options": ["A) Venda de produtos", "B) Construção de marca", "C) Publicidade paga", "D) Atendimento ao cliente"],
          "correct": 1
        },
        {
          "question": "Qual é o objetivo do marketing de conteúdo?",
          "options": ["A) Vender diretamente", "B) Educar e engajar", "C) Fazer propaganda", "D) Reduzir custos"],
          "correct": 1
        },
        {
          "question": "O que é SEO?",
          "options": ["A) Search Engine Optimization", "B) Social Engagement Online", "C) Sales Efficiency Operations", "D) Strategic Email Outreach"],
          "correct": 0
        },
        {
          "question": "Qual é a importância do ROI no marketing?",
          "options": ["A) Medir criatividade", "B) Medir retorno sobre investimento", "C) Contar seguidores", "D) Avaliar design"],
          "correct": 1
        }
      ]
    },
    "sales": {
      "name": "Vendas",
      "color": "#ff8000",
      "questions": [
        {
          "question": "Qual é a primeira etapa do processo de vendas?",
          "options": ["A) Fechamento", "B) Prospecção", "C) Demonstração", "D) Negociação"],
          "correct": 1
        },
        {
          "question": "O que é objeção em vendas?",
          "options": ["A) Recusa definitiva", "B) Hesitação do cliente", "C) Falta de interesse", "D) Problema de preço"],
          "correct": 1
        },
        {
          "question": "Qual é a técnica SPIN selling?",
          "options": ["A) Situação-Problema-Implicação-Necessidade", "B) Serviço-Preço-Interesse-Negócio", "C) Solução-Produto-Investimento-Necessidade", "D) Suporte-Processo-Interesse-Negociação"],
          "correct": 0
        },
        {
          "question": "O que é cross-selling?",
          "options": ["A) Vender para concorrentes", "B) Vender produtos complementares", "C) Vender com desconto", "D) Vender online"],
          "correct": 1
        },
        {
          "question": "Qual é a importância do follow-up?",
          "options": ["A) Pressionar o cliente", "B) Manter relacionamento", "C) Aumentar preço", "D) Encontrar defeitos"],
          "correct": 1
        }
      ]
    },
    "design": {
      "name": "Design",
      "color": "#8000ff",
      "questions": [
        {
          "question": "Qual é o princípio da hierarquia visual?",
          "options": ["A) Usar muitas cores", "B) Organizar elementos por importância", "C) Centralizar tudo", "D) Usar fonte grande"],
          "correct": 1
        },
        {
          "question": "O que é UX Design?",
          "options": ["A) Design de experiência do usuário", "B) Design de interface única", "C) Design de última geração", "D) Design de utilidade extrema"],
          "correct": 0
        },
        {
          "question": "Qual é a regra dos terços?",
          "options": ["A) Usar 3 cores", "B) Dividir imagem em 9 partes", "C) Usar 3 fontes", "D) Fazer 3 versões"],
          "correct": 1
        },
        {
          "question": "O que é contraste em design?",
          "options": ["A) Usar cores opostas", "B) Diferença entre elementos", "C) Misturar estilos", "D) Usar preto e branco"],
          "correct": 1
        },
        {
          "question": "Qual é a importância do espaço em branco?",
          "options": ["A) Economizar tinta", "B) Criar respiração visual", "C) Parecer incompleto", "D) Reduzir conteúdo"],
          "correct": 1
        }
      ]
    }
  }
};

// Game settings
const gameSettings = {
  tableWidth: 1000,
  tableHeight: 700,
  ballSpeed: 0.8,
  gameTime: 180,
  ballRadius: 12,
  maxBalls: 8,
  spawnRate: 0.012,
  pocketRadius: 25,
  whiteBallSpeed: 4,
  initialWhiteBallY: 650
};

// Pockets positions (6 pockets as specified)
const pockets = [
  { x: 30, y: 30 }, // Top left
  { x: 970, y: 30 }, // Top right
  { x: 30, y: 350 }, // Middle left
  { x: 970, y: 350 }, // Middle right
  { x: 30, y: 670 }, // Bottom left
  { x: 970, y: 670 } // Bottom right
];

// Game state
let gameState = {
  screen: 'start',
  selectedSkill: null,
  score: 0,
  timeLeft: gameSettings.gameTime,
  balls: [],
  whiteBall: null,
  currentQuiz: null,
  quizTimer: 15,
  usedQuestions: [],
  correctAnswers: 0,
  totalAnswers: 0,
  keys: {},
  gameTimer: null,
  currentTargetBall: null
};

// Canvas and context
let canvas, ctx;

// Ball class
class Ball {
  constructor(x, y, vx, vy, color, skill) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.skill = skill;
    this.radius = gameSettings.ballRadius;
    this.glowIntensity = 0;
    this.collided = false;
    this.movingToPocket = false;
    this.targetPocket = null;
  }

  update() {
    if (this.movingToPocket && this.targetPocket) {
      // Move towards target pocket
      const dx = this.targetPocket.x - this.x;
      const dy = this.targetPocket.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > 5) {
        const speed = 8;
        this.x += (dx / distance) * speed;
        this.y += (dy / distance) * speed;
      } else {
        // Ball reached pocket, mark for removal
        this.reachedPocket = true;
      }
    } else {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce off walls
      if (this.x - this.radius <= 0 || this.x + this.radius >= gameSettings.tableWidth) {
        this.vx = -this.vx;
        this.x = Math.max(this.radius, Math.min(gameSettings.tableWidth - this.radius, this.x));
      }
      if (this.y - this.radius <= 0) {
        this.vy = -this.vy;
        this.y = this.radius;
      }
    }

    // Update glow effect
    this.glowIntensity = Math.sin(Date.now() * 0.005) * 0.5 + 0.5;
  }

  draw() {
    // Draw glow effect
    ctx.shadowBlur = 20;
    ctx.shadowColor = this.color;
    
    // Draw ball
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    
    // Draw highlight
    ctx.beginPath();
    ctx.arc(this.x - 3, this.y - 3, this.radius * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fill();
    
    ctx.shadowBlur = 0;
  }

  checkCollision(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < this.radius + other.radius;
  }

  handleCollision(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < this.radius + other.radius) {
      const normalX = dx / distance;
      const normalY = dy / distance;
      
      const relativeVx = this.vx - other.vx;
      const relativeVy = this.vy - other.vy;
      
      const speed = relativeVx * normalX + relativeVy * normalY;
      
      if (speed > 0) return;
      
      const impulse = 2 * speed / 2;
      this.vx -= impulse * normalX;
      this.vy -= impulse * normalY;
      other.vx += impulse * normalX;
      other.vy += impulse * normalY;
      
      // Separate balls
      const overlap = this.radius + other.radius - distance;
      const separationX = normalX * overlap * 0.5;
      const separationY = normalY * overlap * 0.5;
      
      this.x += separationX;
      this.y += separationY;
      other.x -= separationX;
      other.y -= separationY;
    }
  }

  sendToPocket() {
    // Find nearest pocket
    let nearestPocket = pockets[0];
    let minDistance = Infinity;
    
    pockets.forEach(pocket => {
      const distance = Math.sqrt(Math.pow(pocket.x - this.x, 2) + Math.pow(pocket.y - this.y, 2));
      if (distance < minDistance) {
        minDistance = distance;
        nearestPocket = pocket;
      }
    });
    
    this.targetPocket = nearestPocket;
    this.movingToPocket = true;
    this.vx = 0;
    this.vy = 0;
  }
}

// Enhanced White ball class
class WhiteBall extends Ball {
  constructor(x, y) {
    super(x, y, 0, 0, '#ffffff', null);
    this.initialX = x;
    this.initialY = y;
    this.targetX = x;
    this.shooting = false;
    this.returning = false;
    this.movingToTarget = false;
    this.targetBall = null;
    this.cueAngle = 0;
    this.cueDistance = 40;
    this.showCue = false;
    this.cueAnimation = 0;
    this.cueAnimationPhase = 'pullback'; // 'pullback', 'strike', 'return'
  }

  update() {
    if (this.returning) {
      // Return to initial position
      const dx = this.initialX - this.x;
      const dy = this.initialY - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > 3) {
        this.x += dx * 0.12;
        this.y += dy * 0.12;
      } else {
        this.x = this.initialX;
        this.y = this.initialY;
        this.returning = false;
        this.vx = 0;
        this.vy = 0;
        this.targetX = this.initialX;
      }
    } else if (this.movingToTarget && this.targetBall) {
      // Move directly toward target ball until collision
      const dx = this.targetBall.x - this.x;
      const dy = this.targetBall.y - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > this.radius + this.targetBall.radius + 2) {
        const speed = gameSettings.whiteBallSpeed;
        this.x += (dx / distance) * speed;
        this.y += (dy / distance) * speed;
      } else {
        // Collision with target ball
        this.movingToTarget = false;
        this.targetBall.collided = true;
        this.targetBall.handleCollision(this);
        gameState.currentTargetBall = this.targetBall;
        showQuiz(this.targetBall.skill);
        
        // Start returning after a short delay
        setTimeout(() => {
          this.returning = true;
        }, 500);
      }
    } else if (!this.shooting) {
      // Move towards target position horizontally
      const dx = this.targetX - this.x;
      if (Math.abs(dx) > 1) {
        this.x += dx * 0.1;
      }
      
      // Update target ball for aiming
      this.targetBall = this.findNearestTarget();
      
      // Update cue angle based on target
      if (this.targetBall) {
        const angle = Math.atan2(this.targetBall.y - this.y, this.targetBall.x - this.x);
        this.cueAngle = angle + Math.PI; // Point away from target
      } else {
        this.cueAngle = -Math.PI / 2; // Point upward
      }
      
      // Update cue animation
      if (this.showCue) {
        this.cueAnimation += 0.08;
        
        if (this.cueAnimationPhase === 'pullback' && this.cueAnimation >= 0.5) {
          this.cueAnimationPhase = 'strike';
        } else if (this.cueAnimationPhase === 'strike' && this.cueAnimation >= 0.8) {
          this.cueAnimationPhase = 'return';
        } else if (this.cueAnimationPhase === 'return' && this.cueAnimation >= 1) {
          this.showCue = false;
          this.cueAnimation = 0;
          this.cueAnimationPhase = 'pullback';
        }
      }
    }
  }

  findNearestTarget() {
    let nearest = null;
    let minDistance = Infinity;
    
    // Consider balls in the upper 2/3 of the screen
    gameState.balls.forEach(ball => {
      if (ball.y < this.y - 30 && !ball.movingToPocket) {
        const distance = Math.sqrt(Math.pow(ball.x - this.x, 2) + Math.pow(ball.y - this.y, 2));
        if (distance < minDistance) {
          minDistance = distance;
          nearest = ball;
        }
      }
    });
    
    return nearest;
  }

  shoot() {
    if (this.shooting || this.returning || this.movingToTarget) return;
    
    this.targetBall = this.findNearestTarget();
    if (!this.targetBall) return;
    
    this.showCue = true;
    this.cueAnimation = 0;
    this.cueAnimationPhase = 'pullback';
    
    // Start moving to target after cue animation
    setTimeout(() => {
      this.movingToTarget = true;
    }, 800);
  }

  draw() {
    // Draw targeting line to nearest ball
    if (!this.shooting && !this.returning && !this.movingToTarget && this.targetBall) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.targetBall.x, this.targetBall.y);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Highlight target ball with pulsing outline
      const pulseIntensity = Math.sin(Date.now() * 0.008) * 0.3 + 0.7;
      ctx.strokeStyle = `rgba(255, 255, 255, ${pulseIntensity})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(this.targetBall.x, this.targetBall.y, this.targetBall.radius + 8, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    // Draw ball
    super.draw();
    
    // Draw cue stick with enhanced animation
    if (this.showCue && this.cueAnimation < 1) {
      let animationOffset = 0;
      
      if (this.cueAnimationPhase === 'pullback') {
        animationOffset = this.cueAnimation * 40; // Pull back
      } else if (this.cueAnimationPhase === 'strike') {
        animationOffset = 40 - (this.cueAnimation - 0.5) * 160; // Strike forward
      } else if (this.cueAnimationPhase === 'return') {
        animationOffset = -40 + (this.cueAnimation - 0.8) * 200; // Return to position
      }
      
      ctx.strokeStyle = '#8B4513';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(
        this.x + Math.cos(this.cueAngle) * (this.cueDistance + animationOffset),
        this.y + Math.sin(this.cueAngle) * (this.cueDistance + animationOffset)
      );
      ctx.lineTo(
        this.x + Math.cos(this.cueAngle) * (this.cueDistance + 120 + animationOffset),
        this.y + Math.sin(this.cueAngle) * (this.cueDistance + 120 + animationOffset)
      );
      ctx.stroke();
      
      // Draw cue tip
      ctx.fillStyle = '#654321';
      ctx.beginPath();
      ctx.arc(
        this.x + Math.cos(this.cueAngle) * (this.cueDistance + animationOffset - 5),
        this.y + Math.sin(this.cueAngle) * (this.cueDistance + animationOffset - 5),
        4, 0, Math.PI * 2
      );
      ctx.fill();
    }
  }
}

// Initialize game
function init() {
  canvas = document.getElementById('gameCanvas');
  ctx = canvas.getContext('2d');
  
  // Event listeners
  setupEventListeners();
  
  // Start game loop
  gameLoop();
}

function setupEventListeners() {
  // Skill selection buttons - Fixed with proper event listeners
  const skillButtons = document.querySelectorAll('.skill-btn');
  skillButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const skill = this.dataset.skill;
      console.log('Starting game with skill:', skill); // Debug log
      if (skill && gameData.skills[skill]) {
        startGame(skill);
      }
    });
  });

  // Quiz options
  const quizOptions = document.querySelectorAll('.quiz-option');
  quizOptions.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const option = parseInt(this.dataset.option);
      if (!isNaN(option)) {
        answerQuiz(option);
      }
    });
  });

  // Play again button
  const playAgainBtn = document.getElementById('playAgainBtn');
  if (playAgainBtn) {
    playAgainBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      showScreen('start');
      resetGame();
    });
  }

  // Keyboard controls
  document.addEventListener('keydown', (e) => {
    gameState.keys[e.key.toLowerCase()] = true;
    
    if (e.key === ' ' && gameState.screen === 'game') {
      e.preventDefault();
      if (gameState.whiteBall) {
        gameState.whiteBall.shoot();
      }
    }
  });

  document.addEventListener('keyup', (e) => {
    gameState.keys[e.key.toLowerCase()] = false;
  });
}

function startGame(skill) {
  console.log('Starting game function called with:', skill); // Debug log
  
  // Clear any existing timer
  if (gameState.gameTimer) {
    clearInterval(gameState.gameTimer);
    gameState.gameTimer = null;
  }
  
  // Reset game state
  gameState.selectedSkill = skill;
  gameState.screen = 'game';
  gameState.score = 0;
  gameState.timeLeft = gameSettings.gameTime;
  gameState.balls = [];
  gameState.usedQuestions = [];
  gameState.correctAnswers = 0;
  gameState.totalAnswers = 0;
  gameState.currentQuiz = null;
  gameState.currentTargetBall = null;
  
  // Create white ball at initial position
  gameState.whiteBall = new WhiteBall(gameSettings.tableWidth / 2, gameSettings.initialWhiteBallY);
  
  // Update UI elements
  const currentSkillElement = document.getElementById('currentSkill');
  const scoreElement = document.getElementById('score');
  
  if (currentSkillElement) {
    currentSkillElement.textContent = gameData.skills[skill].name;
  }
  if (scoreElement) {
    scoreElement.textContent = gameState.score;
  }
  
  updateTimerDisplay();
  
  // Show game screen
  showScreen('game');
  
  // Start game timer with proper interval management
  startGameTimer();
  
  console.log('Game started successfully'); // Debug log
}

function startGameTimer() {
  // Clear any existing timer first
  if (gameState.gameTimer) {
    clearInterval(gameState.gameTimer);
    gameState.gameTimer = null;
  }
  
  gameState.gameTimer = setInterval(() => {
    if (gameState.screen === 'game' && gameState.timeLeft > 0) {
      gameState.timeLeft--;
      updateTimerDisplay();
      
      if (gameState.timeLeft <= 0) {
        clearInterval(gameState.gameTimer);
        gameState.gameTimer = null;
        endGame();
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  const minutes = Math.floor(gameState.timeLeft / 60);
  const seconds = gameState.timeLeft % 60;
  const timerElement = document.getElementById('timer');
  if (timerElement) {
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

function spawnBall() {
  if (gameState.balls.length < gameSettings.maxBalls && Math.random() < gameSettings.spawnRate) {
    const skills = Object.keys(gameData.skills);
    const skill = skills[Math.floor(Math.random() * skills.length)];
    const skillData = gameData.skills[skill];
    
    const x = Math.random() * (gameSettings.tableWidth - 100) + 50;
    const y = -gameSettings.ballRadius;
    const vx = (Math.random() - 0.5) * 2;
    const vy = gameSettings.ballSpeed;
    
    gameState.balls.push(new Ball(x, y, vx, vy, skillData.color, skill));
  }
}

function updateGame() {
  if (gameState.screen !== 'game') return;
  
  // Handle white ball movement
  if (gameState.whiteBall) {
    if (gameState.keys['a'] || gameState.keys['arrowleft']) {
      gameState.whiteBall.targetX = Math.max(gameSettings.ballRadius, gameState.whiteBall.targetX - 6);
    }
    if (gameState.keys['d'] || gameState.keys['arrowright']) {
      gameState.whiteBall.targetX = Math.min(gameSettings.tableWidth - gameSettings.ballRadius, gameState.whiteBall.targetX + 6);
    }
    
    gameState.whiteBall.update();
  }
  
  // Spawn new balls
  spawnBall();
  
  // Update balls
  gameState.balls.forEach(ball => {
    ball.update();
    
    // Check collision with other balls (only if not moving to pocket)
    if (!ball.movingToPocket) {
      gameState.balls.forEach(otherBall => {
        if (ball !== otherBall && ball.checkCollision(otherBall) && !otherBall.movingToPocket) {
          ball.handleCollision(otherBall);
        }
      });
    }
  });
  
  // Remove balls that reached pockets or fell off the bottom
  gameState.balls = gameState.balls.filter(ball => 
    !ball.reachedPocket && ball.y < gameSettings.tableHeight + gameSettings.ballRadius
  );
  
  // Update quiz timer
  if (gameState.currentQuiz) {
    gameState.quizTimer -= 1/60;
    const quizTimerElement = document.getElementById('quizTimer');
    if (quizTimerElement) {
      quizTimerElement.textContent = Math.ceil(gameState.quizTimer);
    }
    
    if (gameState.quizTimer <= 0) {
      answerQuiz(-1); // Timeout
    }
  }
}

function showQuiz(skill) {
  const skillData = gameData.skills[skill];
  const availableQuestions = skillData.questions.filter((_, index) => 
    !gameState.usedQuestions.includes(`${skill}-${index}`)
  );
  
  if (availableQuestions.length === 0) return;
  
  const question = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  const questionIndex = skillData.questions.indexOf(question);
  
  gameState.usedQuestions.push(`${skill}-${questionIndex}`);
  gameState.currentQuiz = {
    skill,
    question,
    questionIndex
  };
  gameState.quizTimer = 15;
  
  // Update quiz UI
  const quizQuestionElement = document.getElementById('quizQuestion');
  const quizOptions = document.querySelectorAll('.quiz-option');
  const quizFeedbackElement = document.getElementById('quizFeedback');
  
  if (quizQuestionElement) {
    quizQuestionElement.textContent = question.question;
  }
  
  quizOptions.forEach((btn, index) => {
    if (btn && question.options[index]) {
      btn.textContent = question.options[index];
      btn.className = 'quiz-option';
    }
  });
  
  if (quizFeedbackElement) {
    quizFeedbackElement.textContent = '';
  }
}

function answerQuiz(selectedOption) {
  if (!gameState.currentQuiz) return;
  
  const question = gameState.currentQuiz.question;
  const correct = selectedOption === question.correct;
  
  gameState.totalAnswers++;
  if (correct) {
    gameState.correctAnswers++;
    gameState.score += 10;
    
    // Send target ball to pocket if answer is correct
    if (gameState.currentTargetBall && !gameState.currentTargetBall.movingToPocket) {
      gameState.currentTargetBall.sendToPocket();
    }
  }
  
  // Update UI
  const quizOptions = document.querySelectorAll('.quiz-option');
  quizOptions.forEach((btn, index) => {
    if (index === question.correct) {
      btn.classList.add('correct');
    } else if (index === selectedOption && !correct) {
      btn.classList.add('incorrect');
    }
  });
  
  const quizFeedbackElement = document.getElementById('quizFeedback');
  const scoreElement = document.getElementById('score');
  
  if (quizFeedbackElement) {
    quizFeedbackElement.textContent = correct ? 'Correto! Bola vai para a caçapa!' : 'Incorreto! Bola permanece na mesa.';
    quizFeedbackElement.className = `quiz-feedback ${correct ? 'correct' : 'incorrect'}`;
  }
  
  if (scoreElement) {
    scoreElement.textContent = gameState.score;
  }
  
  // Clear quiz after delay
  setTimeout(() => {
    gameState.currentQuiz = null;
    gameState.currentTargetBall = null;
    
    const quizQuestionElement = document.getElementById('quizQuestion');
    const quizFeedbackElement = document.getElementById('quizFeedback');
    
    if (quizQuestionElement) {
      quizQuestionElement.textContent = 'Posicione a bola branca e pressione ESPAÇO para mirar no alvo!';
    }
    
    quizOptions.forEach(btn => {
      btn.className = 'quiz-option';
    });
    
    if (quizFeedbackElement) {
      quizFeedbackElement.textContent = '';
    }
  }, 2500);
}

function drawGame() {
  if (gameState.screen !== 'game') return;
  
  // Clear canvas
  ctx.clearRect(0, 0, gameSettings.tableWidth, gameSettings.tableHeight);
  
  // Draw table background
  ctx.fillStyle = '#0f0f23';
  ctx.fillRect(0, 0, gameSettings.tableWidth, gameSettings.tableHeight);
  
  // Draw table borders
  ctx.strokeStyle = '#00ffff';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, gameSettings.tableWidth, gameSettings.tableHeight);
  
  // Draw pockets
  pockets.forEach(pocket => {
    // Draw pocket hole
    ctx.beginPath();
    ctx.arc(pocket.x, pocket.y, gameSettings.pocketRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();
    
    // Draw pocket rim
    ctx.strokeStyle = '#00ffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Add glow effect
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00ffff';
    ctx.stroke();
    ctx.shadowBlur = 0;
  });
  
  // Draw balls
  gameState.balls.forEach(ball => ball.draw());
  
  // Draw white ball (includes targeting line and cue stick)
  if (gameState.whiteBall) {
    gameState.whiteBall.draw();
  }
}

function endGame() {
  console.log('End game called'); // Debug log
  
  gameState.screen = 'gameOver';
  
  // Clear timer
  if (gameState.gameTimer) {
    clearInterval(gameState.gameTimer);
    gameState.gameTimer = null;
  }
  
  // Update final score display
  const finalScoreElement = document.getElementById('finalScore');
  const finalSkillElement = document.getElementById('finalSkill');
  const correctAnswersElement = document.getElementById('correctAnswers');
  const totalAnswersElement = document.getElementById('totalAnswers');
  
  if (finalScoreElement) {
    finalScoreElement.textContent = gameState.score;
  }
  if (finalSkillElement && gameState.selectedSkill) {
    finalSkillElement.textContent = gameData.skills[gameState.selectedSkill].name;
  }
  if (correctAnswersElement) {
    correctAnswersElement.textContent = gameState.correctAnswers;
  }
  if (totalAnswersElement) {
    totalAnswersElement.textContent = gameState.totalAnswers;
  }
  
  showScreen('gameOver');
}

function showScreen(screenName) {
  console.log('Showing screen:', screenName); // Debug log
  
  const allScreens = document.querySelectorAll('.screen');
  allScreens.forEach(screen => {
    screen.classList.add('hidden');
  });
  
  const targetScreen = document.getElementById(screenName + 'Screen');
  if (targetScreen) {
    targetScreen.classList.remove('hidden');
  } else {
    console.error('Screen not found:', screenName + 'Screen');
  }
}

function resetGame() {
  console.log('Reset game called'); // Debug log
  
  // Clear any existing timer
  if (gameState.gameTimer) {
    clearInterval(gameState.gameTimer);
  }
  
  gameState = {
    screen: 'start',
    selectedSkill: null,
    score: 0,
    timeLeft: gameSettings.gameTime,
    balls: [],
    whiteBall: null,
    currentQuiz: null,
    quizTimer: 15,
    usedQuestions: [],
    correctAnswers: 0,
    totalAnswers: 0,
    keys: {},
    gameTimer: null,
    currentTargetBall: null
  };
}

function gameLoop() {
  updateGame();
  drawGame();
  requestAnimationFrame(gameLoop);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing game'); // Debug log
  init();
});