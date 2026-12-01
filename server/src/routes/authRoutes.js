import express from "express";
import {
    forgotPassword,
    getCurrentUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    registerUser,
    resetPassword,
    googleLogin,
    updateProfile,
} from "../controllers/authController.js";
import validate from "../middleware/validate.js";
import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema } from "../validators/authValidator.js";
import { protect } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post(
  "/register",
  validate(registerSchema),
  registerUser
);

router.post(
  "/login",
  validate(loginSchema),
  loginUser
)
router.post(
  "/google",
  googleLogin
);

router.post(
  "/logout",
  protect,
  logoutUser
)

router.get(
  "/me",
  protect,
  getCurrentUser
)

router.patch(
    "/profile",
    protect,
    updateProfile
);

router.post(
  "/refresh-token",
  refreshAccessToken
)

router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  forgotPassword
);

router.post(
    "/reset-password",
    validate(resetPasswordSchema),
    resetPassword
);


export default router;