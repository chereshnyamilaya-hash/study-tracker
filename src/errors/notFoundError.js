export default class DatabaseConnectionError extends Error {
    constructor(message,options) {
        super(message);
        this.name = 'NotFoundError';
        this.cause = options.cause;
        this.status = 400; //TODO: change status code or delete
    }
}