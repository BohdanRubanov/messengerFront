"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/ui/Button/Button";
import { Input } from "@/shared/ui/Input/Input";

export const RegisterForm = () => {
	return (
		<div className="auth-form__content">
			{/* Заголовок для реєстрації */}
			<div className="auth-form__header">
				<h1 className="auth-form__title">
					Єднай. <span style={{ color: "#5865F2" }}>Мисли.</span>{" "}
					Твори.
				</h1>
				<h2 className="auth-form__subtitle">
					Простір для розумних рішень.
				</h2>
			</div>

			{/* Кнопки соцмереж */}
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
					Зареєструватися через Google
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
					Зареєструватися з Apple
				</Button>
			</div>

			{/* Розділювач */}
			<div className="auth-form__divider">
				<span>або</span>
			</div>

			{/* Поля вводу */}
			<div className="auth-form__fields">
				<Input placeholder="Ім'я" type="text" />
				<Input placeholder="Email" type="email" />
				<Input placeholder="Пароль" type="password" />
			</div>

			{/* Кнопка дії */}
			<div className="auth-form__actions">
				<Button variant="primary">Створити акаунт</Button>
			</div>

			{/* Футер */}
			<div className="auth-form__footer">
				<p>
					Вже є акаунт? <Link href="/login">Увійти</Link>
				</p>
			</div>
		</div>
	);
};
