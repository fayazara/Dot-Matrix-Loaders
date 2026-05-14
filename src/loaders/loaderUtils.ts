export interface LoaderProps {
  glow?: boolean;
  tone?: "dark" | "light";
}

export function loaderClassName(
  baseClassName: string,
  glow = false,
  tone: LoaderProps["tone"] = "dark",
) {
  return `${baseClassName}${glow ? " glow" : ""}${
    tone === "light" ? " light" : ""
  }`;
}
