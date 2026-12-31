# Ritmo Fit
Aplicação web mobile-first, instalável na tela inicial do iPhone. Três perfis permitidos são definidos **somente** por configuração privada do servidor. Cada usuário recebe um código individual de ativação; a senha é definida no primeiro acesso. Não há credenciais, dados pessoais, fichas individuais ou respostas de questionário no repositório.

## Arquitetura
- Frontend HTML/CSS/JS, manifesto PWA e cache exclusivo de arquivos públicos.
- Vercel Functions: `api/ritmo.js`, autenticação com cookies HttpOnly/Secure/SameSite, scrypt e lista de usuários.
- Vercel Blob **privado**: uma conta por objeto, controle de concorrência com ETag, leituras consistentes.
- `lib/engine.js`: motor determinístico de prescrição para adultos, com triagem, repetições, divisão, volume, duração, equipamento e frequência. Não é um diagnóstico ou prescrição médica; não gera dieta. Restrições filtram alternativas e sintomas de alerta suspendem o início do treino, mantendo a ficha e o histórico acessíveis.
- Histórico sincronizado entre aparelhos. Dados das respostas e fichas acessíveis apenas por sessão autenticada.
- PWA: interface pode carregar offline, mas login, ficha e registros sincronizados exigem internet. O cronômetro é visual.

## Configuração na Vercel
1. Importe este repositório com framework Other. O projeto entrega os arquivos de `public` e a função `api/ritmo.js`.
2. Crie e conecte um Vercel Blob **private**. O SDK recebe as credenciais pela integração.
3. Configure `RITMO_SESSION_SECRET` (segredo aleatório de pelo menos 32 caracteres) e `RITMO_PROFILES` (JSON privado, com chaves de usuário e valores contendo `name`, `activationHash` SHA-256 do código em maiúsculas, e opcionalmente `plan` inicial). Não armazene valores reais em commits, arquivos de frontend ou variáveis NEXT_PUBLIC.
4. Publique novamente depois de configurar variáveis e armazenamento. Nunca reutilize a mesma chave de sessão em outro aplicativo.
5. Execute `npm ci`, `npm test` e `npm run build` para validar sintaxe e regras.
6. O administrador conserva os códigos individuais até a ativação. A alteração da senha exige a senha atual; recuperação administrativa requer procedimento separado e controlado.

## Referências
- ACSM 2026 – Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: https://pubmed.ncbi.nlm.nih.gov/41843416/
- OMS – Atividade física: https://www.who.int/initiatives/behealthy/physical-activity/
- Lipedema Standard of Care: https://pmc.ncbi.nlm.nih.gov/articles/PMC8652358/

A divisão, carga, volume e recuperação são individualizados. Para atividades limitadas por condições de saúde, a pessoa deve seguir orientação profissional. Repita o questionário quando houver mudanças relevantes.

## Importação de diário existente
`RITMO_PROFILE_IMPORTS` é um JSON sensível opcional no servidor: cada chave de usuário contém `version` (inteiro crescente), `plan` (ficha), `history` (registros previamente confirmados, IDs estáveis). A importação é aplicada na ativação, no próximo login/GET autenticado ou após terminar um rascunho; preserva credenciais e sessões existentes, não duplica IDs e nunca afeta contas sem ficha protegida. Dados privados devem ficar apenas na variável secreta de produção. As fichas manuais suportam detalhes por série (`series`: kind p/w/m, reps, rir, pct, rest), inclusive Muscle Round com registro de blocos.

As leituras de contas usam o ETag canônico da API de metadados antes e depois da leitura sem cache, em vez de depender do ETag de entrega do ficheiro. O login e a importação repetem somente conflitos genuínos e mantêm as escritas condicionais.

### Imagens de exercícios
As fichas e sessões de treino usam a biblioteca visual local em `public/exercises`.
As imagens (posições inicial e final, quando disponíveis) são referências de
identificação, não instruções clínicas ou correções de técnica. As diferenças
de equipamento/variação são indicadas na janela de cada exercício. As
ilustrações de origem foram geradas por IA e são distribuídas sob licença CC0
pelo projeto [Open Exercise Illustrations](https://github.com/hitmanrepo/open-exercise-illustrations).
Foram reduzidas para WebP de 540 px para uso móvel; a figura de contração
abdominal é um diagrama original de postura. Os arquivos são servidos pelo
próprio Ritmo Fit, sem requisições a terceiros durante o treino.

### Triagem de saúde (v2) e divisão de treino
A divisão escolhida é respeitada quando viável (o ciclo Push / Pull / Lower I / Upper / Lower II exige três dias; Upper/Lower, dois). O ciclo de cinco fichas pode continuar na semana seguinte. Iniciantes e pessoas com condições de saúde recebem parâmetros conservadores. A seleção exclui movimentos incompatíveis com restrições declaradas e precauções por área, informa as exclusões na ficha e usa alternativas quando disponíveis. Nenhum filtro representa autorização clínica. Quando não há alternativa adequada, a sessão permanece visível sem exercícios executáveis. Sinais de alerta, piora de sintomas, contraindicações, restrições não esclarecidas e condições que exigem avaliação individual suspendem o início, não o acesso ao app. Opcionalmente, o usuário pode registrar o programa autorizado individualmente, sem sugestões adicionais de cardio ou aquecimento. Questionários v2 e fichas automáticas anteriores são atualizados na próxima sessão, preservando fichas protegidas, programas individualmente orientados, histórico e rascunhos ativos.

Contas adaptativas anteriores precisam confirmar a nova triagem antes de iniciar outra sessão. O servidor mantém credenciais, registros e fichas protegidas; caso exista um treino antigo em andamento, com confirmação explícita suas séries confirmadas são registradas como histórico parcial antes de substituir a ficha. Não incluímos informações pessoais ou clínicas de usuários no repositório. Referências: revisão sistemática de split/full-body (PMID 38595233), consenso brasileiro sobre lipedema (PMC11815829), orientações NHS sobre joelho, ombro e coluna.
