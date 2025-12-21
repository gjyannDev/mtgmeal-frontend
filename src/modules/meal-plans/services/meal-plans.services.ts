import { apiClient } from "@/app/api/api.client";
import api from "@/app/config/axios.client";
import type {
  CreateMealPlanCategoryDto,
  MealPlanCategoryReturnedData,
} from "../meal-plans.schema";

export class MealPlanService {
  private readonly mealPlanCategoryBasePath = "/meal-plan/meal-plan-categories";

  uploadThumbnails = async (formData: FormData) => {
    const res = await api.post("/api/uploads/thumbnails", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data;
  };

  createMealPlanCategory = async (data: CreateMealPlanCategoryDto) => {
    return apiClient.post<MealPlanCategoryReturnedData>(
      `${this.mealPlanCategoryBasePath}/create`,
      data
    );
  };

  getAllMealPlanCategory = async () => {
    return apiClient.get<MealPlanCategoryReturnedData[]>(
      `${this.mealPlanCategoryBasePath}/get-all`
    );
  };

  getMealPlanCategoryById = async (
    id: string
  ): Promise<MealPlanCategoryReturnedData> => {
    return apiClient.get<MealPlanCategoryReturnedData>(
      `${this.mealPlanCategoryBasePath}/${id}`
    );
  };
}

export const mealPlanService = new MealPlanService();
