import type { Route } from "./+types/services";
import { ServiceCard } from "~/components/ServiceCard";
import {
	Shield,
	Sparkles,
	CheckCircle2,
	Clock,
	Award,
	Users,
} from "lucide-react";
import { generateMetaTags } from "~/lib/seo";
import { StructuredData } from "~/components/StructuredData";

export function meta({}: Route.MetaArgs) {
	return generateMetaTags({
		title: "Layanan - Kaca Film & Backlit Profesional",
		description:
			"Layanan profesional kaca film gedung dan mobil, backleed dan detailing dengan kualitas terbaik. Perlindungan UV 99%, garansi produk, dan tenaga ahli berpengalaman.",
		keywords:
			"layanan kaca film, pemasangan kaca film mobil, kaca film gedung, backlit mobil, detailing mobil, jasa window tinting",
		url: "/services",
	});
}

const serviceSchema = {
	"@context": "https://schema.org",
	"@type": "Service",
	serviceType: "Kaca Film & Backlit",
	name: "Layanan Kaca Film dan Backlit",
	description:
		"Layanan profesional pemasangan kaca film gedung dan mobil, backleed dan detailing berkualitas tinggi",
	provider: {
		"@type": "Organization",
		name: "2 Anugerah Variasi",
	},
	areaServed: {
		"@type": "Country",
		name: "Indonesia",
	},
	hasOfferCatalog: {
		"@type": "OfferCatalog",
		name: "Layanan 2 Anugerah Variasi",
		itemListElement: [
			{
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: "Kaca Film Gedung dan Mobil",
					description:
						"Pemasangan film kaca berkualitas tinggi untuk kendaraan dan properti",
				},
			},
			{
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: "Backleed dan Detailing",
					description:
						"Layanan backleed dan detailing profesional untuk berbagai kebutuhan",
				},
			},
		],
	},
};

const breadcrumbSchema = {
	"@context": "https://schema.org",
	"@type": "BreadcrumbList",
	itemListElement: [
		{
			"@type": "ListItem",
			position: 1,
			name: "Beranda",
			item: "https://2av.com",
		},
		{
			"@type": "ListItem",
			position: 2,
			name: "Layanan",
			item: "https://2av.com/services",
		},
	],
};

export default function Services() {
	return (
		<>
			<StructuredData data={serviceSchema} />
			<StructuredData data={breadcrumbSchema} />
			<div className='flex flex-col'>
				{/* Hero Section */}
				<section className='relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden'>
					{/* Background Image */}
					<div
						className='absolute inset-0 bg-cover bg-center bg-no-repeat'
						style={{
							backgroundImage:
								"url(https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
						}}
					>
						{/* Overlay for better text readability */}
						<div className='absolute inset-0 bg-black/50' />
					</div>

					{/* Hero Content */}
					<div className='relative z-10 container px-4 mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center'>
						<h1 className='text-4xl font-bold leading-tight tracking-tighter text-white md:text-6xl lg:leading-[1.1] drop-shadow-lg'>
							Layanan Kami
						</h1>
						<p className='max-w-[750px] text-lg text-white/90 sm:text-xl md:text-2xl drop-shadow-md'>
							Kami menyediakan layanan profesional dengan kualitas
							terbaik untuk kebutuhan Anda
						</p>
					</div>
				</section>

				{/* Services Content */}
				<div className='container px-4 py-12 md:py-16'>
					<div className='mx-auto max-w-4xl'>
						{/* Window Tinting Service */}
						<div className='mb-16'>
							<ServiceCard
								title='Kaca Film Gedung dan Mobil'
								description='Layanan pemasangan film kaca berkualitas tinggi untuk kendaraan dan properti. Film kaca kami memberikan perlindungan dari sinar UV, mengurangi panas, dan meningkatkan privasi.'
								features={[
									"Perlindungan dari sinar UV hingga 99%",
									"Mengurangi panas hingga 60%",
									"Meningkatkan privasi dan keamanan",
									"Berbagai pilihan tingkat kegelapan",
									"Garansi kualitas produk",
									"Pemasangan oleh tenaga ahli berpengalaman",
								]}
								icon={
									<Shield className='h-12 w-12 text-[hsl(var(--color-primary))]' />
								}
							/>
						</div>

						{/* Backlit Service */}
						<div className='mb-16'>
							<ServiceCard
								title='Backleed'
								description='Layanan Backleed profesional untuk berbagai kebutuhan dekorasi, signage, dan display. Kami menggunakan teknologi terbaru untuk hasil yang memukau.'
								features={[
									"Berbagai ukuran dan bentuk",
									"Kualitas LED premium",
									"Desain custom sesuai kebutuhan",
									"Instalasi profesional",
									"Daya tahan tinggi",
									"Efisiensi energi",
								]}
								icon={
									<Sparkles className='h-12 w-12 text-[hsl(var(--color-primary))]' />
								}
							/>
						</div>

						{/* Why Choose Us */}
						<div className='mt-16'>
							<h2 className='text-3xl font-bold tracking-tight text-center mb-8'>
								Mengapa Memilih Kami?
							</h2>
							<div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
								<div className='flex flex-col items-center text-center p-6 rounded-lg border bg-card'>
									<Award className='h-10 w-10 text-[hsl(var(--color-primary))] mb-4' />
									<h3 className='font-semibold mb-2'>
										Kualitas Terjamin
									</h3>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
										Menggunakan bahan dan produk berkualitas
										tinggi dengan standar internasional
									</p>
								</div>
								<div className='flex flex-col items-center text-center p-6 rounded-lg border bg-card'>
									<Users className='h-10 w-10 text-[hsl(var(--color-primary))] mb-4' />
									<h3 className='font-semibold mb-2'>
										Tenaga Ahli
									</h3>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
										Tim berpengalaman dan terlatih untuk
										memberikan hasil terbaik
									</p>
								</div>
								<div className='flex flex-col items-center text-center p-6 rounded-lg border bg-card'>
									<Clock className='h-10 w-10 text-[hsl(var(--color-primary))] mb-4' />
									<h3 className='font-semibold mb-2'>
										Pengerjaan Cepat
									</h3>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
										Proses pengerjaan efisien tanpa
										mengorbankan kualitas
									</p>
								</div>
								<div className='flex flex-col items-center text-center p-6 rounded-lg border bg-card'>
									<CheckCircle2 className='h-10 w-10 text-[hsl(var(--color-primary))] mb-4' />
									<h3 className='font-semibold mb-2'>
										Garansi
									</h3>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
										Memberikan garansi untuk semua layanan
										yang kami berikan
									</p>
								</div>
								<div className='flex flex-col items-center text-center p-6 rounded-lg border bg-card'>
									<Award className='h-10 w-10 text-[hsl(var(--color-primary))] mb-4' />
									<h3 className='font-semibold mb-2'>
										Harga Kompetitif
									</h3>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
										Harga terjangkau dengan kualitas premium
									</p>
								</div>
								<div className='flex flex-col items-center text-center p-6 rounded-lg border bg-card'>
									<Users className='h-10 w-10 text-[hsl(var(--color-primary))] mb-4' />
									<h3 className='font-semibold mb-2'>
										Konsultasi Gratis
									</h3>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
										Konsultasi gratis untuk membantu
										menentukan solusi terbaik
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
