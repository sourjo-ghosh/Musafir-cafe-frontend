interface RouteConnectorProps {
  variant?: "primary-top" | "tertiary-bottom" | "primary-bottom";
  padTop?: boolean;
}

export default function RouteConnector({
  variant = "primary-top",
  padTop = false,
}: RouteConnectorProps) {
  const topDotClass =
    variant === "primary-top"
      ? "w-2 h-2 rounded-full bg-primary"
      : "w-1.5 h-1.5 rounded-full bg-outline";

  const bottomDotClass =
    variant === "tertiary-bottom"
      ? "w-2 h-2 rounded-full bg-tertiary"
      : variant === "primary-bottom"
        ? "w-2 h-2 rounded-full bg-primary"
        : "w-1.5 h-1.5 rounded-full bg-outline";

  return (
    <div
      className={`max-w-7xl mx-auto px-4 sm:px-gutter-lg md:px-page-margin flex justify-center pb-4 sm:pb-gutter-lg ${padTop ? "pt-4 sm:pt-gutter-lg" : ""}`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-1.5">
        <span className={topDotClass} />
        <div className="h-10 border-l-2 border-dotted border-outline-variant" />
        <span className={bottomDotClass} />
      </div>
    </div>
  );
}
