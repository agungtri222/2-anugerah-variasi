import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
	// Replace with your actual WhatsApp number (format: country code + number without + or spaces)
	// Example: For Indonesian number +62 812 3456 7890, use "6281234567890"
	const phoneNumber = "6285733369120"; // TODO: Update with your actual WhatsApp number
	const message = encodeURIComponent(
		"Halo, saya tertarik dengan layanan 2 Anugerah Variasi"
	);
	const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

	return (
		<a
			href={whatsappUrl}
			target='_blank'
			rel='noopener noreferrer'
			className='fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#20BA5A] transition-all duration-300 hover:scale-110 hover:shadow-xl animate-pulse hover:animate-none'
			aria-label='Hubungi kami via WhatsApp'
		>
			<MessageCircle className='w-7 h-7' fill='currentColor' />
		</a>
	);
}
