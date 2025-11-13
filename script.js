const askBtn = document.getElementById('askBtn');
const userInput = document.getElementById('userInput');
const responseEl = document.getElementById('response');

function fakeThink(query){
  // Very simple local "comprehension" simulation
  const lower = (query||'').toLowerCase();
  if(!lower.trim()) return "Please type something so I can try to help.";
  if(lower.includes('html')) return 'HTML stands for HyperText Markup Language. It structures web pages.';
  if(lower.includes('css')) return 'CSS styles HTML documents — colors, layout and responsive rules.';
  if(lower.includes('javascript')||lower.includes('js')) return 'JavaScript runs in the browser to make pages interactive.';
  if(lower.includes('time')) return `The current time is ${new Date().toLocaleTimeString()}.`;
  if(lower.includes('who')||lower.includes('what')||lower.includes('define')) return 'I searched my tiny local knowledge and suggest you try the web for a deeper answer.';
  // fallback
  const snippets = [
    `Interesting question about: "${query}". Try rephrasing or be more specific.`,
    `I don\'t have full web access from this page, but you can search online for: "${query}".`,
    `Tell me more about why you\'re asking about "${query}".`
  ];
  return snippets[Math.floor(Math.random()*snippets.length)];
}

askBtn.addEventListener('click', ()=>{
  const q = userInput.value;
  responseEl.textContent = 'Thinking...';
  setTimeout(()=>{
    responseEl.textContent = fakeThink(q);
  }, 600);
});

userInput.addEventListener('keydown',(e)=>{
  if(e.key === 'Enter') askBtn.click();
});