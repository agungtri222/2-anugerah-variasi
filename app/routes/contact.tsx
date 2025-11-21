import type { Route } from "./+types/contact";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { generateMetaTags } from "~/lib/seo";
import { StructuredData } from "~/components/StructuredData";

export function meta({}: Route.MetaArgs) {
	return generateMetaTags({
		title: "Kontak - Hubungi 2 Anugerah Variasi",
		description:
			"Hubungi 2 Anugerah Variasi untuk konsultasi gratis tentang layanan kaca film gedung dan mobil, backleed dan detailing. Dapatkan penawaran terbaik hari ini.",
		keywords:
			"kontak 2 anugerah variasi, konsultasi kaca film, hubungi jasa pemasangan kaca film dan backleed, customer service kaca film",
		url: "/contact",
	});
}

const contactPageSchema = {
	"@context": "https://schema.org",
	"@type": "ContactPage",
	name: "Kontak 2 Anugerah Variasi",
	description:
		"Halaman kontak untuk konsultasi layanan kaca film dan backlit",
	mainEntity: {
		"@type": "Organization",
		name: "2 Anugerah Variasi",
		contactPoint: {
			"@type": "ContactPoint",
			telephone: "+62-812-3456-7890",
			contactType: "customer service",
			email: "info@2av.com",
			areaServed: "ID",
			availableLanguage: "Indonesian",
		},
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
			name: "Kontak",
			item: "https://2av.com/contact",
		},
	],
};

export default function Contact() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		message: "",
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// Handle form submission here
		console.log("Form submitted:", formData);

		// Construct WhatsApp message with form data
		const phoneNumber = "6285733369120"; // WhatsApp number
		const whatsappMessage = encodeURIComponent(
			`Halo, saya ingin menghubungi Anda melalui website.\n\nNama: ${formData.name}\nEmail: ${formData.email}\nTelepon: ${formData.phone}\nPesan: ${formData.message}`
		);
		const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

		// Open WhatsApp with the message
		window.open(whatsappUrl, "_blank");

		alert(
			"Terima kasih! Pesan Anda telah dikirim ke WhatsApp. Kami akan menghubungi Anda segera."
		);
		setFormData({ name: "", email: "", phone: "", message: "" });
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	return (
		<>
			<StructuredData data={contactPageSchema} />
			<StructuredData data={breadcrumbSchema} />
			<div className='flex flex-col'>
				{/* Hero Section */}
				<section className='relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden'>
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
					<div className='relative z-10 container px-4 mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center'>
						<h1 className='text-4xl font-bold leading-tight tracking-tighter text-white md:text-6xl lg:leading-[1.1] drop-shadow-lg'>
							Hubungi Kami
						</h1>
						<p className='max-w-[750px] text-lg text-white/90 sm:text-xl md:text-2xl drop-shadow-md'>
							Kami siap membantu Anda. Hubungi kami untuk
							konsultasi gratis atau informasi lebih lanjut.
						</p>
					</div>
				</section>

				{/* Contact Content */}
				<div className='container px-4 py-12 md:py-16'>
					<div className='mx-auto max-w-4xl'>
						<div className='grid gap-8 md:grid-cols-2'>
							{/* Contact Form */}
							<Card>
								<CardHeader>
									<CardTitle>Kirim Pesan</CardTitle>
									<CardDescription>
										Isi formulir di bawah ini dan kami akan
										menghubungi Anda segera.
									</CardDescription>
								</CardHeader>
								<CardContent>
									<form
										onSubmit={handleSubmit}
										className='space-y-4'
									>
										<div>
											<label
												htmlFor='name'
												className='text-sm font-medium mb-2 block'
											>
												Nama
											</label>
											<Input
												id='name'
												name='name'
												type='text'
												placeholder='Nama lengkap'
												value={formData.name}
												onChange={handleChange}
												required
											/>
										</div>
										<div>
											<label
												htmlFor='email'
												className='text-sm font-medium mb-2 block'
											>
												Email
											</label>
											<Input
												id='email'
												name='email'
												type='email'
												placeholder='email@example.com'
												value={formData.email}
												onChange={handleChange}
												required
											/>
										</div>
										<div>
											<label
												htmlFor='phone'
												className='text-sm font-medium mb-2 block'
											>
												No. Telepon
											</label>
											<Input
												id='phone'
												name='phone'
												type='tel'
												placeholder='081234567890'
												value={formData.phone}
												onChange={handleChange}
												required
											/>
										</div>
										<div>
											<label
												htmlFor='message'
												className='text-sm font-medium mb-2 block'
											>
												Pesan
											</label>
											<Textarea
												id='message'
												name='message'
												placeholder='Tulis pesan Anda di sini...'
												value={formData.message}
												onChange={handleChange}
												rows={5}
												required
											/>
										</div>
										<Button
											type='submit'
											className='w-full'
										>
											<Send className='mr-2 h-4 w-4' />
											Kirim Pesan
										</Button>
									</form>
								</CardContent>
							</Card>

							{/* Contact Information */}
							<div className='space-y-6'>
								<Card>
									<CardHeader>
										<CardTitle>Informasi Kontak</CardTitle>
										<CardDescription>
											Hubungi kami melalui berbagai cara
											berikut:
										</CardDescription>
									</CardHeader>
									<CardContent className='space-y-4'>
										<div className='flex items-start gap-4'>
											<div className='rounded-full bg-[hsl(var(--color-primary))]/10 p-3'>
												<Phone className='h-5 w-5 text-[hsl(var(--color-primary))]' />
											</div>
											<div>
												<h3 className='font-semibold mb-1'>
													Telepon
												</h3>
												<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
													Hubungi kami untuk
													konsultasi
												</p>
											</div>
										</div>
										<div className='flex items-start gap-4'>
											<div className='rounded-full bg-[hsl(var(--color-primary))]/10 p-3'>
												<Mail className='h-5 w-5 text-[hsl(var(--color-primary))]' />
											</div>
											<div>
												<h3 className='font-semibold mb-1'>
													Email
												</h3>
												<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
													info@2av.com
												</p>
											</div>
										</div>
										<div className='flex items-start gap-4'>
											<div className='rounded-full bg-[hsl(var(--color-primary))]/10 p-3'>
												<MapPin className='h-5 w-5 text-[hsl(var(--color-primary))]' />
											</div>
											<div>
												<h3 className='font-semibold mb-1'>
													Lokasi
												</h3>
												<p className='text-sm text-[hsl(var(--color-muted-foreground))]'>
													Indonesia
												</p>
											</div>
										</div>
									</CardContent>
								</Card>

								<Card>
									<CardHeader>
										<CardTitle>Jam Operasional</CardTitle>
									</CardHeader>
									<CardContent>
										<div className='space-y-2 text-sm'>
											<div className='flex justify-between'>
												<span className='text-[hsl(var(--color-muted-foreground))]'>
													Senin - Jumat
												</span>
												<span className='font-medium'>
													08:00 - 17:00
												</span>
											</div>
											<div className='flex justify-between'>
												<span className='text-[hsl(var(--color-muted-foreground))]'>
													Sabtu
												</span>
												<span className='font-medium'>
													08:00 - 15:00
												</span>
											</div>
											<div className='flex justify-between'>
												<span className='text-[hsl(var(--color-muted-foreground))]'>
													Minggu
												</span>
												<span className='font-medium'>
													Tutup
												</span>
											</div>
										</div>
									</CardContent>
								</Card>
							</div>
						</div>

						{/* Map Section */}
						<div className='mt-12'>
							<Card>
								<CardHeader>
									<CardTitle>Lokasi Kami</CardTitle>
									<CardDescription>
										Kunjungi lokasi kami atau lihat di peta
									</CardDescription>
								</CardHeader>
								<CardContent>
									<div className='w-full h-[400px] md:h-[500px] rounded-lg overflow-hidden'>
										<iframe
											src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.9044449!2d106.8456!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzEuNyJTIDEwNsKwNTAnNDQuMiJF!5e0!3m2!1sid!2sid!4v1234567890123!5m2!1sid!2sid'
											width='100%'
											height='100%'
											style={{ border: 0 }}
											allowFullScreen
											loading='lazy'
											referrerPolicy='no-referrer-when-downgrade'
											title='Lokasi 2 Anugerah Variasi'
											aria-label='Peta lokasi 2 Anugerah Variasi'
										/>
									</div>
									<p className='text-sm text-[hsl(var(--color-muted-foreground))] mt-4 text-center'>
										*Silakan update koordinat lokasi di
										iframe src sesuai dengan alamat
										sebenarnya
									</p>
								</CardContent>
							</Card>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
