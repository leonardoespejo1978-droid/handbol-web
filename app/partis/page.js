"use client"
import { supabase } from "../../lib/supabase"
import { useEffect, useState } from "react"

export default function Partits(){

  const [partits,setPartits]=useState([])
  const [video,setVideo]=useState(null)

  useEffect(()=>{
    cargar()
  },[])

  const cargar = async ()=>{
    const { data } = await supabase.from("partits").select("*").order("jornada")
    setPartits(data)
  }

  return(
    <div className="p-8">
      <div className="grid md:grid-cols-4 gap-6">
        {partits.map(p=>(
          <div key={p.id}
               onClick={()=>setVideo(p.video_url)}
               className="cursor-pointer">
            <img src={p.imatge} className="rounded-xl hover:scale-105 transition"/>
            <p className="mt-2 font-bold">Jornada {p.jornada}</p>
          </div>
        ))}
      </div>

      {video && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center">
          <div className="w-[90%] md:w-[70%] aspect-video">
            <iframe src={video}
                    className="w-full h-full rounded-xl"
                    allowFullScreen>
            </iframe>
          </div>
          <button
            onClick={()=>setVideo(null)}
            className="absolute top-6 right-6 text-white text-3xl"
          >✕</button>
        </div>
      )}
    </div>
  )
}
