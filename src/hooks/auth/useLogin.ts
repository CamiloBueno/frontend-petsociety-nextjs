import Cookies from 'js-cookie'
import {AuthService} from "@/services/auth.service"

export const useLogin = () => {
    
    const login = async (email: string, password: string) => {
        
        const authService = new AuthService('http://localhost:3000/');
        const result =  await authService.login(email, password)
        
        if(!result && result.user && result.tocken) {
            Cookies.set('token', result.tocken);
            Cookies.set('currentUser', JSON.stringify(result.user)); 
        }

        return result.user;
    }

    return {login}
}