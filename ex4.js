var products = [
    { id: 1, name: "Laptop", price: 1000, inStock: true },
    { id: 2, name: "Phone", price: 500, inStock: false },
    { id: 3, name: "Tablet", price: 300, inStock: true },
    { id: 4, name: "Monitor", price: 200, inStock: true },
];
function getProductInfo(productList) {
    var availableProducts = productList.filter(function (p) { return p.inStock; });
    return availableProducts;
}
console.log(getProductInfo(products));
