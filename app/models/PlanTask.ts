import {Schema , model, models} from "mongoose";

const PlanTaskSchema = new Schema(
    {
        planId: {
            type: Schema.Types.ObjectId,
            ref: "Plan",
            require: true
        },
        taskId: {
            type: Schema.Types.ObjectId,
            ref: "Task",
            require: true
        }
    },{
        timestamps: true
    }
);

export default models.PlanTask || model("PlanTask", PlanTaskSchema);