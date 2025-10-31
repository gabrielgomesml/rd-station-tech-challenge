// getRecommendations.js

const mapPreferencesAndFeatures = (products) => {
  const map = {}

  products.forEach(product => {
    const productId = product.id;

    [...product.preferences].forEach(preference => {
      if(!map[preference]) {
        map[preference] = []
      }

      map[preference].push(productId)
    });

    [...product.features].forEach(feature => {
      if(!map[feature]) {
        map[feature] = []
      }

      map[feature].push(productId)
    })
  })

  return map
}

const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: '' },
  productsMapped,
  products
) => {
  const selectedAttributes = [...formData.selectedPreferences, ...formData.selectedFeatures]
  if (selectedAttributes.length === 0) {
    return []
  }

  const ranking = new Map();

  for (const attribute of selectedAttributes) {
    const attributeProducts = productsMapped[attribute] || [];
    for (const product of attributeProducts) {
      ranking.set(product, (ranking.get(product) || 0) + 1);
    }
  }

  const recommendations = [...ranking.entries()]
  .sort((a,b) => {
    if (b[1] !== a[1]) {
      return b[1] - a[1]
    }
    return b[0] - a[0]
  })
  .map(([product, matchRate]) => {
    const fullProduct = products[product - 1];
    return {
      ...fullProduct,
      matchRate: (matchRate / selectedAttributes.length * 100).toFixed(2),
    }
  })

  console.log(recommendations)

  if (formData.selectedRecommendationType === 'SingleProduct') {
    return [recommendations[0]]
  } else if (formData.selectedRecommendationType === 'MultipleProducts') {
    return recommendations
  } else {
    return []
  }
};

export { getRecommendations, mapPreferencesAndFeatures };
