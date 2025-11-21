import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "~/components/ui/card";

interface ServiceCardProps {
	title: string;
	description: string;
	features: string[];
	icon?: React.ReactNode;
}

export function ServiceCard({
	title,
	description,
	features,
	icon,
}: ServiceCardProps) {
	return (
		<Card className='h-full'>
			<CardHeader>
				{icon && <div className='mb-4'>{icon}</div>}
				<CardTitle>{title}</CardTitle>
				<CardDescription>{description}</CardDescription>
			</CardHeader>
			<CardContent>
				<ul className='space-y-2'>
					{features.map((feature, index) => (
						<li
							key={index}
							className='flex items-start gap-2 text-sm'
						>
							<span className='text-[hsl(var(--color-primary))] mt-1'>
								•
							</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}
