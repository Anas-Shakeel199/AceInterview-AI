import crypto from "node:crypto";
import sendEmail from "./emailService.js";
import User from "../models/userModel.js";
import ApiError from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import HTTP_STATUS from "../constants/httpStatus.js";
import env from "../config/env.js";
import { adminAuth } from "../config/firebaseAdmin.js";



const registerUser = async (userData) => {
    const { name, email, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new ApiError(
            HTTP_STATUS.CONFLICT,
            "User with this email already exists"
        );
    }

    // Create user
    const user = await User.create({
        name,
        email,
        password,
    });

    // Generate tokens
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    // Save refresh token
    user.refreshToken = refreshToken;
    user.lastLogin = new Date();

    await user.save({
        validateBeforeSave: false,
    });

    // Fetch user without sensitive fields
    const createdUser = await User.findById(user._id);

    return {
        user: createdUser,
        accessToken,
        refreshToken,
    };
};



const loginUser = async (userData) => {
    const { email, password } = userData

    // find user
    const user = await User.findOne({ email })
        .select("+password +refreshToken")

    
    if (!user) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Invalid email or password"
        );
    }

    // validate password 
    const isPasswordValid = await user.isPasswordCorrect(password)

    if (!isPasswordValid) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Invalid email or password"
        );
    }

    // generateAccessToken & generateRefreshToken
    const accessToken = user.generateAccessToken()
    const refreshToken = user.generateRefreshToken();

    // Save Refresh Token
    user.lastLogin = new Date()
    user.refreshToken = refreshToken;

    await user.save({ validateBeforeSave: false });

    const loggedInUser = await User.findById(user._id);

    return {
        user: loggedInUser,
        accessToken,
        refreshToken,
    };

}

const logoutUser = async(userId) => {
    const user = await User.findById(userId).select("+refreshToken");

    if (!user) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Unauthorized access"
        );
    }

    user.refreshToken = "";
    await user.save({
        validateBeforeSave: false
    })

    return;
}

const getCurrentUser = async(user) => {
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
}

const refreshAccessToken = async(refreshToken) => {

    if (!refreshToken) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Refresh token is required"
        )
    }

    let decoded;
    try {
        decoded = jwt.verify(
            refreshToken,
            env.JWT_REFRESH_SECRET
        )
    } catch (error) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Invalid or expired refresh token"
        )
    }

    const user = await User.findById(decoded.id)
    .select("+refreshToken")

    if (!user) {
        throw new ApiError(
        HTTP_STATUS.UNAUTHORIZED,
        "Unauthorized access"
        )
    }

    if (user.refreshToken !== refreshToken) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Invalid refresh token"
        )
    }

    const accessToken = user.generateAccessToken()

    return {
        accessToken
    }
}

const updateProfile = async (userId, userData) => {
    const { name, email } = userData;

    const user = await User.findById(userId);

    if (!user) {
        throw new ApiError(
            HTTP_STATUS.NOT_FOUND,
            "User not found"
        );
    }

    // Update name if provided
    if (name !== undefined) {
        user.name = name;
    }

    // Update email if provided
    if (email !== undefined) {
        user.email = email;
    }

    try {
        await user.save();
    } catch (error) {
        // Duplicate email
        if (error.code === 11000) {
            throw new ApiError(
                HTTP_STATUS.CONFLICT,
                "User with this email already exists"
            );
        }

        throw error;
    }

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
};

const forgotPassword = async (email) => {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });

    // Same response for registered and unregistered emails
    const successMessage =
        "If an account exists with this email, a password reset link has been sent.";

    if (!user) {
        return { message: successMessage };
    }

    // Generate a cryptographically secure random token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Store only the hash in the database
    const hashedResetToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    // Token expires after 15 minutes
    user.passwordResetToken = hashedResetToken;
    user.passwordResetTokenExpires = new Date(
        Date.now() + 15 * 60 * 1000
    );

    await user.save({ validateBeforeSave: false });

    const savedUser = await User.findById(user._id).select(
    "+passwordResetToken +passwordResetTokenExpires"
);

console.log("FORGOT PASSWORD DEBUG:", {
    userFound: Boolean(savedUser),
    tokenStored: Boolean(savedUser?.passwordResetToken),
    tokenHashMatches:
        savedUser?.passwordResetToken === hashedResetToken,
    expiryStored: Boolean(savedUser?.passwordResetTokenExpires),
    expiresAt: savedUser?.passwordResetTokenExpires,
    isExpired:
        savedUser?.passwordResetTokenExpires
            ? savedUser.passwordResetTokenExpires <= new Date()
            : null,
});



    // The frontend reset page will read this token from the URL
    const resetUrl =
        `${env.CLIENT_URL}/reset-password/${resetToken}`;

    try {
        await sendEmail({
            to: user.email,
            subject: "Reset Your AceInterview AI Password",
            html: `
                <h2>Password Reset Request</h2>
                <p>We received a request to reset your AceInterview AI password.</p>
                <p>Click the button below to choose a new password. This link expires in 15 minutes.</p>
                <p>
                    <a href="${resetUrl}"
                       style="display:inline-block;padding:12px 20px;background:#2563eb;color:#ffffff;text-decoration:none;border-radius:6px;">
                        Reset Password
                    </a>
                </p>
                <p>If you did not request this, you can safely ignore this email.</p>
            `,
            text: `Reset your AceInterview AI password using this link: ${resetUrl}. This link expires in 15 minutes.`,
        });
    } catch (error) {
        // Do not leave a valid reset token when email delivery fails
        user.passwordResetToken = "";
        user.passwordResetTokenExpires = null;

        await user.save({ validateBeforeSave: false });

        throw error;
    }

    return { message: successMessage };
};

const resetPassword = async ({ token, password }) => {
    // Hash the token received from the frontend
    const hashedResetToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    // Find user with matching token that has not expired
//     const user = await User.findOne({
//         passwordResetToken: hashedResetToken,
//         passwordResetTokenExpires: { $gt: new Date() },
//     }).select(
//     "+passwordResetToken +passwordResetTokenExpires +refreshToken"
// );

    const tokenUser = await User.findOne({
    passwordResetToken: hashedResetToken,
}).select(
    "+passwordResetToken +passwordResetTokenExpires +refreshToken"
);

console.log("RESET PASSWORD DEBUG:", {
    tokenReceived: Boolean(token),
    tokenLength: token?.length,
    tokenUserFound: Boolean(tokenUser),
    expiryStored: Boolean(tokenUser?.passwordResetTokenExpires),
    expiresAt: tokenUser?.passwordResetTokenExpires,
    isExpired: tokenUser?.passwordResetTokenExpires
        ? tokenUser.passwordResetTokenExpires <= new Date()
        : null,
});

const user =
    tokenUser &&
    tokenUser.passwordResetTokenExpires > new Date()
        ? tokenUser
        : null; 
        
    if (!user) {
        throw new ApiError(
            HTTP_STATUS.BAD_REQUEST,
            "Invalid or expired password reset token"
        );
    }

    // Update password; user model's pre-save hook hashes it
    user.password = password;

    // Make token single-use
    user.passwordResetToken = "";
    user.passwordResetTokenExpires = null;

    // Invalidate existing refresh token sessions
    user.refreshToken = "";

    await user.save();

    return {
        message: "Password reset successful. Please log in with your new password.",
    };
};


const googleLogin = async (idToken) => {
    if (!idToken || typeof idToken !== "string") {
        throw new ApiError(
            HTTP_STATUS.BAD_REQUEST,
            "Google ID token is required"
        );
    }

    let decodedToken;

    try {
        decodedToken = await adminAuth.verifyIdToken(idToken);
    } catch {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "Invalid or expired Google authentication token"
        );
    }

    const {
        uid: googleId,
        email,
        name,
        picture,
        email_verified: emailVerified,
    } = decodedToken;

    if (!googleId || !email || !emailVerified) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            "A verified Google email is required"
        );
    }

    const normalizedEmail = email.trim().toLowerCase();

    let user = await User.findOne({ googleId }).select("+refreshToken");

    if (!user) {
        const existingEmailUser = await User.findOne({
            email: normalizedEmail,
        });

        if (existingEmailUser) {
            throw new ApiError(
                HTTP_STATUS.CONFLICT,
                "An account with this email already exists. Log in using your existing method first."
            );
        }

        user = await User.create({
            name: name?.trim() || normalizedEmail.split("@")[0],
            email: normalizedEmail,
            googleId,
            authProvider: "google",
            profileImage: picture || "",
            isEmailVerified: true,
            lastLogin: new Date(),
        });

        user = await User.findById(user._id).select("+refreshToken");
    } else {
        user.lastLogin = new Date();

        if (picture && !user.profileImage) {
            user.profileImage = picture;
        }

        await user.save();
    }

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    user.lastLogin = new Date();

    await user.save({ validateBeforeSave: false });

    const loggedInUser = await User.findById(user._id);

    return {
        user: loggedInUser,
        accessToken,
        refreshToken,
    };
};



export default {
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    updateProfile,
    refreshAccessToken,
    forgotPassword,
    resetPassword,
    googleLogin
};