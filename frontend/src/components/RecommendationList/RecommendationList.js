import React, { useState } from 'react';
import InfoIcon from '../../assets/info.svg'

function RecommendationList({ recommendations }) {
  const [flippedCard, setFlippedCard] = useState(null);

  const handleFlip = (index) => {
    setFlippedCard(flippedCard === index ? null : index)
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Lista de Recomendações:</h2>
      {recommendations.length === 0 && <p>Nenhuma recomendação encontrada.</p>}
      <ul>
        <div className="grid grid-cols-2 gap-3">
          {recommendations.map((recommendation, index) => (
              <li key={index} className="mb-2 min-h-[220px] perspective-[1000px]">
                <div className="relative w-full h-full transform transition-transform duration-700 ease-in-out" style={{transformStyle: 'preserve-3d', transform: (flippedCard === index ? 'rotateY(180deg)' : 'rotateY(0deg)')}}>
                  <div className="absolute flex flex-col h-full w-full bg-white rounded-md shadow-md p-[12px]" style={{backfaceVisibility: 'hidden'}}>
                    <div className="flex justify-between items-center cursor-pointer">
                      <h1 className="text-[30px] font-bold">{recommendation.matchRate}%</h1>
                      <img className="w-[20px] h-[20px]" src={InfoIcon} onClick={() => handleFlip(index)} />
                    </div>
                    <h2 className="font-bold">{recommendation.name}</h2>
                    <div>
                      <div className="h-[1px] w-[90%] bg-black mt-[20px] mb-[20px]"/>
                      <h3 className="font-bold">Categoria</h3>
                      <p>{recommendation.category}</p>
                    </div>
                  </div>
                  <div className="absolute w-full h-full bg-white rounded-md shadow-md p-[12px] cursor-pointer overflow-y-scroll" style={{backfaceVisibility: 'hidden', transform: 'rotateY(180deg)'}} onClick={() => handleFlip(index)}>
                    <h3 className="font-bold mb-5">{recommendation.name}</h3>
                    <h3 className="font-bold">Preferências</h3>
                    {recommendation.preferences.map((preference, index) => (
                      <p key={index} className="text-sm">- {preference}</p>
                    ))}
                    <h3 className="font-bold">Funcionalidades</h3>
                    {recommendation.features.map((feature, index) => (
                      <p key={index} className="text-sm">- {feature}</p>
                    ))}
                  </div>
                </div>
              </li>
          ))}
        </div>
      </ul>
    </div>
  );
}

export default RecommendationList;
