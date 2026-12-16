import Link from "next/link";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import ScanPanel from "@/components/scan-panel";
export const dynamic="force-dynamic";
export default async function DashboardPage(){
 const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");
 const [usageResult,websiteResult,reportResult,latestResult,profileResult]=await Promise.all([
  supabase.rpc("get_account_usage").single(),supabase.from("websites").select("id",{count:"exact",head:true}),
  supabase.from("scan_reports").select("id",{count:"exact",head:true}).eq("status","completed"),
  supabase.from("scan_reports").select("id,target_url,status,overall_score,grade,created_at").order("created_at",{ascending:false}).limit(5),
  supabase.from("profiles").select("display_name").eq("id",user.id).maybeSingle()
 ]);
 const usage=usageResult.data;const plan=usage?.plan??"free";
 return <main className="dashboardShell"><header className="dashNav"><Link className="brand" href="/">web<span>pulse</span><i>.</i></Link><div className="dashUser"><span>{profileResult.data?.display_name||user.email}</span><form action="/auth/signout" method="post"><button type="submit">Sign out ↗</button></form></div></header>
 <section className="dashIntro"><div className="eyebrow"><span className="pulseDot"/> WORKSPACE</div><h1>Your website<br/><em>command center.</em></h1><p>Monitor website health, run real technical audits, and keep your reports in one place.</p></section>
 <section className="dashCards"><article><small>WEBSITES</small><strong>{websiteResult.count??0}</strong><span>Registered in your workspace</span></article><article><small>SCANS COMPLETED</small><strong>{reportResult.count??0}</strong><span>Saved scan reports</span></article><article><small>PLAN</small><strong>{plan.charAt(0).toUpperCase()+plan.slice(1)}</strong><span>{usage?usage.scans_used+" / "+usage.scans_limit+" scans used this month":"Usage unavailable"}</span></article></section>
 <ScanPanel/><section className="historyPanel"><div className="panelHead"><div><div className="eyebrow">YOUR ACTIVITY</div><h2>Recent scan reports</h2></div></div>
 {latestResult.data?.length?<div className="historyList">{latestResult.data.map(report=><div className="historyRow" key={report.id}><div><strong>{report.target_url}</strong><small>{new Date(report.created_at).toLocaleString("en",{dateStyle:"medium",timeStyle:"short"})}</small></div><span className={"reportStatus "+report.status}>{report.status}</span><b>{report.overall_score===null?"—":report.overall_score+"/100"}</b></div>)}</div>:<p className="emptyHistory">No scan reports yet. Run your first website audit above.</p>}
 </section><footer><Link className="brand" href="/">web<span>pulse</span><i>.</i></Link><span>Private workspace · Your scan data is protected by row-level security.</span><span>© {new Date().getFullYear()} WEBPULSE</span></footer></main>;
}
