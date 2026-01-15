import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

interface Product {
  id: number
  name: string
  price: number
}

interface CartItem extends Product {
  quantity: number
}

function App() {
  const products: Product[] = [
    { id: 1, name: 'Áo thun', price: 150000 },
    { id: 2, name: 'Quần jean', price: 350000 },
    { id: 3, name: 'Giày sneaker', price: 800000 },
  ]

  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id)
      if (exist) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <BrowserRouter>
      {/* MENU */}
      <nav style={{ display: 'flex', gap: 20 }}>
        <Link to="/">🏠 Sản phẩm</Link>
        <Link to="/cart">🛒 Giỏ hàng ({cart.length})</Link>
      </nav>

      <Routes>
        {/* TAB SẢN PHẨM */}
        <Route
          path="/"
          element={
            <div>
              <h1>Sản phẩm</h1>
              {products.map((p) => (
                <div key={p.id} style={{ marginBottom: 10 }}>
                  <b>{p.name}</b> – {p.price.toLocaleString()} đ
                  <br />
                  <button onClick={() => addToCart(p)}>
                    Thêm vào giỏ
                  </button>
                </div>
              ))}
            </div>
          }
        />

        {/* TAB GIỎ HÀNG */}
        <Route
          path="/cart"
          element={
            <div>
              <h1>Giỏ hàng</h1>
              {cart.length === 0 && <p>Giỏ hàng trống</p>}

              {cart.map((item) => (
                <div key={item.id}>
                  {item.name} x {item.quantity}
                </div>
              ))}

              <h3>Tổng tiền: {total.toLocaleString()} đ</h3>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
