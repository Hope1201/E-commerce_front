import api from './axios.js'

export function register({username, email, password, role}){
    return api.post('auth/register', {username, email, password, role})
}

export function login({email, password}){
    return api.post('auth/login', {email, password})
}