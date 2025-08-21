import React from 'react'
import './App.scss'
import HeaderComponent from './components/Header'
import BrandsListComponent from './components/BrandsList'
import ProductListComponent from './feature/Products/ProductsListComponent'
import CategoryTabComponent from './feature/Categories/CategoryTabComponent'
const App: React.FC = () =>{

  return (
    <>
      <HeaderComponent/>
      <BrandsListComponent/>
      <ProductListComponent/>
      <CategoryTabComponent/>
    </>
  )
}

export default App
