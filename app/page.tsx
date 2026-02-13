"use client"
import { supabase } from "../lib/supabase"
import { useState } from "react"

export default function Login(){

  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const login = async ()=>{
    await supabase.auth.signInWithPassword({ email,password })
    window.location.reload()
  }

  return(
    <div style={{display:"flex",height:"100vh",justifyContent:"center",alignItems:"center"}}>
      <div>
        <input placeholder="email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="password" onChange={e=>setPassword(e.target.value)} />
        <button onClick={login}>Entrar</button>
      </div>
    </div>
  )
}

