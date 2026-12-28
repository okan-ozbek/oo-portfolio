import mermaid from 'mermaid';

function applyDiagramTheme() {
  const styles=getComputedStyle(document.documentElement);
  const token=name=>styles.getPropertyValue(name).trim();
  const surface=token('--content-surface'),raised=token('--content-raised'),border=token('--content-border'),text=token('--content-text'),muted=token('--content-muted'),accent=token('--content-accent'),mono=token('--site-mono');
  mermaid.initialize({
    startOnLoad:false,theme:'base',look:'classic',securityLevel:'strict',fontFamily:mono,
    sequence:{actorFontFamily:mono,noteFontFamily:mono,messageFontFamily:mono,actorFontSize:parseInt(token('--content-font-size'),10),noteFontSize:parseInt(token('--content-font-size'),10),messageFontSize:parseInt(token('--content-font-size'),10)},
    themeVariables:{
      darkMode:document.documentElement.dataset.theme !== 'light',fontFamily:mono,fontSize:token('--content-font-size'),background:surface,
      primaryColor:raised,secondaryColor:surface,tertiaryColor:raised,
      primaryTextColor:text,secondaryTextColor:text,tertiaryTextColor:text,
      primaryBorderColor:accent,secondaryBorderColor:border,tertiaryBorderColor:border,
      lineColor:muted,arrowheadColor:muted,textColor:text,titleColor:text,
      mainBkg:raised,nodeBkg:raised,nodeBorder:accent,nodeTextColor:text,
      clusterBkg:surface,clusterBorder:border,defaultLinkColor:muted,edgeLabelBackground:surface,
      actorBkg:raised,actorBorder:accent,actorTextColor:text,actorLineColor:muted,
      signalColor:muted,signalTextColor:text,labelBoxBkgColor:raised,labelBoxBorderColor:border,
      labelTextColor:text,loopTextColor:text,sequenceNumberColor:surface,
      noteBkgColor:raised,noteTextColor:text,noteBorderColor:accent,
      activationBkgColor:raised,activationBorderColor:accent,
      classText:text,fillType0:raised,fillType1:surface,
      stateBkg:raised,stateLabelColor:text,labelBackgroundColor:surface,
      compositeBackground:surface,compositeTitleBackground:raised,compositeBorder:border,
      altBackground:raised,transitionColor:muted,transitionLabelColor:text,
      specialStateColor:accent,innerEndBackground:accent,
    },
    maxTextSize:50000,maxEdges:500,suppressErrorRendering:true,
    secure:['secure','securityLevel','startOnLoad','maxTextSize','maxEdges','theme','look','themeVariables','themeCSS','fontFamily','flowchart','sequence','dompurifyConfig'],
  });
}

let counter = 0;
let rendering = Promise.resolve();

export function renderDiagrams(root, refresh = false) {
  const selector = refresh ? '[data-mermaid]' : '[data-mermaid]:not([data-rendered])';
  const diagrams = [...root.querySelectorAll(selector)];
  if (!diagrams.length) return Promise.resolve();

  // Mermaid's configuration is global, so finish the current render before updating its colors.
  const next = rendering.then(async () => {
    await document.fonts.ready;
    applyDiagramTheme();
    for (const node of diagrams) {
      if (!node.isConnected || (!refresh && node.dataset.rendered)) continue;
      const body = node.querySelector('.blog-diagram-body');
      const source = node.dataset.source ?? body.querySelector('pre')?.textContent ?? '';
      node.dataset.source = source;
      node.dataset.rendered = 'true';

      try {
        const { svg } = await mermaid.render(`blog-mermaid-${++counter}`, source);
        if (!node.isConnected) continue;
        body.innerHTML = svg;
        body.setAttribute('role', 'img');
        body.setAttribute('aria-label', 'Mermaid diagram');
      } catch (error) {
        body.querySelector('.blog-diagram-error')?.remove();
        const message = document.createElement('p');
        message.className = 'blog-diagram-error';
        message.textContent = `Diagram could not be rendered: ${String(error.message ?? error).slice(0, 350)}`;
        body.append(message);
      }
    }
  });
  rendering = next.catch(() => {});
  return next;
}
