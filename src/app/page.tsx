import MarginaliaPortfolio from '@/components/MarginaliaPortfolio';
import { prathmeshMarginaliaData } from '@/data/prathmeshMarginaliaData';

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#ecebe7] text-[#242426]">
      <MarginaliaPortfolio {...prathmeshMarginaliaData} />
    </main>
  );
}
