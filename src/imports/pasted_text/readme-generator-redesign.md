ETAPA 1 – REDESIGN CENTRADO NO USUÁRIO (UCD)

André Vitor de Sales Dias RA: 237255
Aplicação escolhida: Profile README Generator
Plataforma: Web

1. DESCRIÇÃO DA APLICAÇÃO
Ferramenta online para criar README personalizado para perfil do GitHub.
Funcionalidades principais:

Seleção de seções/componentes (Stars, Templates, Techs, Snake, etc.)
Inserção de dados pessoais e configurações
Escolha de ícones e badges
Preview em tempo real
Geração de código Markdown

Público-alvo: Desenvolvedores, estudantes de TI e profissionais usando GitHub como portfólio.
2. INVESTIGAÇÃO DA EXPERIÊNCIA ATUAL
Ao testar o fluxo atual, identifiquei múltiplos pontos de fricção:

Interface Fragmentada: [ESQUERDA: Categorias] -> [DIREITA: Opções] -> [CENTRO: Preview].
Efeito Ping-Pong: O usuário precisa alternar o olhar constantemente entre as extremidades da tela.
Desorientação: Botões de reordenar/excluir ficam espalhados e distantes do preview.
Poluição Visual: Footer e Header competem com a área de trabalho útil.


3. IDENTIFICAÇÃO DO PROBLEMA PRINCIPAL
Falta de orientação e estrutura no fluxo de criação, gerando:

Navegação confusa entre painéis laterais opostos.
Ausência de explicações contextuais (tooltips).
Falta de feedback visual de progresso (Início/Meio/Fim).
Sobrecarga cognitiva por excesso de estímulos visuais simultâneos.
4. ANÁLISE ESTRUTURADA DAS CAUSAS
Problema
Causa
Impacto no usuário
Navegação Fragmentada
Painéis separados em lados opostos da tela
Confusão visual e perda de foco constante
Falta de Fluxo
Ausência de uma jornada linear guiada
Sensação de "estar perdido" no processo
Edição Distante
Controles de configuração longe do preview
Dificuldade para localizar ações e validar mudanças
Poluição Visual
Header e Footer com informações excessivas
Redução da área útil de trabalho e distração

5. PROPOSTA DE REDESIGN - NOVO FLUXO PRINCIPAL
Estrutura da nova interface:

HEADER & FOOTER: Áreas estáticas e institucionais com informações genéricas do site.
LATERAL ESQUERDA (25%): Único painel de controle dinâmico. Contém Título da Sessão, Campo de Busca, Listagem de Itens e a Barra de Progresso (1, 2, 3) na base.
ÁREA DE PREVIEW (75%): Visualização em tempo real. No topo, possui 4 botões de sistema: Configuração, Tema, Tradução e Acessibilidade.

As 3 Etapas da Barra Lateral:

Template [Ativo 1]: Busca e escolha de modelos base ou opção "Começar do Zero".
Componentes [Ativo 2]: Listagem de seções (Stats, Skills, etc.) com busca. Inclui sistema de Drill-down: ao clicar em 'config' de um item, a lateral alterna para a subconfiguração específica daquele componente.
Criar README [Ativo 3]: Botão finalizador. Ao clicar, a barra de progresso fica totalmente verde e o código Markdown é gerado no preview.


6. JUSTIFICATIVA TÉCNICA (Princípios UX)
Divulgação Progressiva: Mostra subconfigurações apenas quando solicitadas via lateral.
Engajamento Progressivo: Tarefas divididas em 3 blocos lógicos obrigatórios.
Lei de Miller: Redução para 3 etapas principais para facilitar a memorização do fluxo.
Lei de Fitts: Botões de sistema e controles agrupados logicamente no topo e dentro do preview.
7. RESULTADO ESPERADO
Redução de 70% no tempo de criação (fluxo guiado na lateral única).
Aumento de 50% na taxa de conclusão (menos abandono por confusão visual).
Menor curva de aprendizado para usuários iniciantes.
ETAPA 2 – ANÁLISE DA EXPERIÊNCIA E PROPOSTA DE REDESIGN
1. ESCOLHA DO PROBLEMA DE EXPERIÊNCIA
Problema: Navegação fragmentada ("ping-pong" visual) e ausência de fluxo linear.
Contexto: No Profile README Generator, o usuário precisa olhar para a esquerda (categorias), depois para a direita (opções) e validar no centro (preview).
Justificativa: Essa dispersão de elementos viola a Lei de Miller (excesso de estímulos) e gera sobrecarga cognitiva. O usuário iniciante sente-se perdido por não haver uma hierarquia de "o que fazer primeiro".
2. CONSTRUÇÃO DA PERSONA

Identificação: Pedro Silva, 20 anos, Estudante de ADS (Facens), Sorocaba-SP.
Bio: Pedro está no 4º semestre e busca seu primeiro estágio. Ele sabe que o GitHub é seu currículo, mas não tem paciência para aprender Markdown avançado. Ele quer uma ferramenta "vapt-vupt".
Frase Característica: "Preciso que meu portfólio pareça profissional hoje, sem que eu tenha que gastar horas configurando cada ícone."
Camada Psicológica (MBTI: INTJ - O Arquiteto)
Introvertido (I): Prefere resolver tudo sozinho pela interface, sem tutoriais externos.
Intuitivo (N): Foca no objetivo final (o portfólio pronto); ignora detalhes se o caminho for confuso.
Racional (T): Toma decisões baseadas na eficiência. Se a ferramenta é lenta ou confusa, ele desiste.
Julgador (J): Gosta de processos com etapas claras (Etapa 1, 2, 3...).
Atributos Adicionais:
Goals: Gerar um README visualmente rico; destacar suas stacks; ser notado por recrutadores.
Frustrations: Botões de reordenar difíceis de achar; falta de tooltips explicativos; preview espremido.
Technology: Familiaridade alta com Web, mas baixa tolerância a UX mal projetada.
3. MAPA DA JORNADA ATUAL (DIAGNÓSTICO)
Fase
Ação
Pensamento
Emoção
Ponto de Contato
Ponto de Dor
Oportunidade
Descoberta
Acessa o site e vê o layout.
"Parece ter tudo o que preciso."
Esperançoso
Homepage
Interface muito poluída.
Onboarding guiado.
Busca
Tenta achar onde colocar as Techs.
"Onde clico para adicionar o React?"
Confuso
Painel Lateral
Ícones sem legendas claras.
Adicionar Tooltips.
Seleção
Clica na categoria e olha para a direita.
"Apareceu lá longe? Por que tão distante?"
Impaciente
Painel Direito
Distância visual excessiva.
Unificar painéis.
Execução
Tenta reordenar as seções.
"Como eu subo esse bloco? Cadê o botão?"
Frustrado
Botões Reorder
Botões pequenos e espalhados.
Controles no preview.
Conclusão
Gera o código final.
"Acho que terminei, mas foi confuso."
Cansado
Botão Generate
Sem barra de progresso.
Implementar Wizard.

4. PROPOSTA DE REDESIGN (A SOLUÇÃO)
Wireframe (Low Fi): Esboço em papel focando na Linearidade.
Protótipo (High Fi): Implementação de um fluxo de 3 Etapas centralizado na lateral esquerda. A solução elimina o menu da direita, transformando a lateral em um painel dinâmico que alterna entre listagem geral e subconfigurações detalhadas. O Preview ganha autonomia com uma barra de ferramentas superior para ajustes globais (Tema e Acessibilidade).
Preview Central: Ocupa 75% da tela.
Controles Contextuais: Setas de mover e lixeira aparecem sobre o componente no preview (Lei de Fitts).

WIREFRAME COMPLETO:


WIREFRAME FRAGMENTADO:

HEADER: 

FOOTER:

PREVIEW:

PREVIEW CODE README:

LATERAIS:

5. MAPA DA JORNADA PROPOSTA (O SUCESSO)
Fase
Ação
Sentimento
Melhoria Observada
Etapa 1
Seleciona o estilo visual do README.
Seguro
Foco total na base do projeto.
Etapa 2
Adiciona componentes e entra na subconfiguração.
Eficiente
Navegação "drill-down" mantém o usuário no mesmo painel.
Etapa 3
Clica em Criar e visualiza o código final.	
Realizado
Transição clara entre edição visual e código Markdown.

6. CONCLUSÃO DA ANÁLISE (JUSTIFICATIVA TÉCNICA)
O Problema: A dor do usuário (Pedro) era a sobrecarga cognitiva e a baixa eficiência causada pela fragmentação da interface.
A Solução: O redesign resolve isso ao aplicar Engajamento Progressivo (uma tarefa por vez) e Divulgação Progressiva (mostrar opções apenas quando necessário).
Princípios UX Aplicados:
Lei de Miller: Redução para 3 etapas lógicas.
Lei de Fitts: Botões de ação próximos ao objeto de edição.
Feedback do Sistema: Barra de progresso constante.
Centralização de Controle: Redução do "ping-pong" visual ao mover toda a lógica de inserção e busca para a esquerda.
Hierarquia de Funções: Separação clara entre o que é conteúdo (Lateral) e o que é preferência de sistema (Botões no topo do Preview).
Feedback de Status: A barra de progresso inferior atua como um mapa constante para o usuário.
7. DIRETRIZES DE ACESSIBILIDADE (WCAG 2.1)
O redesign foi projetado para ser inclusivo e acessível, garantindo que usuários com diferentes capacidades possam utilizar a ferramenta com autonomia, seguindo os quatro pilares da WCAG:
Acessibilidade Visual (Percebível):
Contraste (Sucesso 1.4.3): Aplicação de uma paleta de cores com contraste mínimo de 4.5:1 para textos e elementos de interface críticos.
Botão de Acessibilidade: Localizado no topo do preview, permite alternar para um modo de "Alto Contraste" e aumentar a escala das fontes.
Rótulos Textuais (ARIA): Todos os ícones de tecnologias e botões de ação possuem aria-labels para que leitores de tela descrevam exatamente a função de cada item.
Acessibilidade Auditiva:
Independência de Som: A interface é 100% visual e textual. Nenhuma instrução ou feedback de erro depende de sinais sonoros para ser compreendido.
Acessibilidade Motora (Operável):
Navegação via Teclado (Sucesso 2.1.1): Todo o fluxo de 3 etapas e as configurações de subcomponentes são totalmente operáveis através das teclas Tab, Enter e Setas.
Áreas de Clique (Lei de Fitts): Botões de exclusão, movimentação e configuração possuem uma área de ativação mínima de 44x44 pixels, facilitando o uso para pessoas com dificuldades motoras finas ou em dispositivos touch.
Acessibilidade Cognitiva (Compreensível):
Previsibilidade e Foco: O uso do Wizard (passo a passo 1, 2, 3) remove a ansiedade da "tela em branco" e reduz a carga de memória, orientando o usuário em uma tarefa por vez.
Tooltips e Ajuda Contextual: Instruções claras aparecem ao passar o mouse ou focar em elementos, explicando a função de cada seção e evitando erros de preenchimento.
