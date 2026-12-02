/**
 * DWEL® Arxitektura veb-sayti interaktiv funksiyalari
 * Modallar, video pleyer, loyiha tafsilotlari, yon panel, saralash, bildirishnomalar va mobil navigatsiyani boshqaradi
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Loyihalar ma'lumotlar bazasi
  const projectData = {
    'village-pt': {
      title: 'Village Pt',
      category: 'DAM OLISH',
      location: 'Aspen, Kolorado (AQSH)',
      year: '2024',
      image: 'images/village_pt.png',
      desc: "Aspenning baland tog'li qarag'ay o'rmonlari bag'rida joylashgan Village Pt loyihasi qora rux qoplamaning qat'iy geometriyasi hamda kedr yog'ochidan ishlangan iliq ichki makon uyg'unligini namoyon etadi. Konsol shaklidagi konstruksiya mavsumiy qor yog'inlariga moslashgan bo'lib, nol energiya sarfi standartiga to'liq javob beradi.",
      area: '480 m²',
      architect: 'Elena Rostova',
      materials: "Kuygan kedr yog'ochi, Qora rux, Uch qavatli shisha",
      status: 'Yakunlangan'
    },
    'franklin': {
      title: 'Franklin',
      category: "SOHIL BO'YI",
      location: 'Mayami, Florida (AQSH)',
      year: '2024',
      image: 'images/franklin.png',
      desc: "Franklin — dengiz shabadasi va tabiiy quyosh nuridan unumli foydalanishga mo'ljallangan sohil bo'yi qarorgohi. Loyiha muallaq beton pavilyonlar, dengiz iqlimiga chidamli tik yog'ochidan yasalgan quyoshpanalar hamda ko'rfaz suvlari bilan uyg'unlashib ketuvchi cheksiz hovuzni o'z ichiga oladi.",
      area: '620 m²',
      architect: 'Markus Lindxolm',
      materials: "Quyilgan beton, Dengiz tik yog'ochi, Tiniq shisha",
      status: 'Yakunlangan'
    },
    'henderson': {
      title: 'Henderson',
      category: 'TURAR-JOY',
      location: 'Ostin, Texas (AQSH)',
      year: '2023',
      image: 'images/henderson.png',
      desc: "Keng suzish havzasi va obodonlashtirilgan ichki hovlilar atrofida tashkil etilgan oq ohaktoshli modernistik villa. Henderson ochiq mehmonxona hududlari bilan cho'l o'simliklari soyasida joylashgan sokin oilaviy dam olish xonalarini mukammal muvozanatda birlashtiradi.",
      area: '540 m²',
      architect: 'Sofiya Chen',
      materials: "Oq ohaktosh, Travertin, Po'lat",
      status: 'Yakunlangan'
    },
    'hazelwood': {
      title: 'Hazelwood',
      category: 'TURAR-JOY',
      location: 'Melburn, Avstraliya',
      year: '2023',
      image: 'images/hazelwood.png',
      desc: "Bir asrlik evkalipt daraxti soyasi ostida barpo etilgan Hazelwood uyi maxfiylikni ta'minlash uchun vertikal yog'och panjaralardan foydalanadi. Shu bilan birga, bu yechim ichki beton yashash xonalarini iliq va yumshoq tarqoq kunduzgi yorug'lik bilan boyitadi.",
      area: '390 m²',
      architect: 'Elena Rostova',
      materials: "Qoraytirilgan temir daraxt yog'ochi, Silliq beton",
      status: 'Yakunlangan'
    },
    'martin-st': {
      title: 'Martin St',
      category: 'DAM OLISH',
      location: 'Palm-Springs, Kaliforniya (AQSH)',
      year: '2023',
      image: 'images/martin_st.png',
      desc: "Qadimiy agava o'simliklari orasidagi toshloq cho'l hududida qurilgan Martin St o'rta asr cho'l modernizmi an'analarini davom ettiradi. Keng tom ayvonlari tushki jaziramadan himoya qiladi, jez akustik shiftlar esa shom chog'idagi mayin nurni aks ettiradi.",
      area: '430 m²',
      architect: 'Lukas Meyer',
      materials: "Zichlangan tuproq, Cho'l toshi, Silliqlangan jez",
      status: 'Yakunlangan'
    },
    'concord': {
      title: 'Concord',
      category: "SOHIL BO'YI",
      location: "Komo ko'li, Italiya",
      year: '2022',
      image: 'images/concord.png',
      desc: "Komo ko'lining go'zal yonbag'rida joylashgan Concord tarixiy tosh terassalarni po'lat karkasli minimalist shisha hajmlar bilan uyg'unlashtiradi. Majmuada qoya chetidagi hovuz va qayiqlar uchun maxsus yopiq pristan mavjud.",
      area: '510 m²',
      architect: 'Matteo Bellini',
      materials: "Lombardiya graniti, Korten po'lati, Eman yog'ochi",
      status: 'Yakunlangan'
    },
    'houston-st': {
      title: 'Houston St',
      category: 'TURAR-JOY',
      location: 'Santa-Barbara, Kaliforniya (AQSH)',
      year: '2022',
      image: 'images/houston_st.png',
      desc: "Quyosh nuriga to'yingan sohil bo'yi maskani o'ziga xos firuza rangli kirish portali, tiniq gorizontal tom chiziqlari va ichki hamda tashqi yashash makonlari o'rtasidagi chegarani yo'qotuvchi uzluksiz terratso pollari bilan ajralib turadi.",
      area: '380 m²',
      architect: 'Sofiya Chen',
      materials: "Dekorativ suvoq, Keramik kafel, Terratso",
      status: 'Yakunlangan'
    },
    'hillsboro': {
      title: 'Hillsboro',
      category: 'DAM OLISH',
      location: 'Portlend, Oregon (AQSH)',
      year: '2022',
      image: 'images/hillsboro.png',
      desc: "Uzumzorlar manzarasiga qaragan yam-yashil tepalik ustida qad rostlagan Hillsboro to'q rangli gorizontal qoplamali o'zaro kesishuvchi kubsimon hajmlardan iborat bo'lib, ufqning uzluksiz panoramik ko'rinishini ramkaga soladi.",
      area: '460 m²',
      architect: 'Markus Lindxolm',
      materials: "Kuygan qarag'ay, Qora alyuminiy, Duglas archasi",
      status: 'Yakunlangan'
    },
    'willow-ave': {
      title: 'Willow Ave',
      category: 'TURAR-JOY',
      location: 'Sietl, Vashington (AQSH)',
      year: '2021',
      image: 'images/willow_ave.png',
      desc: "Modulli oq kompozit panellar va chuqur geometrik tutashuvlar ustidagi me'moriy izlanish. Willow Ave shahar muhitida akustik sokinlikni saqlagan holda shimoliy tomondan tushadigan yumshoq tabiiy yorug'likdan maksimal darajada foydalanadi.",
      area: '320 m²',
      architect: 'Elena Rostova',
      materials: "Arxitektura ruxi, Kompozit panellar, Yong'oq yog'ochi",
      status: 'Yakunlangan'
    },
    'brentwood': {
      title: 'Brentwood',
      category: 'DAM OLISH',
      location: 'Britaniya Kolumbiyasi, Kanada',
      year: '2021',
      image: 'images/brentwood.png',
      desc: "Tinch okeani shimoli-g'arbiy tumanlari bag'ridagi ko'p qavatli massiv yog'och qarorgoh. Yopiq ayvonlardagi keng shisha to'siqlar doimiy yashil o'rmonlar va tog' cho'qqilarining himoyalangan panoramik manzarasini taqdim etadi.",
      area: '590 m²',
      architect: 'Lukas Meyer',
      materials: "Yelimlangan yog'och, Tog' slanesi, Shisha",
      status: 'Yakunlangan'
    }
  };

  // 2. Footer qo'shimcha modal kontentlari
  const footerModalContents = {
    'password': {
      badge: 'MAXFIY ARXIV',
      title: "Mijozlar uchun himoyalangan bo'lim",
      html: `
        <p>Ushbu bo'limda DWEL® studiyasining buyurtmachilari uchun mo'ljallangan ishchi chizmalar, muhandislik hujjatlari va shaxsiy loyiha arxivlari saqlanadi.</p>
        <form class="password-demo-form" id="password-demo-form">
          <input type="password" id="archive-password-input" placeholder="Kirish parolini kiriting..." required aria-label="Kirish paroli">
          <button type="submit" class="primary-btn">KIRISH</button>
        </form>
      `
    },
    '404': {
      badge: 'XATOLIK KODI',
      title: 'Sahifa topilmadi',
      html: `
        <div class="error-code-display">404</div>
        <p>Siz qidirayotgan sahifa ko'chirilgan, o'chirilgan yoki manzili noto'g'ri kiritilgan bo'lishi mumkin.</p>
        <div>
          <button type="button" class="primary-btn" id="return-projects-btn">LOYIHALARGA QAYTISH</button>
        </div>
      `
    },
    'licenses': {
      badge: 'HUQUQIY MA\'LUMOT',
      title: 'Litsenziyalar va mualliflik huquqi',
      html: `
        <p>Ushbu portfolio veb-saytida foydalanilgan barcha vizual va grafik materiallar tegishli litsenziyalar asosida taqdim etilgan:</p>
        <ul class="footer-modal-list">
          <li><strong>Arxitektura tasvirlari</strong>DWEL® Studio tomonidan tayyorlangan mualliflik vizualizatsiyalari (barcha huquqlar himoyalangan).</li>
          <li><strong>Tipografiya (Poppins)</strong>Google Fonts tomonidan SIL Open Font License (OFL) asosida taqdim etilgan.</li>
          <li><strong>Interfeys ikonkalar</strong>Ochiq manbali minimalistik SVG grafik elementlari.</li>
        </ul>
      `
    },
    'changelog': {
      badge: 'VERSIYA TARIXI',
      title: "O'zgarishlar tarixi",
      html: `
        <ul class="footer-modal-list">
          <li><strong>v2.1 — O'zbek tilidagi to'liq lokalizatsiya (2025)</strong>Barcha interfeys elementlari, loyiha tavsiflari, uslub qo'llanmasi va interaktiv modallar o'zbek tiliga o'tkazildi. Ichki so'rov formasi va bildirishnomalar tizimi qo'shildi.</li>
          <li><strong>v2.0 — Loyihalar arxivi va filtrlash</strong>10 ta tanlangan arxitektura loyihasi, toifa bo'yicha tezkor saralash va Figma dizayn tokenlari modali joriy etildi.</li>
          <li><strong>v1.0 — Dastlabki nashr</strong>DWEL® Studio rasmiy portfolio sayti va video taqdimot bo'limi ishga tushirildi.</li>
        </ul>
      `
    }
  };

  // 3. DOM elementlari
  const header = document.getElementById('header');
  const brandLogo = document.getElementById('brand-logo');
  const navProjects = document.getElementById('nav-projects');
  const projectCards = document.querySelectorAll('.project-card');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Loyiha modali elementlari
  const projectModal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-project-img');
  const modalBadge = document.getElementById('modal-badge');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalLocation = document.getElementById('modal-location');
  const modalDesc = document.getElementById('modal-desc');
  const modalArea = document.getElementById('modal-area');
  const modalArchitect = document.getElementById('modal-architect');
  const modalMaterials = document.getElementById('modal-materials');
  const modalStatus = document.getElementById('modal-status');
  const inquireBtn = document.getElementById('inquire-btn');
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryCancelBtn = document.getElementById('inquiry-cancel-btn');
  const inquiryProjectNote = document.getElementById('inquiry-project-note');

  // Video modali elementlari
  const playVideoBtn = document.getElementById('play-video-btn');
  const videoModal = document.getElementById('video-modal');
  const videoCloseBtn = document.getElementById('video-close-btn');
  const archVideo = document.getElementById('architecture-video');

  // Ma'lumot yon paneli elementlari
  const openInfoBtn = document.getElementById('open-info-btn');
  const infoDrawer = document.getElementById('info-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerBackdrop = document.getElementById('drawer-backdrop');

  // Uslub qo'llanmasi modali elementlari
  const linkStyleguide = document.getElementById('link-styleguide');
  const styleguideModal = document.getElementById('styleguide-modal');
  const styleguideCloseBtn = document.getElementById('styleguide-close-btn');

  // Footer qo'shimcha ma'lumot modali elementlari
  const footerModalTriggers = document.querySelectorAll('[data-footer-modal]');
  const footerInfoModal = document.getElementById('footer-info-modal');
  const footerModalCloseBtn = document.getElementById('footer-modal-close-btn');
  const footerModalBadge = document.getElementById('footer-modal-badge');
  const footerModalTitle = document.getElementById('footer-modal-title');
  const footerModalBody = document.getElementById('footer-modal-body');

  // Mobil menyu elementlari
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Toast bildirishnoma elementlari
  const toastEl = document.getElementById('toast-notification');
  const toastMessageEl = document.getElementById('toast-message');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = message;
    toastEl.setAttribute('aria-hidden', 'false');
    toastEl.classList.add('visible');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 4500);
  };

  const syncBodyScroll = () => {
    const anyOpen =
      projectModal.classList.contains('active') ||
      videoModal.classList.contains('active') ||
      infoDrawer.classList.contains('active') ||
      styleguideModal.classList.contains('active') ||
      footerInfoModal.classList.contains('active');
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  };

  const closeMobileMenu = () => {
    if (navMenu && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
  };

  // 4. Scroll paytida yopishqoq sarlavha (Sticky Header)
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Silliq o'tish va mobil menyuni yopish
  if (navProjects) {
    navProjects.addEventListener('click', closeMobileMenu);
  }
  if (brandLogo) {
    brandLogo.addEventListener('click', closeMobileMenu);
  }

  // 5. Loyiha tafsilotlari modali boshqaruvi
  const resetInquiryForm = () => {
    if (!inquiryForm || !inquireBtn) return;
    inquiryForm.reset();
    inquiryForm.hidden = true;
    inquireBtn.hidden = false;
  };

  const openProjectModal = (card) => {
    const id = card.getAttribute('data-id');
    const data = projectData[id];
    if (!data) return;

    modalImg.src = data.image;
    modalImg.alt = `${data.title} — DWEL arxitektura loyihasi`;
    modalBadge.textContent = data.category;
    modalYear.textContent = data.year;
    modalTitle.textContent = data.title;
    modalLocation.textContent = data.location;
    modalDesc.textContent = data.desc;
    modalArea.textContent = data.area;
    modalArchitect.textContent = data.architect;
    modalMaterials.textContent = data.materials;
    modalStatus.textContent = data.status;

    if (inquiryProjectNote) {
      inquiryProjectNote.textContent = `${data.title} loyihasi bo'yicha mutaxassislarimiz sizga 24 soat ichida javob beradi.`;
    }

    resetInquiryForm();
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  };

  projectCards.forEach(card => {
    card.addEventListener('click', () => openProjectModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card);
      }
    });
  });

  const closeProjectModal = () => {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    resetInquiryForm();
    syncBodyScroll();
  };

  modalCloseBtn.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // So'rov yuborish ichki formasi
  inquireBtn.addEventListener('click', () => {
    inquireBtn.hidden = true;
    inquiryForm.hidden = false;
    const nameInput = document.getElementById('inquiry-name');
    if (nameInput) nameInput.focus();
  });

  inquiryCancelBtn.addEventListener('click', () => {
    resetInquiryForm();
  });

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const projectName = modalTitle.textContent;
    closeProjectModal();
    showToast(`${projectName} loyihasi bo'yicha so'rovingiz qabul qilindi. Bosh arxitektorimiz 24 soat ichida siz bilan bog'lanadi.`);
  });

  // 6. Video modal boshqaruvi
  playVideoBtn.addEventListener('click', () => {
    videoModal.classList.add('active');
    videoModal.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
    archVideo.play().catch(() => {});
  });

  const closeVideoModal = () => {
    videoModal.classList.remove('active');
    videoModal.setAttribute('aria-hidden', 'true');
    archVideo.pause();
    syncBodyScroll();
  };

  videoCloseBtn.addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  // 7. Ma'lumot yon paneli (Info Drawer) boshqaruvi
  const openInfoDrawer = () => {
    infoDrawer.classList.add('active');
    infoDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.add('active');
    closeMobileMenu();
    syncBodyScroll();
  };

  const closeInfoDrawer = () => {
    infoDrawer.classList.remove('active');
    infoDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.remove('active');
    syncBodyScroll();
  };

  openInfoBtn.addEventListener('click', openInfoDrawer);
  drawerCloseBtn.addEventListener('click', closeInfoDrawer);
  drawerBackdrop.addEventListener('click', closeInfoDrawer);

  // 8. Uslub qo'llanmasi modali boshqaruvi
  const closeStyleguideModal = () => {
    styleguideModal.classList.remove('active');
    styleguideModal.setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  };

  if (linkStyleguide) {
    linkStyleguide.addEventListener('click', (e) => {
      e.preventDefault();
      styleguideModal.classList.add('active');
      styleguideModal.setAttribute('aria-hidden', 'false');
      syncBodyScroll();
    });
  }

  styleguideCloseBtn.addEventListener('click', closeStyleguideModal);
  styleguideModal.addEventListener('click', (e) => {
    if (e.target === styleguideModal) closeStyleguideModal();
  });

  // 9. Footer qo'shimcha ma'lumotlar modali boshqaruvi
  const closeFooterInfoModal = () => {
    footerInfoModal.classList.remove('active');
    footerInfoModal.setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  };

  const openFooterInfoModal = (key) => {
    const content = footerModalContents[key];
    if (!content) return;

    footerModalBadge.textContent = content.badge;
    footerModalTitle.textContent = content.title;
    footerModalBody.innerHTML = content.html;

    const passwordForm = document.getElementById('password-demo-form');
    if (passwordForm) {
      passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('archive-password-input');
        if (input && input.value.trim().length > 0) {
          closeFooterInfoModal();
          showToast("Kiritilgan parol tasdiqlanmadi. Mijoz kirishi uchun contact@dwel-studio.com manziliga murojaat qiling.");
        }
      });
    }

    const returnProjectsBtn = document.getElementById('return-projects-btn');
    if (returnProjectsBtn) {
      returnProjectsBtn.addEventListener('click', () => {
        closeFooterInfoModal();
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    footerInfoModal.classList.add('active');
    footerInfoModal.setAttribute('aria-hidden', 'false');
    syncBodyScroll();
  };

  footerModalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const key = trigger.getAttribute('data-footer-modal');
      openFooterInfoModal(key);
    });
  });

  footerModalCloseBtn.addEventListener('click', closeFooterInfoModal);
  footerInfoModal.addEventListener('click', (e) => {
    if (e.target === footerInfoModal) closeFooterInfoModal();
  });

  // 10. Loyihalarni toifa bo'yicha saralash tugmalari
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 11. Mobil menyu tugmasi
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Ekran o'lchami o'zgarganda mobil menyuni yopish
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  // 12. Barcha modallar uchun global Escape tugmasi tinglovchisi
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeVideoModal();
      closeInfoDrawer();
      closeStyleguideModal();
      closeFooterInfoModal();
      closeMobileMenu();
    }
  });
});
