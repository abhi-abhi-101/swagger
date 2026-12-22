export const validateGlobalPrefix = (globalPrefix: string | boolean): boolean =>
  !!globalPrefix && !globalPrefix.toString().match(/^(\/?)$/);
