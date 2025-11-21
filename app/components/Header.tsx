import { Link } from "react-router";
import { Menu } from "lucide-react";
import { Button } from "~/components/ui/button";
import { useState } from "react";

export function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const navItems = [
		{ href: "/", label: "Beranda" },
		{ href: "/services", label: "Layanan" },
		{ href: "/gallery", label: "Galeri" },
		{ href: "/contact", label: "Kontak" },
	];

	return (
		<header className='sticky top-0 z-50 w-full border-b border-[hsl(var(--color-border))] bg-[hsl(var(--color-background))]/95 backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--color-background))]/60'>
			<div className='container flex h-16 items-center justify-between px-4'>
				<Link
					to='/'
					className='flex items-center space-x-3'
					aria-label='2 Anugerah Variasi Home'
				>
					<img
						src='/assets/logo.png'
						alt='2 Anugerah Variasi Logo'
						className='h-14 w-auto'
						width={240}
						height={56}
					/>
				</Link>

				{/* Desktop Navigation */}
				<nav
					className='hidden md:flex items-center space-x-6'
					aria-label='Main navigation'
				>
					{navItems.map((item) => (
						<Link
							key={item.href}
							to={item.href}
							className='text-sm font-medium transition-colors hover:text-[hsl(var(--color-primary))]'
						>
							{item.label}
						</Link>
					))}
				</nav>

				{/* Mobile Menu Button */}
				<Button
					variant='ghost'
					size='icon'
					className='md:hidden'
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
				>
					<Menu className='h-6 w-6' />
				</Button>
			</div>

			{/* Mobile Navigation */}
			{mobileMenuOpen && (
				<div className='md:hidden border-t border-[hsl(var(--color-border))] bg-[hsl(var(--color-background))]'>
					<nav
						className='container flex flex-col space-y-2 px-4 py-4'
						aria-label='Mobile navigation'
					>
						{navItems.map((item) => (
							<Link
								key={item.href}
								to={item.href}
								className='py-2 text-sm font-medium transition-colors hover:text-[hsl(var(--color-primary))]'
								onClick={() => setMobileMenuOpen(false)}
							>
								{item.label}
							</Link>
						))}
					</nav>
				</div>
			)}
		</header>
	);
}
