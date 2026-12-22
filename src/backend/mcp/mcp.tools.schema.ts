import { z } from "zod";
import { PROJECTS } from "@/app/_config/projects";
import {
  estimateInputSchema,
  estimateToolInputSchema,
} from "./mcp.estimation.schema";
import { PROJECT_CATEGORIES, PROJECT_STATUSES } from "./mcp.projects";

const projectsInputSchema = z.object({
  category: z.enum(PROJECT_CATEGORIES).optional(),
  status: z.enum(PROJECT_STATUSES).optional(),
  format: z.enum(["markdown", "json"]).default("markdown"),
});

const projectInputSchema = z.object({
  slug: z
    .enum(PROJECTS.map((project) => project.slug))
    .describe("Project slug, as returned by list_projects"),
  format: z.enum(["markdown", "json"]).default("markdown"),
});

const articlesInputSchema = z.object({
  query: z
    .string()
    .max(200)
    .optional()
    .describe("Words to look for, in French; every article when omitted"),
  format: z.enum(["markdown", "json"]).default("markdown"),
});

const articleInputSchema = z.object({
  slug: z
    .string()
    .max(120)
    .describe("Article slug, as returned by search_articles"),
  format: z.enum(["markdown", "json"]).default("markdown"),
});

const articleOutputSchema = z.object({
  slug: z.string(),
  title: z.string(),
  url: z.url(),
  excerpt: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  date: z.string(),
  dateModified: z.string(),
  originalAuthor: z.string().optional(),
});

const projectOutputSchema = z.object({
  slug: z.string(),
  name: z.string(),
  url: z.url(),
  category: z.enum(PROJECT_CATEGORIES),
  status: z.enum(PROJECT_STATUSES),
  year: z.string(),
  visibility: z.enum(["public", "private"]),
  ambition: z.string().optional(),
  tagline: z.string().optional(),
  summary: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  tech: z.array(z.string()).optional(),
  links: z.array(z.object({ label: z.string(), href: z.url() })).optional(),
  dateModified: z.string().optional(),
});

const projectSheetOutputSchema = projectOutputSchema.extend({
  sections: z
    .array(z.object({ title: z.string(), text: z.string() }))
    .optional(),
});

const rangeSchema = z.object({
  low: z.number(),
  probable: z.number(),
  high: z.number(),
});

const estimateOutputSchema = z.object({
  status: z.enum(["estimated", "out_of_scope"]),
  reason: z.enum(["showcase_site", "staffing"]).optional(),
  message: z.string().optional(),
  pointers: z.array(z.string()).optional(),
  disclaimer: z.string().optional(),
  rateHtEur: z.number().optional(),
  gridStatus: z.string().optional(),
  lots: z
    .array(
      z.object({
        name: z.string(),
        days: rangeSchema,
        eur: rangeSchema,
        features: z.array(
          z.object({
            id: z.string(),
            label: z.string(),
            size: z.string(),
            days: rangeSchema,
          }),
        ),
      }),
    )
    .optional(),
  foundation: z
    .object({
      items: z.array(z.object({ id: z.string(), label: z.string() })),
      days: rangeSchema,
    })
    .optional(),
  total: z
    .object({
      days: rangeSchema,
      eur: rangeSchema,
      stage: z.enum(["brief", "refined"]),
    })
    .optional(),
  budget: z
    .object({
      budgetEur: z.number(),
      status: z.enum([
        "covers_high",
        "covers_probable",
        "covers_low_only",
        "below_range",
      ]),
      message: z.string(),
      split: z
        .object({ lots: z.array(z.string()), probableEur: z.number() })
        .optional(),
    })
    .optional(),
  toQuote: z.array(z.string()).optional(),
  hypotheses: z.array(z.string()).optional(),
  exclusions: z.array(z.string()).optional(),
  topQuestions: z.array(z.string()).optional(),
  references: z.array(z.looseObject({})).optional(),
});

export const MCP_TOOL_OUTPUT_SCHEMAS = {
  list_projects: z.object({ projects: z.array(projectOutputSchema) }),
  get_project: projectSheetOutputSchema,
  search_articles: z.object({ articles: z.array(articleOutputSchema) }),
  get_article: articleOutputSchema.extend({ content: z.string() }),
  estimate_project: estimateOutputSchema,
};

export const sendProjectBriefSchema = estimateInputSchema
  .omit({ format: true })
  .extend({
    consent: z
      .literal(true)
      .describe("true only after the person explicitly agreed to send"),
    email: z.email().max(254).describe("Email Axel replies to"),
    name: z.string().trim().max(100).optional(),
    company: z.string().trim().max(150).optional(),
    need: z
      .string()
      .min(1)
      .max(4000)
      .describe("The need in the person's words"),
    answers: z
      .string()
      .max(4000)
      .optional()
      .describe("Answers given during the discovery"),
  });

export type SendProjectBriefInput = z.infer<typeof sendProjectBriefSchema>;

export const MCP_TOOL_INPUT_SCHEMAS = {
  list_projects: projectsInputSchema,
  get_project: projectInputSchema,
  search_articles: articlesInputSchema,
  get_article: articleInputSchema,
  estimate_project: estimateToolInputSchema,
  send_project_brief: sendProjectBriefSchema,
};
