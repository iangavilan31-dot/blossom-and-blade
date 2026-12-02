export default function Home() {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-[#191512] px-8 py-16 text-[#f1e6d9] sm:px-[12vw]">
      <div className="max-w-3xl border-t border-[#8f6255] pt-8">
        <p className="text-sm uppercase tracking-[0.16em] text-[#e5ac94]">Fragments of a Forgotten Film</p>
        <h1 className="mt-4 font-serif text-6xl leading-none sm:text-8xl">Blossom &amp; Blade</h1>
        <p className="mt-7 max-w-lg text-xl leading-relaxed">Five scenes follow a lone samurai through dusk, rain, mist and spring.</p>
        <a className="mt-9 inline-block border-b border-current pb-1 text-lg focus-visible:outline-offset-4"
           href="https://iangavilan31-dot.github.io/projects/blossom-and-blade/">
          Enter the exhibit
        </a>
      </div>
    </main>
  );
}
