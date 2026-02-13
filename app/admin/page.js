"use client"
import { supabase } from "../../lib/supabase"
import { useState } from "react"

export default function Admin(){

  const [file,setFile]=useState(null)
  const [jornada,setJornada]=useState("")
  const [video,setVideo]=useState("")

  const uploadFoto = async ()=>{
    const { data } = await supabase.storage
      .from("media")
      .upload(`public/${Date.now()}-${file.name}`, file)

    const { data:publicUrl } = supabase.storage
      .from("media")
      .getPublicUrl(data.path)

    await supabase.from("galeria").insert({
      imatge: publicUrl.publicUrl
    })

    alert("Foto subida")
  }

  const uploadPartit = async ()=>{
    const { data } = await supabase.storage
      .from("media")
      .upload(`public/${Date.now()}-${file.name}`, file)

    const { data:publicUrl } = supabase.storage
      .from("media")
      .getPublicUrl(data.path)

    await supabase.from("partits").insert({
      jornada,
      imatge: publicUrl.publicUrl,
      video_url: video
    })

    alert("Partido guardado")
  }

  return(
    <div className="p-8 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Panel Admin</h2>

      <input type="file" onChange={e=>setFile(e.target.files[0])} />
      <button onClick={uploadFoto}
              className="bg-[#A50044] text-white px-4 py-2 mt-2 rounded">
        Subir a Galería
      </button>

      <hr className="my-6"/>

      <input placeholder="Jornada"
             className="border p-2 w-full mb-2"
             onChange={e=>setJornada(e.target.value)} />

      <input placeholder="URL video embed"
             className="border p-2 w-full mb-2"
             onChange={e=>setVideo(e.target.value)} />

      <button onClick={uploadPartit}
              className="bg-[#004D98] text-white px-4 py-2 rounded">
        Guardar Partido
      </button>
    </div>
  )
}
