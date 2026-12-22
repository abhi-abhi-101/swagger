export function reverseObjectKeys(
  originalObject: Record<string, unknown>
): Record<string, unknown> {
  const reversedObject: Record<string, unknown> = {};
  const keys = Object.keys(originalObject).reverse();
  for (const key of keys) {
    reversedObject[key] = originalObject[key];
  }
  return reversedObject;
}
