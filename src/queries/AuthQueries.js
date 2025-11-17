import AuthServices from "../services/AuthServices.js";
import { useMutation } from "@tanstack/react-query";

const useLoginMutation = (onData) => {
    
    return useMutation({
        mutationFn: AuthServices.login,
        onSuccess: (data) => {
            onData(data);
        },
        onError: (error) => {
            onData(error);
        },
    });
};

const AuthQueries = {
    useLoginMutation,
};

export default AuthQueries
