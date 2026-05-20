import { sampleUseCases } from "./sampleUseCases";
import {
  sampleAiCoeObjectives,
  sampleCompanyStrategies,
  sampleDepartmentKpis
} from "./sampleReferenceData";
import { valueCategories } from "./valueCategories";

export const createSampleData = () => ({
  useCases: sampleUseCases,
  companyStrategies: sampleCompanyStrategies,
  departmentKpis: sampleDepartmentKpis,
  aiCoeObjectives: sampleAiCoeObjectives,
  valueCategories
});
