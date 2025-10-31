import React from 'react';

function RecommendationList({ recommendations }) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Lista de Recomendações:</h2>

      {recommendations.length === 0 && <p>Nenhuma recomendação encontrada.</p>}

      <ul>
        <div className="grid grid-cols-2 gap-3">
          {recommendations.map((recommendation, index) => (
              <li key={index} className="mb-2">
                <div className="flex flex-col min-h-[220px] bg-white rounded-md shadow-md p-[12px]">
                  <h1 className="text-[36px] font-bold">{recommendation.matchRate}%</h1>
                  <h2 className="font-bold">{recommendation.name}</h2>
                  <div>
                    <div className="h-[1px] w-[90%] bg-black mt-[20px] mb-[20px]"/>
                    <h3 className="font-bold">Categoria</h3>
                    <p>{recommendation.category}</p>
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
