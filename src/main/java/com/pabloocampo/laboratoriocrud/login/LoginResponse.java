package com.pabloocampo.laboratoriocrud.login;

import com.pabloocampo.laboratoriocrud.model.entity.Usuario;

public class LoginResponse {
    private String token;

    private Usuario authUser;

    private long expiresIn;

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public long getExpiresIn() {
        return expiresIn;
    }

    public void setExpiresIn(long expiresIn) {
        this.expiresIn = expiresIn;
    }

    public Usuario getAuthUser() {
        return authUser;
    }

    public void setAuthUser(Usuario authUser) {
        this.authUser = authUser;
    }
}
