import {updates} from "../updates";
export function GET(){return Response.json(updates.map(({id,authorId,publishedAt,text,sources,href})=>({id,authorId,publishedAt,text,sources,href})))}
