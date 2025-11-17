import axios from "axios";
import {
    onRequest,
    onRequestError,
    onResponse,
    onResponseError,
} from "./api-interceptors";

export const BASE_URL = "https://njs.solminds.com/rightship";
// export const BASE_URL = `https://9bde29dce74e.ngrok-free.app`

const defaultOptions = {
    baseURL: `${BASE_URL}`,
    headers: {
        "Content-Type": "application/json",
    },
};

const instance = axios.create(defaultOptions);
instance.interceptors.request.use(
    (config) => onRequest(config),
    (error) => onRequestError(error)
);
instance.interceptors.response.use(
    (response) => onResponse(response),
    (error) => onResponseError(error)
);
export default instance;
