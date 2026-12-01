
import { z } from "zod";

const experienceLevels = [
  "Fresher",
  "Junior",
  "Mid-Level",
  "Senior",
];

const interviewTypes = [
  "Technical",
  "HR",
  "DSA",
  "System Design",
];

const technicalFocuses = [
  "Frontend",
  "Backend",
  "Full Stack",
  "Mobile Development",
];

const createInterviewSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(120, "Title cannot exceed 120 characters"),

    jobRole: z
      .string()
      .trim()
      .min(2, "Job role must be at least 2 characters"),

    company: z.string().trim().optional(),

    experienceLevel: z.enum(experienceLevels),

    interviewType: z.enum(interviewTypes),

    technicalFocus: z
      .enum(technicalFocuses)
      .nullable()
      .optional(),

    difficulty: z
      .enum(["Easy", "Medium", "Hard"])
      .default("Medium"),

    techStack: z
      .array(z.string().trim().min(1))
      .default([]),

    totalQuestions: z
      .number()
      .int()
      .min(5)
      .max(30)
      .default(10),
  })
  .superRefine((data, ctx) => {
    if (data.interviewType === "Technical") {
      if (!data.technicalFocus) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["technicalFocus"],
          message: "Technical focus is required",
        });
      }

      if (data.techStack.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["techStack"],
          message: "At least one technology is required",
        });
      }
    } else {
      if (data.technicalFocus) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["technicalFocus"],
          message: "Technical focus is only allowed for Technical interviews",
        });
      }

      if (data.techStack.length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["techStack"],
          message: "Tech stack is only allowed for Technical interviews",
        });
      }
    }
  });

const updateInterviewSchema = createInterviewSchema;

export {
  createInterviewSchema,
  updateInterviewSchema,
};
