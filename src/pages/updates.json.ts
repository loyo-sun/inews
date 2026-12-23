import {updates} from "../updates";
export function GET(){return Response.json(updates.map(({id,author,publishedAt,text,sources,href})=>({id,author,publishedAt,text,sources,href})))}
