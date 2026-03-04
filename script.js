fetch('products.json')
  .then(response => response.json())
  .then(data => {
    const productList = document.getElementById('product-list');

    data.forEach(product => {
      const div = document.createElement('div');
      div.classList.add('product', product.category);

      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <a href="https://wa.me/918657850724?text=Hi,%20I%20want%20to%20order%20${encodeURIComponent(product.name)}%20₹${product.price}" target="_blank">
          Order on WhatsApp
        </a>
      `;

      productList.appendChild(div);
    });
  });

function filterProducts(category) {
  const products = document.querySelectorAll('.product');
  products.forEach(product => {
    if (category === 'all' || product.classList.contains(category)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}
