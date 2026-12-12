const BASE=process.env.NEXT_PUBLIC_API_URL||"http://localhost:5000/api";
export async function api(path:string, options:RequestInit={}) {
 const token=typeof window!=="undefined"?localStorage.getItem("insurecore_token"):"";
 const res=await fetch(`${BASE}${path}`,{...options,headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{ }),...(options.headers||{})}});
 const data=await res.json().catch(()=>({message:"Unexpected server response"}));
 if(!res.ok) throw new Error(data.message||"Request failed");
 return data;
}
export function logout(){localStorage.removeItem("insurecore_token");localStorage.removeItem("insurecore_user");window.location.href="/login"}
