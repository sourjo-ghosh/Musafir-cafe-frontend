interface RouteConnectorProps {
  topDotClass?: string;
  bottomDotClass?: string;
  withTopPadding?: boolean;
}

/**
 * Subtle dotted route-line connector echoing travel itineraries between sections.
 */
export function RouteConnector({
  topDotClass = "w-2 h-2 bg-light-primary",
  bottomDotClass = "w-1.5 h-1.5 bg-light-outline",
  withTopPadding = false,
}: RouteConnectorProps) {
  return (
    <div
      className={`max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex justify-center pb-gutter-lg ${
        withTopPadding ? "pt-gutter-lg" : ""
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-1.5">
        <span className={`rounded-full ${topDotClass}`} />
        <div className="h-10 border-l-2 border-dotted border-light-outline-variant" />
        <span className={`rounded-full ${bottomDotClass}`} />
      </div>
    </div>
  );
}
