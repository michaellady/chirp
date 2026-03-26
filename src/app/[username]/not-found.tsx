import Link from "next/link";

export default function UserNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 px-4 text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-muted">
          <svg
            viewBox="0 0 24 24"
            className="size-10 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-foreground">
            This account doesn&apos;t exist
          </h1>
          <p className="mt-1 text-muted-foreground">
            Try searching for another user.
          </p>
        </div>

        <Link
          href="/"
          className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-foreground px-6 text-sm font-bold text-background transition-opacity hover:opacity-90"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}
