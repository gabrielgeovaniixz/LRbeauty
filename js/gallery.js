/* ==========================================================================
   LILIANE RAMOS | BEAUTY CLINIC
   Gallery JavaScript - Filtros de Categoria, Compare Slider & Lightbox (Auditado)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initBeforeAfterSliders();
  initGalleryFilters();
  initLightbox();
});

/* --------------------------------------------------------------------------
   1. BEFORE & AFTER COMPARE SLIDER INTERATIVO (REQUESTANIMATIONFRAME)
   -------------------------------------------------------------------------- */
function initBeforeAfterSliders() {
  const containers = document.querySelectorAll('.ba-container');

  containers.forEach(container => {
    const beforeImg = container.querySelector('.ba-before');
    const handle = container.querySelector('.ba-handle');
    let isDragging = false;
    let ticking = false;
    let currentX = 0;

    if (!beforeImg || !handle) return;

    function updateSliderPosition() {
      const rect = container.getBoundingClientRect();
      let position = currentX - rect.left;

      if (position < 0) position = 0;
      if (position > rect.width) position = rect.width;

      const percentage = (position / rect.width) * 100;
      beforeImg.style.width = `${percentage}%`;
      handle.style.left = `${percentage}%`;
      ticking = false;
    }

    function moveSlider(x) {
      currentX = x;
      if (!ticking) {
        requestAnimationFrame(updateSliderPosition);
        ticking = true;
      }
    }

    // Mouse Events
    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      moveSlider(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch Events (Passivo para scroll de tela fluído)
    container.addEventListener('touchstart', (e) => {
      isDragging = true;
      moveSlider(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      moveSlider(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    // Suporte a Navegação por Teclado (Setas Esquerda/Direita)
    container.addEventListener('keydown', (e) => {
      const rect = container.getBoundingClientRect();
      const currentWidthPct = parseFloat(beforeImg.style.width) || 50;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const newPct = Math.max(0, currentWidthPct - 5);
        beforeImg.style.width = `${newPct}%`;
        handle.style.left = `${newPct}%`;
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const newPct = Math.min(100, currentWidthPct + 5);
        beforeImg.style.width = `${newPct}%`;
        handle.style.left = `${newPct}%`;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   2. FILTROS DE CATEGORIA DA GALERIA
   -------------------------------------------------------------------------- */
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!filterBtns.length || !galleryItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');

        if (filterValue === 'all' || filterValue === category) {
          item.style.display = 'block';
          requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            if (item.style.opacity === '0') {
              item.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   3. LIGHTBOX MODAL COM FOCUS MANAGEMENT & ACESSIBILIDADE
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  const zoomBtns = document.querySelectorAll('.gallery-zoom-btn');

  if (!lightbox || !lightboxImg) return;

  let galleryImages = [];
  let currentImageIndex = 0;
  let previousFocusedElement = null;

  function updateGalleryList() {
    galleryImages = [];
    const visibleItems = document.querySelectorAll('.gallery-item:not([style*="display: none"])');
    
    visibleItems.forEach(item => {
      const img = item.querySelector('.ba-after img');
      const title = item.querySelector('.gallery-title')?.innerText || 'Resultado Estético';
      if (img) {
        galleryImages.push({
          src: img.src,
          caption: title
        });
      }
    });
  }

  function openLightbox(index) {
    updateGalleryList();
    if (!galleryImages.length) return;

    previousFocusedElement = document.activeElement;

    currentImageIndex = index;
    if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
    if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;

    lightboxImg.src = galleryImages[currentImageIndex].src;
    if (lightboxCaption) lightboxCaption.innerText = galleryImages[currentImageIndex].caption;

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    
    if (previousFocusedElement) {
      previousFocusedElement.focus();
    }
  }

  zoomBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(index);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => openLightbox(currentImageIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => openLightbox(currentImageIndex + 1));
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.getAttribute('aria-hidden') === 'true' || !lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentImageIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentImageIndex + 1);
  });
}
