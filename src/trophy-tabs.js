(() => {
  const tablist = document.querySelector('#trophy-sales [role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const enlarge = document.getElementById('trophy-enlarge');
  const viewer = document.getElementById('trophy-viewer');
  const choices = viewer.querySelectorAll('.viewer-choices button');
  const viewport = viewer.querySelector('.viewer-image');
  const image = viewport.querySelector('img');
  const zoom = document.getElementById('viewer-zoom');
  let current = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
  let opener;

  function setZoom(active, x = 0.5, y = 0.5) {
    zoom.setAttribute('aria-pressed', String(active));
    viewport.classList.toggle('zoomed', active);
    viewport.tabIndex = active ? 0 : -1;
    // Centre the selected detail when zooming into the dashboard.
    viewport.scrollLeft = active ? x * image.clientWidth - viewport.clientWidth / 2 : 0;
    viewport.scrollTop = active ? y * image.clientHeight - viewport.clientHeight / 2 : 0;
  }

  function select(index) {
    current = index;
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
      choices[i].setAttribute('aria-pressed', String(active));
    });
    enlarge.href = panels[index].querySelector('a').href;
    if (viewer.open) {
      image.src = enlarge.href;
      image.alt = tabs[index].textContent;
      setZoom(false);
    }
  }

  function navigate(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target === viewport && viewport.classList.contains('zoomed')) return;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (current + tabs.length - 1) % tabs.length; break;
      case 'ArrowRight': next = (current + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    (viewer.open ? choices : tabs)[next].focus();
  }

  function openViewer(event) {
    if (!viewer.showModal) return;
    event.preventDefault();
    opener = event.currentTarget;
    viewer.showModal();
    select(current);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    choices[i].addEventListener('click', () => select(i));
    panels[i].querySelector('a').addEventListener('click', openViewer);
  });
  tablist.addEventListener('keydown', navigate);
  enlarge.addEventListener('click', openViewer);
  viewer.addEventListener('keydown', navigate);
  zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') !== 'true'));
  image.addEventListener('click', event => {
    setZoom(!viewport.classList.contains('zoomed'),
      event.offsetX / image.clientWidth, event.offsetY / image.clientHeight);
  });
  document.getElementById('viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    const target = opener === enlarge ? enlarge : panels[current].querySelector('a');
    target.focus({ preventScroll: true });
  });
  tablist.hidden = false;
})();
