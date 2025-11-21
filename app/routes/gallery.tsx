import type { Route } from "./+types/gallery";
import { ImageGallery } from "~/components/ImageGallery";
import { generateMetaTags } from "~/lib/seo";
import { StructuredData } from "~/components/StructuredData";

export function meta({}: Route.MetaArgs) {
	return generateMetaTags({
		title: "Galeri - Hasil Karya Kaca Film & Backlit",
		description:
			"Lihat galeri hasil karya kami dalam layanan pemasangan kaca film gedung dan mobil, backleed dan detailing. Kualitas profesional dengan hasil memuaskan.",
		keywords:
			"galeri kaca film, hasil pemasangan kaca film, contoh kaca film mobil, galeri backlit, portfolio window tinting",
		url: "/gallery",
	});
}

export default function Gallery() {
	// All images from assets folder
	const images = [
		"/assets/WhatsApp Image 2025-11-06 at 1.59.48 PM (1).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.48 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.49 PM (1).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.49 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.50 PM (1).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.50 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.51 PM (1).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.51 PM (2).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.51 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.52 PM (1).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.52 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.53 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.54 PM (1).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.54 PM (2).jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.54 PM.jpeg",
		"/assets/WhatsApp Image 2025-11-06 at 1.59.55 PM.jpeg",
	];

	const imageGallerySchema = {
		"@context": "https://schema.org",
		"@type": "ImageGallery",
		name: "Galeri 2 Anugerah Variasi",
		description:
			"Galeri hasil karya pemasangan kaca film gedung dan mobil, backleed dan detailing",
		about: {
			"@type": "Service",
			name: "Kaca Film dan Backlit",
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
				name: "Galeri",
				item: "https://2av.com/gallery",
			},
		],
	};

	return (
		<>
			<StructuredData data={imageGallerySchema} />
			<StructuredData data={breadcrumbSchema} />
			<div className='flex flex-col'>
				{/* Hero Section */}
				<section className='relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden'>
					{/* Background Image */}
					<div
						className='absolute inset-0 bg-cover bg-center bg-no-repeat'
						style={{
							backgroundImage:
								"url(https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)",
						}}
					>
						{/* Overlay for better text readability */}
						<div className='absolute inset-0 bg-black/50' />
					</div>

					{/* Hero Content */}
					<div className='relative z-10 container px-4 mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center'>
						<h1 className='text-4xl font-bold leading-tight tracking-tighter text-white md:text-6xl lg:leading-[1.1] drop-shadow-lg'>
							Galeri
						</h1>
						<p className='max-w-[750px] text-lg text-white/90 sm:text-xl md:text-2xl drop-shadow-md'>
							Lihat hasil karya kami dalam layanan pemasangan kaca
							film gedung dan mobil, backleed dan detailing
						</p>
					</div>
				</section>

				{/* Gallery Content */}
				<div className='container px-4 py-12 md:py-16'>
					<div className='mx-auto max-w-6xl'>
						<ImageGallery images={images} />
					</div>
				</div>
			</div>
		</>
	);
}
