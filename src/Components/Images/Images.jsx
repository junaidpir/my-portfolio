import React, { useState , useEffect } from "react";
import Card from "../Cards/Card";
import "./Images.css";
const Images = () => {

   const [page,setpageno]=  useState(1)

   const [data ,setdata]=useState([])

   useEffect(()=>{

     const final_data =async ()=>{
        let datas = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=10`)
        let fetched_data =await datas.json()
        console.log(fetched_data)
        setdata(fetched_data)
    }
    final_data();

   },[page])

   const next=()=>{
    setpageno(page+1)
   }
   const prev=()=>{
    if (page <= 1){
      alert("Zero page is not available ")
    }
    else{
      setpageno(page-1)
    }
   }

  return (
    <div>
        <h1>Page No.{page}</h1>
        <div className="main-card">
            <div className="container"> 
          <Card d={data}/>
          <div className="btn">
            <button onClick={prev}>Prev</button>
            <button onClick={next}>Next</button>
          </div>
        </div>
        </div>
        
      
    </div>
  );
};

export default Images;
