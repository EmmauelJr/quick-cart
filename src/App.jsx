import 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import AddAddress from './pages/AddAddress'
import Cart from './pages/Cart'
import OrderPlaced from './pages/OrderPlaced'
import MyOrders from './pages/MyOrders'
import MainLayout from './layouts/MainLayout'
import SellerLayout from './layouts/SellerLayout'
import Shop from './pages/Shop'
import Seller from './pages/Seller'
import ProductList from './pages/ProductList'
import Orders from './pages/Orders'


const App = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<Product />} />
        <Route path='/add-address' element={<AddAddress />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/order-placed' element={<OrderPlaced />} />
        <Route path='/my-orders' element={<MyOrders />} />
      </Route>
      
      <Route element={<SellerLayout />}>
        <Route path='/seller' element={<Seller />} />
        <Route path='/seller/product-list' element={<ProductList />} />
        <Route path='/seller/orders' element={<Orders />} />
      </Route>

    </Routes>
  )
}

export default App
