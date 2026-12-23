import type { CollectionEntry } from "astro:content";
export function selected(data:CollectionEntry<"blog">["data"]){
  const r=data.review;
  if(!r) return data.authorId==="daniel-adrian" && !!data.featured;
  return r.recommend && r.scores.every(n=>n>=3) && r.scores[2]===4 && r.scores.reduce((a,b)=>a+b,0)>=18;
}