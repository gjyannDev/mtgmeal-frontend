import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import { useOnboardingStore } from "../stores/onboarding.store";
import { SparklesIcon, ArrowRightIcon } from "lucide-react";

export default function RecommendationModal() {
  const navigate = useNavigate();
  const { showRecommendationModal, recommendation, closeRecommendationModal } =
    useOnboardingStore();

  const handleViewMealPlan = () => {
    if (recommendation?.recommendedMealPlanId) {
      closeRecommendationModal();
      navigate(`/meal-plans/${recommendation.recommendedMealPlanId}`);
    }
  };

  const handleClose = () => {
    closeRecommendationModal();
  };

  if (!recommendation) return null;

  return (
    <Dialog open={showRecommendationModal} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <SparklesIcon className="h-16 w-16 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-xl font-display">
            Your Personalized Recommendation
          </DialogTitle>
          <DialogDescription className="max-w-sm">
            Based on your profile, we've found the perfect meal plan for you
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Recommended Plan Card */}
          <div className="bg-linear-to-br from-primary/5 to-primary/10 rounded-lg p-6 border border-primary/20">
            <p className="text-xs text-primary font-medium uppercase tracking-wide mb-2">
              Recommended for you
            </p>
            <h3 className="text-xl font-semibold text-foreground mb-3">
              {recommendation.recommendedMealPlanName}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {recommendation.explanation}
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          <Button onClick={handleViewMealPlan} className="w-full" size="lg">
            View Meal Plan
            <ArrowRightIcon className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="ghost" onClick={handleClose} className="w-full">
            Browse All Plans
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
