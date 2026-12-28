"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
export default function ForgotPasswordPage(){
 const [email,setEmail]=useState("");const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [error,setError]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError("");setMessage("");try{const supabase=createClient();const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+"/auth/callback?next=/reset-password"});if(error)throw error;setMessage("Eğer bu e-posta ile bir hesap varsa şifre yenileme bağlantısı gönderildi.");}catch(e){setError(e instanceof Error?e.message:"İstek gönderilemedi.");}finally{setBusy(false);}}
 return <main className="auth-shell"><section className="auth-card"><Link className="auth-brand" href="/"><span>MW</span> mine<strong>world</strong></Link><p className="section-kicker">HESAP GÜVENLİĞİ</p><h1>Şifreni yenile.</h1><p className="auth-subtitle">Hesabına bağlı e-posta adresini yaz. Sana güvenli bir yenileme bağlantısı gönderelim.</p><form className="auth-form" onSubmit={submit}><label>E-posta<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><button className="auth-submit" disabled={busy}>{busy?"Gönderiliyor…":"Yenileme bağlantısı gönder"}</button></form>{message&&<p className="auth-message">{message}</p>}{error&&<p className="auth-error">{error}</p>}<Link className="auth-back" href="/login">← Giriş sayfasına dön</Link></section></main>;
}
