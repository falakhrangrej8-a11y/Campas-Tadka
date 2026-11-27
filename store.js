/* =========================================================
   CAMPUS TADKA — shared data layer (orders, students, admin)

   Everything is kept in the browser's localStorage, so the admin
   dashboard only sees data saved in the SAME browser. To use this
   across many phones/computers you need a real server: replace the
   functions in this file with fetch() calls to your backend and the
   rest of the site keeps working unchanged.
   ========================================================= */

const STORE_KEYS = {
  orders: "campusTadkaOrders",
  orderSeq: "campusTadkaOrderSeq",
  students: "campusTadkaStudents",
  loginLog: "campusTadkaLoginLog",
  feedback: "campusTadkaFeedback",
  adminSession: "campusTadkaAdminSession",
};

// ⚠️ CHANGE THESE. Anything in a front-end file can be read by anyone who
// opens the site, so this is only a demo gate, not real security.
const ADMIN_CREDENTIALS = { id: "admin", password: "scct@admin" };

const ORDER_FLOW = ["Placed", "Preparing", "Ready", "Collected"];
const ONLINE_WINDOW_MS = 3 * 60 * 1000; // a student counts as "online" if seen in the last 3 minutes

/* ---------- small helpers ---------- */

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Could not save to localStorage:", e);
  }
}

// Student names/comments are typed by users, so always escape before
// putting them into HTML.
function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function normalizeRoll(roll) {
  return String(roll || "").trim().toUpperCase();
}

/* ---------- orders ---------- */

function getOrders() {
  const orders = readJSON(STORE_KEYS.orders, []);
  return Array.isArray(orders) ? orders : [];
}

function saveOrders(orders) {
  writeJSON(STORE_KEYS.orders, orders);
}

// Sequential order numbers: CT1001, CT1002, ...
function nextOrderId() {
  const current = Number(localStorage.getItem(STORE_KEYS.orderSeq)) || 1000;
  const next = current + 1;
  localStorage.setItem(STORE_KEYS.orderSeq, String(next));
  return "CT" + next;
}

function addOrder(order) {
  const orders = getOrders();
  orders.push(order);
  saveOrders(orders);
  return order;
}

function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const order = orders.find((o) => o.orderId === orderId);
  if (!order) return null;
  order.status = status;
  order.statusHistory = order.statusHistory || [];
  order.statusHistory.push({ status, at: new Date().toISOString() });
  saveOrders(orders);
  return order;
}

function nextStatus(status) {
  const i = ORDER_FLOW.indexOf(status);
  return i >= 0 && i < ORDER_FLOW.length - 1 ? ORDER_FLOW[i + 1] : null;
}

function getOrdersForStudent(roll) {
  const key = normalizeRoll(roll);
  return getOrders().filter((o) => o.student && normalizeRoll(o.student.roll) === key);
}

/* ---------- students & login activity ---------- */

function getStudents() {
  const s = readJSON(STORE_KEYS.students, {});
  return s && typeof s === "object" && !Array.isArray(s) ? s : {};
}

function upsertStudent(user, mutate) {
  const key = normalizeRoll(user && user.roll);
  if (!key) return;
  const students = getStudents();
  const now = new Date().toISOString();
  let st = students[key];
  if (!st) {
    st = { roll: key, name: user.name, firstLoginAt: now, lastLoginAt: now, lastSeenAt: now, loginCount: 0, loggedIn: true };
    students[key] = st;
  }
  if (user.name) st.name = user.name;
  mutate(st, now);
  writeJSON(STORE_KEYS.students, students);
}

function getLoginLog() {
  const log = readJSON(STORE_KEYS.loginLog, []);
  return Array.isArray(log) ? log : [];
}

function appendLoginLog(type, user) {
  const log = getLoginLog();
  log.push({ type, name: user.name, roll: normalizeRoll(user.roll), at: new Date().toISOString() });
  writeJSON(STORE_KEYS.loginLog, log.slice(-500)); // keep the last 500 events
}

function recordStudentLogin(user) {
  upsertStudent(user, (st, now) => {
    st.loginCount += 1;
    st.lastLoginAt = now;
    st.lastSeenAt = now;
    st.loggedIn = true;
  });
  appendLoginLog("Login", user);
}

function recordStudentLogout(user) {
  upsertStudent(user, (st, now) => {
    st.loggedIn = false;
    st.lastSeenAt = now;
  });
  appendLoginLog("Logout", user);
}

// Heartbeat: called on page load and every minute while a student is on the site
function touchStudent(user) {
  upsertStudent(user, (st, now) => {
    st.lastSeenAt = now;
    st.loggedIn = true;
  });
}

function isStudentOnline(st) {
  return !!st.loggedIn && Date.now() - new Date(st.lastSeenAt).getTime() < ONLINE_WINDOW_MS;
}

/* ---------- feedback ---------- */

function getFeedback() {
  const fb = readJSON(STORE_KEYS.feedback, []);
  return Array.isArray(fb) ? fb : [];
}

/* ---------- admin session (cleared when the tab closes) ---------- */

function adminLogin(id, password) {
  if (String(id).trim() === ADMIN_CREDENTIALS.id && password === ADMIN_CREDENTIALS.password) {
    sessionStorage.setItem(STORE_KEYS.adminSession, "1");
    return true;
  }
  return false;
}

function isAdminLoggedIn() {
  try {
    return sessionStorage.getItem(STORE_KEYS.adminSession) === "1";
  } catch (e) {
    return false;
  }
}

function adminLogout() {
  sessionStorage.removeItem(STORE_KEYS.adminSession);
}

/* ---------- receipt (shared by cart, My Orders and admin) ---------- */

function renderReceiptHtml(order) {
  const lines = order.lines
    .map((l) => {
      const bits = [...(l.options || []), ...(l.extras || [])].map(escapeHtml);
      const sub = bits.length ? `<span class="receipt-line__sub">${bits.join(", ")}</span>` : "";
      return `
        <div class="receipt-line">
          <span class="receipt-line__name">${l.qty} × ${escapeHtml(l.name)}${sub}</span>
          <span>₹${l.lineTotal}</span>
        </div>`;
    })
    .join("");

  const isCash = order.paymentMethod === "Cash at counter";

  return `
    <div class="receipt__head">
      <h4>Campus Tadka</h4>
      <p>SCCT Canteen · Order Receipt</p>
      <p>${formatDate(order.placedAt)} · ${formatTime(order.placedAt)}</p>
    </div>
    <hr>
    ${lines}
    <hr>
    <div class="receipt-line"><span>Subtotal</span><span>₹${order.subtotal}</span></div>
    ${order.couponCode ? `<div class="receipt-line"><span>Coupon (${escapeHtml(order.couponCode)})</span><span>– ₹${order.discount}</span></div>` : ""}
    <div class="receipt-total"><span>${isCash ? "Total to pay" : "Total paid"}</span><span>₹${order.total}</span></div>
    <hr>
    <div class="receipt-line"><span>Student</span><span>${escapeHtml(order.student.name)} (${escapeHtml(order.student.roll)})</span></div>
    <div class="receipt-line"><span>Order ID</span><span class="order-id">#${escapeHtml(order.orderId)}</span></div>
    <div class="receipt-line"><span>Payment</span><span>${escapeHtml(order.paymentMethod)}</span></div>
    ${isCash ? `<div class="receipt__foot"><b>Please pay ₹${order.total} in cash at the counter.</b></div>` : ""}
    <div class="receipt__foot">Thank you for ordering from Campus Tadka 💛</div>
  `;
}

function closeReceiptModal() {
  const modal = document.getElementById("receiptModal");
  if (modal) modal.classList.remove("is-open");
}

// Opens a pop-up with the receipt for an order object
function openReceiptModal(order) {
  let modal = document.getElementById("receiptModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "receiptModal";
    modal.className = "modal";
    modal.innerHTML = `
      <div class="modal__box" role="dialog" aria-modal="true" aria-label="Order receipt">
        <button type="button" class="modal__close" aria-label="Close">×</button>
        <div class="receipt" id="receiptModalBody"></div>
        <div class="modal__actions">
          <button type="button" class="btn btn--outline btn--sm" data-print>🖨️ Print receipt</button>
        </div>
      </div>`;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".modal__close")) closeReceiptModal();
    });
    modal.querySelector("[data-print]").addEventListener("click", () => {
      document.body.classList.add("printing-receipt");
      window.print();
    });
    window.addEventListener("afterprint", () => document.body.classList.remove("printing-receipt"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeReceiptModal();
    });
  }
  modal.querySelector("#receiptModalBody").innerHTML = renderReceiptHtml(order);
  modal.classList.add("is-open");
  modal.querySelector(".modal__close").focus();
}
