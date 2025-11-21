import { useState } from "react";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "~/components/ui/dialog";

interface ImageGalleryProps {
	images: string[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
	const [selectedImage, setSelectedImage] = useState<string | null>(null);

	return (
		<>
			<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
				{images.map((image, index) => (
					<div
						key={index}
						className='group relative aspect-square overflow-hidden rounded-lg border border-[hsl(var(--color-border))] bg-[hsl(var(--color-muted))] cursor-pointer'
						onClick={() => setSelectedImage(image)}
					>
						<img
							src={image}
							alt={`Hasil karya pemasangan kaca film dan backlit - 2 Anugerah Variasi ${index + 1}`}
							className='h-full w-full object-cover transition-transform group-hover:scale-105'
							loading='lazy'
							width={400}
							height={400}
						/>
						<div className='absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors' />
					</div>
				))}
			</div>

			<Dialog
				open={selectedImage !== null}
				onOpenChange={() => setSelectedImage(null)}
			>
				<DialogContent className='max-w-4xl'>
					<DialogHeader>
						<DialogTitle>Galeri</DialogTitle>
						<DialogDescription>
							Klik di luar gambar untuk menutup
						</DialogDescription>
					</DialogHeader>
					{selectedImage && (
						<div className='relative aspect-video w-full overflow-hidden rounded-lg'>
							<img
								src={selectedImage}
								alt='Hasil karya pemasangan kaca film dan backlit profesional - 2 Anugerah Variasi'
								className='h-full w-full object-contain'
								width={1200}
								height={800}
							/>
						</div>
					)}
				</DialogContent>
			</Dialog>
		</>
	);
}
