import apiRequest from '../apis/api-request';
import { selectAuthToken } from '../redux/reducers/authReducers';

const AuthServices = {

    login: async (data) => {

        return apiRequest({
            method:"POST",
            data: data,
            url: `/api/api/users/login`,
        });
    },

}

export default AuthServices
