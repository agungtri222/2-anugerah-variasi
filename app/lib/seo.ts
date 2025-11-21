export interface SEOConfig {
	title: string;
	description: string;
	keywords?: string;
	image?: string;
	url?: string;
	type?: string;
	locale?: string;
}

const siteUrl = "https://2av.com"; // TODO: Update with actual domain
const defaultImage = `${siteUrl}/og-image.jpg`; // TODO: Add actual OG image

export function generateMetaTags(config: SEOConfig) {
	const {
		title,
		description,
		keywords,
		image = defaultImage,
		url,
		type = "website",
		locale = "id_ID",
	} = config;

	const fullTitle = `${title} | 2 Anugerah Variasi`;
	const fullUrl = url ? `${siteUrl}${url}` : siteUrl;

	return [
		// Basic Meta Tags
		{ title: fullTitle },
		{ name: "description", content: description },
		...(keywords ? [{ name: "keywords", content: keywords }] : []),
		{ name: "author", content: "2 Anugerah Variasi" },
		{ name: "robots", content: "index, follow" },
		{ name: "googlebot", content: "index, follow" },

		// Open Graph Tags
		{ property: "og:title", content: fullTitle },
		{ property: "og:description", content: description },
		{ property: "og:image", content: image },
		{ property: "og:url", content: fullUrl },
		{ property: "og:type", content: type },
		{ property: "og:locale", content: locale },
		{ property: "og:site_name", content: "2 Anugerah Variasi" },

		// Twitter Card Tags
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:title", content: fullTitle },
		{ name: "twitter:description", content: description },
		{ name: "twitter:image", content: image },

		// Canonical URL
		{ rel: "canonical", href: fullUrl },
	];
}
