
import data from "../data/recommendations.json";

// Find product by category or keyword
export const findProduct = (query) => {
  const searchQuery = query.toLowerCase().trim();

  return data.recommendations.find((item) => {
    return (
      item.category.toLowerCase() === searchQuery ||
      item.keywords.some((keyword) =>
        searchQuery.includes(keyword.toLowerCase())
      )
    );
  });
};

// Parse budget range
export const parseBudget = (query) => {
  const values = [
    ...query.matchAll(/₹?\s*(\d[\d,]*(?:\.\d+)?)\s*(k)?/gi)
  ].map((match) => {
    const number = Number(match[1].replace(/,/g, ""));
    return match[2] ? number * 1000 : number;
  });

  if (values.length !== 2) {
    return null;
  }

  const [min, max] = values;

  if (min <= 0 || max <= 0 || min > max) {
    return null;
  }

  return { min, max };
};

// Find products within budget
export const findBudgetRecommendations = (product, budget) => {
  return product.products.filter((item) => {
    return item.price >= budget.min && item.price <= budget.max;
  });
};
