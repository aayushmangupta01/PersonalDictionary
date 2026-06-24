import EmptyState from "./EmptyState";

export default function NoInternet() {
  return (
    <EmptyState
      title="No Internet"
      description="Please check your connection and try again."
    />
  );
}