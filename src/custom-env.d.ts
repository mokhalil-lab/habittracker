declare module "custom-env" {
  export function env(stage?: string | boolean, includeProcessEnv?: boolean): void;
}
