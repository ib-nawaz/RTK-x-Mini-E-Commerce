import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addProducts } from './Slice/slice'


function App() {

  const dispatch = useDispatch()

  const showProducts = useSelector((state) => state.product.inProducts)



  return (
    <>
      Count:{showProducts}

    </>
  )
}

export default App
