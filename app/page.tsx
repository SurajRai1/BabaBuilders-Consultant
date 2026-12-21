import HomeClient from '@/components/HomeClient';
import { HomeStructuredData } from '@/components/StructuredData';

export default function Home() {
  return (
    <>
      <HomeStructuredData />
      <HomeClient />
    </>
  );
}
