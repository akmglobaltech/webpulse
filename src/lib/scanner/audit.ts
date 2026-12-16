import type { IncomingHttpHeaders } from "node:http";
export type AuditCheck={category:"on_page"|"technical"|"security";check_key:string;title:string;status:"pass"|"warning"|"fail";score:number;details:Record<string,string|number|boolean|null>};
function extract(html:string,pattern:RegExp){return html.match(pattern)?.[1]?.trim()??null;}
export function runBasicAudit(html:string,headers:IncomingHttpHeaders,statusCode:number,finalUrl:string):AuditCheck[]{
 const title=extract(html,/<title[^>]*>([\s\S]*?)<\/title>/i);
 const description=extract(html,/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["'][^>]*>/i)??extract(html,/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["'][^>]*>/i);
 const h1=(html.match(/<h1(?:\s|>)/gi)??[]).length;
 const imgs=html.match(/<img\b[^>]*>/gi)??[];
 const missingAlt=imgs.filter(t=>!/\balt\s*=\s*["'][^"']*["']/i.test(t)).length;
 const canonical=/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["']/i.exec(html)?.[1]??null;
 const robots=/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*\bcontent=["']([^"']+)["']/i.exec(html)?.[1]??null;
 const lang=/<html\b[^>]*\blang=["']([^"']+)["']/i.exec(html)?.[1]??null;
 const viewport=/<meta\b(?=[^>]*\bname=["']viewport["'])/i.test(html);
 const https=finalUrl.startsWith("https://");
 const csp=Boolean(headers["content-security-policy"]),hsts=Boolean(headers["strict-transport-security"]);
 const nosniff=String(headers["x-content-type-options"]??"").toLowerCase()==="nosniff";
 const frame=Boolean(headers["x-frame-options"])||/frame-ancestors/i.test(String(headers["content-security-policy"]??""));
 const mixed=https&&/(?:src|href)\s*=\s*["']http:\/\//i.test(html);
 const checks:AuditCheck[]=[];
 const add=(category:AuditCheck["category"],key:string,label:string,pass:boolean,warn:boolean,details:AuditCheck["details"])=>checks.push({category,check_key:key,title:label,status:pass?"pass":warn?"warning":"fail",score:pass?100:warn?50:0,details});
 add("technical","http_status","Website responds successfully",statusCode>=200&&statusCode<400,statusCode>=400&&statusCode<500,{status_code:statusCode});
 add("on_page","title_tag","SEO title tag",Boolean(title),false,{found:Boolean(title),length:title?.length??0,value:title?.slice(0,180)??null});
 add("on_page","meta_description","Meta description",Boolean(description),false,{found:Boolean(description),length:description?.length??0,value:description?.slice(0,220)??null});
 add("on_page","h1_heading","Single clear H1 heading",h1===1,h1===0||h1>2,{h1_count:h1});
 add("on_page","canonical_url","Canonical URL",Boolean(canonical),false,{found:Boolean(canonical),value:canonical});
 add("on_page","image_alt","Image alternative text",missingAlt===0,missingAlt>0&&missingAlt<imgs.length,{images_found:imgs.length,images_missing_alt:missingAlt});
 add("on_page","html_lang","HTML language attribute",Boolean(lang),false,{value:lang});
 add("technical","mobile_viewport","Mobile viewport configured",viewport,false,{configured:viewport});
 add("technical","robots_meta","Robots meta directive",!robots||!/\bnoindex\b/i.test(robots),false,{directive:robots});
 add("security","https","HTTPS encryption",https,false,{enabled:https});
 add("security","mixed_content","No obvious mixed content",!mixed,false,{detected:mixed});
 add("security","content_security_policy","Content Security Policy",csp,true,{configured:csp});
 add("security","hsts","HTTP Strict Transport Security",hsts,true,{configured:hsts});
 add("security","nosniff","MIME sniffing protection",nosniff,true,{configured:nosniff});
 add("security","frame_protection","Clickjacking protection",frame,true,{configured:frame});
 return checks;
}
export function scoreAudit(checks:AuditCheck[]){
 const score=Math.round(checks.reduce((s,c)=>s+c.score,0)/Math.max(checks.length,1));
 return {score,grade:score>=95?"A+":score>=85?"A":score>=70?"B":score>=50?"C":"D",passed:checks.filter(c=>c.status==="pass").length,warnings:checks.filter(c=>c.status==="warning").length,failed:checks.filter(c=>c.status==="fail").length};
}
