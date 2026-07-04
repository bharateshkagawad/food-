const items = [
  {id:1,name:'Margherita Pizza',desc:'Tomato, mozzarella, basil',price:8.99,img:'https://via.placeholder.com/400x300?text=Pizza'},
  {id:2,name:'Cheeseburger',desc:'Beef patty, cheese, lettuce',price:7.5,img:'https://via.placeholder.com/400x300?text=Burger'},
  {id:3,name:'Sushi Box',desc:'Assorted fresh sushi',price:12.0,img:'https://via.placeholder.com/400x300?text=Sushi'},
  {id:4,name:'Caesar Salad',desc:'Romaine, dressing, parmesan',price:6.75,img:'https://via.placeholder.com/400x300?text=Salad'},
  {id:5,name:'Spicy Ramen',desc:'Noodles, broth, chili oil',price:9.25,img:'https://via.placeholder.com/400x300?text=Ramen'},
  {id:6,name:'Chocolate Cake',desc:'Rich dark chocolate',price:4.5,img:'https://via.placeholder.com/400x300?text=Cake'}
];

const menuEl = document.getElementById('menu');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const placeOrderBtn = document.getElementById('place-order');
const closeCartBtn = document.getElementById('close-cart');
const searchInput = document.getElementById('search');

let cart = {};

function renderMenu(list){
  menuEl.innerHTML = '';
  list.forEach(item => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="row">
          <div>$${item.price.toFixed(2)}</div>
          <button class="btn add" data-id="${item.id}">Add</button>
        </div>
      </div>
    `;
    menuEl.appendChild(card);
  });
}

function addToCart(id){
  const found = items.find(i => i.id===id);
  if(!found) return;
  if(cart[id]) cart[id].qty += 1;
  else cart[id] = { ...found, qty:1 };
  updateCartUI();
}

function removeFromCart(id){
  if(!cart[id]) return;
  delete cart[id];
  updateCartUI();
}

function updateCartUI(){
  const entries = Object.values(cart);
  const total = entries.reduce((s,it)=>s + it.price*it.qty,0);
  cartCountEl.textContent = entries.reduce((s,it)=>s + it.qty,0);
  cartTotalEl.textContent = total.toFixed(2);

  cartItemsEl.innerHTML = '';
  if(entries.length===0){
    cartItemsEl.innerHTML = '<li>Your cart is empty</li>';
    return;
  }
  entries.forEach(it=>{
    const li = document.createElement('li');
    li.innerHTML = `<span>${it.name} x ${it.qty}</span><span>$${(it.price*it.qty).toFixed(2)} <button data-remove="${it.id}">Remove</button></span>`;
    cartItemsEl.appendChild(li);
  });
}

menuEl.addEventListener('click', e=>{
  if(e.target.matches('button.add')){
    const id = Number(e.target.dataset.id);
    addToCart(id);
  }
});

cartItemsEl.addEventListener('click', e=>{
  const btn = e.target.closest('button[data-remove]');
  if(!btn) return;
  const id = Number(btn.dataset.remove);
  removeFromCart(id);
});

cartBtn.addEventListener('click', ()=>{ cartModal.classList.toggle('hidden'); updateCartUI(); });
closeCartBtn.addEventListener('click', ()=> cartModal.classList.add('hidden'));
placeOrderBtn.addEventListener('click', ()=>{
  const entries = Object.values(cart);
  if(entries.length===0){ alert('Your cart is empty'); return; }
  const total = entries.reduce((s,it)=>s + it.price*it.qty,0);
  alert(`Thanks! Your order of $${total.toFixed(2)} has been placed.`);
  cart = {}; updateCartUI(); cartModal.classList.add('hidden');
});

searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.trim().toLowerCase();
  const filtered = items.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
  renderMenu(filtered);
});

renderMenu(items);
updateCartUI();
