let cart = [];
function addToCart(name, price) {
    cart.push({name, price});
    updateCartUI();
    document.getElementById('cart-modal').style.display = 'block';
}
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const itemsDiv = document.getElementById('cart-items');
    itemsDiv.innerHTML = '';
    let subtotal = 0;
    cart.forEach((item, index) => {
        subtotal += item.price;
        itemsDiv.innerHTML += `<div style="display:flex; justify-content:space-between; margin-bottom:10px;">
            <span>${item.name}</span>
            <span>$${item.price} <button onclick="removeItem(${index})" style="border:none; background:none; cursor:pointer;">❌</button></span>
        </div>`;
    });
    document.getElementById('subtotal').innerText = `$${subtotal}`;
    updateTotal();
}
function removeItem(index) { cart.splice(index, 1); updateCartUI(); }
function updateTotal() {
    let subtotal = parseInt(document.getElementById('subtotal').innerText.replace('$', '')) || 0;
    let shipping = parseInt(document.querySelector('input[name="shipping"]:checked').value);
    document.getElementById('total').innerText = `$${subtotal + shipping}`;
}
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}
function sendWhatsApp() {
    if(cart.length === 0) return alert("Tu carrito está vacío");
    let msg = "*Pedido Qué+da*\n----------------\n";
    cart.forEach(i => msg += `- ${i.name} ($${i.price})\n`);
    msg += `----------------\n*Total:* ${document.getElementById('total').innerText}`;
    window.open(`https://wa.me/527841351992?text=${encodeURIComponent(msg)}`);
}