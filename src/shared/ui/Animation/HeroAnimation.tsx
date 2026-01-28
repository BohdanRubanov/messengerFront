"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useId } from "react";

export const HeroAnimation = () => {
	const accentColor = "#5865F2";
	const secondaryColor = "#A020F0";
	const cometColor = "#ffffff";

	const titleId = useId();
	const glowId = useId();
	const nebulaFilterId = useId();
	const cometGradId = useId();

	// Додаємо id у стейт
	const [stars, setStars] = useState<
		{
			id: string;
			x: number;
			y: number;
			r: number;
			delay: number;
			alpha: number;
		}[]
	>([]);
	const [comets, setComets] = useState<
		{ id: string; x: number; y: number; delay: number; duration: number }[]
	>([]);

	useEffect(() => {
		// Генерація зірок з унікальними id
		setStars(
			Array.from({ length: 80 }).map((_, i) => ({
				id: `star-${i}-${Math.random()}`,
				x: Math.random() * 600,
				y: Math.random() * 600,
				r: Math.random() * 1.2,
				delay: Math.random() * 5,
				alpha: 0.1 + Math.random() * 0.5,
			})),
		);

		// Генерація комет з унікальними id
		setComets(
			Array.from({ length: 3 }).map((_, i) => ({
				id: `comet-${i}-${Math.random()}`,
				x: Math.random() * 400,
				y: Math.random() * 400,
				delay: Math.random() * 10,
				duration: 3 + Math.random() * 2,
			})),
		);
	}, []);

	return (
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				background: "#020202",
				overflow: "hidden",
				position: "relative",
			}}
		>
			<motion.svg
				width="100%"
				height="100%"
				viewBox="0 0 600 600"
				initial="hidden"
				animate="visible"
				style={{ overflow: "visible" }}
				role="img"
				aria-labelledby={titleId}
			>
				<title id={titleId}>Deep Space Smart Core Animation</title>

				<defs>
					<filter id={glowId}>
						<feGaussianBlur
							stdDeviation="2.5"
							result="coloredBlur"
						/>
						<feMerge>
							<feMergeNode in="coloredBlur" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>

					<filter id={nebulaFilterId}>
						<feGaussianBlur stdDeviation="40" />
					</filter>

					<linearGradient
						id={cometGradId}
						x1="0%"
						y1="0%"
						x2="100%"
						y2="0%"
					>
						<stop
							offset="0%"
							stopColor={cometColor}
							stopOpacity="0"
						/>
						<stop
							offset="100%"
							stopColor={cometColor}
							stopOpacity="1"
						/>
					</linearGradient>
				</defs>

				{/* Туманність */}
				<motion.circle
					cx="150"
					cy="150"
					r="120"
					fill={secondaryColor}
					opacity="0.15"
					filter={`url(#${nebulaFilterId})`}
					animate={{
						cx: [150, 200, 150],
						cy: [150, 100, 150],
						opacity: [0.1, 0.2, 0.1],
					}}
					transition={{
						duration: 20,
						repeat: Infinity,
						ease: "easeInOut",
					}}
				/>
				<motion.circle
					cx="450"
					cy="450"
					r="140"
					fill={accentColor}
					opacity="0.1"
					filter={`url(#${nebulaFilterId})`}
					animate={{
						cx: [450, 400, 450],
						cy: [450, 500, 450],
						opacity: [0.05, 0.15, 0.05],
					}}
					transition={{
						duration: 25,
						repeat: Infinity,
						ease: "easeInOut",
						delay: 2,
					}}
				/>

				{/* Зірки — тепер використовуємо star.id замість індексу */}
				{stars.map((star) => (
					<motion.circle
						key={star.id}
						cx={star.x}
						cy={star.y}
						r={star.r}
						fill="white"
						opacity={star.alpha}
						animate={{ opacity: [star.alpha, 0.8, star.alpha] }}
						transition={{
							duration: 2 + Math.random() * 4,
							repeat: Infinity,
							ease: "easeInOut",
							delay: star.delay,
						}}
					/>
				))}

				{/* Комети — тепер використовуємо comet.id */}
				{comets.map((comet) => (
					<motion.g
						key={comet.id}
						initial={{
							x: -100,
							y: Math.random() * 600,
							opacity: 0,
						}}
						animate={{
							x: [comet.x - 200, comet.x + 800],
							y: [comet.y, comet.y + 100],
							opacity: [0, 1, 0],
						}}
						transition={{
							duration: comet.duration,
							repeat: Infinity,
							ease: "linear",
							delay: comet.delay,
							repeatDelay: Math.random() * 5 + 5,
						}}
					>
						<rect
							x="0"
							y="0"
							width="80"
							height="2"
							fill={`url(#${cometGradId})`}
							rx="1"
						/>
						<circle
							cx="80"
							cy="1"
							r="2"
							fill="white"
							filter={`url(#${glowId})`}
						/>
					</motion.g>
				))}

				{/* Центральна система */}
				<g transform="translate(300, 300)">
					{/* Імпульси сканування */}
					{[0, 1, 2].map((i) => (
						<motion.circle
							key={`pulse-${i}`}
							r="50"
							stroke={accentColor}
							strokeWidth="1"
							fill="none"
							initial={{ scale: 1, opacity: 0.5 }}
							animate={{ scale: 4, opacity: 0 }}
							transition={{
								duration: 4,
								repeat: Infinity,
								delay: i * 1.3,
								ease: "easeOut",
							}}
						/>
					))}

					{/* Орбіти */}
					<motion.ellipse
						rx="140"
						ry="140"
						stroke="white"
						strokeWidth="1"
						fill="none"
						strokeOpacity="0.08"
						strokeDasharray="2 4"
						animate={{ rotate: 360 }}
						transition={{
							duration: 60,
							repeat: Infinity,
							ease: "linear",
						}}
					/>
					<motion.ellipse
						rx="240"
						ry="180"
						stroke="white"
						strokeWidth="1"
						fill="none"
						strokeOpacity="0.05"
						animate={{ rotate: -360 }}
						transition={{
							duration: 90,
							repeat: Infinity,
							ease: "linear",
						}}
						style={{ transformOrigin: "center" }}
					/>

					{/* Ядро системи */}
					<motion.circle
						r="50"
						fill={accentColor}
						opacity="0.1"
						filter={`url(#${glowId})`}
						animate={{
							scale: [1, 1.4, 1],
							opacity: [0.1, 0.2, 0.1],
						}}
						transition={{
							duration: 4,
							repeat: Infinity,
							ease: "easeInOut",
						}}
					/>
					<motion.circle
						r="20"
						fill="#000"
						stroke={accentColor}
						strokeWidth="2"
						filter={`url(#${glowId})`}
						style={{
							filter: `drop-shadow(0 0 10px ${accentColor})`,
						}}
					/>
					<motion.circle
						r="8"
						fill="white"
						animate={{
							opacity: [0.5, 1, 0.5],
							scale: [0.9, 1.1, 0.9],
						}}
						transition={{
							duration: 2,
							repeat: Infinity,
							ease: "easeInOut",
						}}
					/>
					<motion.ellipse
						rx="30"
						ry="10"
						stroke={accentColor}
						strokeWidth="1"
						fill="none"
						animate={{ rotate: 360 }}
						transition={{
							duration: 8,
							repeat: Infinity,
							ease: "linear",
						}}
					/>
					<motion.ellipse
						rx="30"
						ry="10"
						stroke={accentColor}
						strokeWidth="1"
						fill="none"
						initial={{ rotate: 90 }}
						animate={{ rotate: 450 }}
						transition={{
							duration: 8,
							repeat: Infinity,
							ease: "linear",
						}}
					/>

					{/* Планети та супутники даних */}
					<motion.g
						animate={{ rotate: 360 }}
						transition={{
							duration: 20,
							repeat: Infinity,
							ease: "linear",
						}}
					>
						<g transform="translate(140, 0)">
							<circle
								r="8"
								fill="#fff"
								filter={`url(#${glowId})`}
							/>
							<motion.circle
								r="12"
								stroke={accentColor}
								strokeWidth="1"
								fill="none"
								strokeOpacity="0.3"
								animate={{ scale: [1, 1.2, 1] }}
								transition={{ duration: 2, repeat: Infinity }}
							/>
						</g>
					</motion.g>

					<motion.g
						animate={{ rotate: -360 }}
						transition={{
							duration: 45,
							repeat: Infinity,
							ease: "linear",
						}}
					>
						<g transform="translate(0, 200)">
							<circle
								r="15"
								fill="#111"
								stroke="white"
								strokeWidth="1.5"
							/>
							<circle
								r="4"
								fill={accentColor}
								cx="-5"
								cy="-5"
								filter={`url(#${glowId})`}
							/>
						</g>
					</motion.g>

					<motion.g
						animate={{ rotate: 360 }}
						transition={{
							duration: 8,
							repeat: Infinity,
							ease: "linear",
						}}
					>
						<g transform="translate(140, 0)">
							<circle
								r="3"
								fill={accentColor}
								filter={`url(#${glowId})`}
							/>
							<motion.path
								d="M 0 0 Q -10 10 -20 0"
								stroke={accentColor}
								strokeWidth="2"
								fill="none"
								opacity="0.5"
							/>
						</g>
					</motion.g>
				</g>
			</motion.svg>
		</div>
	);
};
