import Head from 'next/head';

export default function SEOHead({ title, description, image }: { title: string; description: string; image?: string }) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {image && <meta property="og:image" content={image} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
    </Head>
  );
}
