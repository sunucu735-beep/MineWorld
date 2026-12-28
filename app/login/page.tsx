"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Blocks, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [mode,setMode]=useState<"signin"|"signup">("signin");
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [displayName,setDisplayName]=useState("");
  const [busy,setBusy]=useState(false); const [message,setMessage]=useState(""); const [error,setError]=useState("");
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const supabase=createClient();
      if(mode==="signup"){
        const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{data:{display_name:displayName.trim()},emailRedirectTo:window.location.origin+"/auth/callback"}});
        if(error) throw error;
        if(data.session) window.location.assign("/account"); else setMessage("Hesabın oluşturuldu. E-posta adresine gelen doğrulama bağlantısını aç.");
      } else {
        const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
        if(error) throw error; window.location.assign("/account");
      }
    } catch(e) { setError(e instanceof Error?e.message:"İşlem tamamlanamadı. Tekrar dene."); }
    finally { setBusy(false); }
  }
  return <main className="auth-shell"><section className="auth-card"><Link className="auth-brand" href="/"><span><Blocks size={22}/></span> mine<strong>world</strong></Link><p className="section-kicker">MINEWORLD HESABI</p><h1>{mode==="signin"?"Tekrar hoş geldin.":"Maceraya katıl."}</h1><p className="auth-subtitle">Toplulukları keşfetmek ve kendi sunucunu eklemek için ücretsiz hesabını kullan.</p><div className="auth-tabs"><button type="button" className={mode==="signin"?"active":""} onClick={()=>{setMode("signin");setError("");setMessage("");}}>Giriş yap</button><button type="button" className={mode==="signup"?"active":""} onClick={()=>{setMode("signup");setError("");setMessage("");}}>Kayıt ol</button></div><form className="auth-form" onSubmit={submit}>{mode==="signup"&&<label>Görünen ad<input value={displayName} onChange={e=>setDisplayName(e.target.value)} maxLength={40} required/></label>}<label>E-posta<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Şifre<input type="password" autoComplete={mode==="signin"?"current-password":"new-password"} value={password} onChange={e=>setPassword(e.target.value)} minLength={8} required/></label>{mode==="signin"&&<div className="auth-forgot"><Link href="/forgot-password">Şifremi unuttum</Link></div>}<button className="auth-submit" disabled={busy}>{busy?<><LoaderCircle className="spin" size={17}/> İşleniyor…</>:mode==="signin"?"Giriş yap":"Ücretsiz hesap oluştur"}</button></form>{message&&<p className="auth-message">{message}</p>}{error&&<p className="auth-error">{error}</p>}<p className="auth-legal">MineWorld ücretsiz kullanılabilir. VIP üyelik temel özelliklere erişim için zorunlu değildir.</p><Link className="auth-back" href="/">← Ana sayfaya dön</Link></section></main>;
}
