
/* =========================================================
   CAMPUS TADKA — Cart Engine + Supabase Orders
   ========================================================= */

const CART_KEY = "campusTadkaCart";
const COUPON_KEY = "campusTadkaCoupon";

/* ---------- Cart helpers ---------- */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function lineUnitPrice(line) {
  const extras = (line.extras || []).reduce(
    (sum, item) => sum + Number(item.price || 0), 0
  );
  const options = (line.options || []).reduce(
    (sum, item) => sum + Number(item.priceDelta || 0), 0
  );
  return Number(line.basePrice || 0) + extras + options;
}

function lineTotal(line) {
  return lineUnitPrice(line) * Number(line.qty || 0);
}

function cartCount() {
  return getCart().reduce((sum, line) => sum + Number(line.qty || 0), 0);
}

function cartSubtotal() {
  return getCart().reduce((sum, line) => sum + lineTotal(line), 0);
}

/* ---------- Add items ---------- */

function addToCart(itemId, extraIds = [], chosenOptions = {}, qty = 1) {
  const found = MENU_INDEX[itemId];
  if (!found) return;

  const item = found.item;
  const chosenExtras = (item.extras || []).filter(
    extra => extraIds.includes(extra.id)
  );

  const optionLines = [];

  (item.optionGroups || []).forEach(group => {
    const pickedId = chosenOptions[group.id] || group.default;
    const option = (group.options || []).find(o => o.id === pickedId);

    if (option) {
      optionLines.push({
        groupId: group.id,
        groupLabel: group.label,
        optionId: option.id,
        optionName: option.name,
        priceDelta: Number(option.priceDelta || 0)
      });
    }
  });

  const extraKey = chosenExtras.map(e => e.id).sort().join(",");
  const optionKey = optionLines
    .map(o => o.groupId + ":" + o.optionId)
    .sort().join(",");

  const cart = getCart();

  const existing = cart.find(line =>
    line.itemId === itemId &&
    (line.extras || []).map(e => e.id).sort().join(",") === extraKey &&
    (line.options || [])
      .map(o => o.groupId + ":" + o.optionId)
      .sort().join(",") === optionKey
  );

  if (existing) {
    existing.qty += Number(qty);
  } else {
    cart.push({
      lineId: itemId + "-" + Date.now() + "-" +
        Math.floor(Math.random() * 1000),
      itemId: item.id,
      name: item.name,
      basePrice: Number(item.price),
      qty: Number(qty),
      extras: chosenExtras,
      options: optionLines
    });
  }

  saveCart(cart);
  showToast(item.name + " added to cart");
}

function removeLine(lineId) {
  saveCart(getCart().filter(line => line.lineId !== lineId));
}

function setLineQty(lineId, qty) {
  const cart = getCart();
  const line = cart.find(item => item.lineId === lineId);
  if (!line) return;

  if (Number(qty) <= 0) {
    removeLine(lineId);
    return;
  }

  line.qty = Number(qty);
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  localStorage.removeItem(COUPON_KEY);
  updateCartBadge();
}

/* ---------- Coupons ---------- */

function getAppliedCoupon() {
  return localStorage.getItem(COUPON_KEY) || "";
}

function applyCouponCode(code) {
  const upper = String(code || "").trim().toUpperCase();
  const coupon = COUPONS[upper];
  const subtotal = cartSubtotal();

  if (!coupon) {
    return { ok: false, message: "That coupon code isn't valid." };
  }

  if (subtotal < coupon.minOrder) {
    return {
      ok: false,
      message: `Add ₹${coupon.minOrder - subtotal} more to use this coupon.`
    };
  }

  localStorage.setItem(COUPON_KEY, upper);

  return {
    ok: true,
    message: `"${upper}" applied — ${coupon.label}.`
  };
}

function removeCoupon() {
  localStorage.removeItem(COUPON_KEY);
}

function computeDiscount(subtotal) {
  const coupon = COUPONS[getAppliedCoupon()];
  if (!coupon || subtotal < coupon.minOrder) return 0;

  if (coupon.type === "flat") {
    return Math.min(Number(coupon.value), subtotal);
  }

  let discount = Math.round(subtotal * (Number(coupon.value) / 100));

  if (coupon.maxDiscount) {
    discount = Math.min(discount, Number(coupon.maxDiscount));
  }

  return discount;
}

/* ---------- Supabase order placement ---------- */

async function placeOrder(paymentMethod) {
  if (typeof supabaseClient === "undefined") {
    throw new Error("Database connection is missing. Please reload the page.");
  }

  const cart = getCart();

  if (!cart.length) {
    throw new Error("Your cart is empty.");
  }

  const user = typeof getUser === "function" ? getUser() : null;

  if (!user || !user.name || !user.roll) {
    throw new Error("Please log in with your student details before ordering.");
  }

  const subtotal = cartSubtotal();
  const discount = computeDiscount(subtotal);
  const couponCode = getAppliedCoupon();
  const now = new Date().toISOString();

  const order = {
    orderId: nextOrderId(),
    placedAt: now,
    status: "Placed",
    statusHistory: [{ status: "Placed", at: now }],
    student: {
      name: user.name,
      roll: normalizeRoll(user.roll)
    },
    paymentMethod,
    couponCode: couponCode || null,
    lines: cart.map(line => ({
      name: line.name,
      qty: Number(line.qty),
      unitPrice: lineUnitPrice(line),
      lineTotal: lineTotal(line),
      extras: (line.extras || []).map(e => e.name),
      options: (line.options || []).map(o => o.optionName)
    })),
    subtotal,
    discount,
    total: subtotal - discount
  };

  /*
    Store all receipt details in the existing JSONB "items" column.
    This avoids needing extra database columns for coupon/subtotal.
  */
  const row = {
    order_number: order.orderId,
    student_name: order.student.name,
    roll_number: order.student.roll,
    items: {
      lines: order.lines,
      subtotal: order.subtotal,
      discount: order.discount,
      couponCode: order.couponCode,
      statusHistory: order.statusHistory
    },
    total: order.total,
    payment_method: order.paymentMethod,
    payment_status: "Pending",
    order_status: order.status
  };

  const { error } = await supabaseClient
    .from("orders")
    .insert([row]);

  if (error) {
    console.error("Could not save order:", error);
    throw new Error(
      "Order save nahi hua. Internet/database permissions check karke dobara try karein."
    );
  }

  // Keep a local copy for compatibility with existing site features.
  if (typeof addOrder === "function") {
    addOrder(order);
  }

  return order;
}

/* ---------- Cart badge ---------- */

function updateCartBadge() {
  document.querySelectorAll("[data-cart-count]").forEach(element => {
    element.textContent = cartCount();
  });
}

/* ---------- Toast ---------- */

let toastTimer = null;

function showToast(message) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
