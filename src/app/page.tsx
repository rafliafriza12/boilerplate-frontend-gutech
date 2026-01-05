import Link from "next/link";
import { MainLayout } from "@/components/templates/MainLayout";
import { Button } from "@/components/atoms/Button";
import { Badge } from "@/components/atoms/Badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/molecules/Card";
import { ROUTES } from "@/config/app.config";

/**
 * Home Page
 * Landing page showcasing the boilerplate features
 */

const features = [
  {
    icon: "ri-stack-line",
    title: "Atomic Design",
    description:
      "Components organized into Atoms, Molecules, Organisms, and Templates for maximum reusability.",
  },
  {
    icon: "ri-database-2-line",
    title: "TanStack Query",
    description:
      "Powerful data fetching with caching, background updates, and optimistic mutations.",
  },
  {
    icon: "ri-palette-line",
    title: "Design System",
    description:
      "Consistent design with Tailwind CSS, CVA variants, and Remixicon icons.",
  },
  {
    icon: "ri-shield-check-line",
    title: "Type Safety",
    description:
      "Full TypeScript support with strict typing for better developer experience.",
  },
  {
    icon: "ri-moon-line",
    title: "Dark Mode",
    description: "Built-in dark mode support with system preference detection.",
  },
  {
    icon: "ri-plug-line",
    title: "Modular Architecture",
    description:
      "Clean separation of concerns with hooks, services, providers, and configs.",
  },
];

export default function HomePage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20 dark:from-gray-900 dark:to-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="primary" size="lg" className="mb-4">
              <i className="ri-sparkle-line mr-1" />
              v1.0.0 Released
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl md:text-6xl">
              Gutech <span className="text-blue-600">Boilerplate</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              A modern, modular Next.js boilerplate with Atomic Design, TanStack
              Query, TypeScript, and Tailwind CSS. Build scalable applications
              faster.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href={ROUTES.DASHBOARD}>
                <Button size="lg" leftIcon={<i className="ri-rocket-line" />}>
                  Get Started
                </Button>
              </Link>
              <Link href="https://github.com" target="_blank">
                <Button
                  variant="outline"
                  size="lg"
                  leftIcon={<i className="ri-github-fill" />}
                >
                  View on GitHub
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Everything you need
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
              Built with best practices and modern tools for production-ready
              applications.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                    <i
                      className={`${feature.icon} text-xl text-blue-600 dark:text-blue-400`}
                    />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Tech Stack
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
              Built with modern technologies for the best developer experience.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
            {[
              { name: "Next.js 16", icon: "ri-nextjs-fill" },
              { name: "React 19", icon: "ri-reactjs-line" },
              { name: "TypeScript", icon: "ri-code-s-slash-line" },
              { name: "Tailwind CSS", icon: "ri-palette-line" },
              { name: "TanStack Query", icon: "ri-database-2-line" },
              { name: "Remixicon", icon: "ri-remixicon-line" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm dark:bg-gray-800"
              >
                <i
                  className={`${tech.icon} text-lg text-gray-600 dark:text-gray-400`}
                />
                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white"
            padding="lg"
          >
            <CardContent className="text-center">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Ready to get started?
              </h2>
              <p className="mx-auto mt-4 max-w-xl opacity-90">
                Clone the repository and start building your next project with
                this powerful boilerplate.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  variant="secondary"
                  size="lg"
                  leftIcon={<i className="ri-terminal-line" />}
                >
                  npx create-gutech-app
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
}
