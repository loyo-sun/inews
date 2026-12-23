import {updates} from "../updates";
export function GET(){return Response.json(updates.map(({id,author,authorId,collector,note,publishedAt,text,sources,href})=>({id,author,authorId,collector,note,publishedAt,text,sources,href})))}
