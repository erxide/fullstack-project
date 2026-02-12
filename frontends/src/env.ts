import { type ZodError, z } from "zod";

const EnvSchema = z.object({
    PORT: z.string()
});

export type EnvType = z.infer<typeof EnvSchema>;

const getTypeSafeEnv = (): EnvType => {
    try {
        const env: EnvType = EnvSchema.parse(process.env);
        console.log("✔ All environment variables value have a valid format");
        return env;
    } catch (err) {
        console.error("✖ Invalid environment variables detected:");
        const error = err as ZodError;
        console.error(z.treeifyError(error));
        process.exit(1);
    }
};

const env = getTypeSafeEnv();

export default env;
