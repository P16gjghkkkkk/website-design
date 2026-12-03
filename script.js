// Veloura Beauty storefront interactions
// Replace the WhatsApp number below with your business number, including country code.
// Example Nigeria: 2348012345678 (do not include + or spaces).
const WHATSAPP_NUMBER = "2348012345678";

const products = [
  {id:1,name:"Dew Drop Cleanser",category:"Skincare",price:8500,tag:"Bestseller",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Cloud Nine Moisturiser",category:"Skincare",price:12000,tag:"Daily essential",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Rose Glow Lip Oil",category:"Makeup",price:6500,tag:"New",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Soft Focus Blush",category:"Makeup",price:9000,tag:"",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Silk Skin Body Butter",category:"Bodycare",price:11000,tag:"Customer fave",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Golden Hour SPF 50",category:"Skincare",price:14500,tag:"Everyday shield",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Barely There Gloss",category:"Makeup",price:5500,tag:"",image:"https://images.unsplash.com/photo-1631214540242-9c9b4e7e1f2a?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Vanilla Silk Body Oil",category:"Bodycare",price:9800,tag:"",image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80"}
];

let cart = [];
let activeCategory = "All";
const money = amount => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(amount);
const productGrid = document.getElementById("productGrid");

function renderProducts(){
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const visible = products.filter(p => (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)));
  productGrid.innerHTML = visible.length ? visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
        <button class="add-button" data-add="${p.id}">ADD TO BAG +</button>
      </div>
      <div class="product-info"><p class="product-category">${p.category}</p><h3>${p.name}</h3><p class="product-price">${money(p.price)}</p></div>
    </article>`).join("") : `<p class="no-results">No products found. Try another search.</p>`;
}

function updateCart(){
  const count = cart.reduce((sum,item)=>sum+item.quantity,0);
  const subtotal = cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartSubtotal").textContent = money(subtotal);
  const container = document.getElementById("cartItems");
  if(!cart.length){container.innerHTML='<p class="empty-cart">Your bag is waiting for something lovely.</p>';return;}
  container.innerHTML = cart.map(item=>`
    <div class="cart-row">
      <img src="${item.image}" alt="">
      <div><h4>${item.name}</h4><p>${money(item.price)}</p>
        <div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">+</button></div>
      </div>
      <button class="remove-item" data-remove="${item.id}">Remove</button>
    </div>`).join("");
}

function showToast(message){
  const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");
  window.setTimeout(()=>toast.classList.remove("show"),2200);
}
function openCart(){
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("overlay").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden","false");
}
function closeCart(){
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden","true");
}

productGrid.addEventListener("click",event=>{
  const button=event.target.closest("[data-add]");if(!button)return;
  const product=products.find(p=>p.id===Number(button.dataset.add));
  const existing=cart.find(item=>item.id===product.id);
  existing?existing.quantity++:cart.push({...product,quantity:1});
  updateCart();showToast(`${product.name} added to your bag`);
});
document.getElementById("filters").addEventListener("click",event=>{
  const button=event.target.closest("[data-category]");if(!button)return;
  activeCategory=button.dataset.category;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===button));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("cartItems").addEventListener("click",event=>{
  const qty=event.target.closest("[data-qty]"),remove=event.target.closest("[data-remove]");
  if(qty){const item=cart.find(p=>p.id===Number(qty.dataset.qty));item.quantity+=Number(qty.dataset.change);if(item.quantity<=0)cart=cart.filter(p=>p.id!==item.id);}
  if(remove)cart=cart.filter(p=>p.id!==Number(remove.dataset.remove));
  updateCart();
});
document.getElementById("cartTrigger").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeCart();});

document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){showToast("Your bag is empty");return;}
  if(WHATSAPP_NUMBER==="2348012345678"){showToast("Add your business WhatsApp number in script.js first");return;}
  const lines=cart.map(item=>`${item.quantity} x ${item.name} — ${money(item.price*item.quantity)}`);
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const message=`Hello Veloura Beauty! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease share delivery details and payment options.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});

document.getElementById("newsletterForm").addEventListener("submit",event=>{
  event.preventDefault();
  const email=document.getElementById("newsletterEmail").value.trim();
  document.getElementById("newsletterMessage").textContent=`Thanks! ${email} has been added to the demo list. Connect a mailing service to collect subscribers.`;
  event.target.reset();
});
document.getElementById("menuToggle").addEventListener("click",()=>{
  const nav=document.getElementById("mainNav"),button=document.getElementById("menuToggle");
  nav.classList.toggle("open");button.setAttribute("aria-expanded",nav.classList.contains("open"));
});
document.querySelectorAll(".main-nav a").forEach(link=>link.addEventListener("click",()=>{
  document.getElementById("mainNav").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
