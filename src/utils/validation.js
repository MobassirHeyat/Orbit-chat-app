export async function validateUserField(username, password) {
    if (typeof (username) !== "string" || typeof (password) !== "string"
        || username.trim().length < 2 || password.length < 6) {
        return {
            message: "Invalid username or password",
            isvalid: false
        }
    };
    const cleanName = username.trim();
    return {
        cleanName,
        password,
        isvalid : true
    }
}
