const products = [
    { id: 1, img: 'https://images.unsplash.com/photo-1530092285049-1c42085fd395?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmF0dXJlJTIwZmxvd2VyfGVufDB8fDB8fHww', name: 'Laptop', price: 999, category: 'Electronics' },
    { id: 2, img: 'https://images.unsplash.com/photo-1530092285049-1c42085fd395?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmF0dXJlJTIwZmxvd2VyfGVufDB8fDB8fHww', name: 'T-Shirt', price: 20, category: 'Apparel' },
    { id: 3, img: 'https://images.unsplash.com/photo-1530092285049-1c42085fd395?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmF0dXJlJTIwZmxvd2VyfGVufDB8fDB8fHww', name: 'Coffee Mug', price: 15, category: 'Kitchenware' },
    // { id: 4, img: 'placehold.co', name: 'Laptop', price: 999, category: 'Electronics' },
    // { id: 5, img: 'placehold.co', name: 'T-Shirt', price: 20, category: 'Apparel' },
    // { id: 6, img: 'placehold.co', name: 'Coffee Mug', price: 15, category: 'Kitchenware' },
    // { id: 7, img: 'placehold.co', name: 'Laptop', price: 999, category: 'Electronics' },
    // { id: 8, img: 'placehold.co', name: 'T-Shirt', price: 20, category: 'Apparel' },
    // { id: 9, img: 'placehold.co', name: 'Coffee Mug', price: 15, category: 'Kitchenware' },
    // { id: 10, img: 'placehold.co', name: 'Laptop', price: 999, category: 'Electronics' },
    // { id: 11, img: 'placehold.co', name: 'T-Shirt', price: 20, category: 'Apparel' },
    // { id: 12, img: 'placehold.co', name: 'Coffee Mug', price: 15, category: 'Kitchenware' },
    // { id: 13, img: 'placehold.co', name: 'Laptop', price: 999, category: 'Electronics' },
    // { id: 14, img: 'placehold.co', name: 'T-Shirt', price: 20, category: 'Apparel' },
    // { id: 15, img: 'placehold.co', name: 'Coffee Mug', price: 15, category: 'Kitchenware' },
    // { id: 16, img: 'placehold.co', name: 'Laptop', price: 999, category: 'Electronics' },
    // { id: 17, img: 'placehold.co', name: 'T-Shirt', price: 20, category: 'Apparel' },
    // { id: 18, img: 'placehold.co', name: 'Coffee Mug', price: 15, category: 'Kitchenware' },
];

const simplifiedList = products.map(product => {
    // Return a new object with only the desired properties
    return {
        name: product.name,
        price: product.price
    };
});

console.log(simplifiedList);

const container = document.getElementById('product-container');

// 2. Map objects to HTML strings
const htmlString = products.map(product => `
  <div class="product-card">
  <img width="200px" src=${product.img}>
    <h3>${product.name}</h3>
    <p>Price: $${product.price}</p>
  </div>
`).join(''); // .join('') removes the commas between array items

// 3. Update the HTML output
container.innerHTML = htmlString;

var i=0
while(i<4){
    var USER_INPUT=Number(prompt("enter your number"))

    if(USER_INPUT%2==0){
        console.log("this is even number")

    }else{
        console.log("THIS IS ODD NUMBER")
    }
 i++;
}













