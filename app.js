'use strict';

// ============================================================
// SITE_CONFIG — Replace these URLs only. All relevant links
// across the website are wired from this single object.
// ============================================================
const SITE_CONFIG = {
  freeChecklistPdfUrl: "#free-checklist-download", // Google Drive / direct PDF link
  kit299CheckoutUrl: "#buy-kit-299",               // ownstreet / Peerseek / Topmate UPI checkout
  bundle499CheckoutUrl: "#buy-bundle-499",         // ownstreet / Peerseek / Topmate UPI checkout
  instagramUrl: "https://instagram.com/namma.circuit",
  youtubeUrl: "https://youtube.com/@nammacircuit",
  comedyChannelUrl: "https://instagram.com/twistmelatwistu", // TWIST MELA TWIST-U! link
  githubRepoUrl: "https://github.com/prannisk/ece-verse"
};

window.NAMMA_CIRCUIT_CONFIG = SITE_CONFIG;

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
}

// Dynamic link wiring and safe placeholder handling.
document.querySelectorAll('[data-config-link]').forEach(link => {
  const key = link.dataset.configLink;
  if (SITE_CONFIG[key]) link.href = SITE_CONFIG[key];
  link.addEventListener('click', event => {
    const value = SITE_CONFIG[key] || '';
    if (value.startsWith('#')) {
      event.preventDefault();
      showToast('Storefront link launching soon! Check @nammacircuit on Instagram for instant access.');
    }
  });
});

// Mobile navigation.
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden');
  menuBtn.setAttribute('aria-expanded', String(!isOpen));
  menuBtn.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.add('hidden');
  menuBtn.setAttribute('aria-expanded','false');
}));

// Lab tab switching.
document.querySelectorAll('.lab-tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.lab-tab').forEach(b => b.classList.remove('tab-active'));
  btn.classList.add('tab-active');
  const pipeline = btn.dataset.tab === 'pipeline';
  document.getElementById('pipelinePanel').classList.toggle('hidden', !pipeline);
  document.getElementById('signalPanel').classList.toggle('hidden', pipeline);
}));

// Transaction pipeline simulator: each scenario has deterministic stage outputs.
const scenarios = {
  valid: {
    name: 'Valid UPI Kit Purchase', amount: 299, currency: 'INR', type: 'UPI',
    stages: [
      ['Input Payload received', 'Raw UPI request gateway-kku vandhirukku. Ippo payload-a pipeline-kku pass pannrom.', {rawPayload:'{"txnId":"UPI-NC-0299","amount":299,"currency":"INR","method":"UPI","status":"INITIATED"}',status:'RECEIVED'}],
      ['Parser validated', 'Parser Stage: Raw incoming string-a parse panni mandatory fields, data types and amount validate pannudhu.', {transaction:{txnId:'UPI-NC-0299',amount:299,currency:'INR',method:'UPI'},status:'PARSED',validation:'PASS'}],
      ['Merger completed', 'Merger: Parsed transaction-oda customer and order context-a combine pannudhu. Same transaction-ku consistent view create aagudhu.', {transaction:{txnId:'UPI-NC-0299',amount:299,currency:'INR',method:'UPI',customerId:'CUS-1042',orderId:'NC-KIT-299'},status:'MERGED'}],
      ['Enrichment completed', 'Enricher: Merchant, timestamp, region and risk metadata add pannudhu. Downstream rules-ku extra context ready.', {transaction:{txnId:'UPI-NC-0299',amount:299,currency:'INR',method:'UPI',customerId:'CUS-1042',orderId:'NC-KIT-299',merchant:'NAMMA CIRCUIT',region:'IN-TN',riskScore:4},status:'ENRICHED'}],
      ['Rules passed', 'Rule Engine: Amount limit, currency, merchant and risk checks run pannudhu. Indha sample transaction normal range-la irukku.', {transaction:{txnId:'UPI-NC-0299',amount:299,currency:'INR',method:'UPI',riskScore:4},status:'APPROVED',ruleResult:'PASS'}],
      ['Transaction serviced', 'Txn Service: Approved transaction-a service layer process pannudhu. Sample flow successful-a complete aagiduchu.', {transactionId:'UPI-NC-0299',status:'SUCCESS',amount:299,currency:'INR',delivery:'DIGITAL_KIT_ORDER_CONFIRMED'}]
    ]
  },
  review: {
    name:'Cross-Border Card Swipe', amount:8750, currency:'USD', type:'CARD',
    stages:[
      ['Input Payload received','Card transaction request receive aagudhu. Amount USD-la irukku; origin and destination context-um payload-la varudhu.',{rawPayload:'{"txnId":"CARD-8842","amount":8750,"currency":"USD","country":"US","cardPresent":true}',status:'RECEIVED'}],
      ['Parser validated','Parser structure and mandatory fields correct-nu confirm pannudhu. Payload valid; so next stage-ku move aagalam.',{transaction:{txnId:'CARD-8842',amount:8750,currency:'USD',country:'US',cardPresent:true},status:'PARSED',validation:'PASS'}],
      ['Merger completed','Merger customer profile and recent transaction context-a attach pannudhu. Cross-border context identify aagudhu.',{transaction:{txnId:'CARD-8842',amount:8750,currency:'USD',country:'US',customerId:'CUS-2088',homeCountry:'IN'},status:'MERGED'}],
      ['Enrichment completed','Enricher exchange-rate reference, merchant category and location metadata add pannudhu.',{transaction:{txnId:'CARD-8842',amount:8750,currency:'USD',country:'US',homeCountry:'IN',merchantCategory:'ELECTRONICS',riskScore:82},status:'ENRICHED'}],
      ['Manual review required','Rule Engine high amount + cross-border signal + elevated sample risk score detect pannudhu. Auto-approve pannaama manual review queue-ku route pannudhu.',{transaction:{txnId:'CARD-8842',amount:8750,currency:'USD',riskScore:82},status:'REVIEW_REQUIRED',ruleResult:'FLAG_FOR_MANUAL_REVIEW'}],
      ['Service held for review','Txn Service final settlement-a hold pannudhu and review case create pannudhu. Idhu rejection illa; human review pending.',{transactionId:'CARD-8842',status:'ON_HOLD',nextAction:'MANUAL_REVIEW',settlement:'NOT_EXECUTED'}]
    ]
  },
  malformed: {
    name:'Malformed Transaction Payload', amount:null, currency:null, type:'UNKNOWN',
    stages:[
      ['Input Payload received','Gateway malformed sample payload receive pannudhu. Amount field string format-la irukku; required txnId missing.',{rawPayload:'{"amount":"two ninety nine","currency":"INR","method":"UPI"',status:'RECEIVED'}],
      ['Parser rejected payload','Parser Stage: JSON structure / required fields validate pannumbodhu failure. txnId missing; amount numeric illa. Invalid payload inga reject aagum.',{status:'REJECTED',failedStage:'PARSER',errors:['Missing required field: txnId','amount must be numeric'],validation:'FAIL'}],
      ['Pipeline stopped','Parser reject pannadhunaala merger execute aagadhu. Invalid data downstream-ku pogama stop pannradhu important.',{status:'REJECTED',failedStage:'PARSER',downstreamStagesSkipped:['Merger','Enricher','Rule Engine','Txn Service']}],
      ['Not executed','Enrichment skip. Invalid payload-ku trusted metadata attach panna mudiyadhu.',{status:'REJECTED',reason:'PARSER_VALIDATION_FAILED'}],
      ['Rules not reached','Rule Engine run aagala. Parser-level invalid payload-ai business rules evaluate panna koodadhu.',{status:'REJECTED',ruleEngine:'NOT_REACHED'}],
      ['Service not called','Txn Service call pannala. Invalid transaction safely reject aagiduchu; error response gateway-ku return aagum.',{status:'REJECTED',responseCode:'400',message:'INVALID_TRANSACTION_PAYLOAD'}]
    ]
  }
};
let pipelineIndex = -1, autoTimer = null;
const nodes = [...document.querySelectorAll('#pipelineNodes .node')];
const explanation = document.getElementById('pipelineExplanation');
const jsonOutput = document.getElementById('pipelineJson');
const pipelineStatus = document.getElementById('pipelineStatus');
function resetPipeline() {
  clearInterval(autoTimer); autoTimer = null; pipelineIndex = -1;
  nodes.forEach(n => n.className = 'node');
  explanation.textContent = 'Scenario select pannitu “Step Next” click pannunga. Each stage-la data epdi transform aagudhu-nu paakalaam.';
  jsonOutput.textContent = JSON.stringify({status:'NOT_STARTED',message:'Press Step Next to begin'},null,2);
  pipelineStatus.textContent = 'Ready • Waiting for input';
  document.getElementById('autoBtn').textContent = 'Auto-Run Pipeline';
}
function stepPipeline() {
  const scenario = scenarios[document.getElementById('scenario').value];
  if (pipelineIndex >= 5) { clearInterval(autoTimer); autoTimer = null; return; }
  pipelineIndex++;
  nodes.forEach((node,i) => {
    node.className = 'node' + (i < pipelineIndex ? ' done' : i === pipelineIndex ? ' active' : '');
  });
  const stage = scenario.stages[pipelineIndex];
  const failed = document.getElementById('scenario').value === 'malformed' && pipelineIndex === 1;
  const flagged = document.getElementById('scenario').value === 'review' && pipelineIndex === 4;
  if (failed || flagged) nodes[pipelineIndex].className = 'node error';
  explanation.textContent = stage[1];
  jsonOutput.textContent = JSON.stringify(stage[2],null,2);
  pipelineStatus.textContent = `Stage ${pipelineIndex+1}/6 • ${stage[0]}` + (failed ? ' • REJECTED' : flagged ? ' • MANUAL REVIEW' : '');
  if (failed) {
    for (let i=pipelineIndex+1;i<nodes.length;i++) nodes[i].className='node';
    clearInterval(autoTimer); autoTimer=null; document.getElementById('autoBtn').textContent='Auto-Run Pipeline';
    pipelineStatus.textContent += ' • Remaining stages skipped';
  }
  if (pipelineIndex === 5) { clearInterval(autoTimer); autoTimer=null; document.getElementById('autoBtn').textContent='Auto-Run Pipeline'; }
}
document.getElementById('scenario').addEventListener('change',resetPipeline);
document.getElementById('stepBtn').addEventListener('click',stepPipeline);
document.getElementById('resetBtn').addEventListener('click',resetPipeline);
document.getElementById('autoBtn').addEventListener('click',() => {
  if (autoTimer) { clearInterval(autoTimer); autoTimer=null; document.getElementById('autoBtn').textContent='Auto-Run Pipeline'; return; }
  if (pipelineIndex >= 5 || (document.getElementById('scenario').value==='malformed' && pipelineIndex>=1)) resetPipeline();
  document.getElementById('autoBtn').textContent='Pause Auto-Run';
  autoTimer=setInterval(() => {
    stepPipeline();
    if (!autoTimer) return;
    if (pipelineIndex>=5 || (document.getElementById('scenario').value==='malformed' && pipelineIndex>=1)) {
      clearInterval(autoTimer); autoTimer=null; document.getElementById('autoBtn').textContent='Auto-Run Pipeline';
    }
  },1150);
});

// Accelerometer → ADC → I2C/interrupt → OS UI rotation demonstration.
const phone = document.getElementById('phone');
const phoneAngle = document.getElementById('phoneAngle');
const tiltExplanation = document.getElementById('tiltExplanation');
const signalNodes = [...document.querySelectorAll('#signalNodes .node')];
const tiltCopy = {
  0:'Portrait selected. MEMS accelerometer gravity vector-a measure pannum. Sensor reading ADC/digital interface moolama processor-ku reach aagum; OS portrait orientation maintain pannum.',
  90:'Landscape selected! Phone side-ku tilt aagumbodhu X/Y/Z acceleration values change aagum. Sensor data I²C bus-la processor-kku varum; interrupt/event trigger aana OS display layout-a 90° rotate pannum.',
  180:'Upside Down selected. Gravity vector opposite direction-la detect aagudhu. OS orientation policy supported-na display 180° rotate pannum; sila phones-la portrait lock or app policy restrict pannalaam.'
};
document.querySelectorAll('.tilt-btn').forEach(btn => btn.addEventListener('click',() => {
  const angle=Number(btn.dataset.angle);
  phone.style.transform=`rotate(${angle}deg)`; phoneAngle.textContent=angle+'°';
  tiltExplanation.textContent=tiltCopy[angle];
  signalNodes.forEach((node,i)=>{node.className='node'; setTimeout(()=>node.classList.add('active'),i*180);});
  setTimeout(()=>signalNodes.forEach(n=>{n.classList.remove('active');n.classList.add('done');}),850);
}));

// Video category filtering.
document.querySelectorAll('.filter-btn').forEach(btn => btn.addEventListener('click',() => {
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('tab-active'));
  btn.classList.add('tab-active');
  document.querySelectorAll('.video-card').forEach(card=>{
    card.classList.toggle('hidden',btn.dataset.filter!=='all' && card.dataset.category!==btn.dataset.filter);
  });
}));

// Video modal content.
const videos = [
  {title:'ECE Project-a IT Interview-la Epdi Explain Pannanum?',summary:'ECE project technical-a irundhaalum interviewer-ku business problem, system flow and your contribution clear-a puriyanum. Components list mattum sollama end-to-end story explain pannunga.',points:['Problem statement and real-world use case first.','Block diagram-la input → processing → output explain pannunga.','Your individual contribution, challenge and measurable result highlight pannunga.']},
  {title:'SQL Joins-a 60 Seconds-la Marakkadha Maadhiri Kathukonga!',summary:'Two tables connect aagura logic dhaan JOIN. Common key base panni matching rows combine pannuvom; LEFT JOIN unmatched left-side rows-aiyum preserve pannum.',points:['INNER JOIN returns matching rows from both tables.','LEFT JOIN keeps every row from the left table.','Join condition and duplicate rows carefully check pannunga.']},
  {title:'Bench-la Ukkanthirukkum Podhu Freshers Pannura 3 Periya Thappu',summary:'Bench period career dead-end illa. But direction illama wait pannina time waste aagum. Small, demonstrable learning goals set pannunga.',points:['Random-a courses collect pannitu complete pannaama vidaadheenga.','One role-aligned skill path and weekly proof-of-work maintain pannunga.','Manager/team communication professional-a and consistent-a vechukkonga.']},
  {title:'Phone-ku Namma Phone-a Thiruppunom-nu Epdi Theriyudhu?',summary:'Phone orientation detect panna MEMS accelerometer gravity direction changes-a measure pannum. Digital sensor readings processor-ku poi OS display orientation update pannum.',points:['Accelerometer measures acceleration along X, Y and Z axes.','I²C or another digital interface carries sensor readings.','OS orientation logic decides whether and how to rotate the UI.']},
  {title:'Night Shift-la Production Bug Vandha Fresher Reaction',summary:'Production alert varumbodhu panic first response-a irukkakoodadhu. Incident process follow pannradhu dhaan professional move.',points:['Impact and severity understand pannunga; guess panni change pannaadheenga.','Logs, timeline and recent deployment details collect pannunga.','Escalate early, communicate clearly and document the resolution.']},
  {title:'API, Parser, Rule Engine — Banking App Backend Epdi Work Aagudhu?',summary:'A transaction request usually passes through validation, data combination, enrichment and business rules before the transaction service handles the next action.',points:['Parser checks structure, required fields and data types.','Merger and enricher add related customer and reference context.','Rule engine evaluates business conditions before service processing.']}
];
const modal=document.getElementById('videoModal');
function closeModal(){modal.classList.remove('show');document.body.style.overflow='';}
document.querySelectorAll('.video-card').forEach(card=>card.addEventListener('click',()=>{
  const data=videos[Number(card.dataset.video)];
  document.getElementById('modalTitle').textContent=data.title;
  document.getElementById('modalSummary').textContent=data.summary;
  const list=document.getElementById('modalPoints'); list.innerHTML='';
  data.points.forEach(point=>{const li=document.createElement('li');li.textContent=point;list.appendChild(li);});
  modal.classList.add('show');document.body.style.overflow='hidden';document.getElementById('closeModal').focus();
}));
document.getElementById('closeModal').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

// FAQ accordion: one answer open at a time.
document.querySelectorAll('.faq-question').forEach(button=>button.addEventListener('click',()=>{
  const item=button.closest('.faq-item');
  document.querySelectorAll('.faq-item').forEach(other=>{if(other!==item)other.classList.remove('open');});
  item.classList.toggle('open');
  button.setAttribute('aria-expanded',String(item.classList.contains('open')));
}));

// Interactive checklist progress.
const tasks=[...document.querySelectorAll('.task')];
function updateProgress(){
  const count=tasks.filter(t=>t.checked).length;
  const percent=Math.round(count/tasks.length*100);
  document.getElementById('progressText').textContent=percent+'%';
  document.getElementById('progressBar').style.width=percent+'%';
  tasks.forEach(task=>task.closest('label').classList.toggle('border-emerald-700',task.checked));
}
tasks.forEach(task=>task.addEventListener('change',updateProgress));
document.getElementById('year').textContent=new Date().getFullYear();
