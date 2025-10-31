import { getRecommendations, mapPreferencesAndFeatures } from './recommendation.service';
import mockProducts from '../mocks/mockProducts';
import mockProductsMapped from '../mocks/mockProductsMapped';

describe('recommendationService', () => {
  test('Retorna recomendação correta para SingleProduct com base nas preferências selecionadas', () => {
    const formData = {
      selectedPreferences: ['Integração com chatbots'],
      selectedFeatures: ['Chat ao vivo e mensagens automatizadas'],
      selectedRecommendationType: 'SingleProduct',
    };

    const productsMapped = mapPreferencesAndFeatures(mockProducts);

    const recommendations = getRecommendations(
      formData,
      productsMapped,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Conversas');
  });

  test('Retorna recomendações corretas para MultipleProducts com base nas preferências selecionadas', () => {
    const formData = {
      selectedPreferences: [
        'Integração fácil com ferramentas de e-mail',
        'Personalização de funis de vendas',
        'Automação de marketing',
      ],
      selectedFeatures: [
        'Rastreamento de interações com clientes',
        'Rastreamento de comportamento do usuário',
      ],
      selectedRecommendationType: 'MultipleProducts',
    };

    const productsMapped = mapPreferencesAndFeatures(mockProducts);

    const recommendations = getRecommendations(
      formData,
      productsMapped,
      mockProducts
    );

    expect(recommendations).toHaveLength(2);
    expect(recommendations.map((product) => product.name)).toEqual([
      'RD Station CRM',
      'RD Station Marketing',
    ]);
  });

  test('Retorna apenas um produto para SingleProduct com mais de um produto de match', () => {
    const formData = {
      selectedPreferences: [
        'Integração fácil com ferramentas de e-mail',
        'Automação de marketing',
      ],
      selectedFeatures: [
        'Rastreamento de interações com clientes',
        'Rastreamento de comportamento do usuário',
      ],
      selectedRecommendationType: 'SingleProduct',
    };

    const productsMapped = mapPreferencesAndFeatures(mockProducts);

    const recommendations = getRecommendations(
      formData,
      productsMapped,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Station Marketing');
  });

  test('Retorna o último match em caso de empate para SingleProduct', () => {
    const formData = {
      selectedPreferences: ['Automação de marketing', 'Integração com chatbots'],
      selectedFeatures: [],
      selectedRecommendationType: 'SingleProduct',
    };

    const productsMapped = mapPreferencesAndFeatures(mockProducts);

    const recommendations = getRecommendations(
      formData,
      productsMapped,
      mockProducts
    );

    expect(recommendations).toHaveLength(1);
    expect(recommendations[0].name).toBe('RD Conversas');
  });

  test('Retorna array vazio quando o tipo de recomendação não é reconhecido', () => {
    const formData = {
      selectedPreferences: ['Automação de marketing', 'Integração com chatbots'],
      selectedFeatures: [],
      selectedRecommendationType: 'InvalidType',
    };

    const productsMapped = mapPreferencesAndFeatures(mockProducts);

    const recommendations = getRecommendations(
      formData,
      productsMapped,
      mockProducts
    );

    expect(recommendations).toEqual([]);
  });

  test('A função mapPreferencesAndFeatures deve ignorar produtos sem features ou preferences', () => {
    const mockEmptyProduct = [
      { id: 100, name: 'Produto de Teste', category: 'Categoria de Teste', preferences: [], features: [] }
    ];
    
    const products = [...mockProducts, ...mockEmptyProduct]; 

    const productsMapped = mapPreferencesAndFeatures(products);
    
    expect(Object.values(productsMapped).some(ids => ids.includes(100))).toBe(false);
  });

  test('A função mapPreferecesAndFeatures deve mapear corretamente as preferences e features de diferentes produtos', () => {
    expect(mapPreferencesAndFeatures(mockProducts)).toEqual(mockProductsMapped);
  });

  test('A função mapPreferencesAndFeatures deve retornar um objeto vazio para uma lista de produtos vazia', () => {
    expect(mapPreferencesAndFeatures([])).toEqual({});
  });

  test('Retorna vazio quando as features e preferences não dão match com nenhum produto', () => {
    const formData = {
      selectedPreferences: ['Preferência Teste'],
      selectedFeatures: ['Feature Teste'],
      selectedRecommendationType: 'MultipleProducts',
    };

    const productsMapped = mapPreferencesAndFeatures(mockProducts);

    const recommendations = getRecommendations(
      formData,
      productsMapped,
      mockProducts
    );

    expect(recommendations).toEqual([]);
  });
});