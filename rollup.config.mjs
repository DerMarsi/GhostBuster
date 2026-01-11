import { defineConfig } from "rollup";
import { swc } from "rollup-plugin-swc3";
import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";

export default defineConfig({
    input: "src/index.tsx",
    output: {
        file: "dist/index.js",
        format: "cjs",
        exports: "default"
    },
    plugins: [
        nodeResolve(),
        commonjs(),
        swc({
            jsc: {
                parser: {
                    syntax: "typescript",
                    tsx: true
                },
                target: "es2022"
            }
        })
    ]
});
