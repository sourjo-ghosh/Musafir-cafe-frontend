import PasswordInput from "@/components/auth/PasswordInput";

interface LoginFormProps {
  action?: (formData: FormData) => void | Promise<void>;
}

export default function LoginForm({ action }: LoginFormProps) {
  return (
    <section
      id="panel-signin"
      aria-labelledby="signin-heading"
      className="flex flex-col gap-5 sm:gap-gutter-lg"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="signin-heading"
          className="font-headline text-headline-sm sm:text-headline-md text-on-surface"
        >
          Welcome back, traveler
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Sign in to view your saved orders and table notes.
        </p>
      </div>

      <form
        id="signin-form"
        action={action}
        className="flex flex-col gap-4 sm:gap-gutter-md"
      >
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">
            Email address
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="elena@example.com"
            className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
          />
        </label>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="signin-password"
              className="font-label text-label-md text-on-surface"
            >
              Password
            </label>
            <a
              href="#forgot"
              className="font-label text-label-sm text-primary hover:underline"
            >
              Forgot password?
            </a>
          </div>
          <PasswordInput
            id="signin-password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Sign In
        </button>
      </form>
    </section>
  );
}
