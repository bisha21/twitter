import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
    if (!schema) {
        return res.status(500).json({
            success: false,
            message: "Validation schema is missing",
        });
    }

    try {
        const parsed = schema.parse(req.body);
        req.body = parsed; // validated and sanitized
        next();
    } catch (err) {
        if (err instanceof ZodError) {
            const errors = err.errors.map(e => ({
                field: e.path.join(".") || "root",
                message: e.message,
            }));
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors,
            });
        }

        console.error("Unexpected validation error:", err);
        return res.status(500).json({
            success: false,
            message: err instanceof Error ? err.message : "Unknown error",
        });
    }
};
