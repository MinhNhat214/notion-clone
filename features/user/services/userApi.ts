import api from "@/services/api";

export const getMyInfor = async () => {
  const res = await api.get("/v1/users/my");
  return res.data;
};
