import esbuild from "esbuild";

esbuild.buildSync({
  entryPoints: ["src/index.ts"],
  bundle: true,
  format: "esm",
  outfile: "dist/index.mjs",
  platform: "node",
  packages: "external",
  sourcemap: true,
  target: "node24",
});