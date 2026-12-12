const { z } = require("zod");
const blogSchema = z.object({
  title: z.string().max(200),
  shortDescription: z.string(),
  link: z.string().url("invalid Url"),
  discription: z.string().max(1000, "Discription is too long "),
});
const ExprienceBaseSchema = z.object({
  Exprience: z.string().min(1).max(100),
  title: blogSchema.shape.title,
  companyStudy: z.string().min(1).max(300),
  location: z.string().min(1).max(300),
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
  discription: blogSchema.shape.discription,
});

// Create validation
const ExprienceSchema = ExprienceBaseSchema.refine(
  (data) => data.startTime < data.endTime,
  {
    message: "End date must be after start date",
    path: ["endTime"],
  },
);

// Update validation
const UpdateExprienceSchema = ExprienceBaseSchema.partial().refine(
  (data) => !data.startTime || !data.endTime || data.startTime < data.endTime,
  {
    message: "End date must be after start date",
    path: ["endTime"],
  },
);
const profileSchema = z.object({
  totalProject: z.coerce.number().int().min(1),
  hourlyReply: z.coerce.number().min(1),
});
const projectsSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(1000, "Description is too long"),
  link: z.string().url("invalid Url"),
});
const skillSchema = z.object({
  title: blogSchema.shape.title,
  discription: blogSchema.shape.discription,
  image: profileSchema.shape.image,
  skillPercent: z.number().min(1).max(100),
});
const SocialSchema = z.object({
  icon: z.string().min(1).max(100),
  title: blogSchema.shape.title,
  link: blogSchema.shape.link,
});

module.exports = {
  blogSchema,
  ExprienceSchema,
  profileSchema,
  
  projectsSchema,
  skillSchema,
  SocialSchema,
  UpdateExprienceSchema,
};