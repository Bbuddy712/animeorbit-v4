export const cacheStrategy = {
  staticAssets: 'cache-first',
  apiData: 'stale-while-revalidate',
  userData: 'network-first',
};
