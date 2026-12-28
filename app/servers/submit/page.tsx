"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Blocks } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
export default function SubmitServerPage(){
 const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");const [error,setError]=useState("");
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();const formElement=event.currentTarget;const form=new FormData(formElement);setBusy(true);setMessage("");setError("");
  try{const supabase=createClient();const {data:{user},error:authError}=await supabase.auth.getUser();if(authError||!user){window.location.assign("/login");return;}
   const payload={owner_id:user.id,name:String(form.get("name")).trim(),description:String(form.get("description")).trim(),edition:String(form.get("edition")),address:String(form.get("address")).trim(),port:Number(form.get("port")||25565),minecraft_version:String(form.get("minecraft_version")).trim(),website_url:String(form.get("website_url")||"").trim()||null,discord_url:String(form.get("discord_url")||"").trim()||null};
   const {error}=await supabase.from("community_servers").insert(payload);if(error)throw error;setMessage("Sunucu başvurun alındı. İnceleme tamamlanana kadar listede görünmeyecek.");formElement.reset();
  }catch(e){setError(e instanceof Error?e.message:"Başvuru gönderilemedi.");}finally{setBusy(false);}
 }
 return <main className="dashboard-shell"><header className="dashboard-top"><Link className="auth-brand" href="/"><span><Blocks size={21}/></span> mine<strong>world</strong></Link><Link className="quiet-button" href="/servers">Sunuculara dön</Link></header><section className="form-page"><p className="section-kicker">TOPLULUĞUNU PAYLAŞ</p><h1>Sunucunu ekle.</h1><p className="auth-subtitle">Başvurular moderasyon incelemesinden geçer. Onaylanana kadar sunucu herkese açık listede gösterilmez.</p><form className="auth-form panel" onSubmit={submit}><label>Sunucu adı<input name="name" minLength={2} maxLength={60} required/></label><label>Açıklama<textarea name="description" rows={4} maxLength={1200}/></label><label>Platform<select name="edition" defaultValue="java"><option value="java">Java</option><option value="bedrock">Bedrock</option><option value="both">Java + Bedrock</option></select></label><label>Sunucu adresi<input name="address" placeholder="play.ornek.net" minLength={3} maxLength={253} required/></label><label>Port<input name="port" type="number" min={1} max={65535} defaultValue={25565} required/></label><label>Minecraft sürümü<input name="minecraft_version" placeholder="Örn. 1.21.x" maxLength={40}/></label><label>Web sitesi (isteğe bağlı)<input name="website_url" type="url" placeholder="https://..."/></label><label>Discord bağlantısı (isteğe bağlı)<input name="discord_url" type="url" placeholder="https://..."/></label><button className="auth-submit" disabled={busy}>{busy?"Gönderiliyor…":"İncelemeye gönder"}</button>{message&&<p className="auth-message">{message}</p>}{error&&<p className="auth-error">{error}</p>}</form></section></main>;
}
