"use client";

import { useMemo, useState } from "react";

const steps = [
  "Package",
  "Participant",
  "Accompanying",
  "Accommodation",
  "Activities",
  "Shirt Size",
  "Meal Preference",
  "Flight Details",
  "Review & Submit",
];

const roomTypes = [
  {
    id: "deluxe-lagoon",
    name: "Deluxe Lagoon Pool View",
    rate: 260,
    detail: "55 sqm, breakfast included, pool view.",
  },
  {
    id: "pool-access",
    name: "Deluxe Lagoon Pool Access",
    rate: 320,
    detail: "60 sqm, direct pool access terrace.",
  },
  {
    id: "duplex-suite",
    name: "Duplex Suite",
    rate: 400,
    detail: "95 sqm, bi-level suite with living area.",
  },
];

const activityOptions = [
  "Welcome Party",
  "Technical Forum",
  "Outside Dinner",
  "CSR Activity",
  "Gala Dinner",
];

type PackageCode = "member" | "non-member";
type AccommodationMode = "organizer" | "self";

type FormState = {
  packageCode: PackageCode;
  firstName: string;
  familyName: string;
  email: string;
  organization: string;
  companionCount: number;
  accommodationMode: AccommodationMode;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  attendanceStart: string;
  attendanceEnd: string;
  activities: string[];
  shirtSize: string;
  mealPreference: string;
  arrivalFlight: string;
  departureFlight: string;
  acceptedTerms: boolean;
};

const initialForm: FormState = {
  packageCode: "member",
  firstName: "",
  familyName: "",
  email: "",
  organization: "",
  companionCount: 0,
  accommodationMode: "organizer",
  roomTypeId: roomTypes[0].id,
  checkIn: "",
  checkOut: "",
  attendanceStart: "",
  attendanceEnd: "",
  activities: [],
  shirtSize: "L",
  mealPreference: "none",
  arrivalFlight: "",
  departureFlight: "",
  acceptedTerms: false,
};

function nightsBetween(start: string, end: string) {
  if (!start || !end) {
    return 0;
  }

  const startDate = new Date(`${start}T00:00:00`);
  const endDate = new Date(`${end}T00:00:00`);
  const diff = endDate.getTime() - startDate.getTime();

  return diff > 0 ? Math.ceil(diff / 86_400_000) : 0;
}

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

export function RegistrationWizard() {
  const [stepIndex, setStepIndex] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [showErrors, setShowErrors] = useState(false);

  const selectedRoom = roomTypes.find((room) => room.id === form.roomTypeId);
  const nights = nightsBetween(form.checkIn, form.checkOut);

  const totals = useMemo(() => {
    const packageFee = form.packageCode === "member" ? 220 : 550;
    const includedGuests = form.packageCode === "member" ? 1 : 0;
    const companionRate = form.packageCode === "member" ? 100 : 200;
    const chargeableGuests = Math.max(form.companionCount - includedGuests, 0);
    const companionFee = chargeableGuests * companionRate;
    const roomFee =
      form.accommodationMode === "organizer" && selectedRoom
        ? selectedRoom.rate * nights
        : 0;

    return {
      packageFee,
      companionFee,
      roomFee,
      total: packageFee + companionFee + roomFee,
    };
  }, [form.accommodationMode, form.companionCount, form.packageCode, nights, selectedRoom]);

  const currentErrors = getStepErrors(stepIndex, form, nights);
  const canContinue = currentErrors.length === 0;

  function update<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function goNext() {
    if (!canContinue) {
      setShowErrors(true);
      return;
    }

    setShowErrors(false);
    setStepIndex((current) => Math.min(current + 1, steps.length - 1));
  }

  function goBack() {
    setShowErrors(false);
    setStepIndex((current) => Math.max(current - 1, 0));
  }

  function toggleActivity(activity: string) {
    setForm((current) => ({
      ...current,
      activities: current.activities.includes(activity)
        ? current.activities.filter((item) => item !== activity)
        : [...current.activities, activity],
    }));
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Registration
          </p>
          <h1 className="mt-2 text-xl font-semibold text-slate-950">
            MICE2027 Wizard
          </h1>
          <ol className="mt-5 grid gap-2">
            {steps.map((step, index) => {
              const isActive = index === stepIndex;
              const isPast = index < stepIndex;

              return (
                <li key={step}>
                  <button
                    type="button"
                    onClick={() => {
                      setShowErrors(false);
                      setStepIndex(index);
                    }}
                    className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition ${
                      isActive
                        ? "bg-emerald-700 font-semibold text-white"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                    }`}
                  >
                    <span
                      className={`grid size-7 place-items-center rounded-full text-xs ${
                        isActive
                          ? "bg-white text-emerald-800"
                          : isPast
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {index + 1}
                    </span>
                    {step}
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        <div className="rounded-lg border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-6">
            <p className="text-sm font-medium text-slate-500">
              Step {stepIndex + 1} of {steps.length}
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">
              {steps[stepIndex]}
            </h2>
          </div>

          <div className="p-6">{renderStep()}</div>

          {showErrors && currentErrors.length > 0 ? (
            <div className="mx-6 mb-6 rounded-md border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-900">
                Please complete this step before continuing.
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-red-800">
                {currentErrors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-slate-600">
              Current total:{" "}
              <span className="font-semibold text-slate-950">
                {money(totals.total)}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={goBack}
                disabled={stepIndex === 0}
                className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Back
              </button>
              <button
                type="button"
                onClick={stepIndex === steps.length - 1 ? undefined : goNext}
                className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                {stepIndex === steps.length - 1 ? "Submit Registration" : "Next"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  function renderStep() {
    switch (stepIndex) {
      case 0:
        return (
          <div className="grid gap-4 md:grid-cols-2">
            <PackageCard
              active={form.packageCode === "member"}
              title="MICE Member"
              price="USD 220"
              detail="Includes one free accompanying guest. Additional guest fee is USD 100."
              onClick={() => update("packageCode", "member")}
            />
            <PackageCard
              active={form.packageCode === "non-member"}
              title="Non-Member"
              price="USD 550"
              detail="Allows one accompanying guest with an additional fee of USD 200."
              onClick={() => update("packageCode", "non-member")}
            />
          </div>
        );
      case 1:
        return (
          <div className="grid gap-5 md:grid-cols-2">
            <TextField
              label="First name"
              value={form.firstName}
              onChange={(value) => update("firstName", value)}
              required
            />
            <TextField
              label="Family name"
              value={form.familyName}
              onChange={(value) => update("familyName", value)}
              required
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={(value) => update("email", value)}
              required
            />
            <TextField
              label="Company or organization"
              value={form.organization}
              onChange={(value) => update("organization", value)}
              required
            />
          </div>
        );
      case 2:
        return (
          <div className="max-w-xl">
            <label className="text-sm font-semibold text-slate-800">
              Number of accompanying guests
            </label>
            <select
              value={form.companionCount}
              onChange={(event) =>
                update("companionCount", Number(event.target.value))
              }
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
            >
              {[0, 1, 2].map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Companion limits and fees will later come from admin policies.
            </p>
          </div>
        );
      case 3:
        return (
          <div className="grid gap-6">
            <label className="flex gap-3 rounded-md border border-amber-200 bg-amber-50 p-4">
              <input
                type="checkbox"
                checked={form.accommodationMode === "self"}
                onChange={(event) =>
                  update(
                    "accommodationMode",
                    event.target.checked ? "self" : "organizer",
                  )
                }
                className="mt-1 size-4 accent-emerald-700"
              />
              <span>
                <span className="block text-sm font-semibold text-amber-950">
                  I will arrange accommodation myself
                </span>
                <span className="mt-1 block text-sm leading-6 text-amber-900">
                  Room booking is required by default. Check this only when the
                  participant will stay somewhere else.
                </span>
              </span>
            </label>

            {form.accommodationMode === "organizer" ? (
              <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
                <div className="grid gap-4">
                  {roomTypes.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => update("roomTypeId", room.id)}
                      className={`rounded-lg border p-4 text-left transition ${
                        form.roomTypeId === room.id
                          ? "border-emerald-700 bg-emerald-50"
                          : "border-slate-200 hover:border-emerald-300"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-slate-950">
                            {room.name}
                          </h3>
                          <p className="mt-1 text-sm text-slate-600">
                            {room.detail}
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-emerald-800">
                          {money(room.rate)} / night
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="rounded-lg border border-slate-200 bg-stone-50 p-4">
                  <TextField
                    label="Check-in"
                    type="date"
                    value={form.checkIn}
                    onChange={(value) => update("checkIn", value)}
                    required
                  />
                  <div className="mt-4">
                    <TextField
                      label="Check-out"
                      type="date"
                      value={form.checkOut}
                      onChange={(value) => update("checkOut", value)}
                      required
                    />
                  </div>
                  <div className="mt-4 rounded-md bg-white p-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Nights</span>
                      <span className="font-semibold">{nights}</span>
                    </div>
                    <div className="mt-2 flex justify-between">
                      <span className="text-slate-600">Room subtotal</span>
                      <span className="font-semibold">
                        {money(totals.roomFee)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid gap-5 rounded-lg border border-slate-200 bg-stone-50 p-5 md:grid-cols-2">
                <TextField
                  label="Attendance start date"
                  type="date"
                  value={form.attendanceStart}
                  onChange={(value) => update("attendanceStart", value)}
                  required
                />
                <TextField
                  label="Attendance end date"
                  type="date"
                  value={form.attendanceEnd}
                  onChange={(value) => update("attendanceEnd", value)}
                  required
                />
                <p className="text-sm leading-6 text-slate-600 md:col-span-2">
                  These dates replace hotel stay dates for activity eligibility
                  when accommodation is self-arranged.
                </p>
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div className="grid gap-3">
            {activityOptions.map((activity) => (
              <label
                key={activity}
                className="flex items-center gap-3 rounded-md border border-slate-200 p-4"
              >
                <input
                  type="checkbox"
                  checked={form.activities.includes(activity)}
                  onChange={() => toggleActivity(activity)}
                  className="size-4 accent-emerald-700"
                />
                <span className="text-sm font-medium text-slate-800">
                  {activity}
                </span>
              </label>
            ))}
          </div>
        );
      case 5:
        return (
          <RadioGroup
            label="Shirt size"
            options={["S", "M", "L", "XL", "XXL", "XXXL", "Extra"]}
            value={form.shirtSize}
            onChange={(value) => update("shirtSize", value)}
          />
        );
      case 6:
        return (
          <RadioGroup
            label="Meal preference"
            options={["none", "no beef", "vegetarian", "halal", "other"]}
            value={form.mealPreference}
            onChange={(value) => update("mealPreference", value)}
          />
        );
      case 7:
        return (
          <div className="grid gap-5 md:grid-cols-2">
            <TextField
              label="Arrival flight no."
              value={form.arrivalFlight}
              onChange={(value) => update("arrivalFlight", value)}
            />
            <TextField
              label="Departure flight no."
              value={form.departureFlight}
              onChange={(value) => update("departureFlight", value)}
            />
            <p className="text-sm leading-6 text-slate-600 md:col-span-2">
              Flight details can be updated later by admin if the participant
              has not finalized travel plans.
            </p>
          </div>
        );
      default:
        return (
          <div className="grid gap-6">
            <div className="grid gap-3 rounded-lg border border-slate-200 p-5">
              <ReviewLine label="Package fee" value={money(totals.packageFee)} />
              <ReviewLine
                label="Companion fee"
                value={money(totals.companionFee)}
              />
              <ReviewLine label="Room fee" value={money(totals.roomFee)} />
              <ReviewLine label="Total" value={money(totals.total)} strong />
            </div>
            <label className="flex gap-3 rounded-md border border-slate-200 p-4">
              <input
                type="checkbox"
                checked={form.acceptedTerms}
                onChange={(event) =>
                  update("acceptedTerms", event.target.checked)
                }
                className="mt-1 size-4 accent-emerald-700"
              />
              <span className="text-sm leading-6 text-slate-700">
                I confirm that the information is accurate and understand that
                all payments are final and non-refundable.
              </span>
            </label>
          </div>
        );
    }
  }
}

function getStepErrors(stepIndex: number, form: FormState, nights: number) {
  const errors: string[] = [];

  if (stepIndex === 1) {
    if (!form.firstName.trim()) errors.push("First name is required.");
    if (!form.familyName.trim()) errors.push("Family name is required.");
    if (!form.email.trim()) errors.push("Email is required.");
    if (!form.organization.trim()) errors.push("Company or organization is required.");
  }

  if (stepIndex === 3) {
    if (form.accommodationMode === "organizer") {
      if (!form.roomTypeId) errors.push("Please select a room type.");
      if (!form.checkIn) errors.push("Check-in date is required.");
      if (!form.checkOut) errors.push("Check-out date is required.");
      if (form.checkIn && form.checkOut && nights === 0) {
        errors.push("Check-out date must be after check-in date.");
      }
    } else {
      if (!form.attendanceStart) errors.push("Attendance start date is required.");
      if (!form.attendanceEnd) errors.push("Attendance end date is required.");
      if (
        form.attendanceStart &&
        form.attendanceEnd &&
        nightsBetween(form.attendanceStart, form.attendanceEnd) === 0
      ) {
        errors.push("Attendance end date must be after start date.");
      }
    }
  }

  if (stepIndex === 8 && !form.acceptedTerms) {
    errors.push("Terms acceptance is required before submission.");
  }

  return errors;
}

function PackageCard({
  active,
  title,
  price,
  detail,
  onClick,
}: {
  active: boolean;
  title: string;
  price: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border p-5 text-left transition ${
        active
          ? "border-emerald-700 bg-emerald-50"
          : "border-slate-200 hover:border-emerald-300"
      }`}
    >
      <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-2xl font-semibold text-emerald-800">{price}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p>
    </button>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-800">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
      />
    </label>
  );
}

function RadioGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-800">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((option) => (
          <label
            key={option}
            className={`rounded-md border px-4 py-2 text-sm font-medium capitalize ${
              value === option
                ? "border-emerald-700 bg-emerald-50 text-emerald-900"
                : "border-slate-200 text-slate-700"
            }`}
          >
            <input
              type="radio"
              value={option}
              checked={value === option}
              onChange={(event) => onChange(event.target.value)}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ReviewLine({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 ${
        strong ? "border-t border-slate-200 pt-3 text-lg font-semibold" : "text-sm"
      }`}
    >
      <span className="text-slate-600">{label}</span>
      <span className="text-slate-950">{value}</span>
    </div>
  );
}
