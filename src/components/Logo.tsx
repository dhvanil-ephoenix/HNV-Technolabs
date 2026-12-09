export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 98.15 82.62"
        fill="none"
        className="h-8 w-auto lg:h-9"
        aria-hidden="true"
      >
        <g transform="matrix(1.62,0,0,1.62,5,-0.049)" fill="#7f3cbe">
          <g strokeWidth="1" fillRule="evenodd">
            <g transform="translate(-3538,-276)" fillRule="nonzero">
              <g transform="translate(3538, 276.03)">
                <polygon points="38.98 7.13 32.64 3.96 32.64 10.3 32.64 22.25 32.64 27.75 32.64 33.32 38.98 30.15 38.98 13.47 43.38 15.67 43.38 34.33 38.98 36.53 38.98 36.49 32.64 39.67 32.64 39.7 27.89 42.07 27.89 36.62 27.89 34.37 27.89 27.98 21.55 27.98 21.55 34.37 21.55 37.27 21.55 42.07 21.55 48.41 24.72 50 27.89 48.41 32.64 46.04 38.98 42.87 49.72 37.5 49.72 12.5" />
                <polygon points="10.74 42.87 17.08 46.04 17.08 39.7 17.08 27.75 17.08 22.25 17.08 16.68 10.74 19.85 10.74 36.53 6.34 34.33 6.34 15.67 10.74 13.47 10.74 13.51 17.08 10.33 17.08 10.3 21.83 7.93 21.83 13.38 21.83 15.63 21.83 22.02 28.17 22.02 28.17 15.63 28.17 12.73 28.17 7.93 28.17 1.59 25 0 21.83 1.59 17.08 3.96 10.74 7.13 0 12.5 0 37.5" />
              </g>
            </g>
          </g>
        </g>
      </svg>
      <span className="text-base font-semibold tracking-tight text-text-primary lg:text-2xl">
        HNV
      </span>
    </div>
  );
}
