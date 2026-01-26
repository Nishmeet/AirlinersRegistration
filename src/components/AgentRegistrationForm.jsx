import { useRef, useState } from "react";
import heroImage from "../assets/nn.png";
import nicepic from "../assets/newpic.png";
import airlinersLogo from "../assets/AirlinersLogo.png";

const PROVINCES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
];

const EMAIL_ENDPOINT = "/.netlify/functions/send-registration";

const initialFormState = {
  full_name: "",
  email: "",
  phone: "",
  city: "",
  province: "",
  industry_id: "",
  experience: "",
  specialties: "",
  reason: "",
  privacy_consent: false,
};

const formCardClass =
  "rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.5)] sm:p-8";
const fieldWrapperClass = "space-y-2";
const labelClass = "text-sm font-semibold text-slate-700";
const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-[#1a365d] focus:outline-none focus:ring-2 focus:ring-[#1a365d]/15";
const selectClass = `${inputClass} bg-white`;
const textareaClass = `${inputClass} min-h-[140px] resize-y`;

export default function AgentRegistrationForm() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.full_name.trim()) {
      nextErrors.full_name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }

    if (!formData.city.trim()) {
      nextErrors.city = "City is required.";
    }

    if (!formData.province.trim()) {
      nextErrors.province = "Province is required.";
    }

    if (!formData.privacy_consent) {
      nextErrors.privacy_consent =
        "You must agree to the processing of your data.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSending(true);

    try {
      console.log("Agent registration form data:", formData);
      const response = await fetch(EMAIL_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload.error || "Unable to send form.");
      }

      setIsSubmitted(true);
      setFormData(initialFormState);
    } catch (error) {
      console.error("SendGrid error:", error?.message || error);
      setErrors((prev) => ({
        ...prev,
        submit:
          error?.message || "Something went wrong. Please try again in a moment.",
      }));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-100 px-4 py-10 sm:px-6 lg:px-12">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${nicepic})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-100 via-slate-100 to-slate-200" />
      <div className="relative mx-auto flex max-w-6xl items-center">
        <div className="relative w-full rounded-[44px] border border-white/80 bg-white/70 p-3 shadow-[0_55px_140px_-80px_rgba(15,23,42,0.6)]  sm:p-5">
          <div className="overflow-hidden rounded-[36px] bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative flex flex-col justify-between gap-10 bg-gradient-to-br from-[#0f172a] via-[#162947] to-[#1a365d] px-8 py-10 text-white sm:px-12">
                <div
                  className="absolute inset-0 opacity-80"
                  style={{
                    backgroundImage: `url(${heroImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute -left-12 top-16 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                  <div className="absolute bottom-0 right-8 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
                </div>

                <div className="relative">
                  <img
                    src={airlinersLogo}
                    alt="Airliners.ca"
                    className="h-9 w-auto"
                  />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                    Airliners Agent Registration
                  </p>
                  <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                    Welcome aboard a smarter way to sell travel
                  </h1>

                </div>

                <div className="relative rounded-2xl bg-white/10 p-5 text-sm text-slate-100">
                  <p className="font-semibold text-white">Why agents choose us</p>
                  <ul className="mt-3 space-y-2 text-xs text-slate-200">
                    <li>Flexible earning potential</li>
                    <li>Access to travel insights and tools.</li>
                    <li>Training and onboarding support.</li>
                  </ul>
                </div>
              </div>

              <div
                className="relative self-start bg-white/70 bg-gradient-to-br from-white via-slate-50 to-slate-100 px-8 py-8 sm:px-4 sm:py-4"
                style={{
                  backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(248, 250, 252, 0.9)), url(${nicepic})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className={formCardClass}>
                  {isSubmitted ? (
                    <div className="rounded-2xl bg-[#1a365d] px-6 py-10 text-center text-white">
                      <h2 className="text-2xl font-semibold">Thank you!</h2>
                      <p className="mt-2 text-sm text-slate-100">
                        We received your registration and will be in touch shortly.
                      </p>
                    </div>
                  ) : (
                    <form
                      ref={formRef}
                      onSubmit={handleSubmit}
                      className="grid grid-cols-1 gap-6 md:grid-cols-2"
                    >
                      <div className={fieldWrapperClass}>
                        <label htmlFor="full_name" className={labelClass}>
                          Full Name
                        </label>
                        <input
                          id="full_name"
                          name="full_name"
                          type="text"
                          value={formData.full_name}
                          onChange={updateField}
                          placeholder="Jane Doe"
                          className={inputClass}
                          required
                        />
                        {errors.full_name && (
                          <p className="mt-2 text-xs text-rose-500">
                            {errors.full_name}
                          </p>
                        )}
                      </div>

                      <div className={fieldWrapperClass}>
                        <label htmlFor="email" className={labelClass}>
                          Email Address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={updateField}
                          placeholder="jane@example.com"
                          className={inputClass}
                          required
                        />
                        {errors.email && (
                          <p className="mt-2 text-xs text-rose-500">{errors.email}</p>
                        )}
                      </div>

                      <div className={fieldWrapperClass}>
                        <label htmlFor="phone" className={labelClass}>
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={updateField}
                          placeholder="(416) 555-0123"
                          className={inputClass}
                          required
                        />
                        {errors.phone && (
                          <p className="mt-2 text-xs text-rose-500">{errors.phone}</p>
                        )}
                      </div>

                      <div className={fieldWrapperClass}>
                        <label htmlFor="city" className={labelClass}>
                          City & Province
                        </label>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            id="city"
                            name="city"
                            type="text"
                            value={formData.city}
                            onChange={updateField}
                            placeholder="City"
                            className={inputClass}
                            required
                          />
                          <select
                            id="province"
                            name="province"
                            value={formData.province}
                            onChange={updateField}
                            className={selectClass}
                            required
                          >
                            <option value="">Province</option>
                            {PROVINCES.map((province) => (
                              <option key={province} value={province}>
                                {province}
                              </option>
                            ))}
                          </select>
                        </div>
                        {(errors.city || errors.province) && (
                          <p className="mt-2 text-xs text-rose-500">
                            {errors.city || errors.province}
                          </p>
                        )}
                      </div>

                      <div className={fieldWrapperClass}>
                        <label htmlFor="industry_id" className={labelClass}>
                          Industry ID if applicable
                        </label>
                        <input
                          id="industry_id"
                          name="industry_id"
                          type="text"
                          value={formData.industry_id}
                          onChange={updateField}
                          placeholder="IATA / TICO / CLIA"
                          className={inputClass}
                        />
                      </div>

                      <div className={fieldWrapperClass}>
                        <label htmlFor="specialties" className={labelClass}>
                          Specialties
                        </label>
                        <input
                          id="specialties"
                          name="specialties"
                          type="text"
                          value={formData.specialties}
                          onChange={updateField}
                          placeholder="Luxury, corporate, sun destinations"
                          className={inputClass}
                        />
                      </div>

                      <div className={`sm:col-span-2 ${fieldWrapperClass}`}>
                        <label htmlFor="experience" className={labelClass}>
                          Previous Experience
                        </label>
                        <textarea
                          id="experience"
                          name="experience"
                          value={formData.experience}
                          onChange={updateField}
                          placeholder="Share a few highlights from your travel advising background."
                          rows={5}
                          className={textareaClass}
                        />
                      </div>

                      <div className={`sm:col-span-2 ${fieldWrapperClass}`}>
                        <label htmlFor="reason" className={labelClass}>
                          Reason for Joining
                        </label>
                        <textarea
                          id="reason"
                          name="reason"
                          value={formData.reason}
                          onChange={updateField}
                          placeholder="Tell us what excites you about working with Airliners.ca."
                          rows={5}
                          className={textareaClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                          <input
                            id="privacy_consent"
                            name="privacy_consent"
                            type="checkbox"
                            checked={formData.privacy_consent}
                            onChange={updateField}
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1a365d] focus:ring-[#1a365d]"
                            required
                          />
                          <span>
                            I agree to the processing of my data for recruitment
                            purposes.
                          </span>
                        </label>
                        {errors.privacy_consent && (
                          <p className="mt-2 text-xs text-rose-500">
                            {errors.privacy_consent}
                          </p>
                        )}
                      </div>

                      {errors.submit && (
                        <div className="sm:col-span-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                          {errors.submit}
                        </div>
                      )}

                      <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                        <button
                          type="submit"
                          className="inline-flex items-center justify-center rounded-xl bg-[#1a365d] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#162c4f] focus:outline-none focus:ring-2 focus:ring-[#1a365d]/30 disabled:cursor-not-allowed disabled:opacity-70"
                          disabled={isSending}
                        >
                          {isSending ? "Sending..." : "Submit"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
