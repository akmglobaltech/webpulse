import Link from "next/link";
import {signIn} from "@/app/auth/actions";
export default async function LoginPage({searchParams}:{searchParams:Promise<{error?:string;message?:string}>}){
 const p=await searchParams;
 return <main className="authShell"><Link className="brand" href="/">web<span>pulse</span><i>.</i></Link><section className="authCard"><div className="eyebrow">WELCOME BACK</div><h1>Sign in to your<br/><em>workspace.</em></h1><p>Continue to your website intelligence dashboard.</p>{p.error&&<div className="formError">{p.error}</div>}{p.message&&<div className="formMessage">{p.message}</div>}<form action={signIn}><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required/><label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required/><button className="primaryButton authSubmit" type="submit">Sign in <span>→</span></button></form><div className="authFoot">New to WEBPULSE? <Link href="/signup">Create an account</Link></div></section><span className="authLegal">Secure sign-in powered by Supabase Auth</span></main>;
}
