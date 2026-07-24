import mongoose from 'mongoose';

const studySessionSchema = new mongoose.Schema({
    subject: {
        ref: 'Subject',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    duration: {
        type: Number,
        required: true,
    },
    notes:{
        type: String,
    }
})

export default mongoose.model('StudySession', studySessionSchema);