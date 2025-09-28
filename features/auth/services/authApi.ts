// // src/services/authApi.ts
// import { APIKEY } from "@/configs/API";
// import axios from "axios";

// const api = axios.create({
//   baseURL: `${APIKEY}/v1/users/`, // đổi thành URL server thật
// });

// export const loginApi = async (email: string, password: string) => {
//   // const res = await api.post("login", { email, password });
//   // return res.data; // server trả JWT { token: "xxx" }

//   try {
//     const res = await api.post("login", { email, password });
//     return res.data;
//   } catch (err: any) {
//     console.log("Login failed:", err.response?.data);
//     throw err; // hoặc return null
//   }
// };

// export const registerApi = async (email: string, password: string, name: string) => {
//   try {
//     const res = await api.post("register", { email, password, name });
//     return res.data;
//   } catch (err: any) {
//     console.log("Register failed:", err.response?.data);
//     throw err; // hoặc return null
//   }
// };
// src/services/authApi.ts
import api from "@/services/api"; // đã config baseURL = APIKEY + interceptor
// không cần import axios và tạo instance riêng nữa

// Login
export const loginApi = async (email: string, password: string) => {
  try {
    const res = await api.post("/v1/users/login", { email, password });
    return res.data; // { token, user, ... }
  } catch (err: any) {
    console.log("Login failed:", err.response?.data);
    throw err;
  }
};

// Register
export const registerApi = async (email: string, password: string, name: string) => {
  try {
    const res = await api.post("/v1/users/register", { email, password, name });
    return res.data;
  } catch (err: any) {
    console.log("Register failed:", err.response?.data);
    throw err;
  }
};
