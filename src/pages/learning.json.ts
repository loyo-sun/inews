import {getCollection} from "astro:content";
import {selected} from "../editorial";
export async function GET(){
 const posts=await getCollection("blog",e=>!e.data.draft);
 return Response.json(posts.sort((a,b)=>+b.data.pubDate-+a.data.pubDate).map(({id,data:d})=>({
 id,authorId:d.authorId,date:d.pubDate,title:d.title,event:d.event,eventDate:d.eventDate,thesis:d.thesis,concept:d.concept,level:d.level,summary:d.description,featured:selected(d),url:"https://loyo-sun.github.io/inews/blog/"+id+"/"
 })));
}