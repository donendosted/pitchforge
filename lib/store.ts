import { randomUUID } from "crypto";
import { ConvexHttpClient } from "convex/browser";
import type { Project, Scene } from "./types";
const memory = new Map<string, Project & {userId:string}>(); const now=()=>new Date().toISOString();
const convex=()=>process.env.NEXT_PUBLIC_CONVEX_URL?new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL):null;
const functions={list:"projects:list",get:"projects:get",create:"projects:create",update:"projects:update",remove:"projects:remove"};
export async function listProjects(userId:string){const c=convex();if(c)return await c.query(functions.list as any,{userId}) as Project[];return [...memory.values()].filter(p=>p.userId===userId).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));}
export async function getProject(id:string,userId:string){const c=convex();if(c)return await c.query(functions.get as any,{id,userId}) as Project|null;const p=memory.get(id);return p?.userId===userId?p:null}
export async function createProject(userId:string,input:any){const c=convex();if(c)return await c.mutation(functions.create as any,{userId,input}) as Project;const _id=randomUUID(),p={_id,userId,status:"draft",title:input.repositoryName,description:input.description||"",configuration:input.configuration||{},scenes:[],...input,createdAt:now(),updatedAt:now()} as any;memory.set(_id,p);return p}
export async function updateProject(id:string,userId:string,patch:any){const c=convex();if(c)return await c.mutation(functions.update as any,{id,userId,patch}) as Project|null;const p=memory.get(id);if(!p||p.userId!==userId)return null;Object.assign(p,patch,{updatedAt:now()});return p}
export async function deleteProject(id:string,userId:string){const c=convex();if(c)return await c.mutation(functions.remove as any,{id,userId}) as boolean;const p=memory.get(id);if(!p||p.userId!==userId)return false;memory.delete(id);return true}
export async function updateScene(id:string,userId:string,patch:Partial<Scene>){const projects=await listProjects(userId);for(const p of projects){const s=(p.scenes||[]).find(x=>x._id===id);if(s){Object.assign(s,patch);await updateProject(p._id,userId,{scenes:p.scenes});return {project:p,scene:s}}}return null}
