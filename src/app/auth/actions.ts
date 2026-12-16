"use server";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
export async function signIn(formData:FormData){
 const email=String(formData.get("email")??"").trim(),password=String(formData.get("password")??"");
 if(!email||!password)redirect("/login?error=Enter%20your%20email%20and%20password");
 const supabase=await createClient();const {error}=await supabase.auth.signInWithPassword({email,password});
 if(error)redirect("/login?error="+encodeURIComponent(error.message));redirect("/dashboard");
}
export async function signUp(formData:FormData){
 const email=String(formData.get("email")??"").trim(),password=String(formData.get("password")??""),name=String(formData.get("name")??"").trim().slice(0,80);
 if(!email||password.length<8)redirect("/signup?error=Use%20a%20valid%20email%20and%20a%20password%20of%20at%20least%208%20characters");
 const supabase=await createClient(),siteUrl=process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000";
 const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:siteUrl+"/auth/callback",data:{display_name:name}}});
 if(error)redirect("/signup?error="+encodeURIComponent(error.message));
 if(data.session)redirect("/dashboard");redirect("/login?message=Check%20your%20email%20to%20confirm%20your%20account");
}
