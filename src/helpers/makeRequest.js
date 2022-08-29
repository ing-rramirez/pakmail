import axios from "axios";
import { startLogout, tokenSubject } from "../actions/auth.js";
import { conf } from "../config/config.js";
const baseURL = conf.apiURL;


export const makeGET = (endpoint = '', query = '') => {
    return sec(axios.get(baseURL + endpoint + query, {
        headers: {
            Authorization: (localStorage.getItem("token")),
            'Content-Type': 'application/json',
        }
    }))
}

export const makePOST = (endpoint = '', body = '') => {
    return sec(axios.post(baseURL + endpoint, body, { headers: { Authorization: (localStorage.getItem("token")), 'Content-Type': 'application/json', } }))
}

export const makePATCH = (endpoint = '', body = '') => {
    return sec(axios.patch(baseURL + endpoint,
        JSON.stringify(body),
        { headers: { Authorization: (localStorage.getItem("token")), 'Content-Type': 'application/json', } }
    ))
}

export const makeDELETE = (endpoint = '', body = '') => {
    var data = JSON.stringify(body)

    var config = {
        method: 'delete',
        url: baseURL + endpoint,
        headers: {
            'Authorization': (localStorage.getItem("token")),
            'Content-Type': 'application/json'
        },
        data: data
    };

    return sec(axios(config))
}

const sec = async (request) => {
    try {
        let response = await request
        return response
    } catch (e) {
        const err = e.response || JSON.parse(JSON.stringify(e))
        console.log(e)
        if (err.data.error == "Invalid token" || err.data.error == "Authorization Required") {
            localStorage.removeItem('email')
            localStorage.removeItem('token')
            localStorage.removeItem('idRol')
            localStorage.removeItem('idUser')
            tokenSubject.next(null)
            window.location.reload(false);
        }
        throw e
    }
}