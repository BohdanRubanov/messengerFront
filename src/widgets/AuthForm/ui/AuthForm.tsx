// src/widgets/AuthForm/ui/AuthForm.tsx
"use client";

import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import "./AuthForm.scss";

interface AuthFormProps {
	type: "login" | "register";
}

export const AuthForm: React.FC<AuthFormProps> = ({ type }) => {
	return (
		<div className="auth-form">
			{type === "login" ? <LoginForm /> : <RegisterForm />}
		</div>
	);
};
