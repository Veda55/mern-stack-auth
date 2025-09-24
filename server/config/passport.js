const GoogleStrategy = require("passport-google-oauth20").Strategy;
const LinkedInStrategy = require("passport-linkedin-oauth2").Strategy;
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "30d",
  });
};

module.exports = function (passport) {
  // Google OAuth Strategy
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "/api/auth/google/callback",
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          console.log("Google OAuth Profile:", profile);

          let user = await User.findOne({ googleId: profile.id });

          if (user) {
            console.log("Existing Google user found:", user.email);
            return done(null, user);
          } else {
            // Check if user exists with same email
            const existingUser = await User.findOne({
              email: profile.emails[0].value.toLowerCase(),
            });

            if (existingUser) {
              // Link Google account to existing user
              existingUser.googleId = profile.id;
              if (
                !existingUser.profileImage &&
                profile.photos &&
                profile.photos[0]
              ) {
                existingUser.profileImage = profile.photos[0].value;
              }
              await existingUser.save();
              console.log(
                "Linked Google account to existing user:",
                existingUser.email
              );
              return done(null, existingUser);
            } else {
              // Create new user
              const newUser = await User.create({
                googleId: profile.id,
                fullName: profile.displayName,
                email: profile.emails[0].value.toLowerCase(),
                profileImage:
                  profile.photos && profile.photos[0]
                    ? profile.photos[0].value
                    : "",
                isEmailVerified: true, // Google emails are verified
                // Set default values for required fields
                phone: "", // Will need to be updated by user later
                country: "",
                state: "",
                city: "",
                dateOfBirth: new Date("1990-01-01"), // Default date
                interests: [],
              });

              console.log("Created new Google user:", newUser.email);
              return done(null, newUser);
            }
          }
        } catch (error) {
          console.error("Google OAuth Error:", error);
          return done(error, null);
        }
      }
    )
  );

  // LinkedIn OAuth Strategy
  passport.use(
    new LinkedInStrategy(
      {
        clientID: process.env.LINKEDIN_CLIENT_ID,
        clientSecret: process.env.LINKEDIN_CLIENT_SECRET,
        callbackURL: "/api/auth/linkedin/callback",
        scope: ["r_emailaddress", "r_liteprofile"],
        state: true,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          console.log("LinkedIn OAuth Profile:", profile);

          let user = await User.findOne({ linkedinId: profile.id });

          if (user) {
            console.log("Existing LinkedIn user found:", user.email);
            return done(null, user);
          } else {
            // Get email from profile
            const email =
              profile.emails && profile.emails[0]
                ? profile.emails[0].value.toLowerCase()
                : null;

            if (!email) {
              return done(
                new Error("No email found in LinkedIn profile"),
                null
              );
            }

            // Check if user exists with same email
            const existingUser = await User.findOne({ email });

            if (existingUser) {
              // Link LinkedIn account to existing user
              existingUser.linkedinId = profile.id;
              if (
                !existingUser.profileImage &&
                profile.photos &&
                profile.photos[0]
              ) {
                existingUser.profileImage = profile.photos[0].value;
              }
              await existingUser.save();
              console.log(
                "Linked LinkedIn account to existing user:",
                existingUser.email
              );
              return done(null, existingUser);
            } else {
              // Create new user
              const newUser = await User.create({
                linkedinId: profile.id,
                fullName: profile.displayName,
                email: email,
                profileImage:
                  profile.photos && profile.photos[0]
                    ? profile.photos[0].value
                    : "",
                isEmailVerified: true, // LinkedIn emails are verified
                // Set default values for required fields
                phone: "", // Will need to be updated by user later
                country: "",
                state: "",
                city: "",
                dateOfBirth: new Date("1990-01-01"), // Default date
                interests: [],
              });

              console.log("Created new LinkedIn user:", newUser.email);
              return done(null, newUser);
            }
          }
        } catch (error) {
          console.error("LinkedIn OAuth Error:", error);
          return done(error, null);
        }
      }
    )
  );

  // Serialize user for the session
  passport.serializeUser((user, done) => {
    done(null, user._id);
  });

  // Deserialize user from the session
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id).select("-password");
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  });
};
