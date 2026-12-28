# Regra central do desconto do cupom

> **Para alterar o percentual do cupom, edite somente `config/coupon.ts`.**
> Não atualize percentuais manualmente em cada componente.

## Fonte única da verdade

O percentual promocional do cupom é definido pela função `getCouponDiscount()`, em:

- `config/coupon.ts`

A função `getCouponPercentLabel()` transforma esse valor em texto percentual para exibição. Os componentes que utilizam essas funções acompanham automaticamente a alteração central.

## Partes que consomem a configuração central

No estado atual do projeto, a configuração central é utilizada em:

- `components/sections/Hero.tsx`
- `components/sections/Machines.tsx`
- `components/shared/MachineCard.tsx`
- `components/sections/Consultant.tsx`
- `components/sections/FinalCTA.tsx`
- `components/sections/FAQ.tsx`
- `components/sections/tax-calculator.tsx`

Ao criar novas áreas que exibam o desconto do cupom, importe e utilize `getCouponDiscount()` ou `getCouponPercentLabel()`. **Não escreva o percentual do cupom diretamente no componente.**

## Procedimento para trocar o percentual

1. Abra `config/coupon.ts`.
2. Altere o valor retornado por `getCouponDiscount()` (por exemplo, `0.2` para 20% ou `0.3` para 30%).
3. Confira se `getCouponPercentLabel()` continua derivando o texto de `getCouponDiscount()`, sem percentual fixo.
4. Pesquise no projeto por percentuais e textos antigos relacionados ao cupom, para encontrar eventuais valores hardcoded ou novas áreas que não usam a configuração central.
5. Verifique os preços finais calculados e os textos dos cards, chamadas, FAQ e calculadora.
6. Valide a versão publicada depois do deploy, quando autorizado.

## Atenção: descontos que não são o cupom

Nem todo percentual exibido no site representa o cupom. Não altere automaticamente:

- descontos próprios dos planos ou das campanhas da Ton;
- percentuais de desconto total ou comparativos, como o destaque de economia de uma máquina;
- taxas de transação, antecipação ou condições dos planos Ton.

Esses valores têm regras e fontes próprias. Antes de alterá-los, confirme se o pedido é sobre o **cupom** ou sobre uma **taxa/plano da Ton**.

## Regra para futuras manutenções

Quando o usuário pedir para trocar o percentual do cupom, considere que a mudança deve refletir em **todas as áreas do site que consomem a configuração central**. Comece por `config/coupon.ts`; não faça uma alteração isolada em apenas um componente. Faça uma busca de verificação para identificar exceções, conteúdo estático ou componentes novos que não estejam ligados à fonte central.

Esta documentação descreve a arquitetura observada no código e deve ser atualizada se a implementação do cupom mudar.
