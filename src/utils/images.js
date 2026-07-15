const params = 'auto=format&fit=crop&q=82';

export const image = (id, width = 1200, height = 900) =>
  `https://images.unsplash.com/${id}?${params}&w=${width}&h=${height}`;
