document.addEventListener("DOMContentLoaded", function() {
  const forwardButton = document.getElementById("forward-button");
  const furtherButton = document.getElementById("further-button");
  const carousel = document.querySelector(".carousel");
  const productCards = document.querySelectorAll(".product-card");
  const totalProducts = productCards.length;
  let currentIndex = 0;

  forwardButton.addEventListener("click", function(e) {
    e.preventDefault();
    if (currentIndex < totalProducts - 1) {
      currentIndex++;
      carousel.style.transform = `translateX(-${currentIndex * 33.333}%)`;
    }
  });

  furtherButton.addEventListener("click", function(e) {
    e.preventDefault();
    if (currentIndex > 0) {
      currentIndex--;
      carousel.style.transform = `translateX(-${currentIndex * 33.333}%)`;
    }
  });

  const favoriteButtons = document.querySelectorAll(".favorite-button");

  favoriteButtons.forEach(button => {
    button.addEventListener("click", function() {
      this.classList.toggle("active");
    });
  });
});


const products = [
  { name: 'Adidas Campus', price: 154, type: 'Sneakers', size: '9', width: 'Regular', color: 'Black', brand: 'Adidas', model: 'Campus', material: 'Leather', image: 'img/Shoes/Adidas Campus.png' },
  { name: 'New Balance 9060', price: 205, type: 'Sneakers', size: '10', width: 'Wide', color: 'White', brand: 'New Balance', model: '9060', material: 'Synthetic', image: 'img/Shoes/New Balance 9060.png' },
  { name: 'Nike Air Force 1 Tiffany', price: 224, type: 'Sneakers', size: '8', width: 'Regular', color: 'Black', brand: 'Nike', model: 'Air Force 1', material: 'Leather', image: 'img/Shoes/Nike Air Force 1 Low Tiffany.png' },
  { name: 'New Balance 530', price: 122, type: 'Sneakers', size: '7', width: 'Narrow', color: 'White', brand: 'New Balance', model: '530', material: 'Synthetic', image: 'img/Shoes/New Balance 530.png' },
  { name: 'Nike Air Max Plus 3', price: 197, type: 'Sneakers', size: '9', width: 'Regular', color: 'Black', brand: 'Nike', model: 'Air Max Plus 3', material: 'Synthetic', image: 'img/Shoes/Nike Air Max Plus 3.png' },
  { name: 'Salomon XT-6 Clear', price: 189, type: 'Sneakers', size: '10', width: 'Wide', color: 'White', brand: 'Salomon', model: 'XT-6', material: 'Synthetic', image: 'img/Shoes/Salomon XT-6 Clear.png' },
  { name: 'Nike Air More Uptempo', price: 152, type: 'Sneakers', size: '8', width: 'Regular', color: 'Black', brand: 'Nike', model: 'Air More Uptempo', material: 'Leather', image: 'img/Shoes/Nike Air More Uptempo.png' },
  { name: 'Nike Air Flight 89', price: 129, type: 'Sneakers', size: '7', width: 'Narrow', color: 'White', brand: 'Nike', model: 'Air Flight 89', material: 'Synthetic', image: 'img/Shoes/Nike Air Flight 89.png' },
  { name: 'Nike SB Dunk Low x Grateful Dead', price: 187, type: 'Sneakers', size: '9', width: 'Wide', color: 'Black', brand: 'Nike', model: 'SB Dunk Low', material: 'Leather', image: 'img/Shoes/Nike SB Dunk Low x Grateful Dead.png' },
  { name: 'Asics Gel-1130', price: 139, type: 'Sneakers', size: '7', width: 'Regular', color: 'White', brand: 'Asics', model: 'Gel-1130', material: 'Synthetic', image: 'img/Shoes/Asics Gel-1130.png' },
  { name: 'Adidas Forum White', price: 155, type: 'Sneakers', size: '10', width: 'Narrow', color: 'White', brand: 'Adidas', model: 'Forum', material: 'Leather', image: 'img/Shoes/Adidas Forum Low.png' },
  { name: 'Vans Knu Skool', price: 202, type: 'Sneakers', size: '8', width: 'Regular', color: 'Black', brand: 'Vans', model: 'Knu Skool', material: 'Synthetic', image: 'img/Shoes/Vans KNU Skool.png' },
  // Add 6 more products similarly
];

let visibleProducts = 6;

const productList = document.querySelector('.product-list');
const loadMoreButton = document.getElementById('load-more');
const allLoadedMessage = document.getElementById('all-loaded-message');

function renderProducts(productsToRender) {
  productList.innerHTML = '';
  productsToRender.forEach(product => {
      const productContainer = document.createElement('div');
      productContainer.className = 'product';
      productContainer.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <div class="product-info">
              <h3>${product.name}</h3>
              <div class="price">$${product.price.toFixed(2)}</div>
              <div class="details">
                  Type: ${product.type} <br>
                  Size: ${product.size} <br>
                  Width: ${product.width} <br>
                  Color: ${product.color} <br>
                  Brand: ${product.brand} <br>
                  Model: ${product.model} <br>
                  Material: ${product.material}
              </div>
          </div>
      `;
      productList.appendChild(productContainer);
  });
}

function filterProducts() {
  const filters = {
      type: document.getElementById('type').value,
      size: document.getElementById('size').value,
      width: document.getElementById('width').value,
      color: document.getElementById('color').value,
      brand: document.getElementById('brand').value,
      model: document.getElementById('model').value,
      material: document.getElementById('material').value,
      minPrice: parseFloat(document.getElementById('min-price').value),
      maxPrice: parseFloat(document.getElementById('max-price').value),
      sort: document.getElementById('sort').value,
  };

  let filteredProducts = products.filter(product => {
      return (!filters.type || product.type === filters.type) &&
             (!filters.size || product.size === filters.size) &&
             (!filters.width || product.width === filters.width) &&
             (!filters.color || product.color === filters.color) &&
             (!filters.brand || product.brand === filters.brand) &&
             (!filters.model || product.model === filters.model) &&
             (!filters.material || product.material === filters.material) &&
             (product.price >= filters.minPrice && product.price <= filters.maxPrice);
  });

  if (filters.sort === 'price-asc') {
      filteredProducts.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price-desc') {
      filteredProducts.sort((a, b) => b.price - a.price);
  } else if (filters.sort === 'alpha') {
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderProducts(filteredProducts.slice(0, visibleProducts));

  if (visibleProducts >= filteredProducts.length) {
      loadMoreButton.style.display = 'none';
      allLoadedMessage.style.display = 'block';
  } else {
      loadMoreButton.style.display = 'block';
      allLoadedMessage.style.display = 'none';
  }
}

document.querySelectorAll('.filter').forEach(filter => {
  filter.addEventListener('change', filterProducts);
});

document.querySelectorAll('.price-input').forEach(input => {
  input.addEventListener('input', (e) => {
      const minPrice = parseFloat(document.getElementById('min-price').value);
      const maxPrice = parseFloat(document.getElementById('max-price').value);
      if (minPrice > maxPrice) {
          if (e.target.id === 'min-price') {
              document.getElementById('max-price').value = minPrice;
          } else {
              document.getElementById('min-price').value = maxPrice;
          }
      }
      filterProducts();
  });
});

document.getElementById('min-price-range').addEventListener('input', (e) => {
  const minRangeValue = parseFloat(e.target.value);
  const maxRangeValue = parseFloat(document.getElementById('max-price-range').value);
  if (minRangeValue > maxRangeValue) {
      document.getElementById('max-price-range').value = minRangeValue;
  }
  document.getElementById('min-price').value = minRangeValue;
  filterProducts();
});

document.getElementById('max-price-range').addEventListener('input', (e) => {
  const maxRangeValue = parseFloat(e.target.value);
  const minRangeValue = parseFloat(document.getElementById('min-price-range').value);
  if (maxRangeValue < minRangeValue) {
      document.getElementById('min-price-range').value = maxRangeValue;
  }
  document.getElementById('max-price').value = maxRangeValue;
  filterProducts();
});

loadMoreButton.addEventListener('click', () => {
  visibleProducts += 6;
  filterProducts();
});

document.querySelector('.filter-toggle-btn').addEventListener('click', () => {
  document.querySelector('.filter-sidebar').classList.toggle('show');
});

renderProducts(products.slice(0, visibleProducts));


// script.js


