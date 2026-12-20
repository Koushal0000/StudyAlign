import { PlaceholderPage } from '../components/ui/PlaceholderPage';

export function DestinationsPage() {
  return (
    <PlaceholderPage
      eyebrow="Destination Guide"
      title="Compare academic rhythms across four regions."
      description="The full destination guide will provide structured overviews for the United Kingdom, United States, Canada, and Australia — covering program formats, intakes, and study environments."
      routeLabel="/destinations"
      plannedItems={[
        'United Kingdom — focused postgraduate timelines & historic academic cities',
        'United States — flexible curricula & interdisciplinary breadth',
        'Canada — practical co-op tracks & transparent public fee schedules',
        'Australia — industry-aligned degrees & dual-semester intakes',
      ]}
      primaryAction={{ label: 'Return Home', to: '/' }}
      secondaryAction={{ label: 'Explore Courses', to: '/courses' }}
    />
  );
}
