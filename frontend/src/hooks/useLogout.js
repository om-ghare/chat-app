import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../lib/axios.js";

const useLogout = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate(); 

  const logout = async () => {
    const response = await axiosInstance.post("/auth/logout");
    return response.data;
  };

  const { mutate: logoutMutation, isPending, error } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      navigate("/login");
    },
  });

  return { logoutMutation, isPending, error };
};

export default useLogout;
