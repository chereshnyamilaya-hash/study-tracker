
import subjectService from "../services/subject.service.js";


class SubjectController {
    async createSubject(req, res,next) {
        try{
            const subject = await subjectService.createSubject(req.body,user); // todo auth
        }
        catch(err){
            console.log(err);
        }
    }
}