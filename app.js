// ====== CẤU HÌNH DỮ LIỆU DEMO ======
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: 28990000,
    category: "Apple",
    featured: true,
    images: [
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "Flagship mới nhất của Apple với chip A17 Pro, khung titan.",
    specs: [
      "Màn hình 6.1\" OLED 120Hz",
      "Chip Apple A17 Pro",
      "RAM 8GB, ROM 256GB",
      "Camera 48MP",
      "Pin 3200mAh, sạc nhanh"
    ]
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    price: 26990000,
    category: "Samsung",
    featured: true,
    images: [
      "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "Camera zoom ấn tượng, màn hình lớn, bút S-Pen.",
    specs: [
      "Màn hình 6.8\" Dynamic AMOLED 2X",
      "Chip Snapdragon 8 Gen 3",
      "RAM 12GB, ROM 256GB",
      "Camera 200MP",
      "Pin 5000mAh"
    ]
  },
  {
    id: 3,
    name: "Xiaomi 14",
    price: 15990000,
    category: "Xiaomi",
    featured: false,
    images: [
      "https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "Cấu hình mạnh, giá tốt, màn hình đẹp.",
    specs: [
      "Màn hình 6.36\" AMOLED 120Hz",
      "Snapdragon 8 Gen 3",
      "RAM 12GB, ROM 256GB",
      "Camera Leica",
      "Pin 4610mAh, sạc nhanh 90W"
    ]
  },
  {
    id: 4,
    name: "iPhone 15",
    price: 21990000,
    category: "Apple",
    featured: false,
    images: [
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "Thiết kế Dynamic Island, chip A16 Bionic.",
    specs: [
      "Màn hình 6.1\" OLED",
      "Chip Apple A16 Bionic",
      "RAM 6GB",
      "Camera kép 48MP",
      "Pin 3349mAh"
    ]
  },
  {
    id: 5,
    name: "Samsung Galaxy A55",
    price: 8990000,
    category: "Samsung",
    featured: false,
    images: [
      "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "Smartphone tầm trung với màn hình đẹp, pin trâu.",
    specs: [
      "Màn hình 6.6\" Super AMOLED",
      "Exynos mới",
      "RAM 8GB, ROM 128GB",
      "Camera 50MP",
      "Pin 5000mAh"
    ]
  },
  {
    id: 6,
    name: "OPPO Reno 11",
    price: 10990000,
    category: "OPPO",
    featured: true,
    images: [
      "https://images.pexels.com/photos/3761437/pexels-photo-3761437.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    description: "Thiết kế mỏng nhẹ, camera chân dung đẹp.",
    specs: [
      "Màn hình 6.7\" AMOLED",
      "Chip Dimensity",
      "RAM 8GB",
      "Camera 50MP",
      "Pin 5000mAh, sạc 67W"
    ]
  }
];

const LS_KEYS = {
  PRODUCTS: "ps_products",
  USERS: "ps_users",
  CURRENT_USER: "ps_current_user",
  CART: "ps_cart",
  ORDERS: "ps_orders"
};

// ====== HÀM TIỆN ÍCH LOCALSTORAGE ======
function load(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ====== KHỞI TẠO DỮ LIỆU ======
function initData() {
  const existingProducts = load(LS_KEYS.PRODUCTS, null);
  if (!existingProducts) {
    save(LS_KEYS.PRODUCTS, SAMPLE_PRODUCTS);
  }
  const users = load(LS_KEYS.USERS, null);
  if (!users) save(LS_KEYS.USERS, []);
  if (!load(LS_KEYS.CART, null)) save(LS_KEYS.CART, []);
  if (!load(LS_KEYS.ORDERS, null)) save(LS_KEYS.ORDERS, []);
}

// ====== BIẾN TOÀN CỤC ======
let allProducts = [];
let currentUser = null;
let currentProductsPage = 1;
const PAGE_SIZE = 6;
let filteredProducts = [];

// ====== DOM ELEMENTS ======
const views = document.querySelectorAll(".view");
const navUserName = document.getElementById("navUserName");
const cartCountEl = document.getElementById("cartCount");

// View ids
const VIEW_IDS = {
  HOME: "view-home",
  PRODUCTS: "view-products",
  DETAIL: "view-product-detail",
  REGISTER: "view-register",
  LOGIN: "view-login",
  CART: "view-cart",
  CHECKOUT: "view-checkout",
  ORDER_CONFIRM: "view-order-confirmation",
  ACCOUNT: "view-account",
  CONTACT: "view-contact"
};

// ====== CHUYỂN VIEW ======
function showView(id) {
  views.forEach((v) => v.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) el.classList.add("active");
}

// Xử lý click nav
document.querySelectorAll("[data-view]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = link.getAttribute("data-view");
    handleNavigate(target);

    // Đóng menu hamburger trên mobile sau khi chọn
    const header = document.querySelector(".header");
    if (header) header.classList.remove("nav-open");
  });
});

function handleNavigate(target) {
  // Bảo vệ các trang cần đăng nhập
  const protectedViews = ["cart", "checkout", "account"];
  if (protectedViews.includes(target) && !currentUser) {
    alert("Bạn cần đăng nhập để sử dụng chức năng này.");
    showView(VIEW_IDS.LOGIN);
    return;
  }

  switch (target) {
    case "home":
      showView(VIEW_IDS.HOME);
      break;
    case "products":
      showView(VIEW_IDS.PRODUCTS);
      renderProductList();
      break;
    case "login":
      showView(VIEW_IDS.LOGIN);
      break;
    case "register":
      showView(VIEW_IDS.REGISTER);
      break;
    case "cart":
      showView(VIEW_IDS.CART);
      renderCart();
      break;
    case "checkout":
      showView(VIEW_IDS.CHECKOUT);
      renderCheckoutSummary();
      break;
    case "account":
      showView(VIEW_IDS.ACCOUNT);
      renderAccount();
      break;
    case "contact":
      showView(VIEW_IDS.CONTACT);
      break;
    default:
      showView(VIEW_IDS.HOME);
  }
}

// ====== CẬP NHẬT NAV THEO ĐĂNG NHẬP ======
function updateNav() {
  const user = currentUser;
  const loginLinks = document.querySelectorAll(".nav-login, .nav-register");
  const userEls = document.querySelectorAll(
    ".nav-user, .nav-cart, .nav-account, .nav-logout"
  );

  if (user) {
    loginLinks.forEach((el) => el.classList.add("hidden"));
    userEls.forEach((el) => el.classList.remove("hidden"));
    navUserName.textContent = user.name;
  } else {
    loginLinks.forEach((el) => el.classList.remove("hidden"));
    userEls.forEach((el) => el.classList.add("hidden"));
  }
  updateCartCount();
}

// ====== RENDER SẢN PHẨM NỔI BẬT ======
function renderFeatured() {
  const container = document.getElementById("featuredProducts");
  container.innerHTML = "";
  const featured = allProducts.filter((p) => p.featured);
  featured.forEach((p) => {
    container.appendChild(createProductCard(p));
  });
}

// ====== TẠO THẺ SẢN PHẨM ======
function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  const img = document.createElement("img");
  img.src = product.images[0];
  img.alt = product.name;

  const name = document.createElement("h3");
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatCurrency(product.price);

  const category = document.createElement("p");
  category.textContent = `Danh mục: ${product.category}`;

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const detailBtn = document.createElement("button");
  detailBtn.className = "btn-secondary";
  detailBtn.textContent = "Chi tiết";
  detailBtn.addEventListener("click", () => openProductDetail(product.id));

  const addBtn = document.createElement("button");
  addBtn.className = "btn-primary";
  addBtn.textContent = "Thêm vào giỏ";
  addBtn.addEventListener("click", () => addToCart(product.id, 1));

  actions.appendChild(detailBtn);
  actions.appendChild(addBtn);

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(price);
  card.appendChild(category);
  card.appendChild(actions);

  return card;
}

// ====== DANH SÁCH SẢN PHẨM + LỌC + PHÂN TRANG ======
function initCategoryFilter() {
  const select = document.getElementById("filterCategory");
  const categories = [...new Set(allProducts.map((p) => p.category))];
  categories.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function applyFilters() {
  const cat = document.getElementById("filterCategory").value;
  const minPrice = Number(document.getElementById("minPrice").value || 0);
  const maxPrice = Number(document.getElementById("maxPrice").value || Infinity);
  const sortBy = document.getElementById("sortBy").value;

  filteredProducts = allProducts.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (p.price < minPrice || p.price > maxPrice) return false;
    return true;
  });

  switch (sortBy) {
    case "priceAsc":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "priceDesc":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "nameAsc":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "nameDesc":
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
      break;
  }

  currentProductsPage = 1;
  renderProductList();
}

function renderProductList() {
  const container = document.getElementById("productList");
  if (!filteredProducts.length) filteredProducts = [...allProducts];

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(currentProductsPage, totalPages);

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filteredProducts.slice(start, start + PAGE_SIZE);

  container.innerHTML = "";
  if (!pageItems.length) {
    container.textContent = "Không có sản phẩm.";
  } else {
    pageItems.forEach((p) => container.appendChild(createProductCard(p)));
  }

  document.getElementById("currentPage").textContent = currentPage;
  document.getElementById("totalPages").textContent = totalPages;

  currentProductsPage = currentPage;
}

// ====== CHI TIẾT SẢN PHẨM ======
function openProductDetail(id) {
  const p = allProducts.find((x) => x.id === id);
  if (!p) return;

  const container = document.getElementById("productDetail");
  container.innerHTML = "";

  const imagesDiv = document.createElement("div");
  imagesDiv.className = "detail-images";
  p.images.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = p.name;
    imagesDiv.appendChild(img);
  });

  const infoDiv = document.createElement("div");
  infoDiv.className = "detail-info";

  const name = document.createElement("h2");
  name.textContent = p.name;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatCurrency(p.price);

  const desc = document.createElement("p");
  desc.textContent = p.description;

  const qtyLabel = document.createElement("label");
  qtyLabel.textContent = "Số lượng:";

  const qtyInput = document.createElement("input");
  qtyInput.type = "number";
  qtyInput.min = "1";
  qtyInput.value = "1";

  const addBtn = document.createElement("button");
  addBtn.className = "btn-primary";
  addBtn.textContent = "Thêm vào giỏ";
  addBtn.addEventListener("click", () =>
    addToCart(p.id, Number(qtyInput.value || 1))
  );

  const qtyGroup = document.createElement("div");
  qtyGroup.className = "detail-qty-group";
  qtyGroup.appendChild(qtyLabel);
  qtyGroup.appendChild(qtyInput);
  qtyGroup.appendChild(addBtn);

  const specsTitle = document.createElement("h3");
  specsTitle.textContent = "Thông số kỹ thuật";

  const specsList = document.createElement("ul");
  specsList.className = "detail-specs";
  p.specs.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    specsList.appendChild(li);
  });

  infoDiv.appendChild(name);
  infoDiv.appendChild(price);
  infoDiv.appendChild(desc);
  infoDiv.appendChild(qtyGroup);
  infoDiv.appendChild(specsTitle);
  infoDiv.appendChild(specsList);

  container.appendChild(imagesDiv);
  container.appendChild(infoDiv);

  // Sản phẩm liên quan
  const relatedDiv = document.createElement("div");
  relatedDiv.className = "related-products";
  const relatedTitle = document.createElement("h2");
  relatedTitle.textContent = "Sản phẩm liên quan";
  const relatedGrid = document.createElement("div");
  relatedGrid.className = "product-grid";

  const related = allProducts
    .filter((x) => x.category === p.category && x.id !== p.id)
    .slice(0, 4);
  related.forEach((rp) => relatedGrid.appendChild(createProductCard(rp)));

  if (related.length) {
    relatedDiv.appendChild(relatedTitle);
    relatedDiv.appendChild(relatedGrid);
    container.appendChild(relatedDiv);
  }

  showView(VIEW_IDS.DETAIL);
}

document.getElementById("backToProducts").addEventListener("click", () => {
  showView(VIEW_IDS.PRODUCTS);
});

// ====== GIỎ HÀNG ======
function getCart() {
  return load(LS_KEYS.CART, []);
}

function setCart(cart) {
  save(LS_KEYS.CART, cart);
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = total;
}

function addToCart(productId, qty) {
  if (!currentUser) {
    alert("Vui lòng đăng nhập trước khi thêm vào giỏ.");
    showView(VIEW_IDS.LOGIN);
    return;
  }
  qty = Math.max(1, qty);
  const cart = getCart();
  const idx = cart.findIndex((c) => c.productId === productId);
  if (idx >= 0) {
    cart[idx].qty += qty;
  } else {
    cart.push({ productId, qty });
  }
  setCart(cart);
  alert("Đã thêm vào giỏ hàng.");
}

function renderCart() {
  const container = document.getElementById("cartContent");
  const cart = getCart();
  if (!cart.length) {
    container.textContent = "Giỏ hàng trống.";
    document.getElementById("goToCheckoutBtn").disabled = true;
    return;
  }

  document.getElementById("goToCheckoutBtn").disabled = false;

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) return;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = product.images[0];

    const info = document.createElement("div");
    const title = document.createElement("div");
    title.className = "cart-item-title";
    title.textContent = product.name;

    const price = document.createElement("div");
    price.textContent = formatCurrency(product.price);

    info.appendChild(title);
    info.appendChild(price);

    const controls = document.createElement("div");
    controls.className = "cart-item-qty";

    const qtyInput = document.createElement("input");
    qtyInput.type = "number";
    qtyInput.min = "1";
    qtyInput.value = item.qty;
    qtyInput.addEventListener("change", () => {
      const newQty = Math.max(1, Number(qtyInput.value || 1));
      cart[index].qty = newQty;
      setCart(cart);
      renderCart();
    });

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn-secondary";
    removeBtn.textContent = "Xóa";
    removeBtn.style.marginLeft = "6px";
    removeBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      setCart(cart);
      renderCart();
    });

    controls.appendChild(qtyInput);
    controls.appendChild(removeBtn);

    row.appendChild(img);
    row.appendChild(info);
    row.appendChild(controls);

    container.appendChild(row);

    total += product.price * item.qty;
  });

  const totalDiv = document.createElement("div");
  totalDiv.className = "cart-total";
  totalDiv.textContent = "Tổng tiền: " + formatCurrency(total);
  container.appendChild(totalDiv);
}

// ====== THANH TOÁN ======
document.getElementById("goToCheckoutBtn").addEventListener("click", () => {
  if (!currentUser) {
    alert("Vui lòng đăng nhập.");
    showView(VIEW_IDS.LOGIN);
    return;
  }
  const cart = getCart();
  if (!cart.length) {
    alert("Giỏ hàng trống.");
    return;
  }
  showView(VIEW_IDS.CHECKOUT);
  renderCheckoutSummary();
});

function renderCheckoutSummary() {
  const container = document.getElementById("checkoutSummary");
  const cart = getCart();
  if (!cart.length) {
    container.textContent = "Không có sản phẩm để thanh toán.";
    return;
  }
  container.innerHTML = "<h2>Tóm tắt đơn hàng</h2>";
  let total = 0;

  cart.forEach((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    if (!product) return;
    const line = document.createElement("p");
    const lineTotal = product.price * item.qty;
    line.textContent = `${product.name} x ${item.qty} = ${formatCurrency(
      lineTotal
    )}`;
    container.appendChild(line);
    total += lineTotal;
  });

  const totalDiv = document.createElement("p");
  totalDiv.style.fontWeight = "700";
  totalDiv.textContent = "Tổng tiền: " + formatCurrency(total);
  container.appendChild(totalDiv);

  // fill default shipping info nếu có user
  if (currentUser) {
    document.getElementById("shipName").value = currentUser.name || "";
  }
}

// Submit checkout
document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const cart = getCart();
  if (!cart.length) {
    alert("Giỏ hàng trống.");
    return;
  }

  const name = document.getElementById("shipName").value.trim();
  const phone = document.getElementById("shipPhone").value.trim();
  const address = document.getElementById("shipAddress").value.trim();
  const msgEl = document.getElementById("checkoutMessage");
  msgEl.textContent = "";

  if (!name || !phone || !address) {
    msgEl.textContent = "Vui lòng điền đầy đủ thông tin.";
    msgEl.className = "form-message error";
    return;
  }

  const orders = load(LS_KEYS.ORDERS, []);
  const orderId = "DH" + Date.now();
  let total = 0;
  const items = cart
    .map((item) => {
      const product = allProducts.find((p) => p.id === item.productId);
      if (!product) return null;
      const lineTotal = product.price * item.qty;
      total += lineTotal;
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: item.qty,
        lineTotal
      };
    })
    .filter(Boolean);

  const newOrder = {
    id: orderId,
    userEmail: currentUser.email,
    createdAt: new Date().toLocaleString("vi-VN"),
    total,
    status: "Đang xử lý",
    items,
    shipping: { name, phone, address }
  };

  orders.push(newOrder);
  save(LS_KEYS.ORDERS, orders);

  // Xóa giỏ hàng
  setCart([]);
  // Hiển thị xác nhận
  showOrderConfirmation(newOrder);
});

function showOrderConfirmation(order) {
  const container = document.getElementById("orderConfirmationDetail");
  container.innerHTML = `
    <p>Mã đơn: <strong>${order.id}</strong></p>
    <p>Ngày đặt: <strong>${order.createdAt}</strong></p>
    <p>Trạng thái: <strong>${order.status}</strong></p>
    <h2>Chi tiết đơn hàng</h2>
  `;

  order.items.forEach((item) => {
    const p = document.createElement("p");
    p.textContent = `${item.name} x ${item.qty} = ${formatCurrency(
      item.lineTotal
    )}`;
    container.appendChild(p);
  });

  const totalP = document.createElement("p");
  totalP.style.fontWeight = "700";
  totalP.textContent = "Tổng tiền: " + formatCurrency(order.total);
  container.appendChild(totalP);

  showView(VIEW_IDS.ORDER_CONFIRM);
}

// ====== TÀI KHOẢN + LỊCH SỬ ĐƠN ======
function renderAccount() {
  const infoEl = document.getElementById("accountInfo");
  const historyEl = document.getElementById("orderHistory");

  if (!currentUser) {
    infoEl.textContent = "Bạn cần đăng nhập.";
    historyEl.innerHTML = "";
    return;
  }

  infoEl.innerHTML = `
    <p><strong>Họ tên:</strong> ${currentUser.name}</p>
    <p><strong>Email:</strong> ${currentUser.email}</p>
  `;

  const orders = load(LS_KEYS.ORDERS, []).filter(
    (o) => o.userEmail === currentUser.email
  );

  historyEl.innerHTML = "";
  if (!orders.length) {
    historyEl.textContent = "Chưa có đơn hàng nào.";
    return;
  }

  orders
    .slice()
    .reverse()
    .forEach((order) => {
      const card = document.createElement("div");
      card.className = "order-card";
      card.innerHTML = `
        <p><strong>Mã đơn:</strong> ${order.id}</p>
        <p><strong>Ngày:</strong> ${order.createdAt}</p>
        <p><strong>Tổng tiền:</strong> ${formatCurrency(order.total)}</p>
        <p><strong>Trạng thái:</strong> ${order.status}</p>
      `;
      historyEl.appendChild(card);
    });
}

// ====== ĐĂNG KÝ ======
document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const email = document
      .getElementById("regEmail")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirmPassword").value;
    const msg = document.getElementById("registerMessage");

    msg.textContent = "";
    msg.className = "form-message";

    if (!name || !email || !password || !confirm) {
      msg.textContent = "Vui lòng điền đầy đủ thông tin.";
      msg.classList.add("error");
      return;
    }
    if (password !== confirm) {
      msg.textContent = "Mật khẩu nhập lại không khớp.";
      msg.classList.add("error");
      return;
    }

    const users = load(LS_KEYS.USERS, []);
    if (users.some((u) => u.email === email)) {
      msg.textContent = "Email đã được sử dụng.";
      msg.classList.add("error");
      return;
    }

    users.push({ name, email, password });
    save(LS_KEYS.USERS, users);

    msg.textContent = "Đăng ký thành công! Chuyển sang trang đăng nhập...";
    msg.classList.add("success");

    setTimeout(() => {
      showView(VIEW_IDS.LOGIN);
    }, 1200);
  });

// ====== ĐĂNG NHẬP ======
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document
    .getElementById("loginEmail")
    .value.trim()
    .toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginMessage");
  msg.textContent = "";
  msg.className = "form-message";

  const users = load(LS_KEYS.USERS, []);
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    msg.textContent = "Email hoặc mật khẩu không đúng.";
    msg.classList.add("error");
    return;
  }

  currentUser = { name: user.name, email: user.email };
  save(LS_KEYS.CURRENT_USER, currentUser);
  updateNav();

  msg.textContent = "Đăng nhập thành công!";
  msg.classList.add("success");

  setTimeout(() => {
    showView(VIEW_IDS.HOME);
  }, 800);
});

// ====== ĐĂNG XUẤT ======
document.getElementById("logoutBtn").addEventListener("click", (e) => {
  e.preventDefault();
  currentUser = null;
  localStorage.removeItem(LS_KEYS.CURRENT_USER);
  updateNav();
  showView(VIEW_IDS.HOME);
});

// ====== TÌM KIẾM ======
document.getElementById("searchBtn").addEventListener("click", () => {
  const keyword = document
    .getElementById("searchInput")
    .value.trim()
    .toLowerCase();
  if (!keyword) {
    handleNavigate("products");
    return;
  }
  filteredProducts = allProducts.filter((p) =>
    p.name.toLowerCase().includes(keyword)
  );
  showView(VIEW_IDS.PRODUCTS);
  currentProductsPage = 1;
  renderProductList();
});

// ====== ÁP DỤNG FILTER ======
document
  .getElementById("applyFilterBtn")
  .addEventListener("click", applyFilters);

document.getElementById("prevPageBtn").addEventListener("click", () => {
  if (currentProductsPage > 1) {
    currentProductsPage--;
    renderProductList();
  }
});

document.getElementById("nextPageBtn").addEventListener("click", () => {
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE) || 1;
  if (currentProductsPage < totalPages) {
    currentProductsPage++;
    renderProductList();
  }
});

// ====== HÀM CHUNG ======
function formatCurrency(vnd) {
  return vnd.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND"
  });
}

// Ẩn / hiện header khi cuộn trang
function initHeaderScrollBehavior() {
  const header = document.querySelector(".header");
  if (!header) return;

  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    const current = window.scrollY;
    const isScrollingDown = current > lastScrollY;

    if (current > 100 && isScrollingDown) {
      header.classList.add("header-hidden");
    } else {
      header.classList.remove("header-hidden");
    }

    lastScrollY = current;
  });
}

// Toggle menu hamburger trên mobile
function initNavToggle() {
  const header = document.querySelector(".header");
  const toggleBtn = document.getElementById("navToggle");
  if (!header || !toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    header.classList.toggle("nav-open");
  });
}

// ====== KHỞI CHẠY APP ======
function initApp() {
  initData();
  allProducts = load(LS_KEYS.PRODUCTS, []);
  currentUser = load(LS_KEYS.CURRENT_USER, null);
  filteredProducts = [...allProducts];

  initCategoryFilter();
  renderFeatured();
  renderProductList();
  updateNav();
  initHeaderScrollBehavior();
  initNavToggle();

  showView(VIEW_IDS.HOME);
}

document.addEventListener("DOMContentLoaded", initApp);


