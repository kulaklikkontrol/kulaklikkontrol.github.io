// Preserve links into the existing public beta funnel after making it secondary.
(() => {
  const beta = document.querySelector('details#beta');
  if (!beta) return;
  const expand = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || (target !== beta && !beta.contains(target))) return;
    beta.open = true;
    if (target !== beta) target.scrollIntoView();
  };
  addEventListener('hashchange', expand);
  expand();
})();
