import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String},
    isActive: {
        type: Boolean,
        default: true,
    },
    color: {
        type: String},
    goalHours: {
        type: Number,
        required: true,
        default: 0,  //todo: default: Date.now ???
    },

});

export default mongoose.model('Subject', subjectSchema);
