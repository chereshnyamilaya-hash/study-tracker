import SubjectRepository from "../repositories/subject.repository.js";
import NotFoundError from "../errors/subjectLayer/NotFoundError.js";


class SubjectService {

    async createSubject(subjectData) {
        const subject = await SubjectRepository.getSubjectByName(subjectData.name);
        if (subject) {
            throw new Error('Subject already exists');
        }
        return SubjectRepository.createSubject(subjectData);
    }

    async deleteSubject(id) {
        const subject = await SubjectRepository.getSubjectById(id);
        if (!subject) {
            throw new NotFoundError('Subject not found');
        }
        return SubjectRepository.deleteSubject(id);
    }

    async updateSubject(id, subjectData) {
        const subject = await SubjectRepository.getSubjectById(id);
        if (!subject) {
            throw new NotFoundError('Subject not found');
        }
        return SubjectRepository.updateSubject(id, subjectData);
    }


    async getAllSubjects() {
        return SubjectRepository.getAllSubjects();
    }

    async getSubjectById(id) {
        const subject = await SubjectRepository.getSubjectById(id);
        if (!subject) {
            throw new NotFoundError('Subject not found');
        }
        return subject;
    }

    async getSubjectByName(name) {
        const subject = await SubjectRepository.getSubjectByName(name);
        if (!subject) {
            throw new NotFoundError('Subject not found');
        }
        return subject;
    }
}

export default new SubjectService();