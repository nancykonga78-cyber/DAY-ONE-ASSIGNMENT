/*************************************************
 * KARIBU GROCERIES LTD - APPLICATION SCRIPT
 * This file handles:
 * - Form validation
 * - User authentication logic
 * - Business rules
 * - Use of arrays and objects
 *************************************************/

/* ================================
   USERS ARRAY (SIMULATED DATABASE)
   ================================ */

// Array to store system users
let users = [];

// Predefined director (cannot sign up)
users.push({
  username: 'director',
  password: 'director123',
  role: 'director',
});

/* ================================
   REGISTER USER FUNCTION
   ================================ */
function registerUser(event) {
  event.preventDefault(); // stop form refresh

  // Get form values
  let fullName = document.getElementById('fullName').value.trim();
  let username = document.getElementById('username').value.trim();
  let password = document.getElementById('password').value;
  let role = document.getElementById('role').value;
  let branch = document.getElementById('branch').value;

  // Password validation (must be at least 8 characters)
  if (password.length < 8) {
    alert('Password must be at least 8 characters long');
    return;
  }

  // Role restriction (Director cannot register)
  if (role === 'director') {
    alert('Director account is system controlled');
    return;
  }

  // User object
  let user = {
    fullName: fullName,
    username: username,
    password: password,
    role: role,
    branch: branch,
  };

  // Save user in array
  users.push(user);

  alert('Registration successful!');
  window.location.href = 'login.html';
}

/* ================================
   LOGIN FUNCTION
   ================================ */
function loginUser(event) {
  event.preventDefault();

  let username = document.getElementById('loginUsername').value.trim();
  let password = document.getElementById('loginPassword').value;
  let role = document.getElementById('role').value;

  // Check if user exists
  let foundUser = users.find(
    (user) =>
      user.username === username &&
      user.password === password &&
      user.role === role
  );

  if (!foundUser) {
    alert('Invalid login credentials');
    return;
  }

  // Redirect based on role
  if (role === 'manager') {
    window.location.href = 'manager.html';
  } else if (role === 'sales') {
    window.location.href = 'sales.html';
  } else if (role === 'director') {
    alert('Director can only view aggregated reports');
  }
}

/* ================================
   STOCK ARRAY (INVENTORY)
   ================================ */

// Stock array to store produce

/* ================================
   ADD PROCUREMENT (MANAGER ONLY)
   ================================ */
let stock = [];
function addProcurement(event) {
  event.preventDefault();

  let produceName = document.getElementById('produceName').value;
  let date = document.getElementById('date').value;
  let time = document.getElementById('time').value;
  let tonnage = parseInt(document.getElementById('tonnage').value);
  let cost = parseInt(document.getElementById('cost').value);
  let sellingPrice = parseInt(document.getElementById('sellingPrice').value);
  let dealerName = document.getElementById('dealerName').value.trim();
  let contact = document.getElementById('contact').value.trim();
  let branch = document.getElementById('branch').value;

  if (tonnage < 1000) {
    alert('Minimum procurement is 1000kg');
    return;
  }

  // ✅ PRODUCE TYPE (CATEGORY) IS NOW APPLIED
  let produceType;
  switch (produceName) {
    case 'Beans':
    case 'Cow peas':
    case 'G-nuts':
    case 'Soybeans':
      produceType = 'Legumes';
      break;

    case 'Maize':
      produceType = 'Cereals/Grains';
      break;

    default:
      alert('Invalid produce selected');
      return;
  }

  let produce = {
    produceName,
    produceType, // ✅ NOW WORKS
    date,
    time,
    tonnage,
    cost,
    sellingPrice,
    dealerName,
    contact,
    branch,
  };

  stock.push(produce);
  alert('Produce added successfully');
  console.log(stock);
}

/* ================================
   SALES FUNCTION
   ================================ */
function recordSale(event) {
  event.preventDefault();

  let produceName = document.getElementById('saleProduce').value.trim();
  let quantity = parseInt(document.getElementById('saleQty').value);
  let amountPaid = parseInt(document.getElementById('amountPaid').value);

  // Find produce in stock
  let produce = stock.find((item) => item.name === produceName);

  // Business rule: only sell if in stock
  if (!produce) {
    alert('Produce not available in stock');
    return;
  }

  // Business rule: prevent overselling
  if (quantity > produce.tonnage) {
    alert('Insufficient stock available');
    return;
  }

  // Reduce stock
  produce.tonnage -= quantity;

  // Notify manager if stock is finished
  if (produce.tonnage === 0) {
    alert('Stock finished! Manager notified.');
  }

  // Validate payment
  if (amountPaid < 10000) {
    alert('Amount paid must be at least UGX 10,000');
    return;
  }

  alert('Sale recorded successfully');
}

/* ================================
   CREDIT SALES FUNCTION
   ================================ */
function recordCreditSale(event) {
  event.preventDefault();

  let buyerName = document.getElementById('buyerName').value.trim();
  let nin = document.getElementById('nin').value.trim();
  let amountDue = parseInt(document.getElementById('amountDue').value);

  // NIN validation (Uganda format length check)
  if (nin.length < 14) {
    alert('Invalid National ID format');
    return;
  }

  // Amount validation
  if (amountDue < 10000) {
    alert('Amount due must be at least UGX 10,000');
    return;
  }

  alert('Credit sale recorded successfully');
}
