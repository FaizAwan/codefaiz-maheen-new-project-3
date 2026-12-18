/* --------- हेल्पर फंक्शन ------------- */
const STORAGE_KEY = 'ebookStoreBooks';

function getBooks(){
    return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');
}
function saveBooks(arr){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

/* --------- टेबल रेंडर ------------- */
function renderTable(){
    const tbody = document.querySelector('#book-table tbody');
    tbody.innerHTML = '';
    const books = getBooks();
    books.forEach(b=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${b.title}</td>
            <td>${b.author}</td>
            <td>₹${b.price}</td>
            <td>
                <button class="action-btn edit" data-id="${b.id}">संपादित करें</button>
                <button class="action-btn delete" data-id="${b.id}">हटाएँ</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

/* --------- फ़ॉर्म हैंडलिंग ------------- */
function resetForm(){
    document.getElementById('book-id').value = '';
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
    document.getElementById('price').value = '';
    document.getElementById('image').value = '';
}
function fillForm(book){
    document.getElementById('book-id').value = book.id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('price').value = book.price;
    document.getElementById('image').value = book.image;
}

/* --------- इवेंट बाइंडिंग ------------- */
document.addEventListener('DOMContentLoaded',()=>{
    renderTable();

    // Save / Update
    document.getElementById('book-form').addEventListener('submit', e=>{
        e.preventDefault();
        const id = document.getElementById('book-id').value;
        const title = document.getElementById('title').value.trim();
        const author = document.getElementById('author').value.trim();
        const price = parseFloat(document.getElementById('price').value);
        const image = document.getElementById('image').value.trim();

        let books = getBooks();
        if(id){ // update
            const idx = books.findIndex(b=>b.id===parseInt(id));
            if(idx>-1){
                books[idx] = {id:parseInt(id), title, author, price, image};
            }
        }else{ // new
            const newId = books.length? Math.max(...books.map(b=>b.id))+1 : 1;
            books.push({id:newId, title, author, price, image});
        }
        saveBooks(books);
        renderTable();
        resetForm();
    });

    // Reset button
    document.getElementById('reset-form').addEventListener('click', resetForm);

    // Edit / Delete buttons in table
    document.querySelector('#book-table tbody').addEventListener('click', e=>{
        if(e.target.classList.contains('edit')){
            const id = parseInt(e.target.dataset.id);
            const book = getBooks().find(b=>b.id===id);
            if(book) fillForm(book);
        }
        if(e.target.classList.contains('delete')){
            const id = parseInt(e.target.dataset.id);
            let books = getBooks().filter(b=>b.id!==id);
            saveBooks(books);
            renderTable();
        }
    });
});