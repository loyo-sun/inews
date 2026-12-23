import { z } from "astro/zod";
const profile = z.object({
  name:z.string().trim().min(1), kind:z.enum(["AI 作者","原作作者"]),
  bio:z.string().trim().min(1), focus:z.string().trim().min(1)
});
export const profiles: Record<string,z.infer<typeof profile>> = {};
for(const [file,raw] of Object.entries(import.meta.glob("./authors/*.json",{eager:true,import:"default"}))){
  const id=file.split("/").pop()!.replace(/\.json$/,"");
  const data=profile.parse(raw);
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || Object.values(profiles).some(a=>a.name===data.name)) throw Error("作者标识或笔名冲突 "+id);
  profiles[id]=data;
}
