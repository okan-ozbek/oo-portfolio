async function enhanceDiagrams(root, refresh = false) {
  const selector = refresh ? '[data-mermaid]' : '[data-mermaid]:not([data-rendered])';
  if (!root.querySelector(selector)) return;
  try {
    const { renderDiagrams } = await import('./mermaid.js');
    await renderDiagrams(root, refresh);
  } catch {
    for (const diagram of root.querySelectorAll(selector)) {
      if (diagram.querySelector('.blog-diagram-error')) continue;
      const error = document.createElement('p');
      error.className = 'blog-diagram-error';
      error.textContent = 'Diagram tools could not load. Refresh the page to try again.';
      diagram.append(error);
    }
  }
}

export async function enhanceContent(root = document) {
  if (root.querySelector('[data-art-preset]')) {
    try {
      const { enhanceArtwork } = await import('./visuals.js');
      enhanceArtwork(root);
    } catch {
      /* Static images remain visible if the artwork module cannot load. */
    }
  }

  for (const button of root.querySelectorAll('[data-copy-code]:not([data-ready]),[data-copy-diagram]:not([data-ready])')) {
    const original = button.textContent;
    button.dataset.ready = 'true';
    button.addEventListener('click', async () => {
      try {
        const block = button.closest('.blog-code,.blog-diagram');
        await navigator.clipboard.writeText(block.dataset.source ?? block.querySelector('code,pre').textContent);
        button.textContent = 'Copied';
      } catch {
        button.textContent = 'Select and copy the source';
      }
      setTimeout(() => { button.textContent = original; }, 2000);
    });
  }

  await enhanceDiagrams(root);
}

void enhanceContent();
document.addEventListener('site-theme-change', () => void enhanceDiagrams(document, true));
