document.addEventListener('DOMContentLoaded', () => {
    fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then(data => {
            const menuContainer = document.getElementById('menu-items');

            const foodProducts = data.products.filter(product => 
                product.category.toLowerCase().includes('groceries') ||
                product.title.toLowerCase().includes('food') ||
                product.description.toLowerCase().includes('food') ||
                product.title.toLowerCase().includes('meal') ||
                product.description.toLowerCase().includes('meal') ||
                product.title.toLowerCase().includes('snack') ||
                product.description.toLowerCase().includes('snack')
            );

            foodProducts.forEach(product => {
                const productDiv = document.createElement('div');
                productDiv.classList.add('menu-item');
                productDiv.setAttribute('data-name', product.title.toLowerCase());

                productDiv.innerHTML = `
                    <img src="${product.thumbnail}" alt="${product.title}">
                    <div>
                        <h3>${product.title} <span class="primary-text">$${product.price}</span></h3>
                        <p>${product.description}</p>
                        <input type="checkbox">
                    </div>
                `;

                menuContainer.appendChild(productDiv);
            });
        })
        .catch(err => console.error('Failed to fetch food products from API', err));
});
