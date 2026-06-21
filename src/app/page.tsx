import '../../components/index.css';
import { ClientOnly } from './[locale]/client.tsx';

export function generateStaticParams() {
  return [{ slug: ['about'] }, { slug: ['details'] }, { slug: ['page'] }];
}

export default function Page() {
  return <ClientOnly />;
}
