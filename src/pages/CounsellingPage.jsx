import { PlaceholderPage } from '../components/ui/PlaceholderPage';

export function CounsellingPage() {
  return (
    <PlaceholderPage
      eyebrow="Mock Counselling"
      title="Prepare thoughtful questions before your next step."
      description="This upcoming module will simulate a lightweight counselling request workflow, helping students organise their academic priorities and shortlisted programs."
      routeLabel="/counselling"
      plannedItems={[
        'Simple mock session request form with client-side validation',
        'Summary attachment of shortlisted courses and budget preferences',
        'Clear confirmation view labelled as a non-live demonstration flow',
      ]}
      primaryAction={{ label: 'Return Home', to: '/' }}
      secondaryAction={{ label: 'Compare Courses', to: '/compare' }}
    />
  );
}
