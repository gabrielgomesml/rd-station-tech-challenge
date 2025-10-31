import React from 'react';
import Checkbox from '../../shared/Checkbox';

function RecommendationType({ onRecommendationTypeChange, isValid }) {
  return (
    <div className="mb-4 border-red-500 flex relative">
      <div>
        <h2 className="text-lg font-bold mb-2">Tipo de Recomendação:*</h2>
        <div className="flex items-center">
          <Checkbox
            type="radio"
            name="recommendationType"
            value="SingleProduct"
            onChange={() => onRecommendationTypeChange('SingleProduct')}
            className="mr-2"
          />
          <label htmlFor="SingleProduct" className="mr-4">Produto Único</label>
          <Checkbox
            type="radio"
            name="recommendationType"
            value="MultipleProducts"
            onChange={() => onRecommendationTypeChange('MultipleProducts')}
            className="mr-2"
          />
          <label htmlFor="MultipleProducts">Múltiplos Produtos</label>
        </div>
      </div>
      {!isValid && (
        <div className="flex items-center absolute left-full w-full">
          <div className="w-0 h-0 border-r-[10px] border-r-solid border-r-[#b00049] border-t-[10px] border-t-solid border-t-transparent border-b-[10px] border-b-solid border-b-transparent" />
          <div className="bg-[#b00049] p-[12px] rounded-md" >
            <p className="text-white">Você precisa selecionar o tipo de recomendação</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecommendationType;
