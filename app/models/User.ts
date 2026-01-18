import {Schema , Model , model, models} from "mongoose";

const UserSchema = new Schema(
    {
        name: {
            type: String,
            require: true,
            trim:true
        },
        email: {
            type: String,
            require: true,
            trim: true
        },
        phoneNumber: {
            type: Number,
            require: true,
            trim:true
        },
        role: {
            type: String,
            require: true,
            trim: true
        },
        password: {
            type: String,
            require: true,
            trim: true
        },
        planId: {
            type: Schema.Types.ObjectId,
            ref: "Plan",
        }
    },
    {
        timestamps: true
    }
);

export default models.User || model("User",UserSchema);