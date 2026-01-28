import React from "react";
import "./Button.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "outline" | "white";
	icon?: React.ReactNode; //можливість передати іконку
}

export const Button: React.FC<ButtonProps> = ({
	className,
	variant = "primary",
	icon,
	children,
	...props
}) => {
	return (
		<button className={`btn btn--${variant} ${className || ""}`} {...props}>
			{/* Якщо є іконка, показуємо її */}
			{icon && <span className="btn__icon">{icon}</span>}
			<span className="btn__text">{children}</span>
		</button>
	);
};
