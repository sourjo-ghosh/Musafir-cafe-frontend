import PasswordInput from "@/components/auth/PasswordInput";

interface RegisterFormProps {
  action?: (formData: FormData) => void | Promise<void>;
}

export default function RegisterForm({ action }: RegisterFormProps) {
  return (
    <section
      id="panel-register"
      aria-labelledby="register-heading"
      className="flex flex-col gap-5 sm:gap-gutter-lg"
    >
      <div className="flex flex-col gap-1">
        <h2
          id="register-heading"
          className="font-headline text-headline-sm sm:text-headline-md text-on-surface"
        >
          Pull up a chair
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Join Musafir Cafe and enjoy 25% off your first pickup order.
        </p>
      </div>

      <form
        id="register-form"
        action={action}
        className="flex flex-col gap-4 sm:gap-gutter-md"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-gutter-md">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              First name
            </span>
            <input
              name="first_name"
              type="text"
              required
              autoComplete="given-name"
              placeholder="Aarav"
              className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              Last name
            </span>
            <input
              name="last_name"
              type="text"
              required
              autoComplete="family-name"
              placeholder="Mehta"
              className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-gutter-md">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              Email address
            </span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="aarav@example.com"
              className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-on-surface">
              Phone number
            </span>
            <input
              name="phone_number"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+880 1700-000000"
              className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">
            Address
          </span>
          <input
            name="address"
            type="text"
            required
            autoComplete="street-address"
            placeholder="Baridhara DOHS, Lane-9, Dhaka"
            className="w-full rounded-md border border-outline-variant bg-surface text-on-surface font-body text-body-sm sm:text-body-md px-3.5 py-2.5 sm:px-4 sm:py-3 placeholder:text-on-surface-variant/60 outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-180"
          />
        </label>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="register-password"
            className="font-label text-label-md text-on-surface"
          >
            Password
          </label>
          <PasswordInput
            id="register-password"
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-180 ease-out hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Create Account
        </button>
      </form>

      <div className="rounded-md bg-surface-container-high border border-dashed border-outline px-4 py-3 flex items-center gap-3">
        <svg
          className="w-5 h-5 text-primary shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
          <path d="M13 5v2" />
          <path d="M13 17v2" />
          <path d="M13 11v2" />
        </svg>
        <p className="font-body text-body-sm text-on-surface-variant">
          25% welcome discount applies automatically to your first order.
        </p>
      </div>
    </section>
  );
}
