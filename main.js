const API = 'https://dummyjson.com/products';
const card_wrapper = document.querySelector('.card_wrapper');



fetch(API)
    .then(res => res.json())
    .then(data => {
        console.log("Barcha Products:", data);
        console.log("Products array:", data.products);
    })
    .catch(err => console.error(err));
card_wrapper.classList.add(
    'grid',
    'grid-cols-1',
    'sm:grid-cols-2',
    'md:grid-cols-3',
    'lg:grid-cols-3',
    'gap-6',
    'p-6'
);
const GetProducts = async () => {
    try {
        const res = await fetch(API);
        const data = await res.json();

        card_wrapper.innerHTML = '';

        data.products.forEach((product) => {

            const box_card = document.createElement('div');
            box_card.className =
                "w-full bg-white p-6 border border-gray-200 rounded-lg shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow cursor-pointer";

            box_card.innerHTML = `
                <img class="rounded-t-lg mb-6 h-48 w-full object-contain"
                     src="${product.thumbnail}"
                     alt="${product.title}" />

                <div>
                    <div class="flex items-center space-x-3 mb-4">
                        <span class="text-yellow-400">
                            ${'★'.repeat(Math.round(product.rating))}
                            <span class="text-gray-400">
                                ${'☆'.repeat(5 - Math.round(product.rating))}
                            </span>
                        </span>
                        <span class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                            ${product.rating}
                        </span>
                    </div>

                    <h5 class="text-lg text-gray-900 font-semibold h-12 overflow-hidden mb-4">
                        ${product.title}
                    </h5>

                    <div class="flex items-center justify-between mt-auto">
                        <span class="text-2xl font-extrabold text-gray-900">
                            $${product.price}
                        </span>

                        <button type="button"
                            class="addBtn text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-xs px-3 py-2">
                            View
                        </button>
                    </div>
                </div>
            `;

            // Tugma bosilganda detail page ga o'tadi
            box_card.querySelector(".addBtn").onclick = (e) => {
                e.stopPropagation();
                CheckIDAndSaveStorage(product.id);
            };

            card_wrapper.appendChild(box_card);
        });

    } catch (err) {
        console.error("Xatolik yuz berdi:", err);
    }
};

const CheckIDAndSaveStorage = (id) => {
    localStorage.setItem("selectedProductId", id);
    window.location.href = "./productDetail.html";
};


GetProducts();