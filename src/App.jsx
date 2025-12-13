import { useState , useEffect } from 'react'
import HelloWorldTailwind from './components/HelloWorldTailwind'
import ProductList from './components/ProductList'  
import {productService} from './services/productService'
import Button from './components/Button'
import ProductForm  from './components/ProductForm'

function App() {

  //   return <>
  //   <HelloWorldTailwind/>
  // </>

  const [products, setProducts]= useState([])
  const [showForm, setShowForm]= useState (false) // creación de un nuevo estado para button nuevo producto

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
     {
      !showForm && (
        <Button
          type="primary"
          text="Nuevo Producto"
          onClick={()=> setShowForm(true)}
          disabled={false}
          />
      )
    }
    {
      showForm && (
        <ProductForm
            onSubmit={()=> setShowForm (false)}
            onCancel={()=> setShowForm (false)}
          />
        )
    }
  
    <ProductList products={products}/>
  </>

  // return <>
  //   <HelloWorldTailwind/>
  // </>
}

export default App