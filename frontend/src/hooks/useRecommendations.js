// useRecommendations.js

import { useMemo } from 'react';
import { getRecommendations as getRecomm, mapPreferencesAndFeatures } from '../services/recommendation.service';

function useRecommendations(products) {

  const productsMapped = useMemo(() => {
    return mapPreferencesAndFeatures(products)
  }, [products])
  
  const getRecommendations = (formData) => {
    return getRecomm(formData, productsMapped, products);
  };

  return { getRecommendations };
}

export default useRecommendations;
