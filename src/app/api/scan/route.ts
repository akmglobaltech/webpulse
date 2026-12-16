import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
import {fetchPublicWebsite,validatePublicTarget} from "@/lib/scanner/secure-fetch";
import {runBasicAudit,scoreAudit} from "@/lib/scanner/audit";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(request:Request){
 const supabase=await createClient();
 const {data:{user},error:authError}=await supabase.auth.getUser();
 if(authError||!user)return NextResponse.json({error:"Please sign in to run a scan."},{status:401});
 let payload:unknown;try{payload=await request.json();}catch{return NextResponse.json({error:"Invalid request body."},{status:400});}
 const raw=typeof payload==="object"&&payload!==null&&"url" in payload?String((payload as {url:unknown}).url).trim():"";
 if(!raw||raw.length>2048)return NextResponse.json({error:"Enter a valid website URL."},{status:400});
 let target:URL;try{target=new URL(/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw)?raw:"https://"+raw);if(!["http:","https:"].includes(target.protocol)||!target.hostname||target.username||target.password)throw Error();target.hash="";}catch{return NextResponse.json({error:"Enter a valid public HTTP or HTTPS website URL."},{status:400});}
 const normalizedHost=target.hostname.toLowerCase().replace(/^www\./,"");
 try { await validatePublicTarget(target.toString()); }
 catch (error) { return NextResponse.json({error:error instanceof Error?error.message:"Target is not publicly reachable."},{status:422}); }
 const {data:quota,error:quotaError}=await supabase.rpc("consume_scan_credit").single();
 if(quotaError)return NextResponse.json({error:"Unable to verify your scan allowance. Please try again."},{status:500});
 if(!quota?.allowed)return NextResponse.json({error:"Monthly scan limit reached ("+quota.scans_used+"/"+quota.scans_limit+")."},{status:429});
 let websiteId:string|null=null;
 const {data:existing}=await supabase.from("websites").select("id").eq("user_id",user.id).eq("normalized_host",normalizedHost).maybeSingle();
 if(existing){websiteId=existing.id;await supabase.from("websites").update({url:target.toString()}).eq("id",websiteId);}
 else{
  const {data:website,error}=await supabase.from("websites").insert({user_id:user.id,url:target.toString(),normalized_host:normalizedHost,label:normalizedHost}).select("id").single();
  if(error)return NextResponse.json({error:"Scan allowance was used, but website registration failed."},{status:500});websiteId=website.id;
 }
 const {data:report,error:reportError}=await supabase.from("scan_reports").insert({user_id:user.id,website_id:websiteId,target_url:target.toString(),status:"running",started_at:new Date().toISOString()}).select("id").single();
 if(reportError||!report)return NextResponse.json({error:"Could not create the scan report."},{status:500});
 try{
  const fetched=await fetchPublicWebsite(target.toString());
  const checks=runBasicAudit(fetched.body,fetched.headers,fetched.status,fetched.finalUrl);
  const result=scoreAudit(checks);
  const {error:saveError}=await supabase.from("scan_results").insert(checks.map(c=>({report_id:report.id,category:c.category,check_key:c.check_key,title:c.title,status:c.status,score:c.score,details:c.details})));
  if(saveError)throw new Error("Audit completed but its results could not be saved.");
  const {error:updateError}=await supabase.from("scan_reports").update({status:"completed",overall_score:result.score,grade:result.grade,summary:{...result,final_url:fetched.finalUrl,checks_total:checks.length},completed_at:new Date().toISOString()}).eq("id",report.id);
  if(updateError)throw new Error("Audit completed but the report could not be finalized.");
  return NextResponse.json({report_id:report.id,...result,final_url:fetched.finalUrl,checks});
 }catch(error){
  const message=error instanceof Error?error.message:"The website could not be scanned.";
  await supabase.from("scan_reports").update({status:"failed",summary:{error:message},completed_at:new Date().toISOString()}).eq("id",report.id);
  return NextResponse.json({error:message,report_id:report.id},{status:422});
 }
}
