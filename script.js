const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const roundCountEl = document.getElementById('round-count');
const roundResultEl = document.getElementById('round-result');
const historyListEl = document.getElementById('history-list');
const cooperateButton = document.getElementById('cooperate-button');
const betrayButton = document.getElementById('betray-button');
const resetButton = document.getElementById('reset-button');

let playerScore = 0;
let computerScore = 0;
let roundCount = 0;

const payoffTable = {
  CooperatesCooperates: { player: 3, computer: 3 },
  CooperatesBetrays: { player: 0, computer: 5 },
  BetraysCooperates: { player: 5, computer: 0 },
  BetraysBetrays: { player: 1, computer: 1 }
};

const choices = ['Cooperates', 'Betrays'];

function getComputerChoice() {
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

function formatYears(value) {
  return value === 1 ? '1 year' : `${value} years`;
}

function updateScores() {
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  roundCountEl.textContent = roundCount;
}

function addHistoryEntry(playerChoice, computerChoice, payoff) {
  const listItem = document.createElement('li');
  const header = document.createElement('strong');
  header.textContent = `Round ${roundCount}: ${playerChoice} vs ${computerChoice}`;
  const details = document.createElement('div');
  details.textContent = `You ${formatYears(payoff.player)}, Computer ${formatYears(payoff.computer)}`;
  listItem.appendChild(header);
  listItem.appendChild(details);
  historyListEl.appendChild(listItem);
}

function showResult(payoff) {
  roundResultEl.textContent = `You ${formatYears(payoff.player)}, Computer ${formatYears(payoff.computer)}`;
  if (payoff.player >= payoff.computer) {
    roundResultEl.className = 'round-result good';
  } else {
    roundResultEl.className = 'round-result bad';
  }
}

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();
  const key = playerChoice + computerChoice;
  const payoff = payoffTable[key];

  playerScore += payoff.player;
  computerScore += payoff.computer;
  roundCount += 1;

  updateScores();
  showResult(payoff);
  addHistoryEntry(playerChoice, computerChoice, payoff);
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  roundCount = 0;
  updateScores();
  roundResultEl.textContent = 'Choose Cooperate or Betray to start.';
  roundResultEl.className = 'round-result';
  historyListEl.innerHTML = '';
}

cooperateButton.addEventListener('click', function() {
  playRound('Cooperates');
});

betrayButton.addEventListener('click', function() {
  playRound('Betrays');
});

resetButton.addEventListener('click', resetGame);

updateScores();
