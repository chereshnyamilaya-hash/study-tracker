import Subject from "../models/subject.model.js";


class SubjectRepository {
    async createSubject(subjectData) {
        return Subject.create(subjectData);
    }

    async deleteSubject(id) {
        await Subject.findByIdAndDelete(id);
    }

    async getSubjectById(id) {
        return Subject.findById(id);
    }

    async getAllSubjects() {
        return Subject.find();
    }

    async getSubjectsByName(name) {
        return Subject.findOne({name});
    }

    async updateSubject(id, subjectData) {
        await Subject.findByIdAndUpdate(id, subjectData, {new: true}, {runValidators: true});
    }
}


export default new SubjectRepository();








