const promptInput = document.getElementById("prompt");
const results = document.getElementById("results");
const status = document.getElementById("status");

const industryMap = {
luxury: ["Velora", "Noir", "Aurea", "Sable", "Lunor", "Vanta", "Opal"],
tech: ["Neuro", "Quant", "Syn", "Nexa", "Cypher", "Axon", "Volt"],
gaming: ["Shadow", "Rift", "Apex", "Void", "Blaze", "Nova", "Storm"],
startup: ["Nova", "Flux", "Orbit", "Zen", "Prime", "Vertex", "Pulse"]
};

const endings = ["AI", "Labs", "Studio", "Works", "Co", "Systems", "Hub"];

/* detect vibe from text */
function detect(text){
text = text.toLowerCase();

if(text.includes("luxury") || text.includes("premium") || text.includes("fashion")) return "luxury";
if(text.includes("tech") || text.includes("ai") || text.includes("software")) return "tech";
if(text.includes("game") || text.includes("gaming")) return "gaming";

return "startup";
}

function pick(arr){
return arr[Math.floor(Math.random() * arr.length)];
}

/* smarter name builder */
function buildName(type){
const a = pick(industryMap[type]);
const b = pick(endings);

/* prevent ugly duplicates */
if(a.toLowerCase().includes(b.toLowerCase())) return a;

return a + b;
}

/* AI-like quality score */
function score(){
return Math.floor(Math.random() * 12) + 88;
}

/* fake AI thinking animation */
function sleep(ms){
return new Promise(r => setTimeout(r, ms));
}

async function think(){
status.innerText = "Analyzing idea...";
await sleep(500);

status.innerText = "Understanding brand direction...";
await sleep(600);

status.innerText = "Generating premium identities...";
await sleep(700);

status.innerText = "";
}

/* main generator */
async function generate(){
const text = promptInput.value;

if(!text){
status.innerText = "⚠️ Enter an idea first";
return;
}

results.innerHTML = "";

await think();

const type = detect(text);

/* generate multiple names with animation */
for(let i = 0; i < 10; i++){
const name = buildName(type);
const s = score();

const div = document.createElement("div");
div.className = "card";

div.innerHTML = `
<div>
<div class="name">${name}</div>
<div class="meta">🔥 Brand Score: ${s}%</div>
</div>

<div>
<button class="btn" onclick="copy('${name}')">Copy</button>
</div>
`;

results.appendChild(div);

/* smooth reveal like AI typing */
await sleep(90);
}
}

/* copy function */
function copy(name){
navigator.clipboard.writeText(name);
status.innerText = "Copied ✔";

setTimeout(() => {
status.innerText = "";
}, 800);
}

/* button trigger */
document.getElementById("generateBtn").addEventListener("click", generate);