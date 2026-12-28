"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function updateProfile(formData:FormData){
 const supabase=await createClient();const {data,error:claimsError}=await supabase.auth.getClaims();const userId=data?.claims?.sub;
 if(claimsError||typeof userId!=="string")redirect("/login");
 const username=String(formData.get("username")??"").trim()||null;const display_name=String(formData.get("display_name")??"").trim();const bio=String(formData.get("bio")??"").trim();
 if(username&&!/^[a-zA-Z0-9_]{3,20}$/.test(username))throw new Error("Kullanıcı adı 3-20 karakter olmalı; yalnızca harf, rakam ve alt çizgi kullan.");
 if(display_name.length>40||bio.length>240)throw new Error("Profil alanları izin verilen uzunluğu aşıyor.");
 const {error}=await supabase.from("profiles").update({username,display_name,bio}).eq("id",userId);
 if(error)throw new Error(error.code==="23505"?"Bu kullanıcı adı zaten kullanılıyor.":error.message);
 revalidatePath("/account");
}
export async function signOut(){const supabase=await createClient();await supabase.auth.signOut();redirect("/");}
