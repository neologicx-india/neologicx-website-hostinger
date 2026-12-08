"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Clock,
  Users,
  Wallet,
  MessageSquare,
  Receipt,
  Landmark,
  BarChart3,
  Building2,
  ArrowRight,
  Layers,
  ShieldCheck,
  Briefcase,
  Cpu,
  Code2,
  TrendingUp,
  CheckCircle2,
  BadgeCheck,
  UserCheck,
} from "lucide-react";
import PageHero from "@/components/page-hero";

const neospaceMetadata = [
  { label: "Category", value: "Project Management Software", icon: Briefcase },
  { label: "Product Type", value: "Project Operations Platform", icon: Cpu },
];

const adminFeatures = [
  {
    title: "Central Dashboard",
    description:
      "Provides an overview of active projects, open tasks, overdue work, pending reviews, and approvals.",
    icon: LayoutDashboard,
  },
  {
    title: "Project Management",
    description:
      "Supports project tracking, task assignments, deadlines, and work reviews.",
    icon: FolderKanban,
  },
  {
    title: "Task Management",
    description:
      "Enables admins to assign and monitor tasks and review completed work submissions.",
    icon: CheckSquare,
  },
  {
    title: "Time Tracking & Reports",
    description:
      "Maintains recorded work hours, approved time entries, and project activity records.",
    icon: Clock,
  },
  {
    title: "People & Attendance",
    description:
      "Supports employee records, attendance management, and review of leave and correction requests.",
    icon: Users,
  },
  {
    title: "Payroll Management",
    description:
      "Supports monthly payroll preparation, authorised approvals, payment records, and payslip generation.",
    icon: Wallet,
  },
  {
    title: "Team Communication",
    description:
      "Supports private, group, and project-based chats, file sharing, and email communication.",
    icon: MessageSquare,
  },
  {
    title: "Invoices & Expense Management",
    description:
      "Manages invoice creation, partial payments, outstanding balances, expense records, bill attachments, and approval workflows.",
    icon: Receipt,
  },
  {
    title: "Bank Statements",
    description:
      "Supports bank transaction review and matching of eligible payments while retaining supporting records.",
    icon: Landmark,
  },
  {
    title: "Management Reports",
    description:
      "Provides visibility into project activity, work hours, attendance, payroll, and financial records.",
    icon: BarChart3,
  },
];

const userFeatures = [
  {
    title: "Task Management",
    description:
      "Enables users to manage their assigned work and submit completed tasks for review.",
    icon: CheckSquare,
  },
  {
    title: "People & Attendance",
    description:
      "Supports attendance checks, leave requests, and attendance correction requests.",
    icon: Users,
  },
  {
    title: "Team Communication",
    description:
      "Supports private, group, and project-based chats, file sharing, and email communication.",
    icon: MessageSquare,
  },
];

const comparisonTiers = [
  {
    badge: "User Panel",
    title: "Employee Workspace",
    subtitle:
      "Everyday task execution, attendance, and team communication for staff.",
    moduleCount: "3 Daily Workflows",
    featured: false,
    accent: "emerald",
    ctaLabel: "Explore User Workflows",
    features: [
      {
        title: "Task Management",
        detail: "Manage assigned work and submit completed tasks for review.",
      },
      {
        title: "People & Attendance",
        detail: "Attendance checks, leave requests, and correction requests.",
      },
      {
        title: "Team Communication",
        detail:
          "Private, group, and project-based chats, file sharing, and email.",
      },
    ],
  },
  {
    badge: "Admin Panel • Operations",
    title: "Project & Team Control",
    subtitle:
      "Central oversight across active projects, tasks, hours, people, and chats.",
    moduleCount: "6 Operational Modules",
    featured: true,
    accent: "primary",
    ctaLabel: "Explore Admin Controls",
    features: [
      {
        title: "Central Dashboard",
        detail:
          "Active projects, open tasks, overdue work, pending reviews & approvals.",
      },
      {
        title: "Project Management",
        detail: "Project tracking, task assignments, deadlines, and reviews.",
      },
      {
        title: "Task Management",
        detail: "Assign and monitor tasks and review submitted work.",
      },
      {
        title: "Time Tracking & Reports",
        detail: "Recorded work hours, approved entries, and activity records.",
      },
      {
        title: "People & Attendance",
        detail:
          "Employee records, attendance management & leave/correction reviews.",
      },
      {
        title: "Team Communication",
        detail:
          "Private, group, and project-based chats, file sharing, and email.",
      },
    ],
  },
  {
    badge: "Admin Panel • Finance",
    title: "Finance & Management",
    subtitle:
      "Structured payroll, invoicing, expenses, bank review, and leadership reports.",
    moduleCount: "4 Finance & Reporting Modules",
    featured: false,
    accent: "indigo",
    ctaLabel: "Discuss Your Requirements",
    features: [
      {
        title: "Payroll Management",
        detail:
          "Monthly payroll prep, authorised approvals, payment records & payslips.",
      },
      {
        title: "Invoices & Expense Management",
        detail:
          "Invoices, partial payments, balances, expenses, bills & approvals.",
      },
      {
        title: "Bank Statements",
        detail:
          "Bank transaction review and matching eligible payments with records.",
      },
      {
        title: "Management Reports",
        detail:
          "Visibility into projects, work hours, attendance, payroll & finance.",
      },
    ],
  },
];

const operationalHighlights = [
  "Organise daily work in one place",
  "Manage operational & financial records",
  "Track approvals & team reviews",
  "Maintain visibility across processes",
];

const targetAudiences = [
  {
    tag: "Software Companies",
    description: "Manage projects, development tasks, teams, and work reviews.",
    icon: Code2,
  },
  {
    tag: "Growing Businesses",
    description: "Organise multiple projects and teams.",
    icon: TrendingUp,
  },
  {
    tag: "HR & Operations Teams",
    description: "Manage attendance, leave, and payroll preparation.",
    icon: Users,
  },
  {
    tag: "Finance Teams",
    description: "Track invoices, expenses, and payment records.",
    icon: Receipt,
  },
  {
    tag: "Business Managers",
    description: "Monitor work progress, approvals, and operational reports.",
    icon: BarChart3,
  },
];

export default function NeospaceClient() {
  const [activePanel, setActivePanel] = useState<"all" | "admin" | "user">(
    "all",
  );

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <PageHero
        badge="Project Management Software"
        title={
          <>
            NeoSpace —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-400 drop-shadow-md">
              A Connected Workplace for Project Operations
            </span>
          </>
        }
        description="NeoSpace is a project management platform that brings project management, employee operations, team communication, invoicing, expense tracking, and reporting into one workspace."
        backgroundImage="/images/insights_hero_bg.png"
        actionLinks={[
          {
            label: "Explore NeoSpace for Your Project",
            href: "/contact",
            theme: "primary",
          },
          {
            label: "Discuss Your Requirements",
            href: "/contact",
            theme: "secondary",
          },
          {
            label: "Discuss on WhatsApp",
            href: "https://wa.me/919414138694",
            theme: "secondary",
          },
        ]}
      />

      {/* Project Overview & Platform Profile */}
      <section className="py-20 md:py-24 relative overflow-hidden bg-muted/20 border-b border-border/50">
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Editorial Overview + Unified Metadata Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 flex flex-col"
            >
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-5">
                <Layers className="w-3.5 h-3.5" />
                Project Overview
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-foreground tracking-tight leading-tight mb-6">
                One connected workspace for daily business operations
              </h2>

              <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
                <p className="text-foreground/90 font-medium">
                  NeoSpace is an integrated business management platform that
                  brings project management, employee operations, team
                  communication, invoicing, expense tracking, and reporting into
                  one workspace.
                </p>
                <p>
                  Having used NeoSpace extensively in our own day-to-day
                  operations and real-life trial runs, we have tested its
                  workflows, refined its functionality, and improved the
                  platform based on practical business needs.
                </p>
                <p className="border-l-2 border-primary pl-4 text-foreground font-medium">
                  Explore how NeoSpace can help your business streamline daily
                  operations, improve team coordination, and manage key business
                  activities from one central platform.
                </p>
              </div>

              {/* Unified Metadata Spec Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl bg-card border border-border/60 shadow-sm divide-y sm:divide-y-0 sm:divide-x divide-border/60 overflow-hidden">
                {neospaceMetadata.map((item) => (
                  <div
                    key={item.label}
                    className="p-5 flex items-start gap-3.5 hover:bg-muted/30 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                        {item.label}
                      </span>
                      <span className="block text-sm font-bold text-foreground leading-snug">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Visual Platform Hub Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-border/60 bg-slate-950 shadow-2xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/solution_neospace.png"
                    alt="NeoSpace Connected Workplace Architecture"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-xs font-semibold text-blue-200">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Built &amp; Used Internally by Neologicx
                  </div>
                </div>

                <div className="p-6 bg-slate-950/95 border-t border-white/10">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-3">
                    Unified Workspace Pillars
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { title: "Projects & Tasks", sub: "Admin & Team" },
                      { title: "People & Payroll", sub: "Attendance & Chat" },
                      { title: "Finance & Bank", sub: "Invoices & Reports" },
                    ].map((pillar) => (
                      <div
                        key={pillar.title}
                        className="rounded-xl bg-white/5 border border-white/10 px-2.5 py-3"
                      >
                        <div className="text-xs font-bold text-white leading-tight">
                          {pillar.title}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-1">
                          {pillar.sub}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features — Admin Panel & User Panel */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-foreground mb-5">
              Key Features — What NeoSpace Offers
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Dedicated panels built around each role—separating management
              control in the Admin Panel from everyday execution in the User
              Panel.
            </p>

            {/* Panel Filter Switcher */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-muted/60 border border-border/60">
              {[
                { id: "all" as const, label: "All Panels" },
                { id: "admin" as const, label: "Admin Panel (10)" },
                { id: "user" as const, label: "User Panel (3)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePanel(tab.id)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
                    activePanel === tab.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            {/* Admin Panel Block */}
            {(activePanel === "all" || activePanel === "admin") && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/[0.04] via-card to-blue-500/[0.03] p-6 sm:p-8 lg:p-10 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-border/60">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-md shadow-primary/20 shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-1">
                        Operations &amp; Management Control
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold font-serif text-foreground">
                        Admin Panel
                      </h3>
                    </div>
                  </div>
                  <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 uppercase tracking-wider">
                    10 Core Modules
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {adminFeatures.map((feature, idx) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.04, 0.2),
                      }}
                      className="bg-background/90 rounded-2xl p-6 border border-border/60 hover:border-primary/40 hover:shadow-lg transition-all duration-300 group flex items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-lg font-bold text-foreground mb-1.5 font-serif">
                          {feature.title}
                        </h4>
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* User Panel Block */}
            {(activePanel === "all" || activePanel === "user") && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.05] via-card to-sky-500/[0.04] p-6 sm:p-8 lg:p-10 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-border/60">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20 shrink-0">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                        Employee &amp; Team Workspace
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold font-serif text-foreground">
                        User Panel
                      </h3>
                    </div>
                  </div>
                  <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/25 uppercase tracking-wider">
                    3 Daily Workflows
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {userFeatures.map((feature, idx) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="bg-background/90 rounded-2xl p-6 border border-border/60 hover:border-emerald-500/40 hover:shadow-lg transition-all duration-300 group flex flex-col"
                    >
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-5 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-2 font-serif">
                        {feature.title}
                      </h4>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* NeoSpace in Action & Mockup Section */}
      <section className="py-24 relative overflow-hidden bg-muted/20 border-y border-border/50">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 -translate-x-1/4 translate-y-1/4" />

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Left Side: Internal Operations Story */}
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                <ShieldCheck className="w-4 h-4" />
                Internal Operations
              </div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-bold font-serif text-foreground mb-6"
              >
                NeoSpace in Action
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed mb-8"
              >
                <p className="text-foreground/90 font-medium">
                  NeoSpace has been an active part of Neologicx&apos;s internal
                  operations for the past year, helping the company manage daily
                  workflows through a centralised business platform. From
                  project and task management to employee operations, team
                  communication, invoicing, and expense tracking, NeoSpace
                  brings key business activities together in one place.
                </p>
                <p>
                  By using NeoSpace in its own operations, Neologicx continues
                  to use the platform to organise work, manage records, track
                  approvals, and maintain better visibility across business
                  processes. This hands-on experience also helps the team
                  understand how the platform supports day-to-day business
                  needs.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {operationalHighlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3 rounded-xl bg-card border border-border/50 px-4 py-3 shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-semibold text-foreground">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side: Generated NeoSpace Dashboard Mockup */}
            <div className="w-full lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative aspect-square lg:aspect-[4/3] w-full rounded-[3rem] overflow-hidden shadow-2xl bg-gradient-to-br from-primary/5 to-transparent border border-border/50"
              >
                <Image
                  src="/images/neospace_dashboard_mockup.png"
                  alt="NeoSpace Business Operations Dashboard showing projects, tasks, invoicing, and team operations"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                  priority
                />
              </motion.div>
            </div>
          </div>

          {/* Highlighted Callout Box: Tested & Refined in Real Business Operations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-14 relative rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-blue-500/10 p-8 md:p-10 shadow-lg overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-lg shadow-primary/25">
                <BadgeCheck className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  Real-World Validation
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-serif text-foreground mb-2">
                  Tested &amp; Refined in Real Business Operations
                </h3>
                <p className="text-base md:text-lg text-foreground/85 leading-relaxed">
                  NeoSpace has undergone extensive trial runs at Neologicx,
                  using real-life business scenarios to test workflows, identify
                  gaps, and continuously improve the platform through practical
                  use.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Who Can Use NeoSpace */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/3" />

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Heading, Context & Scope Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-5">
                <Building2 className="w-3.5 h-3.5" />
                Fit &amp; Scope
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-foreground tracking-tight leading-tight mb-5">
                Who Can Use NeoSpace?
              </h2>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
                NeoSpace is suitable for software companies and businesses
                looking to manage their daily operations through one connected
                platform.
              </p>

              <div className="rounded-2xl bg-card border border-primary/20 p-6 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  Flexible Implementation
                </div>
                <p className="text-sm md:text-base text-foreground/90 leading-relaxed mb-5">
                  NeoSpace can be explored for your business requirements, with
                  configuration and implementation discussed according to your
                  needs.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline group"
                >
                  Discuss Your Requirements
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Structured 5-Item Use-Case List */}
            <div className="lg:col-span-7 space-y-4">
              {targetAudiences.map((audience, idx) => (
                <motion.div
                  key={audience.tag}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="group relative flex items-center gap-5 p-5 sm:p-6 rounded-2xl bg-card border border-border/60 shadow-sm hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <audience.icon className="w-6 h-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-primary mb-1">
                      {audience.tag}
                    </span>
                    <p className="text-base md:text-lg font-semibold text-foreground leading-snug">
                      {audience.description}
                    </p>
                  </div>

                  <span className="hidden sm:inline-flex text-xs font-extrabold text-muted-foreground/40 group-hover:text-primary/60 transition-colors tabular-nums">
                    0{idx + 1}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
