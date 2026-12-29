// The page works without this file. It adds copy buttons and lets the guide pick a model.
for (const link of document.querySelectorAll('[data-pick]')) {
  link.addEventListener('click', () => { document.getElementById(link.dataset.pick).checked = true; });
}

if (navigator.clipboard) {
  for (const pre of document.querySelectorAll('pre')) {
    const box = document.createElement('div');
    const button = document.createElement('button');
    box.className = 'cmd';
    button.type = 'button';
    button.textContent = 'Copy';
    button.setAttribute('aria-live', 'polite');
    pre.replaceWith(box);
    box.append(pre, button);
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
        button.textContent = 'Copied';
      } catch {
        getSelection().selectAllChildren(pre);
        button.textContent = 'Press Ctrl+C';
      }
      setTimeout(() => { button.textContent = 'Copy'; }, 2000);
    });
  }
}
