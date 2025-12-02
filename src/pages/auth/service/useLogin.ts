import { request } from "@/config/request"
import { useMutation } from "@tanstack/react-query"
import type { ILoginResponse, ILoginType } from "../types"

export const UseLogin = () => {
	return useMutation({
		mutationFn: (data: ILoginType) =>
			request.post<ILoginResponse>("/auth/signin", data)
			.then((res) => res.data),
  })
}
