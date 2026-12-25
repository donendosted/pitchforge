import { Schema, model, models } from "mongoose";
const scene = new Schema({ order:Number,title:String,narration:String,visualPrompt:String,duration:Number,mediaType:String,transition:String,status:{type:String,default:"draft"},hedraJobId:String,generatedAssetUrl:String,error:String },{_id:true});
const schema = new Schema({ userId:{type:String,index:true,required:true},repositoryUrl:String,repositoryOwner:String,repositoryName:String,repositoryMetadata:Schema.Types.Mixed,repositoryAnalysis:Schema.Types.Mixed,title:String,description:String,configuration:Schema.Types.Mixed,status:{type:String,default:"draft",index:true},scenes:[scene]},{timestamps:true});
export const ProjectModel = models.Project || model("Project",schema);
