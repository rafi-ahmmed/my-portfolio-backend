import passport, { type Profile } from "passport";
import {
	Strategy as GoogleStrategy,
	type VerifyCallback,
} from "passport-google-oauth20";
import { AuthProvider, Role } from "../../prisma/generated/prisma/enums.js";
import { prisma } from "../lib/prisma.js";
import config from "./index.js";

passport.use(
	new GoogleStrategy(
		{
			clientID: config.google_client_id,
			clientSecret: config.google_client_secret,
			callbackURL: config.google_client_callback_url,
		},
		async (
			_accessToken: string,
			_refreshToken: string,
			profile: Profile,
			done: VerifyCallback,
		) => {
			try {
				const email = profile.emails?.[0]?.value?.toLowerCase();
				const authorizeEmails = [
					"rafi220330@gmail.com",
					"rafi.ahmmed920@gmail.com",
					"rafi.dev920@gmail.com",
				];

				if (!email) {
					return done(null, false, {
						message: "No email found from Google account",
					});
				}
				console.log(profile);

				const googleId = profile.id;
				const name = profile.displayName;
				const image = profile.photos?.[0]?.value;

				if (authorizeEmails.includes(email)) {
					const admin = await prisma.admin.findUnique({
						where: { googleId },
					});

					if (!admin) {
						const createAdmin = await prisma.admin.create({
							data: {
								email: email,
								name: name,
								authProvider: AuthProvider.GOOGLE,
								googleId: googleId,
								image,
								role: Role.SUPER_ADMIN,
							},
						});

						return done(null, createAdmin);
					}

					return done(null, admin);
				}

				return done(null, false, {
					message: "Your Google account is not authorized.",
				});
			} catch (error) {
				return done(error as Error);
			}
		},
	),
);

export default passport;

// {
//   id: '112010803772667836704',
//   displayName: 'Rafi Ahmmed',
//   name: { familyName: 'Ahmmed', givenName: 'Rafi' },
//   emails: [ { value: 'rafi.ahmmed920@gmail.com', verified: true } ],
//   photos: [
//     {
//       value: 'https://lh3.googleusercontent.com/a/ACg8ocL2GaDWOeuw4V8ILY1tdMmrrR_un-k33lvYDeUlTSierz03_dSl=s96-c'
//     }
//   ],
//   provider: 'google',
//   _raw: '{\n' +
//     '  "sub": "112010803772667836704",\n' +
//     '  "name": "Rafi Ahmmed",\n' +
//     '  "given_name": "Rafi",\n' +
//     '  "family_name": "Ahmmed",\n' +
//     '  "picture": "https://lh3.googleusercontent.com/a/ACg8ocL2GaDWOeuw4V8ILY1tdMmrrR_un-k33lvYDeUlTSierz03_dSl\\u003ds96-c",\n' +
//     '  "email": "rafi.ahmmed920@gmail.com",\n' +
//     '  "email_verified": true\n' +
//     '}',
//   _json: {
//     sub: '112010803772667836704',
//     name: 'Rafi Ahmmed',
//     given_name: 'Rafi',
//     family_name: 'Ahmmed',
//     picture: 'https://lh3.googleusercontent.com/a/ACg8ocL2GaDWOeuw4V8ILY1tdMmrrR_un-k33lvYDeUlTSierz03_dSl=s96-c',
//     email: 'rafi.ahmmed920@gmail.com',
//     email_verified: true
//   }
// }
