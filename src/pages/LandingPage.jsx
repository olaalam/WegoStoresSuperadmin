import { useEffect, useRef, useState } from "react";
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
  Phone,
  Lock,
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

export default function LandingPage() {
  const hasToken = Boolean(localStorage.getItem("token"));

  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    subdomain: "",
    phone: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [registeredTenant, setRegisteredTenant] = useState(null);

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsSigningUp(true);
    try {
      const { data } = await api.post("/auth/signup", signupForm, {
        _skipAuthRedirect: true,
      });
      toast.success(data?.data?.message || "Tenant registered successfully");
      setRegisteredTenant(data?.data || null);
      setSignupForm({
        name: "",
        email: "",
        subdomain: "",
        phone: "",
        password: "",
      });
    } catch (error) {
      toast.error(extractApiError(error, "Failed to register store"));
    } finally {
      setIsSigningUp(false);
    }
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
            <Link to={hasToken ? "/admin" : "/login"}>
              <Button className="rounded-xl bg-white text-slate-950 hover:bg-slate-200 font-semibold shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer gap-1.5">
                {hasToken ? "Dashboard" : "Super Admin"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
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
                {registeredTenant ? (
                  <div className="space-y-5 text-center py-4 animate-in fade-in zoom-in-95 duration-500">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">
                        {registeredTenant.message || "Store Registered!"}
                      </h3>
                      <p className="text-sm text-slate-400 mt-1">
                        Your store environment is ready.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Store Name:</span>
                        <span className="font-semibold text-white">
                          {registeredTenant.user?.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Subdomain:</span>
                        <span className="font-mono text-indigo-300">
                          {registeredTenant.subdomain}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Orders Quota:</span>
                        <span className="font-semibold text-white">
                          {registeredTenant.user?.orders_from ?? 0} -{" "}
                          {registeredTenant.user?.orders_to ?? "Unlimited"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Valid Until:</span>
                        <span className="font-semibold text-emerald-400">
                          {registeredTenant.user?.end_date}
                        </span>
                      </div>
                    </div>

                    <Button
                      onClick={() => setRegisteredTenant(null)}
                      variant="outline"
                      className="w-full h-11 rounded-xl border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      Register Another Store
                    </Button>
                  </div>
                ) : (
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
                          value={signupForm.name}
                          onChange={(e) =>
                            setSignupForm((f) => ({
                              ...f,
                              name: e.target.value,
                            }))
                          }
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
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <Input
                            id="signup-phone"
                            placeholder="01012345678"
                            className="h-11 pl-10 rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500"
                            value={signupForm.phone}
                            onChange={(e) =>
                              setSignupForm((f) => ({
                                ...f,
                                phone: e.target.value,
                              }))
                            }
                            required
                          />
                        </div>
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
                          className="h-11 pl-10 pr-36 rounded-xl bg-white/5 border-white/15 text-white placeholder:text-slate-500"
                          value={signupForm.subdomain}
                          onChange={(e) =>
                            setSignupForm((f) => ({
                              ...f,
                              subdomain: e.target.value
                                .toLowerCase()
                                .replace(/[^a-z0-9-]/g, ""),
                            }))
                          }
                          required
                        />
                        <span className="absolute right-3.5 text-xs text-slate-400 font-mono">
                          .wegostores.com
                        </span>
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
