/* main.js
   things every page needs: mobile nav, search strip, toast, forms.
   Load order on each page: products.js -> cart.js -> main.js */

/* ---------- toast ---------- */
var toastTimer = null;

function showToast(message) {
  var box = document.getElementById("toast");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    document.body.appendChild(box);
  }
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    box.classList.remove("show");
  }, 2600);
}

/* ---------- header ---------- */
function initHeader() {
  var header = document.querySelector(".site-header");
  var burger = document.getElementById("burger");
  var drawer = document.getElementById("drawer");
  var searchBtn = document.getElementById("searchToggle");
  var searchBar = document.getElementById("searchBar");

  // little shadow once you scroll
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });

  function closeDrawer() {
    drawer.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("locked");
  }

  burger.addEventListener("click", function () {
    var opening = !drawer.classList.contains("open");
    drawer.classList.toggle("open", opening);
    burger.classList.toggle("open", opening);
    burger.setAttribute("aria-expanded", opening ? "true" : "false");
    document.body.classList.toggle("locked", opening);
  });

  drawer.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeDrawer();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDrawer();
      searchBar.classList.remove("open");
    }
  });

  searchBtn.addEventListener("click", function () {
    var open = searchBar.classList.toggle("open");
    if (open) searchBar.querySelector("input").focus();
  });
}

/* ---------- click handling for any "Add to cart" on a card ---------- */
function initQuickAdd() {
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add]");
    if (!btn) return;
    var p = findProduct(btn.getAttribute("data-add"));
    if (!p) return;

    // quick add can't ask for a size, so pick the middle-ish one
    var size = p.sizes[Math.floor((p.sizes.length - 1) / 2)];
    Cart.add(p.id, size, 1);
    showToast(p.name + " (" + size + ") added to cart");

    btn.classList.add("done");
    btn.textContent = "Added";
    setTimeout(function () {
      btn.classList.remove("done");
      btn.textContent = "Add to cart";
    }, 1400);
  });
}

/* ---------- simple forms (newsletter, contact) ---------- */
function initForms() {
  var news = document.getElementById("newsForm");
  if (news) {
    news.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = news.querySelector("input");
      if (!/^\S+@\S+\.\S+$/.test(input.value)) {
        input.classList.add("bad");
        showToast("That email does not look right");
        return;
      }
      input.classList.remove("bad");
      input.value = "";
      showToast("You are on the list. Welcome to FrameVix");
    });
  }

  var contact = document.getElementById("contactForm");
  if (contact) {
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      contact.querySelectorAll("[required]").forEach(function (f) {
        var good = f.value.trim() !== "";
        if (f.type === "email") good = good && /^\S+@\S+\.\S+$/.test(f.value);
        f.classList.toggle("bad", !good);
        if (!good) ok = false;
      });
      if (!ok) {
        showToast("Please fill in the highlighted fields");
        return;
      }
      contact.reset();
      showToast("Message sent. We reply within a day");
    });
  }
}

/* reveal blocks as they scroll into view (only the marked ones) */
function initReveal() {
  var items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("seen"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("seen");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) { io.observe(el); });
}

/* ---------- start ---------- */
document.addEventListener("DOMContentLoaded", function () {
  Cart.load();
  Cart.updateBadge();

  initHeader();
  initQuickAdd();
  initForms();

  var page = document.body.getAttribute("data-page");
  if (page === "home") initHome();
  if (page === "shop") initShop();
  if (page === "details") initDetails();
  if (page === "cart") initCartPage();
  if (page === "checkout") initCheckout();

  initReveal();

  // keep the cart badge right if another tab changes the cart
  window.addEventListener("storage", function (e) {
    if (e.key === CART_KEY) {
      Cart.load();
      Cart.updateBadge();
      if (page === "cart") drawCartPage();
    }
  });
});
