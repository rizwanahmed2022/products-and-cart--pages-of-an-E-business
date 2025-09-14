const products = [
  { name: "Wireless Mouse", price: 25.99, description: "Ergonomic wireless mouse with long battery life.", quantity: 1 },
  { name: "Bluetooth Headphones", price: 59.99, description: "Over-ear headphones with active noise cancellation.", quantity: 1 },
  { name: "Mechanical Keyboard", price: 89.99, description: "RGB backlit keyboard with tactile switches.", quantity: 1 },
  { name: "Smartwatch", price: 149.99, description: "Water-resistant smartwatch with fitness tracking.", quantity: 1 },
  { name: "USB-C Hub", price: 29.99, description: "Compact USB-C hub with HDMI and USB 3.0 ports.", quantity: 1 },
  { name: "4K Monitor", price: 299.99, description: "Ultra HD monitor with vibrant colors and slim bezel.", quantity: 1 },
  { name: "Gaming Chair", price: 199.99, description: "Comfortable gaming chair with lumbar support.", quantity: 1 },
  { name: "Webcam 1080p", price: 49.99, description: "HD webcam with built-in microphone for streaming.", quantity: 1 },
  { name: "Portable SSD", price: 119.99, description: "Fast and durable external solid state drive.", quantity: 1 },
  { name: "Laptop Stand", price: 34.99, description: "Adjustable aluminum stand for better ergonomics.", quantity: 1 },
  { name: "Wireless Charger", price: 19.99, description: "Fast wireless charging pad compatible with all devices.", quantity: 1 },
  { name: "Noise Cancelling Earbuds", price: 79.99, description: "Compact earbuds with excellent sound and ANC.", quantity: 1 },
  { name: "Tablet 10-inch", price: 199.99, description: "Android tablet with high-res display and long battery.", quantity: 1 },
  { name: "Smart LED Bulb", price: 14.99, description: "WiFi-enabled LED bulb with app and voice control.", quantity: 1 },
  { name: "Graphic Drawing Tablet", price: 89.99, description: "Digital pen tablet for artists and designers.", quantity: 1 },
  { name: "Mini Projector", price: 139.99, description: "Portable projector with HDMI and USB support.", quantity: 1 },
  { name: "Wireless Speaker", price: 49.99, description: "Bluetooth speaker with rich bass and clear treble.", quantity: 1 },
  { name: "Action Camera", price: 99.99, description: "Waterproof 4K action cam with wide-angle lens.", quantity: 1 },
  { name: "Fitness Tracker", price: 44.99, description: "Lightweight tracker with heart rate and step count.", quantity: 1 },
  { name: "Laptop Backpack", price: 59.99, description: "Durable backpack with padded laptop compartment.", quantity: 1 }
];




const cantainer = document.querySelector('#cantainer')

for (let i = 0; i < products.length; i++) {

    cantainer.innerHTML += `

    <div class="w-[350px] p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <a href="#">
        <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            ${products[i].name}
        </h5>
    </a>
    <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
            ${products[i].description}
    </p>
    <p class="mb-3 font-normal text-white">
            ${products[i].price}
    </p>
    <p onclick="addToCart(${i})" class="inline-flex cursor-pointer items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
        Add to cart
    </p>

    </div>
    
    `
}


const cartItems = []

function addToCart(n){
    const existingProduct = cartItems.find(item => item.name === products[n].name);

    if(existingProduct){
        existingProduct.quantity += 1;
    }else{        
        cartItems.push({ ...products[n] });
    }
    console.log(cartItems);
}


function gotToCart(){
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    window.location = "cart.html";
}
function searchbar() {
    const searchInput = document.querySelector('input').value.toLowerCase();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().startsWith(searchInput)
    );

    if(filteredProducts.length == 0){
        cantainer.innerHTML = "No Search Results"
    }else{

        cantainer.innerHTML = '';
        for (let i = 0; i < filteredProducts.length; i++) {
            cantainer.innerHTML += `
        <div class="w-[350px] p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
            <h5 class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                ${filteredProducts[i].name}
            </h5>
        </a>
        <p class="mb-3 font-normal text-gray-700 dark:text-gray-400">
                ${filteredProducts[i].description}
        </p>
        <p class="mb-3 font-normal text-white">
                ${filteredProducts[i].price}
                </p>
                <p onclick="addToCart(${products.indexOf(filteredProducts[i])})" class="inline-flex cursor-pointer items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                Add to cart
                </p>
                </div>
                `;
            }
        }
}