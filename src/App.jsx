import { useState , useEffect } from 'react'
// import HelloWorldTailwind from './components/HelloWorldTailwind'
import ProductList from './components/ProductList'  
import {productService} from './services/productService'

function App() {
  const [products, setProducts]= useState([])

  useEffect(()=>{
    loadProducts()
  }, [])

  const loadProducts = async()=>{
    try{
      const productsResponse = await productService.getAll()
      setProducts(productsResponse)
      printProducts(productsResponse)
    } catch(error){
      console.log(`Error from main: ${error}`)
    }
  }

  async function printProducts(products){
    products.forEach(product => {
      console.log(`${product.name} cuesta: $${product.price}`)
    }
    )
  }

  return <>
    <ProductList products={products}/>
  </>

  // return <>
  //   <HelloWorldTailwind/>
  // </>
}

export default App