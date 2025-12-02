export interface ILoginType {
	username: string;
	password: string;
	role?: string;
	// rememberMe?: boolean;
}

export interface ILoginResponse {
	data: {
		token: string;
		user: {
			createdAt: string;
			fullName: string;
			id: string;
			role: string;
			updatedAt: string;
			username: string;
		};
	};
	message: {
		en: string;
		ru: string;
		uz: string;
	};
}

export interface IErrorResponse {
	statusCode?: number;
	timestamp?: string;
	path?: string;
	method?: string;
	error?: string;
	message: string;
}