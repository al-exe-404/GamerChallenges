// Schémas Zod : règles des données envoyées par les formulaires d'inscription et de connexion
import { z } from "zod";

// Règles du mot de passe (recommandations CNIL : 12 caractères et 4 types de caractères)
const passwordSchema = z
  .string()
  .min(12, "Le mot de passe doit contenir au moins 12 caractères.")
  // Limite haute : un mot de passe énorme ferait travailler argon2 inutilement (risque de saturation du serveur)
  .max(128, "Le mot de passe ne doit pas dépasser 128 caractères.")
  .regex(/[a-z]/, "Le mot de passe doit contenir au moins une minuscule.")
  .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une majuscule.")
  .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre.")
  .regex(/[^A-Za-z0-9]/, "Le mot de passe doit contenir au moins un caractère spécial.");

export const registerSchema = z
  .object({
    pseudo: z
      .string()
      .trim()
      .min(3, "Le pseudo doit contenir entre 3 et 30 caractères.")
      .max(30, "Le pseudo doit contenir entre 3 et 30 caractères.")
      .regex(/^[a-zA-Z0-9_-]+$/, "Le pseudo ne peut contenir que des lettres, chiffres, - et _."),
    // trim + toLowerCase : "  Alex@Mail.fr " et "alex@mail.fr" désignent le même compte
    // Email : on nettoie d'abord (espaces, majuscules), puis .pipe() envoie le texte nettoyé à z.email() qui vérifie le format
    // (dans Zod 4, z.email() remplace l'ancien z.string().email())
    email: z.string().trim().toLowerCase().pipe(z.email("L'adresse email n'est pas valide.")),
    password: passwordSchema,
    confirmPassword: z.string(),
    // Les deux cases à cocher du formulaire : elles doivent valoir true
    termsAccepted: z.boolean().refine(function (value) {
      return value === true;
    }, { message: "Tu dois accepter les conditions générales d'utilisation." }),
    privacyAccepted: z.boolean().refine(function (value) {
      return value === true;
    }, { message: "Tu dois accepter la politique de confidentialité." }),
  })
  // .refine sur l'objet entier : permet de comparer deux champs entre eux
  .refine(function (data) {
    return data.password === data.confirmPassword;
  }, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"], // l'erreur sera rattachée au champ de confirmation
  });

// Pas de messages détaillés ici : en cas d'échec, la route renvoie toujours le même message générique
export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(128),
  // Case "Rester connecté" : si le formulaire ne l'envoie pas, on choisit l'option la plus prudente (false)
  rememberMe: z.boolean().default(false),
});

// z.infer : TypeScript déduit le type des données à partir du schéma (pas besoin de l'écrire deux fois)
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;