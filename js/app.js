/* --------- डेटा लोड / सेव ------------- */
const STORAGE_KEY = 'ebookStoreBooks';
const CART_KEY = 'ebookCart';

function getBooks() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
    // डेमो डेटा (पहली बार)
    const demo = [
        {id:1,title:'हिन्दी में प्रोग्रामिंग',author:'अजय शर्मा',price:199, image:'https://picsum.photos/200/250?random=1'},
        {id:2,title:'जावास्क्रिप्ट गाइड',author:'रवि कुमारी',price:299, image:'https://picsum.photos/200/250?random=2'},
        {id:3,title:'वेब डिजाइन बेसिक्स',author:'सिता सिंह',price:149, image:'https://picsum.photos/200/250?random=3'}
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
    return demo;
}

function saveBooks(arr){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

/* --------- कार्ट फंक्शन ------------- */
function getCart(){
    return JSON.parse(localStorage.getItem(CART_KEY)||'[]');
}
function saveCart(arr){
    localStorage.setItem(CART_KEY, JSON.stringify(arr));
}

/* --------- UI रेंडरिंग ------------- */
function renderBooks(){
    const books = getBooks();
    const container = document.getElementById('book-list');
    container.innerHTML = '';
    books.forEach(b=>{
        const card = document.createElement('div');
        card.className='book-card';
        card.innerHTML = `
            <img src="${b.image}" alt="${b.title}">
            <h3>${b.title}</h3>
            <p>लेखक: ${b.author}</p>
            <p>कीमत: ₹${b.price}</p>
            <button data-id="${b.id}">कार्ट में जोड़ें</button>
        `;
        container.appendChild(card);
    });
}

/* --------- कार्ट ऑपरेशन ------------- */
function updateCartCount(){
    const count = getCart().length;
    document.getElementById('cart-count').textContent = count;
}
function addToCart(id){
    const books = getBooks();
    const book = books.find(b=>b.id===id);
    if(!book) return;
    const cart = getCart();
    cart.push(book);
    saveCart(cart);
    updateCartCount();
}
function showCart(){
    const modal = document.getElementById('cart-modal');
    const list = document.getElementById('cart-items');
    const cart = getCart();
    list.innerHTML = '';
    if(cart.length===0){
        list.innerHTML = '<li>कार्ट खाली है</li>';
    }else{
        cart.forEach((item,i)=>{
            const li = document.createElement('li');
            li.textContent = `${item.title} - ₹${item.price}`;
            list.appendChild(li);
        });
    }
    modal.classList.remove('hidden');
}
function clearCart(){
    saveCart([]);
    updateCartCount();
    showCart();
}

/* --------- इवेंट बाइंडिंग ------------- */
document.addEventListener('DOMContentLoaded',()=>{
    renderBooks();
    updateCartCount();

    // Add to cart buttons
    document.getElementById('book-list').addEventListener('click', e=>{
        if(e.target.tagName==='BUTTON'){
            const id = parseInt(e.target.dataset.id);
            addToCart(id);
        }
    });

    // Cart icon
    document.getElementById('cart-icon').addEventListener('click', showCart);
    document.getElementById('close-cart').addEventListener('click',()=>{
        document.getElementById('cart-modal').classList.add('hidden');
    });
    document.getElementById('clear-cart').addEventListener('click', clearCart);
});