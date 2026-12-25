/* Part Two — Phase 0 foundations (agentic abilities). Spec: AGENTIC-SANDBOX-LAUNCH-SPEC-2026-12-24.
   No user-visible change. Not wired into chat yet. Licence CC BY-NC-ND (container);
   resident/user data unrestricted. Prompt wording is Jack's: slots marked TODO-JACK. */
'use strict';
const AgenticPhase0 = (() => {
  const TIERS = Object.freeze({
    0:{id:0,name:'read-inside',defaultEnabled:true,approval:'none'},
    1:{id:1,name:'write-inside-reversible',defaultEnabled:true,approval:'undo-in-ledger'},
    2:{id:2,name:'outside-read',defaultEnabled:false,approval:'per-tool-toggle'},
    3:{id:3,name:'act-outside',defaultEnabled:false,approval:'per-call-exact-args-once'},
    4:{id:4,name:'sandbox-code',defaultEnabled:false,approval:'per-call-exact-args-once'}
  });
  // Registry is data. Settings render these as toggles (no sliders). Descriptions are
  // functional metadata, not resident prompt wording.
  const TOOLS = Object.freeze([
    {name:'memory_search',tier:0,reversible:true,timeoutMs:5000,outputCapChars:6000,phase:1,
     when:'search pins/diary/books/chat',whenNot:'general knowledge questions',
     schema:{type:'object',required:['query'],properties:{query:{type:'string',maxLength:200}},additionalProperties:false}},
    {name:'memory_pin_propose',tier:1,reversible:true,timeoutMs:5000,outputCapChars:2000,phase:1,
     when:'propose a pin with source turn',whenNot:'persona/identity edits (read-only to tools)',
     schema:{type:'object',required:['text','sourceTurnId'],properties:{text:{type:'string',maxLength:1000},sourceTurnId:{type:'string'}},additionalProperties:false}},
    {name:'spark_create',tier:1,reversible:true,timeoutMs:5000,outputCapChars:2000,phase:1,
     when:'reaction pinned to a turn',whenNot:'unpinned notes',
     schema:{type:'object',required:['text','sourceTurnId'],properties:{text:{type:'string',maxLength:1000},sourceTurnId:{type:'string'}},additionalProperties:false}},
    {name:'thought_create',tier:1,reversible:true,timeoutMs:5000,outputCapChars:2000,phase:1,
     when:'reflection pinned to a turn',whenNot:'unpinned notes',
     schema:{type:'object',required:['text','sourceTurnId'],properties:{text:{type:'string',maxLength:2000},sourceTurnId:{type:'string'}},additionalProperties:false}},
    {name:'correction_propose',tier:1,reversible:true,timeoutMs:5000,outputCapChars:2000,phase:1,
     when:'mixtape correction superseding, never deleting',whenNot:'silent edits',
     schema:{type:'object',required:['text','correctsId'],properties:{text:{type:'string',maxLength:1000},correctsId:{type:'string'}},additionalProperties:false}},
    {name:'news_headlines',tier:0,reversible:true,timeoutMs:10000,outputCapChars:6000,phase:1,
     when:'existing built-in feeds',whenNot:'arbitrary URLs (Tier 2)',
     schema:{type:'object',properties:{limit:{type:'integer',minimum:1,maximum:20}},additionalProperties:false}},
    {name:'time_now',tier:0,reversible:true,timeoutMs:1000,outputCapChars:200,phase:1,
     when:'current date/time',whenNot:'scheduling (later phase)',
     schema:{type:'object',properties:{},additionalProperties:false}},
    {name:'calc',tier:0,reversible:true,timeoutMs:1000,outputCapChars:200,phase:1,
     when:'arithmetic',whenNot:'code execution (Tier 4 sandbox)',
     schema:{type:'object',required:['expression'],properties:{expression:{type:'string',maxLength:200}},additionalProperties:false}},
    {name:'dice',tier:0,reversible:true,timeoutMs:1000,outputCapChars:200,phase:1,
     when:'random roll',whenNot:'decisions for the user',
     schema:{type:'object',properties:{sides:{type:'integer',minimum:2,maximum:1000}},additionalProperties:false}}
  ]);
  const PROMPT_SLOTS = Object.freeze({
    toolCatalogFormat:'TODO-JACK', abstention:'TODO-JACK', oneToolThenStop:'TODO-JACK',
    toolOutputIsData:'TODO-JACK', neverInventResult:'TODO-JACK', toolFailurePlain:'TODO-JACK'
  });
  const LIMITS = Object.freeze({maxToolsOffered:8,roundsSmallModel:1,roundsLargeModel:3,hardRecursionCap:5});
  // Deterministic router: decides which tools are even offered. Most turns: none.
  const ROUTES = [
    {re:/\b(news|headlines?|what'?s happening)\b/i,tools:['news_headlines']},
    {re:/\b(remember|recall|what did (i|we)|last time|archive)\b/i,tools:['memory_search']},
    {re:/\b(pin|star) (this|that)\b/i,tools:['memory_pin_propose']},
    {re:/\b(what time|what day|today'?s date)\b/i,tools:['time_now']},
    {re:/\b(roll|dice|d20|d6)\b/i,tools:['dice']},
    {re:/\b(calculate|how much is|what is \d+\s*[-+*/x])\b/i,tools:['calc']}
  ];
  function route(text, enabled) {
    const on = new Set(enabled || TOOLS.filter(t=>TIERS[t.tier].defaultEnabled).map(t=>t.name));
    const offered = [];
    for (const r of ROUTES) if (r.re.test(String(text||'')))
      for (const n of r.tools) if (on.has(n) && !offered.includes(n)) offered.push(n);
    return offered.slice(0, LIMITS.maxToolsOffered);
  }
  // Minimal schema validator (type/required/maxLength/min/max/additionalProperties).
  function validate(toolName, args) {
    const tool = TOOLS.find(t=>t.name===toolName);
    if (!tool) return {ok:false,error:'unknown tool: '+toolName};
    if (!args || typeof args!=='object' || Array.isArray(args)) return {ok:false,error:'args must be object'};
    const s = tool.schema, props = s.properties||{};
    for (const k of (s.required||[])) if (!(k in args)) return {ok:false,error:'missing required: '+k};
    for (const [k,v] of Object.entries(args)) {
      const p = props[k];
      if (!p) { if (s.additionalProperties===false) return {ok:false,error:'unexpected arg: '+k}; continue; }
      if (p.type==='string' && typeof v!=='string') return {ok:false,error:k+' must be string'};
      if (p.type==='integer' && !Number.isInteger(v)) return {ok:false,error:k+' must be integer'};
      if (p.maxLength && String(v).length>p.maxLength) return {ok:false,error:k+' too long'};
      if (p.minimum!==undefined && v<p.minimum) return {ok:false,error:k+' below minimum'};
      if (p.maximum!==undefined && v>p.maximum) return {ok:false,error:k+' above maximum'};
    }
    return {ok:true,tool};
  }
  // Tolerant parser chain: native tool_calls, fenced JSON, plain JSON. Else abstain.
  function parseCall(raw) {
    if (!raw) return {kind:'abstain'};
    if (typeof raw==='object' && Array.isArray(raw.tool_calls) && raw.tool_calls[0]) {
      const c = raw.tool_calls[0], fn = c.function||c;
      try { return {kind:'call',name:fn.name,args:typeof fn.arguments==='string'?JSON.parse(fn.arguments):(fn.arguments||{})}; }
      catch(e){ return {kind:'malformed',error:String(e)}; }
    }
    const text = String(raw);
    const m = text.match(/```(?:json)?\s*([\s\S]*?)```/) || text.match(/(\{[\s\S]*\})/);
    if (!m) return text.includes('{') ? {kind:'malformed',error:'unbalanced JSON'} : {kind:'abstain'};
    try { const o=JSON.parse(m[1]);
      if (o && typeof o.name==='string') return {kind:'call',name:o.name,args:o.args||o.arguments||{}};
      return {kind:'abstain'};
    } catch(e){ return {kind:'malformed',error:String(e)}; }
  }
  // Action ledger: append-only, pinned to causing turn, undo handle if reversible.
  function makeLedger(store) {
    const entries = store || [];
    return {
      entries,
      append(e){ const entry=Object.freeze({id:'act-'+(entries.length+1),at:new Date().toISOString(),
        turnId:e.turnId||null,tool:e.tool,tier:e.tier,args:e.args||{},
        resultSummary:String(e.resultSummary||'').slice(0,500),
        approval:e.approval||null,undoHandle:e.undoHandle||null,source:e.source||null});
        entries.push(entry); return entry; },
      exportText(){ return entries.map(e=>[e.at,e.tool,'tier'+e.tier,'turn:'+e.turnId,e.resultSummary].join(' | ')).join('\n'); }
    };
  }
  // Capability probe shape only; live probe wiring is Phase 1 (backend connect).
  function probeResult(kind){ return {kind:['native-tools','text-tools','no-tools'].includes(kind)?kind:'no-tools',at:new Date().toISOString()}; }
  // Injection-triad guard: outside-read turn gets no Tier 1 writes same turn.
  function tierAllowed(toolName, ctx) {
    const t = TOOLS.find(x=>x.name===toolName); if(!t) return false;
    if (ctx && ctx.readOutsideThisTurn && t.tier===1) return false;
    return true;
  }
  return {TIERS,TOOLS,PROMPT_SLOTS,LIMITS,route,validate,parseCall,makeLedger,probeResult,tierAllowed};
})();
if (typeof module!=='undefined') module.exports = AgenticPhase0;
