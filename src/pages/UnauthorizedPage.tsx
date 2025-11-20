import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-4xl font-bold mb-4">Unauthorized</h1>
      <p className="text-lg text-black-secondary mb-6">
        You do not have permission to access this page.
      </p>

      <Link to="/">
        <Button>Return to Home</Button>
      </Link>
    </div>
  );
}
