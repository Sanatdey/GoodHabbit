import {Schema, model, models} from "mongoose";

const TaskSchema = new Schema(
    {
        name: {
            type: String,
            require: true,
            trim:true
        },
        target: {
            type: String,
            require: true
        },
    },{
        timestamps: true
    }
);

export default models.Task || model("Task" , TaskSchema);