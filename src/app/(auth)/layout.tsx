import styles from "./layout.module.scss";
import { HeroAnimation } from "@/shared/ui/Animation/HeroAnimation";

export default function AuthLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className={styles.container}>
			{/* ЛІВА ЧАСТИНА */}
			<div className={styles.leftSide}>
				<HeroAnimation />
			</div>

			{/* ПРАВА ЧАСТИНА */}
			<div className={styles.rightSide}>{children}</div>
		</div>
	);
}
