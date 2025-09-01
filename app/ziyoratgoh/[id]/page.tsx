import ZiyoratgohPage from './ZiyoratgohPage';

// No need for generateStaticParams anymore since we're using dynamic rendering
// The page will be rendered on-demand for any ID that is requested

// Default export for the page
export default function Page({ params }: { params: { id: string } }) {
  return <ZiyoratgohPage params={params} />;
}