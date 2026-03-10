let cart = JSON.parse(localStorage.getItem("cart")) || []

let table=document.getElementById("cartItems")

let total=0

cart.forEach(item=>{

let itemTotal=item.price*item.qty

let row=document.createElement("tr")

row.innerHTML=`
<td>${item.name}</td>
<td>&#8377;${item.price}</td>
<td>${item.qty}</td>
<td>&#8377;${itemTotal}</td>
`

table.appendChild(row)

total+=itemTotal

})

document.getElementById("total").innerHTML="Total: &#8377;"+total

function clearCart(){

localStorage.clear()

location.reload()

}