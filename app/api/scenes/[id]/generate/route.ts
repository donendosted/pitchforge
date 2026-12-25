import { NextRequest } from "next/server";
import { z } from "zod";
import { currentUserId } from "@/lib/auth";
import { updateScene } from "@/lib/store";
import { submitAudioGeneration, submitAvatarGeneration, submitImageGeneration, submitVideoGeneration } from "@/lib/hedra";
import { ok, fail } from "@/lib/api";

const bodySchema=z.object({modelId:z.string().min(1),input:z.record(z.string(),z.unknown())});
export async function POST(req:NextRequest,{params}:{params:Promise<{id:string}>}){
  try {
    const {modelId,input}=bodySchema.parse(await req.json());
    const user=await currentUserId(); const sceneId=(await params).id;
    const found=await updateScene(sceneId,user,{status:"generating"});
    if(!found) return fail(new Error("Scene not found"),404);
    const key=`pitchforge-${found.project._id}-${sceneId}-${modelId}`;
    const fn=found.scene.mediaType==="image"?submitImageGeneration:found.scene.mediaType==="avatar"?submitAvatarGeneration:submitVideoGeneration;
    const job:any=await fn(modelId,input,key);
    await updateScene(sceneId,user,{hedraJobId:job.id,status:"generating"});
    return ok({jobId:job.id,status:"generating"},202);
  } catch(e) { return fail(e) }
}
