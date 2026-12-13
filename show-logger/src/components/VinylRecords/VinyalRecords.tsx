import { VinylRecordTab } from './VinylRecord/VinylRecordTab';
import { SLTab } from '../Common/SLTab';

export const VinylRecords = () => {
  const tabs = [
    {
      id: 0,
      label: 'Vinyl Records',
      content: <VinylRecordTab />,
    },
  ];

  return <SLTab tabs={tabs} />;
};
