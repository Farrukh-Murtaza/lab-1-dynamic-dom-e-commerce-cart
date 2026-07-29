
const products = [
  {"id": 1, "name": "Wireless Mouse", "price": 25.99, "category": "Electronics", "description": "Ergonomic 2.4GHz wireless mouse with adjustable DPI and quiet clicks."},
  {"id": 2, "name": "Mechanical Keyboard", "price": 79.99, "category": "Electronics", "description": "Tactile RGB backlit keyboard with durable mechanical switches."},
  {"id": 3, "name": "HD Monitor", "price": 149.99, "category": "Electronics", "description": "24-inch Full HD display with ultra-thin bezels and eye care technology."},
  {"id": 4, "name": "USB-C Hub", "price": 19.99, "category": "Electronics", "description": "5-in-1 multi-port adapter with HDMI, USB 3.0, and card readers."},
  {"id": 5, "name": "Bluetooth Speaker", "price": 45.00, "category": "Electronics", "description": "Portable waterproof speaker with 12 hours of continuous playtime."},
  {"id": 6, "name": "Gaming Headset", "price": 59.99, "category": "Electronics", "description": "Over-ear headset featuring 7.1 surround sound and a noise-canceling mic."},
  {"id": 7, "name": "Smartphone Stand", "price": 12.99, "category": "Electronics", "description": "Adjustable aluminum desktop cradle compatible with all smartphones."},
  {"id": 8, "name": "External SSD 1TB", "price": 89.99, "category": "Electronics", "description": "High-speed solid-state drive with rugged shock protection."},
  {"id": 9, "name": "Webcam 1080p", "price": 39.99, "category": "Electronics", "description": "Full HD webcam with built-in dual microphones for video calls."},
  {"id": 10, "name": "Laptop Sleeve", "price": 21.50, "category": "Electronics", "description": "Water-resistant neoprene protective case with a soft fleece lining."},
  {"id": 11, "name": "Office Chair", "price": 125.00, "category": "Furniture", "description": "Ergonomic mesh chair with adjustable lumbar support and armrests."},
  {"id": 12, "name": "Desk Lamp", "price": 24.99, "category": "Furniture", "description": "LED task lamp with touch control, dimming levels, and a USB port."},
  {"id": 13, "name": "Standing Desk", "price": 299.99, "category": "Furniture", "description": "Motorized height-adjustable desk with memory presets for office use."},
  {"id": 14, "name": "Bookshelf", "price": 85.00, "category": "Furniture", "description": "4-tier wooden storage shelf unit perfect for living rooms or studies."},
  {"id": 15, "name": "Filing Cabinet", "price": 65.50, "category": "Furniture", "description": "Mobile 3-drawer metal cabinet with integrated lock for security."},
  {"id": 16, "name": "Coffee Table", "price": 110.00, "category": "Furniture", "description": "Minimalist industrial coffee table featuring a rustic wood top."},
  {"id": 17, "name": "Bar Stool", "price": 49.99, "category": "Furniture", "description": "Swivel counter-height stool upholstered in durable faux leather."},
  {"id": 18, "name": "Shoe Rack", "price": 29.00, "category": "Furniture", "description": "3-tier entryway organizer capable of holding up to 12 pairs of shoes."},
  {"id": 19, "name": "Nightstand", "price": 55.00, "category": "Furniture", "description": "Compact bedside table equipped with a storage drawer and open shelf."},
  {"id": 20, "name": "Storage Bench", "price": 78.99, "category": "Furniture", "description": "Upholstered bench with internal storage compartment for blankets."},
  {"id": 21, "name": "Running Shoes", "price": 89.99, "category": "Apparel", "description": "Lightweight breathable sneakers optimized for long-distance training."},
  {"id": 22, "name": "Cotton T-Shirt", "price": 15.99, "category": "Apparel", "description": "Classic crewneck shirt crafted from 100% premium soft cotton."},
  {"id": 23, "name": "Denim Jeans", "price": 49.50, "category": "Apparel", "description": "Slim-fit stretch denim trousers built for everyday comfort."},
  {"id": 24, "name": "Winter Jacket", "price": 120.00, "category": "Apparel", "description": "Heavyweight insulated parka featuring a wind-resistant shell and hood."},
  {"id": 25, "name": "Wool Scarf", "price": 22.00, "category": "Apparel", "description": "Soft knit merino wool neck warmer ideal for chilly days."},
  {"id": 26, "name": "Leather Belt", "price": 29.99, "category": "Apparel", "description": "Genuine leather dress belt completed with a sleek silver buckle."},
  {"id": 27, "name": "Baseball Cap", "price": 18.00, "category": "Apparel", "description": "Adjustable cotton twill sports cap with a classic curved brim."},
  {"id": 28, "name": "Hoodie", "price": 40.00, "category": "Apparel", "description": "Pullover fleece sweatshirt with a spacious front kangaroo pocket."},
  {"id": 29, "name": "Ankle Socks (6-pack)", "price": 12.99, "category": "Apparel", "description": "Moisture-wicking athletic socks packed with extra heel cushioning."},
  {"id": 30, "name": "Formal Blazer", "price": 95.00, "category": "Apparel", "description": "Tailored single-breasted suit jacket suitable for professional wear."},
  {"id": 31, "name": "Stainless Steel Water Bottle", "price": 20.00, "category": "Kitchen", "description": "Double-walled vacuum insulated flask keeping drinks cold for 24 hours."},
  {"id": 32, "name": "Coffee Maker", "price": 79.00, "category": "Kitchen", "description": "Programmable 12-cup drip machine built with a glass carafe."},
  {"id": 33, "name": "Blender", "price": 49.99, "category": "Kitchen", "description": "High-speed countertop blender excellent for making smoothies and shakes."},
  {"id": 34, "name": "Toaster", "price": 29.99, "category": "Kitchen", "description": "2-slice stainless steel toaster fitted with extra-wide slots."},
  {"id": 35, "name": "Chef Knife", "price": 35.00, "category": "Kitchen", "description": "8-inch high-carbon stainless steel knife for professional chopping."},
  {"id": 36, "name": "Cutting Board", "price": 18.50, "category": "Kitchen", "description": "Reversible organic bamboo board styled with juice grooves."},
  {"id": 37, "name": "Non-Stick Frying Pan", "price": 32.99, "category": "Kitchen", "description": "10-inch aluminum pan applied with a scratch-resistant coating."},
  {"id": 38, "name": "Measuring Cups", "price": 9.99, "category": "Kitchen", "description": "Set of 4 heavy-duty nesting steel tools for precise baking."},
  {"id": 39, "name": "Food Storage Set", "price": 24.00, "category": "Kitchen", "description": "12-piece airtight plastic container kit safe for microwaves."},
  {"id": 40, "name": "Kettle", "price": 39.00, "category": "Kitchen", "description": "Rapid-boil electric glass cordless kettle featuring auto-shutoff."},
  {"id": 41, "name": "Yoga Mat", "price": 25.00, "category": "Sports", "description": "High-density non-slip eco-friendly mat offering joints joint protection."},
  {"id": 42, "name": "Dumbbell Set 10lbs", "price": 45.00, "category": "Sports", "description": "Pair of neoprene-coated dumbbells ensuring a secure, comfortable grip."},
  {"id": 43, "name": "Resistance Bands", "price": 14.99, "category": "Sports", "description": "Set of 5 latex exercise loop bands offering varied tension levels."},
  {"id": 44, "name": "Jump Rope", "price": 8.99, "category": "Sports", "description": "Speed jump rope fitted with ball bearings for cardio workouts."},
  {"id": 45, "name": "Foam Roller", "price": 19.99, "category": "Sports", "description": "High-density foam roller designed for deep tissue muscle massage."},
  {"id": 46, "name": "Exercise Ball", "price": 22.50, "category": "Sports", "description": "Anti-burst stability fitness ball equipped with a quick-inflation pump."},
  {"id": 47, "name": "Pull-up Bar", "price": 34.99, "category": "Sports", "description": "Heavy-duty doorway chin-up bar requiring no screws or drilling."},
  {"id": 48, "name": "Kettlebell 20lbs", "price": 39.99, "category": "Sports", "description": "Solid cast iron kettlebell optimal for strength and crossfit training."},
  {"id": 49, "name": "Sports Duffle Bag", "price": 42.00, "category": "Sports", "description": "Gym travel bag built with a dedicated ventilated shoe compartment."},
  {"id": 50, "name": "Cooling Towel", "price": 10.00, "category": "Sports", "description": "Instant relief microfiber towel ideal for running, gym, and outdoor sports."}
]

const body = document.querySelector("body");

let header;
let main;
let cartAccordian;
const arrowUp = "" 
const accordianIcon = "&#8964;" 

function renderStructure(){

    header = document.createElement("header");
    const totalHeading = document.createElement("span");
    totalHeading.textContent = "Total:";
    const total = document.createElement("span");
    total.textContent = "0";
    header.append(totalHeading, total);

    main = document.createElement("main");
    body.append(header, main);
    
  

}

function renderProducts(){

      // main heading
    const h2 = document.createElement("h2");
    h2.textContent = "Products";
    h2.setAttribute("class", "h2");

    // main productGallery
    const productGallery = document.createElement("div");
    productGallery.setAttribute("id", "productGallery");

 
    main.append(h2, productGallery)

    let fragment = document.createDocumentFragment();

    products.forEach( (item ) => {
       
        // making the card div
        let card = document.createElement("div");
        card.classList.add("card");

         let heading = document.createElement("h3");
         heading.textContent = item.name;

        let category = document.createElement("span");
        category.textContent = item.category;


        let price = document.createElement("span");
        price.classList.add("price-tag");
        price.textContent = item.price;


        let description = document.createElement("p");
        description.classList.add("description")
        description.textContent = item.description;

        let quantityContainer = document.createElement("div");
        quantityContainer.classList.add("quantity-container");
        let decrement = document.createElement("span");
        decrement.classList.add("decrementBtn");
        decrement.innerHTML = "-"

        let quantityInput = document.createElement("input");
        quantityInput.type = "number";
        quantityInput.min = "1";
        quantityInput.value = "1";
        
        
        let increment = document.createElement("span");
        increment.classList.add("incrementBtn");
        increment.innerHTML = "+"
        
        quantityContainer.append(decrement, quantityInput,increment)

        let addToCartBtn = document.createElement("button");
        addToCartBtn.classList.add("addToCartBtn");
        addToCartBtn.textContent = "add to cart";

        card.append(heading ,category, price, description, quantityContainer, addToCartBtn);

        fragment.appendChild(card);
    });

    productGallery.appendChild(fragment);

    

}

function renderCartAccordian(){

    cartAccordian  = document.createElement("div");
    cartAccordian.setAttribute("id", "cart");

    const cartHeader =  document.createElement("div");
    cartHeader.setAttribute("id","cart-header");
   
    const h4 =  document.createElement("h4");
    h4.textContent = "Cart";
    const span =  document.createElement("span");
    span.textContent = "(0)";
    h4.append(span);
    const headerSpan =  document.createElement("span");
    headerSpan.setAttribute("class", "up")
    headerSpan.innerHTML= accordianIcon

     const cartbody =  document.createElement("div");
    cartbody.setAttribute("id","cart-body");
    cartHeader.append(h4, headerSpan)

    cartAccordian.append(cartHeader, cartbody)
    body.append(cartAccordian)
}


renderStructure();
renderProducts();
renderCartAccordian();


function handleEvents(event){

    if(event.target.classList.contains("incrementBtn")){
        const value =  Number(event.target.previousElementSibling.value);
        event.target.previousElementSibling.value = value + 1;
        console.log( event.target.previousElementSibling.value)
    }


    if(event.target.classList.contains("decrementBtn")){
          const value =  Number(event.target.nextElementSibling.value);
          if(value > 1){
              event.target.nextElementSibling.value = value - 1;
          }
    }

}

const cartHeader = document.getElementById("cart-header");
const cartBody = document.getElementById("cart-body");



function handleAccoridan (event){
    cartBody.textContent = "lorem ipsom lorem ipsom  lorem ipsom  lorem ipsom  lorem ipsom  lorem ipsom  lorem ipsom lorem ipsom  lorem ipsom  lorem ipsom  lorem ipsom  lorem ipsom ";
    cartBody.classList.toggle('open')
    console.log(event.target)
}



productGallery.addEventListener("click", handleEvents)
cartHeader.addEventListener("click", handleAccoridan)











// let allItems = [];


// function render(){
//     renderItemList.innerHTML = "";
//     allItems.forEach( element => {
//         let item = document.createElement("li");
//         let id =   Date.now();
//         item.setAttribute("id", id)
//         item.setAttribute("class", "items")
//         item.textContent = element;
//         renderItemList.appendChild(item);
//     })
// }

// function handleFormSubmit(e) {
//     e.preventDefault();
//     allItems.push(itemInput.value)
//     render()
//     e.target.reset();
// }


// function handleRemoveItem (event){

    
//     if (event.target.classList.contains('items')) {
//         const productId = event.target.id;
//         const updatedAllItems = allItems.filter( item => item != productId)
//         console.log(productId)
//         allItems = updatedAllItems;
//     }

//     render();
    
// }

// renderItemList.addEventListener("click" , handleRemoveItem)
// addItemForm.addEventListener("submit" , handleFormSubmit);