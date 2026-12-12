const express = require("express");
const AdminRouter = express.Router();

// Middlewares
const upload = require("../middelware/multerMiddelware");
const validate = require("../middelware/validate");
const isAdmin = require("../middelware/isAdmin");

// Controllers
const {
  getAllBlogs,
  newBlog,
  updateBLOG,
  deleteBlog,
} = require("../controler/blogController");

const {
  AddExprience,
  deleteExprience,
  getExprience,
  updateExprience,
} = require("../controler/ExprienceController");

const {
  creatProfiles,
  updateProfiles,
  getProfiles,
  deleteProfile,
} = require("../controler/profileController");

const {
  creatProjects,
  updateProjects,
  deleteProject,
  getProjects,
} = require("../controler/projectsController");

const {
  creatSkills,
  updateSkills,
  deleteSkill,
  getSkills,
} = require("../controler/skillController");

const {
  creatsocialMeadias,
  updatesocialMeadias,
  deletesocialMeadia,
  getSocialMeadia,
} = require("../controler/socialMeadiaControler");

// Authentication Controllers
const { sendOtp, verifyOtp } = require("../controler/AdminController");

// Validation Schemas
const {
  blogSchema,
  ExprienceSchema,
  UpdateExprienceSchema,
  profileSchema,
  projectsSchema,
  skillSchema,
  SocialSchema,
} = require("../validaters/Admin.validaters");

// =====================================
// AUTH ROUTES (PUBLIC)
// =====================================

AdminRouter.post("/auth/send-otp", sendOtp);
AdminRouter.post("/auth/verify-otp", verifyOtp);

// =====================================
// EXPERIENCE ROUTES
// =====================================

// Public
AdminRouter.get("/expriences", getExprience);

// Protected
AdminRouter.post(
  "/expriences",
  isAdmin,
  validate(ExprienceSchema),
  AddExprience,
);

AdminRouter.patch(
  "/expriences/:id",
  isAdmin,
  validate(UpdateExprienceSchema),
  updateExprience,
);

AdminRouter.delete("/expriences/:id", isAdmin, deleteExprience);

// =====================================
// BLOG ROUTES
// =====================================

// Public
AdminRouter.get("/blogs", getAllBlogs);
AdminRouter.delete("/blogs/:id", deleteBlog);
// Protected
AdminRouter.post("/blogs", validate(blogSchema), newBlog);

AdminRouter.patch(
  "/blogs/:id",
  isAdmin,
  validate(blogSchema.partial()),
  updateBLOG,
);

// =====================================
// PROFILE ROUTES
// =====================================

// Public
AdminRouter.get("/profile", getProfiles);

// Protected
AdminRouter.post(
  "/profile",
  isAdmin,

  upload.single("image"),
  validate(profileSchema),

  creatProfiles,
);
AdminRouter.delete("/profile/:id", deleteProfile);
AdminRouter.patch(
  "/profile/:id",
  (req, res, next) => {
    console.log("PROFILE PATCH ROUTE HIT");
    next();
  },
  upload.single("image"),
  validate(profileSchema.partial()),
  updateProfiles,
);

// =====================================
// PROJECT ROUTES
// =====================================

// Public
AdminRouter.get("/projects", getProjects);

// Protected
AdminRouter.post(
  "/projects",
  isAdmin,
  upload.single("image"),
  validate(projectsSchema),
  creatProjects,
);

AdminRouter.patch(
  "/projects/:id",
  isAdmin,
  upload.single("image"),
  validate(projectsSchema.partial()),
  updateProjects,
);

AdminRouter.delete("/projects/:id", isAdmin,deleteProject);

// =====================================
// SKILL ROUTES
// =====================================

// Public
AdminRouter.get("/skills", getSkills);

// Protected
AdminRouter.post(
  "/skill",
  isAdmin,
  upload.single("image"),
  validate(skillSchema),
  creatSkills,
);

AdminRouter.patch(
  "/skill/:id",
  isAdmin,
  upload.single("image"),
  validate(skillSchema.partial()),
  updateSkills,
);

AdminRouter.delete("/skill/:id", isAdmin, deleteSkill);

// =====================================
// SOCIAL MEDIA ROUTES
// =====================================

// Public
AdminRouter.get("/socialMeadia", getSocialMeadia);

// Protected
AdminRouter.post(
  "/SocialMeadia",
  isAdmin,
  upload.single("image"),
  validate(SocialSchema),
  creatsocialMeadias,
);

AdminRouter.patch(
  "/SocialMeadia/:id",
  isAdmin,
  upload.single("image"),
  validate(SocialSchema.partial()),
  updatesocialMeadias,
);

AdminRouter.delete("/SocialMeadia/:id", isAdmin, deletesocialMeadia);

module.exports = AdminRouter;
