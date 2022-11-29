import Swal from 'sweetalert2';
import { BehaviorSubject } from 'rxjs';
import { types } from '../types/types';
import { startLoading, finishLoading } from './ui';
import { makePOST } from '../helpers/makeRequest';
export const tokenSubject = new BehaviorSubject((localStorage.getItem('email')));

export const token = tokenSubject.asObservable()

export const startLoginEmailPassword = (email, password) => {
    return (dispatch) => {

        dispatch(startLoading());
        console.log({ email, password })
        return makePOST("auth/login", { email, password })
            .then((response) => {
                console.log(response)
                const data = response.data
                dispatch(login(data.access_token, data.name, email));
                localStorage.setItem('email', email)
                if (data.access_token) {
                    localStorage.setItem('token', "JWT " + data.access_token)
                }
                localStorage.setItem('idRol', data.idRol)
                localStorage.setItem('idUser', data.idUser)
                localStorage.setItem('userProps', JSON.stringify(data))
                //localStorage.setItem('selectedClient', data.clients[0] || '')
                tokenSubject.next("JWT " + data.access_token)
                dispatch(finishLoading());
            })
            .catch(e => {
                console.log(e)
                dispatch(finishLoading());
                Swal.fire('Error', 'Por favor ingrese una contraseña o usuario válidos', 'error');
            })

    }
}

export const login = (uid, displayName, token) => ({
    type: types.login,
    payload: {
        uid,
        displayName,
        token
    }
});

export const startLogout = () => {
    return async (dispatch) => {
        localStorage.removeItem('email')
        localStorage.removeItem('token')
        tokenSubject.next(null)
        dispatch(logout());
    }
}


export const logout = () => ({
    type: types.logout
})


