fetch("products.json")
.then(r => r.json())
.then(data => {

  const box = document.getElementById("products");

  data.forEach(p => {

    box.innerHTML += `
    <div class="product">
      <img src="${p.image}">
      <h3>${p.name}</h3>
      <b>৳${p.price}</b><br>

      <a class="btn" target="_blank"
      href="https://wa.me/8801796001923?text=I want ${p.name} for ৳${p.price}">
      Order
      </a>
    </div>
    `;
  });

});