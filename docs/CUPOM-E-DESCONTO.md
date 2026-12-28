# Cupom e percentual de desconto

> Referência rápida para futuras alterações do cupom do site.

## Regra principal

**O percentual do cupom é centralizado em `config/coupon.ts`.** Para mudar o desconto do cupom, altere o retorno de `getCouponDiscount()` nesse arquivo. Não edite manualmente cada componente.

Atualmente, a função retorna `0.2`, equivalente a **20%**. A função `getCouponPercentLabel()` transforma esse valor em texto (por exemplo, `"20"`) para os componentes.

## Onde a alteração se propaga

Os componentes abaixo importam e utilizam `getCouponPercentLabel()`, portanto acompanham automaticamente o percentual central:

- `components/sections/Hero.tsx` — chamadas, títulos, CTAs e destaque da oferta.
- `components/shared/MachineCard.tsx` — identificação do desconto do cupom nos cards de máquinas elegíveis.
- `components/sections/Machines.tsx` — texto de apoio da seção de máquinas.
- `components/sections/Consultant.tsx` — explicação, simulação e cálculo do desconto adicional.
- `components/sections/PromotionBanner.tsx` — texto que menciona o percentual do cupom, quando a promoção estiver ativa.
- `components/sections/FinalCTA.tsx` — chamada final.
- `components/sections/FAQ.tsx` — perguntas, respostas e chamadas relacionadas ao cupom.
- `components/sections/tax-calculator.tsx` — textos e chamadas da calculadora que mencionam o cupom.

Ao mudar o percentual, esses pontos devem refletir o novo valor sem alteração individual.

## Atenção: valores que não são o percentual do cupom

Nem todo percentual exibido no site deve ser substituído pelo novo percentual do cupom:

- Descontos promocionais próprios da Ton, como percentuais de oferta por modelo.
- Percentual de economia total, calculado pela combinação do desconto da Ton com o cupom.
- Preços originais, promocionais e finais dos modelos, mantidos em configurações próprias, como `config/machine-prices.ts`.
- Taxas de transação dos planos Ton (MDR), que são diferentes do desconto do cupom e possuem fluxo/configuração próprios.

Não altere esses valores em bloco ao trocar o cupom. Verifique se cada um representa o cupom, uma promoção da Ton, um cálculo combinado ou uma taxa de transação.

## Checklist para cada mudança futura

1. Alterar somente `getCouponDiscount()` em `config/coupon.ts`, salvo se a auditoria encontrar uma exceção real.
2. Procurar percentuais de cupom escritos diretamente como números ou textos fixos, que não usem `getCouponPercentLabel()`.
3. Conferir os cálculos de desconto combinado e os preços dos cards para garantir que usam a base e a ordem de aplicação corretas.
4. Conferir os textos de oferta, FAQ, calculadora e CTAs.
5. Validar o build/testes disponíveis e, após o deploy, conferir a página publicada e o desconto efetivamente aplicado no ambiente oficial da Ton.
6. Não remover validações nem alterar a automação de taxas de transação como parte de uma simples troca do percentual do cupom.

## Regra para manutenção assistida

Quando o usuário pedir para mudar o percentual do cupom, consultar este documento primeiro. Tratar `config/coupon.ts` como fonte única do percentual, revisar as exceções acima e validar os pontos de exibição. **Não é necessário refazer uma auditoria completa de todos os componentes a cada troca**, desde que a estrutura e os imports permaneçam iguais; basta uma verificação direcionada e a validação da produção.

Última referência confirmada: cupom configurado em 20% após o merge do PR #7.
