(() => {
  'use strict';

  const technologyCategories = [
    {
      id: 'languages',
      kicker: 'Core language & web foundations',
      title: 'Languages',
      description: 'The common language and browser foundations used across the existing portfolio evidence.',
      technologies: [
        { name: 'Python', description: 'Core language across AeroMind, JARVIS, HouseAI and NeuroBeats; also résumé-listed for AEGIS.', projects: 'AeroMind · JARVIS · HouseAI · NeuroBeats · AEGIS (résumé)', badge: 'Project evidence' },
        { name: 'JavaScript', description: 'Browser scripting present in the existing web/profile stack; NeuroBeats includes an inline form interaction.', projects: 'NeuroBeats · interactive portfolio', badge: 'Existing evidence' },
        { name: 'HTML5', description: 'Semantic HTML used by the NeuroBeats interface and this interactive page.', projects: 'NeuroBeats · interactive portfolio', badge: 'Existing evidence' }
      ]
    },
    {
      id: 'ai',
      kicker: 'Agents & retrieval',
      title: 'AI & agents',
      description: 'Technologies used in the accessible agent and assistant implementations, with simulation boundaries preserved.',
      technologies: [
        { name: 'LangChain', description: 'Agent and tool integration in AeroMind’s LangGraph workflow.', projects: 'AeroMind', badge: 'Project evidence' },
        { name: 'LangGraph', description: 'Graph orchestration, checkpoints and mission routing in AeroMind.', projects: 'AeroMind', badge: 'Project evidence' },
        { name: 'Chroma', description: 'Optional vector retrieval with API embeddings; a local keyword fallback is available when no embedding API is configured.', projects: 'AeroMind', badge: 'Project evidence' },
        { name: 'Groq', description: 'LLM-backed reasoning in JARVIS when GROQ_API_KEY is configured.', projects: 'JARVIS', badge: 'Project evidence' },
        { name: 'Gradio', description: 'Browser chat interface for the AeroMind simulation.', projects: 'AeroMind', badge: 'Project evidence' }
      ]
    },
    {
      id: 'data',
      kicker: 'Data, models & analytics',
      title: 'Data & ML',
      description: 'Modeling, data preparation and analytics technologies visible in the existing project evidence.',
      technologies: [
        { name: 'SQL / MySQL', description: 'Listed in the existing technology sheet; no new project-specific implementation claim is made here.', projects: 'Existing stack summary', badge: 'Listed in existing stack', listed: true },
        { name: 'XGBoost', description: 'Regression model used by HouseAI.', projects: 'HouseAI', badge: 'Project evidence' },
        { name: 'scikit-learn', description: 'Train/test splitting in the HouseAI training workflow.', projects: 'HouseAI', badge: 'Project evidence' },
        { name: 'Pandas', description: 'Data loading and one-hot feature preparation in HouseAI.', projects: 'HouseAI', badge: 'Project evidence' },
        { name: 'NumPy', description: 'Feature-importance ordering in HouseAI and note selection in NeuroBeats.', projects: 'HouseAI · NeuroBeats', badge: 'Project evidence' },
        { name: 'Power BI', description: 'PBIX report with Campaign Overview, Platform & Funnel, and Audience & Region pages.', projects: 'Marketing Campaign Performance', badge: 'Project evidence' }
      ]
    },
    {
      id: 'web',
      kicker: 'Interfaces & applications',
      title: 'Web & apps',
      description: 'Browser and application interfaces represented in the current repositories and résumé-described work.',
      technologies: [
        { name: 'Flask', description: 'Routes and browser form for NeuroBeats MIDI generation.', projects: 'NeuroBeats', badge: 'Project evidence' },
        { name: 'Streamlit', description: 'Prediction interface and SHAP explanation view in HouseAI.', projects: 'HouseAI', badge: 'Project evidence' },
        { name: 'Next.js', description: 'Résumé-listed analyst interface for AEGIS; the private source was not audited.', projects: 'AEGIS (résumé)', badge: 'Résumé-listed', listed: true }
      ]
    },
    {
      id: 'desktop',
      kicker: 'Desktop experience',
      title: 'Desktop & BI',
      description: 'Desktop interface technology from the accessible JARVIS implementation.',
      technologies: [
        { name: 'PySide6 / Qt', description: 'Graphical desktop interface and animated core in JARVIS.', projects: 'JARVIS', badge: 'Project evidence' }
      ]
    },
    {
      id: 'special',
      kicker: 'Project-specific tools',
      title: 'Specialized tools',
      description: 'Additional tools named in the existing project documentation. Résumé-listed AEGIS tools remain explicitly separated from audited source evidence.',
      technologies: [
        { name: 'SHAP', description: 'Individual prediction explanations in HouseAI.', projects: 'HouseAI', badge: 'Project evidence' },
        { name: 'Music21', description: 'MIDI stream creation for NeuroBeats.', projects: 'NeuroBeats', badge: 'Project evidence' },
        { name: 'OpenCV', description: 'Résumé-listed video-frame processing for AEGIS; not source-audited.', projects: 'AEGIS (résumé)', badge: 'Résumé-listed', listed: true },
        { name: 'FastAPI', description: 'Résumé-listed backend workflow for AEGIS; not source-audited.', projects: 'AEGIS (résumé)', badge: 'Résumé-listed', listed: true },
        { name: 'SQLite', description: 'Résumé-listed observation storage for AEGIS; not source-audited.', projects: 'AEGIS (résumé)', badge: 'Résumé-listed', listed: true },
        { name: 'Power Query / DAX', description: 'Listed in the Marketing project workflow and supplied résumé; not independently executed in the Linux audit.', projects: 'Marketing (listed)', badge: 'Résumé / workflow', listed: true }
      ]
    }
  ];

  const projects = {
    aegis: {
      eyebrow: '01 / résumé-derived case study',
      title: 'AEGIS — AI-Enabled Guardian',
      description: 'Artificial Intelligence-Enabled Guardian for Intelligent Surveillance. The supplied résumé describes video-frame processing, timestamped observations, SQLite-backed search and operational alerts using simulated telemetry.',
      stack: ['Python', 'FastAPI', 'OpenCV', 'SQLite', 'Next.js'],
      features: [
        'Résumé-described video-frame processing with OpenCV.',
        'Timestamped observations and SQLite-backed search.',
        'Operational alerts for simulated battery and geofence events.',
        'Next.js analyst interface described in the supplied résumé.'
      ],
      images: [
        { src: 'assets/project-aegis-banner.jpg', alt: 'AEGIS decorative drone surveillance artwork', label: 'Concept artwork', caption: 'Original decorative artwork — not an application screenshot.' }
      ],
      note: 'Public summary only. The private source was not audited; telemetry is simulated, and no live aircraft data or public demo is claimed.',
      links: [
        { label: 'Public case study', href: 'docs/aegis-case-study.md' },
        { label: 'Project notes index', href: 'docs/project-readmes/README.md' }
      ]
    },
    aeromind: {
      eyebrow: '02 / agentic AI · simulation',
      title: 'AeroMind — Multi-Agent Inspection',
      description: 'A LangGraph workflow coordinating specialist agents for knowledge retrieval, mock image analysis, simulated mission operations and safety validation.',
      stack: ['Python', 'LangGraph', 'LangChain', 'Chroma', 'Gradio'],
      features: [
        'Mission router and specialist agents for knowledge, vision, mission and safety workflows.',
        'Retrieval over six inspection and safety documents, with a local keyword fallback.',
        'Simulated drone status, battery, location, waypoint, capture and operator tools.',
        'Safety checks and operator approval workflows; Gradio chat and an interactive CLI.'
      ],
      images: [
        { src: 'assets/project-aeromind-banner.jpg', alt: 'AeroMind decorative multi-agent network artwork', label: 'Concept artwork', caption: 'Original decorative artwork — not an application screenshot.' }
      ],
      note: 'All drone operations are simulated. Existing GIFs show generic smart-home chat and are not used as mission evidence.',
      links: [
        { label: 'Full project README', href: 'docs/project-readmes/aeromind-multi-agent/README.md' },
        { label: 'GitHub repository', href: 'https://github.com/anuraag55-git/aeromind-multi-agent', external: true }
      ]
    },
    jarvis: {
      eyebrow: '03 / desktop AI',
      title: 'JARVIS — Desktop AI Assistant',
      description: 'A Windows desktop assistant combining a PySide6 interface, Groq-backed reasoning, voice and OCR modules, contextual memory and bounded Observe → Reason → Act → Verify workflows.',
      stack: ['Python', 'PySide6', 'Groq', 'OCR', 'Windows'],
      features: [
        'PySide6 graphical interface with assistant states and an animated core.',
        'Groq-backed reasoning, voice input, OCR and screen-context workflows.',
        'Bounded task execution with observation, action limits and post-action verification.',
        'Windows application, memory, reminder and optional media integrations.'
      ],
      images: [
        { src: 'assets/project-jarvis-banner.jpg', alt: 'JARVIS decorative desktop assistant artwork', label: 'Concept artwork', caption: 'Original decorative artwork — not an application screenshot.' },
        { src: 'assets/evidence-jarvis-orb.jpg', alt: 'Committed JARVIS orb artwork, not a runtime screenshot', label: 'Committed artwork', caption: 'Committed repository artwork — not a runtime screenshot.' }
      ],
      note: 'Windows-only runtime. No genuine Windows UI capture was available in the Linux audit; the orb image is committed artwork, not a screenshot.',
      links: [
        { label: 'Full project README', href: 'docs/project-readmes/Repository-name-Jarvis-AI-Assistant/README.md' },
        { label: 'GitHub repository', href: 'https://github.com/anuraag55-git/Repository-name-Jarvis-AI-Assistant', external: true }
      ]
    },
    houseai: {
      eyebrow: '04 / applied ML',
      title: 'HouseAI — Explainable Price Prediction',
      description: 'XGBoost regression with a Streamlit prediction interface and SHAP explanations. Training and a real prediction were executed during the audit.',
      stack: ['Python', 'XGBoost', 'Streamlit', 'SHAP', 'Pandas'],
      features: [
        'XGBoost regression with one-hot feature preparation.',
        'Streamlit property inputs, price estimate and SHAP waterfall.',
        'Feature-importance chart from the trained model.',
        'Training smoke test: Model Score 0.5090190172195435 (held-out R², run-dependent).'
      ],
      images: [
        { src: 'assets/evidence-houseai-prediction.jpg', alt: 'Actual HouseAI Streamlit prediction and SHAP explanation', label: 'Prediction + SHAP', caption: 'Actual Streamlit capture · 26 Dec 2026 · illustrative prediction.' },
        { src: 'assets/evidence-houseai-full.jpg', alt: 'Full actual HouseAI Streamlit capture including feature importance', label: 'Full capture', caption: 'Full actual Streamlit capture, including feature importance.' },
        { src: 'assets/project-houseai-banner.jpg', alt: 'HouseAI decorative mountain and regression artwork', label: 'Concept artwork', caption: 'Original decorative artwork — not an application screenshot.' }
      ],
      note: 'The displayed prediction is illustrative, not a guaranteed valuation. Dataset provenance and licence are undocumented; the training split is not seeded.',
      links: [
        { label: 'Full project README', href: 'docs/project-readmes/house-price-ml/README.md' },
        { label: 'GitHub repository', href: 'https://github.com/anuraag55-git/house-price-ml', external: true },
        { label: 'Full capture', href: 'assets/evidence-houseai-full.jpg', external: true }
      ]
    },
    marketing: {
      eyebrow: '05 / analytics',
      title: 'Marketing Campaign Performance',
      description: 'An interactive Power BI report exploring campaign spend, revenue, ROI, engagement, conversion funnels, audience segments and regional performance.',
      stack: ['Power BI', 'Power Query', 'DAX'],
      features: [
        'Three report pages: Campaign Overview, Platform & Funnel, and Audience & Region.',
        'KPI cards, platform and conversion-funnel comparisons, and audience/region views.',
        'PBIX report and genuine PNG exports included in the repository.'
      ],
      images: [
        { src: 'assets/evidence-marketing-overview.jpg', alt: 'Actual Power BI campaign overview dashboard', label: 'Overview', caption: 'Actual Power BI report export.' },
        { src: 'assets/evidence-marketing-funnel.jpg', alt: 'Actual Power BI platform and conversion funnel dashboard', label: 'Platform & funnel', caption: 'Actual Power BI report export.' },
        { src: 'assets/evidence-marketing-audience.jpg', alt: 'Actual Power BI audience and regional dashboard', label: 'Audience & region', caption: 'Actual Power BI report export.' },
        { src: 'assets/project-marketing-banner.jpg', alt: 'Campaign analytics decorative holographic dashboard artwork', label: 'Concept artwork', caption: 'Original decorative artwork — not an application screenshot.' }
      ],
      note: 'Power BI Desktop interactive refresh and filtering were not tested in Linux. The captured Audience & Region view shows map visuals disabled by report security settings.',
      links: [
        { label: 'Full project README', href: 'docs/project-readmes/marketing-campaign-performance-powerbi/README.md' },
        { label: 'GitHub repository', href: 'https://github.com/anuraag55-git/marketing-campaign-performance-powerbi', external: true }
      ]
    },
    neurobeats: {
      eyebrow: '06 / programmatic MIDI',
      title: 'NeuroBeats — Programmatic MIDI',
      description: 'A Flask prototype that generates a downloadable 100-note MIDI sequence from local notes using Music21.',
      stack: ['Python', 'Flask', 'Music21', 'NumPy'],
      features: [
        'Flask browser form and POST /generate route.',
        'Local note list with NumPy random selection and a fallback note list.',
        'Music21 MIDI download; the saved example contains 100 note-on events.',
        'Current route does not run LSTM inference or parse the uploaded file.'
      ],
      images: [
        { src: 'assets/evidence-neurobeats-ui.jpg', alt: 'Actual NeuroBeats Flask interface', label: 'Flask interface', caption: 'Actual Flask interface capture · 26 Dec 2026.' },
        { src: 'assets/project-neurobeats-banner.jpg', alt: 'NeuroBeats decorative musical waveform artwork', label: 'Concept artwork', caption: 'Original decorative artwork — not an application screenshot.' }
      ],
      note: 'The generated example is local-note MIDI, not LSTM output. Flask debug mode is intended for local development only.',
      links: [
        { label: 'Full project README', href: 'docs/project-readmes/neuro-beats/README.md' },
        { label: 'Generation metadata', href: 'docs/project-readmes/neuro-beats/assets/example-generation.json' },
        { label: 'GitHub repository', href: 'https://github.com/anuraag55-git/neuro-beats', external: true }
      ]
    }
  };

  const fallbackActivityDays = [
    { date: '2026-02-22', contributionCount: 2 },
    { date: '2026-05-02', contributionCount: 3 },
    { date: '2026-08-15', contributionCount: 2 },
    { date: '2026-08-29', contributionCount: 5 },
    { date: '2026-09-08', contributionCount: 2 },
    { date: '2026-12-17', contributionCount: 31 },
    { date: '2026-12-26', contributionCount: 37 }
  ];

  const prefersReducedMotion = () => window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function init() {
    document.documentElement.classList.add('js');
    initNavigation();
    initTechnologyExplorer();
    initProjects();
    initActivity();
  }

  function initNavigation() {
    const links = Array.from(document.querySelectorAll('.section-nav a'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!links.length || !sections.length) return;
    const setActive = (id) => {
      links.forEach((link) => {
        if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const update = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.3, 220);
      let current = sections[0];
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) current = section;
      });
      const navigationTarget = current.id === 'media-audit' ? 'evidence' : current.id === 'ember' ? 'activity' : current.id;
      setActive(navigationTarget);
    };
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    links.forEach((link) => link.addEventListener('click', () => setActive(link.hash.slice(1))));
    update();
  }

  function initTechnologyExplorer() {
    const tabs = Array.from(document.querySelectorAll('.category-tab'));
    const list = document.getElementById('technology-list');
    const panel = document.getElementById('stack-panel');
    const explorer = document.getElementById('stack-explorer');
    if (!tabs.length || !list || !panel || !explorer) return;
    explorer.hidden = false;
    const name = document.getElementById('technology-name');
    const description = document.getElementById('technology-description');
    const projectsLabel = document.getElementById('technology-projects');
    const badge = document.getElementById('technology-badge');
    const categoryTitle = document.getElementById('stack-category-title');
    const categoryKicker = document.getElementById('stack-category-kicker');
    const categoryDescription = document.getElementById('stack-category-description');
    const count = document.getElementById('stack-count');
    let activeCategory = technologyCategories[0];
    let activeTechnology = null;

    const selectTechnology = (technology) => {
      activeTechnology = technology;
      Array.from(list.children).forEach((button, index) => {
        button.setAttribute('aria-pressed', String(activeCategory.technologies[index] === technology));
      });
      name.textContent = technology.name;
      description.textContent = technology.description;
      projectsLabel.textContent = technology.projects;
      badge.textContent = technology.badge;
      badge.classList.toggle('is-listed', Boolean(technology.listed));
    };

    const renderCategory = (category) => {
      if (!category) return;
      activeCategory = category;
      activeTechnology = category.technologies[0];
      tabs.forEach((tab) => {
        const selected = tab.dataset.category === category.id;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', `tab-${category.id}`);
      categoryTitle.textContent = category.title;
      categoryKicker.textContent = category.kicker;
      categoryDescription.textContent = category.description;
      count.textContent = `${category.technologies.length} ${category.technologies.length === 1 ? 'technology' : 'technologies'}`;
      list.replaceChildren();
      category.technologies.forEach((technology) => {
        const button = element('button', 'tech-chip', technology.name);
        button.type = 'button';
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', () => selectTechnology(technology));
        list.append(button);
      });
      selectTechnology(activeTechnology);
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => renderCategory(technologyCategories.find((category) => category.id === tab.dataset.category)));
      tab.addEventListener('keydown', (event) => {
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        const nextTab = tabs[nextIndex];
        renderCategory(technologyCategories.find((category) => category.id === nextTab.dataset.category));
        nextTab.focus();
      });
    });
    renderCategory(activeCategory);
  }

  function initProjects() {
    const dialog = document.getElementById('project-dialog');
    const content = document.getElementById('dialog-content');
    const closeButton = document.getElementById('dialog-close');
    if (!dialog || !content || !closeButton) return;
    let activeTrigger = null;

    const handleClosed = () => {
      document.body.classList.remove('modal-open');
      dialog.setAttribute('aria-label', 'Project details');
      dialog.removeAttribute('aria-labelledby');
      if (activeTrigger && activeTrigger.isConnected) activeTrigger.focus();
      activeTrigger = null;
    };
    const closeDialog = () => {
      if (typeof dialog.close === 'function') dialog.close();
      else {
        dialog.removeAttribute('open');
        handleClosed();
      }
    };
    const showImage = (index, images, mainImage, mainLink, caption, thumbnails) => {
      const image = images[index];
      mainImage.src = image.src;
      mainImage.alt = image.alt;
      mainLink.href = image.src;
      caption.textContent = image.caption;
      thumbnails.querySelectorAll('.gallery-thumbnail').forEach((button, buttonIndex) => {
        const selected = buttonIndex === index;
        button.classList.toggle('is-active', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    };
    const renderProject = (project) => {
      content.replaceChildren();
      const eyebrow = element('p', 'eyebrow dialog-eyebrow', project.eyebrow);
      const title = element('h2', 'dialog-title', project.title);
      title.id = 'dialog-title';
      const description = element('p', 'dialog-description', project.description);
      const stack = element('ul', 'detail-stack');
      project.stack.forEach((item) => stack.append(element('li', '', item)));
      const featuresTitle = element('h3', 'dialog-section-title', 'Key features & implementation');
      const features = element('ul', 'feature-list');
      project.features.forEach((feature) => features.append(element('li', '', feature)));
      const galleryTitle = element('h3', 'dialog-section-title', 'Visual evidence');
      const gallery = element('div', 'project-gallery');
      const images = project.images;
      const mainLink = element('a', 'dialog-main-image');
      mainLink.href = images[0].src;
      mainLink.target = '_blank';
      mainLink.rel = 'noopener noreferrer';
      mainLink.setAttribute('aria-label', 'Open full-size visual evidence in a new tab');
      const mainImage = element('img');
      mainImage.src = images[0].src;
      mainImage.alt = images[0].alt;
      mainImage.decoding = 'async';
      mainLink.append(mainImage);
      const caption = element('p', 'gallery-caption', images[0].caption);
      gallery.append(mainLink, caption);
      const thumbnails = element('div', 'gallery-thumbnails');
      if (images.length > 1) {
        images.forEach((image, index) => {
          const button = element('button', 'gallery-thumbnail');
          button.type = 'button';
          button.setAttribute('aria-label', `Show ${image.label}`);
          button.setAttribute('aria-pressed', String(index === 0));
          if (index === 0) button.classList.add('is-active');
          const thumbnail = element('img');
          thumbnail.src = image.src;
          thumbnail.alt = '';
          thumbnail.loading = 'lazy';
          button.append(thumbnail, element('span', '', image.label));
          button.addEventListener('click', () => showImage(index, images, mainImage, mainLink, caption, thumbnails));
          thumbnails.append(button);
        });
        gallery.append(thumbnails);
      }
      const note = element('p', 'dialog-note', project.note);
      const links = element('div', 'dialog-links');
      project.links.forEach((linkData) => {
        const link = element('a', 'text-link', linkData.label);
        link.href = linkData.href;
        if (linkData.external) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          const arrow = element('span', '', '↗');
          arrow.setAttribute('aria-hidden', 'true');
          link.append(arrow);
        }
        links.append(link);
      });
      content.append(eyebrow, title, description, stack, featuresTitle, features, galleryTitle, gallery, note, links);
    };
    const openProject = (key, trigger) => {
      const project = projects[key];
      if (!project) return;
      activeTrigger = trigger || null;
      renderProject(project);
      dialog.setAttribute('aria-labelledby', 'dialog-title');
      dialog.removeAttribute('aria-label');
      document.body.classList.add('modal-open');
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else dialog.setAttribute('open', '');
    };

    closeButton.addEventListener('click', closeDialog);
    dialog.addEventListener('close', handleClosed);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    document.querySelectorAll('[data-project-open]').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        openProject(link.dataset.projectOpen, link);
      });
    });
  }

  function initActivity() {
    const list = document.getElementById('activity-list');
    const timestamp = document.getElementById('snapshot-timestamp');
    const filters = Array.from(document.querySelectorAll('.filter-button'));
    const filterGroup = document.querySelector('.filter-group');
    if (!list || !filters.length) return;
    if (filterGroup) filterGroup.hidden = false;

    const fallbackMetrics = {
      total_contributions: 82,
      active_days: 7,
      best_day: { contributionCount: 37 },
      public_repository_count: 6,
      all_time_default_branch_commits: 103
    };
    let days = fallbackActivityDays;
    let currentData = fallbackMetrics;
    let currentFilter = 'active';
    let snapshotReady = false;
    let snapshotFailed = false;
    let metricsInView = false;
    let animationStarted = false;
    let animationGeneration = 0;
    const metrics = Array.from(document.querySelectorAll('.metric-value'));
    const formatDate = (date) => new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

    const renderList = () => {
      let visibleDays;
      if (currentFilter === 'best') visibleDays = days.length ? [days.reduce((best, day) => day.contributionCount > best.contributionCount ? day : best)] : [];
      else visibleDays = days.filter((day) => day.contributionCount > 0).sort((a, b) => a.date.localeCompare(b.date));
      const unorderedList = element('ul');
      visibleDays.forEach((day) => {
        const item = element('li');
        const time = element('time', '', formatDate(day.date));
        time.dateTime = day.date;
        item.append(time, element('span', '', `${day.contributionCount} ${day.contributionCount === 1 ? 'contribution' : 'contributions'}`));
        unorderedList.append(item);
      });
      list.replaceChildren(unorderedList);
    };

    const setFinalMetrics = (data) => {
      // Invalidate any running frames before publishing newly fetched values.
      animationGeneration += 1;
      const values = [data.total_contributions, data.active_days, data.best_day && data.best_day.contributionCount, data.public_repository_count, data.all_time_default_branch_commits];
      metrics.forEach((metric, index) => {
        const value = values[index];
        if (!Number.isFinite(value)) return;
        metric.dataset.count = String(value);
        metric.textContent = String(value);
      });
    };

    const animateMetrics = () => {
      if (animationStarted || !metricsInView || !snapshotReady || snapshotFailed) return;
      animationStarted = true;
      if (prefersReducedMotion()) {
        setFinalMetrics(currentData);
        return;
      }
      const generation = ++animationGeneration;
      metrics.forEach((metric, index) => {
        const target = Number(metric.dataset.count);
        if (!Number.isFinite(target)) return;
        const duration = 620 + index * 70;
        const start = performance.now();
        metric.textContent = '0';
        const frame = (now) => {
          if (generation !== animationGeneration) return;
          if (prefersReducedMotion()) {
            setFinalMetrics(currentData);
            return;
          }
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          metric.textContent = String(Math.round(target * eased));
          if (progress < 1) window.requestAnimationFrame(frame);
          else metric.textContent = String(target);
        };
        window.requestAnimationFrame(frame);
      });
    };

    filters.forEach((button) => button.addEventListener('click', () => {
      currentFilter = button.dataset.filter;
      filters.forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle('is-active', selected);
        filter.setAttribute('aria-pressed', String(selected));
      });
      renderList();
    }));
    renderList();
    setFinalMetrics(currentData);

    const metricGrid = document.querySelector('.metric-grid');
    if (metricGrid && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          metricsInView = true;
          animateMetrics();
          observer.disconnect();
        }
      }, { threshold: 0.25 });
      observer.observe(metricGrid);
    } else {
      metricsInView = true;
    }

    if ('fetch' in window) {
      fetch('data/contribution-snapshot.json', { cache: 'no-store' })
        .then((response) => {
          if (!response.ok) throw new Error(`Snapshot request failed: ${response.status}`);
          return response.json();
        })
        .then((data) => {
          if (!data || typeof data !== 'object') throw new Error('Snapshot data is not an object');
          const validDays = Array.isArray(data.days) ? data.days.filter((day) => day && /^\d{4}-\d{2}-\d{2}$/.test(day.date) && Number.isFinite(day.contributionCount) && day.contributionCount >= 0 && !Number.isNaN(new Date(`${day.date}T00:00:00Z`).getTime())) : [];
          if (validDays.length) days = validDays;
          currentData = data;
          setFinalMetrics(data);
          if (timestamp && data.generated_at) {
            const generated = new Date(data.generated_at);
            if (!Number.isNaN(generated.getTime())) {
              const date = generated.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
              const time = generated.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
              timestamp.textContent = `Generated ${date} · ${time} UTC`;
            }
          }
          renderList();
        })
        .catch(() => {
          snapshotFailed = true;
          setFinalMetrics(currentData);
          if (timestamp) timestamp.textContent = 'Dated summary · snapshot JSON unavailable; showing checked-in fallback';
        })
        .finally(() => {
          snapshotReady = true;
          animateMetrics();
        });
    } else {
      snapshotReady = true;
      animateMetrics();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
