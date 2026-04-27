export function LoadingState({ label = "Loading workspace..." }: { label?: string }) {
  return (
    <div className="loading-state">
      <div className="loading-state__pulse" />
      <div>
        <strong>{label}</strong>
        <p>Syncing local workspace data and AI recommendations.</p>
      </div>
    </div>
  );
}
