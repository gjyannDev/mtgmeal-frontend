import api from "@/app/config/axios.client";
import type { CreateMealPlanCategoryDto } from "../meal-plans.schema";

export const uploadThumbnails = async (formData: FormData) => {
  const res = await api.post("/api/uploads/thumbnails", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export const createMealPlanCategory = async (
  data: CreateMealPlanCategoryDto
) => {
  const res = await api.post("/meal-plan/meal-plan-categories", data);

  return res.data;
};

export const getAllMealPlanCategory = async () => {
  const res = await api.get("/meal-plan/meal-plan-categories");

  return res.data.data;
};

export const getMealPlanCategoryById = async (id: string) => {
  const res = await api.get(`/meal-plan/meal-plan-categories/${id}`);

  return res.data;
};
