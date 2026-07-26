import SubjectRepository  from "../repositories/subject.repository.js";


class SubjectService {
    async createSubject(subjectData) {
            const subject = await SubjectRepository.getSubjectByName(subjectData.name);
            if(subject){
                throw new Error('Subject already exists');
            }
            return SubjectRepository.createSubject(subjectData);
    }









    async getAllSubjects() {
        return SubjectRepository.getAllSubjects();
    }

    async getSubjectById(id) {
        return SubjectRepository.getSubjectById(id);
    }
}