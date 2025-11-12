import { MintCard } from '@/components/mint-card';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24">
      <div className="z-10 w-full max-w-2xl items-center justify-between text-sm flex flex-col gap-8">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Picasso Mint</h1>
          <p className="text-muted-foreground mt-2">Create your unique PFP NFT in seconds.</p>
        </header>
        <MintCard />
      </div>
    </main>
  );
}
