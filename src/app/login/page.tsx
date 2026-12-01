"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Aperture, ArrowRight } from "lucide-react";
export default function LoginPage(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});if(error){setError(error.message);setBusy(false);return;}window.location.href="/";}
 return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"#17191e"}}><section style={{width:"100%",maxWidth:420,background:"#f8f5ee",borderRadius:24,padding:32,boxShadow:"0 24px 80px #0006"}}><div style={{display:"flex",alignItems:"center",gap:12,color:"#b18e4e"}}><Aperture size={34}/><strong style={{letterSpacing:2}}>RED CIRCLE MEDIA</strong></div><h1 style={{fontSize:30,marginBottom:4}}>Welcome back</h1><p style={{color:"#81796e",marginTop:0}}>Sign in to your business command center.</p><form onSubmit={submit} style={{display:"grid",gap:14,marginTop:28}}><label>Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} style={field}/></label><label>Password<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} style={field}/></label>{error&&<p role="alert" style={{color:"#a32929",fontSize:14}}>{error}</p>}<button disabled={busy} style={button}>{busy?"Signing in…":"Sign in"} <ArrowRight size={16}/></button></form><p style={{fontSize:12,color:"#81796e",marginTop:22}}>Authentication is powered by your configured Supabase project.</p></section></main>
}
const field={display:"block",width:"100%",padding:12,marginTop:6,border:"1px solid #ded5c7",borderRadius:10,background:"white",color:"#211f1b"} as const;
const button={display:"flex",alignItems:"center",justifyContent:"center",gap:10,padding:14,border:0,borderRadius:12,background:"#17191e",color:"#f4ead7",fontWeight:700,cursor:"pointer"} as const;
