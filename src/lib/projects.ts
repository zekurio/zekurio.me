type Language =
  | "astro"
  | "c"
  | "cpp"
  | "csharp"
  | "css"
  | "dart"
  | "go"
  | "html"
  | "java"
  | "javascript"
  | "kotlin"
  | "nix"
  | "php"
  | "python"
  | "ruby"
  | "rust"
  | "shell"
  | "svelte"
  | "swift"
  | "typescript"
  | "vue"
  | "zig"

export interface Project {
  name: string
  description: string
  url: string
  language: Language
}

// Listed in this order on the homepage.
export const projects: Project[] = [
  {
    name: "alloy",
    description: "an open-source, self-hostable alternative to Medal.tv",
    url: "https://github.com/zekurio/alloy",
    language: "go",
  },
  {
    name: "blitzcrank",
    description: "a support bot for my homelab, built on top of Pi",
    url: "https://github.com/zekurio/blitzcrank",
    language: "typescript",
  },
  {
    name: "anvil",
    description: "a media encoding daemon for my homelab",
    url: "https://github.com/zekurio/anvil",
    language: "go",
  },
]
