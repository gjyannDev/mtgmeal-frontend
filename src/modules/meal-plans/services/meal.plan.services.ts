import { apiClient } from "@/app/api/api.client";
import api from "@/app/config/axios.client";
import type {
  CreateMealPlanCategoryDto,
  CreateWeeklyMenuDto,
  MealPlanCategoryOptionsReturnedData,
  MealPlanCategoryReturnedData,
  WeeklyMenuReturnedData,
} from "../meal-plans.schema";

export class MealPlanService {
  private readonly mealPlanCategoryBasePath = "/meal-plan/meal-plan-categories";
  private readonly weeklyMenuBasePath = "/meal-plan/weekly-menu";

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

  getAllMealPlanCategoryOptions =
    async (): Promise<MealPlanCategoryOptionsReturnedData> => {
      return apiClient.get<MealPlanCategoryOptionsReturnedData>(
        `${this.mealPlanCategoryBasePath}/get-options`
      );
    };

  createWeeklyMenuService = async (data: CreateWeeklyMenuDto) => {
    return apiClient.post<WeeklyMenuReturnedData>(
      `${this.weeklyMenuBasePath}`,
      data
    );
  };
}

export const mealPlanService = new MealPlanService();
