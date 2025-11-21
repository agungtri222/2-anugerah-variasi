import type { Route } from "./+types/home";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";
import { Sparkles, Shield } from "lucide-react";
import { generateMetaTags } from "~/lib/seo";
import { StructuredData } from "~/components/StructuredData";

export function meta({}: Route.MetaArgs) {
	return generateMetaTags({
		title: "2 Anugerah Variasi - Layanan Kaca Film & Backlit Profesional",
		description:
			"Layanan profesional pemasangan kaca film gedung dan mobil, backleed dan detailing berkualitas tinggi. Solusi terbaik untuk kebutuhan kendaraan dan properti Anda di Indonesia.",
		keywords:
			"kaca film mobil, kaca film gedung, window tinting, backlit mobil, detailing mobil, pemasangan kaca film, 2 anugerah variasi",
		url: "/",
	});
}

const organizationSchema = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: "2 Anugerah Variasi",
	description:
		"Layanan profesional pemasangan kaca film gedung dan mobil, backleed dan detailing berkualitas tinggi",
	url: "https://2av.com",
	logo: "https://2av.com/logo.png",
	contactPoint: {
		"@type": "ContactPoint",
		telephone: "+62-XXX-XXXX-XXXX",
		contactType: "customer service",
		areaServed: "ID",
		availableLanguage: "Indonesian",
	},
	sameAs: [],
};

const websiteSchema = {
	"@context": "https://schema.org",
	"@type": "WebSite",
	name: "2 Anugerah Variasi",
	url: "https://2av.com",
	potentialAction: {
		"@type": "SearchAction",
		target: "https://2av.com/search?q={search_term_string}",
		"query-input": "required name=search_term_string",
	},
};

export default function Home() {
	return (
		<>
			<StructuredData data={organizationSchema} />
			<StructuredData data={websiteSchema} />
			<div className='flex flex-col'>
				{/* Hero Section */}
				<section className='relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden'>
					{/* Background Image */}
					<div
						className='absolute inset-0 bg-cover bg-center bg-no-repeat'
						style={{
							backgroundImage:
								"url(https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
						}}
					>
						{/* Overlay for better text readability */}
						<div className='absolute inset-0 bg-black/50' />
					</div>

					{/* Hero Content */}
					<div className='relative z-10 container px-4 mx-auto flex max-w-[980px] flex-col items-center gap-6 text-center'>
						<h1 className='text-4xl font-bold leading-tight tracking-tighter text-white md:text-6xl lg:text-7xl lg:leading-[1.1] drop-shadow-lg'>
							2 Anugerah Variasi
						</h1>
						<p className='max-w-[750px] text-lg text-white/90 sm:text-xl md:text-2xl drop-shadow-md'>
							Layanan profesional untuk pemasangan kaca film mobil dan gedung dan backleed
							berkualitas tinggi. Solusi terbaik untuk kebutuhan
							kendaraan dan properti Anda.
						</p>
						<div className='flex flex-col sm:flex-row gap-4 mt-4'>
							<Button
								asChild
								size='lg'
								className='bg-white text-[hsl(var(--color-primary))] hover:bg-white/90'
							>
								<Link to='/services'>Lihat Layanan</Link>
							</Button>
							<Button
								asChild
								variant='outline'
								size='lg'
								className='border-2 border-white text-white hover:bg-white hover:text-[hsl(var(--color-primary))]'
							>
								<Link to='/contact'>Hubungi Kami</Link>
							</Button>
						</div>
					</div>

					{/* Scroll Indicator */}
					<div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce'>
						<svg
							className='w-6 h-6 text-white'
							fill='none'
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth='2'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path d='M19 14l-7 7m0 0l-7-7m7 7V3' />
						</svg>
					</div>
				</section>

				{/* About Section */}
				<section className='container px-4 py-12 md:py-16'>
					<div className='mx-auto max-w-3xl text-center'>
						<h2 className='text-3xl font-bold tracking-tight mb-4'>
							Tentang Kami
						</h2>
						<p className='text-lg text-[hsl(var(--color-muted-foreground))]'>
							2 Anugerah Variasi adalah penyedia layanan
							profesional untuk Pemasangan Kaca film gedung dan
							mobil dan kami juga melayani pemasangan Backleed dan
							Detailing dengan pengalaman bertahun-tahun. Kami
							berkomitmen memberikan kualitas terbaik dan kepuasan
							pelanggan dengan menggunakan bahan berkualitas
							tinggi dan tenaga ahli yang berpengalaman.
						</p>
					</div>
				</section>

				{/* Services Preview */}
				<section className='container px-4 py-12 md:py-16'>
					<div className='mx-auto max-w-5xl'>
						<h2 className='text-3xl font-bold tracking-tight text-center mb-8'>
							Layanan Kami
						</h2>
						<div className='grid gap-6 md:grid-cols-2'>
							<Card>
								<CardHeader>
									<Shield className='mb-4 h-10 w-10 text-[hsl(var(--color-primary))]' />
									<CardTitle>
										Kaca Film Gedung dan Mobil
									</CardTitle>
									<CardDescription>
										Layanan pemasangan film kaca berkualitas
										tinggi untuk kendaraan dan properti
										Anda.
									</CardDescription>
								</CardHeader>
								<CardContent>
									<Button asChild variant='outline'>
										<Link to='/services'>
											Pelajari Lebih Lanjut
										</Link>
									</Button>
								</CardContent>
							</Card>
							<Card>
								<CardHeader>
									<Sparkles className='mb-4 h-10 w-10 text-[hsl(var(--color-primary))]' />
									<CardTitle>
										Backleed Mobil dan Detailing
									</CardTitle>
									<CardDescription>
										Layanan Backleed dan Detailing
										profesional untuk berbagai kebutuhan
										dekorasi.
									</CardDescription>
								</CardHeader>
								<CardContent>
									<Button asChild variant='outline'>
										<Link to='/services'>
											Pelajari Lebih Lanjut
										</Link>
									</Button>
								</CardContent>
							</Card>
						</div>
					</div>
				</section>

				{/* CTA Section with Glassmorphism */}
				<section className='relative w-full py-20 md:py-32 overflow-hidden'>
					{/* Background Image */}
					<div
						className='absolute inset-0 bg-cover bg-center bg-no-repeat'
						style={{
							backgroundImage:
								"url(https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
						}}
					>
						{/* Subtle overlay */}
						<div className='absolute inset-0 bg-black/30' />
					</div>

					{/* Glassmorphism Content Card */}
					<div className='relative z-10 container px-4 mx-auto'>
						<div className='mx-auto max-w-3xl'>
							<div className='backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 shadow-2xl'>
								<div className='text-center'>
									<h2 className='text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white drop-shadow-lg'>
										Siap Memulai?
									</h2>
									<p className='text-lg md:text-xl text-white/90 mb-8 drop-shadow-md'>
										Hubungi kami hari ini untuk konsultasi
										gratis dan dapatkan penawaran terbaik.
									</p>
									<Button
										asChild
										size='lg'
										className='bg-white text-[hsl(var(--color-primary))] hover:bg-white/90 shadow-lg'
									>
										<Link to='/contact'>
											Hubungi Kami Sekarang
										</Link>
									</Button>
								</div>
							</div>
						</div>
					</div>
				</section>
			</div>
		</>
	);
}
