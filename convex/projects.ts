import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const now=()=>new Date().toISOString();
const expose=(doc:any)=>doc?{...doc,_id:doc._id.toString()}:null;
export const list=query({args:{userId:v.string()},handler:async(ctx,{userId})=>(await ctx.db.query("projects").withIndex("by_user",q=>q.eq("userId",userId)).order("desc").collect()).map(expose)});
export const get=query({args:{id:v.string(),userId:v.string()},handler:async(ctx,{id,userId})=>{const doc=await ctx.db.get(id as any);return doc?.userId===userId?expose(doc):null}});
export const create=mutation({args:{userId:v.string(),input:v.any()},handler:async(ctx,{userId,input})=>{const time=now();const id=await ctx.db.insert("projects",{userId,repositoryUrl:input.repositoryUrl,repositoryOwner:input.repositoryOwner,repositoryName:input.repositoryName,repositoryMetadata:input.repositoryMetadata,repositoryAnalysis:input.repositoryAnalysis,title:input.title||input.repositoryName,description:input.description||"",configuration:input.configuration||{},status:"draft",scenes:input.scenes||[],createdAt:time,updatedAt:time});return expose(await ctx.db.get(id))}});
export const update=mutation({args:{id:v.string(),userId:v.string(),patch:v.any()},handler:async(ctx,{id,userId,patch})=>{const doc=await ctx.db.get(id as any);if(!doc||doc.userId!==userId)return null;await ctx.db.patch(doc._id,{...patch,updatedAt:now()});return expose(await ctx.db.get(doc._id))}});
export const remove=mutation({args:{id:v.string(),userId:v.string()},handler:async(ctx,{id,userId})=>{const doc=await ctx.db.get(id as any);if(!doc||doc.userId!==userId)return false;await ctx.db.delete(doc._id);return true}});
