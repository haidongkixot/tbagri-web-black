/** Title band for the sub-pages, on the same sky tone as the landing page. */
export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="bg-gradient-to-b from-[#cfeafb] to-sky py-14 lg:py-20">
      <div className="container-page">
        <h1 className="title-serif text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-navy">{intro}</p>
      </div>
    </div>
  );
}
