<?php
session_start();

// if user not logged in, redirect back to login page
if (!isset($_SESSION['user_id'])) {
    header("Location: login.html");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Catalog — My Shop</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header>
    <h1>Product Catalog</h1>
    <div>
      <a href="cart.html" class="btn">Cart</a>
      <button id="btn-theme">Toggle Theme</button>
    </div>
  </header>

  <div class="container">
    <div class="products-grid">
      <!-- Product Card 1 -->
      <div class="card">
        <img src="https://via.placeholder.com/300x200" alt="Product A" />
        <div class="card-content">
          <h3>Product A</h3>
          <p class="price">₹100.00</p>
          <button class="btn btn-add" data-id="1" data-name="Product A" data-price="100">
            Add to Cart
          </button>
        </div>
      </div>

      <!-- Product Card 2 -->
      <div class="card">
        <img src="https://via.placeholder.com/300x200" alt="Product B" />
        <div class="card-content">
          <h3>Product B</h3>
          <p class="price">₹150.00</p>
          <button class="btn btn-add" data-id="2" data-name="Product B" data-price="150">
            Add to Cart
          </button>
        </div>
      </div>

      <!-- Product Card 3 -->
      <div class="card">
        <img src="https://via.placeholder.com/300x200" alt="Product C" />
        <div class="card-content">
          <h3>Product C</h3>
          <p class="price">₹200.00</p>
          <button class="btn btn-add" data-id="3" data-name="Product C" data-price="200">
            Add to Cart
          </button>
        </div>
      </div>

      <!-- You can add more cards following this same structure -->
    </div>
  </div>

  <script src="script.js"></script>
</body>
</html>
