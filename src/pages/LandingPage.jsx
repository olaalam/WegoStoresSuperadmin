import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Store,
  Sparkles,
  ArrowRight,
  Zap,
  ShieldCheck,
  Globe,
  CreditCard,
  BarChart3,
  Package,
  CheckCircle2,
  Layers,
  TrendingUp,
  Eye,
  EyeOff,
  Loader2,
  User,
  Mail,
  Lock,
  KeyRound,
  ArrowLeft,
  Copy,
  ExternalLink,
  LayoutDashboard,
  XCircle,
  ChevronDown,
  Search,
  Check,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import api, { extractApiError } from "@/lib/axios";
import { cn } from "@/lib/utils";

function RevealOnScroll({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-8 scale-[0.98]",
        className
      )}
    >
      {children}
    </div>
  );
}

const features = [
  {
    icon: Globe,
    title: "Dedicated Subdomain",
    desc: "Every merchant gets an isolated tenant database and custom subdomain ready in seconds.",
  },
  {
    icon: Package,
    title: "Flexible Order Packages",
    desc: "Scale smoothly from starter plans to unlimited enterprise order tiers with automated tracking.",
  },
  {
    icon: CreditCard,
    title: "Paymob & Wallet System",
    desc: "Built-in wallet top-ups, receipt verification, and instant Paymob payment gateway integration.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    desc: "Monitor merchant sales, subscription renewals, and order volume from a unified dashboard.",
  },
  {
    icon: Zap,
    title: "Lightning Fast Setup",
    desc: "Launch a complete storefront with zero infrastructure headaches or manual database config.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "Role-based JWT authentication, isolated tenant schemas, and verified webhook callbacks.",
  },
];

const steps = [
  {
    step: "01",
    title: "Choose Your Package",
    desc: "Pick the subscription tier that matches your monthly order volume.",
  },
  {
    step: "02",
    title: "Claim Your Subdomain",
    desc: "Your dedicated store environment and database schema are provisioned automatically.",
  },
  {
    step: "03",
    title: "Start Selling Globally",
    desc: "Accept orders, track revenue, and scale your store with built-in payment tools.",
  },
];

const emptySignupForm = {
  name: "",
  email: "",
  subdomain: "",
  phone: "",
  password: "",
};

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const ROOT_DOMAIN = "wegostores.com";

// The verify API returns "api-ahmed"; the public store lives at "ahmed"
const cleanSubdomain = (value = "") =>
  String(value).trim().toLowerCase().replace(/^api-/, "");

// "Ahmed Store 2" -> "ahmed-store-2" (non-English letters are dropped)
const toSubdomain = (value = "") =>
  String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30)
    .replace(/-+$/g, "");

// ===== Phone country codes =====
const PHONE_COUNTRIES = [
  { iso: "EG", name: "Egypt", dial: "+20", flag: "🇪🇬", example: "1012345678" },
  { iso: "SA", name: "Saudi Arabia", dial: "+966", flag: "🇸🇦", example: "512345678" },
  { iso: "AE", name: "United Arab Emirates", dial: "+971", flag: "🇦🇪", example: "501234567" },
  { iso: "KW", name: "Kuwait", dial: "+965", flag: "🇰🇼", example: "50012345" },
  { iso: "QA", name: "Qatar", dial: "+974", flag: "🇶🇦", example: "33123456" },
  { iso: "BH", name: "Bahrain", dial: "+973", flag: "🇧🇭", example: "36001234" },
  { iso: "OM", name: "Oman", dial: "+968", flag: "🇴🇲", example: "92123456" },
  { iso: "JO", name: "Jordan", dial: "+962", flag: "🇯🇴", example: "790123456" },
  { iso: "LB", name: "Lebanon", dial: "+961", flag: "🇱🇧", example: "71123456" },
  { iso: "IQ", name: "Iraq", dial: "+964", flag: "🇮🇶", example: "7912345678" },
  { iso: "PS", name: "Palestine", dial: "+970", flag: "🇵🇸", example: "599123456" },
  { iso: "SY", name: "Syria", dial: "+963", flag: "🇸🇾", example: "944567890" },
  { iso: "YE", name: "Yemen", dial: "+967", flag: "🇾🇪", example: "712345678" },
  { iso: "LY", name: "Libya", dial: "+218", flag: "🇱🇾", example: "912345678" },
  { iso: "SD", name: "Sudan", dial: "+249", flag: "🇸🇩", example: "911231234" },
  { iso: "TN", name: "Tunisia", dial: "+216", flag: "🇹🇳", example: "20123456" },
  { iso: "DZ", name: "Algeria", dial: "+213", flag: "🇩🇿", example: "551234567" },
  { iso: "MA", name: "Morocco", dial: "+212", flag: "🇲🇦", example: "650123456" },
  { iso: "TR", name: "Turkey", dial: "+90", flag: "🇹🇷", example: "5012345678" },
  { iso: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧", example: "7400123456" },
  { iso: "US", name: "United States", dial: "+1", flag: "🇺🇸", example: "2015550123" },
  { iso: "DE", name: "Germany", dial: "+49", flag: "🇩🇪", example: "15123456789" },
  { iso: "FR", name: "France", dial: "+33", flag: "🇫🇷", example: "612345678" },
];
const DEFAULT_PHONE_COUNTRY = "EG";
const findPhoneCountry = (iso) =>
  PHONE_COUNTRIES.find((c) => c.iso === iso) || PHONE_COUNTRIES[0];

// "01156612345" + Egypt -> "+201156612345"
const toFullPhone = (local = "", iso = DEFAULT_PHONE_COUNTRY) => {
  const digits = String(local).replace(/\D/g, "").replace(/^0+/, "");
  return digits ? `${findPhoneCountry(iso).dial}${digits}` : "";
};

// Windows does not draw flag emojis, so real flag images are used
function CountryFlag({ iso, className }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-sm bg-white/10 text-[9px] font-bold text-slate-300",
          className
        )}
      >
        {iso}
      </span>
    );
  }
  return (
    <img
      src={`https://flagcdn.com/w40/${iso.toLowerCase()}.png`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("rounded-[3px] object-cover shadow-sm ring-1 ring-white/10", className)}
    />
  );
}

// Searchable country code dropdown (keyboard: arrows, Enter, Esc)
function CountryCodePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const listRef = useRef(null);
  const selected = findPhoneCountry(value);

  const q = query.trim().toLowerCase().replace(/^\+/, "");
  const filtered = q
    ? PHONE_COUNTRIES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.iso.toLowerCase() === q ||
          c.dial.replace("+", "").startsWith(q)
      )
    : PHONE_COUNTRIES;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    setActiveIndex(Math.max(0, PHONE_COUNTRIES.findIndex((c) => c.iso === value)));
    requestAnimationFrame(() => searchRef.current?.focus());
    return () => document.removeEventListener("mousedown", onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const choose = (iso) => {
    onChange(iso);
    setOpen(false);
    setQuery("");
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[activeIndex]) choose(filtered[activeIndex].iso);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="absolute inset-y-0 left-0 z-20 flex items-center">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${selected.name} ${selected.dial}`}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "ml-1.5 flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm text-slate-100 transition-colors cursor-pointer",
          "hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30",
          open && "bg-white/10"
        )}
      >
        <CountryFlag iso={selected.iso} className="h-3.5 w-5" />
        <span className="font-mono text-xs tabular-nums">{selected.dial}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-slate-400 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <span className="ml-1 h-5 w-px bg-white/15" aria-hidden="true" />

      {open && (
        <div
          className="absolute left-0 top-[calc(100%+6px)] w-[min(18rem,calc(100vw-3rem))] overflow-hidden rounded-xl border border-white/10 bg-slate-900/95 shadow-2xl shadow-black/50 backdrop-blur-xl animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-150"
        >
          <div className="relative border-b border-white/10 p-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search country or code"
              aria-label="Search country"
              aria-controls="phone-country-list"
              aria-activedescendant={
                filtered[activeIndex] ? `phone-country-${filtered[activeIndex].iso}` : undefined
              }
              className="h-9 w-full rounded-lg bg-white/5 pl-8 pr-3 text-sm text-white placeholder:text-slate-500 outline-none ring-1 ring-white/10 focus:ring-white/25"
            />
          </div>

          <ul
            ref={listRef}
            id="phone-country-list"
            role="listbox"
            aria-label="Countries"
            className="max-h-64 overflow-y-auto overscroll-contain p-1 [scrollbar-width:thin]"
          >
            {filtered.length === 0 && (
              <li className="px-3 py-6 text-center text-xs text-slate-500">
                No country found
              </li>
            )}
            {filtered.map((c, i) => {
              const isSelected = c.iso === value;
              const isActive = i === activeIndex;
              return (
                <li
                  key={c.iso}
                  id={`phone-country-${c.iso}`}
                  data-index={i}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(c.iso)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors",
                    isActive ? "bg-white/10 text-white" : "text-slate-300"
                  )}
                >
                  <CountryFlag iso={c.iso} className="h-4 w-6 shrink-0" />
                  <span className="flex-1 truncate">{c.name}</span>
                  <span className="font-mono text-xs tabular-nums text-slate-500">
                    {c.dial}
                  </span>
                  <Check
                    className={cn(
                      "h-4 w-4 shrink-0 text-emerald-400",
                      isSelected ? "opacity-100" : "opacity-0"
                    )}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

const SUBDOMAIN_CHECK_DELAY = 600; // ms after the user stops typing

const buildStoreUrls = (subdomain) => {
  const sub = cleanSubdomain(subdomain);
  return {
    store: `https://${sub}.${ROOT_DOMAIN}`,
    admin: `https://${sub}.${ROOT_DOMAIN}/admin/login`,
  };
};

let googleIdentityPromise;

function loadGoogleIdentity() {
  if (window.google?.accounts?.id) {
    return Promise.resolve(window.google.accounts.id);
  }
  if (googleIdentityPromise) return googleIdentityPromise;

  googleIdentityPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client?hl=en";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      const googleIdentity = window.google?.accounts?.id;
      if (googleIdentity) resolve(googleIdentity);
      else reject(new Error("Google Identity Services did not initialize"));
    };
    script.onerror = () =>
      reject(new Error("Could not load Google Identity Services"));
    document.head.appendChild(script);
  }).catch((error) => {
    googleIdentityPromise = null;
    throw error;
  });

  return googleIdentityPromise;
}

function CopyRow({ label, url, icon: Icon }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Could not copy, please copy it manually");
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-left">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="min-w-0 flex-1 truncate font-mono text-sm text-indigo-300 hover:text-indigo-200 hover:underline"
          title={url}
        >
          {url.replace(/^https:\/\//, "")}
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy ${label}`}
          className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <Copy className="h-4 w-4" />
        </button>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${label}`}
          className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const hasToken = Boolean(localStorage.getItem("token"));

  const [signupForm, setSignupForm] = useState(emptySignupForm);
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGoogleReady, setIsGoogleReady] = useState(false);
  // Visible result of the Google flow: { type: "error" | "info" | "success", text }
  const [googleStatus, setGoogleStatus] = useState(null);
  // Keep the credential briefly if the user still needs to complete store details.
  const [savedGoogleToken, setSavedGoogleToken] = useState(null);
  const googleButtonRef = useRef(null);

  // "form" -> "verify" -> "done"
  const [step, setStep] = useState("form");
  const [verifyEmail, setVerifyEmail] = useState("");
  const [verifyCode, setVerifyCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [registeredTenant, setRegisteredTenant] = useState(null);

  const formRef = useRef(signupForm);
  formRef.current = signupForm;

  // Country for the phone number; the API gets "+20" + number without the leading 0
  const [phoneCountry, setPhoneCountry] = useState(DEFAULT_PHONE_COUNTRY);
  const phoneCountryRef = useRef(phoneCountry);
  phoneCountryRef.current = phoneCountry;
  const selectedPhoneCountry = findPhoneCountry(phoneCountry);

  // ===== Subdomain: auto from Store Name + live availability check =====
  // true once the user types in the Subdomain field themselves
  const [subdomainEdited, setSubdomainEdited] = useState(false);
  // status: idle | checking | available | taken | error
  const [subdomainCheck, setSubdomainCheck] = useState({ status: "idle" });
  const subdomainCheckRef = useRef(subdomainCheck);
  subdomainCheckRef.current = subdomainCheck;

  const handleStoreNameChange = (value) => {
    setSignupForm((f) => ({
      ...f,
      name: value,
      // keep following the store name until the user edits the subdomain
      subdomain: subdomainEdited ? f.subdomain : toSubdomain(value),
    }));
  };

  const handleSubdomainChange = (value) => {
    const next = value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    // clearing the field hands control back to the store name
    setSubdomainEdited(next.length > 0);
    setSignupForm((f) => ({ ...f, subdomain: next }));
  };

  const applySuggestedSubdomain = (suggested) => {
    setSubdomainEdited(true);
    setSignupForm((f) => ({ ...f, subdomain: suggested }));
  };

  useEffect(() => {
    const subdomain = signupForm.subdomain.replace(/^-+|-+$/g, "");
    if (subdomain.length < 2) {
      setSubdomainCheck({ status: "idle" });
      return;
    }

    let cancelled = false;
    setSubdomainCheck({ status: "checking", subdomain });

    const timer = setTimeout(async () => {
      try {
        const { data } = await api.post(
          "/auth/check-subdomain",
          { subdomain },
          { _skipAuthRedirect: true }
        );
        if (cancelled) return;
        const result = data?.data || {};
        setSubdomainCheck({
          status: result.can_make ? "available" : "taken",
          subdomain,
          suggested: result.suggested_subdomain || null,
        });
      } catch (error) {
        if (cancelled) return;
        const result = error?.response?.data?.data || {};
        setSubdomainCheck({
          status: result.can_make === false ? "taken" : "error",
          subdomain,
          suggested: result.suggested_subdomain || null,
          message: extractApiError(error, "Could not check this subdomain"),
        });
      }
    }, SUBDOMAIN_CHECK_DELAY);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [signupForm.subdomain]);

  const isSubdomainBlocked = () => {
    const { status } = subdomainCheckRef.current;
    if (status === "taken") {
      toast.error("This subdomain is taken. Pick the suggested one or change it.");
      return true;
    }
    if (status === "checking") {
      toast.info("Still checking the subdomain, try again in a second.");
      return true;
    }
    return false;
  };

  const finishSignup = useCallback((payload, fallbackSubdomain) => {
    const subdomain = cleanSubdomain(payload?.subdomain || fallbackSubdomain);
    setRegisteredTenant({ ...payload, subdomain, urls: buildStoreUrls(subdomain) });
    setStep("done");
    setSignupForm(emptySignupForm);
    setVerifyCode("");
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    if (isSubdomainBlocked()) return;
    setIsSigningUp(true);
    try {
      const payload = {
        ...signupForm,
        phone: toFullPhone(signupForm.phone, phoneCountry),
      };
      const { data } = await api.post("/auth/signup", payload, {
        _skipAuthRedirect: true,
      });
      toast.success(
        data?.data?.message || "We sent a verification code to your email"
      );
      setVerifyEmail(data?.data?.email || signupForm.email);
      setStep("verify");
    } catch (error) {
      toast.error(extractApiError(error, "Failed to register store"));
    } finally {
      setIsSigningUp(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setIsVerifying(true);
    try {
      const { data } = await api.post(
        "/auth/verify",
        { email: verifyEmail, code: verifyCode.trim() },
        { _skipAuthRedirect: true }
      );
      toast.success(data?.data?.message || "Email verified successfully");
      finishSignup(data?.data, formRef.current.subdomain);
    } catch (error) {
      toast.error(extractApiError(error, "Invalid or expired code"));
    } finally {
      setIsVerifying(false);
    }
  };

  // Step 2: send the Google id_token to the backend
  const submitGoogleSignup = useCallback(
    async (idToken, { name, phone, subdomain }) => {
      console.info("[google signup] POST /auth/signup/google", {
        name,
        phone,
        subdomain,
      });
      setIsGoogleLoading(true);
      setGoogleStatus({
        type: "info",
        text: "Creating your store with Google...",
      });
      try {
        const { data } = await api.post(
          "/auth/signup/google",
          { id_token: idToken, subdomain, phone, name },
          { _skipAuthRedirect: true }
        );
        if (data?.success === false) {
          throw new Error(
            data?.error?.message || data?.message || "Google sign up failed"
          );
        }
        const result = data?.data || {};
        if (result.token || result.subdomain) {
          toast.success(result.message || "Store created successfully");
          setGoogleStatus(null);
          finishSignup(result, subdomain);
        } else {
          toast.success(
            result.message || "We sent a verification code to your email"
          );
          setGoogleStatus(null);
          setVerifyEmail(
            result.email || result.admin?.email || result.user?.email || ""
          );
          setStep("verify");
        }
      } catch (error) {
        const message = extractApiError(error, "Google sign up failed");
        console.error("[google signup]", error);
        toast.error(message);
        setGoogleStatus({ type: "error", text: message });
      } finally {
        setIsGoogleLoading(false);
      }
    },
    [finishSignup]
  );

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;

    let isMounted = true;
    const buttonElement = googleButtonRef.current;
    loadGoogleIdentity()
      .then((googleIdentity) => {
        if (!isMounted || !buttonElement) return;

        googleIdentity.initialize({
          client_id: GOOGLE_CLIENT_ID,
          ux_mode: "popup",
          callback: (response) => {
            if (!response.credential) {
              const text = "Google did not return an ID token. Please try again.";
              toast.error(text);
              setGoogleStatus({ type: "error", text });
              return;
            }

            const { name, phone, subdomain } = formRef.current;
            if (
              !name.trim() ||
              !phone.trim() ||
              !subdomain.trim() ||
              subdomainCheckRef.current.status === "taken"
            ) {
              setSavedGoogleToken(response.credential);
              const text =
                "Google account connected. Complete Store Name, Phone and Subdomain, then finish signup.";
              setGoogleStatus({ type: "info", text });
              document.getElementById("signup")?.scrollIntoView({
                behavior: "smooth",
              });
              return;
            }

            setGoogleStatus(null);
            submitGoogleSignup(response.credential, {
              name: name.trim(),
              phone: toFullPhone(phone, phoneCountryRef.current),
              subdomain: subdomain.trim(),
            });
          },
        });
        googleIdentity.renderButton(buttonElement, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "signup_with",
          shape: "rectangular",
          logo_alignment: "left",
          locale: "en",
          width: Math.min(400, buttonElement.clientWidth || 400),
        });
        setIsGoogleReady(true);
      })
      .catch((error) => {
        if (!isMounted) return;
        console.error("[google signup] Google Identity Services failed", error);
        const text = "Could not load Google sign up. Please try again later.";
        setGoogleStatus({ type: "error", text });
      });

    return () => {
      isMounted = false;
      buttonElement?.replaceChildren();
    };
  }, [submitGoogleSignup]);

  const handleFinishGoogleSignup = () => {
    if (isSubdomainBlocked()) return;
    const { name, phone, subdomain } = formRef.current;
    if (!name.trim() || !phone.trim() || !subdomain.trim()) {
      const text = "Complete Store Name, Phone and Subdomain before continuing.";
      toast.error(text);
      setGoogleStatus({ type: "error", text });
      return;
    }
    const token = savedGoogleToken;
    setSavedGoogleToken(null);
    setGoogleStatus(null);
    submitGoogleSignup(token, {
      name: name.trim(),
      phone: toFullPhone(phone, phoneCountryRef.current),
      subdomain: subdomain.trim(),
    });
  };

  const { data: packagesData, isLoading: isLoadingPackages } = useQuery({
    queryKey: ["landing-packages"],
    queryFn: async () => {
      const { data } = await api.get("/super_admin/packages", {
        params: { page: 1, limit: 6, lang: "en" },
        _skipAuthRedirect: true,
      });
      return data?.data;
    },
    retry: false,
    enabled: hasToken,
  });

  const { data: usersData, isLoading: isLoadingUsers } = useQuery({
    queryKey: ["landing-users"],
    queryFn: async () => {
      const { data } = await api.get("/super_admin/users", {
        params: { page: 1, limit: 3 },
        _skipAuthRedirect: true,
      });
      return data?.data;
    },
    retry: false,
    enabled: hasToken,
  });

  const { data: ordersData } = useQuery({
    queryKey: ["landing-user-orders"],
    queryFn: async () => {
      const { data } = await api.get("/super_admin/user_orders", {
        params: { page: 1, limit: 1 },
        _skipAuthRedirect: true,
      });
      return data?.data;
    },
    retry: false,
    enabled: hasToken,
  });

  const packages = packagesData?.packages || [];
  const totalPackages = packagesData?.pagination?.total ?? packages.length;
  const users = usersData?.users || [];
  const totalStores = usersData?.pagination?.total ?? users.length;
  const totalOrders = ordersData?.pagination?.total ?? 0;

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-white/20 selection:text-white overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl transition-colors duration-300">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-white/20 to-white/5 border border-white/15 transition-transform duration-300 group-hover:scale-105">
              <Store className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-extrabold tracking-tight">
              WegoStores
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-white transition-colors"
            >
              How It Works
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Packages
            </a>
            <a href="#signup" className="hover:text-white transition-colors">
              Create Store
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="#signup" className="hidden sm:block">
              <Button
                variant="outline"
                className="rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white font-semibold cursor-pointer"
              >
                Sign Up
              </Button>
            </a>

          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 sm:pt-28 sm:pb-32 bg-gradient-to-b from-black via-neutral-950 to-zinc-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[780px] rounded-full bg-white/10 blur-[140px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-zinc-400/10 blur-[110px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Hero Text */}
            <RevealOnScroll className="space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-zinc-300" />
                Multi-Tenant E-Commerce Infrastructure
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                Build & Scale Your{" "}
                <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                  Online Store Empire
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Launch isolated merchant storefronts with custom subdomains,
                automated subscription tiers, wallet top-ups, and seamless Paymob
                payments — all managed from one central platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a href="#signup">
                  <Button
                    size="lg"
                    className="h-12 px-7 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold shadow-xl shadow-white/10 transition-all duration-300 hover:-translate-y-0.5 gap-2 cursor-pointer"
                  >
                    Create Your Store
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#pricing">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-7 rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white font-semibold transition-all duration-300 cursor-pointer"
                  >
                    Explore Packages
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Instant Subdomains
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Paymob Ready
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Live API Sync
                </span>
              </div>
            </RevealOnScroll>

            {/* Live API Dashboard Preview Card */}
            <RevealOnScroll delay={150}>
              <div className="animate-float-slow rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900/95 via-zinc-900/95 to-slate-950 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    super.wegostores.com
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span>Active Stores</span>
                      <Store className="h-4 w-4 text-indigo-400" />
                    </div>
                    <div className="text-2xl font-extrabold">
                      {isLoadingUsers ? (
                        <Skeleton className="h-7 w-16 bg-white/10" />
                      ) : hasToken ? (
                        totalStores
                      ) : (
                        "—"
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-400">
                      <TrendingUp className="h-3 w-3" />
                      {hasToken ? "Live from API" : "Sign in to sync"}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span>Package Orders</span>
                      <Layers className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="text-2xl font-extrabold">
                      {hasToken ? totalOrders : "—"}
                    </div>
                    <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-400">
                      <TrendingUp className="h-3 w-3" />
                      {hasToken ? `${totalPackages} active plans` : "API connected"}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {isLoadingUsers ? (
                    [1, 2, 3].map((n) => (
                      <Skeleton
                        key={n}
                        className="h-14 w-full rounded-xl bg-white/5"
                      />
                    ))
                  ) : users.length > 0 ? (
                    users.map((store) => (
                      <div
                        key={store.id}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm transition-all hover:bg-white/[0.07]"
                      >
                        <div>
                          <div className="font-semibold">{store.name}</div>
                          <div className="text-xs text-slate-400">
                            {store.package_name || store.subdomain}
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                          {store.subdomain}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-6 text-center text-xs text-slate-400">
                      {hasToken
                        ? "No stores found yet."
                        : "Sign in as Super Admin to view live tenant stores."}
                    </div>
                  )}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 border-t border-white/10 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
              Platform Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Everything you need to run multi-store commerce
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Built for speed, tenant isolation, and effortless subscription management.
            </p>
          </RevealOnScroll>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <RevealOnScroll key={feat.title} delay={idx * 70}>
                  <div className="group h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-2xl hover:shadow-indigo-500/10">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-slate-800 to-black border border-white/15 text-white transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{feat.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="py-24 border-t border-white/10 bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Simple Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Launch in three simple steps
            </h2>
          </RevealOnScroll>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((item, idx) => (
              <RevealOnScroll key={item.step} delay={idx * 100}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1">
                  <span className="text-4xl font-black text-white/15 font-mono">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Live Packages Section from API */}
      <section id="pricing" className="py-24 border-t border-white/10 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
              Subscription Packages
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              Live plans from WegoStores
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Start small and upgrade your monthly order capacity anytime.
            </p>
          </RevealOnScroll>

          {isLoadingPackages ? (
            <div className="grid gap-8 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <Skeleton key={n} className="h-80 rounded-3xl bg-white/5" />
              ))}
            </div>
          ) : packages.length > 0 ? (
            <div className="grid gap-8 lg:grid-cols-3">
              {packages.map((pkg, idx) => {
                const isPopular = idx === 1;
                const ordersLabel =
                  pkg.orders_to === null || pkg.orders_to === undefined
                    ? `From ${pkg.orders_from} to Unlimited orders`
                    : `${pkg.orders_from} - ${pkg.orders_to} orders / mo`;

                return (
                  <RevealOnScroll key={pkg.id} delay={idx * 90}>
                    <div
                      className={`relative h-full flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                        isPopular
                          ? "border-2 border-zinc-400/60 bg-gradient-to-b from-zinc-900 to-neutral-950 shadow-2xl shadow-white/10"
                          : "border border-white/10 bg-white/[0.03] hover:border-white/25"
                      }`}
                    >
                      {isPopular && (
                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-slate-950 shadow">
                          Most Popular
                        </span>
                      )}

                      <div>
                        <h3 className="text-xl font-bold">{pkg.name}</h3>
                        <p className="mt-1 text-xs text-slate-400">
                          {ordersLabel}
                        </p>
                        <div className="mt-6 flex items-baseline gap-1">
                          <span className="text-4xl font-black">
                            {pkg.price}
                          </span>
                          <span className="text-sm text-slate-400">
                            EGP / mo
                          </span>
                        </div>

                        <ul className="mt-8 space-y-3 text-sm text-slate-300">
                          <li className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                            <span>{ordersLabel}</span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                            <span>Isolated tenant schema & subdomain</span>
                          </li>
                          <li className="flex items-center gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                            <span>Paymob & wallet top-up support</span>
                          </li>
                        </ul>
                      </div>

                      <Link
                        to={hasToken ? "/packages" : "/login"}
                        className="mt-8 block"
                      >
                        <Button
                          className={`w-full h-11 rounded-xl font-semibold transition-all cursor-pointer ${
                            isPopular
                              ? "bg-white text-slate-950 hover:bg-slate-200"
                              : "bg-white/10 text-white hover:bg-white/20"
                          }`}
                        >
                          {hasToken ? "Manage Package" : "Get Started"}
                        </Button>
                      </Link>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          ) : (
            <RevealOnScroll>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center max-w-xl mx-auto space-y-4">
                <p className="text-sm text-slate-300">
                  {hasToken
                    ? "No packages created yet. Add your first package from the Super Admin dashboard."
                    : "Packages are loaded directly from the Super Admin API. Sign in to view and manage live packages."}
                </p>
                <Link to={hasToken ? "/packages/add" : "/login"}>
                  <Button className="rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-semibold cursor-pointer">
                    {hasToken ? "Create Package" : "Sign In to Sync Packages"}
                  </Button>
                </Link>
              </div>
            </RevealOnScroll>
          )}
        </div>
      </section>

      {/* Tenant Sign Up Section */}
      <section
        id="signup"
        className="py-24 border-t border-white/10 bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <RevealOnScroll className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                Launch Your Store
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                Register your store in seconds
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Get your dedicated subdomain, isolated database schema, and
                admin credentials immediately after signing up.
              </p>

              <div className="space-y-3 pt-2 text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Instant tenant database provisioning</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Automatic starter package & subscription dates</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Full admin panel & Paymob integration ready</span>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={120}>
              <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-slate-900/95 to-zinc-950/95 p-6 sm:p-8 shadow-2xl">
                {step === "done" && registeredTenant ? (
                  <div className="space-y-5 text-center py-4 animate-in fade-in zoom-in-95 duration-500">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Your store is live!</h3>
                      <p className="text-sm text-slate-400 mt-1">
                        {registeredTenant.message ||
                          "Email verified and store activated successfully."}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <CopyRow
                        label="Admin panel"
                        url={registeredTenant.urls.admin}
                        icon={LayoutDashboard}
                      />
                      <CopyRow
                        label="Your store"
                        url={registeredTenant.urls.store}
                        icon={Store}
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <a href={registeredTenant.urls.admin} target="_blank" rel="noreferrer">
                        <Button className="w-full h-11 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold gap-2 cursor-pointer">
                          Open Admin
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </a>
                      <a href={registeredTenant.urls.store} target="_blank" rel="noreferrer">
                        <Button
                          variant="outline"
                          className="w-full h-11 rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white gap-2 cursor-pointer"
                        >
                          Visit Store
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setRegisteredTenant(null);
                        setStep("form");
                      }}
                      className="text-xs text-slate-400 hover:text-white underline-offset-4 hover:underline cursor-pointer"
                    >
                      Register another store
                    </button>
                  </div>
                ) : step === "verify" ? (
                  <form onSubmit={handleVerify} className="space-y-5 animate-in fade-in duration-300">
                    <div className="text-center space-y-2">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        <KeyRound className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold">Check your email</h3>
                      <p className="text-sm text-slate-400">
                        Enter the 6-digit code we sent to{" "}
                        <span className="font-medium text-white break-all">
                          {verifyEmail || "your email"}
                        </span>
                      </p>
                    </div>

                    {!verifyEmail && (
                      <div className="space-y-1.5">
                        <Label htmlFor="verify-email" className="text-slate-200">
                          Email
                        </Label>
                        <Input
                          id="verify-email"
                          type="email"
                          value={verifyEmail}
                          onChange={(e) => setVerifyEmail(e.target.value)}
                          className="h-11 rounded-xl bg-white/5 border-white/15 text-white"
                          required
                        />
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <Label htmlFor="verify-code" className="text-slate-200">
                        Verification code
                      </Label>
                      <Input
                        id="verify-code"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="123456"
                        value={verifyCode}
                        onChange={(e) =>
                          setVerifyCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        className="h-12 rounded-xl bg-white/5 border-white/15 text-center font-mono text-xl tracking-[0.5em] text-white placeholder:text-slate-600 placeholder:tracking-[0.5em]"
                        autoFocus
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isVerifying || verifyCode.length < 6}
                      className="w-full h-11 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold gap-2 cursor-pointer"
                    >
                      {isVerifying ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          Verify & Activate Store
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        setVerifyCode("");
                        setStep("form");
                      }}
                      className="mx-auto flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back to sign up
                    </button>
                  </form>
                ) : (
                  <div className="space-y-5">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="signup-name" className="text-slate-200">
                          Store Name
                        </Label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <Input
                            id="signup-name"
                            placeholder="Ahmed Store"
                            className="h-11 pl-10 rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500"
                            autoComplete="organization"
                            value={signupForm.name}
                            onChange={(e) => handleStoreNameChange(e.target.value)}
                            required
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label
                            htmlFor="signup-email"
                            className="text-slate-200"
                          >
                            Email
                          </Label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <Input
                              id="signup-email"
                              type="email"
                              placeholder="ahmed@example.com"
                              className="h-11 pl-10 rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500"
                              value={signupForm.email}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  email: e.target.value,
                                }))
                              }
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <Label
                            htmlFor="signup-phone"
                            className="text-slate-200"
                          >
                            Phone
                          </Label>
                          <div className="relative">
                            <CountryCodePicker
                              value={phoneCountry}
                              onChange={setPhoneCountry}
                            />
                            <Input
                              id="signup-phone"
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel-national"
                              placeholder={selectedPhoneCountry.example}
                              className="h-11 pl-[6.5rem] rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500"
                              value={signupForm.phone}
                              onChange={(e) =>
                                setSignupForm((f) => ({
                                  ...f,
                                  // digits only (spaces/dashes removed)
                                  phone: e.target.value.replace(/[^\d]/g, "").slice(0, 15),
                                }))
                              }
                              required
                            />
                          </div>
                          {signupForm.phone && (
                            <p className="text-[11px] text-slate-500 font-mono">
                              {toFullPhone(signupForm.phone, phoneCountry)}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="signup-subdomain"
                          className="text-slate-200"
                        >
                          Subdomain
                        </Label>
                        <div className="relative flex items-center">
                          <Globe className="absolute left-3.5 h-4 w-4 text-slate-400" />
                          <Input
                            id="signup-subdomain"
                            placeholder="ahmed"
                            autoComplete="off"
                            spellCheck={false}
                            aria-invalid={subdomainCheck.status === "taken"}
                            aria-describedby="signup-subdomain-status"
                            className={cn(
                              "h-11 pl-10 pr-36 rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500",
                              subdomainCheck.status === "available" &&
                                "border-emerald-500/60 focus-visible:ring-emerald-500/40",
                              subdomainCheck.status === "taken" &&
                                "border-red-500/60 focus-visible:ring-red-500/40"
                            )}
                            value={signupForm.subdomain}
                            onChange={(e) => handleSubdomainChange(e.target.value)}
                            required
                          />
                          <span className="absolute right-3.5 text-xs text-slate-400 font-mono">
                            .wegostores.com
                          </span>
                        </div>

                        <div
                          id="signup-subdomain-status"
                          aria-live="polite"
                          className="min-h-5 text-xs"
                        >
                          {subdomainCheck.status === "checking" && (
                            <span className="flex items-center gap-1.5 text-slate-400">
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              Checking availability...
                            </span>
                          )}
                          {subdomainCheck.status === "available" && (
                            <span className="flex items-center gap-1.5 text-emerald-400">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {subdomainCheck.subdomain}.wegostores.com is available
                            </span>
                          )}
                          {subdomainCheck.status === "taken" && (
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-red-300">
                              <span className="flex items-center gap-1.5">
                                <XCircle className="h-3.5 w-3.5" />
                                {subdomainCheck.subdomain} is taken.
                              </span>
                              {subdomainCheck.suggested && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    applySuggestedSubdomain(subdomainCheck.suggested)
                                  }
                                  className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-emerald-300 transition-colors hover:bg-emerald-500/20 cursor-pointer"
                                >
                                  Use {subdomainCheck.suggested}
                                </button>
                              )}
                            </div>
                          )}
                          {subdomainCheck.status === "error" && (
                            <span className="flex items-center gap-1.5 text-amber-300">
                              <XCircle className="h-3.5 w-3.5" />
                              {subdomainCheck.message}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="signup-password"
                          className="text-slate-200"
                        >
                          Password
                        </Label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <Input
                            id="signup-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Min 6 characters"
                            className="h-11 pl-10 pr-11 rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500"
                            value={signupForm.password}
                            onChange={(e) =>
                              setSignupForm((f) => ({
                                ...f,
                                password: e.target.value,
                              }))
                            }
                            minLength={6}
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-white transition-colors cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={isSigningUp}
                        className="w-full h-11 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer gap-2 mt-2"
                      >
                        {isSigningUp ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Creating Store...
                          </>
                        ) : (
                          <>
                            Create Store Now
                            <ArrowRight className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                    {googleStatus && (
                      <div
                        role={googleStatus.type === "error" ? "alert" : "status"}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-sm",
                          googleStatus.type === "error"
                            ? "border-red-500/40 bg-red-500/10 text-red-200"
                            : "border-sky-500/40 bg-sky-500/10 text-sky-100"
                        )}
                      >
                        {googleStatus.text}
                      </div>
                    )}
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="h-px flex-1 bg-white/10" />
                      or
                      <span className="h-px flex-1 bg-white/10" />
                    </div>
                    <div className="space-y-2">
                      {!GOOGLE_CLIENT_ID && (
                        <div
                          role="alert"
                          className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                        >
                          Google sign up is not configured. Set
                          VITE_GOOGLE_CLIENT_ID and authorize this site origin.
                        </div>
                      )}
                      <div
                        ref={googleButtonRef}
                        aria-label="Sign up with Google"
                        className={cn(
                          "flex min-h-11 w-full justify-center",
                          isGoogleLoading && "pointer-events-none opacity-60"
                        )}
                      />
                      {GOOGLE_CLIENT_ID && !isGoogleReady && (
                        <p className="text-center text-xs text-slate-400">
                          Loading Google sign up...
                        </p>
                      )}
                      {isGoogleLoading && (
                        <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-300">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Creating your store with Google...
                        </p>
                      )}
                      {savedGoogleToken && (
                        <Button
                          type="button"
                          onClick={handleFinishGoogleSignup}
                          disabled={isGoogleLoading}
                          className="w-full h-11 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-semibold"
                        >
                          Finish sign up with Google
                        </Button>
                      )}
                      {/* <p className="text-center text-xs text-slate-500">
                        Fill in Store Name, Phone and Subdomain first. No password needed.
                      </p> */}
                    </div>
                  </div>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 border-t border-white/10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-r from-slate-900 via-zinc-900 to-slate-900 p-8 sm:p-12 text-center shadow-2xl">
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Ready to manage your stores?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
                Access the WegoStores Super Admin portal to manage packages,
                tenants, wallet orders, and Paymob settings.
              </p>
              <div className="mt-7">
                <Link to={hasToken ? "/admin" : "/login"}>
                  <Button
                    size="lg"
                    className="h-12 px-8 rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-bold shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer gap-2"
                  >
                    Open Super Admin
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} WegoStores. All rights reserved.
          </span>
          <Link
            to={hasToken ? "/admin" : "/login"}
            className="text-slate-400 hover:text-white transition-colors"
          >
            {hasToken ? "Super Admin Dashboard" : "Super Admin Login"}
          </Link>
        </div>
      </footer>
    </div>
  );
}