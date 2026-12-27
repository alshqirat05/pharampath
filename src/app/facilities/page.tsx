import type { JSX } from 'react';
import FacilitiesScreen from '@/screens/FacilitiesScreen';

export { facilitiesMetadata as metadata } from '@/config/pageMetadata';

export default function Page(): JSX.Element {
  return <FacilitiesScreen />;
}
