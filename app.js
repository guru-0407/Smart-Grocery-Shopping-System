let cart = JSON.parse(localStorage.getItem("cart")) || []

function addToCart(name,price,qtyId){

let qty=document.getElementById(qtyId).value

cart.push({

name:name,
price:price,
qty:qty

})

localStorage.setItem("cart",JSON.stringify(cart))

alert("Item added to cart")

}