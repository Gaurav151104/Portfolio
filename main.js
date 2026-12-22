(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function add(parent, tag, content, className) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (content) item.textContent = content;
    parent.append(item);
    return item;
  }
  function link(parent, label, url, className) {
    const a = add(parent, 'a', label, className);
    a.href = url;
    if (url.startsWith('https://')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  document.title = [profile.name, profile.role + ' ' + profile.roleAccent].join(' • ');
  $$('[data-name]').forEach(el => el.textContent = profile.name);
  $('.brand').setAttribute('aria-label', profile.name + ', home');
  $('.intro span').textContent = profile.name.split(' ')[0];
  $('#year').textContent = new Date().getFullYear();
  $('.role').textContent = profile.role + ' ';
  add($('.role'), 'em', profile.roleAccent);
  const startAtHome = !location.hash || location.hash === '#home';
  if (startAtHome && !motion.matches && window.scrollY < 10) {
    document.body.classList.add('opening');
    const finish = () => document.body.classList.remove('opening');
    window.setTimeout(finish, 2400);
    window.addEventListener('pointerdown', finish, {once: true});
    window.addEventListener('keydown', finish, {once: true});
    window.addEventListener('scroll', finish, {once: true});
  }

  const about = $('#bio');
  profile.bio.forEach(para => add(about, 'p', para));
  const credentials = add(about, 'div', '', 'credentials');
  profile.highlights.forEach(([type, title, text]) => {
    const line = add(credentials, 'div');
    add(line, 'h3', type);
    add(line, 'p', title);
    add(line, 'span', text);
  });
  profile.presentations.forEach(({conference, details, title}) => {
    const entry = add($('#papers'), 'article');
    const venue = add(entry, 'p');
    add(venue, 'strong', conference);
    add(venue, 'span', details);
    add(entry, 'h4', title);
  });
  profile.skills.forEach(skills => {
    const row = add($('#skills'), 'div', '', 'skill-row');
    const group = add(row, 'ul');
    skills.forEach(skill => add(group, 'li', skill));
    for (let i = 0; i < 3; i++) {
      const copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      row.append(copy);
    }
  });
  function skillsPaused(value) {
    $('#skills').classList.toggle('still', value);
    $('#motion').classList.toggle('paused', value);
    $('#motion').title = value ? 'Play skills animation' : 'Pause skills animation';
    $('#motion').setAttribute('aria-label', $('#motion').title);
  }
  skillsPaused(motion.matches);
  motion.addEventListener('change', () => skillsPaused(motion.matches));
  $('#motion').onclick = () => skillsPaused(!$('#skills').classList.contains('still'));

  profile.services.forEach(([title, description], i) => {
    const detail = add($('#services-list'), 'details');
    detail.setAttribute('name', 'services');
    const head = add(detail, 'summary');
    add(head, 'span', String(i + 1).padStart(2, '0'), 'num');
    add(head, 'span', title);
    add(head, 'span', '', 'plus').setAttribute('aria-hidden', 'true');
    add(detail, 'p', description);
  });

  const dialog = $('#detail');
  function art(parent, project) {
    const box = add(parent, 'div', '', 'art');
    const img = add(box, 'img');
    img.src = project.image || './assets/projects.webp';
    img.alt = project.alt;
    img.loading = 'lazy';
    if (project.image) {
      box.classList.add('screenshot');
    } else {
      img.classList.add('strip');
      img.style.setProperty('--panel', project.panel);
    }
  }
  function heading(parent, project, id) {
    add(parent, 'p', project.category + '  /  ' + project.year, 'eyebrow');
    const title = add(parent, 'h3', project.name);
    if (id) title.id = id;
    add(title, 'em', project.accent);
  }
  function projectLink(parent, project, style) {
    if (!project.url) return;
    const label = project.url.startsWith('https://github.com/') ? 'View on GitHub' : 'Open project';
    link(parent, label, project.url, style).setAttribute('aria-label', label + ' — ' + project.name + ' ' + project.accent);
  }
  function openProject(p) {
    const body = $('#detail-content');
    body.replaceChildren();
    art(body, p);
    const desc = add(body, 'div', '', 'story');
    heading(desc, p, 'detail-title');
    p.story.forEach(para => add(desc, 'p', para, 'text'));
    add(desc, 'p', p.stack.join('   ·   '), 'stack');
    projectLink(desc, p, 'primary');
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  profile.projects.forEach(project => {
    const article = add($('#project-list'), 'article', '', 'project reveal');
    const cover = add(article, 'button', '', 'cover');
    cover.setAttribute('aria-label', 'Read about ' + project.name);
    art(cover, project);
    const desc = add(article, 'div', '', 'project-copy');
    heading(desc, project);
    add(desc, 'p', project.summary, 'text');
    const actions = add(desc, 'div', '', 'project-actions');
    const button = add(actions, 'button', 'View project', 'secondary');
    projectLink(actions, project, 'source-link');
    button.setAttribute('aria-label', 'View project ' + project.name + ' ' + project.accent);
    cover.onclick = button.onclick = () => openProject(project);
  });
  $('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });

  function contact(label, value, url) {
    const row = add($('#contact-list'), 'div');
    add(row, 'h3', label);
    return url ? link(row, value, url) : add(row, 'p', value);
  }
  const email = contact('Email', profile.email, 'mailto:' + profile.email);
  contact('Based in', profile.location);
  const elsewhere = contact('Elsewhere');
  link(elsewhere, 'GitHub', profile.github);
  link(elsewhere, 'LinkedIn', profile.linkedin);
  link($('#actions'), 'Send an email', email.href, 'primary');
  const copy = add($('#actions'), 'button', 'Copy email', 'secondary');
  copy.setAttribute('aria-live', 'polite');
  let timer;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      copy.textContent = 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = document.execCommand('copy') ? 'Email copied' : 'Email selected';
    }
    clearTimeout(timer);
    timer = setTimeout(() => copy.textContent = 'Copy email', 2300);
  };

  const menu = $('.menu'), nav = $('#nav');
  function setOpen(value) {
    menu.setAttribute('aria-expanded', value);
    $('body').classList.toggle('menu-open', value);
    $('.menu span').textContent = value ? 'Close' : 'Menu';
  }
  menu.onclick = () => setOpen(menu.getAttribute('aria-expanded') !== 'true');
  nav.addEventListener('click', () => setOpen(false));
  $('.brand').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setOpen(false);
      menu.focus();
    }
  });
  $('#header').addEventListener('focusout', ev => {
    if (ev.relatedTarget && !$('#header').contains(ev.relatedTarget)) setOpen(false);
  });
  const header = $('#header'), progress = $('.progress');
  const links = $$('#nav a'), sections = $$('main > section');
  let active, pending = false;
  function update() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 24);
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, y / Math.max(1, max))) + ')';
    let current = sections.filter(section => section.getBoundingClientRect().top < innerHeight * 0.4).pop();
    if (y >= max - 4) current = sections.at(-1);
    if (current && current.id !== active) {
      active = current.id;
      links.forEach(a => {
        if (a.hash === '#' + active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    pending = false;
  }
  function refresh() {
    if (!pending) requestAnimationFrame(update);
    pending = true;
  }
  window.addEventListener('scroll', refresh, {passive: true});
  window.addEventListener('resize', () => {
    if (innerWidth > 800) setOpen(false);
    refresh();
  });
  update();

  if ('IntersectionObserver' in window && !motion.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.remove('waiting');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -4% 0px'});
    $$('.reveal').forEach(el => {
      el.classList.add('waiting');
      observer.observe(el);
    });
  }
})();
