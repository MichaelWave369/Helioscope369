const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
let passed=0;
function check(c, name){assert.ok(c,name);console.log('PASS '+name);passed++}
let storage=new Map();
function run(initial=storage){
 const els=new Map(),ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
 function element(id){if(!els.has(id)){const attributes={},classes=new Set(),events={}; els.set(id,{id,attributes,events,innerHTML:'',textContent:'',value:'',style:{},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c),toggle:(c,v)=>v?classes.add(c):classes.delete(c)},setAttribute:(k,v)=>attributes[k]=v,addEventListener:(k,v)=>events[k]=v,appendChild(){},focus(){},reset(){},remove(){}})}return els.get(id)}
 const document={getElementById:id=>{assert.ok(ids.has(id),'unknown DOM id '+id);return element(id)},querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){},createElement:()=>element('generated')};
 const c={document,localStorage:{getItem:k=>initial.get(k)||null,setItem:(k,v)=>initial.set(k,v),removeItem:k=>initial.delete(k)},setTimeout(){},console};
 vm.createContext(c);
 // Instrument only the test copy to expose otherwise private functions.
 vm.runInContext(js.replace(/\}\)\(\);\s*$/, 'globalThis.test={state,LINEAGE_TRACKS,DEFAULT_EVIDENCE,OPEN_BLOOMS,sanitizeClaim,esc,getBadgeCounts,buildExportJson,buildReadmeSpec,renderEvidence,renderLineage,inspectClaim,inspectLineageNode,setLens,saveClaims};})();'),c);
 return {api:c.test,element};
}
let {api:a,element:e}=run();
check(a.LINEAGE_TRACKS.length===3,'three tracks');
check(a.LINEAGE_TRACKS.flatMap(t=>t.nodes).length===11,'eleven stations');
check(a.state.claims.length===11,'eleven public claims');
check(Object.keys(a.getBadgeCounts()).length===5,'five evidence states');
check(Object.values(a.getBadgeCounts()).reduce((a,b)=>a+b,0)===11,'counts reconcile');
check(a.DEFAULT_EVIDENCE.every(c=>!c.isPrivate),'no private seeded records');
check(a.esc('<img src=x onerror="alert(1)">')==='&lt;img src=x onerror=&quot;alert(1)&quot;&gt;','escaping');
check(a.sanitizeClaim({title:'test',badge:'INVALID'}).badge==='Unknown','invalid badge rejected');
check(a.sanitizeClaim(null)===null,'malformed record rejected');
check(a.OPEN_BLOOMS.find(x=>x.id==='FB-004').isReservedEmpty,'reserved frame');
check(!e('bloomsGrid').innerHTML.includes('data-bloom-id="FB-004"'),'reserved frame noninteractive');
a.state.trackFilter='home';a.renderLineage();
check((e('lineageTrackList').innerHTML.match(/data-node-id=/g)||[]).length===3,'lineage filter');
a.state.evidenceSearch='SwingLedger369';a.renderEvidence();
check((e('evidenceGrid').innerHTML.match(/data-claim-id=/g)||[]).length===1,'search filter');
a.state.evidenceSearch='';a.state.evidenceLineageFilter='Home';a.renderEvidence();
check((e('evidenceGrid').innerHTML.match(/data-claim-id=/g)||[]).length===2,'evidence lineage filter');
a.state.evidenceLineageFilter='all';
a.inspectClaim('ev-helioscope');
check(e('detailDrawer').attributes['aria-hidden']==='false','claim inspection');
a.setLens('board');check(a.state.activeLens==='board','lens state transition');
e('claimTitle').value='<b>Local</b>';e('claimSummary').value='fixture';e('claimBasis').value='test';e('claimBadge').value='Simulated';e('claimLineage').value='Home';
e('addClaimForm').events.submit({preventDefault(){}});
check(a.state.claims.length===12,'claim creation event');
check(e('evidenceGrid').innerHTML.includes('&lt;b&gt;Local&lt;/b&gt;'),'rendered user claim escaped');
let data=JSON.parse(a.buildExportJson());
check(data.evidenceClaims.length===12&&data.dataScope.includes('PUBLIC DEMO'),'JSON export scope and state');
check(a.buildReadmeSpec().includes('12 (1 custom)'),'Markdown export count');
({api:a,element:e}=run());
check(a.state.claims.length===12,'storage reload');
e('confirmResetBtn').events.click();
check(a.state.claims.length===11&&storage.size===0,'reset event and storage removal');
check(/connect-src 'none'/.test(html),'network-denying CSP');
check(!/PHB|B1-L6|196,606|334 public|infinite_porch_FINAL|NotebookLM/i.test(html),'internal seed details absent');
console.log(passed+' logic/static checks passed (mock DOM; not a browser).');
