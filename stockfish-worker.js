/* X-Mate - Stockfish 19.0.1. GPL-3.0. */
const CDN_BASES=[
  'https://unpkg.com/stockfish@19.0.1/bin/',
  'https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/',
  'https://github.com/nmrugg/stockfish.js/releases/download/v19.0.1/'
];
let loadingEngine=true;
self.addEventListener('error',event=>{
  // importScripts can dispatch a global error even when its NetworkError is caught.
  // Do not report that intermediate failure: let the fallback loop continue.
  if(loadingEngine){event.preventDefault();return;}
  try{self.postMessage('+MATE-ENGINE-ERROR:'+((event.message||'Error interno del motor')+' '+(event.filename||'')+' '+(event.lineno||'')))}catch(_){}
});
if(self.location.search.includes('asm=1')){
  let loaded=false,lastError='';
  for(const base of CDN_BASES){
    try{
      importScripts(base+'stockfish-19-asm.js');
      loaded=true;
      loadingEngine=false;
      break;
    }catch(error){
      lastError=(error&&error.message)||String(error);
    }
  }
  if(!loaded){
    loadingEngine=false;
    self.postMessage('+MATE-ENGINE-ERROR:No se pudo descargar Stockfish ASM-JS desde ninguno de los tres servidores. Último error: '+lastError);
  }
}else{
  const base=CDN_BASES[1];
  try{
    self.Module={locateFile:function(path){return base+path;}};
    importScripts(base+'stockfish-19-lite-single.js');
    loadingEngine=false;
  }catch(error){
    loadingEngine=false;
    self.postMessage('+MATE-ENGINE-ERROR:No se pudo cargar Stockfish WASM: '+((error&&error.message)||String(error)));
  }
}
