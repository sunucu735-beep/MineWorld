import Link from "next/link";
import { redirect } from "next/navigation";
import { Blocks, LogOut, Server, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { signOut, updateProfile } from "./actions";
export const dynamic="force-dynamic";
export default async function AccountPage(){
 const supabase=await createClient();const {data:claimsData,error}=await supabase.auth.getClaims();const userId=claimsData?.claims?.sub;
 if(error||typeof userId!=="string")redirect("/login");
 const [{data:profile},{data:userData}]=await Promise.all([supabase.from("profiles").select("username,display_name,bio").eq("id",userId).maybeSingle(),supabase.auth.getUser()]);
 return <main className="dashboard-shell"><header className="dashboard-top"><Link className="auth-brand" href="/"><span><Blocks size={21}/></span> mine<strong>world</strong></Link><form action={signOut}><button className="quiet-button"><LogOut size={16}/> Çıkış yap</button></form></header><section className="dashboard-content"><p className="section-kicker">OYUNCU PANELİ</p><h1>Merhaba{profile?.display_name?", "+profile.display_name:"."}</h1><p className="auth-subtitle">{userData.user?.email}</p><div className="dashboard-grid"><section className="panel"><div className="panel-title"><UserRound size={19}/> Profil bilgileri</div><form className="auth-form" action={updateProfile}><label>Görünen ad<input name="display_name" defaultValue={profile?.display_name??""} maxLength={40}/></label><label>Kullanıcı adı<input name="username" defaultValue={profile?.username??""} minLength={3} maxLength={20} placeholder="ornek_oyuncu"/></label><small>3-20 karakter; harf, rakam ve alt çizgi kullanabilirsin.</small><label>Hakkında<textarea name="bio" defaultValue={profile?.bio??""} maxLength={240} rows={4}/></label><button className="auth-submit">Profili kaydet</button></form></section><section className="panel"><div className="panel-title"><Server size={19}/> Sunucu işlemleri</div><p className="panel-copy">Minecraft topluluğunu MineWorld'e ekle. Yeni sunucular incelenene kadar beklemede kalır.</p><Link className="auth-submit link-button" href="/servers/submit">Sunucu ekle</Link><Link className="panel-link" href="/servers">Sunucuları keşfet →</Link></section></div></section></main>;
}
