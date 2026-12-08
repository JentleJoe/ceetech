
import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{js,jsx}",
		"./components/**/*.{js,jsx}",
		"./app/**/*.{js,jsx}",
		"./src/**/*.{js,jsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			// Named so the classes are unambiguous: tailwindcss-animate also reads arbitrary duration-[…]/ease-[…].
			transitionTimingFunction: {
				'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)'
			},
			transitionDuration: {
				250: '250ms'
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				// Brand-aligned custom colors
				'ivory-gold': 'hsl(var(--ivory-gold))',
				'jet-black': 'hsl(var(--jet-black))',
				'rich-gold': 'hsl(var(--rich-gold))',
				'warm-gold': 'hsl(var(--warm-gold))',
				'charcoal': 'hsl(var(--charcoal))',
				'light-cream': 'hsl(var(--light-cream))',
				'medium-gray': 'hsl(var(--medium-gray))',
				'soft-gold': 'hsl(var(--soft-gold))',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			fontFamily: {
				// Headings: Bodoni Moda. Body and UI: Albert Sans. Both self-hosted from /public/fonts.
				display: ['Bodoni Moda', 'Bodoni Moda Fallback', ...defaultTheme.fontFamily.serif],
				sans: ['Albert Sans', 'Albert Sans Fallback', ...defaultTheme.fontFamily.sans],
			},
			keyframes: {
				'fade-in-up': {
					'0%': {
						opacity: '0',
						transform: 'translateY(30px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				'fade-in': {
					'0%': {
						opacity: '0'
					},
					'100%': {
						opacity: '1'
					}
				},
				'scale-in': {
					'0%': {
						transform: 'scale(0.95)',
						opacity: '0'
					},
					'100%': {
						transform: 'scale(1)',
						opacity: '1'
					}
				},
				'slide-in-left': {
					'0%': {
						opacity: '0',
						transform: 'translateX(-50px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					}
				},
				'slide-in-right': {
					'0%': {
						opacity: '0',
						transform: 'translateX(50px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					}
				}
			},
			animation: {
				'fade-in-up': 'fade-in-up 0.8s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'scale-in': 'scale-in 0.5s ease-out',
				'slide-in-left': 'slide-in-left 0.8s ease-out',
				'slide-in-right': 'slide-in-right 0.8s ease-out'
			}
		}
	},
	// Hover styles only on devices with a real hover (mouse, trackpad). On touch screens a tap
	// would otherwise leave the hover look stuck on the tapped item.
	future: {
		hoverOnlyWhenSupported: true
	},
	plugins: [require("tailwindcss-animate")],
}
