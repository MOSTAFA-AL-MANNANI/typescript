// 1️⃣ تعريف interface
interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean; 
}

// 2️⃣ مصفوفة المنتجات
let products: Product[] = [
  { id: 1, name: "Laptop", price: 1000, inStock: true },
  { id: 2, name: "Phone", price: 500, inStock: false },
  { id: 3, name: "Tablet", price: 300, inStock: true },
  { id: 4, name: "Monitor", price: 200, inStock: true },
];

// 3️⃣ دالة تُرجع المنتجات المتوفرة
function getProductInfo(productList: Product[]): Product[] {
  return productList.filter((p) => p.inStock);
}

console.log("✅ Produits disponibles :", getProductInfo(products));

// 4️⃣ Generic Function لتصفية أي مصفوفة
function filterArray<T>(arr: T[], condition: (item: T) => boolean): T[] {
  return arr.filter(condition);
}

// مثال: تصفية المنتجات الغالية (price > 300)
let expensiveProducts = filterArray(products, (p) => p.price > 300);
console.log("✅ Produits chers :", expensiveProducts);

// 5️⃣ Type Guard للتحقق من خاصية price
function hasPrice(obj: any): obj is { price: number } {
  return "price" in obj;
}

// اختبار Type Guard
let obj1 = { id: 1, name: "Book", price: 50 };
let obj2 = { id: 2, name: "Pen" };

console.log("🔍 Vérification price obj1:", hasPrice(obj1)); // true
console.log("🔍 Vérification price obj2:", hasPrice(obj2)); // false

if (hasPrice(obj1)) {
  console.log(`Le prix de ${obj1.name} est ${obj1.price} MAD`);
}
