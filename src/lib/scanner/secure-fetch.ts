import { resolve4 } from "node:dns/promises";
import { isIP } from "node:net";
import http from "node:http";
import https from "node:https";

const MAX_BYTES = 1_500_000;
const TIMEOUT_MS = 8_000;
const MAX_REDIRECTS = 3;

function ipv4ToNumber(ip: string): number {
  return ip.split(".").reduce((value, part) => ((value << 8) | Number(part)) >>> 0, 0);
}
function isBlockedIPv4(ip: string): boolean {
  const value = ipv4ToNumber(ip);
  const ranges: Array<[string, number]> = [
    ["0.0.0.0",8],["10.0.0.0",8],["100.64.0.0",10],["127.0.0.0",8],
    ["169.254.0.0",16],["172.16.0.0",12],["192.0.0.0",24],["192.0.2.0",24],
    ["192.88.99.0",24],["192.168.0.0",16],["198.18.0.0",15],["198.51.100.0",24],
    ["203.0.113.0",24],["224.0.0.0",4],["240.0.0.0",4],
  ];
  return ranges.some(([base,bits]) => {
    const mask = (0xffffffff << (32-bits)) >>> 0;
    return (value & mask) === (ipv4ToNumber(base) & mask);
  });
}
async function resolvePublicIPv4(host: string): Promise<string> {
  if (host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("This hostname is not publicly routable.");
  if (isIP(host) === 4) {
    if (isBlockedIPv4(host)) throw new Error("Private or reserved IP addresses cannot be scanned.");
    return host;
  }
  if (isIP(host) === 6) throw new Error("IPv6 targets are not supported by this initial scanner.");
  const records = await resolve4(host);
  if (!records.length) throw new Error("The hostname has no public IPv4 address. IPv6-only targets are not supported yet.");
  if (records.some(address => isBlockedIPv4(address))) throw new Error("The hostname resolves to a private or reserved address.");
  return records[0];
}
function requestPinned(url: URL, ip: string): Promise<{status:number;headers:http.IncomingHttpHeaders;body:string}> {
  return new Promise((resolve,reject) => {
    const transport = url.protocol === "https:" ? https : http;
    const request = transport.request({
      protocol:url.protocol, hostname:url.hostname, port:url.port || (url.protocol === "https:" ? 443 : 80),
      path:url.pathname + url.search, method:"GET", agent:false,
      headers:{"User-Agent":"WEBPULSE-Bot/1.0","Accept":"text/html,application/xhtml+xml;q=0.9","Accept-Encoding":"identity","Connection":"close"},
      lookup:(_hostname,options,callback) => {
        if (options && typeof options === "object" && "all" in options && options.all) callback(null,[{address:ip,family:4}]);
        else callback(null,ip,4);
      },
      ...(url.protocol === "https:" && isIP(url.hostname) === 0 ? {servername:url.hostname} : {}),
    }, response => {
      const chunks:Buffer[]=[]; let size=0;
      response.on("data",(chunk:Buffer) => { size+=chunk.length; if(size>MAX_BYTES){request.destroy(new Error("Website response exceeded the 1.5 MB scan limit."));return;} chunks.push(chunk); });
      response.on("end",()=>resolve({status:response.statusCode ?? 0,headers:response.headers,body:Buffer.concat(chunks).toString("utf8")}));
      response.on("error",reject);
    });
    request.setTimeout(TIMEOUT_MS,()=>request.destroy(new Error("Website request timed out.")));
    const hardTimeout = setTimeout(() => request.destroy(new Error("Website scan exceeded the 8-second time limit.")), TIMEOUT_MS);
    request.on("close", () => clearTimeout(hardTimeout));
    request.on("error",reject); request.end();
  });
}
export async function fetchPublicWebsite(input:string) {
  let current=new URL(input);
  for(let hop=0;hop<=MAX_REDIRECTS;hop++){
    if(!["http:","https:"].includes(current.protocol)) throw new Error("Only HTTP and HTTPS URLs are supported.");
    if(current.username || current.password) throw new Error("URLs containing credentials are not allowed.");
    if(current.port) throw new Error("Only the default HTTP (80) and HTTPS (443) ports are allowed.");
    if(!current.hostname || current.hostname.includes("%")) throw new Error("Invalid hostname.");
    const pinnedIp=await resolvePublicIPv4(current.hostname);
    const response=await requestPinned(current,pinnedIp);
    if([301,302,303,307,308].includes(response.status) && response.headers.location){
      if(hop===MAX_REDIRECTS) throw new Error("The website redirected too many times.");
      current=new URL(response.headers.location,current); continue;
    }
    const contentType=String(response.headers["content-type"] ?? "").toLowerCase();
    if(!contentType.includes("text/html") && !contentType.includes("application/xhtml+xml")) throw new Error("The target did not return an HTML page.");
    return {...response,finalUrl:current.toString(),contentType};
  }
  throw new Error("Unable to fetch the target website.");
}

export async function validatePublicTarget(input: string) {
  const url = new URL(input);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Only HTTP and HTTPS URLs are supported.");
  if (url.username || url.password) throw new Error("URLs containing credentials are not allowed.");
  if (url.port) throw new Error("Only the default HTTP (80) and HTTPS (443) ports are allowed.");
  await resolvePublicIPv4(url.hostname);
}
