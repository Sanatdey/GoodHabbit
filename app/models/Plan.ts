import {Schema , model, models} from "mongoose";


const PlanSchema = new Schema(
    {
        name:{
            type: String,
            require: true,
            trim: true
        },
        prefix:{
            type: String,
            require: true,
            trim: true
        },
        isCustom: {
            type: Boolean,
            default : false
        }
    },{
        timestamps: true
    }
)

export default models.Plan || model("Plan" , PlanSchema);