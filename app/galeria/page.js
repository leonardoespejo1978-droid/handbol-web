"use client"
import { supabase } from "../../lib/supabase"
import { useEffect, useState } from "react"

export default function Galeria(){

  const [fotos,setFotos]=useState([])

  useEffect(()=>{
    cargar()
  },[])

  const cargar = async ()=>{
    const { data } = await supabase.from("galeria").select("*")
    setFotos(data)
  }

  return(
    <div className="p-8 grid md:grid-cols-3 gap-6">
      {fotos.map(f=>(
        <img key={f.id} src={f.imatge} className="rounded-xl shadow-lg"/>
      ))}
    </div>
  )
}
