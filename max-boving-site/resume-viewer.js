(() => {
  const viewer = document.querySelector('.pdf-viewer');
  if (!viewer) return;

  const status = document.querySelector('#pdf-status');
  if (window.location.protocol === 'file:') {
    status.textContent = 'Using your browser’s PDF preview for local files.';
    return;
  }

  async function loadResume() {
    try {
      if (!window.pdfjsLib) throw new Error('PDF.js did not load');
      const pdfjs = window.pdfjsLib;
      pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      const pdf = await pdfjs.getDocument('Max_Boving_Software_Engineer.pdf').promise;
      const canvas = document.querySelector('#pdf-canvas');
      const context = canvas.getContext('2d');
      const wrap = document.querySelector('.pdf-canvas-wrap');
      const pageLabel = document.querySelector('#pdf-page');
      const pagesLabel = document.querySelector('#pdf-pages');
      const previous = document.querySelector('#pdf-prev');
      const next = document.querySelector('#pdf-next');
      let pageNumber = 1;
      let scale = 1.15;
      let renderTask;
      pagesLabel.textContent = pdf.numPages;

      async function renderPage() {
        if (renderTask) {
          renderTask.cancel();
          try { await renderTask.promise; } catch (_) { /* Previous render was cancelled. */ }
        }
        const page = await pdf.getPage(pageNumber);
        const availableWidth = Math.max(240, wrap.clientWidth - 48);
        const baseViewport = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: Math.max(.5, availableWidth / baseViewport.width * scale) });
        const outputScale = window.devicePixelRatio || 1;
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;
        renderTask = page.render({ canvasContext: context, viewport, transform: outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null });
        await renderTask.promise;
        pageLabel.textContent = pageNumber;
        previous.disabled = pageNumber === 1;
        next.disabled = pageNumber === pdf.numPages;
        status.textContent = 'Use the controls to browse the resume.';
      }

      viewer.classList.add('pdf-viewer--ready');
      previous.addEventListener('click', () => { if (pageNumber > 1) { pageNumber--; renderPage(); } });
      next.addEventListener('click', () => { if (pageNumber < pdf.numPages) { pageNumber++; renderPage(); } });
      document.querySelector('#pdf-zoom-out').addEventListener('click', () => { scale = Math.max(.8, scale - .15); renderPage(); });
      document.querySelector('#pdf-zoom-in').addEventListener('click', () => { scale = Math.min(2, scale + .15); renderPage(); });
      window.addEventListener('resize', renderPage);
      await renderPage();
    } catch (error) {
      viewer.classList.remove('pdf-viewer--ready');
      status.textContent = 'Preview unavailable. Use the download link above.';
      console.error('Resume preview failed:', error);
    }
  }

  loadResume();
})();
