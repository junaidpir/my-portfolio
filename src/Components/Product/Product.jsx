import React, { useEffect, useState } from 'react'
import ProductCard from '../ProcductCard/ProductCard'
import './Product.css'
const Product = () => {

  const [data,setdata]=useState([])

  useEffect(()=>{

    const final_data = async ()=>{
      let datas = await fetch("https://fakestoreapi.com/products")
      const f_data = await datas.json()
      setdata(f_data)
    }
    final_data()
  },[])
  return (
    <div>
      <div className="p-container">
       <ProductCard data={data}/>
      </div>
     
    </div>
  )
}

export default Product
