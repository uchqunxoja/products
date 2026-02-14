const productID = localStorage.getItem('selectedProductId');

if (!productID) {
    window.location.href = './index.html';
}

const API = `https://dummyjson.com/products/${productID}`;


const product_title = document.querySelector('.product_title');
const product_img = document.querySelector('.product_img');
const product_desc = document.querySelector('.product_desc');
const product_price = document.querySelector('.product_price');
const product_brand = document.querySelector('.product_brand');
const product_stock = document.querySelector('.product_stock');
const product_cat = document.querySelector('.product_cat');
const product_rating = document.querySelector('.product_rating');
const reviews_container = document.querySelector('.reviews_container');

const warranty_el = document.querySelector('.warranty');
const shipping_el = document.querySelector('.shipping');
const return_el = document.querySelector('.return_policy');
const dimensions_el = document.querySelector('.dimensions');
const discount_el = document.querySelector('.discount');

fetch(API)
    .then(res => {
        if (!res.ok) throw new Error("Mahsulot topilmadi");
        return res.json();
    })
    .then(data => {

        product_title.textContent = data.title;
        product_img.src = data.thumbnail;
        product_desc.textContent = data.description;
        product_price.textContent = "$" + data.price;
        product_brand.textContent = data.brand || "Brendsiz";
        product_stock.textContent = `Omborda: ${data.stock} ta bor`;
        product_cat.textContent = data.category;
        product_rating.textContent = `⭐ ${data.rating}`;

     
        if (warranty_el) warranty_el.textContent = "Kafolat: " + data.warrantyInformation;
        if (shipping_el) shipping_el.textContent = "Yetkazib berish: " + data.shippingInformation;
        if (return_el) return_el.textContent = "Qaytarish: " + data.returnPolicy;
        
        if (dimensions_el) {
            const dim = data.dimensions;
            dimensions_el.textContent = `O'lchamlari: ${dim.width} x ${dim.height} x ${dim.depth} cm`;
        }
        
        if (discount_el) discount_el.textContent = `Chegirma: ${data.discountPercentage}%`;

    
        reviews_container.innerHTML = ""; 
        if (data.reviews && data.reviews.length > 0) {
            data.reviews.forEach(review => {
                const reviewCard = document.createElement('div');
                reviewCard.className = "bg-white p-4 rounded-xl border border-gray-200 shadow-sm mt-3";
                reviewCard.innerHTML = `
                    <div class="flex justify-between mb-2">
                        <span class="font-bold text-gray-800">${review.reviewerName}</span>
                        <span class="text-yellow-500 font-bold">⭐ ${review.rating}</span>
                    </div>
                    <p class="text-gray-600 text-sm italic">"${review.comment}"</p>
                    <p class="text-xs text-gray-400 mt-2">${new Date(review.date).toLocaleDateString()}</p>
                `;
                reviews_container.appendChild(reviewCard);
            });
        } else {
            reviews_container.innerHTML = `<p class="text-gray-500">Hozircha fikrlar mavjud emas.</p>`;
        }
    })
    .catch(err => {
        console.error("Xatolik:", err);
        document.body.innerHTML = `<div class="text-center p-20"><h1>Xatolik: ${err.message}</h1><button onclick="goBack()" class="bg-blue-500 text-white px-4 py-2 rounded">Orqaga</button></div>`;
    });

const goBack = () => {
    window.location.href = './index.html';
};