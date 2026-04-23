import createCache from "@emotion/cache";

export const chakraCache = createCache({
  key: "chakra",
  prepend: true,
});