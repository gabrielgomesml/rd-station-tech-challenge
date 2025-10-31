// Form.js

import React, { useState } from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onUpdateRecommendations }) {
  const { preferences, features, products } = useProducts();
  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });
  const [isRecommendationTypeSelected, setIsRecommendationTypeSelected] = useState(true);

  const { getRecommendations } = useRecommendations(products);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.selectedRecommendationType) {
      setIsRecommendationTypeSelected(false);
      return
    }

    setIsRecommendationTypeSelected(true);
    const dataRecommendations = getRecommendations(formData);
    onUpdateRecommendations(dataRecommendations)
    
  };

  return (
    <form
      className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-md grid gap-1"
      onSubmit={handleSubmit}
    >
      <Preferences
        preferences={preferences}
        onPreferenceChange={(selected) =>
          handleChange('selectedPreferences', selected)
        }
      />
      <Features
        features={features}
        onFeatureChange={(selected) =>
          handleChange('selectedFeatures', selected)
        }
      />
      <RecommendationType
        isValid={isRecommendationTypeSelected}
        onRecommendationTypeChange={(selected) => {
          handleChange('selectedRecommendationType', selected)
          if (!isRecommendationTypeSelected) {
            setIsRecommendationTypeSelected(true)
          }
          }
        }
      />
      <SubmitButton text="Obter recomendação" />
    </form>
  );
}

export default Form;
