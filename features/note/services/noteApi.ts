// // src/services/authApi.ts
// import { APIKEY } from "@/configs/API";
// import axios from "axios";
// import api from "@/services/api";
// const api = axios.create({
//   baseURL: `${APIKEY}/v1/notes/`, // đổi thành URL server thật
// });

// export const getOnUser = async (userId: string) => {
//   try {
//     const res = await api.get("my");
//     return res.data;
//   } catch (err: any) {
//     console.log("Login failed:", err.response?.data);
//     throw err; // hoặc return null
//   }
// };

// noteApi.ts
import api from "@/services/api";

export const getListNotesByUser = async () => {
  const res = await api.get("/v1/notes/my");
  return res.data;
};

export const get = async (id: string) => {
  const res = await api.get(`/v1/notes/${id}`);
  return res.data;
};

export const getTreeNotesByUser = async () => {
  const res = await api.get("/v1/notes/treeNotes");
  return res.data;
};

export const searchNoteByTitle = async (userId: string, key: string) => {
  const res = await api.get("/v1/notes/search-note-by-title", {
    params: { userId, key },
  });
  return res.data;
};

export const create = async (title: string, content: string) => {
  const payload = {title, content};
  const res = await api.post("/v1/notes", {payload});
  return res.data;
};
