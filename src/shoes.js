const brands = ['Nike', 'Adidas', 'Puma', 'Reebok', 'New Balance', 'Asics', 'Vans', 'Converse', 'Skechers', 'Bata']
const styles = ['Runner', 'Classic', 'Trail', 'Court', 'Street', 'Loafer', 'Boot', 'Slip-On', 'High-Top', 'Sandal']
const categories = ['Running', 'Casual', 'Formal', 'Sports', 'Boots']
const colors = ['#1f2937', '#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed', '#db2777', '#0891b2', '#78716c', '#f97316']

export const shoes = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `${brands[i % 10]} ${styles[Math.floor(i / 10)]} ${100 + i}`,
  brand: brands[i % 10],
  category: categories[i % 5],
  color: colors[(i * 3) % 10],
  price: 1499 + ((i * 373) % 6500),
  stock: (i * 7) % 41,
}))

export const allCategories = categories
