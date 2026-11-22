class ApiResponse {
    constructor(statusCode, message="Success", data=null) {
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.success = statusCode < 400; // anything less than 400 consider success : true
    };

}
export default ApiResponse;