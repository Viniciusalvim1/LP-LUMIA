import type { TemaId } from "./temas";

export interface Termo {
  slug: string;
  termo: string;
  tema: TemaId;
  definicao: string;
  exemplo: string;
  calculadora?: string;
}

const t = (
  slug: string,
  termo: string,
  tema: TemaId,
  definicao: string,
  exemplo: string,
  calculadora?: string,
): Termo => ({ slug, termo, tema, definicao, exemplo, calculadora });

export const glossario: Termo[] = [
  t("agendamento-recorrente", "Agendamento recorrente", "agenda", "Marcação de várias sessões de uma vez, em intervalos fixos, em vez de remarcar a cada visita.", "Um pacote de 8 sessões de depilação a laser já sai com as 8 datas reservadas, uma a cada 30 dias."),
  t("encaixe", "Encaixe", "agenda", "Atendimento colocado entre horários já marcados, aproveitando um cancelamento ou uma folga curta.", "A paciente das 14h cancela às 11h e a recepção chama alguém da lista de espera para o mesmo horário."),
  t("lista-de-espera", "Lista de espera", "agenda", "Relação de pacientes que querem um horário que ainda não existe e aceitam ser avisadas se ele abrir.", "Três pacientes pediram sábado de manhã. Quando abre uma vaga, a primeira da lista recebe a mensagem."),
  t("no-show", "No-show", "agenda", "Quando a paciente não comparece e não avisa a tempo de a clínica ocupar o horário.", "Em 200 horários marcados no mês, 24 ficaram sem comparecimento: taxa de no-show de 12%.", "custo-das-faltas"),
  t("taxa-de-ocupacao", "Taxa de ocupação", "agenda", "Percentual das horas disponíveis que foram de fato ocupadas por atendimentos.", "A sala fica disponível 160 horas no mês e atendeu 104 horas: ocupação de 65%."),
  t("capital-de-giro", "Capital de giro", "financeiro", "Dinheiro necessário para pagar as contas do período enquanto as vendas ainda não entraram no caixa.", "A clínica vende no cartão parcelado, mas paga aluguel e equipe à vista. O capital de giro cobre esse intervalo."),
  t("comissao", "Comissão", "financeiro", "Parte do valor de uma venda ou de uma execução paga a quem vendeu ou atendeu. Precisa ter regra clara sobre a base: valor bruto ou líquido.", "10% sobre um protocolo de R$ 1.000 dá R$ 100 no bruto. Se a base desconta taxa de cartão e insumo, o valor é menor.", "comissao"),
  t("custo-fixo", "Custo fixo", "financeiro", "Despesa que existe mesmo que a clínica não atenda ninguém no mês.", "Aluguel, salários fixos, internet, contador e mensalidade de sistemas.", "ponto-de-equilibrio"),
  t("custo-variavel", "Custo variável", "financeiro", "Despesa que cresce junto com o volume de atendimentos e vendas.", "Insumos, descartáveis, taxa da maquininha, imposto sobre a venda e comissão.", "preco-de-procedimento"),
  t("dre", "DRE", "financeiro", "Demonstração do Resultado do Exercício: parte da receita, desconta impostos, custos e despesas e mostra se o período deu lucro ou prejuízo.", "A clínica faturou bem em março, mas a DRE mostra que a margem caiu porque o gasto com insumos subiu."),
  t("fluxo-de-caixa", "Fluxo de caixa", "financeiro", "Registro de tudo que entra e sai de dinheiro, na data em que de fato acontece.", "Uma venda de R$ 1.200 em 6 vezes aparece como seis entradas de R$ 200, não como R$ 1.200 no dia."),
  t("inadimplencia", "Inadimplência", "financeiro", "Percentual do valor a receber que venceu e não foi pago.", "De R$ 40.000 com vencimento no mês, R$ 2.400 não foram pagos: inadimplência de 6%."),
  t("margem-de-contribuicao", "Margem de contribuição", "financeiro", "O que sobra de uma venda depois dos custos variáveis, para pagar os custos fixos e gerar lucro.", "Procedimento de R$ 300 com R$ 120 de custos variáveis tem margem de contribuição de R$ 180.", "preco-de-procedimento"),
  t("ponto-de-equilibrio", "Ponto de equilíbrio", "financeiro", "Faturamento em que a clínica não tem lucro nem prejuízo.", "Com R$ 30.000 de custo fixo e margem de contribuição de 60%, é preciso faturar R$ 50.000.", "ponto-de-equilibrio"),
  t("ticket-medio", "Ticket médio", "financeiro", "Valor médio de cada venda no período: faturamento dividido pelo número de vendas.", "R$ 60.000 em 150 vendas: ticket médio de R$ 400."),
  t("cac", "CAC (custo de aquisição de cliente)", "marketing", "Quanto a clínica gasta, em média, para conquistar uma paciente nova.", "R$ 3.000 em anúncios e comercial que trouxeram 20 pacientes novas: CAC de R$ 150.", "custo-por-cliente"),
  t("cpl", "CPL (custo por lead)", "marketing", "Investimento em uma campanha dividido pelo número de contatos que ela gerou.", "R$ 1.500 em anúncios e 100 conversas iniciadas: CPL de R$ 15.", "custo-por-cliente"),
  t("ltv", "LTV (valor do cliente no tempo)", "marketing", "Quanto uma paciente deixa de receita ao longo de todo o relacionamento com a clínica.", "Ticket de R$ 400, três compras por ano durante dois anos: LTV de R$ 2.400."),
  t("publico-semelhante", "Público semelhante", "marketing", "Público de anúncio criado pela plataforma a partir de características de uma lista que você já tem.", "A partir de quem já comprou pacote, o anúncio busca pessoas com perfil parecido na região."),
  t("roas", "ROAS", "marketing", "Retorno sobre o investimento em anúncios: receita atribuída à campanha dividida pelo que ela custou.", "R$ 12.000 em vendas com R$ 3.000 de anúncio: ROAS de 4.", "custo-por-cliente"),
  t("follow-up", "Follow-up", "vendas", "Retomada planejada de contato com quem demonstrou interesse e ainda não decidiu.", "Orçamento enviado na terça sem resposta: mensagem na quinta e nova tentativa na semana seguinte."),
  t("funil-de-vendas", "Funil de vendas", "vendas", "As etapas pelas quais um contato passa até virar paciente, com a contagem de quantos avançam em cada uma.", "100 contatos, 40 avaliações marcadas, 30 realizadas, 12 pacotes fechados."),
  t("lead", "Lead", "vendas", "Pessoa que deixou um contato ou iniciou uma conversa demonstrando interesse.", "Quem chamou no WhatsApp a partir de um anúncio de preenchimento labial."),
  t("taxa-de-conversao", "Taxa de conversão", "vendas", "Percentual de pessoas que avançaram de uma etapa para a seguinte.", "De 30 avaliações realizadas, 12 compraram: conversão de 40%."),
  t("upsell", "Upsell e venda cruzada", "vendas", "Oferta de uma versão maior (upsell) ou de um serviço complementar (venda cruzada) a quem já está comprando.", "Quem fecha limpeza de pele recebe a proposta de um protocolo de clareamento."),
  t("anamnese", "Anamnese", "atendimento", "Ficha com o histórico de saúde e as queixas da paciente, preenchida antes do procedimento.", "Alergias, medicamentos em uso, gestação, procedimentos anteriores e objetivo da paciente."),
  t("assinatura-digital", "Assinatura digital", "atendimento", "Assinatura eletrônica de documentos com registro de quem assinou, quando e de onde.", "A paciente assina o contrato do pacote pelo celular antes da primeira sessão."),
  t("pos-atendimento", "Pós-atendimento", "atendimento", "Contato depois do procedimento para orientar, acompanhar a recuperação e convidar para o retorno.", "Mensagem no dia seguinte com os cuidados e outra em 30 dias sobre a reavaliação."),
  t("crm", "CRM", "gestao", "Sistema ou método que guarda o histórico de cada contato e paciente e organiza o relacionamento.", "Ao abrir a ficha, a recepção vê conversas, orçamentos, compras e sessões pendentes."),
  t("lgpd", "LGPD", "gestao", "Lei Geral de Proteção de Dados (Lei 13.709/2018). Dados de saúde são sensíveis e exigem cuidado maior com acesso e finalidade.", "Só quem atende vê o prontuário, e a paciente sabe para que os dados dela são usados."),
  t("pacote-de-sessoes", "Pacote de sessões", "gestao", "Venda de várias sessões de uma vez, que exige controlar o que já foi feito, o que falta e o que foi pago.", "Dez sessões de drenagem vendidas em 5 vezes: quatro realizadas, seis a agendar."),
  t("pop", "POP (procedimento operacional padrão)", "gestao", "Documento curto que descreve como uma tarefa deve ser feita, para o resultado não depender de quem está no turno.", "Passo a passo da abertura da recepção: caixa, agenda do dia e confirmações pendentes."),
];

export const termoPorSlug = (slug: string) => glossario.find((x) => x.slug === slug);
