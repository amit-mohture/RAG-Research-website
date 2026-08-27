const queryInput = document.querySelector('#queryInput');
const runButton = document.querySelector('#runBtn');
const answerTitle = document.querySelector('#answerTitle');
const answerCopy = document.querySelector('#answerCopy');
const toast = document.querySelector('#toast');
const authScreen = document.querySelector('#authScreen');

function unlockWorkspace() {
  window.localStorage.setItem('atlas-access', 'granted');
  authScreen.classList.add('hidden');
}

if (window.localStorage.getItem('atlas-access') === 'granted' || new URLSearchParams(window.location.search).has('invite')) unlockWorkspace();

const responses = {
  sodium: {
    title: 'Chemistry will follow the constraint, not the hype.',
    copy: '<p>Sodium-ion is finding its opening where <strong>cost, safety, and supply-chain resilience</strong> matter more than maximum range. Solid-state remains the higher-upside bet for dense mobility, but its manufacturing curve is still the story to watch.</p><p>The practical near-term portfolio is plural: sodium-ion for affordable stationary and urban applications, solid-state for premium density, and software to orchestrate both as the grid gets more complex.</p>'
  },
  market: {
    title: 'Grid flexibility is becoming a market of its own.',
    copy: '<p>The fastest growth is clustering around <strong>front-of-meter storage</strong>, behind-the-meter demand management, and hybrid renewable projects. Regulation is increasingly rewarding duration and dispatchability, not just installed megawatts.</p><p>Teams entering now should watch interconnection queues, ancillary-service pricing, and the falling cost of long-duration systems as three leading indicators of durable demand.</p>'
  },
  players: {
    title: 'The long-duration field is splitting into distinct bets.',
    copy: '<p>The market is separating into <strong>electrochemical, thermal, mechanical, and iron-based</strong> approaches. No single platform dominates yet; the strongest signal is customer fit around multi-day reliability and predictable materials.</p><p>Partnerships with utilities are becoming the decisive moat. Demonstrated round-trip economics in a real operating environment now matters more than a headline lab metric.</p>'
  },
  default: {
    title: 'The storage stack is becoming more modular.',
    copy: '<p>The next wave of energy storage will not be won by a single chemistry. It will be defined by <strong>fit-for-purpose systems</strong> that trade energy density, duration, and cost across very different grids.</p><p>Three signals stand out: sodium-ion is moving into cost-sensitive mobility and stationary storage; iron-air and other aqueous systems are making multi-day duration more practical; and software is becoming the connective tissue that lets mixed assets behave like one reliable resource.</p>'
  }
};

function chooseResponse(query) {
  const normalized = query.toLowerCase();
  if (normalized.includes('sodium') || normalized.includes('solid-state')) return responses.sodium;
  if (normalized.includes('market') || normalized.includes('grow')) return responses.market;
  if (normalized.includes('player') || normalized.includes('map') || normalized.includes('long-duration')) return responses.players;
  return responses.default;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2200);
}

function runResearch() {
  const query = queryInput.value.trim();
  if (!query) return queryInput.focus();
  const response = chooseResponse(query);
  runButton.classList.add('running');
  runButton.querySelector('span:first-child').textContent = 'Researching...';
  answerTitle.style.opacity = '0.35';
  answerCopy.style.opacity = '0.35';
  window.setTimeout(() => {
    answerTitle.textContent = response.title;
    answerCopy.innerHTML = response.copy;
    answerTitle.style.opacity = '1';
    answerCopy.style.opacity = '1';
    runButton.classList.remove('running');
    runButton.querySelector('span:first-child').textContent = 'Run research';
    showToast('Research brief updated');
  }, 650);
}

document.querySelectorAll('[data-query]').forEach((button) => {
  button.addEventListener('click', () => {
    queryInput.value = button.dataset.query;
    runResearch();
  });
});
runButton.addEventListener('click', runResearch);
queryInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') runResearch();
});
document.querySelector('#copyBtn').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(`${answerTitle.textContent}\n\n${answerCopy.textContent}`); } catch { /* Clipboard permissions can vary for local files. */ }
  showToast('Answer copied to clipboard');
});
document.querySelector('#exportBtn').addEventListener('click', () => showToast('Brief export is ready to connect'));
document.querySelectorAll('.citation').forEach((citation) => citation.addEventListener('click', () => showToast(citation.dataset.source)));
document.querySelectorAll('.graph-node').forEach((node) => node.addEventListener('click', () => {
  document.querySelectorAll('.graph-node').forEach((item) => item.classList.remove('selected'));
  node.classList.add('selected');
  showToast(`Evidence linked: ${node.dataset.node}`);
}));
document.querySelector('#loginForm').addEventListener('submit', (event) => {
  event.preventDefault();
  unlockWorkspace();
});
document.querySelector('#inviteBtn').addEventListener('click', () => {
  window.history.replaceState({}, '', `${window.location.pathname}?invite=atlas-demo`);
  unlockWorkspace();
  showToast('Invite accepted · Welcome to Atlas');
});
document.querySelector('#passwordToggle').addEventListener('click', () => {
  const passwordInput = document.querySelector('#passwordInput');
  const isVisible = passwordInput.type === 'text';
  passwordInput.type = isVisible ? 'password' : 'text';
  document.querySelector('#passwordToggle').setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
});
document.querySelector('#signoutBtn').addEventListener('click', () => {
  window.localStorage.removeItem('atlas-access');
  authScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.querySelector('#shareBtn').addEventListener('click', async () => {
  const shareUrl = `${window.location.origin}${window.location.pathname}?invite=atlas-demo`;
  try { await navigator.clipboard.writeText(shareUrl); } catch { /* Clipboard permissions can vary for local files. */ }
  showToast('Invite link copied to clipboard');
});
