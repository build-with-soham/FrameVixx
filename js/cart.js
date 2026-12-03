/* cart.js
   cart state (saved in localStorage), cart page, checkout summary */

var FREE_SHIP_AT = 3000;
var SHIPPING_FEE = 99;
var CART_KEY = "framevix_cart";

var Cart = {
  items: [],

  load: function () {
    try {
      var saved = JSON.parse(localStorage.getItem(CART_KEY));
      this.items = Array.isArray(saved) ? saved : [];
    } catch (err) {
      this.items = [];
    }
    // drop anything whose product no longer exists
    this.items = this.items.filter(function (i) { return findProduct(i.id); });
  },

  save: function () {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(this.items));
    } catch (err) { /* storage full or blocked, cart just won't persist */ }
    this.updateBadge();
  },

  find: function (id, size) {
    for (var i = 0; i < this.items.length; i++) {
      if (this.items[i].id === id && this.items[i].size === size) return this.items[i];
    }
    return null;
  },

  add: function (id, size, qty) {
    var line = this.find(id, size);
    if (line) {
      line.qty = Math.min(line.qty + qty, 10);
    } else {
      this.items.push({ id: id, size: size, qty: qty });
    }
    this.save();
  },

  changeQty: function (id, size, delta) {
    var line = this.find(id, size);
    if (!line) return;
    line.qty += delta;
    if (line.qty < 1) line.qty = 1;
    if (line.qty > 10) line.qty = 10;
    this.save();
  },

  remove: function (id, size) {
    this.items = this.items.filter(function (i) { return !(i.id === id && i.size === size); });
    this.save();
  },

  clear: function () {
    this.items = [];
    this.save();
  },

  count: function () {
    return this.items.reduce(function (n, i) { return n + i.qty; }, 0);
  },

  subtotal: function () {
    return this.items.reduce(function (sum, i) {
      return sum + findProduct(i.id).price * i.qty;
    }, 0);
  },

  shipping: function () {
    var s = this.subtotal();
    return (s === 0 || s >= FREE_SHIP_AT) ? 0 : SHIPPING_FEE;
  },

  total: function () {
    return this.subtotal() + this.shipping();
  },

  updateBadge: function () {
    var n = this.count();
    document.querySelectorAll(".cart-count").forEach(function (b) {
      b.textContent = n;
      b.classList.toggle("on", n > 0);
    });
  }
};

/* ---------- cart page ---------- */
function initCartPage() {
  var wrap = document.getElementById("cartWrap");
  if (!wrap) return;
  drawCartPage();

  wrap.addEventListener("click", function (e) {
    var row = e.target.closest("[data-line]");
    if (!row) return;
    var id = Number(row.getAttribute("data-id"));
    var size = row.getAttribute("data-size");

    if (e.target.closest("[data-minus]")) Cart.changeQty(id, size, -1);
    else if (e.target.closest("[data-plus]")) Cart.changeQty(id, size, 1);
    else if (e.target.closest("[data-remove]")) {
      Cart.remove(id, size);
      showToast("Removed from your cart");
    } else return;

    drawCartPage();
  });
}

function drawCartPage() {
  var list = document.getElementById("cartList");
  var summary = document.getElementById("cartSummary");
  var empty = document.getElementById("cartEmpty");
  var layout = document.getElementById("cartLayout");

  if (Cart.items.length === 0) {
    layout.hidden = true;
    empty.hidden = false;
    return;
  }
  layout.hidden = false;
  empty.hidden = true;

  list.innerHTML = Cart.items.map(function (i) {
    var p = findProduct(i.id);
    return '' +
      '<li class="line" data-line data-id="' + p.id + '" data-size="' + i.size + '">' +
        '<a class="line-img" href="product-details.html?id=' + p.id + '"><img src="' + p.img + '" alt="' + p.name + '"></a>' +
        '<div class="line-main">' +
          '<h3><a href="product-details.html?id=' + p.id + '">' + p.name + '</a></h3>' +
          '<p class="card-cat">Size ' + i.size + ' &nbsp;/&nbsp; ' + money(p.price) + ' each</p>' +
          '<div class="qty small">' +
            '<button data-minus aria-label="Decrease quantity">&minus;</button>' +
            '<span>' + i.qty + '</span>' +
            '<button data-plus aria-label="Increase quantity">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="line-end">' +
          '<p class="price">' + money(p.price * i.qty) + '</p>' +
          '<button class="link-btn" data-remove>Remove</button>' +
        '</div>' +
      '</li>';
  }).join("");

  summary.innerHTML = summaryHTML(false);
}

/* the totals block is shared by cart + checkout */
function summaryHTML(showItems) {
  var sub = Cart.subtotal();
  var ship = Cart.shipping();
  var left = FREE_SHIP_AT - sub;
  var pct = Math.min(100, Math.round((sub / FREE_SHIP_AT) * 100));

  var items = "";
  if (showItems) {
    items = '<ul class="mini-lines">' + Cart.items.map(function (i) {
      var p = findProduct(i.id);
      return '<li><img src="' + p.img + '" alt=""><div><p>' + p.name + '</p>' +
        '<span>Size ' + i.size + ' / Qty ' + i.qty + '</span></div>' +
        '<b>' + money(p.price * i.qty) + '</b></li>';
    }).join("") + '</ul>';
  }

  var shipNote = left > 0
    ? 'Add ' + money(left) + ' more for free shipping'
    : 'You have free shipping';

  return items +
    '<div class="ship-note"><p>' + shipNote + '</p><div class="meter"><i style="width:' + pct + '%"></i></div></div>' +
    '<dl class="totals">' +
      '<div><dt>Subtotal</dt><dd>' + money(sub) + '</dd></div>' +
      '<div><dt>Shipping</dt><dd>' + (ship === 0 ? 'Free' : money(ship)) + '</dd></div>' +
      '<div class="grand"><dt>Total</dt><dd>' + money(Cart.total()) + '</dd></div>' +
    '</dl>';
}

/* ---------- checkout page ---------- */
function initCheckout() {
  var form = document.getElementById("checkoutForm");
  if (!form) return;

  if (Cart.items.length === 0) {
    document.getElementById("checkoutLayout").hidden = true;
    document.getElementById("checkoutEmpty").hidden = false;
    return;
  }

  document.getElementById("checkoutSummary").innerHTML = summaryHTML(true);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = null;
    form.querySelectorAll("[required]").forEach(function (f) {
      var ok = f.value.trim() !== "";
      if (f.type === "email") ok = ok && /^\S+@\S+\.\S+$/.test(f.value);
      if (f.name === "phone") ok = ok && /^\d{10}$/.test(f.value.replace(/\s/g, ""));
      if (f.name === "pin") ok = ok && /^\d{6}$/.test(f.value);
      f.classList.toggle("bad", !ok);
      if (!ok && !bad) bad = f;
    });
    if (bad) {
      bad.focus();
      showToast("Please check the highlighted fields");
      return;
    }

    // this is only a UI demo, nothing is actually charged or sent
    var orderNo = "FV" + Date.now().toString().slice(-7);
    var total = Cart.total();
    Cart.clear();
    document.getElementById("orderNo").textContent = orderNo;
    document.getElementById("orderTotal").textContent = money(total);
    document.getElementById("orderDone").classList.add("open");
    document.body.classList.add("locked");
  });
}
