import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md">
        <p className="font-mono text-sm text-primary">$ curl -I {location.pathname}</p>
        <h1 className="display mt-4 text-[clamp(4rem,18vw,9rem)] text-foreground">404</h1>
        <p className="mt-4 text-lg text-muted-foreground">This page doesn't exist. It may have moved, or the link has a typo.</p>
        <a href="/" className="btn btn-primary mt-8">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
