import path from "node:path";

// Tailwind's default CSS resolver inserts a NUL before literal hashes in paths.
if (process.cwd().includes("#")) {
  const stylesheetPackages = new Set([
    "tailwindcss",
    "@fontsource-variable/inter",
    "@fontsource-variable/jetbrains-mono",
  ]);

  globalThis.__tw_resolve = (id) => {
    if (stylesheetPackages.has(id)) {
      return path.join(process.cwd(), "node_modules", id, "index.css");
    }
  };
}

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
