/* products.js
   product data + everything that draws products on a page
   (home grids, shop page filters, product details) */

var PRODUCTS = [
  {
    id: 1, name: "Midnight Oversized Hoodie", cat: "Tops", price: 2799, old: 3499,
    img: "assets/images/hoodie.jpg", sizes: ["S", "M", "L", "XL"],
    trending: false, best: true, badge: "Best seller",
    desc: "A heavy 420 gsm fleece hoodie cut boxy through the shoulder, with a small embroidered F on the chest. Sits wide, drapes clean.",
    details: ["420 gsm brushed cotton fleece", "Dropped shoulder, boxy fit", "Double-layer hood with flat cords", "Machine wash cold, dry in shade"]
  },
  {
    id: 2, name: "Cocoa Knit Polo", cat: "Tops", price: 2499, old: 0,
    img: "assets/images/polo.jpg", sizes: ["S", "M", "L", "XL"],
    trending: true, best: true, badge: "New",
    desc: "A textured long-sleeve polo in deep cocoa. Soft rib cuffs, three-button placket and a relaxed fit that works with trousers or denim.",
    details: ["Cotton-blend jacquard knit", "Three-button placket", "Rib collar, cuffs and hem", "Gentle wash, lay flat to dry"]
  },
  {
    id: 3, name: "Bone Textured Overshirt", cat: "Outerwear", price: 3299, old: 3999,
    img: "assets/images/overshirt.jpg", sizes: ["M", "L", "XL"],
    trending: true, best: true, badge: "Sale",
    desc: "A woven overshirt with a crinkled hand-feel and horn-look buttons. Wear it open over a tee or buttoned up on its own.",
    details: ["Slub cotton weave", "Chest patch pocket", "Horn-effect buttons", "Relaxed, slightly cropped length"]
  },
  {
    id: 4, name: "Sandstone Wide Cargo", cat: "Bottoms", price: 2999, old: 0,
    img: "assets/images/cargo.jpg", sizes: ["28", "30", "32", "34", "36"],
    trending: false, best: true, badge: "",
    desc: "Wide-leg cargo trousers in washed sandstone cotton twill. Big side pockets, a soft break at the ankle and a mid-rise waist.",
    details: ["Washed cotton twill", "Wide straight leg", "Two cargo pockets, two slip pockets", "Zip fly with button closure"]
  },
  {
    id: 5, name: "Court White Sneakers", cat: "Footwear", price: 4599, old: 0,
    img: "assets/images/sneakers.jpg", sizes: ["7", "8", "9", "10", "11"],
    trending: false, best: true, badge: "",
    desc: "Clean low-top leather sneakers in off-white. Cushioned sole, tonal stitching, goes with everything else in this store.",
    details: ["Full-grain leather upper", "Cushioned rubber cupsole", "Padded collar", "Wipe clean with a damp cloth"]
  },
  {
    id: 6, name: "Everyday White Tee", cat: "Tops", price: 899, old: 0,
    img: "assets/images/tee.jpg", sizes: ["S", "M", "L", "XL"],
    trending: true, best: false, badge: "",
    desc: "Our base layer. Mid-weight combed cotton, a neck that keeps its shape and a length that tucks or hangs equally well.",
    details: ["220 gsm combed cotton", "Ribbed crew neck", "Pre-washed, minimal shrink", "Machine wash warm"]
  },
  {
    id: 7, name: "Studio Black Trousers", cat: "Bottoms", price: 2699, old: 3299,
    img: "assets/images/black-trousers.jpg", sizes: ["28", "30", "32", "34", "36"],
    trending: true, best: false, badge: "Sale",
    desc: "Fluid wide-leg trousers in a matte black twill. Pleated front, side-adjust waist and a drape that photographs well.",
    details: ["Cotton-viscose twill", "Single pleat, wide leg", "Side waist adjusters", "Dry clean or gentle wash"]
  },
  {
    id: 8, name: "Steel Link Watch", cat: "Accessories", price: 5999, old: 0,
    img: "assets/images/watch.jpg", sizes: ["One size"],
    trending: true, best: false, badge: "New",
    desc: "A 40 mm stainless steel watch with a charcoal dial and a brushed link bracelet. Quartz movement, water resistant to 50 m.",
    details: ["40 mm stainless steel case", "Charcoal dial, date window", "Link bracelet with fold clasp", "1 year warranty"]
  },
  {
    id: 9, name: "Ecru Pleated Trousers", cat: "Bottoms", price: 2599, old: 0,
    img: "assets/images/cream-trousers.jpg", sizes: ["28", "30", "32", "34", "36"],
    trending: false, best: false, badge: "",
    desc: "Loose ecru trousers with a crisp hand and deep pockets. Pairs with the Cocoa Knit Polo more than we would like to admit.",
    details: ["Washed cotton canvas", "Relaxed straight leg", "Deep slant pockets", "Machine wash cold"]
  }
];

var CATEGORIES = ["Tops", "Outerwear", "Bottoms", "Footwear", "Accessories"];

function money(n) {
  return "\u20B9" + n.toLocaleString("en-IN");
}

function findProduct(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === Number(id)) return PRODUCTS[i];
  }
  return null;
}

/* one product card. the add button is picked up by main.js (event delegation) */
function cardHTML(p) {
  var oldPrice = p.old ? '<s>' + money(p.old) + '</s>' : '';
  var badge = p.badge ? '<span class="badge">' + p.badge + '</span>' : '';
  return '' +
    '<article class="card">' +
      '<div class="card-media">' +
        '<a class="card-img" href="product-details.html?id=' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' + badge +
        '</a>' +
        '<button class="quick-add" data-add="' + p.id + '">Add to cart</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<div>' +
          '<h3><a href="product-details.html?id=' + p.id + '">' + p.name + '</a></h3>' +
          '<p class="card-cat">' + p.cat + '</p>' +
        '</div>' +
        '<p class="price">' + money(p.price) + oldPrice + '</p>' +
      '</div>' +
    '</article>';
}

function drawCards(el, list) {
  if (!el) return;
  el.innerHTML = list.map(cardHTML).join("");
}

/* ---------- home page ---------- */
function initHome() {
  var trending = PRODUCTS.filter(function (p) { return p.trending; }).slice(0, 4);
  var best = PRODUCTS.filter(function (p) { return p.best; }).slice(0, 5);
  drawCards(document.getElementById("trendingGrid"), trending);
  drawCards(document.getElementById("bestGrid"), best);
}

/* ---------- shop page ---------- */
var shopState = { q: "", cat: "All", sort: "featured" };

function initShop() {
  var grid = document.getElementById("shopGrid");
  if (!grid) return;

  var params = new URLSearchParams(window.location.search);
  shopState.q = (params.get("q") || "").trim();
  var catParam = params.get("cat");
  if (catParam && CATEGORIES.indexOf(catParam) > -1) shopState.cat = catParam;

  var searchBox = document.getElementById("shopSearch");
  var sortBox = document.getElementById("shopSort");
  var chipWrap = document.getElementById("chips");

  searchBox.value = shopState.q;

  // build chips
  var chipHTML = '<button class="chip" data-cat="All">All</button>';
  CATEGORIES.forEach(function (c) {
    chipHTML += '<button class="chip" data-cat="' + c + '">' + c + '</button>';
  });
  chipWrap.innerHTML = chipHTML;

  chipWrap.addEventListener("click", function (e) {
    var btn = e.target.closest(".chip");
    if (!btn) return;
    shopState.cat = btn.getAttribute("data-cat");
    drawShop();
  });
  searchBox.addEventListener("input", function () {
    shopState.q = searchBox.value.trim();
    drawShop();
  });
  sortBox.addEventListener("change", function () {
    shopState.sort = sortBox.value;
    drawShop();
  });
  document.getElementById("clearFilters").addEventListener("click", function () {
    shopState = { q: "", cat: "All", sort: "featured" };
    searchBox.value = "";
    sortBox.value = "featured";
    drawShop();
  });

  drawShop();
}

function drawShop() {
  var grid = document.getElementById("shopGrid");
  var q = shopState.q.toLowerCase();

  var list = PRODUCTS.filter(function (p) {
    var inCat = shopState.cat === "All" || p.cat === shopState.cat;
    var inSearch = !q || (p.name + " " + p.cat).toLowerCase().indexOf(q) > -1;
    return inCat && inSearch;
  });

  if (shopState.sort === "low") list.sort(function (a, b) { return a.price - b.price; });
  if (shopState.sort === "high") list.sort(function (a, b) { return b.price - a.price; });

  // highlight active chip
  document.querySelectorAll(".chip").forEach(function (c) {
    c.classList.toggle("active", c.getAttribute("data-cat") === shopState.cat);
  });

  document.getElementById("resultCount").textContent =
    list.length + (list.length === 1 ? " piece" : " pieces");

  var empty = document.getElementById("emptyShop");
  if (list.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
  } else {
    empty.hidden = true;
    drawCards(grid, list);
  }
}

/* ---------- product details page ---------- */
function initDetails() {
  var box = document.getElementById("detailBox");
  if (!box) return;

  var id = new URLSearchParams(window.location.search).get("id");
  var p = findProduct(id);

  if (!p) {
    box.innerHTML = '<div class="empty"><h2>We could not find that piece</h2>' +
      '<p>It may have been removed. Head back to the collection to keep browsing.</p>' +
      '<a class="btn" href="products.html">Back to collection</a></div>';
    return;
  }

  document.title = p.name + " | FrameVix";

  var selectedSize = p.sizes.length === 1 ? p.sizes[0] : "";
  var qty = 1;

  var sizeBtns = p.sizes.map(function (s) {
    return '<button type="button" class="size' + (s === selectedSize ? ' active' : '') +
      '" data-size="' + s + '">' + s + '</button>';
  }).join("");

  var oldPrice = p.old ? '<s>' + money(p.old) + '</s>' : '';
  var detailList = p.details.map(function (d) { return '<li>' + d + '</li>'; }).join("");

  box.innerHTML = '' +
    '<div class="gallery"><div class="zoom" id="zoomBox">' +
      '<img src="' + p.img + '" alt="' + p.name + '" id="zoomImg">' +
    '</div></div>' +
    '<div class="info">' +
      '<p class="crumbs"><a href="products.html">Collection</a> / <a href="products.html?cat=' + p.cat + '">' + p.cat + '</a></p>' +
      '<h1>' + p.name + '</h1>' +
      '<p class="price big">' + money(p.price) + oldPrice + '</p>' +
      '<p class="lead">' + p.desc + '</p>' +
      '<div class="field"><span class="label">Size</span><div class="sizes" id="sizes">' + sizeBtns + '</div>' +
        '<p class="hint" id="sizeHint" hidden>Pick a size first.</p></div>' +
      '<div class="field"><span class="label">Quantity</span>' +
        '<div class="qty"><button type="button" id="qMinus" aria-label="Decrease">&minus;</button>' +
        '<span id="qVal">1</span><button type="button" id="qPlus" aria-label="Increase">+</button></div></div>' +
      '<button class="btn wide" id="addBtn">Add to cart</button>' +
      '<ul class="spec">' + detailList + '</ul>' +
    '</div>';

  // size select
  document.getElementById("sizes").addEventListener("click", function (e) {
    var b = e.target.closest(".size");
    if (!b) return;
    selectedSize = b.getAttribute("data-size");
    document.querySelectorAll(".size").forEach(function (x) { x.classList.remove("active"); });
    b.classList.add("active");
    document.getElementById("sizeHint").hidden = true;
  });

  // quantity
  var qVal = document.getElementById("qVal");
  document.getElementById("qMinus").addEventListener("click", function () {
    if (qty > 1) qty--;
    qVal.textContent = qty;
  });
  document.getElementById("qPlus").addEventListener("click", function () {
    if (qty < 10) qty++;
    qVal.textContent = qty;
  });

  document.getElementById("addBtn").addEventListener("click", function () {
    if (!selectedSize) {
      document.getElementById("sizeHint").hidden = false;
      return;
    }
    Cart.add(p.id, selectedSize, qty);
    showToast(p.name + " added to your cart");
  });

  // hover zoom - moves the transform origin to wherever the mouse is
  var zoomBox = document.getElementById("zoomBox");
  var zoomImg = document.getElementById("zoomImg");
  zoomBox.addEventListener("mousemove", function (e) {
    var r = zoomBox.getBoundingClientRect();
    var x = ((e.clientX - r.left) / r.width) * 100;
    var y = ((e.clientY - r.top) / r.height) * 100;
    zoomImg.style.transformOrigin = x + "% " + y + "%";
  });

  // related products - same category first, then anything else
  var related = PRODUCTS.filter(function (x) { return x.id !== p.id && x.cat === p.cat; });
  PRODUCTS.forEach(function (x) {
    if (x.id !== p.id && related.indexOf(x) === -1) related.push(x);
  });
  drawCards(document.getElementById("relatedGrid"), related.slice(0, 4));
}
