import { Link } from "react-router";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
	return (
		<footer className='border-t border-gray-800 bg-black text-white'>
			<div className='container px-4 py-12 md:py-16'>
				<div className='grid gap-8 md:grid-cols-3'>
					{/* Company Info */}
					<div className='space-y-4'>
						<Link to='/' aria-label='2 Anugerah Variasi Home'>
							<img
								src='/assets/logo.png'
								alt='2 Anugerah Variasi Logo'
								className='h-16 w-auto mb-4'
								width={200}
								height={64}
							/>
						</Link>
						<p className='text-sm text-gray-400'>
							Layanan profesional untuk pemasangan kaca film
							gedung dan mobil, backleed dan detailing berkualitas
							tinggi.
						</p>
					</div>

					{/* Quick Links */}
					<div className='space-y-4'>
						<h3 className='text-lg font-semibold text-white'>
							Tautan Cepat
						</h3>
						<ul className='space-y-2 text-sm'>
							<li>
								<Link
									to='/'
									className='text-gray-400 hover:text-white transition-colors'
								>
									Beranda
								</Link>
							</li>
							<li>
								<Link
									to='/services'
									className='text-gray-400 hover:text-white transition-colors'
								>
									Layanan
								</Link>
							</li>
							<li>
								<Link
									to='/gallery'
									className='text-gray-400 hover:text-white transition-colors'
								>
									Galeri
								</Link>
							</li>
							<li>
								<Link
									to='/contact'
									className='text-gray-400 hover:text-white transition-colors'
								>
									Kontak
								</Link>
							</li>
						</ul>
					</div>

					{/* Contact Info */}
					<div className='space-y-4'>
						<h3 className='text-lg font-semibold text-white'>
							Kontak
						</h3>
						<ul className='space-y-3 text-sm'>
							<li className='flex items-center gap-2 text-gray-400'>
								<Phone className='h-4 w-4' />
								<span>
									<a href='tel:+6285733369120'>
										Hubungi kami untuk informasi lebih
										lanjut
									</a>
								</span>
							</li>
							<li className='flex items-center gap-2 text-gray-400'>
								<Mail className='h-4 w-4' />
								<span>
									<a href='mailto:info@2av.com'>
										info@2av.com
									</a>
								</span>
							</li>
							<li className='flex items-center gap-2 text-gray-400'>
								<MapPin className='h-4 w-4' />
								<span>Surabaya, Indonesia</span>
							</li>
						</ul>
					</div>
				</div>

				<div className='mt-8 border-t border-gray-800 pt-8 text-center text-sm text-gray-400'>
					<p>
						&copy; {new Date().getFullYear()} 2 Anugerah Variasi.
						All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
