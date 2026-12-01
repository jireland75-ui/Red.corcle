"use client";
import { useState } from "react";
import { Aperture, LayoutDashboard, Users, FolderKanban, Clapperboard, ChartNoAxesCombined, MessageSquare, CalendarDays, Settings, Sparkles, Plus, Search, Bell, Menu, X, LogOut, ArrowUpRight, CircleHelp } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
const nav=[["Overview",LayoutDashboard],["Customers",Users],["Projects",FolderKanban],["Content Studio",Clapperboard],["Analytics",ChartNoAxesCombined],["Messages",MessageSquare],["Bookings",CalendarDays],["Administration",Settings]] as const;
export default function Dashboard({email}:{email:string}){
 const [active,setActive]=useState("Overview"); const [open,setOpen]=useState(false);
 async function signOut(){const supabase=createClient();await supabase.auth.signOut();window.location.href="/login";}
 return <main style={{minHeight:"100vh",display:"flex",background:"#f2eee6"}}>
  <aside style={{width:250,background:"#17191e",color:"#f3eadb",padding:22,display:"flex",flexDirection:"column",gap:28}} className="sidebar">
   <div style={{display:"flex",alignItems:"center",gap:10,color:"#d5b779"}}><Aperture size={32}/><div><b style={{letterSpacing:1.5}}>RED CIRCLE</b><div style={{fontSize:10,letterSpacing:2}}>MEDIA</div></div></div>
   <div><small style={{color:"#a99c86",letterSpacing:1.5}}>WORKSPACE</small>{nav.map(([name,Icon])=><button key={name} onClick={()=>setActive(name)} style={{...navButton,background:active===name?"#302c24":"transparent",color:active===name?"#e0c58e":"#d5d0c6"}}><Icon size={18}/>{name}</button>)}</div>
   <div style={{marginTop:"auto",borderTop:"1px solid #37383b",paddingTop:18,fontSize:12,color:"#b8b0a2"}}><div>{email}</div><button onClick={signOut} style={{...navButton,color:"#d5d0c6",paddingLeft:0}}><LogOut size={16}/>Sign out</button></div>
  </aside>
  <section style={{flex:1,minWidth:0}}>
   <header style={{height:76,background:"#fffdf8",borderBottom:"1px solid #e3dccf",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 28px"}}>
    <div style={{display:"flex",alignItems:"center",gap:12}}><button className="mobileMenu" onClick={()=>setOpen(!open)} style={{border:0,background:"none"}}>{open?<X/>:<Menu/>}</button><div><small style={{color:"#8b806e"}}>RCM WORKSPACE</small><div style={{fontWeight:700}}>{active}</div></div></div>
    <div style={{display:"flex",gap:18,alignItems:"center",color:"#887b65"}}><Search size={19}/><Bell size={19}/><div style={{width:34,height:34,borderRadius:50,background:"#e9dfcc",display:"grid",placeItems:"center",color:"#725a31",fontWeight:700}}>{email[0]?.toUpperCase()}</div></div>
   </header>
   {open&&<div style={{background:"#17191e",padding:12,display:"grid",gap:4}}>{nav.map(([n,I])=><button key={n} onClick={()=>{setActive(n);setOpen(false)}} style={{...navButton,color:"#f3eadb"}}><I size={18}/>{n}</button>)}</div>}
   <div style={{padding:28,maxWidth:1200,margin:"0 auto"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:16,flexWrap:"wrap"}}><div><div style={{color:"#a7864e",fontSize:12,fontWeight:800,letterSpacing:2}}>BUSINESS COMMAND CENTER</div><h1 style={{fontSize:34,margin:"8px 0 4px",color:"#211f1b"}}>Good to see you.</h1><p style={{color:"#81796e",margin:0}}>Your business, at a glance.</p></div><button onClick={()=>setActive("Content Studio")} style={primary}><Plus size={17}/> Create content</button></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:14,marginTop:28}}>
     {[["Customers","Connect your CRM",Users],["Active projects","Project tracking not configured",FolderKanban],["Campaigns","Campaign tracking not configured",Clapperboard],["Analytics","Connect reporting sources",ChartNoAxesCombined]].map(([title,desc,Icon]:any)=><button key={title} onClick={()=>setActive(title==="Customers"?"Customers":title==="Analytics"?"Analytics":"Projects")} style={metric}><Icon size={21} color="#a7864e"/><b>{title}</b><span style={{fontSize:12,color:"#81796e"}}>{desc}</span><span style={{fontSize:11,color:"#a7864e"}}>Set up data source <ArrowUpRight size={12}/></span></button>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"minmax(0,1.5fr) minmax(240px,1fr)",gap:16,marginTop:18}}>
     <section style={panel}><h2 style={{marginTop:0}}>Workspace</h2><p style={{color:"#81796e",fontSize:13}}>Choose where you want to work.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:10}}>{nav.slice(1).map(([n,I])=><button key={n} onClick={()=>setActive(n)} style={tile}><I size={20} color="#a7864e"/><b>{n}</b><ArrowUpRight size={14} color="#a7864e"/></button>)}</div></section>
     <section style={panel}><div style={{display:"flex",alignItems:"center",gap:8}}><Sparkles color="#a7864e"/><h2 style={{margin:"0"}}>AI Studio</h2></div><p style={{color:"#81796e",fontSize:13,lineHeight:1.6}}>Your creative and marketing assistant will live here.</p><button onClick={()=>setActive("Content Studio")} style={outline}>Open content workspace <ArrowUpRight size={15}/></button><hr style={{border:0,borderTop:"1px solid #e8e0d4",margin:"20px 0"}}/><div style={{display:"flex",gap:8,color:"#81796e",fontSize:12}}><CircleHelp size={16}/> Connect integrations to activate live business data.</div></section>
    </div>
    <p style={{fontSize:11,color:"#958b7c",marginTop:24}}>Foundation preview · Metrics and activity are intentionally empty until real data sources are connected.</p>
   </div>
  </section>
 </main>
}
const navButton:any={width:"100%",display:"flex",alignItems:"center",gap:12,padding:"11px 12px",marginTop:5,border:0,borderRadius:10,textAlign:"left",cursor:"pointer",fontSize:13};
const primary:any={display:"flex",alignItems:"center",gap:8,padding:"12px 16px",border:0,borderRadius:11,background:"#17191e",color:"#f3eadb",fontWeight:700,cursor:"pointer"};
const metric:any={display:"flex",flexDirection:"column",alignItems:"flex-start",gap:9,padding:18,border:"1px solid #e1d8c8",borderRadius:16,background:"#fffdf8",textAlign:"left",color:"#27231e",cursor:"pointer"};
const panel:any={padding:20,border:"1px solid #e1d8c8",borderRadius:16,background:"#fffdf8"};
const tile:any={display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,padding:13,border:"1px solid #e7dfd3",borderRadius:11,background:"#faf7f0",color:"#302b24",cursor:"pointer",fontSize:12};
const outline:any={display:"flex",alignItems:"center",gap:8,padding:"10px 12px",border:"1px solid #d7c9b2",borderRadius:10,background:"transparent",color:"#6f5730",fontWeight:600,cursor:"pointer",fontSize:12};
