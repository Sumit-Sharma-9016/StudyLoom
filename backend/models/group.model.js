import mongoose from 'mongoose';

const groupSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
        enum: ["group", "community"]
    },
    description: String,
    icon: String,
    members: [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            default: []
        }
    ],
    admins: [
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            default: []
        },
    ],
    owner: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true,
    }
}, {timestamps: true});

const Group = mongoose.model('Group', groupSchema);

export default Group;