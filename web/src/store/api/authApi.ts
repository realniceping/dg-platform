import { createAsyncThunk } from "@reduxjs/toolkit";
import http from "../../api/axiosInstance";
// import { authService } from "../../services/authService";

export type postLoginPayloadSuccessType = {
    message: string,
    user: User,
    token: string
}

// Async thunks
export const checkAuth = createAsyncThunk(
  'auth/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
    //   const user = await authService.getCurrentUser();
      const res = await http.get<User>("/user");
      return res.data;
    } catch (error) {
      return rejectWithValue('Не удалось проверить авторизацию');
    }
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async (
    payload : { 
        email: string,
        password: string
     },
    { rejectWithValue }
  ) => {
    try {
    //   const response = await authService.login(email, password);
        const res = await http.post<postLoginPayloadSuccessType>("/login", payload)
        if(res.status >= 200 && res.status < 300){

            localStorage.setItem("auth_token", res.data.token);
            window.location.reload();
            return res.data;
        }
        rejectWithValue("Произошла обшибка, пользователь не найден");
    } catch (error) {
      return rejectWithValue('Ошибка входа');
    }
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
    //   await authService.logout();
        http.post("/logout");
    } catch (error) {
      return rejectWithValue('Ошибка выхода');
    }
  }
);

export const fetchUserOrganizations = createAsyncThunk(
  'auth/fetchUserOrganizations',
  async (_, { rejectWithValue }) => {
    try {
      const res = await http.get<{ organizations: Organization[] }>("/organizations");
      return res.data.organizations;
    } catch (error) {
      return rejectWithValue('Ошибка получения организаций');
    }
  }
);

export const createOrganization = createAsyncThunk(
  'auth/createOrganization',
  async (
    payload: { name: string },
    { rejectWithValue }
  ) => {
    try {
      const res = await http.post<Organization>("/organizations", payload);
      return res.data;
    } catch (error) {
      return rejectWithValue('Ошибка создания организации');
    }
  }
);