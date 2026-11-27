# Campus Tadka — SCCT Canteen Ordering Website

Student site + admin dashboard for the SCCT canteen: a 36-item menu with
flavours/sizes/fillings, student login, cart with coupons, mock online
payment, receipts, live order tracking for students, and an admin
dashboard for the canteen staff.

## Files

```
campus-tadka/
├── index.html      Home page
├── menu.html        Full menu — choose options/extras, add to cart
├── login.html       Student login
├── cart.html        Cart, coupon, payment & receipt (login required to pay)
├── orders.html      NEW  My Orders — live status tracker + receipts
├── feedback.html    Feedback form with star rating
├── admin.html       NEW  Admin dashboard (staff only)
├── css/style.css    All styling
└── js/
    ├── data.js       Menu items, prices, option groups, coupons
    ├── store.js      NEW  Data layer: orders, students, login log, admin session, receipts
    ├── cart.js       Cart logic and placeOrder()
    └── main.js       Shared UI (nav, ticker, login state, "online" heartbeat)
```

## How to run

1. Open the `campus-tadka` folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html` → **Open with Live Server**.

## Trying the admin dashboard

1. Open the student site and log in (any name/roll no./password works — demo).
2. Open `http://127.0.0.1:5500/admin.html` in **another tab of the same browser**.
3. Admin login: **ID `admin`  ·  password `scct@admin`**
   (change it in `js/store.js` → `ADMIN_CREDENTIALS`).
4. Place an order as a student — it pops up on the admin tab within seconds
   with a 🔔 alert and sound.

### What the admin can see and do

| Tab | What it shows |
|---|---|
| **Orders** | Every order: order number, student name + roll no., time, every item with chosen options/extras, subtotal, coupon, total, payment method (and "collect cash" for pay-at-counter). Move each order **Placed → Preparing → Ready → Collected**, or **Cancel** it. Search, filter by status/date, open or print the **receipt**, and **export everything to CSV**. "Active" view lists orders oldest-first = cooking order. |
| **Students** | Everyone who logged in: name, roll no., online now / last seen, number of logins, first & last login, orders placed, total spent. |
| **Login activity** | Log of every login and logout with time. |
| **Feedback** | All feedback with star rating, comments, student and the order. |
| **Insights** | Top-selling items, payment methods, coupons used (and money saved), busiest hours. |

Top cards show today's orders/revenue, active orders, students online,
average rating and all-time revenue.

### What changed for students

- You must **log in before paying**, so every order is tied to a student (the cart is kept while they log in).
- **My Orders** page: live status tracker (Placed → Preparing → Ready → Collected), "your order is ready" message, receipts.
- Order numbers are now sequential (CT1001, CT1002, …).
- UPI ID / card details are validated (card details are never saved).

## ⚠️ Important: this is a browser-only demo

All data lives in the browser's `localStorage`. That means:

- The admin dashboard only sees orders made **in the same browser** on the same computer
  (e.g. a canteen counter PC/kiosk, or the two-tab demo above). Orders placed on students'
  own phones are stored on *their* phones and the admin can't see them.
- The admin password sits in a front-end file, so it is a demo gate, **not real security**.
- Login and payment are demos (nothing is verified, no money moves).

To run this for real, you need a small **backend + database** (e.g. Node.js + Express +
SQLite/MongoDB) with student accounts, a payment gateway (Razorpay/Stripe) and a secure admin
login. `js/store.js` is the single place that reads/writes data, so the rest of the site
can stay as it is — you replace those functions with `fetch()` calls to your server.

## Coupon codes

`WELCOME10`, `CANTEEN50`, `TADKA20`, `SCCT123`, `OES15`, `SPECIAL06`, `ILOVECT`
(edit in `js/data.js`).
