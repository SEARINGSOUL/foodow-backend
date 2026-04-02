// ===================================
// FOODOW — app.js
// ===================================

// =========== LOADER ===========
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initScrollReveal();
    animateCounters();
  }, 2200);
});

// =========== CUSTOM CURSOR ===========
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.15;
  followerY += (mouseY - followerY) * 0.15;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .cat-card, .menu-card, .chef-card, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.background = '#FFD700';
    follower.style.width = '50px';
    follower.style.height = '50px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '10px';
    cursor.style.height = '10px';
    cursor.style.background = '#FF4500';
    follower.style.width = '36px';
    follower.style.height = '36px';
  });
});

// =========== NAVBAR SCROLL ===========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// =========== HAMBURGER MENU ===========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('mobile-open');
  hamburger.querySelectorAll('span').forEach((s, i) => {
    if (isOpen) {
      if (i === 0) s.style.transform = 'rotate(45deg) translate(5px, 5px)';
      if (i === 1) s.style.opacity = '0';
      if (i === 2) s.style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      s.style.transform = '';
      s.style.opacity = '';
    }
  });
});

// Mobile nav link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

// Add mobile nav styles dynamically
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
  .nav-links.mobile-open {
    display: flex !important;
    flex-direction: column;
    position: fixed;
    top: 70px; left: 0; right: 0;
    background: rgba(13,13,13,0.97);
    backdrop-filter: blur(20px);
    padding: 30px 24px;
    gap: 24px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    z-index: 999;
  }
`;
document.head.appendChild(mobileStyle);

// =========== MENU DATA ===========
const menuData = [
  // BURGERS
  { id:1,  name:'Smash Burger Deluxe',   category:'popular nonveg burger', desc:'Double smashed patties, American cheese, secret sauce & pickles.', price:349, rating:'4.9', tag:'🔥 Hot',       img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
  { id:11, name:'BBQ Chicken Burger',    category:'nonveg burger popular',  desc:'Grilled chicken, smoky BBQ sauce, crispy onion rings & coleslaw.', price:299, rating:'4.7', tag:'🤤 Bestseller',img:'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80' },
  { id:12, name:'Veggie Delight Burger', category:'veg burger new',          desc:'Black bean patty, avocado, lettuce, tomato & vegan aioli.',       price:249, rating:'4.5', tag:'🌱 Vegan',     img:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80' },
  { id:13, name:'Double Decker Monster', category:'nonveg burger',           desc:'Triple beef, bacon, jalapeños, egg & habanero sauce.',            price:449, rating:'4.8', tag:'👑 King',      img:'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80' },
  // PIZZA
  { id:2,  name:'Margherita Supreme',   category:'popular veg pizza',        desc:'San Marzano tomatoes, fresh mozzarella, basil & olive oil.',      price:299, rating:'4.8', tag:'⭐ Classic',  img:'https://images.unsplash.com/photo-1604382354936-07c5d9983ef9?w=400&q=80' },
  { id:8,  name:'Chicken Tikka Pizza',  category:'nonveg popular pizza',     desc:'Tandoori chicken, bell peppers & mozzarella on naan crust.',      price:359, rating:'4.7', tag:'🇮🇳 Fusion', img:'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&q=80' },
  { id:21, name:'BBQ Chicken Pizza',    category:'nonveg pizza',             desc:'Smoky BBQ base, pulled chicken, caramelized onions & mozzarella.',price:379, rating:'4.6', tag:'🔥 Smoky',    img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' },
  { id:22, name:'Veggie Supreme Pizza', category:'veg pizza new',            desc:'Roasted bell peppers, mushrooms, olives, spinach & pesto.',       price:319, rating:'4.5', tag:'🌿 Garden',   img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80' },
  // SUSHI
  { id:3,  name:'Salmon Dragon Roll',   category:'new nonveg sushi',         desc:'Fresh salmon, avocado, cucumber with spicy mayo glaze.',          price:449, rating:'4.7', tag:'✨ New',      img:'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80' },
  { id:31, name:'Tuna Nigiri (6pc)',     category:'nonveg sushi popular',     desc:'Premium Atlantic tuna, wasabi, pickled ginger & soy glaze.',      price:399, rating:'4.8', tag:'🐟 Premium',  img:'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80' },
  { id:32, name:'California Roll (8pc)',category:'nonveg sushi',              desc:'Crab, avocado, cucumber & tobiko in toasted sesame roll.',        price:329, rating:'4.6', tag:'🌊 Sea',      img:'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&q=80' },
  { id:33, name:'Rainbow Roll (10pc)',  category:'nonveg sushi popular new', desc:'Multi-fish assorted roll with avocado and masago strips.',        price:499, rating:'4.9', tag:'🌈 Special',  img:'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80' },
  // NOODLES
  { id:4,  name:'Truffle Ramen Bowl',   category:'popular nonveg noodles',   desc:'Rich tonkotsu broth, chashu pork, soft egg & truffle oil.',       price:399, rating:'5.0', tag:'👑 Top Rated',img:'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80' },
  { id:41, name:'Pad Thai Classic',     category:'nonveg noodles',           desc:'Rice noodles, shrimp, bean sprouts, peanuts & tamarind sauce.',   price:319, rating:'4.6', tag:'🇹🇭 Thai',    img:'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&q=80' },
  { id:42, name:'Singapore Noodles',   category:'nonveg noodles new',        desc:'Thin rice noodles, curry powder, shrimp, char siu & egg.',        price:289, rating:'4.5', tag:'🌶️ Spicy',   img:'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80' },
  { id:43, name:'Dan Dan Noodles',     category:'nonveg noodles popular',    desc:'Sichuan spiced minced pork, sesame paste & chilli oil.',          price:339, rating:'4.7', tag:'🔥 Sichuan',  img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80' },
  // SALADS
  { id:5,  name:'Garden Buddha Bowl',  category:'veg new salads',            desc:'Quinoa, roasted veggies, avocado, hummus & tahini drizzle.',      price:269, rating:'4.6', tag:'🌱 Vegan',    img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80' },
  { id:51, name:'Caesar Salad',        category:'veg salads popular',        desc:'Romaine, parmesan, croutons & house Caesar dressing.',            price:229, rating:'4.4', tag:'🥗 Classic',  img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80' },
  { id:52, name:'Greek Feta Salad',    category:'veg salads new',            desc:'Cucumber, tomato, olives, feta, red onion & oregano dressing.',   price:249, rating:'4.5', tag:'🇬🇷 Greek',   img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80' },
  { id:53, name:'Quinoa Power Bowl',   category:'veg salads',                desc:'Tri-color quinoa, roasted beets, goat cheese & balsamic.',        price:289, rating:'4.7', tag:'💪 Protein',  img:'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80' },
  // DESSERTS
  { id:7,  name:'Matcha Lava Cake',    category:'new veg desserts',          desc:'Japanese matcha cake with molten white chocolate center.',        price:199, rating:'4.8', tag:'✨ New',      img:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80' },
  { id:61, name:'Classic Tiramisu',    category:'veg desserts popular',      desc:'Espresso-soaked ladyfingers, mascarpone & dusted cocoa.',         price:219, rating:'4.7', tag:'☕ Italian',  img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80' },
  { id:62, name:'NY Cheesecake Slice', category:'veg desserts',              desc:'Creamy New York style cheesecake on graham cracker crust.',       price:179, rating:'4.6', tag:'🗽 NY Style', img:'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&q=80' },
  { id:63, name:'Gulab Jamun (4pc)',   category:'veg desserts popular',      desc:'Soft milk solid dumplings soaked in rose-cardamom sugar syrup.',  price:129, rating:'4.9', tag:'🇮🇳 Desi',   img:'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&q=80' },
  // TACOS
  { id:6,  name:'Birria Tacos (3pc)',  category:'popular nonveg tacos',      desc:'Slow-braised beef birria in crispy tortillas with consommé.',     price:329, rating:'4.9', tag:'🔥 Trending', img:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80' },
  { id:71, name:'Grilled Chicken Tacos',category:'nonveg tacos new',         desc:'Marinated chicken, mango salsa, avocado & lime crema.',           price:279, rating:'4.7', tag:'🍗 Grilled',  img:'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=400&q=80' },
  { id:72, name:'Baja Fish Tacos (3pc)',category:'nonveg tacos',             desc:'Beer-battered halibut, pickled cabbage, chipotle & pico.',        price:299, rating:'4.6', tag:'🐠 Baja',     img:'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&q=80' },
  // DRINKS
  { id:81, name:'Mango Lassi',         category:'veg drinks popular',        desc:'Thick creamy yogurt blended with Alphonso mangoes & cardamom.',   price:99,  rating:'4.8', tag:'🥭 Classic',  img:'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&q=80' },
  { id:82, name:'Cold Brew Coffee',    category:'veg drinks',                desc:'18-hour cold steeped dark roast over crushed ice.',               price:149, rating:'4.6', tag:'☕ Brew',     img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80' },
  { id:83, name:'Fresh Lemonade',      category:'veg drinks new',            desc:'Hand-squeezed lemons, cane sugar, fresh mint & sparkling water.', price:79,  rating:'4.5', tag:'🍋 Fresh',    img:'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&q=80' },
  { id:84, name:'Masala Chai',         category:'veg drinks popular',        desc:'Ginger, cardamom, cinnamon, cloves & milk brewed to perfection.', price:69,  rating:'4.9', tag:'🇮🇳 Desi',   img:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80' },
];

// =========== RENDER MENU ===========
let activeFilter = 'all';
const menuGrid = document.getElementById('menuGrid');

function renderMenu(filter = 'all') {
  const filtered = filter === 'all'
    ? menuData
    : menuData.filter(item => item.category.includes(filter));

  menuGrid.innerHTML = '';
  filtered.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'menu-card reveal';
    card.style.transitionDelay = `${idx * 0.08}s`;
    card.innerHTML = `
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <span class="menu-tag">${item.tag}</span>
        <button class="menu-fav" data-id="${item.id}" aria-label="Favourite">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">₹${item.price}</span>
          <div style="display:flex;align-items:center;gap:10px">
            <span class="menu-rating">⭐ ${item.rating}</span>
            <button class="btn-add" data-id="${item.id}" aria-label="Add to cart">+</button>
          </div>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });

  // Re-init scroll reveal for new cards
  initScrollReveal();

  // Favourite buttons
  menuGrid.querySelectorAll('.menu-fav').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('liked'));
  });

  // Add to cart buttons
  menuGrid.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = menuData.find(m => m.id === Number(btn.dataset.id));
      addToCart(item);
    });
  });
}

renderMenu();

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    menuGrid.style.opacity = '0';
    menuGrid.style.transform = 'translateY(16px)';
    setTimeout(() => {
      renderMenu(activeFilter);
      menuGrid.style.transition = 'opacity 0.4s, transform 0.4s';
      menuGrid.style.opacity = '1';
      menuGrid.style.transform = 'translateY(0)';
    }, 200);
  });
});

// 'View Full Menu' shortcut on filter area
const viewFullMenuBtn = document.getElementById('viewFullMenuBtn');
if (viewFullMenuBtn) viewFullMenuBtn.addEventListener('click', () => window.location.href = 'menu.html');

// =========== CART (localStorage synced) ===========
let cart = JSON.parse(localStorage.getItem('foodow_cart') || '[]');

const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');

function saveCart() { localStorage.setItem('foodow_cart', JSON.stringify(cart)); }

function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(item) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  updateCart();
  showToast(`✅ ${item.name} added to cart!`);

  // Button bounce animation
  const btn = menuGrid.querySelector(`.btn-add[data-id="${item.id}"]`);
  if (btn) {
    btn.style.transform = 'scale(1.4) rotate(90deg)';
    setTimeout(() => btn.style.transform = '', 300);
  }
}

function updateCart() {
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);
  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = `₹${totalPrice}`;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>Your cart is empty</p>
        <small>Add some delicious items!</small>
      </div>
    `;
    cartFooter.style.display = 'none';
  } else {
    cartFooter.style.display = 'block';
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${item.img}" alt="${item.name}" />
        </div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>₹${item.price * item.qty}</span>
        </div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${item.id}" data-action="dec">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-action="inc">+</button>
        </div>
      </div>
    `).join('');

    cartItems.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.id);
        const action = btn.dataset.action;
        const item = cart.find(c => c.id === id);
        if (!item) return;
        if (action === 'inc') {
          item.qty++;
        } else {
          item.qty--;
          if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
        }
        saveCart();
        updateCart();
      });
    });
  }
}

// Initialize cart display from localStorage on page load
updateCart();

// =========== TOAST ===========
const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// =========== COUNTDOWN TIMER ===========
let endTime = Date.now() + (8 * 3600 + 24 * 60) * 1000;

function updateTimer() {
  const diff = Math.max(0, endTime - Date.now());
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('timerH').textContent = String(h).padStart(2, '0');
  document.getElementById('timerM').textContent = String(m).padStart(2, '0');
  document.getElementById('timerS').textContent = String(s).padStart(2, '0');
}
setInterval(updateTimer, 1000);
updateTimer();

// =========== COUNTER ANIMATION ===========
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = Number(el.dataset.target);
    let current = 0;
    const step = target / 80;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 20);
  });
}

// =========== TESTIMONIALS SLIDER ===========
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('sliderDots');
const cards = document.querySelectorAll('.testimonial-card');
let currentSlide = 0;
let cardsPerView = window.innerWidth < 768 ? 1 : 3;
const totalSlides = cards.length;
const maxSlide = totalSlides - cardsPerView;

// Create dots
for (let i = 0; i <= maxSlide; i++) {
  const dot = document.createElement('div');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

function updateSliderDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = Math.max(0, Math.min(index, maxSlide));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  updateSliderDots();
}

document.getElementById('prevBtn').addEventListener('click', () => {
  goToSlide(currentSlide - 1);
});
document.getElementById('nextBtn').addEventListener('click', () => {
  goToSlide(currentSlide + 1);
});

// Auto slide
let autoSlide = setInterval(() => goToSlide(currentSlide + 1 > maxSlide ? 0 : currentSlide + 1), 4000);

track.addEventListener('mouseenter', () => clearInterval(autoSlide));
track.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1 > maxSlide ? 0 : currentSlide + 1), 4000);
});

// Swipe support
let startX = 0;
track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
track.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? goToSlide(currentSlide + 1) : goToSlide(currentSlide - 1);
});

// Recalculate on resize
window.addEventListener('resize', () => {
  cardsPerView = window.innerWidth < 768 ? 1 : 3;
  goToSlide(0);
});

// =========== CATEGORY FILTER ===========
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.category;
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const target = document.querySelector(`.filter-btn[data-filter="${
        cat === 'pizza' || cat === 'burger' ? 'popular' :
        cat === 'salads' ? 'veg' : cat === 'desserts' ? 'veg' : 'all'
      }"]`);
      if (target) target.click();
    }, 600);
  });
});

// =========== SCROLL REVEAL ===========
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// Add reveal class to major sections on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = [
    '.cat-card', '.step-card', '.chef-card',
    '.testimonial-card', '.contact-item', '.section-header'
  ];
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.1}s`;
    });
  });
  initScrollReveal();
});

// =========== CONTACT FORM ===========
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;
  setTimeout(() => {
    showToast('✅ Message sent! We\'ll get back to you soon.');
    e.target.reset();
    btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
  }, 1800);
});

// =========== NEWSLETTER FORM ===========
document.querySelector('.newsletter-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('🎉 You\'re subscribed! Watch your inbox for WOW deals!');
  e.target.reset();
});

document.querySelector('.newsletter-form button')?.addEventListener('click', () => {
  const input = document.querySelector('.newsletter-form input');
  if (input.value.includes('@')) {
    showToast('🎉 You\'re subscribed! Watch your inbox for WOW deals!');
    input.value = '';
  } else {
    showToast('⚠️ Please enter a valid email address.');
  }
});

// =========== PROMO BTN ===========
document.querySelector('.btn-promo')?.addEventListener('click', () => {
  navigator.clipboard?.writeText('FOODOW40').then(() => {
    showToast('✅ Code FOODOW40 copied! Use at checkout for 40% off.');
  }).catch(() => {
    showToast('🎁 Use code FOODOW40 at checkout for 40% off!');
  });
});

// =========== SMOOTH ACTIVE NAV LINKS ===========
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      link.style.color = scrollY >= top && scrollY < bottom ? 'var(--text)' : '';
    }
  });
});

// =========== PARALLAX HERO SHAPES ===========
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach((shape, i) => {
    const speed = (i + 1) * 0.12;
    shape.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

console.log(
  '%c 🍔 FOODOW — Food That Goes WOW! 🍔 ',
  'background: #FF4500; color: white; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 4px;'
);
