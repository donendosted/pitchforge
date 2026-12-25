import { HedraClient } from "@hedra/sdk";
/** Hedra calls are server-only. Model ids and inputs are obtained from the live catalog. */
const client=process.env.HEDRA_API_KEY?new HedraClient({apiKey:process.env.HEDRA_API_KEY}):null;
export async function getModelCatalog(){if(!client)throw new Error("HEDRA_API_KEY is not configured. Generation is unavailable in development mode.");return client.models.list()}
async function submit(modelId:string,input:Record<string,unknown>,idempotencyKey:string){if(!client)throw new Error("HEDRA_API_KEY is not configured. No media job was submitted.");const model=await client.models.get(modelId);return client.jobs.submit(modelId,{input},{idempotencyKey})}
export const submitImageGeneration=(modelId:string,input:Record<string,unknown>,key:string)=>submit(modelId,input,key);
export const submitVideoGeneration=(modelId:string,input:Record<string,unknown>,key:string)=>submit(modelId,input,key);
export const submitAvatarGeneration=(modelId:string,input:Record<string,unknown>,key:string)=>submit(modelId,input,key);
export const submitAudioGeneration=(modelId:string,input:Record<string,unknown>,key:string)=>submit(modelId,input,key);
export async function getGenerationStatus(jobId:string){if(!client)throw new Error("HEDRA_API_KEY is not configured.");return client.jobs.get(jobId)}
export const retrieveGenerationResult=getGenerationStatus;
export async function uploadGeneratedAsset(url:string){if(!process.env.CLOUDINARY_URL)return url;const cloudinary=await import("cloudinary");const result=await cloudinary.v2.uploader.upload(url,{resource_type:"auto",folder:"pitchforge"});return result.secure_url}
