import {profiles} from "./profiles";
import {z} from "astro/zod";
const schema=z.object({
  authorId:z.string().refine(id=>Object.hasOwn(profiles,id),"请填写已建档的采集作者 ID"),
  publishedAt:z.string().datetime({offset:true}),
  text:z.string().trim().min(10).max(400),
  note:z.string().trim().max(150).optional(),
  sources:z.array(z.object({name:z.string().trim().min(1),url:z.string().url().startsWith("https://")})).min(1),
  draft:z.boolean().default(false)
});
export const updates=Object.entries(import.meta.glob("./updates/*.json",{eager:true,import:"default"}))
.map(([path,raw])=>{
  const id=path.split("/").pop()!.replace(/\.json$/,"");
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) throw Error("无效的动态文件名 "+id);
  const data=schema.parse(raw);
  return {...data,id,collector:profiles[data.authorId].name,author:data.sources[0].name,href:data.sources[0].url};
}).filter(item=>!item.draft && Date.parse(item.publishedAt)<=Date.now())
.sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)||b.id.localeCompare(a.id));
export type Update=typeof updates[number];
const fmt=new Intl.DateTimeFormat("zh-CN",{timeZone:"Asia/Shanghai",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
export const stamp=(item:Update)=>fmt.format(new Date(item.publishedAt));
