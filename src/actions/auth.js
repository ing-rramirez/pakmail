import Swal from 'sweetalert2';
import { BehaviorSubject } from 'rxjs';
import { types } from '../types/types';
import { startLoading, finishLoading } from './ui';
import { makePOST } from '../helpers/makeRequest';
export const tokenSubject = new BehaviorSubject((localStorage.getItem('token')));

export const token = tokenSubject.asObservable()

export const startLoginEmailPassword = (username, password) => {
    return (dispatch) => {

        dispatch(startLoading());

        return makePOST("auth", { username, password })
            .then(({ data }) => {
                console.log(data)
                dispatch(login(data.access_token, data.name, username));
                localStorage.setItem('email', username)
                localStorage.setItem('token', "JWT "+ data.access_token)
                localStorage.setItem('idRol', data.idRol)
                localStorage.setItem('idUser', data.idUser)
                tokenSubject.next("JWT "+ data.access_token)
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


