 $(function () {

  /* ============================================================
     PRELOADER
  ============================================================ */
  let prog = 0;
  const progInterval = setInterval(function () {
    prog += Math.random() * 18;
    if (prog >= 100) { prog = 100; clearInterval(progInterval); }
    $('.loader-progress').css('width', prog + '%');
    if (prog < 30) $('.loader-text').text('Loading assets...');
    else if (prog < 60) $('.loader-text').text('Preparing content...');
    else if (prog < 90) $('.loader-text').text('Almost ready...');
    else $('.loader-text').text('Welcome to IronPeak!');
  }, 80);

  $(window).on('load', function () {
    setTimeout(function () {
      $('#preloader').fadeOut(600);
    }, 800);
  });

  /* ============================================================
     NAVBAR — SCROLL + ACTIVE LINK
  ============================================================ */
  $(window).on('scroll.navbar', function () {
    if ($(this).scrollTop() > 80) $('#navbar').addClass('scrolled');
    else $('#navbar').removeClass('scrolled');

    if ($(this).scrollTop() > 400) $('#back-to-top').addClass('show');
    else $('#back-to-top').removeClass('show');

    // Active nav link highlight
    $('section[id]').each(function () {
      const top = $(this).offset().top - 100;
      const bottom = top + $(this).outerHeight();
      const scrollPos = $(window).scrollTop();
      if (scrollPos >= top && scrollPos < bottom) {
        $('.nav-link').removeClass('active');
        $('.nav-link[href="#' + this.id + '"]').addClass('active');
      }
    });
  });

  // Hamburger
  $('#hamburger').on('click', function () {
    $('#navLinks').toggleClass('open');
    $(this).find('i').toggleClass('fa-bars fa-times');
  });

  // Close nav on link click (mobile)
  $('.nav-link').on('click', function () {
    $('#navLinks').removeClass('open');
    $('#hamburger').find('i').removeClass('fa-times').addClass('fa-bars');
  });

  // Back to top
  $('#back-to-top').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* ============================================================
     HERO SLIDER
  ============================================================ */
  let currentSlide = 0;
  const slides = $('.hero-slide');
  const dots = $('.hero-dot');

  function goToSlide(idx) {
    slides.eq(currentSlide).removeClass('active');
    dots.eq(currentSlide).removeClass('active');
    currentSlide = idx;
    slides.eq(currentSlide).addClass('active');
    dots.eq(currentSlide).addClass('active');
  }

  const heroInterval = setInterval(function () {
    goToSlide((currentSlide + 1) % slides.length);
  }, 5000);

  dots.on('click', function () {
    clearInterval(heroInterval);
    goToSlide($(this).data('slide'));
  });

  /* ============================================================
     TICKER — duplicate for seamless loop
  ============================================================ */
  const $ticker = $('#ticker');
  $ticker.html($ticker.html() + $ticker.html());

  /* ============================================================
     SCROLL REVEAL
  ============================================================ */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const delay = $(entry.target).data('delay') || 0;
        setTimeout(function () {
          $(entry.target).addClass('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $('.reveal-up, .reveal-left, .reveal-right').each(function () {
    revealObserver.observe(this);
  });

  /* ============================================================
     COUNTER ANIMATION
  ============================================================ */
  let countersStarted = false;
  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        $('.counter').each(function () {
          const $el = $(this);
          const target = parseInt($el.data('target'), 10);
          $({ val: 0 }).animate({ val: target }, {
            duration: 1800,
            easing: 'swing',
            step: function () { $el.text(Math.floor(this.val).toLocaleString()); },
            complete: function () { $el.text(target.toLocaleString()); }
          });
        });
      }
    });
  }, { threshold: 0.4 });

  if ($('.counter').length) counterObserver.observe($('.about-stats')[0]);

  /* ============================================================
     LOAD PRODUCTS (static data only)
  ============================================================ */

  // Products data
  const PRODUCTS = [
    { id: 1, name: 'ON Gold Standard Whey', category: 'protein', price: 8500, unit: '2 lbs', badge: 'Best Seller', img: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&auto=format&fit=crop', desc: '24g protein per serving. Fast-absorbing whey isolate & concentrate blend.' },
    { id: 2, name: 'Serious Mass Gainer', category: 'gainer', price: 14000, unit: '12 lbs', badge: '', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUC1Q9gqj3p9C7bGBF_wUpD3Oomm1mtsnmdg&s?w=500&auto=format&fit=crop', desc: '1250 calories per serving. Ideal for hard gainers and bulking phases.' },
    { id: 3, name: 'C4 Pre-Workout', category: 'pre-workout', price: 5200, unit: '30 srv', badge: 'New', img: 'https://wolfnutrition.com.pk/cdn/shop/files/IMG_3571.jpg?w=500&auto=format&fit=crop', desc: 'Explosive energy and focus. 150mg caffeine with beta-alanine matrix.' },
    { id: 4, name: 'Creatine Monohydrate', category: 'creatine', price: 3800, unit: '500g', badge: '', img: 'https://images.unsplash.com/photo-1505576633757-0ac1084af824?w=500&auto=format&fit=crop', desc: 'Pure pharmaceutical-grade creatine for strength and power output.' },
    { id: 5, name: 'BCAA Amino Energy', category: 'recovery', price: 4500, unit: '30 srv', badge: 'Hot', img: ' https://m.media-amazon.com/images/I/81aBxhBOevL._AC_UF894,1000_QL80_.jpg?w=500&auto=format&fit=crop', desc: '2:1:1 BCAA ratio for muscle recovery and endurance during workouts.' },
    { id: 6, name: 'Animal Pak Multivitamin', category: 'vitamins', price: 6000, unit: '44 packs', badge: '', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk3ogRQwsrckcGnBv_5rGDyesSiVQbnzkSCw&s?w=500&auto=format&fit=crop', desc: 'Complete vitamin & mineral complex for hard-training athletes.' },
    { id: 7, name: 'Iso-100 Whey Isolate', category: 'protein', price: 12000, unit: '3 lbs', badge: 'Premium', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpwo7SAlj7UevMhg6_RBootElZN1Ua3ftAKA&s?w=500&auto=format&fit=crop', desc: 'Zero sugar, 25g pure isolate. Best for cutting and lean muscle.' },
    { id: 8, name: 'Natural Test Booster', category: 'steroid', price: 9500, unit: '90 caps', badge: 'Rx Only', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&auto=format&fit=crop', desc: 'Natural testosterone booster. Prescription required. Consult trainer.' }
  ];

  let activeCategory = 'all';
  let searchQuery = '';

  function filterProducts() {
    return PRODUCTS.filter(function (p) {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const searchMatch = !searchQuery || p.name.toLowerCase().includes(searchQuery) || p.desc.toLowerCase().includes(searchQuery);
      return catMatch && searchMatch;
    });
  }

  function renderProducts(list) {
    const $grid = $('#productsGrid');

    if (!list.length) {
      $grid.html('<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:60px;">No products found. Try a different search.</p>');
      return;
    }

    const html = list.map(function (p) {
      const badge = p.badge ? `<div class="product-badge">${p.badge}</div>` : '';
      return `
        <div class="product-card" style="opacity:0;transform:translateY(20px);">
          <div class="product-img-wrap">
            ${badge}
            <img src="${p.img}" alt="${p.name}" loading="lazy"/>
          </div>
          <div class="product-body">
            <div class="product-category">${p.category}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-desc">${p.desc}</div>
            <div class="product-price">Rs. ${p.price.toLocaleString()} <span>/ ${p.unit}</span></div>
            <button class="btn-add-cart" data-id="${p.id}">
              <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
          </div>
        </div>`;
    }).join('');

    $grid.html(html);

    // Staggered reveal
    $grid.find('.product-card').each(function (i) {
      const $card = $(this);
      setTimeout(function () {
        $card.animate({ opacity: 1 }, 250).css('transform', 'translateY(0)');
        $card.css({ opacity: 0 });
        $card.stop().css({ opacity: 0, transform: 'translateY(20px)' });
        setTimeout(function () {
          $card.css('transition', 'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.3s, border-color 0.3s');
          $card.css({ opacity: 1, transform: 'translateY(0)' });
        }, 20);
      }, i * 60);
    });
  }

  // Initial load
  setTimeout(function () {
    renderProducts(filterProducts());
  }, 600);

  // Category filter
  $('#filterCats').on('click', '.filter-btn', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    activeCategory = $(this).data('cat');
    $('#productsGrid').html('<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Loading...</div>');
    setTimeout(function () { renderProducts(filterProducts()); }, 300);
  });

  // Search — debounced
  let searchTimeout;
  $('#productSearch').on('input', function () {
    clearTimeout(searchTimeout);
    searchQuery = $(this).val().toLowerCase().trim();
    searchTimeout = setTimeout(function () {
      renderProducts(filterProducts());
    }, 350);
  });

  /* ============================================================
     SHOPPING CART
  ============================================================ */
  let cart = [];

  function getCartItem(id) { return cart.find(function (i) { return i.id === id; }); }
  function getProduct(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }

  function updateCartUI() {
    const total = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    const count = cart.reduce(function (s, i) { return s + i.qty; }, 0);

    $('#cartCount').text(count);
    if (count > 0) { $('#cartCount').addClass('bump'); setTimeout(function () { $('#cartCount').removeClass('bump'); }, 300); }

    if (!cart.length) {
      $('#cartItems').html('<p class="empty-cart">Your cart is empty.</p>');
      $('#cartFooter').hide();
      return;
    }

    const itemsHtml = cart.map(function (item) {
      const p = getProduct(item.id);
      return `
        <div class="cart-item" data-id="${item.id}">
          <img src="${p.img}" alt="${p.name}"/>
          <div class="cart-item-info">
            <div class="cart-item-name">${p.name}</div>
            <div class="cart-item-price">Rs. ${(p.price * item.qty).toLocaleString()}</div>
            <div class="cart-item-qty">
              <button class="qty-btn qty-dec" data-id="${item.id}"><i class="fas fa-minus"></i></button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn qty-inc" data-id="${item.id}"><i class="fas fa-plus"></i></button>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
        </div>`;
    }).join('');

    $('#cartItems').html(itemsHtml);
    $('#cartTotal').text('PKR ' + total.toLocaleString());
    $('#cartFooter').show();
  }

  // Add to cart
  $(document).on('click', '.btn-add-cart', function () {
    const id = parseInt($(this).data('id'));
    const p = getProduct(id);
    if (!p) return;
    const existing = getCartItem(id);
    if (existing) existing.qty++;
    else cart.push({ id: id, qty: 1, price: p.price });
    updateCartUI();
    showToast('<i class="fas fa-check"></i> ' + p.name + ' added to cart!', 'success');

    // Button feedback
    const $btn = $(this);
    $btn.html('<i class="fas fa-check"></i> Added!').css('background', '#27ae60');
    setTimeout(function () {
      $btn.html('<i class="fas fa-cart-plus"></i> Add to Cart').css('background', '');
    }, 1500);
  });

  // Cart open/close
  $('#cartBtn').on('click', function () { openCart(); });
  $('#closeCart, .cart-overlay').on('click', function () { closeCart(); });

  function openCart() {
    $('#cartSidebar').addClass('open');
    $('.cart-overlay').addClass('active');
    $('body').css('overflow', 'hidden');
  }
  function closeCart() {
    $('#cartSidebar').removeClass('open');
    $('.cart-overlay').removeClass('active');
    $('body').css('overflow', '');
  }

  // Qty +/-
  $(document).on('click', '.qty-inc', function () {
    const id = parseInt($(this).data('id'));
    getCartItem(id).qty++;
    updateCartUI();
  });
  $(document).on('click', '.qty-dec', function () {
    const id = parseInt($(this).data('id'));
    const item = getCartItem(id);
    if (item.qty > 1) item.qty--;
    else cart = cart.filter(function (i) { return i.id !== id; });
    updateCartUI();
  });

  // Remove item
  $(document).on('click', '.cart-item-remove', function () {
    const id = parseInt($(this).data('id'));
    cart = cart.filter(function (i) { return i.id !== id; });
    $(this).closest('.cart-item').slideUp(250, function () { $(this).remove(); updateCartUI(); });
  });

  /* ============================================================
     CHECKOUT MODAL (No backend - pure frontend)
  ============================================================ */
  $('#checkoutBtn').on('click', function () {
    if (!cart.length) return;
    // Build order summary
    const rows = cart.map(function (item) {
      const p = getProduct(item.id);
      return `<div class="order-row"><span>${p.name} × ${item.qty}</span><span>Rs. ${(p.price * item.qty).toLocaleString()}</span></div>`;
    }).join('');
    const total = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    $('#orderSummary').html(`<h4>Order Summary</h4>${rows}<div class="order-row"><span>Total</span><span>Rs. ${total.toLocaleString()}</span></div>`);
    closeCart();
    openModal('#checkoutModal');
  });

  $('#closeCheckout').on('click', function () { closeModal('#checkoutModal'); });

  $('#checkoutForm').on('submit', function (e) {
    e.preventDefault();
    
    // Get form values
    const name = $(this).find('[name=name]').val().trim();
    const phone = $(this).find('[name=phone]').val().trim();
    const address = $(this).find('[name=address]').val().trim();
    
    if (!name || !phone || !address) {
      showFeedback('#orderFeedback', 'Please fill in all fields (Name, Phone, Address).', 'error');
      return;
    }
    
    const $btn = $(this).find('#submitOrder');
    $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Placing Order...');
    
    // Simulate a short delay for natural feedback
    setTimeout(function () {
      $btn.prop('disabled', false).html('<i class="fas fa-check"></i> Place Order');
      showFeedback('#orderFeedback', '✅ Order placed successfully! Our team will contact you shortly via WhatsApp.', 'success');
      
      // Clear cart and reset form
      cart = [];
      updateCartUI();
      $('#checkoutForm')[0].reset();
      
      // Close modal after a moment
      setTimeout(function () { 
        closeModal('#checkoutModal');
        // Clear feedback for next time
        $('#orderFeedback').slideUp(200, function() { $(this).removeClass('success error').html(''); });
      }, 3500);
    }, 800);
  });

  /* ============================================================
     MEMBERSHIP MODAL (No backend)
  ============================================================ */
  $(document).on('click', '.btn-plan', function () {
    const plan = $(this).data('plan');
    $('#modalPlan').val(plan);
    openModal('#membershipModal');
  });

  $(document).on('click', '.btn-join', function (e) {
    e.preventDefault();
    openModal('#membershipModal');
  });

  $('#closeMembership').on('click', function () { closeModal('#membershipModal'); });

  $('#membershipForm').on('submit', function (e) {
    e.preventDefault();
    
    const name = $(this).find('[name=name]').val().trim();
    const phone = $(this).find('[name=phone]').val().trim();
    const email = $(this).find('[name=email]').val().trim();
    const plan = $(this).find('[name=plan]').val();
    const goal = $(this).find('[name=goal]').val();
    
    if (!name || !phone || !email || !plan) {
      showFeedback('#membershipFeedback', 'Please fill in all required fields (Name, Phone, Email, Plan).', 'error');
      return;
    }
    
    const $btn = $(this).find('[type=submit]');
    $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Submitting...');
    
    setTimeout(function () {
      $btn.prop('disabled', false).html('<i class="fas fa-user-plus"></i> Submit Application');
      showFeedback('#membershipFeedback', `🎉 Welcome to IronPeak, ${name}! Your ${plan} membership request has been received. We'll call you at ${phone} within 2 hours.`, 'success');
      $('#membershipForm')[0].reset();
      
      setTimeout(function () { 
        closeModal('#membershipModal');
        $('#membershipFeedback').slideUp(200, function() { $(this).removeClass('success error').html(''); });
      }, 4000);
    }, 800);
  });

  /* ============================================================
     CONTACT FORM (No backend)
  ============================================================ */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    
    const name = $(this).find('[name=name]').val().trim();
    const phone = $(this).find('[name=phone]').val().trim();
    const email = $(this).find('[name=email]').val().trim();
    const subject = $(this).find('[name=subject]').val();
    const message = $(this).find('[name=message]').val().trim();
    
    if (!name || !phone || !message) {
      showFeedback('#contactFeedback', 'Please fill in at least Name, Phone number, and your message.', 'error');
      return;
    }
    
    const $btn = $('#submitContact');
    $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Sending...');
    
    setTimeout(function () {
      $btn.prop('disabled', false).html('<i class="fas fa-paper-plane"></i> Send Message');
      showFeedback('#contactFeedback', `Thanks ${name}! We received your message and will get back to you at ${phone} or ${email} shortly.`, 'success');
      $('#contactForm')[0].reset();
      
      // Clear feedback after a delay but keep visible for a while
      setTimeout(function () {
        $('#contactFeedback').slideUp(300, function() { $(this).removeClass('success error').html(''); });
      }, 5000);
    }, 800);
  });

  /* ============================================================
     GALLERY FILTER + LIGHTBOX
  ============================================================ */
  $('.gal-btn').on('click', function () {
    $('.gal-btn').removeClass('active');
    $(this).addClass('active');
    const filter = $(this).data('filter');

    $('.gallery-item').each(function (i) {
      const $item = $(this);
      const cat = $item.data('cat');
      if (filter === 'all' || cat === filter) {
        $item.hide().delay(i * 50).fadeIn(300);
      } else {
        $item.fadeOut(200);
      }
    });
  });

  // Lightbox
  let lbImages = [];
  let lbIndex = 0;

  $(document).on('click', '.gallery-item', function () {
    lbImages = [];
    $('.gallery-item:visible img').each(function () { lbImages.push($(this).attr('src')); });
    const src = $(this).find('img').attr('src');
    lbIndex = lbImages.indexOf(src);
    openLightbox(lbIndex);
  });

  function openLightbox(idx) {
    lbIndex = idx;
    $('#lbImage').attr('src', lbImages[lbIndex]);
    $('#lightbox').addClass('active');
    $('body').css('overflow', 'hidden');
  }

  $('#lbClose').on('click', function () {
    $('#lightbox').removeClass('active');
    $('body').css('overflow', '');
  });

  $('#lbPrev').on('click', function () {
    lbIndex = (lbIndex - 1 + lbImages.length) % lbImages.length;
    $('#lbImage').fadeOut(150, function () { $(this).attr('src', lbImages[lbIndex]).fadeIn(150); });
  });

  $('#lbNext').on('click', function () {
    lbIndex = (lbIndex + 1) % lbImages.length;
    $('#lbImage').fadeOut(150, function () { $(this).attr('src', lbImages[lbIndex]).fadeIn(150); });
  });

  // Keyboard lightbox
  $(document).on('keydown', function (e) {
    if (!$('#lightbox').hasClass('active')) return;
    if (e.key === 'Escape') $('#lbClose').trigger('click');
    if (e.key === 'ArrowLeft') $('#lbPrev').trigger('click');
    if (e.key === 'ArrowRight') $('#lbNext').trigger('click');
  });

  /* ============================================================
     MODAL HELPERS
  ============================================================ */
  function openModal(selector) {
    $(selector).addClass('active');
    $('body').css('overflow', 'hidden');
    $(selector + ' .form-feedback').hide().removeClass('success error');
  }
  function closeModal(selector) {
    $(selector).removeClass('active');
    $('body').css('overflow', '');
  }
  // Close on overlay click
  $(document).on('click', '.modal-overlay', function (e) {
    if ($(e.target).hasClass('modal-overlay')) closeModal('#' + $(this).attr('id'));
  });

  /* ============================================================
     TOAST & FEEDBACK HELPERS
  ============================================================ */
  function showToast(msg, type) {
    const $t = $('#toast');
    $t.removeClass('success error').addClass(type || '').html(msg).addClass('show');
    setTimeout(function () { $t.removeClass('show'); }, 3200);
  }

  function showFeedback(selector, msg, type) {
    $(selector).removeClass('success error').addClass(type).html(msg).slideDown(250);
  }

  /* ============================================================
     SMOOTH SCROLL for anchor links
  ============================================================ */
  $(document).on('click', 'a[href^="#"]', function (e) {
    const target = $(this).attr('href');
    if (target === '#' || !$(target).length) return;
    e.preventDefault();
    $('html, body').animate({ scrollTop: $(target).offset().top - 70 }, 700, 'swing');
  });

  /* ============================================================
     INPUT FOCUS ANIMATION
  ============================================================ */
  $(document).on('focus', 'input, textarea, select', function () {
    $(this).closest('.form-group').find('label').css('color', 'var(--accent)');
  }).on('blur', 'input, textarea, select', function () {
    $(this).closest('.form-group').find('label').css('color', '');
  });

});