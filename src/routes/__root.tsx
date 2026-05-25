import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { DirectionProvider } from "@radix-ui/react-direction";

import appCss from "../styles.css?url";
import { AppHeader } from "@/components/flashcards/Header";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">העמוד לא נמצא</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          העמוד שחיפשתם לא קיים או עבר לכתובת אחרת.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            חזרה לעמוד הבית
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">העמוד לא נטען</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          משהו השתבש. אפשר לנסות שוב או לחזור לעמוד הבית.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            נסו שוב
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            חזרה לעמוד הבית
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ריקול — כרטיסיות מקובץ CSV" },
      {
        name: "description",
        content:
          "העלו קובץ CSV או TSV ולמדו עם כרטיסיות זכירה פעילה. מקומי, פרטי וללא הרשמה.",
      },
      { name: "author", content: "ריקול" },
      { property: "og:title", content: "ריקול — כרטיסיות מקובץ CSV" },
      {
        property: "og:description",
        content: "העלו קובץ CSV או TSV ולמדו עם כרטיסיות זכירה פעילה.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "ריקול — כרטיסיות מקובץ CSV" },
      { name: "description", content: "Study Mate is a web app for creating and studying flashcards from CSV/TSV files." },
      { property: "og:description", content: "Study Mate is a web app for creating and studying flashcards from CSV/TSV files." },
      { name: "twitter:description", content: "Study Mate is a web app for creating and studying flashcards from CSV/TSV files." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/de34badd-543e-461f-9998-21258e3f2b67/id-preview-81221422--a0fdf855-adde-4009-a322-ac1a30119398.lovable.app-1779703419810.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/de34badd-543e-461f-9998-21258e3f2b67/id-preview-81221422--a0fdf855-adde-4009-a322-ac1a30119398.lovable.app-1779703419810.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <DirectionProvider dir="rtl">
        <AppHeader />
        <Outlet />
      </DirectionProvider>
    </QueryClientProvider>
  );
}

