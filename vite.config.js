import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
    // relative base so the build works both at the github project subpath
    // (user.github.io/repo/) and at the custom domain root
    base: "./",
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
