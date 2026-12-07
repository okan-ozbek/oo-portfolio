export const technicalPresets = [
  {id:'terrain',name:'Contour atlas',topic:'Graphics computing'},
  {id:'fluid',name:'Fluid currents',topic:'Fluid simulations'},
  {id:'ragdoll',name:'Gravity playground',topic:'Physics simulations'},
  {id:'cpu',name:'Inside the processor',topic:'Computer architecture'},
  {id:'neural',name:'Learning graph',topic:'Machine learning'},
  {id:'orbital',name:'Orbital mechanics',topic:'Physics & mathematics'},
  {id:'reaction',name:'Reaction garden',topic:'Emergent systems'},
  {id:'particles',name:'Particle accelerator',topic:'Parallel computing'},
  {id:'raytrace',name:'Light laboratory',topic:'Rendering & optics'},
  {id:'circuitry',name:'Signal paths',topic:'Digital logic'},
];
export const projectPresets = [
  {id:'project-network',kind:'network',name:'Hardware network',topic:'Visual Hardware IDE'},
  {id:'project-market',kind:'market',name:'Market feed',topic:'Trading systems'},
  {id:'project-binary',kind:'binary',name:'Binary field',topic:'Experimental software'},
  {id:'project-stack',kind:'stack',name:'Memory stack',topic:'Systems tooling'},
  {id:'project-blackhole',kind:'blackhole',name:'Event horizon',topic:'Data visualization'},
  {id:'project-latency',kind:'latency',name:'Latency traces',topic:'Performance experiments'},
];
// Keep the original choices valid in saved drafts and historical revisions.
export const legacyPresets = ['network','binary','stack','latency'];
export const presets = [...technicalPresets,...projectPresets].map(preset=>preset.id).concat(legacyPresets);
