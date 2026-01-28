// src/widgets/AuthForm/ui/LoginForm.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";

export const LoginForm = () => {
	return (
		<div className="auth-form__content">
			<div className="auth-form__header">
				<h1 className="auth-form__title">З поверненням!</h1>
				<h2 className="auth-form__subtitle">Раді бачити тебе знову.</h2>
			</div>

			<div className="auth-form__socials">
				<Button
					variant="white"
					type="button"
					icon={
						<Image
							src="/icons/googleIcon1.png"
							width={20}
							height={20}
							alt="G"
						/>
					}
				>
					Вхід через Google
				</Button>
				<Button
					variant="white"
					type="button"
					icon={
						<Image
							src="/icons/appleIcon.png"
							width={20}
							height={20}
							alt="A"
						/>
					}
				>
					Увійти за допомогою Apple
				</Button>
			</div>
			{/* Розділювач */}
			<div className="auth-form__divider">
				<span>або</span>
			</div>
			<div className="auth-form__fields">
				<Input placeholder="Email" type="email" />
				<Input placeholder="Пароль" type="password" />
			</div>

			<div className="auth-form__actions">
				<Button variant="primary">Увійти</Button>
			</div>

			<div className="auth-form__footer">
				<p>
					Немає акаунту? <Link href="/register">Зареєструватися</Link>
				</p>
			</div>
		</div>
	);
};
