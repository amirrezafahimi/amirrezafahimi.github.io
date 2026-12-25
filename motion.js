// Lights up the "average minute" sentence word by word while it scrolls through the window.
const text = document.querySelector('[data-light]');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = [];
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    node.replaceWith(...node.data.split(/(\s+)/).filter(Boolean).map((part) => {
      if (!part.trim()) return part;
      const span = document.createElement('span');
      span.textContent = part;
      words.push(span);
      return span;
    }));
  }
  const light = () => {
    const box = text.getBoundingClientRect();
    // Starts when the sentence is 85% down the window, done when its end reaches 60%.
    const done = (innerHeight * .85 - box.top) / (box.height + innerHeight * .25);
    words.forEach((word, i) => {
      word.style.opacity = Math.min(1, Math.max(.25, done * (words.length + 4) - i));
    });
  };
  addEventListener('scroll', light, { passive: true });
  addEventListener('resize', light);
  light();
}
