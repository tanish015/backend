class ApiResponse {
    constructor(statusCode,data,message = "Success"){
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.message = message;
        this.success = stausCode < 400;

    }
}

export {ApiResponse}