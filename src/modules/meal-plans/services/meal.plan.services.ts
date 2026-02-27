import { apiClient } from "@/app/api/api.client";
import api from "@/app/config/axios.client";
import type {
  CreateMealPlanCategoryDto,
  CreateWeeklyMenuDto,
  MealPlanCategoryOptionsReturnedData,
  MealPlanCategoryReturnedData,
  PaginatedWeeklyMenuResponse,
  UpdateMealPlanCategoryDto,
  UpdateWeeklyMenuDto,
  WeeklyMenuReturnedData,
} from "../meal-plans.schema";
import type { WeeklyMenuTableFilterValue } from "@/modules/meal-plans/types/meal.plan.types";

export class MealPlanService {
  private readonly mealPlanCategoryBasePath =
    "/api/meal-plan/meal-plan-categories";
  private readonly weeklyMenuBasePath = "/api/meal-plan/weekly-menu";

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
      data,
    );
  };

  getAllMealPlanCategory = async () => {
    return apiClient.get<MealPlanCategoryReturnedData[]>(
      `${this.mealPlanCategoryBasePath}/get-all`,
    );
  };

  getMealPlanCategoryById = async (
    id: string,
  ): Promise<MealPlanCategoryReturnedData> => {
    return apiClient.get<MealPlanCategoryReturnedData>(
      `${this.mealPlanCategoryBasePath}/${id}`,
    );
  };

  getAllMealPlanCategoryOptions =
    async (): Promise<MealPlanCategoryOptionsReturnedData> => {
      return apiClient.get<MealPlanCategoryOptionsReturnedData>(
        `${this.mealPlanCategoryBasePath}/get-options`,
      );
    };

  createWeeklyMenuService = async (data: CreateWeeklyMenuDto) => {
    return apiClient.post<WeeklyMenuReturnedData>(
      `${this.weeklyMenuBasePath}`,
      data,
    );
  };

  getWeeklyMenuTableDataService = async ({
    pageIndex,
    pageSize,
  }: WeeklyMenuTableFilterValue): Promise<PaginatedWeeklyMenuResponse> => {
    const params = new URLSearchParams();

    if (pageIndex !== undefined) params.append("pageIndex", String(pageIndex));
    if (pageSize) params.append("pageSize", String(pageSize));

    return apiClient.get<PaginatedWeeklyMenuResponse>(
      `${this.weeklyMenuBasePath}/menus?${params.toString()}`,
    );
  };

  // Meal Plan Category - Update & Delete
  updateMealPlanCategoryService = async (
    id: string,
    data: UpdateMealPlanCategoryDto,
  ): Promise<MealPlanCategoryReturnedData> => {
    return apiClient.patch<MealPlanCategoryReturnedData>(
      `${this.mealPlanCategoryBasePath}/${id}/update`,
      data,
    );
  };

  deleteMealPlanCategoryService = async (
    id: string,
  ): Promise<MealPlanCategoryReturnedData> => {
    return apiClient.patch<MealPlanCategoryReturnedData>(
      `${this.mealPlanCategoryBasePath}/${id}/delete`,
    );
  };

  // Weekly Menu - Full Update & Delete
  fullUpdateWeeklyMenuService = async (
    id: string,
    data: UpdateWeeklyMenuDto,
  ): Promise<WeeklyMenuReturnedData> => {
    return apiClient.patch<WeeklyMenuReturnedData>(
      `${this.weeklyMenuBasePath}/${id}/full-update`,
      data,
    );
  };

  deleteWeeklyMenuService = async (
    id: string,
  ): Promise<WeeklyMenuReturnedData> => {
    return apiClient.patch<WeeklyMenuReturnedData>(
      `${this.weeklyMenuBasePath}/${id}/deleted`,
    );
  };

  getWeeklyMenuByIdService = async (
    id: string,
  ): Promise<WeeklyMenuReturnedData> => {
    return apiClient.get<WeeklyMenuReturnedData>(
      `${this.weeklyMenuBasePath}/${id}`,
    );
  };
}

export const mealPlanService = new MealPlanService();
