import axios from   'axios';
const api = axios.create({
    baseURL:"https:///localhost:8083/api"
});

export function readError(error){
    if (error.response) {
        const data = error.response.data;
        const text = typeof data == "string" ? data : data?.message || data?.error || JSON.stringify(data);
        return error.response.status + ":" +text;

    }
    return "Cannot reach the server . Is Spring Boot running?";
}

export function readMessage(response, fallback = "Done successfully") {
    return typeof response.data == "string" ? response.data : fallback;
}
export default api ;
