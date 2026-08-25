import React, { useState } from 'react';
import {
  Home, Search, LayoutGrid, Star, User, ArrowLeft, Clock, DollarSign,
  AlertTriangle, CheckCircle2, Lightbulb, Siren, Zap, Droplet, Flame,
  Paintbrush, Wrench, Armchair, UtensilsCrossed, Sparkles, Car, Hammer,
  ShieldAlert, X, ChevronRight, PhoneCall, DoorClosed, XCircle
} from 'lucide-react';

/* ============================================================
   TOKENS
============================================================ */
const C = {
  bg: '#17160F',
  bgElevated: '#1E1C15',
  bgCard: '#252217',
  bgCardHi: '#2C2919',
  border: '#3B361F',
  borderLight: '#4E4826',
  text: '#F3EEDD',
  textMuted: '#A9A084',
  textFaint: '#726B54',
  amber: '#E3AC3F',
  amberDark: '#B8862A',
  danger: '#C6553A',
  ok: '#84995E',
};

const DISPLAY = "'Oswald', sans-serif";
const BODY = "'Work Sans', sans-serif";

const norm = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/* ============================================================
   DATA — CATEGORIAS
============================================================ */
const CATEGORIES = [
  { id: 'eletrica', name: 'Elétrica', icon: Zap, color: '#E8B94A',
    tasks: ['Trocar lâmpada', 'Trocar tomada', 'Trocar interruptor', 'Identificar disjuntor', 'Instalar luminária', 'Entender o quadro de energia'] },
  { id: 'encanamento', name: 'Encanamento', icon: Droplet, color: '#4A9090',
    tasks: ['Desentupir pia', 'Desentupir vaso sanitário', 'Trocar torneira', 'Trocar sifão', 'Trocar vedação', 'Identificar vazamentos'] },
  { id: 'gas', name: 'Gás e Churrasqueira', icon: Flame, color: '#C6553A',
    tasks: ['Trocar botijão de gás', 'Identificar vazamento de gás', 'Acender churrasqueira', 'Limpar churrasqueira', 'Acender fogão corretamente', 'Cuidados com gás'] },
  { id: 'pintura', name: 'Pintura', icon: Paintbrush, color: '#9B70B0',
    tasks: ['Preparar uma parede', 'Escolher tinta', 'Calcular quantidade de tinta', 'Pintar parede', 'Pintar teto', 'Corrigir furos', 'Remover manchas'] },
  { id: 'manutencao', name: 'Manutenção Geral', icon: Wrench, color: '#5D80B0',
    tasks: ['Trocar fechadura', 'Lubrificar dobradiças', 'Fixar objetos na parede', 'Usar furadeira', 'Escolher broca', 'Medir corretamente', 'Instalar prateleiras'] },
  { id: 'moveis', name: 'Móveis e Reparos', icon: Armchair, color: '#B07D45',
    tasks: ['Apertar parafusos', 'Consertar gaveta', 'Ajustar porta de armário', 'Reparar dobradiça', 'Montar móveis', 'Consertar pequenos danos'] },
  { id: 'cozinha', name: 'Cozinha Básica', icon: UtensilsCrossed, color: '#8B9A55',
    tasks: ['Fazer arroz', 'Fazer feijão', 'Fazer macarrão', 'Fazer ovo', 'Fazer carne', 'Fazer frango', 'Fazer café', 'Fazer molho', 'Preparar uma refeição simples'] },
  { id: 'limpeza', name: 'Limpeza e Organização', icon: Sparkles, color: '#6FA096',
    tasks: ['Limpar banheiro', 'Limpar cozinha', 'Limpar fogão', 'Limpar geladeira', 'Limpar sofá', 'Remover manchas', 'Organizar ferramentas'] },
  { id: 'carro', name: 'Carro e Emergências', icon: Car, color: '#8B93A3',
    tasks: ['Trocar pneu', 'Calibrar pneus', 'Fazer ligação auxiliar da bateria', 'Verificar óleo', 'Verificar água do radiador', 'Identificar problemas básicos'] },
  { id: 'ferramentas', name: 'Ferramentas', icon: Hammer, color: '#D1A038',
    tasks: ['Martelo', 'Chave Philips', 'Chave de fenda', 'Alicate', 'Chave inglesa', 'Fita veda-rosca', 'Trena', 'Nível', 'Furadeira', 'Parafusadeira', 'Jogo de soquetes'] },
];

/* Mapa aninhado: categoria -> título da tarefa -> chave do tutorial.
   Evita colisão entre tarefas de mesmo nome em categorias diferentes
   (ex: "Remover manchas" existe em Pintura e em Limpeza). */
const TASK_TO_KEY = {
  eletrica: {
    'Trocar lâmpada': 'lampada', 'Trocar tomada': 'tomada', 'Trocar interruptor': 'interruptor',
    'Identificar disjuntor': 'disjuntor', 'Instalar luminária': 'luminaria', 'Entender o quadro de energia': 'quadro-energia',
  },
  encanamento: {
    'Desentupir pia': 'pia', 'Desentupir vaso sanitário': 'vaso', 'Trocar torneira': 'torneira',
    'Trocar sifão': 'sifao', 'Trocar vedação': 'vedacao', 'Identificar vazamentos': 'vazamentos',
  },
  gas: {
    'Trocar botijão de gás': 'botijao', 'Identificar vazamento de gás': 'vazamento-gas',
    'Acender churrasqueira': 'acender-churrasqueira', 'Limpar churrasqueira': 'limpar-churrasqueira',
    'Acender fogão corretamente': 'acender-fogao', 'Cuidados com gás': 'cuidados-gas',
  },
  pintura: {
    'Preparar uma parede': 'preparar-parede', 'Escolher tinta': 'escolher-tinta', 'Calcular quantidade de tinta': 'calcular-tinta',
    'Pintar parede': 'parede', 'Pintar teto': 'teto', 'Corrigir furos': 'corrigir-furos', 'Remover manchas': 'manchas-parede',
  },
  manutencao: {
    'Trocar fechadura': 'fechadura', 'Lubrificar dobradiças': 'lubrificar-dobradicas', 'Fixar objetos na parede': 'fixar-objetos',
    'Usar furadeira': 'usar-furadeira', 'Escolher broca': 'escolher-broca', 'Medir corretamente': 'medir', 'Instalar prateleiras': 'prateleiras',
  },
  moveis: {
    'Apertar parafusos': 'apertar-parafusos', 'Consertar gaveta': 'gaveta', 'Ajustar porta de armário': 'porta-armario',
    'Reparar dobradiça': 'reparar-dobradica', 'Montar móveis': 'montar-moveis', 'Consertar pequenos danos': 'pequenos-danos',
  },
  cozinha: {
    'Fazer arroz': 'arroz', 'Fazer feijão': 'feijao', 'Fazer macarrão': 'macarrao', 'Fazer ovo': 'ovo',
    'Fazer carne': 'carne', 'Fazer frango': 'frango', 'Fazer café': 'cafe', 'Fazer molho': 'molho',
    'Preparar uma refeição simples': 'refeicao-simples',
  },
  limpeza: {
    'Limpar banheiro': 'banheiro', 'Limpar cozinha': 'limpar-cozinha', 'Limpar fogão': 'limpar-fogao',
    'Limpar geladeira': 'geladeira', 'Limpar sofá': 'sofa', 'Remover manchas': 'manchas-limpeza', 'Organizar ferramentas': 'organizar-ferramentas',
  },
  carro: {
    'Trocar pneu': 'pneu', 'Calibrar pneus': 'calibrar-pneus', 'Fazer ligação auxiliar da bateria': 'bateria',
    'Verificar óleo': 'oleo', 'Verificar água do radiador': 'radiador', 'Identificar problemas básicos': 'problemas-basicos',
  },
};

/* ============================================================
   DATA — TUTORIAIS COMPLETOS (60 no total)
============================================================ */
const TUTORIALS = {
  /* ---------------- ELÉTRICA ---------------- */
  lampada: {
    key: 'lampada', category: 'eletrica', title: 'Trocar uma lâmpada',
    subtitle: 'Substitua uma lâmpada queimada com segurança, sem risco de choque.',
    dificuldade: 'facil', tempo: '5 minutos', custo: 'Baixo · R$ 5 – R$ 20',
    ferramentas: ['Escada ou banquinho, se necessário'],
    materiais: ['Lâmpada nova compatível com o soquete', 'Pano seco'],
    cuidados: 'Desligue o disjuntor do cômodo antes de tocar na instalação. Nunca troque uma lâmpada com o interruptor ligado.',
    passos: [
      { titulo: 'Desligue a energia', texto: 'Vá até o quadro e desligue o disjuntor do cômodo. Se não souber qual é, desligue o disjuntor geral.' },
      { titulo: 'Aguarde esfriar', texto: 'Se a lâmpada esteve acesa, espere de 2 a 3 minutos antes de tocar nela.' },
      { titulo: 'Remova a lâmpada antiga', texto: 'Gire no sentido anti-horário (soquete E27) ou solte os pinos (soquete bipino), segurando pela base, nunca pelo vidro.' },
      { titulo: 'Instale a nova lâmpada', texto: 'Encaixe e gire no sentido horário até firmar, sem forçar além do necessário.' },
      { titulo: 'Restabeleça a energia e teste', texto: 'Ligue o disjuntor novamente e acione o interruptor para confirmar que acendeu.' },
    ],
    dica: 'Leve a lâmpada antiga até a loja para garantir que a nova tenha o mesmo soquete e voltagem.',
    erros: ['Trocar a lâmpada ainda quente', 'Usar lâmpada com voltagem errada', 'Não desligar o disjuntor antes de mexer no bocal'],
    comoSaber: 'A lâmpada acende normalmente, sem piscar, ruído ou cheiro de queimado no soquete.',
  },
  tomada: {
    key: 'tomada', category: 'eletrica', title: 'Trocar uma tomada',
    subtitle: 'Substitua uma tomada quebrada ou desgastada com segurança.',
    dificuldade: 'intermediario', tempo: '20 a 30 minutos', custo: 'Baixo · R$ 10 – R$ 30',
    ferramentas: ['Chave de fenda', 'Chave Philips', 'Testador de tensão (opcional)'],
    materiais: ['Tomada nova compatível'],
    cuidados: 'Desligue o disjuntor do circuito antes de tocar nos fios. Confirme com um testador que não há energia.',
    passos: [
      { titulo: 'Desligue o disjuntor', texto: 'Localize e desligue o disjuntor do circuito correspondente.' },
      { titulo: 'Abra a caixa', texto: 'Remova o espelho e solte os parafusos que prendem a tomada.' },
      { titulo: 'Observe a fiação', texto: 'Puxe a tomada para fora e note a posição dos fios (fase, neutro, terra) antes de soltar.' },
      { titulo: 'Troque a tomada', texto: 'Solte os fios da antiga e conecte-os na nova, respeitando as mesmas posições.' },
      { titulo: 'Feche e religue', texto: 'Reinstale na caixa, recoloque o espelho e religue o disjuntor.' },
      { titulo: 'Teste', texto: 'Conecte um aparelho simples, como um carregador, para confirmar o funcionamento.' },
    ],
    dica: 'Tire uma foto dos fios antes de desconectar, para não errar a ordem na hora de remontar.',
    erros: ['Não desligar o disjuntor antes de mexer', 'Inverter fase e neutro', 'Deixar fios soltos dentro da caixa'],
    comoSaber: 'O aparelho testado liga normalmente e não há faísca ou aquecimento na tomada.',
  },
  interruptor: {
    key: 'interruptor', category: 'eletrica', title: 'Trocar um interruptor',
    subtitle: 'Substitua um interruptor quebrado ou solto na parede.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo · R$ 10 – R$ 25',
    ferramentas: ['Chave de fenda', 'Chave Philips'],
    materiais: ['Interruptor novo compatível'],
    cuidados: 'Desligue o disjuntor do circuito antes de começar.',
    passos: [
      { titulo: 'Desligue o disjuntor', texto: 'Corte a energia do circuito correspondente antes de tocar em qualquer fio.' },
      { titulo: 'Abra a caixa', texto: 'Remova o espelho e os parafusos que prendem o interruptor.' },
      { titulo: 'Observe a ligação', texto: 'Puxe o interruptor para fora e note como os fios estão conectados.' },
      { titulo: 'Troque o interruptor', texto: 'Solte os fios do antigo e conecte no novo, na mesma posição.' },
      { titulo: 'Feche e religue', texto: 'Reinstale na caixa, recoloque o espelho e religue o disjuntor.' },
      { titulo: 'Teste', texto: 'Acione o interruptor e confirme que a luz correspondente liga e desliga.' },
    ],
    dica: 'Interruptores simples têm só dois fios — mantenha o mesmo padrão de ligação do original.',
    erros: ['Deixar fios expostos tocando a caixa metálica', 'Fechar tudo sem testar antes'],
    comoSaber: 'A luz liga e desliga normalmente ao acionar o interruptor.',
  },
  disjuntor: {
    key: 'disjuntor', category: 'eletrica', title: 'Identificar o disjuntor certo',
    subtitle: 'Mapeie o quadro de energia para agir rápido em qualquer emergência.',
    dificuldade: 'facil', tempo: '10 minutos', custo: 'Nenhum',
    ferramentas: ['Lanterna (opcional)'],
    materiais: ['Etiquetas para identificar depois'],
    cuidados: 'Não abra o quadro se houver sinais de superaquecimento, como cheiro de queimado ou marcas escuras — chame um eletricista.',
    passos: [
      { titulo: 'Localize o quadro', texto: 'Geralmente fica perto da entrada de energia ou na área de serviço.' },
      { titulo: 'Teste um por vez', texto: 'Desligue um disjuntor de cada vez e observe qual cômodo ou tomada perde energia.' },
      { titulo: 'Confirme a área', texto: 'Peça para alguém avisar de outro cômodo, ou vá conferindo você mesmo.' },
      { titulo: 'Anote o mapeamento', texto: 'Escreva no próprio quadro qual disjuntor controla qual área da casa.' },
      { titulo: 'Religue tudo', texto: 'Ao final do teste, confirme que todos os disjuntores voltaram à posição ligada.' },
    ],
    dica: 'Faça esse mapeamento assim que se mudar para uma casa nova — economiza tempo em qualquer emergência futura.',
    erros: ['Testar vários disjuntores ao mesmo tempo, o que confunde qual é qual', 'Esquecer de religar algum depois do teste'],
    comoSaber: 'Você tem uma lista clara de qual disjuntor corresponde a cada cômodo ou circuito.',
  },
  luminaria: {
    key: 'luminaria', category: 'eletrica', title: 'Instalar uma luminária',
    subtitle: 'Substitua o plafon simples por uma luminária nova, com segurança.',
    dificuldade: 'intermediario', tempo: '30 a 45 minutos', custo: 'Médio · R$ 50 – R$ 200',
    ferramentas: ['Chave de fenda', 'Alicate', 'Furadeira, se for fixar na laje', 'Fita isolante'],
    materiais: ['Luminária nova', 'Buchas, se necessário'],
    cuidados: 'Desligue o disjuntor do circuito. Se a luminária for pesada, garanta um suporte firme na laje.',
    passos: [
      { titulo: 'Desligue o disjuntor', texto: 'Corte a energia do circuito correspondente.' },
      { titulo: 'Remova a antiga', texto: 'Retire a luminária ou o plafon atual, anotando a posição dos fios.' },
      { titulo: 'Fixe o suporte', texto: 'Prenda o suporte da luminária nova na laje ou parede, usando buchas se necessário.' },
      { titulo: 'Conecte os fios', texto: 'Ligue fase, neutro e terra seguindo o manual da luminária nova.' },
      { titulo: 'Finalize a montagem', texto: 'Prenda a luminária no suporte e feche a base.' },
      { titulo: 'Religue e teste', texto: 'Ligue o disjuntor novamente e acione o interruptor.' },
    ],
    dica: 'Para luminárias pesadas, teste o suporte puxando com força antes de soltar as mãos.',
    erros: ['Não checar o peso máximo suportado pela fixação', 'Deixar conexões frouxas dentro da base'],
    comoSaber: 'A luminária acende normalmente e está firme, sem balançar ao tocar.',
  },
  'quadro-energia': {
    key: 'quadro-energia', category: 'eletrica', title: 'Entender o quadro de energia',
    subtitle: 'Saiba para que serve cada parte do quadro e por que ele existe.',
    dificuldade: 'facil', tempo: '15 minutos de leitura', custo: 'Nenhum',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Nunca abra o quadro com as mãos molhadas nem remova a tampa frontal sem necessidade.',
    passos: [
      { titulo: 'Disjuntor geral', texto: 'É o que corta toda a energia da casa de uma vez.' },
      { titulo: 'Disjuntores individuais', texto: 'Cada um protege um circuito específico, como tomadas, chuveiro ou iluminação.' },
      { titulo: 'DR (dispositivo de corrente residual)', texto: 'Se houver, ele desliga a energia em caso de choque ou vazamento de corrente.' },
      { titulo: 'Por que um disjuntor "cai"', texto: 'Ele desarma para proteger a fiação de sobrecarga ou curto-circuito — é uma proteção, não um defeito em si.' },
      { titulo: 'Quando chamar um eletricista', texto: 'Se um disjuntor desarma repetidamente, não insista em religar — é sinal de problema na instalação.' },
    ],
    dica: 'O DR costuma ter um botão de teste ("test") — aperte uma vez por mês para confirmar que está funcionando.',
    erros: ['Ignorar um disjuntor que desarma sempre no mesmo aparelho, achando que é "normal"'],
    comoSaber: 'Você consegue explicar para outra pessoa o que cada disjuntor do seu quadro protege.',
  },

  /* ---------------- ENCANAMENTO ---------------- */
  pia: {
    key: 'pia', category: 'encanamento', title: 'Desentupir uma pia',
    subtitle: 'Resolva o escoamento lento ou parado sem precisar de encanador.',
    dificuldade: 'facil', tempo: '15 a 30 minutos', custo: 'Baixo · R$ 10 – R$ 40',
    ferramentas: ['Desentupidor (ventosa)', 'Balde', 'Luvas de borracha'],
    materiais: ['Água quente (não fervente)', 'Bicarbonato de sódio', 'Vinagre'],
    cuidados: 'Nunca misture produtos químicos de limpeza diferentes — a combinação pode liberar gases tóxicos.',
    passos: [
      { titulo: 'Remova o excesso', texto: 'Tire resíduos visíveis da grelha do ralo com um pano ou luva.' },
      { titulo: 'Despeje água quente', texto: 'Jogue um pouco de água quente diretamente no ralo para amolecer a gordura acumulada.' },
      { titulo: 'Aplique bicarbonato e vinagre', texto: 'Coloque meia xícara de bicarbonato, depois meia xícara de vinagre. Deixe agir por 10 minutos.' },
      { titulo: 'Use a ventosa', texto: 'Tampe o ladrão (buraco extra da pia) e bombeie a ventosa com força firme umas 10 vezes.' },
      { titulo: 'Enxágue e teste', texto: 'Jogue água quente novamente e observe se o escoamento voltou ao normal.' },
    ],
    dica: 'Se a pia continuar lenta mesmo depois disso, o entupimento provavelmente está no sifão — nesse caso é preciso desmontá-lo e limpar por dentro.',
    erros: ['Usar produtos muito ácidos em tubulações antigas', 'Bombear a ventosa sem tampar o ladrão', 'Ignorar o cheiro de esgoto, sinal de entupimento mais profundo'],
    comoSaber: 'A água escoa livremente, sem fazer bolhas nem voltar para a pia.',
  },
  vaso: {
    key: 'vaso', category: 'encanamento', title: 'Desentupir um vaso sanitário',
    subtitle: 'Resolva o entupimento sem precisar chamar ninguém.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo · R$ 15 – R$ 40',
    ferramentas: ['Desentupidor de vaso (ventosa grande)', 'Luvas'],
    materiais: ['Água quente', 'Detergente'],
    cuidados: 'Não use produtos químicos fortes junto com o desentupidor — o respingo pode causar queimaduras.',
    passos: [
      { titulo: 'Prepare-se', texto: 'Coloque luvas e, se a água estiver muito alta, retire um pouco com um recipiente.' },
      { titulo: 'Adicione detergente', texto: 'Despeje um pouco de detergente na água do vaso.' },
      { titulo: 'Use o desentupidor', texto: 'Encaixe cobrindo totalmente o ralo e bombeie com força de 10 a 15 vezes.' },
      { titulo: 'Puxe com força', texto: 'Na última bombeada, puxe para cima para criar sucção.' },
      { titulo: 'Teste', texto: 'Dê a descarga para verificar se o escoamento voltou ao normal.' },
    ],
    dica: 'Água quente (não fervente) ajuda a amolecer o entupimento antes de usar o desentupidor.',
    erros: ['Usar água fervente, que pode rachar a louça', 'Misturar produtos químicos diferentes'],
    comoSaber: 'A descarga escoa normalmente, sem subir o nível da água.',
  },
  torneira: {
    key: 'torneira', category: 'encanamento', title: 'Trocar uma torneira',
    subtitle: 'Substitua uma torneira velha ou vazando por uma nova.',
    dificuldade: 'intermediario', tempo: '40 a 60 minutos', custo: 'Médio · R$ 60 – R$ 250',
    ferramentas: ['Chave inglesa', 'Fita veda-rosca', 'Pano', 'Balde pequeno'],
    materiais: ['Torneira nova compatível com a bancada', 'Fita veda-rosca extra'],
    cuidados: 'Feche o registro de água do ambiente antes de começar. Mantenha um balde por perto para aparar a água residual.',
    passos: [
      { titulo: 'Feche o registro', texto: 'Localize o registro da peça ou o geral e feche completamente.' },
      { titulo: 'Escoe a água restante', texto: 'Abra a torneira antiga para liberar a pressão e a água que ainda está no cano.' },
      { titulo: 'Solte as conexões', texto: 'Com a chave inglesa, solte as porcas que prendem a torneira à bancada e à tubulação.' },
      { titulo: 'Remova e limpe a base', texto: 'Retire a torneira antiga e limpe os resíduos de vedação ao redor do furo.' },
      { titulo: 'Aplique fita veda-rosca', texto: 'Enrole a fita nas roscas novas, no sentido da rosca, de 4 a 6 voltas.' },
      { titulo: 'Instale a torneira nova', texto: 'Encaixe, alinhe e aperte as conexões com a chave inglesa, sem exagerar na força.' },
      { titulo: 'Abra o registro e teste', texto: 'Reabra o registro e observe as conexões por alguns minutos, checando vazamentos.' },
    ],
    dica: 'Aperte as conexões com firmeza, mas sem exagero — apertar demais pode rachar a rosca ou a base de porcelana.',
    erros: ['Esquecer de fechar o registro antes de começar', 'Não usar fita veda-rosca suficiente', 'Apertar as conexões tortas, forçando a rosca'],
    comoSaber: 'A água sai normalmente e não há gotejamento nas conexões depois de alguns minutos de uso.',
  },
  sifao: {
    key: 'sifao', category: 'encanamento', title: 'Trocar o sifão',
    subtitle: 'Substitua um sifão trincado ou muito sujo por dentro.',
    dificuldade: 'intermediario', tempo: '30 minutos', custo: 'Baixo a médio · R$ 20 – R$ 60',
    ferramentas: ['Chave inglesa ou alicate', 'Balde', 'Pano'],
    materiais: ['Sifão novo compatível', 'Fita veda-rosca'],
    cuidados: 'Coloque um balde embaixo antes de soltar qualquer conexão — sempre sobra água dentro do sifão.',
    passos: [
      { titulo: 'Prepare o local', texto: 'Feche o registro de água, se possível, e posicione o balde embaixo do sifão.' },
      { titulo: 'Solte as porcas', texto: 'Solte as que prendem o sifão à pia e ao cano de saída.' },
      { titulo: 'Remova e limpe', texto: 'Retire o sifão antigo e limpe os resíduos acumulados dentro dele, se for reaproveitar.' },
      { titulo: 'Aplique a fita', texto: 'Coloque fita veda-rosca nas roscas do sifão novo.' },
      { titulo: 'Instale o novo', texto: 'Encaixe e aperte as porcas manualmente, reforçando levemente com a chave.' },
      { titulo: 'Teste', texto: 'Abra a torneira e observe se há vazamento nas conexões.' },
    ],
    dica: 'Aperte só o suficiente para vedar — apertar demais pode rachar as porcas plásticas.',
    erros: ['Esquecer o balde e alagar o armário', 'Não alinhar corretamente os canos antes de apertar'],
    comoSaber: 'A água escoa normalmente e não há gotejamento nas conexões depois de alguns minutos.',
  },
  vedacao: {
    key: 'vedacao', category: 'encanamento', title: 'Trocar a vedação',
    subtitle: 'Resolva o gotejamento trocando o anel de vedação interno.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo · R$ 5 – R$ 20',
    ferramentas: ['Chave inglesa', 'Chave de fenda'],
    materiais: ['Anel de vedação (o-ring) ou courinho novo', 'Fita veda-rosca'],
    cuidados: 'Feche o registro antes de desmontar qualquer peça.',
    passos: [
      { titulo: 'Feche o registro', texto: 'Corte a água da peça antes de começar.' },
      { titulo: 'Desmonte a peça', texto: 'Abra a torneira ou registro até expor a vedação (o-ring ou courinho).' },
      { titulo: 'Remova a antiga', texto: 'Retire com cuidado, sem forçar a rosca.' },
      { titulo: 'Confira o tamanho', texto: 'Compare com a nova para garantir que é o mesmo tamanho.' },
      { titulo: 'Remonte', texto: 'Encaixe a vedação nova e remonte a peça na ordem inversa.' },
      { titulo: 'Teste', texto: 'Abra o registro e observe se o vazamento parou.' },
    ],
    dica: 'Leve a peça velha até a loja de materiais para garantir a compra do tamanho certo.',
    erros: ['Comprar vedação de tamanho errado', 'Remontar a peça torta'],
    comoSaber: 'Não há mais gotejamento no ponto onde a vedação foi trocada.',
  },
  vazamentos: {
    key: 'vazamentos', category: 'encanamento', title: 'Identificar vazamentos',
    subtitle: 'Descubra a origem de uma umidade ou conta de água alta.',
    dificuldade: 'facil', tempo: '20 minutos', custo: 'Nenhum',
    ferramentas: ['Lanterna', 'Pano seco'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Se o vazamento for perto de tomadas ou fiação elétrica, corte a energia do local antes de investigar.',
    passos: [
      { titulo: 'Observe manchas', texto: 'Procure sinais de umidade em paredes, tetos ou embaixo de pias.' },
      { titulo: 'Teste a área', texto: 'Seque bem o local e veja se a umidade volta em poucos minutos.' },
      { titulo: 'Cheque o hidrômetro', texto: 'Feche todos os registros e veja se ele continua girando — se sim, há vazamento na tubulação.' },
      { titulo: 'Verifique conexões', texto: 'Passe um pano seco em sifões, registros e mangueiras, procurando pontos úmidos.' },
      { titulo: 'Chame ajuda se necessário', texto: 'Se não encontrar a origem visível, o vazamento provavelmente está dentro da parede — chame um encanador.' },
    ],
    dica: 'O teste do hidrômetro é o mais confiável: feche tudo em casa e observe se o ponteiro continua se movendo.',
    erros: ['Ignorar manchas pequenas achando que "é só umidade"', 'Não checar o hidrômetro antes de descartar um vazamento oculto'],
    comoSaber: 'Você identificou a origem exata da umidade ou confirmou, pelo hidrômetro, se há ou não vazamento ativo.',
  },

  /* ---------------- GÁS E CHURRASQUEIRA ---------------- */
  botijao: {
    key: 'botijao', category: 'gas', title: 'Trocar o botijão de gás',
    subtitle: 'Faça a troca com segurança, checando vazamentos antes de usar.',
    dificuldade: 'intermediario', tempo: '10 minutos', custo: 'Nenhum, apenas a troca do vasilhame',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Botijão novo lacrado'],
    cuidados: 'Faça a troca em ambiente ventilado, longe de chamas ou fontes de calor. Nunca teste vazamento com fósforo ou isqueiro.',
    passos: [
      { titulo: 'Feche o registro', texto: 'Feche o registro do botijão antigo antes de desconectar.' },
      { titulo: 'Desconecte', texto: 'Retire a mangueira ou regulador do botijão vazio com cuidado.' },
      { titulo: 'Confira a vedação', texto: 'Verifique se o anel de borracha do regulador está em bom estado.' },
      { titulo: 'Conecte o novo', texto: 'Encaixe o regulador firmemente ao botijão novo.' },
      { titulo: 'Teste com água e sabão', texto: 'Abra o registro e passe água com sabão nas conexões — bolhas indicam vazamento.' },
      { titulo: 'Confirme e use', texto: 'Sem bolhas, o botijão está pronto para uso.' },
    ],
    dica: 'Guarde sempre o botijão em pé, em local ventilado e longe de fontes de calor ou eletricidade.',
    erros: ['Testar vazamento com fogo', 'Trocar o botijão em ambiente fechado', 'Usar mangueira ressecada ou vencida'],
    comoSaber: 'Não aparecem bolhas na água com sabão nas conexões, e o fogão acende normalmente.',
  },
  'vazamento-gas': {
    key: 'vazamento-gas', category: 'gas', title: 'Identificar vazamento de gás',
    subtitle: 'Reconheça os sinais e saiba agir com segurança.',
    dificuldade: 'avancado', tempo: '5 a 10 minutos', custo: 'Nenhum',
    ferramentas: ['Água com sabão'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'ATENÇÃO: se sentir cheiro forte de gás, não acenda luzes nem use celular no ambiente — vá direto para a seção de emergência "Deu ruim?".',
    passos: [
      { titulo: 'Reconheça o cheiro', texto: 'O odor forte, parecido com ovo podre, é adicionado de propósito para detecção.' },
      { titulo: 'Feche o registro', texto: 'Sem acender nada, feche o registro do botijão ou da central.' },
      { titulo: 'Ventile o ambiente', texto: 'Abra portas e janelas.' },
      { titulo: 'Localize o ponto', texto: 'Passe água com sabão nas conexões — bolhas indicam exatamente onde está o vazamento.' },
      { titulo: 'Busque ajuda se necessário', texto: 'Se não encontrar o ponto ou o cheiro persistir, saia do ambiente e chame a companhia de gás ou os Bombeiros (193).' },
    ],
    dica: 'Nunca tente consertar um vazamento sozinho se não conseguir identificar e estancar a origem rapidamente — priorize sair em segurança.',
    erros: ['Acender fósforo ou isqueiro para "procurar" o vazamento', 'Ignorar um cheiro fraco e recorrente'],
    comoSaber: 'Não há mais cheiro de gás no ambiente e a água com sabão não forma bolhas nas conexões.',
  },
  'acender-churrasqueira': {
    key: 'acender-churrasqueira', category: 'gas', title: 'Acender uma churrasqueira',
    subtitle: 'Prepare a brasa certa, sem produtos perigosos.',
    dificuldade: 'facil', tempo: '20 a 30 minutos até a brasa formar', custo: 'Baixo · R$ 20 – R$ 40',
    ferramentas: ['Isqueiro longo ou fósforos'],
    materiais: ['Carvão', 'Acendedor em gel próprio para churrasqueira', 'Jornal (opcional)'],
    cuidados: 'Nunca use álcool líquido ou gasolina para acender — o risco de explosão é alto. Use sempre acendedor próprio para churrasco.',
    passos: [
      { titulo: 'Monte a pirâmide', texto: 'Empilhe o carvão em formato de pirâmide na churrasqueira.' },
      { titulo: 'Adicione o acendedor', texto: 'Coloque o gel ou os cubos de acendimento entre os carvões.' },
      { titulo: 'Acenda', texto: 'Use um isqueiro longo, mantendo distância do fogo.' },
      { titulo: 'Aguarde a brasa', texto: 'Deixe queimar sem mexer por 15 a 20 minutos, até formar brasa esbranquiçada.' },
      { titulo: 'Espalhe', texto: 'Distribua a brasa de forma uniforme antes de colocar a carne.' },
    ],
    dica: 'A churrasqueira está pronta quando o carvão fica coberto por uma camada de cinza clara, sem mais chamas altas.',
    erros: ['Usar álcool líquido ou gasolina', 'Colocar a carne antes da brasa formar', 'Mexer o carvão cedo demais'],
    comoSaber: 'A brasa está uniforme, com calor constante, sem chamas grandes saindo do carvão.',
  },
  'limpar-churrasqueira': {
    key: 'limpar-churrasqueira', category: 'gas', title: 'Limpar a churrasqueira',
    subtitle: 'Remova gordura acumulada e prepare para o próximo uso.',
    dificuldade: 'facil', tempo: '30 a 40 minutos, com a churrasqueira fria', custo: 'Baixo',
    ferramentas: ['Escova de aço', 'Pano', 'Balde'],
    materiais: ['Água', 'Detergente', 'Bicarbonato de sódio (opcional)'],
    cuidados: 'Espere a churrasqueira esfriar completamente antes de limpar.',
    passos: [
      { titulo: 'Remova as cinzas', texto: 'Tire resíduos de carvão com uma pá ou escova.' },
      { titulo: 'Escove a grelha', texto: 'Use escova de aço para soltar a gordura queimada.' },
      { titulo: 'Lave a grelha', texto: 'Com água quente e detergente, ou deixe de molho com bicarbonato.' },
      { titulo: 'Limpe as paredes internas', texto: 'Passe um pano úmido para remover fuligem acumulada.' },
      { titulo: 'Seque bem', texto: 'Antes de guardar, para evitar ferrugem.' },
    ],
    dica: 'Limpar a grelha ainda morna (não quente) facilita a remoção da gordura grudada.',
    erros: ['Guardar a grelha úmida, o que enferruja rápido', 'Usar produtos abrasivos demais que danificam o revestimento'],
    comoSaber: 'A grelha está sem resíduos de gordura queimada e sem cheiro de fumaça acumulada.',
  },
  'acender-fogao': {
    key: 'acender-fogao', category: 'gas', title: 'Acender o fogão corretamente',
    subtitle: 'Um gesto simples, mas que merece atenção.',
    dificuldade: 'facil', tempo: '2 minutos', custo: 'Nenhum',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Se sentir cheiro de gás antes de acender, não force o acendimento — feche o registro e ventile o ambiente.',
    passos: [
      { titulo: 'Verifique a área', texto: 'Confirme que não há panos ou papel perto da boca do fogão.' },
      { titulo: 'Acione a chama', texto: 'Gire o botão da boca desejada enquanto aciona a chama ou o acendedor automático.' },
      { titulo: 'Confirme o acendimento', texto: 'Só solte o botão totalmente depois que a chama pegar.' },
      { titulo: 'Ajuste a intensidade', texto: 'Gire o botão para controlar o tamanho da chama.' },
      { titulo: 'Desligue com atenção', texto: 'Ao terminar, gire até a posição desligada e confirme que a chama apagou.' },
    ],
    dica: 'Se o fogo não acender em 3 a 4 segundos, feche o gás, espere um pouco e tente novamente — pode ter havido acúmulo de gás.',
    erros: ['Insistir muitas vezes seguidas sem a chama pegar', 'Deixar panos próximos à boca acesa'],
    comoSaber: 'A chama está acesa, com cor azul estável, e não há cheiro de gás no ambiente.',
  },
  'cuidados-gas': {
    key: 'cuidados-gas', category: 'gas', title: 'Cuidados com gás',
    subtitle: 'Hábitos simples que evitam a maioria dos acidentes domésticos.',
    dificuldade: 'facil', tempo: '10 minutos de leitura', custo: 'Nenhum',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Instale um detector de gás na cozinha, se possível — é um investimento barato que salva vidas.',
    passos: [
      { titulo: 'Feche ao viajar', texto: 'Sempre feche o registro do botijão ou da central antes de viajar ou ficar muito tempo fora.' },
      { titulo: 'Troque a mangueira', texto: 'Substitua a cada validade indicada na embalagem, mesmo sem sinal de desgaste.' },
      { titulo: 'Respeite a chama', texto: 'Nunca force a chama a ficar mais alta que o recomendado.' },
      { titulo: 'Ventile a cozinha', texto: 'Mantenha o ambiente arejado, especialmente sem exaustor.' },
      { titulo: 'Ensine todos em casa', texto: 'Todos devem reconhecer o cheiro de gás e saber o que fazer.' },
    ],
    dica: 'Guarde o número da sua companhia de gás em um lugar visível, junto com o dos Bombeiros (193).',
    erros: ['Ignorar mangueiras ressecadas ou rachadas', 'Guardar botijão reserva dentro de casa em ambiente fechado'],
    comoSaber: 'Todos em casa sabem onde fica o registro do gás e o que fazer em caso de vazamento.',
  },

  /* ---------------- PINTURA ---------------- */
  'preparar-parede': {
    key: 'preparar-parede', category: 'pintura', title: 'Preparar uma parede',
    subtitle: 'Deixe a superfície pronta para receber a tinta sem defeitos.',
    dificuldade: 'facil', tempo: '1 a 2 horas, mais secagem', custo: 'Baixo · R$ 20 – R$ 50',
    ferramentas: ['Espátula', 'Lixa', 'Pano'],
    materiais: ['Massa corrida', 'Lixa fina', 'Fita crepe'],
    cuidados: 'Use máscara ao lixar para não respirar a poeira da massa.',
    passos: [
      { titulo: 'Limpe a parede', texto: 'Remova poeira, teias e sujeira com um pano seco.' },
      { titulo: 'Verifique defeitos', texto: 'Observe furos, trincas ou bolhas na pintura antiga.' },
      { titulo: 'Preencha imperfeições', texto: 'Use a espátula com massa corrida.' },
      { titulo: 'Aguarde secar', texto: 'Siga o tempo indicado na embalagem, geralmente algumas horas.' },
      { titulo: 'Lixe', texto: 'Deixe a área lisa e nivelada com o resto da parede.' },
      { titulo: 'Limpe o pó', texto: 'Remova todo resíduo de lixa antes de aplicar qualquer tinta.' },
    ],
    dica: 'Uma parede bem preparada evita que a tinta nova "denuncie" imperfeições depois de seca.',
    erros: ['Pintar direto sobre poeira ou gordura', 'Não esperar a massa secar totalmente antes de lixar'],
    comoSaber: 'A parede está lisa ao toque, sem pó solto e sem marcas visíveis de reparo.',
  },
  'escolher-tinta': {
    key: 'escolher-tinta', category: 'pintura', title: 'Escolher a tinta certa',
    subtitle: 'Entenda tipos e acabamentos antes de comprar.',
    dificuldade: 'facil', tempo: '15 minutos de pesquisa', custo: 'Varia conforme o tipo escolhido',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Verifique sempre se o ambiente é interno ou externo — tintas erradas descascam rápido.',
    passos: [
      { titulo: 'Defina o ambiente', texto: 'Interno (quarto, sala) ou externo (fachada, muro).' },
      { titulo: 'Escolha o tipo', texto: 'Acrílica é mais durável e lavável; látex PVA é mais barata, para ambientes secos.' },
      { titulo: 'Escolha o acabamento', texto: 'Fosco disfarça imperfeições, acetinado equilibra, brilhante é mais fácil de limpar.' },
      { titulo: 'Considere a umidade', texto: 'Em banheiro e cozinha, prefira tintas com proteção antimofo.' },
      { titulo: 'Teste antes de comprar', texto: 'Compre uma lata pequena e teste a cor na parede antes da compra grande.' },
    ],
    dica: 'A luz do ambiente muda a percepção da cor — sempre teste um pedaço da tinta na parede antes de decidir.',
    erros: ['Usar tinta para área externa em ambiente interno', 'Escolher acabamento brilhante em parede cheia de imperfeições'],
    comoSaber: 'Você sabe exatamente o tipo e acabamento de tinta ideais para o ambiente que vai pintar.',
  },
  'calcular-tinta': {
    key: 'calcular-tinta', category: 'pintura', title: 'Calcular a quantidade de tinta',
    subtitle: 'Evite sobra ou falta de tinta no meio do serviço.',
    dificuldade: 'facil', tempo: '10 minutos', custo: 'Nenhum',
    ferramentas: ['Trena', 'Calculadora'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Sempre compre um pouco a mais — sobra de tinta é melhor que faltar no meio do serviço.',
    passos: [
      { titulo: 'Meça as paredes', texto: 'Anote a largura e a altura de cada parede a ser pintada.' },
      { titulo: 'Calcule a área', texto: 'Multiplique largura por altura de cada parede para achar a área em m².' },
      { titulo: 'Ajuste o total', texto: 'Some todas as áreas e subtraia janelas e portas.' },
      { titulo: 'Veja o rendimento', texto: 'Confira no rótulo da lata, geralmente 8 a 12 m² por litro e por demão.' },
      { titulo: 'Finalize a conta', texto: 'Divida a área total pelo rendimento e multiplique por 2, para as duas demãos.' },
    ],
    dica: 'Regra prática: para um quarto médio de 12 m² de piso, geralmente 1 lata de 18 litros é suficiente para duas demãos.',
    erros: ['Calcular só a área do piso em vez das paredes', 'Esquecer de contar as duas demãos no cálculo'],
    comoSaber: 'Você tem em mãos a quantidade de tinta suficiente para cobrir toda a área com duas demãos, sem excessos.',
  },
  parede: {
    key: 'parede', category: 'pintura', title: 'Pintar uma parede',
    subtitle: 'Dê um acabamento profissional à parede, do preparo à segunda demão.',
    dificuldade: 'intermediario', tempo: '1 dia, com secagem', custo: 'Médio · R$ 80 – R$ 300',
    ferramentas: ['Rolo de pintura', 'Bandeja', 'Pincel para cantos', 'Fita crepe', 'Lona ou plástico para o piso'],
    materiais: ['Tinta na cor escolhida', 'Massa corrida, se houver furos', 'Lixa fina'],
    cuidados: 'Garanta ventilação no ambiente durante a pintura e a secagem.',
    passos: [
      { titulo: 'Proteja o ambiente', texto: 'Cubra o piso e os rodapés com lona e fita crepe nas bordas.' },
      { titulo: 'Corrija imperfeições', texto: 'Preencha furos e trincas com massa corrida, deixe secar e lixe até ficar liso.' },
      { titulo: 'Aplique o fundo', texto: 'Se a parede for porosa ou tiver cor muito diferente, passe uma demão de selador.' },
      { titulo: 'Pinte os cantos', texto: 'Use o pincel para contornar cantos, rodapés e o teto antes de usar o rolo.' },
      { titulo: 'Aplique a primeira demão', texto: 'Passe o rolo em movimentos em "W" e depois espalhe de forma uniforme.' },
      { titulo: 'Aguarde secar e repita', texto: 'Espere o tempo indicado na lata, geralmente 4 horas, e aplique a segunda demão.' },
      { titulo: 'Remova a fita crepe', texto: 'Retire ainda com a tinta levemente úmida, puxando em ângulo.' },
    ],
    dica: 'Sempre faça o "W" com o rolo antes de espalhar — isso evita marcas de emenda entre as passadas.',
    erros: ['Pintar sobre buraco preenchido sem lixar', 'Aplicar a segunda demão antes da primeira secar', 'Remover a fita crepe só depois que a tinta seca totalmente'],
    comoSaber: 'A cor está uniforme, sem marcas de rolo ou falhas, e a superfície está seca ao toque.',
  },
  teto: {
    key: 'teto', category: 'pintura', title: 'Pintar o teto',
    subtitle: 'Trabalhe com segurança e sem marcas de rolo.',
    dificuldade: 'intermediario', tempo: '1 dia, com secagem', custo: 'Médio · R$ 60 – R$ 200',
    ferramentas: ['Rolo com cabo extensor', 'Bandeja', 'Pincel', 'Óculos de proteção'],
    materiais: ['Tinta para teto', 'Lona para proteger o chão'],
    cuidados: 'Use óculos de proteção — respingos de tinta no teto caem direto nos olhos.',
    passos: [
      { titulo: 'Proteja o ambiente', texto: 'Cubra móveis e piso com lona.' },
      { titulo: 'Corrija imperfeições', texto: 'Trate furos e defeitos como em qualquer parede.' },
      { titulo: 'Pinte os cantos', texto: 'Use o pincel para contornar a junção do teto com as paredes.' },
      { titulo: 'Aplique com o rolo', texto: 'Use o cabo extensor e trabalhe em faixas.' },
      { titulo: 'Siga a direção da luz', texto: 'Puxe o rolo na mesma direção da luz que entra no ambiente, para disfarçar marcas.' },
      { titulo: 'Repita a segunda demão', texto: 'Aguarde secar e aplique a demão final.' },
    ],
    dica: 'Trabalhe em faixas menores e vá completando aos poucos — tinta de teto seca rápido e pode marcar se você demorar entre uma passada e outra.',
    erros: ['Não usar óculos de proteção', 'Deixar acúmulo de tinta nas bordas com a parede'],
    comoSaber: 'O teto está com cor uniforme, sem marcas de rolo visíveis mesmo com luz direta.',
  },
  'corrigir-furos': {
    key: 'corrigir-furos', category: 'pintura', title: 'Corrigir furos na parede',
    subtitle: 'Deixe a parede lisa antes de repintar.',
    dificuldade: 'facil', tempo: '20 a 30 minutos, mais secagem', custo: 'Baixo · R$ 10 – R$ 20',
    ferramentas: ['Espátula pequena', 'Lixa fina'],
    materiais: ['Massa corrida ou massa rápida', 'Tinta para retoque'],
    cuidados: 'Em furos muito grandes, acima de 2 cm, pode ser necessário reforço com tela antes da massa.',
    passos: [
      { titulo: 'Limpe a área', texto: 'Remova poeira ou pedaços soltos ao redor do furo.' },
      { titulo: 'Preencha o furo', texto: 'Aplique massa corrida com a espátula, levemente acima do nível da parede.' },
      { titulo: 'Aguarde secar', texto: 'Siga o tempo indicado na embalagem.' },
      { titulo: 'Lixe', texto: 'Nivele perfeitamente com a parede ao redor.' },
      { titulo: 'Retoque a cor', texto: 'Use um pincel pequeno com a tinta da mesma cor da parede.' },
    ],
    dica: 'Guarde sempre um pouco da tinta usada na parede — facilita retoques futuros com a cor exata.',
    erros: ['Preencher o furo rente demais, o que afunda ao secar', 'Não lixar antes de pintar o retoque'],
    comoSaber: 'A área reparada está lisa ao toque e a cor do retoque não se destaca do resto da parede.',
  },
  'manchas-parede': {
    key: 'manchas-parede', category: 'pintura', title: 'Remover manchas da parede',
    subtitle: 'Trate manchas antes de decidir se é preciso repintar.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo',
    ferramentas: ['Pano', 'Esponja macia'],
    materiais: ['Água', 'Detergente neutro', 'Borracha escolar, para manchas leves de lápis'],
    cuidados: 'Teste o produto de limpeza em um canto escondido antes de aplicar na mancha visível.',
    passos: [
      { titulo: 'Identifique a mancha', texto: 'Gordura, mofo, lápis ou umidade pedem tratamentos diferentes.' },
      { titulo: 'Limpeza leve', texto: 'Passe um pano levemente úmido com água e detergente neutro.' },
      { titulo: 'Mofo', texto: 'Use uma solução de água com um pouco de água sanitária, com o ambiente ventilado.' },
      { titulo: 'Esfregue com cuidado', texto: 'Movimentos circulares suaves, sem encharcar a parede.' },
      { titulo: 'Seque e ventile', texto: 'Passe um pano limpo e deixe o ambiente arejar.' },
    ],
    dica: 'Se a mancha voltar depois de alguns dias, ela provavelmente vem de umidade por trás da parede — investigue a causa antes de repintar.',
    erros: ['Esfregar com força demais, podendo remover a tinta', 'Misturar água sanitária com outros produtos de limpeza'],
    comoSaber: 'A mancha não é mais visível e não retorna nos dias seguintes.',
  },

  /* ---------------- MANUTENÇÃO GERAL ---------------- */
  fechadura: {
    key: 'fechadura', category: 'manutencao', title: 'Trocar uma fechadura',
    subtitle: 'Substitua uma fechadura quebrada ou desgastada.',
    dificuldade: 'intermediario', tempo: '30 a 40 minutos', custo: 'Médio · R$ 40 – R$ 150',
    ferramentas: ['Chave Philips', 'Furadeira, se for modelo diferente', 'Martelo'],
    materiais: ['Fechadura nova compatível com o furo da porta'],
    cuidados: 'Confirme a medida do "espelho" (distância do centro do furo até a borda da porta) antes de comprar.',
    passos: [
      { titulo: 'Remova a antiga', texto: 'Solte os parafusos visíveis do miolo e da maçaneta.' },
      { titulo: 'Retire o conjunto', texto: 'Remova a parte interna e depois a externa.' },
      { titulo: 'Compare os tamanhos', texto: 'Confira formato e medida com a fechadura nova antes de instalar.' },
      { titulo: 'Encaixe a nova', texto: 'Alinhe o trinco com o furo da porta.' },
      { titulo: 'Fixe os parafusos', texto: 'Sem apertar demais, para não empenar a peça.' },
      { titulo: 'Teste', texto: 'Abra e feche a porta várias vezes, com e sem a chave.' },
    ],
    dica: 'Leve a fechadura antiga até a loja se não tiver certeza da medida — evita comprar o modelo errado.',
    erros: ['Comprar fechadura com espelho de tamanho diferente do furo existente', 'Apertar parafusos torto'],
    comoSaber: 'A porta tranca e destranca suavemente, sem travar ou forçar.',
  },
  'lubrificar-dobradicas': {
    key: 'lubrificar-dobradicas', category: 'manutencao', title: 'Lubrificar dobradiças',
    subtitle: 'Acabe com o ranger de portas em minutos.',
    dificuldade: 'facil', tempo: '5 a 10 minutos', custo: 'Baixo',
    ferramentas: ['Chave de fenda, se precisar remover a dobradiça'],
    materiais: ['Óleo lubrificante (WD-40 ou similar)', 'Pano'],
    cuidados: 'Não use óleo de cozinha — ele resseca e atrai sujeira com o tempo.',
    passos: [
      { titulo: 'Abra totalmente', texto: 'Abra a porta ou móvel para expor bem a dobradiça.' },
      { titulo: 'Aplique o óleo', texto: 'Algumas gotas de lubrificante no eixo da dobradiça.' },
      { titulo: 'Movimente', texto: 'Mexa a porta várias vezes para o óleo penetrar.' },
      { titulo: 'Limpe o excesso', texto: 'Remova o que escorrer com um pano.' },
      { titulo: 'Repita se necessário', texto: 'Nas demais dobradiças que rangem.' },
    ],
    dica: 'Faça essa manutenção a cada 6 meses em portas de uso frequente para evitar o ranger voltar.',
    erros: ['Usar óleo de cozinha ou vaselina, que resseca e gruma', 'Aplicar excesso que escorre e mancha o chão'],
    comoSaber: 'A porta abre e fecha sem ranger e sem travar.',
  },
  'fixar-objetos': {
    key: 'fixar-objetos', category: 'manutencao', title: 'Fixar objetos na parede',
    subtitle: 'Pendure quadros e objetos com segurança e firmeza.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo · R$ 10 – R$ 30',
    ferramentas: ['Furadeira', 'Nível', 'Trena', 'Chave de fenda'],
    materiais: ['Buchas e parafusos compatíveis com o tipo de parede'],
    cuidados: 'Identifique o tipo de parede (alvenaria, drywall) antes de escolher a bucha — usar a errada compromete a fixação.',
    passos: [
      { titulo: 'Marque o ponto', texto: 'Use trena e nível para marcar exatamente onde o objeto será fixado.' },
      { titulo: 'Escolha a bucha', texto: 'Compatível com o tipo de parede e com o peso do objeto.' },
      { titulo: 'Fure a parede', texto: 'Com a broca compatível com a bucha.' },
      { titulo: 'Insira bucha e parafuso', texto: 'Sem apertar demais.' },
      { titulo: 'Teste a firmeza', texto: 'Pendure o objeto e dê um leve puxão para confirmar.' },
    ],
    dica: 'Para objetos pesados como TVs, sempre busque pontos de alvenaria maciça, evitando áreas ocas ou frágeis.',
    erros: ['Usar bucha de plástico comum em drywall para objetos pesados', 'Não nivelar antes de furar'],
    comoSaber: 'O objeto está firme na parede, nivelado, e não se move ao ser levemente puxado.',
  },
  'usar-furadeira': {
    key: 'usar-furadeira', category: 'manutencao', title: 'Usar a furadeira',
    subtitle: 'Aprenda o básico para furar sem quebrar nada.',
    dificuldade: 'facil', tempo: '10 minutos de prática', custo: 'Nenhum, se já tiver a ferramenta',
    ferramentas: ['Furadeira', 'Broca compatível', 'Óculos de proteção'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Use óculos de proteção e verifique se não há fiação ou cano atrás do ponto de furo.',
    passos: [
      { titulo: 'Escolha a broca', texto: 'Correta para o material: concreto, madeira ou metal.' },
      { titulo: 'Encaixe a broca', texto: 'No mandril, apertando firmemente.' },
      { titulo: 'Marque o ponto', texto: 'Com lápis ou um risco leve.' },
      { titulo: 'Comece devagar', texto: 'Posicione perpendicular à superfície e inicie com velocidade baixa.' },
      { titulo: 'Aumente gradualmente', texto: 'Sem forçar o avanço.' },
      { titulo: 'Limpe o pó', texto: 'Retire a furadeira periodicamente para limpar o furo.' },
    ],
    dica: 'Para concreto, use o modo de "impacto" da furadeira, se disponível — facilita bastante o furo.',
    erros: ['Forçar a furadeira parada no mesmo ponto, o que superaquece a broca', 'Não usar óculos de proteção'],
    comoSaber: 'O furo tem a profundidade e o diâmetro certos, sem rachaduras ao redor.',
  },
  'escolher-broca': {
    key: 'escolher-broca', category: 'manutencao', title: 'Escolher a broca certa',
    subtitle: 'Cada material pede um tipo de broca diferente.',
    dificuldade: 'facil', tempo: '5 minutos', custo: 'Nenhum',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Usar a broca errada pode quebrá-la ou danificar a superfície.',
    passos: [
      { titulo: 'Concreto e alvenaria', texto: 'Use broca de vídea, com ponta cinza ou preta, mais resistente.' },
      { titulo: 'Madeira', texto: 'Use broca helicoidal comum ou broca chata para furos largos.' },
      { titulo: 'Metal', texto: 'Use broca de aço rápido (HSS), sempre com lubrificação leve.' },
      { titulo: 'Confira o diâmetro', texto: 'De acordo com o parafuso ou bucha que vai usar.' },
      { titulo: 'Organize', texto: 'Guarde as brocas por tipo e tamanho, para não misturar.' },
    ],
    dica: 'Se não tiver certeza do material da parede, uma broca de vídea funciona na maioria dos casos residenciais.',
    erros: ['Usar broca de madeira em concreto, que quebra rápido', 'Escolher diâmetro maior que a bucha'],
    comoSaber: 'A broca perfura a superfície sem esquentar demais nem quebrar.',
  },
  medir: {
    key: 'medir', category: 'manutencao', title: 'Medir corretamente',
    subtitle: 'A base de qualquer projeto bem-feito em casa.',
    dificuldade: 'facil', tempo: '10 minutos', custo: 'Nenhum',
    ferramentas: ['Trena', 'Nível', 'Lápis'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Meça sempre duas vezes antes de furar ou cortar qualquer coisa.',
    passos: [
      { titulo: 'Estique a trena', texto: 'Firme, sem dobras, do ponto inicial ao final.' },
      { titulo: 'Anote a medida', texto: 'Exata, incluindo frações de centímetro.' },
      { titulo: 'Confira o nível', texto: 'Garanta que a linha de referência está reta.' },
      { titulo: 'Marque o ponto', texto: 'Com lápis, de forma leve e visível.' },
      { titulo: 'Confirme antes de agir', texto: 'Meça uma segunda vez antes de furar ou cortar.' },
    ],
    dica: '"Meça duas vezes, corte uma" é a regra de ouro de qualquer projeto manual.',
    erros: ['Medir com a trena torta ou frouxa', 'Confiar "a olho" em vez de usar o nível'],
    comoSaber: 'As medidas batem em uma segunda conferência e o resultado final está alinhado e nivelado.',
  },
  prateleiras: {
    key: 'prateleiras', category: 'manutencao', title: 'Instalar prateleiras',
    subtitle: 'Ganhe espaço de armazenamento com uma fixação firme.',
    dificuldade: 'intermediario', tempo: '40 a 60 minutos', custo: 'Médio · R$ 40 – R$ 150',
    ferramentas: ['Furadeira', 'Nível', 'Trena', 'Chave de fenda'],
    materiais: ['Prateleira', 'Suportes', 'Buchas e parafusos compatíveis'],
    cuidados: 'Confirme o peso máximo suportado pela prateleira e pela parede antes de instalar.',
    passos: [
      { titulo: 'Marque a altura', texto: 'Use o nível para garantir uma linha reta.' },
      { titulo: 'Posicione os suportes', texto: 'Marque os pontos de furo na parede.' },
      { titulo: 'Fure e insira buchas', texto: 'Nos pontos marcados.' },
      { titulo: 'Fixe os suportes', texto: 'Sem apertar excessivamente os parafusos.' },
      { titulo: 'Encaixe a prateleira', texto: 'Sobre os suportes já fixados.' },
      { titulo: 'Teste o peso', texto: 'Coloque um peso leve antes de usar normalmente.' },
    ],
    dica: 'Para prateleiras longas, use pelo menos três pontos de fixação para evitar que ela entorte com o peso.',
    erros: ['Não nivelar antes de furar', 'Subestimar o peso que será colocado na prateleira'],
    comoSaber: 'A prateleira está nivelada, firme, e não cede ao receber o peso planejado.',
  },

  /* ---------------- MÓVEIS E REPAROS ---------------- */
  'apertar-parafusos': {
    key: 'apertar-parafusos', category: 'moveis', title: 'Apertar parafusos soltos',
    subtitle: 'Devolva a firmeza a um móvel que está balançando.',
    dificuldade: 'facil', tempo: '10 minutos', custo: 'Nenhum',
    ferramentas: ['Chave Philips ou de fenda', 'Parafusadeira, se tiver'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Não force parafusos em madeira já desgastada — isso pode aumentar o buraco e piorar a fixação.',
    passos: [
      { titulo: 'Identifique os frouxos', texto: 'Verifique todos os parafusos soltos do móvel.' },
      { titulo: 'Encaixe a chave', texto: 'Corretamente na cabeça do parafuso.' },
      { titulo: 'Aperte com firmeza', texto: 'Gire no sentido horário com pressão constante.' },
      { titulo: 'Se o furo alargou', texto: 'Preencha com um palito de madeira e cola antes de reinstalar.' },
      { titulo: 'Teste', texto: 'Balance levemente o móvel para conferir a estabilidade.' },
    ],
    dica: 'Aplicar uma gota de cola branca no parafuso antes de apertar ajuda a fixação em madeira desgastada.',
    erros: ['Forçar demais um parafuso que já não segura, alargando ainda mais o furo', 'Usar chave do tamanho errado'],
    comoSaber: 'O móvel está firme, sem balançar ou fazer ruído ao ser movido.',
  },
  gaveta: {
    key: 'gaveta', category: 'moveis', title: 'Consertar uma gaveta',
    subtitle: 'Resolva o emperramento ou a peça solta.',
    dificuldade: 'facil', tempo: '20 a 30 minutos', custo: 'Baixo',
    ferramentas: ['Chave de fenda', 'Lixa', 'Martelo pequeno'],
    materiais: ['Cola de madeira', 'Parafusos extras', 'Vela ou parafina'],
    cuidados: 'Retire a gaveta completamente antes de qualquer reparo, para trabalhar com mais segurança.',
    passos: [
      { titulo: 'Diagnostique o problema', texto: 'Trilho solto, madeira lascada ou deslizamento difícil.' },
      { titulo: 'Reforce peças soltas', texto: 'Reaperte parafusos ou cole partes rachadas.' },
      { titulo: 'Lubrifique os trilhos', texto: 'Passe um pouco de vela ou parafina se o deslizamento estiver difícil.' },
      { titulo: 'Verifique o alinhamento', texto: 'Confirme que os trilhos estão nivelados.' },
      { titulo: 'Teste', texto: 'Recoloque a gaveta e abra e feche várias vezes.' },
    ],
    dica: 'Parafina ou sabão em barra nos trilhos de madeira resolvem a maioria dos problemas de gaveta emperrada.',
    erros: ['Forçar a gaveta emperrada sem investigar a causa', 'Não deixar a cola secar antes de usar o móvel'],
    comoSaber: 'A gaveta abre e fecha suavemente, sem travar ou fazer ruído.',
  },
  'porta-armario': {
    key: 'porta-armario', category: 'moveis', title: 'Ajustar porta de armário',
    subtitle: 'Alinhe portas tortas ou desniveladas com pequenos ajustes.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Nenhum',
    ferramentas: ['Chave Philips'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Ajuste os parafusos aos poucos, testando o fechamento a cada pequena mudança.',
    passos: [
      { titulo: 'Observe o desalinhamento', texto: 'Veja se a porta está para cima, para baixo ou para os lados.' },
      { titulo: 'Localize os parafusos', texto: 'A maioria das dobradiças modernas tem regulagem de 3 eixos.' },
      { titulo: 'Ajuste na lateral', texto: 'Gire o parafuso correspondente para mover a porta para esquerda ou direita.' },
      { titulo: 'Ajuste a profundidade', texto: 'Controle o quanto a porta encosta no móvel.' },
      { titulo: 'Ajuste a altura', texto: 'Suba ou desça a porta com o parafuso vertical.' },
      { titulo: 'Teste a cada mudança', texto: 'Feche a porta e confira o alinhamento após cada ajuste.' },
    ],
    dica: 'Faça ajustes pequenos e teste sempre — meia volta no parafuso já muda bastante o alinhamento.',
    erros: ['Girar o parafuso errado sem entender sua função', 'Forçar a porta fechada em vez de ajustar a dobradiça'],
    comoSaber: 'A porta fecha alinhada com as demais, sem tocar ou deixar frestas irregulares.',
  },
  'reparar-dobradica': {
    key: 'reparar-dobradica', category: 'moveis', title: 'Reparar uma dobradiça',
    subtitle: 'Resolva folga, ranger ou quebra na dobradiça.',
    dificuldade: 'facil', tempo: '15 a 25 minutos', custo: 'Baixo · R$ 10 – R$ 30',
    ferramentas: ['Chave Philips', 'Martelo pequeno'],
    materiais: ['Dobradiça nova, se necessário', 'Parafusos extras'],
    cuidados: 'Sustente a porta ou móvel enquanto trabalha, para não cair durante o reparo.',
    passos: [
      { titulo: 'Diagnostique', texto: 'Veja se está apenas solta, quebrada ou só rangendo.' },
      { titulo: 'Se estiver solta', texto: 'Reaperte os parafusos ou substitua por parafusos maiores no mesmo furo.' },
      { titulo: 'Se o furo alargou', texto: 'Preencha com palito de madeira e cola antes de reaparafusar.' },
      { titulo: 'Se estiver quebrada', texto: 'Remova totalmente e substitua por uma nova do mesmo tamanho.' },
      { titulo: 'Teste', texto: 'Abra e feche a porta várias vezes após o reparo.' },
    ],
    dica: 'Leve a dobradiça quebrada até a loja para garantir a compra de um modelo idêntico.',
    erros: ['Reaparafusar no mesmo furo já desgastado sem reforço', 'Comprar dobradiça de tamanho diferente'],
    comoSaber: 'A porta abre e fecha alinhada, sem ranger ou ceder no peso.',
  },
  'montar-moveis': {
    key: 'montar-moveis', category: 'moveis', title: 'Montar móveis',
    subtitle: 'Siga o manual com atenção para um resultado firme.',
    dificuldade: 'intermediario', tempo: '1 a 3 horas, depende do móvel', custo: 'Nenhum, já incluso na compra',
    ferramentas: ['Chave Philips', 'Chave Allen, geralmente inclusa', 'Martelo de borracha'],
    materiais: ['Manual de montagem', 'Todas as peças e parafusos do kit'],
    cuidados: 'Separe e confira todas as peças antes de começar, comparando com a lista do manual.',
    passos: [
      { titulo: 'Organize as peças', texto: 'Abra a embalagem em um espaço amplo e separe por tipo.' },
      { titulo: 'Confira o kit', texto: 'Verifique se todas as peças e parafusos listados estão presentes.' },
      { titulo: 'Siga a ordem', texto: 'A sequência do manual importa para o encaixe final.' },
      { titulo: 'Aperte parcialmente', texto: 'Deixe os parafusos soltos até o móvel estar todo montado.' },
      { titulo: 'Confira o esquadro', texto: 'Veja se está tudo reto antes de apertar com força total.' },
      { titulo: 'Use o martelo certo', texto: 'Martelo de borracha para encaixes justos, nunca um martelo comum.' },
    ],
    dica: 'Monte sobre um pano ou papelão no chão para não riscar as peças nem o piso.',
    erros: ['Apertar parafusos com força total antes de conferir o esquadro do móvel', 'Pular passos do manual'],
    comoSaber: 'O móvel está estável, com todas as portas e gavetas alinhadas, sem partes soltas.',
  },
  'pequenos-danos': {
    key: 'pequenos-danos', category: 'moveis', title: 'Consertar pequenos danos',
    subtitle: 'Disfarce arranhões e lascas em móveis de madeira.',
    dificuldade: 'facil', tempo: '20 a 30 minutos', custo: 'Baixo · R$ 10 – R$ 30',
    ferramentas: ['Espátula pequena', 'Lixa fina', 'Pano'],
    materiais: ['Massa de madeira ou cera de reparo', 'Verniz ou tinta para retoque'],
    cuidados: 'Teste o produto de reparo em uma área escondida do móvel antes de aplicar no dano visível.',
    passos: [
      { titulo: 'Limpe a área', texto: 'Remova poeira e farpas soltas.' },
      { titulo: 'Arranhões leves', texto: 'Use cera de reparo na cor mais próxima da madeira.' },
      { titulo: 'Lascas ou buracos', texto: 'Preencha com massa de madeira usando a espátula.' },
      { titulo: 'Aguarde e lixe', texto: 'Deixe secar conforme a embalagem e lixe levemente até nivelar.' },
      { titulo: 'Finalize a cor', texto: 'Aplique verniz ou tinta de retoque, se necessário.' },
    ],
    dica: 'Guarde retalhos de verniz ou tinta usados na montagem original — facilita muito retoques futuros.',
    erros: ['Usar cor de retoque muito diferente do móvel', 'Não lixar antes de aplicar o acabamento final'],
    comoSaber: 'O reparo não se destaca à primeira vista e a superfície está lisa ao toque.',
  },

  /* ---------------- COZINHA BÁSICA ---------------- */
  arroz: {
    key: 'arroz', category: 'cozinha', title: 'Fazer arroz',
    subtitle: 'O básico da cozinha, do jeito que sempre fica soltinho.',
    dificuldade: 'facil', tempo: '25 minutos', custo: 'Baixo',
    ferramentas: ['Panela com tampa', 'Colher de pau', 'Copo medidor'],
    materiais: ['1 xícara de arroz', '2 xícaras de água', 'Sal a gosto', 'Óleo ou azeite', 'Alho e cebola (opcional)'],
    cuidados: 'Cuidado ao mexer a panela quente — use panos ou pegadores.',
    passos: [
      { titulo: 'Lave o arroz', texto: 'Lave em água corrente até a água sair mais clara. Isso tira o excesso de amido.' },
      { titulo: 'Refogue o tempero', texto: 'Se for usar, refogue alho e cebola picados no óleo por cerca de 1 minuto.' },
      { titulo: 'Adicione o arroz', texto: 'Junte o arroz escorrido e mexa por 1 minuto até os grãos ficarem translúcidos.' },
      { titulo: 'Acrescente água e sal', texto: 'Adicione a água na proporção 2 para 1 e tempere com sal.' },
      { titulo: 'Ferva e abaixe o fogo', texto: 'Assim que ferver, abaixe o fogo para o mínimo e tampe a panela.' },
      { titulo: 'Cozinhe sem mexer', texto: 'Deixe cozinhar por 15 a 18 minutos sem tirar a tampa nem mexer.' },
      { titulo: 'Descanse e sirva', texto: 'Desligue o fogo e deixe descansar 5 minutos antes de abrir e soltar com um garfo.' },
    ],
    dica: 'A proporção clássica é 1 xícara de arroz para 2 xícaras de água — funciona para quase qualquer quantidade.',
    erros: ['Mexer o arroz enquanto cozinha, o que empapa os grãos', 'Usar pouca água, deixando o arroz duro', 'Tirar a tampa antes da hora e perder o vapor'],
    comoSaber: 'Os grãos estão soltos, macios e não sobrou água no fundo da panela.',
  },
  feijao: {
    key: 'feijao', category: 'cozinha', title: 'Fazer feijão',
    subtitle: 'O acompanhamento clássico, macio e bem temperado.',
    dificuldade: 'facil', tempo: '40 minutos na pressão, 1h30 sem pressão', custo: 'Baixo',
    ferramentas: ['Panela de pressão (ou panela comum)', 'Colher de pau'],
    materiais: ['2 xícaras de feijão', 'Água', 'Sal', 'Alho', 'Cebola', 'Óleo', 'Folha de louro (opcional)'],
    cuidados: 'Ao abrir a panela de pressão, sempre solte a válvula e espere a pressão sair antes de destampar.',
    passos: [
      { titulo: 'Deixe de molho', texto: 'Pelo menos 4 horas, ou de um dia para o outro.' },
      { titulo: 'Cozinhe na pressão', texto: 'Escorra e coloque na panela com água cobrindo 3 dedos acima do feijão. Cozinhe 20 a 25 minutos após pegar pressão.' },
      { titulo: 'Despressurize', texto: 'Desligue, espere a pressão sair naturalmente e abra a panela.' },
      { titulo: 'Refogue o tempero', texto: 'Em outra panela, doure alho e cebola no óleo.' },
      { titulo: 'Junte tudo', texto: 'Adicione o feijão cozido com um pouco do caldo, tempere com sal.' },
      { titulo: 'Deixe apurar', texto: 'Cozinhe por mais 10 minutos em fogo baixo.' },
    ],
    dica: 'Deixar o feijão de molho reduz o tempo de cozimento e facilita a digestão.',
    erros: ['Abrir a panela de pressão sem soltar a válvula antes', 'Colocar sal antes do feijão amolecer, o que endurece os grãos'],
    comoSaber: 'Os grãos estão macios, o caldo está encorpado e o tempero apurado.',
  },
  macarrao: {
    key: 'macarrao', category: 'cozinha', title: 'Fazer macarrão',
    subtitle: 'O ponto certo, sem grudar e sem passar do tempo.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo',
    ferramentas: ['Panela grande', 'Escorredor'],
    materiais: ['Macarrão', 'Água', 'Sal', 'Óleo (opcional)', 'Molho a gosto'],
    cuidados: 'Cuidado ao escorrer a água fervente — use luvas ou pano e mantenha distância do vapor.',
    passos: [
      { titulo: 'Ferva bastante água', texto: 'Cerca de 1 litro para cada 100g de macarrão.' },
      { titulo: 'Tempere a água', texto: 'Adicione sal assim que ferver.' },
      { titulo: 'Adicione o macarrão', texto: 'Mexa nos primeiros segundos para não grudar.' },
      { titulo: 'Cozinhe pelo tempo certo', texto: 'Siga a embalagem, geralmente 8 a 12 minutos.' },
      { titulo: 'Teste o ponto', texto: 'Prove um fio para conferir se está al dente ou macio, como preferir.' },
      { titulo: 'Escorra e misture', texto: 'Escorra em uma peneira e misture com o molho na sequência.' },
    ],
    dica: 'Reserve um pouco da água do cozimento antes de escorrer — ela ajuda a encorpar o molho depois.',
    erros: ['Colocar pouca água, o que faz o macarrão grudar', 'Deixar o macarrão descansando na água depois de pronto'],
    comoSaber: 'O macarrão está macio por fora, com leve firmeza no centro, sem sabor de cru.',
  },
  ovo: {
    key: 'ovo', category: 'cozinha', title: 'Fazer ovo',
    subtitle: 'Frito, cozido ou mexido — no ponto que você preferir.',
    dificuldade: 'facil', tempo: '5 a 10 minutos', custo: 'Baixo',
    ferramentas: ['Frigideira ou panela pequena', 'Espátula'],
    materiais: ['Ovos', 'Óleo ou manteiga', 'Sal'],
    cuidados: 'Cuidado com respingos de óleo quente ao quebrar o ovo na frigideira.',
    passos: [
      { titulo: 'Ovo frito', texto: 'Aqueça óleo em fogo médio e quebre o ovo direto na frigideira.' },
      { titulo: 'Tempere e cozinhe', texto: 'Adicione sal e cozinhe até a clara firmar, virando se quiser a gema mais cozida.' },
      { titulo: 'Ovo cozido', texto: 'Coloque em panela com água cobrindo, leve ao fogo e cozinhe de 6 (mole) a 10 (duro) minutos após ferver.' },
      { titulo: 'Ovo mexido', texto: 'Bata com um garfo, tempere e despeje na frigideira quente com manteiga, mexendo sem parar.' },
      { titulo: 'Retire no ponto', texto: 'Tire do fogo assim que atingir o ponto desejado — o ovo continua cozinhando com o calor residual.' },
    ],
    dica: 'Para descascar ovo cozido com facilidade, coloque-o em água fria imediatamente após o cozimento.',
    erros: ['Fogo muito alto, que queima por fora e deixa cru por dentro', 'Deixar o ovo mexido no fogo até secar totalmente'],
    comoSaber: 'O ovo está no ponto desejado, sem partes cruas ou queimadas.',
  },
  carne: {
    key: 'carne', category: 'cozinha', title: 'Fazer carne',
    subtitle: 'Sele bem por fora e acerte o ponto por dentro.',
    dificuldade: 'facil', tempo: '20 a 30 minutos', custo: 'Médio',
    ferramentas: ['Frigideira ou panela', 'Pinça ou espátula'],
    materiais: ['Carne (bife, por exemplo)', 'Sal', 'Pimenta', 'Óleo', 'Alho (opcional)'],
    cuidados: 'Deixe a carne em temperatura ambiente por 10 minutos antes de fritar — carne gelada direto na frigideira cozinha desigual.',
    passos: [
      { titulo: 'Tempere', texto: 'Com sal e pimenta pouco antes de levar ao fogo.' },
      { titulo: 'Aqueça bem a frigideira', texto: 'Com um fio de óleo, em fogo alto.' },
      { titulo: 'Coloque a carne', texto: 'Sem lotar a frigideira, para selar bem.' },
      { titulo: 'Doure de um lado', texto: 'Sem mexer, depois vire uma única vez.' },
      { titulo: 'Cozinhe no ponto', texto: 'Mal passada, ao ponto ou bem passada, como preferir.' },
      { titulo: 'Deixe descansar', texto: 'Por 2 a 3 minutos antes de cortar, para os sucos redistribuírem.' },
    ],
    dica: 'Frigideira bem quente antes de colocar a carne é o segredo para selar sem soltar água.',
    erros: ['Virar a carne várias vezes seguidas', 'Temperar com sal com muita antecedência, o que resseca a carne', 'Lotar a frigideira'],
    comoSaber: 'A carne está dourada por fora, no ponto de cozimento desejado por dentro, e macia ao cortar.',
  },
  frango: {
    key: 'frango', category: 'cozinha', title: 'Fazer frango',
    subtitle: 'Frito ou assado, sempre bem cozido por dentro.',
    dificuldade: 'facil', tempo: '30 a 40 minutos', custo: 'Baixo a médio',
    ferramentas: ['Frigideira ou assadeira', 'Termômetro de cozinha (opcional)'],
    materiais: ['Frango (peito ou coxa)', 'Sal', 'Tempero a gosto', 'Óleo'],
    cuidados: 'O frango precisa atingir cocção completa por dentro — carne rosada ou com sangue não é segura para consumo.',
    passos: [
      { titulo: 'Tempere com antecedência', texto: 'Sal e temperos a gosto, de preferência com um tempo de descanso.' },
      { titulo: 'Frite', texto: 'Aqueça óleo na frigideira e cozinhe em fogo médio, virando a cada 4 a 5 minutos.' },
      { titulo: 'Ou asse', texto: 'Pré-aqueça o forno a 200°C e asse por 30 a 40 minutos, dependendo do corte.' },
      { titulo: 'Verifique o ponto', texto: 'Corte a peça mais grossa para checar se não há partes rosadas ou com sangue.' },
      { titulo: 'Finalize se necessário', texto: 'Se ainda estiver cru por dentro, volte ao fogo por mais alguns minutos.' },
    ],
    dica: 'Um corte no ponto mais grosso da carne é o jeito mais simples de checar se o frango está bem cozido, sem precisar de termômetro.',
    erros: ['Cortar o frango antes de terminar o cozimento e servir mesmo rosado', 'Usar fogo alto demais, que queima fora e deixa cru dentro'],
    comoSaber: 'A carne está branca por dentro, com suco claro ao espetar, e dourada por fora.',
  },
  cafe: {
    key: 'cafe', category: 'cozinha', title: 'Fazer café',
    subtitle: 'Um café encorpado, coado do jeito certo.',
    dificuldade: 'facil', tempo: '10 minutos', custo: 'Baixo',
    ferramentas: ['Coador ou cafeteira', 'Chaleira ou panela para ferver água'],
    materiais: ['Pó de café', 'Água', 'Filtro de papel, se usar coador'],
    cuidados: 'Cuidado ao manusear água quente perto do coador.',
    passos: [
      { titulo: 'Ferva a água', texto: 'Até quase o ponto de fervura, não precisa ferver muito forte.' },
      { titulo: 'Prepare o coador', texto: 'Coloque o filtro de papel e adicione o pó, cerca de 1 colher de sopa por xícara.' },
      { titulo: 'Abra o pó', texto: 'Despeje um pouco de água quente e espere alguns segundos.' },
      { titulo: 'Continue coando', texto: 'Despeje aos poucos, em movimentos circulares, até coar toda a água.' },
      { titulo: 'Sirva na hora', texto: 'Enquanto ainda está quente.' },
    ],
    dica: 'Despejar a água aos poucos, em vez de tudo de uma vez, deixa o café mais encorpado e menos amargo.',
    erros: ['Usar água fervendo com muita força, o que deixa o café mais amargo', 'Despejar toda a água de uma vez'],
    comoSaber: 'O café sai com aroma forte, sem borra passando pelo filtro, e com sabor equilibrado.',
  },
  molho: {
    key: 'molho', category: 'cozinha', title: 'Fazer molho',
    subtitle: 'Um molho de tomate simples e encorpado.',
    dificuldade: 'facil', tempo: '20 a 30 minutos', custo: 'Baixo',
    ferramentas: ['Panela', 'Colher de pau'],
    materiais: ['Tomate ou molho pronto', 'Alho', 'Cebola', 'Óleo ou azeite', 'Sal', 'Manjericão (opcional)'],
    cuidados: 'Cuidado com respingos ao refogar o tomate — o molho borbulha bastante.',
    passos: [
      { titulo: 'Pique o tempero', texto: 'Alho e cebola bem picados.' },
      { titulo: 'Refogue', texto: 'No azeite em fogo médio até dourar levemente.' },
      { titulo: 'Adicione o tomate', texto: 'Picado, ou o molho de tomate pronto.' },
      { titulo: 'Tempere e cozinhe', texto: 'Sal a gosto, fogo baixo por 15 a 20 minutos, mexendo de vez em quando.' },
      { titulo: 'Ajuste a acidez', texto: 'Se ficar muito ácido, adicione uma pitada de açúcar.' },
      { titulo: 'Finalize', texto: 'Com manjericão fresco, se desejar, antes de servir.' },
    ],
    dica: 'Cozinhar em fogo baixo e por mais tempo deixa o molho mais encorpado do que em fogo alto e rápido.',
    erros: ['Fogo alto demais, que queima o alho e amarga o molho', 'Não temperar aos poucos e acabar exagerando no sal'],
    comoSaber: 'O molho está encorpado, sem gosto ácido excessivo, e com o tempero equilibrado.',
  },
  'refeicao-simples': {
    key: 'refeicao-simples', category: 'cozinha', title: 'Preparar uma refeição simples',
    subtitle: 'Organize o tempo para servir tudo pronto ao mesmo tempo.',
    dificuldade: 'facil', tempo: '40 a 50 minutos', custo: 'Baixo a médio',
    ferramentas: ['Panela', 'Frigideira', 'Faca', 'Tábua de corte'],
    materiais: ['Arroz', 'Feijão ou outra proteína', 'Uma carne ou ovo', 'Uma salada ou legume'],
    cuidados: 'Organize o tempo de cozimento de cada item para que tudo fique pronto ao mesmo tempo.',
    passos: [
      { titulo: 'Comece pelo que demora mais', texto: 'Geralmente o arroz ou o feijão, se ainda não estiverem prontos.' },
      { titulo: 'Prepare a proteína', texto: 'Carne, frango ou ovo, enquanto o restante cozinha.' },
      { titulo: 'Prepare os vegetais', texto: 'Lave e corte, ou monte a salada.' },
      { titulo: 'Finalize por último', texto: 'O item mais rápido, para servir tudo quente.' },
      { titulo: 'Monte o prato', texto: 'Equilibrando arroz, proteína e um vegetal ou salada.' },
    ],
    dica: 'Planejar a ordem de preparo, do que demora mais para o que demora menos, é o segredo para servir tudo no ponto certo.',
    erros: ['Começar pelo item mais rápido e deixá-lo esfriar esperando o resto', 'Não provar o tempero antes de servir'],
    comoSaber: 'Todos os itens do prato estão no ponto e quentes na hora de servir, com tempero equilibrado.',
  },

  /* ---------------- LIMPEZA E ORGANIZAÇÃO ---------------- */
  banheiro: {
    key: 'banheiro', category: 'limpeza', title: 'Limpar o banheiro',
    subtitle: 'Um roteiro rápido para deixar tudo em ordem.',
    dificuldade: 'facil', tempo: '30 a 40 minutos', custo: 'Baixo',
    ferramentas: ['Escova sanitária', 'Pano', 'Luvas'],
    materiais: ['Detergente ou desinfetante', 'Água sanitária (opcional)', 'Esponja'],
    cuidados: 'Nunca misture água sanitária com produtos que contenham amônia ou outros produtos de limpeza — libera gases tóxicos.',
    passos: [
      { titulo: 'Organize o ambiente', texto: 'Retire objetos soltos e tapetes do chão.' },
      { titulo: 'Deixe o produto agir', texto: 'Aplique desinfetante no vaso e deixe alguns minutos antes de escovar.' },
      { titulo: 'Limpe as superfícies', texto: 'Pia, box e azulejos com esponja e detergente, enxaguando bem.' },
      { titulo: 'Escove o vaso', texto: 'Por dentro e dê a descarga.' },
      { titulo: 'Finalize o chão', texto: 'Limpe por último, de dentro para fora da porta.' },
      { titulo: 'Seque bem', texto: 'Para evitar mofo e cheiro de umidade.' },
    ],
    dica: 'Deixar o produto agir alguns minutos antes de esfregar rende uma limpeza muito mais eficiente com menos esforço.',
    erros: ['Misturar produtos de limpeza diferentes', 'Limpar o chão antes das superfícies, deixando a sujeira cair nele de novo'],
    comoSaber: 'O ambiente está sem manchas, com cheiro de limpo e sem umidade acumulada nos cantos.',
  },
  'limpar-cozinha': {
    key: 'limpar-cozinha', category: 'limpeza', title: 'Limpar a cozinha',
    subtitle: 'Elimine gordura e deixe tudo higienizado.',
    dificuldade: 'facil', tempo: '30 a 40 minutos', custo: 'Baixo',
    ferramentas: ['Pano', 'Esponja', 'Balde'],
    materiais: ['Detergente', 'Desengordurante', 'Água'],
    cuidados: 'Desligue aparelhos elétricos da tomada antes de limpar próximo a eles.',
    passos: [
      { titulo: 'Lave a louça primeiro', texto: 'Retire tudo da pia antes de limpar as superfícies.' },
      { titulo: 'Limpe as bancadas', texto: 'Pano úmido e detergente, removendo resíduos de alimentos.' },
      { titulo: 'Trate a gordura', texto: 'Use desengordurante perto do fogão e áreas mais sujas.' },
      { titulo: 'Limpe os eletrodomésticos', texto: 'Por dentro e por fora, com pano levemente úmido.' },
      { titulo: 'Finalize o chão', texto: 'Varra e passe pano por último.' },
    ],
    dica: 'Limpar a bancada logo após cozinhar, antes da gordura esfriar e grudar, poupa muito trabalho depois.',
    erros: ['Deixar gordura acumular por dias antes de limpar', 'Passar pano no chão antes das superfícies'],
    comoSaber: 'As superfícies estão sem gordura visível e sem cheiro de comida ou mofo.',
  },
  'limpar-fogao': {
    key: 'limpar-fogao', category: 'limpeza', title: 'Limpar o fogão',
    subtitle: 'Tire a gordura ressecada sem estragar o esmalte.',
    dificuldade: 'facil', tempo: '30 a 40 minutos', custo: 'Baixo',
    ferramentas: ['Esponja', 'Escova pequena', 'Pano'],
    materiais: ['Detergente', 'Desengordurante', 'Bicarbonato de sódio'],
    cuidados: 'Espere o fogão esfriar completamente antes de limpar.',
    passos: [
      { titulo: 'Remova as peças', texto: 'Grades e queimadores, se possível.' },
      { titulo: 'Deixe de molho', texto: 'As grades em água quente com detergente por 15 minutos.' },
      { titulo: 'Aplique desengordurante', texto: 'Na superfície do fogão, deixando agir alguns minutos.' },
      { titulo: 'Esfregue', texto: 'Com esponja, usando bicarbonato nas manchas mais difíceis.' },
      { titulo: 'Limpe os queimadores', texto: 'Com uma escova pequena, desentupindo os furinhos se necessário.' },
      { titulo: 'Seque e remonte', texto: 'Seque tudo antes de recolocar as peças.' },
    ],
    dica: 'Bicarbonato misturado com um pouco de água forma uma pasta ótima para tirar gordura ressecada sem arranhar o esmalte.',
    erros: ['Usar esponja de aço em superfícies esmaltadas, que risca', 'Limpar com o fogão ainda quente'],
    comoSaber: 'O fogão está sem manchas de gordura e os queimadores acendem com chama uniforme.',
  },
  geladeira: {
    key: 'geladeira', category: 'limpeza', title: 'Limpar a geladeira',
    subtitle: 'Elimine odores e organize por dentro.',
    dificuldade: 'facil', tempo: '40 a 60 minutos', custo: 'Baixo',
    ferramentas: ['Pano', 'Esponja macia'],
    materiais: ['Detergente neutro', 'Água morna', 'Bicarbonato de sódio'],
    cuidados: 'Não use produtos abrasivos ou faca para remover gelo — pode danificar o revestimento interno.',
    passos: [
      { titulo: 'Retire os alimentos', texto: 'E verifique a validade de cada um.' },
      { titulo: 'Remova as prateleiras', texto: 'As removíveis, lavando separadamente.' },
      { titulo: 'Limpe o interior', texto: 'Com pano e uma solução de água morna com bicarbonato.' },
      { titulo: 'Cuide das borrachas', texto: 'Limpe a vedação da porta, onde acumula mofo com frequência.' },
      { titulo: 'Seque tudo', texto: 'Antes de recolocar as prateleiras e os alimentos.' },
      { titulo: 'Finalize a parte externa', texto: 'Limpe alças e superfície externa por último.' },
    ],
    dica: 'Bicarbonato de sódio, além de limpar, ajuda a neutralizar odores — deixe um potinho aberto dentro da geladeira depois.',
    erros: ['Usar produtos com cheiro forte, que impregnam nos alimentos', 'Deixar a porta fechada durante a limpeza, o que espalha o mofo'],
    comoSaber: 'A geladeira está sem cheiro, sem manchas e as borrachas da porta estão limpas e sem mofo.',
  },
  sofa: {
    key: 'sofa', category: 'limpeza', title: 'Limpar o sofá',
    subtitle: 'Renove o tecido sem manchar ou mofar.',
    dificuldade: 'facil', tempo: '30 a 40 minutos', custo: 'Baixo',
    ferramentas: ['Aspirador de pó', 'Escova macia', 'Pano'],
    materiais: ['Detergente neutro ou produto específico para o tecido', 'Água'],
    cuidados: 'Teste qualquer produto de limpeza em uma área escondida do sofá antes de aplicar de forma visível.',
    passos: [
      { titulo: 'Aspire tudo', texto: 'Incluindo frestas e embaixo das almofadas.' },
      { titulo: 'Confira a etiqueta', texto: 'Veja se o tecido aceita água ou só limpeza a seco.' },
      { titulo: 'Aplique a solução', texto: 'Para tecidos que aceitam água, use detergente neutro com um pano úmido.' },
      { titulo: 'Esfregue suavemente', texto: 'Movimentos circulares, sem encharcar o tecido.' },
      { titulo: 'Seque e ventile', texto: 'Com pano seco, deixando ventilar bem antes de usar novamente.' },
    ],
    dica: 'Aspirar o sofá semanalmente evita acúmulo de poeira e ácaros, facilitando muito a limpeza profunda depois.',
    erros: ['Encharcar o tecido, o que pode manchar ou mofar por dentro', 'Ignorar a etiqueta de instruções do fabricante'],
    comoSaber: 'O sofá está sem manchas visíveis, sem cheiro de umidade e o tecido secou sem manchas de água.',
  },
  'manchas-limpeza': {
    key: 'manchas-limpeza', category: 'limpeza', title: 'Remover manchas do dia a dia',
    subtitle: 'Trate manchas em tecido e superfícies antes que fixem.',
    dificuldade: 'facil', tempo: '15 a 20 minutos', custo: 'Baixo',
    ferramentas: ['Pano', 'Escova macia'],
    materiais: ['Detergente neutro', 'Água', 'Vinagre ou bicarbonato'],
    cuidados: 'Aja rápido — manchas recentes saem muito mais fácil que manchas já secas e antigas.',
    passos: [
      { titulo: 'Identifique a mancha', texto: 'Gordura, tinta, vinho e outras pedem tratamentos diferentes.' },
      { titulo: 'Remova o excesso', texto: 'Com um pano seco, sem esfregar, para não espalhar.' },
      { titulo: 'Aplique a solução', texto: 'Água com detergente neutro, deixando agir alguns minutos.' },
      { titulo: 'Para gordura', texto: 'Use um pouco de bicarbonato antes de lavar.' },
      { titulo: 'Esfregue de fora para dentro', texto: 'Suavemente, para não espalhar a mancha.' },
      { titulo: 'Enxágue e seque', texto: 'Com pano úmido e deixe secar naturalmente.' },
    ],
    dica: 'Nunca use água quente em manchas de sangue ou ovo — o calor "cozinha" a proteína e fixa a mancha.',
    erros: ['Esfregar com força assim que a mancha aparece, o que espalha em vez de remover', 'Usar água quente na mancha errada'],
    comoSaber: 'A mancha não é mais visível, mesmo com a superfície seca e sob luz direta.',
  },
  'organizar-ferramentas': {
    key: 'organizar-ferramentas', category: 'limpeza', title: 'Organizar as ferramentas',
    subtitle: 'Monte um sistema simples para nunca mais perder nada.',
    dificuldade: 'facil', tempo: '30 a 40 minutos', custo: 'Baixo a médio',
    ferramentas: ['Caixa organizadora ou painel de parede'],
    materiais: ['Etiquetas', 'Ganchos, se for painel'],
    cuidados: 'Guarde ferramentas cortantes com a lâmina protegida, para evitar acidentes ao pegar outra coisa na caixa.',
    passos: [
      { titulo: 'Reúna tudo', texto: 'Junte as ferramentas espalhadas pela casa em um só lugar.' },
      { titulo: 'Separe por categoria', texto: 'Elétrica, hidráulica, corte, medição.' },
      { titulo: 'Escolha o sistema', texto: 'Caixa com compartimentos ou painel com ganchos na parede.' },
      { titulo: 'Etiquete', texto: 'Marque os compartimentos ou contornos, para saber onde cada uma volta.' },
      { titulo: 'Organize peças pequenas', texto: 'Parafusos e miudezas em potes separados e identificados.' },
    ],
    dica: 'Um painel de parede com o contorno desenhado de cada ferramenta facilita muito notar quando algo não foi guardado no lugar.',
    erros: ['Misturar ferramentas de tamanhos e tipos diferentes na mesma caixa', 'Guardar ferramentas molhadas, que enferrujam'],
    comoSaber: 'Você encontra qualquer ferramenta em menos de 30 segundos, e ela sempre volta ao mesmo lugar depois do uso.',
  },

  /* ---------------- CARRO E EMERGÊNCIAS ---------------- */
  pneu: {
    key: 'pneu', category: 'carro', title: 'Trocar um pneu',
    subtitle: 'Faça a troca com segurança na beira da estrada.',
    dificuldade: 'intermediario', tempo: '20 a 30 minutos', custo: 'Nenhum, se já tiver o estepe',
    ferramentas: ['Macaco', 'Chave de roda', 'Triângulo de sinalização'],
    materiais: ['Pneu estepe calibrado'],
    cuidados: 'Pare em local seguro, plano e visível, com o pisca-alerta ligado e o triângulo posicionado atrás do carro.',
    passos: [
      { titulo: 'Sinalize', texto: 'Estacione em local seguro e plano, ligue o pisca-alerta e posicione o triângulo.' },
      { titulo: 'Afrouxe os parafusos', texto: 'Ainda com o carro no chão, sem removê-los totalmente.' },
      { titulo: 'Levante o carro', texto: 'Posicione o macaco no ponto de apoio indicado no manual e eleve até o pneu sair do chão.' },
      { titulo: 'Troque o pneu', texto: 'Remova os parafusos e troque o pneu furado pelo estepe.' },
      { titulo: 'Abaixe o carro', texto: 'Rosqueie os parafusos manualmente antes de abaixar com o macaco.' },
      { titulo: 'Aperte com força', texto: 'Em sequência cruzada, já com a roda no chão.' },
    ],
    dica: 'Aperte os parafusos em sequência cruzada, não em círculo, para garantir que a roda fique bem centralizada.',
    erros: ['Ficar embaixo ou perto do carro apoiado só no macaco', 'Apertar os parafusos com o carro ainda no ar'],
    comoSaber: 'A roda está firme, sem folga, e o carro anda estável em baixa velocidade até chegar a um local para checar o pneu.',
  },
  'calibrar-pneus': {
    key: 'calibrar-pneus', category: 'carro', title: 'Calibrar os pneus',
    subtitle: 'Mantenha a pressão certa para segurança e economia.',
    dificuldade: 'facil', tempo: '10 a 15 minutos', custo: 'Baixo, geralmente gratuito no posto',
    ferramentas: ['Calibrador de pneus'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Calibre sempre com os pneus frios — pneus quentes de rodagem dão leitura errada.',
    passos: [
      { titulo: 'Confira a pressão recomendada', texto: 'Geralmente na etiqueta dentro da porta do motorista.' },
      { titulo: 'Abra a válvula', texto: 'Remova a tampinha da válvula do pneu.' },
      { titulo: 'Meça', texto: 'Encaixe o calibrador e observe a leitura atual.' },
      { titulo: 'Ajuste', texto: 'Adicione ou libere ar até atingir a pressão recomendada.' },
      { titulo: 'Feche a válvula', texto: 'Recoloque a tampinha.' },
      { titulo: 'Repita nos quatro pneus', texto: 'E também no estepe.' },
    ],
    dica: 'Calibre os pneus pelo menos uma vez por mês — pressão errada afeta o consumo de combustível e o desgaste do pneu.',
    erros: ['Calibrar com os pneus quentes, o que dá leitura maior que o real', 'Esquecer de checar o estepe'],
    comoSaber: 'Todos os pneus estão na pressão exata recomendada pelo fabricante.',
  },
  bateria: {
    key: 'bateria', category: 'carro', title: 'Fazer ligação auxiliar da bateria',
    subtitle: 'Ligue um carro com a bateria descarregada, com segurança.',
    dificuldade: 'intermediario', tempo: '15 a 20 minutos', custo: 'Nenhum',
    ferramentas: ['Cabos de ligação auxiliar ("chupeta")'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Nunca deixe os terminais dos cabos se tocarem, e siga a ordem exata de conexão para evitar faíscas.',
    passos: [
      { titulo: 'Posicione os carros', texto: 'O carro com bateria carregada próximo, sem os veículos se tocarem.' },
      { titulo: 'Conecte o positivo', texto: 'Cabo vermelho no polo positivo da bateria descarregada, depois na carregada.' },
      { titulo: 'Conecte o negativo', texto: 'Cabo preto no polo negativo da bateria carregada.' },
      { titulo: 'Aterre o outro lado', texto: 'A outra ponta do cabo preto em uma parte metálica do motor do carro descarregado, nunca na bateria.' },
      { titulo: 'Dê partida', texto: 'Ligue o carro com bateria carregada, espere alguns minutos, depois tente ligar o outro.' },
      { titulo: 'Desconecte na ordem inversa', texto: 'Começando pelo cabo preto.' },
    ],
    dica: 'Sempre desconecte os cabos na ordem inversa da conexão, começando pelo negativo.',
    erros: ['Conectar o negativo direto na bateria descarregada, com risco de faísca perto do gás da bateria', 'Inverter a ordem polo positivo e negativo'],
    comoSaber: 'O carro descarregado liga normalmente e mantém o motor funcionando sem os cabos.',
  },
  oleo: {
    key: 'oleo', category: 'carro', title: 'Verificar o óleo do motor',
    subtitle: 'Um hábito simples que evita problemas maiores.',
    dificuldade: 'facil', tempo: '5 a 10 minutos', custo: 'Nenhum',
    ferramentas: ['Pano ou papel toalha'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Verifique sempre com o motor frio e o carro em local plano.',
    passos: [
      { titulo: 'Localize a vareta', texto: 'Geralmente tem uma alça amarela ou laranja, sob o capô.' },
      { titulo: 'Limpe a vareta', texto: 'Puxe e limpe com um pano.' },
      { titulo: 'Reinsira e puxe de novo', texto: 'Coloque a vareta totalmente de volta e puxe novamente.' },
      { titulo: 'Observe o nível', texto: 'Deve estar entre as marcas mínima e máxima na ponta da vareta.' },
      { titulo: 'Observe a cor', texto: 'Deve ser âmbar a marrom escuro, não preto denso ou leitoso.' },
    ],
    dica: 'Faça essa checagem uma vez por mês e antes de viagens longas — é o item de manutenção mais simples e mais esquecido.',
    erros: ['Verificar com o motor quente, o que dá leitura incorreta', 'Completar óleo de tipo diferente do já usado no carro'],
    comoSaber: 'O nível de óleo está entre as marcas mínima e máxima, com cor e textura normais.',
  },
  radiador: {
    key: 'radiador', category: 'carro', title: 'Verificar a água do radiador',
    subtitle: 'Evite superaquecimento com uma checagem rápida.',
    dificuldade: 'facil', tempo: '5 a 10 minutos', custo: 'Nenhum',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Água ou aditivo para radiador, se precisar completar'],
    cuidados: 'Nunca abra a tampa do radiador ou do reservatório com o motor quente — o vapor sob pressão pode causar queimaduras graves.',
    passos: [
      { titulo: 'Localize o reservatório', texto: 'Com o motor frio, procure o recipiente translúcido com marcações min/max.' },
      { titulo: 'Observe o nível', texto: 'Através do próprio reservatório, sem precisar abrir nada.' },
      { titulo: 'Complete se necessário', texto: 'Se estiver abaixo do mínimo, adicione água ou aditivo próprio para radiador.' },
      { titulo: 'Feche bem', texto: 'A tampa do reservatório.' },
      { titulo: 'Fique atento a quedas frequentes', texto: 'Se o nível cair sempre, pode haver vazamento — leve o carro para revisão.' },
    ],
    dica: 'Prefira sempre aditivo específico para radiador em vez de água pura — ele protege contra corrosão e superaquecimento.',
    erros: ['Abrir a tampa com o motor quente', 'Completar com água gelada em motor ainda morno'],
    comoSaber: 'O nível está entre as marcas min e max, e não há sinais de vazamento embaixo do carro.',
  },
  'problemas-basicos': {
    key: 'problemas-basicos', category: 'carro', title: 'Identificar problemas básicos',
    subtitle: 'Reconheça sinais de alerta antes que virem um problema maior.',
    dificuldade: 'facil', tempo: '10 a 15 minutos de leitura', custo: 'Nenhum',
    ferramentas: ['Nenhuma ferramenta necessária'],
    materiais: ['Nenhum material necessário'],
    cuidados: 'Luzes de alerta vermelhas no painel indicam parar o carro assim que for seguro — não continue dirigindo ignorando o aviso.',
    passos: [
      { titulo: 'Preste atenção a ruídos', texto: 'Chiados podem indicar correia, rangidos podem indicar freios.' },
      { titulo: 'Observe as luzes do painel', texto: 'Amarelo pede atenção, vermelho pede parar com segurança.' },
      { titulo: 'Sinta o comportamento ao frear', texto: 'Se o carro puxa para um lado, pode ser freio ou alinhamento.' },
      { titulo: 'Verifique vazamentos', texto: 'No chão da garagem, cada cor de fluido indica uma origem diferente.' },
      { titulo: 'Acompanhe o consumo', texto: 'Um aumento repentino pode indicar problema no motor.' },
      { titulo: 'Anote os sintomas', texto: 'Quando acontece e como é o barulho, para informar ao mecânico com precisão.' },
    ],
    dica: 'Quanto mais detalhes você conseguir descrever ao mecânico, mais rápido e barato costuma ser o diagnóstico.',
    erros: ['Ignorar luzes de alerta por "achar que não é nada"', 'Continuar dirigindo com barulhos estranhos persistentes'],
    comoSaber: 'Você consegue descrever com clareza o sintoma observado, ajudando a agilizar qualquer diagnóstico profissional.',
  },
};

/* ============================================================
   DATA — FERRAMENTAS
============================================================ */
const TOOL_INFO = {
  'Martelo': { kit: 'básico', oQueE: 'Ferramenta de percussão com cabeça metálica e cabo.', paraQue: 'Cravar e remover pregos, e pequenos ajustes por impacto.', comoUsar: 'Segure pelo cabo, mantenha o pulso firme e bata com o centro da cabeça, olhando sempre para o alvo.', evitar: 'Bater com a lateral da cabeça, ou usar em parafusos — não é a ferramenta certa para isso.' },
  'Chave Philips': { kit: 'básico', oQueE: 'Chave de fenda em cruz, para parafusos com cabeça em "+".', paraQue: 'Apertar e soltar parafusos com fenda cruzada, os mais comuns em móveis e eletrônicos.', comoUsar: 'Encaixe a ponta completamente no parafuso antes de girar, com pressão constante.', evitar: 'Usar o tamanho errado — a ponta escorrega e arredonda a cabeça do parafuso.' },
  'Chave de fenda': { kit: 'básico', oQueE: 'Chave com ponta reta, para parafusos de fenda simples.', paraQue: 'Apertar, soltar e fazer pequenas alavancas.', comoUsar: 'Alinhe a ponta com a fenda do parafuso e gire com firmeza.', evitar: 'Usar como alavanca em superfícies delicadas, ou como talhadeira.' },
  'Alicate': { kit: 'básico', oQueE: 'Ferramenta de preensão com duas hastes articuladas.', paraQue: 'Segurar, dobrar ou cortar fios e pequenas peças.', comoUsar: 'Feche as pontas sobre o objeto e aplique pressão com as duas mãos.', evitar: 'Usar em fios energizados sem ter certeza de que a instalação está desligada.' },
  'Chave inglesa': { kit: 'básico', oQueE: 'Chave ajustável para porcas e conexões de tamanhos diferentes.', paraQue: 'Apertar e soltar conexões hidráulicas e porcas sextavadas.', comoUsar: 'Ajuste a abertura ao tamanho da peça girando o parafuso sem-fim, depois gire a chave.', evitar: 'Deixar a abertura folgada — isso arredonda os cantos da peça.' },
  'Fita veda-rosca': { kit: 'básico', oQueE: 'Fita de PTFE (teflon), branca e fina.', paraQue: 'Vedar roscas de conexões hidráulicas e evitar vazamentos.', comoUsar: 'Enrole a fita no sentido da rosca, de 4 a 6 voltas, esticando levemente.', evitar: 'Enrolar no sentido errado — a fita solta em vez de vedar.' },
  'Trena': { kit: 'básico', oQueE: 'Fita métrica retrátil.', paraQue: 'Medir distâncias, alturas e larguras.', comoUsar: 'Puxe a fita até o ponto desejado e trave, lendo a medida na régua.', evitar: 'Medir com a fita torta ou solta — a medida sai errada.' },
  'Nível': { kit: 'básico', oQueE: 'Instrumento com bolha de ar para checar alinhamento.', paraQue: 'Garantir que uma superfície está reta, na horizontal ou na vertical.', comoUsar: 'Apoie o nível na superfície e observe se a bolha fica centralizada entre as marcas.', evitar: 'Confiar "a olho" em instalações como prateleiras e quadros — pequenos desníveis ficam visíveis.' },
  'Furadeira': { kit: 'intermediário', oQueE: 'Ferramenta elétrica giratória para perfurar superfícies.', paraQue: 'Fazer furos em parede, madeira ou metal para fixações.', comoUsar: 'Encaixe a broca correta, marque o ponto e fure com velocidade constante, sem forçar.', evitar: 'Furar sem óculos de proteção, ou sem saber o que existe atrás da parede.' },
  'Parafusadeira': { kit: 'intermediário', oQueE: 'Ferramenta elétrica para apertar e soltar parafusos.', paraQue: 'Montar móveis e fixar parafusos com rapidez e menos esforço.', comoUsar: 'Escolha a ponta correta, ajuste o torque e pressione o gatilho com firmeza controlada.', evitar: 'Usar torque alto demais em madeira fina — o parafuso pode rasgar o material.' },
  'Jogo de soquetes': { kit: 'intermediário', oQueE: 'Conjunto de encaixes para porcas e parafusos de tamanhos diferentes.', paraQue: 'Apertar e soltar porcas com mais torque e precisão que uma chave comum.', comoUsar: 'Escolha o soquete do tamanho exato da porca e encaixe na catraca.', evitar: 'Usar soquete maior que a porca — ele desliza e arredonda os cantos.' },
};

/* ============================================================
   DATA — EMERGÊNCIAS
============================================================ */
const EMERGENCIES = [
  { id: 'agua', title: 'Vazamento de água', icon: Droplet, danger: false,
    passos: ['Feche o registro de água mais próximo ou o geral.', 'Afaste aparelhos elétricos do local molhado.', 'Seque o local com panos para conter o estrago.', 'Se o vazamento for grande ou dentro da parede, chame um encanador.'] },
  { id: 'gas', title: 'Cheiro de gás', icon: Flame, danger: true,
    passos: ['Não acenda luzes nem use aparelhos elétricos ou celular no local.', 'Feche o registro do botijão ou da central de gás.', 'Abra portas e janelas para ventilar o ambiente.', 'Saia do local e ligue para a companhia de gás ou os Bombeiros (193) de um lugar seguro.'] },
  { id: 'energia', title: 'Falta de energia', icon: Zap, danger: false,
    passos: ['Verifique se a falta é só na sua casa ou na rua toda.', 'Olhe o quadro de disjuntores — se algum desarmou, aguarde alguns minutos antes de religar.', 'Se desarmar de novo, pode haver curto-circuito: não insista, chame um eletricista.', 'Em falta geral na rua, contate a distribuidora de energia da sua região.'] },
  { id: 'vaso', title: 'Vaso transbordando', icon: Droplet, danger: false,
    passos: ['Feche o registro de água do vaso, geralmente atrás ou embaixo dele.', 'Não dê mais descargas até resolver.', 'Com luvas, remova o excesso de água com um balde se necessário.', 'Se persistir, pode ser entupimento na tubulação — chame um encanador.'] },
  { id: 'cano', title: 'Cano estourado', icon: Droplet, danger: false,
    passos: ['Feche o registro geral de água imediatamente.', 'Afaste móveis e aparelhos elétricos da área molhada.', 'Fotografe o estrago, caso precise acionar um seguro.', 'Chame um encanador — não tente vedar um cano sob pressão sozinho.'] },
  { id: 'porta', title: 'Porta trancada', icon: DoorClosed, danger: false,
    passos: ['Verifique se há outra entrada disponível, como janela ou porta dos fundos.', 'Não force a fechadura — isso pode danificá-la ainda mais.', 'Procure um chaveiro de confiança.', 'Para o futuro, deixe uma cópia reserva da chave com alguém próximo.'] },
  { id: 'incendio', title: 'Princípio de incêndio', icon: Flame, danger: true,
    passos: ['Afaste-se e avalie o tamanho do fogo antes de agir.', 'Se for pequeno e seguro, abafe com um pano úmido (nunca água em fogo de gordura ou elétrico).', 'Corte a energia do ambiente, se possível.', 'Se o fogo crescer, saia imediatamente e ligue para os Bombeiros (193).'] },
  { id: 'vidro', title: 'Vidro quebrado', icon: XCircle, danger: false,
    passos: ['Afaste pessoas e animais da área.', 'Calce sapatos antes de se aproximar.', 'Recolha os cacos maiores com luvas e os menores com vassoura e pá — nunca com a mão.', 'Descarte em um recipiente rígido e identificado, como uma caixa de papelão.'] },
];

/* ============================================================
   SUBCOMPONENTES
============================================================ */
function Stamp({ level }) {
  const map = {
    facil: { label: 'FÁCIL', color: C.ok },
    intermediario: { label: 'INTERMEDIÁRIO', color: C.amber },
    avancado: { label: 'AVANÇADO', color: C.danger },
  };
  const s = map[level];
  return (
    <div
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        border: `2px dashed ${s.color}`, color: s.color,
        padding: '4px 10px', borderRadius: 6,
        fontFamily: DISPLAY, fontSize: 12, letterSpacing: 1.5,
        transform: 'rotate(-2deg)', fontWeight: 600,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: 99, background: s.color }} />
      {s.label}
    </div>
  );
}

function PillStat({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
      <Icon size={15} color={C.amber} />
      <span style={{ color: C.textMuted, fontFamily: BODY, fontSize: 12.5 }}>{label}</span>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-2 mb-2.5 mt-6">
      <span style={{ width: 3, height: 14, background: C.amber, display: 'inline-block' }} />
      <h3 style={{ fontFamily: DISPLAY, color: C.text, fontSize: 14, letterSpacing: 1.2, textTransform: 'uppercase' }}>{children}</h3>
    </div>
  );
}

function TopBar({ title, onBack, right }) {
  return (
    <div className="flex items-center justify-between px-4 pt-5 pb-3 sticky top-0 z-20" style={{ background: C.bg, borderBottom: `1px solid ${C.border}` }}>
      <div className="flex items-center gap-3 min-w-0">
        {onBack && (
          <button onClick={onBack} className="flex items-center justify-center rounded-full flex-shrink-0" style={{ width: 34, height: 34, background: C.bgCard, border: `1px solid ${C.border}` }}>
            <ArrowLeft size={16} color={C.text} />
          </button>
        )}
        <h1 className="truncate" style={{ fontFamily: DISPLAY, color: C.text, fontSize: 17, letterSpacing: 0.5, textTransform: 'uppercase' }}>{title}</h1>
      </div>
      {right}
    </div>
  );
}

/* ============================================================
   APP
============================================================ */
export default function App() {
  const [screen, setScreen] = useState('home');
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeTutorial, setActiveTutorial] = useState(null);
  const [activeTool, setActiveTool] = useState(null);
  const [activeEmergency, setActiveEmergency] = useState(null);
  const [comingSoon, setComingSoon] = useState(null);
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [completed, setCompleted] = useState([]);

  const goHome = () => { setScreen('home'); setActiveCategory(null); setActiveTutorial(null); setActiveTool(null); setActiveEmergency(null); setComingSoon(null); };

  const openTask = (cat, taskTitle) => {
    if (cat.id === 'ferramentas' && TOOL_INFO[taskTitle]) {
      setActiveTool(taskTitle); setScreen('tool'); return;
    }
    const key = TASK_TO_KEY[cat.id] && TASK_TO_KEY[cat.id][taskTitle];
    if (key && TUTORIALS[key]) {
      setActiveTutorial(key); setScreen('tutorial'); return;
    }
    setComingSoon(taskTitle); setScreen('comingSoon');
  };

  const toggleFav = (key) => setFavorites((f) => f.includes(key) ? f.filter((k) => k !== key) : [...f, key]);
  const toggleDone = (key) => setCompleted((c) => c.includes(key) ? c : [...c, key]);

  /* ---------- BUSCA ---------- */
  const SYNONYMS = [
    { kw: ['entupid'], cat: 'encanamento', title: 'Desentupir pia' },
    { kw: ['pintar meu quarto', 'quero pintar', 'pintar a parede'], cat: 'pintura', title: 'Pintar parede' },
    { kw: ['como faco arroz', 'fazer arroz'], cat: 'cozinha', title: 'Fazer arroz' },
    { kw: ['vazando', 'pingando', 'gotejando'], cat: 'encanamento', title: 'Trocar torneira' },
    { kw: ['prateleira'], cat: 'manutencao', title: 'Instalar prateleiras' },
    { kw: ['chuveiro'], cat: 'encanamento', title: 'Trocar torneira' },
    { kw: ['cheiro de gas', 'vazamento de gas'], cat: 'gas', title: 'Identificar vazamento de gás' },
  ];

  const runSearch = (q) => {
    const nq = norm(q);
    if (!nq) return [];
    const results = [];
    const seen = new Set();
    const add = (cat, title, isEmergency) => {
      const idKey = (isEmergency ? 'e:' : 't:') + cat + ':' + title;
      if (seen.has(idKey)) return;
      seen.add(idKey);
      results.push({ cat, title, isEmergency });
    };
    CATEGORIES.forEach((cat) => {
      cat.tasks.forEach((t) => { if (norm(t).includes(nq) || norm(cat.name).includes(nq)) add(cat.id, t, false); });
    });
    EMERGENCIES.forEach((e) => { if (norm(e.title).includes(nq)) add('emergencia', e.title, true); });
    SYNONYMS.forEach((s) => { if (s.kw.some((k) => nq.includes(norm(k)))) add(s.cat, s.title, false); });
    return results;
  };

  /* ---------- ESTATÍSTICAS DE PROGRESSO ---------- */
  const totalDemo = Object.keys(TUTORIALS).length;
  const pct = Math.round((completed.length / totalDemo) * 100);
  const achievements = [
    { id: 'a1', label: 'Primeira tarefa', done: completed.length >= 1 },
    { id: 'a2', label: 'Primeiro reparo', done: completed.some((k) => ['lampada', 'pia', 'torneira', 'tomada', 'interruptor'].includes(k)) },
    { id: 'a3', label: 'Primeira receita', done: completed.some((k) => ['arroz', 'feijao', 'macarrao', 'ovo', 'carne', 'frango', 'cafe', 'molho', 'refeicao-simples'].includes(k)) },
    { id: 'a4', label: 'Primeiro projeto', done: completed.some((k) => ['parede', 'teto', 'preparar-parede'].includes(k)) },
    { id: 'a5', label: 'Mestre das ferramentas', done: completed.length >= 20 },
    { id: 'a6', label: 'Homem da Casa', done: completed.length === totalDemo },
  ];

  /* ============================================================
     TELAS
  ============================================================ */
  const renderHome = () => (
    <div className="pb-4">
      <div className="px-5 pt-8 pb-5">
        <p style={{ fontFamily: BODY, color: C.amber, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 600 }}>Não sabe fazer?</p>
        <h1 style={{ fontFamily: DISPLAY, color: C.text, fontSize: 30, lineHeight: 1.05, letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 4 }}>
          Manual do<br />Homem da Casa
        </h1>
        <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 13.5, marginTop: 8 }}>Aprenda e faça você mesmo, passo a passo.</p>
      </div>

      <div className="px-5">
        <button
          onClick={() => { setScreen('search'); }}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl"
          style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
        >
          <Search size={17} color={C.textMuted} />
          <span style={{ fontFamily: BODY, color: C.textFaint, fontSize: 14 }}>O que você precisa fazer?</span>
        </button>
      </div>

      <div className="px-5 mt-4">
        <button
          onClick={() => setScreen('emergency')}
          className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl"
          style={{ background: 'linear-gradient(90deg, #3A1E15, #2A150F)', border: `1px solid ${C.danger}` }}
        >
          <div className="flex items-center gap-3">
            <Siren size={18} color={C.danger} />
            <span style={{ fontFamily: DISPLAY, color: C.text, fontSize: 14, letterSpacing: 1, textTransform: 'uppercase' }}>Deu ruim? Ação rápida</span>
          </div>
          <ChevronRight size={16} color={C.danger} />
        </button>
      </div>

      <SectionLabelPad>Categorias</SectionLabelPad>
      <div className="px-5 grid grid-cols-2 gap-3">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setScreen('category'); }}
              className="text-left rounded-2xl p-3.5 flex flex-col gap-3"
              style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
            >
              <div className="flex items-center justify-center rounded-xl" style={{ width: 38, height: 38, background: `${cat.color}22` }}>
                <Icon size={18} color={cat.color} />
              </div>
              <div>
                <p style={{ fontFamily: DISPLAY, color: C.text, fontSize: 13.5, letterSpacing: 0.3, lineHeight: 1.2, textTransform: 'uppercase' }}>{cat.name}</p>
                <p style={{ fontFamily: BODY, color: C.textFaint, fontSize: 11, marginTop: 3 }}>{cat.tasks.length} tarefas</p>
              </div>
            </button>
          );
        })}
      </div>

      <SectionLabelPad>Kit básico do homem da casa</SectionLabelPad>
      <div className="px-5">
        <button
          onClick={() => { setActiveCategory('ferramentas'); setScreen('category'); }}
          className="w-full flex items-center justify-between px-4 py-4 rounded-2xl"
          style={{ background: `${C.amber}14`, border: `1px solid ${C.amberDark}` }}
        >
          <div className="flex items-center gap-3">
            <Hammer size={18} color={C.amber} />
            <div className="text-left">
              <p style={{ fontFamily: DISPLAY, color: C.text, fontSize: 13.5, letterSpacing: 0.5, textTransform: 'uppercase' }}>Ver ferramentas essenciais</p>
              <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 11.5, marginTop: 2 }}>O que ter em casa e para que serve</p>
            </div>
          </div>
          <ChevronRight size={16} color={C.amber} />
        </button>
      </div>
    </div>
  );

  const renderSearch = () => {
    const results = runSearch(query);
    return (
      <div className="pb-4">
        <TopBar title="Buscar" onBack={goHome} />
        <div className="px-4 pt-4">
          <div className="flex items-center gap-2 px-3.5 py-3 rounded-2xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
            <Search size={16} color={C.textMuted} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex: minha pia está entupida"
              className="w-full bg-transparent outline-none"
              style={{ fontFamily: BODY, color: C.text, fontSize: 14 }}
            />
            {query && (
              <button onClick={() => setQuery('')}><X size={15} color={C.textFaint} /></button>
            )}
          </div>

          {!query && (
            <div className="mt-4 flex flex-wrap gap-2">
              {['Como trocar uma lâmpada?', 'Como desentupir uma pia?', 'Minha torneira está vazando', 'Como fazer arroz?'].map((ex) => (
                <button key={ex} onClick={() => setQuery(ex)} className="px-3 py-2 rounded-full" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <span style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12 }}>{ex}</span>
                </button>
              ))}
            </div>
          )}

          {query && results.length === 0 && (
            <p className="mt-6 text-center" style={{ fontFamily: BODY, color: C.textFaint, fontSize: 13 }}>Nada encontrado. Tente descrever o problema de outro jeito.</p>
          )}

          <div className="mt-4 flex flex-col gap-2">
            {results.map((r, i) => {
              const key = TASK_TO_KEY[r.cat] && TASK_TO_KEY[r.cat][r.title];
              const hasFull = !r.isEmergency && key && TUTORIALS[key];
              return (
                <button
                  key={i}
                  onClick={() => {
                    if (r.isEmergency) { const e = EMERGENCIES.find((x) => x.title === r.title); setActiveEmergency(e.id); setScreen('emergency'); return; }
                    const cat = CATEGORIES.find((c) => c.id === r.cat);
                    openTask(cat, r.title);
                  }}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-left"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
                >
                  <div>
                    <p style={{ fontFamily: BODY, color: C.text, fontSize: 13.5, fontWeight: 500 }}>{r.title}</p>
                    <p style={{ fontFamily: BODY, color: C.textFaint, fontSize: 11, marginTop: 2 }}>{r.isEmergency ? 'Emergência' : (hasFull ? 'Tutorial completo' : 'Em breve')}</p>
                  </div>
                  <ChevronRight size={14} color={C.textFaint} />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderCategories = () => (
    <div className="pb-4">
      <TopBar title="Categorias" />
      <div className="px-4 pt-3 flex flex-col gap-2.5">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setScreen('category'); }}
              className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-left"
              style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
            >
              <div className="flex items-center justify-center rounded-xl flex-shrink-0" style={{ width: 40, height: 40, background: `${cat.color}22` }}>
                <Icon size={18} color={cat.color} />
              </div>
              <div className="flex-1">
                <p style={{ fontFamily: DISPLAY, color: C.text, fontSize: 14, letterSpacing: 0.4, textTransform: 'uppercase' }}>{cat.name}</p>
                <p style={{ fontFamily: BODY, color: C.textFaint, fontSize: 11.5, marginTop: 2 }}>{cat.tasks.length} tarefas</p>
              </div>
              <ChevronRight size={15} color={C.textFaint} />
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderCategoryDetail = () => {
    const cat = CATEGORIES.find((c) => c.id === activeCategory);
    if (!cat) return null;
    const Icon = cat.icon;

    if (cat.id === 'ferramentas') {
      const basico = cat.tasks.filter((t) => TOOL_INFO[t]?.kit === 'básico');
      const inter = cat.tasks.filter((t) => TOOL_INFO[t]?.kit === 'intermediário');
      const renderRow = (t) => (
        <button key={t} onClick={() => openTask(cat, t)} className="flex items-center justify-between px-4 py-3 rounded-xl text-left" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
          <span style={{ fontFamily: BODY, color: C.text, fontSize: 13.5 }}>{t}</span>
          <ChevronRight size={14} color={C.textFaint} />
        </button>
      );
      return (
        <div className="pb-4">
          <TopBar title={cat.name} onBack={() => setScreen('categories')} />
          <div className="px-4 pt-4">
            <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5, lineHeight: 1.5 }}>O que ter em casa, para que serve e como usar sem errar.</p>
            <SectionLabel>Kit básico</SectionLabel>
            <div className="flex flex-col gap-2">{basico.map(renderRow)}</div>
            <SectionLabel>Kit intermediário</SectionLabel>
            <div className="flex flex-col gap-2">{inter.map(renderRow)}</div>
          </div>
        </div>
      );
    }

    return (
      <div className="pb-4">
        <TopBar title={cat.name} onBack={() => setScreen(screen === 'category' ? 'home' : 'categories')} />
        <div className="px-4 pt-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center justify-center rounded-xl" style={{ width: 44, height: 44, background: `${cat.color}22` }}>
              <Icon size={20} color={cat.color} />
            </div>
            <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5 }}>{cat.tasks.length} tarefas nesta categoria</p>
          </div>
          <div className="flex flex-col gap-2">
            {cat.tasks.map((t) => {
              const key = TASK_TO_KEY[cat.id] && TASK_TO_KEY[cat.id][t];
              const hasFull = key && TUTORIALS[key];
              return (
                <button key={t} onClick={() => openTask(cat, t)} className="flex items-center justify-between px-4 py-3.5 rounded-xl text-left" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <span style={{ fontFamily: BODY, color: C.text, fontSize: 13.5 }}>{t}</span>
                  <div className="flex items-center gap-2">
                    {hasFull && <span style={{ fontFamily: BODY, color: C.ok, fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Pronto</span>}
                    <ChevronRight size={14} color={C.textFaint} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderTutorial = () => {
    const t = TUTORIALS[activeTutorial];
    if (!t) return null;
    const isFav = favorites.includes(t.key);
    const isDone = completed.includes(t.key);
    return (
      <div className="pb-6">
        <TopBar
          title={t.title}
          onBack={() => { setActiveTutorial(null); setScreen(activeCategory ? 'category' : 'search'); }}
          right={
            <button onClick={() => toggleFav(t.key)} className="flex items-center justify-center rounded-full" style={{ width: 34, height: 34, background: isFav ? `${C.amber}22` : C.bgCard, border: `1px solid ${isFav ? C.amber : C.border}` }}>
              <Star size={15} color={isFav ? C.amber : C.textFaint} fill={isFav ? C.amber : 'none'} />
            </button>
          }
        />
        <div className="px-4 pt-4">
          <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 13, lineHeight: 1.5 }}>{t.subtitle}</p>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <Stamp level={t.dificuldade} />
            <PillStat icon={Clock} label={t.tempo} />
            <PillStat icon={DollarSign} label={t.custo} />
          </div>

          <SectionLabel>Você vai precisar</SectionLabel>
          <div className="flex flex-col gap-1.5">
            {[...t.ferramentas, ...t.materiais].map((m, i) => (
              <div key={i} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                <span style={{ width: 5, height: 5, borderRadius: 99, background: C.amber, flexShrink: 0 }} />
                <span style={{ fontFamily: BODY, color: C.text, fontSize: 12.5 }}>{m}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 px-3.5 py-3 rounded-xl flex items-start gap-2.5" style={{ background: '#3A1E15', border: `1px solid ${C.danger}` }}>
            <AlertTriangle size={16} color={C.danger} className="flex-shrink-0 mt-0.5" />
            <div>
              <p style={{ fontFamily: DISPLAY, color: C.danger, fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase' }}>Antes de começar</p>
              <p style={{ fontFamily: BODY, color: '#E8C6B8', fontSize: 12.5, marginTop: 3, lineHeight: 1.5 }}>{t.cuidados}</p>
            </div>
          </div>

          <SectionLabel>Passo a passo</SectionLabel>
          <div className="flex flex-col gap-2.5">
            {t.passos.map((p, i) => (
              <div key={i} className="flex gap-3 px-3.5 py-3 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                <div className="flex-shrink-0 flex items-center justify-center rounded-lg" style={{ width: 30, height: 30, background: `${C.amber}1E`, border: `1px solid ${C.amberDark}` }}>
                  <span style={{ fontFamily: DISPLAY, color: C.amber, fontSize: 13 }}>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <p style={{ fontFamily: BODY, color: C.text, fontSize: 13, fontWeight: 600 }}>{p.titulo}</p>
                  <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5, marginTop: 2, lineHeight: 1.5 }}>{p.texto}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 px-3.5 py-3 rounded-xl flex items-start gap-2.5" style={{ background: `${C.amber}14`, border: `1px solid ${C.amberDark}` }}>
            <Lightbulb size={16} color={C.amber} className="flex-shrink-0 mt-0.5" />
            <p style={{ fontFamily: BODY, color: C.text, fontSize: 12.5, lineHeight: 1.5 }}>{t.dica}</p>
          </div>

          <SectionLabel>Erros comuns</SectionLabel>
          <div className="flex flex-col gap-1.5">
            {t.erros.map((e, i) => (
              <div key={i} className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                <X size={13} color={C.danger} className="flex-shrink-0 mt-0.5" />
                <span style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5, lineHeight: 1.4 }}>{e}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 px-3.5 py-3 rounded-xl flex items-start gap-2.5" style={{ background: '#1C2A17', border: `1px solid ${C.ok}` }}>
            <CheckCircle2 size={16} color={C.ok} className="flex-shrink-0 mt-0.5" />
            <div>
              <p style={{ fontFamily: DISPLAY, color: C.ok, fontSize: 12, letterSpacing: 0.8, textTransform: 'uppercase' }}>Como saber se deu certo</p>
              <p style={{ fontFamily: BODY, color: C.text, fontSize: 12.5, marginTop: 3, lineHeight: 1.5 }}>{t.comoSaber}</p>
            </div>
          </div>

          {isDone && (
            <div className="mt-6 flex items-center justify-center gap-2 py-3 rounded-xl" style={{ background: `${C.ok}1E`, border: `1px solid ${C.ok}` }}>
              <CheckCircle2 size={16} color={C.ok} />
              <span style={{ fontFamily: DISPLAY, color: C.ok, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Tarefa concluída</span>
            </div>
          )}

          <div className="mt-3 flex flex-col gap-2.5">
            {!isDone && (
              <button onClick={() => toggleDone(t.key)} className="w-full py-3.5 rounded-xl" style={{ background: C.amber }}>
                <span style={{ fontFamily: DISPLAY, color: '#1B1509', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>Marcar como concluído</span>
              </button>
            )}
            <button onClick={() => toggleFav(t.key)} className="w-full py-3.5 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
              <span style={{ fontFamily: DISPLAY, color: C.text, fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>{isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}</span>
            </button>
            <button onClick={() => setScreen(activeCategory ? 'category' : 'search')} className="w-full py-3 rounded-xl">
              <span style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5 }}>Voltar para a categoria</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderTool = () => {
    const info = TOOL_INFO[activeTool];
    if (!info) return null;
    const rows = [
      ['O que é', info.oQueE],
      ['Para que serve', info.paraQue],
      ['Como usar', info.comoUsar],
      ['O que evitar', info.evitar],
    ];
    return (
      <div className="pb-6">
        <TopBar title={activeTool} onBack={() => setScreen('category')} />
        <div className="px-4 pt-4 flex flex-col gap-3">
          <span style={{ fontFamily: BODY, color: C.amberDark, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Kit {info.kit}</span>
          {rows.map(([label, text]) => (
            <div key={label} className="px-3.5 py-3 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
              <p style={{ fontFamily: DISPLAY, color: C.amber, fontSize: 11.5, letterSpacing: 0.8, textTransform: 'uppercase' }}>{label}</p>
              <p style={{ fontFamily: BODY, color: C.text, fontSize: 12.5, marginTop: 4, lineHeight: 1.5 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderComingSoon = () => (
    <div className="pb-6">
      <TopBar title="Em preparação" onBack={() => setScreen(activeCategory ? 'category' : 'search')} />
      <div className="px-6 pt-16 flex flex-col items-center text-center">
        <div className="flex items-center justify-center rounded-2xl mb-4" style={{ width: 56, height: 56, background: C.bgCard, border: `1px solid ${C.border}` }}>
          <Wrench size={22} color={C.amber} />
        </div>
        <p style={{ fontFamily: DISPLAY, color: C.text, fontSize: 16, textTransform: 'uppercase', letterSpacing: 0.5 }}>{comingSoon}</p>
        <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5, marginTop: 8, lineHeight: 1.5 }}>
          Esse tutorial ainda está sendo preparado para a próxima atualização do manual.
        </p>
      </div>
    </div>
  );

  const renderFavorites = () => (
    <div className="pb-4">
      <TopBar title="Meus favoritos" />
      <div className="px-4 pt-3">
        {favorites.length === 0 ? (
          <div className="pt-16 flex flex-col items-center text-center">
            <Star size={28} color={C.textFaint} />
            <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12.5, marginTop: 12 }}>Nenhum tutorial salvo ainda.<br />Toque na estrela dentro de um tutorial para guardá-lo aqui.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {favorites.map((key) => {
              const t = TUTORIALS[key];
              if (!t) return null;
              return (
                <button key={key} onClick={() => { setActiveTutorial(key); setActiveCategory(null); setScreen('tutorial'); }} className="flex items-center justify-between px-4 py-3.5 rounded-xl text-left" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <div>
                    <p style={{ fontFamily: BODY, color: C.text, fontSize: 13.5, fontWeight: 500 }}>{t.title}</p>
                    <div className="mt-1.5"><Stamp level={t.dificuldade} /></div>
                  </div>
                  <ChevronRight size={14} color={C.textFaint} />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="pb-4">
      <TopBar title="Meu progresso" />
      <div className="px-4 pt-4">
        <div className="rounded-2xl p-5" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
          <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12 }}>Você já domina</p>
          <p style={{ fontFamily: DISPLAY, color: C.amber, fontSize: 38, marginTop: 2 }}>{pct}%</p>
          <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12 }}>do Manual do Homem da Casa</p>
          <div className="mt-3 w-full rounded-full overflow-hidden" style={{ height: 8, background: C.bgCardHi }}>
            <div style={{ width: `${pct}%`, height: '100%', background: C.amber, transition: 'width .3s' }} />
          </div>
        </div>

        <SectionLabel>Conquistas</SectionLabel>
        <div className="grid grid-cols-2 gap-2.5">
          {achievements.map((a) => (
            <div key={a.id} className="flex flex-col items-center text-center gap-2 px-3 py-4 rounded-xl" style={{ background: a.done ? `${C.amber}14` : C.bgCard, border: `1px solid ${a.done ? C.amberDark : C.border}`, opacity: a.done ? 1 : 0.55 }}>
              <CheckCircle2 size={18} color={a.done ? C.amber : C.textFaint} />
              <span style={{ fontFamily: BODY, color: a.done ? C.text : C.textFaint, fontSize: 11.5, lineHeight: 1.3 }}>{a.label}</span>
            </div>
          ))}
        </div>

        <SectionLabel>Tarefas concluídas</SectionLabel>
        {completed.length === 0 ? (
          <p style={{ fontFamily: BODY, color: C.textFaint, fontSize: 12.5 }}>Nenhuma ainda. Conclua um tutorial para começar seu progresso.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {completed.map((key) => (
              <div key={key} className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                <CheckCircle2 size={14} color={C.ok} />
                <span style={{ fontFamily: BODY, color: C.text, fontSize: 12.5 }}>{TUTORIALS[key].title}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderEmergency = () => {
    const active = EMERGENCIES.find((e) => e.id === activeEmergency);
    if (active) {
      return (
        <div className="pb-6">
          <TopBar title={active.title} onBack={() => setActiveEmergency(null)} />
          <div className="px-4 pt-4">
            {active.danger && (
              <div className="px-3.5 py-3 rounded-xl flex items-start gap-2.5 mb-4" style={{ background: '#3A1E15', border: `1px solid ${C.danger}` }}>
                <ShieldAlert size={17} color={C.danger} className="flex-shrink-0" />
                <p style={{ fontFamily: BODY, color: '#E8C6B8', fontSize: 12.5, lineHeight: 1.5 }}>Situação de risco. Priorize sair do local em segurança e acionar ajuda profissional.</p>
              </div>
            )}
            <div className="flex flex-col gap-2.5">
              {active.passos.map((p, i) => (
                <div key={i} className="flex gap-3 px-3.5 py-3 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <div className="flex-shrink-0 flex items-center justify-center rounded-lg" style={{ width: 28, height: 28, background: `${C.danger}1E`, border: `1px solid ${C.danger}` }}>
                    <span style={{ fontFamily: DISPLAY, color: C.danger, fontSize: 12 }}>{i + 1}</span>
                  </div>
                  <p style={{ fontFamily: BODY, color: C.text, fontSize: 12.5, lineHeight: 1.5, paddingTop: 3 }}>{p}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2.5 px-3.5 py-3 rounded-xl" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
              <PhoneCall size={15} color={C.amber} />
              <span style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12 }}>Bombeiros: 193 · SAMU: 192</span>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="pb-6">
        <TopBar title="Deu ruim?" onBack={goHome} />
        <div className="px-4 pt-3">
          <div className="px-3.5 py-3 rounded-xl mb-4" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
            <p style={{ fontFamily: BODY, color: C.textMuted, fontSize: 12, lineHeight: 1.6 }}>
              A prioridade é sempre: <b style={{ color: C.text }}>segurança</b>, depois <b style={{ color: C.text }}>interromper o risco</b>, <b style={{ color: C.text }}>identificar o problema</b> e só então <b style={{ color: C.text }}>resolver ou chamar um profissional</b>.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {EMERGENCIES.map((e) => {
              const Icon = e.icon;
              return (
                <button key={e.id} onClick={() => setActiveEmergency(e.id)} className="flex flex-col items-start gap-3 px-3.5 py-4 rounded-2xl text-left" style={{ background: e.danger ? '#2A150F' : C.bgCard, border: `1px solid ${e.danger ? C.danger : C.border}` }}>
                  <Icon size={18} color={e.danger ? C.danger : C.amber} />
                  <span style={{ fontFamily: DISPLAY, color: C.text, fontSize: 12.5, letterSpacing: 0.3, textTransform: 'uppercase', lineHeight: 1.25 }}>{e.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const SectionLabelPad = ({ children }) => (
    <div className="px-5 mt-6 mb-2.5 flex items-center gap-2">
      <span style={{ width: 3, height: 14, background: C.amber, display: 'inline-block' }} />
      <h3 style={{ fontFamily: DISPLAY, color: C.text, fontSize: 14, letterSpacing: 1.2, textTransform: 'uppercase' }}>{children}</h3>
    </div>
  );

  let content;
  if (screen === 'home') content = renderHome();
  else if (screen === 'search') content = renderSearch();
  else if (screen === 'categories') content = renderCategories();
  else if (screen === 'category') content = renderCategoryDetail();
  else if (screen === 'tutorial') content = renderTutorial();
  else if (screen === 'tool') content = renderTool();
  else if (screen === 'comingSoon') content = renderComingSoon();
  else if (screen === 'favorites') content = renderFavorites();
  else if (screen === 'progress') content = renderProgress();
  else if (screen === 'emergency') content = renderEmergency();

  const NAV = [
    { id: 'home', label: 'Início', icon: Home },
    { id: 'search', label: 'Buscar', icon: Search },
    { id: 'categories', label: 'Categorias', icon: LayoutGrid },
    { id: 'favorites', label: 'Favoritos', icon: Star },
    { id: 'progress', label: 'Progresso', icon: User },
  ];

  return (
    <div className="w-full min-h-screen flex items-center justify-center py-6" style={{ background: '#0D0C08' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Work+Sans:wght@400;500;600;700&display=swap');`}</style>
      <div
        className="relative w-full overflow-hidden"
        style={{ maxWidth: 400, height: 812, background: C.bg, borderRadius: 34, border: `8px solid #0A0908`, boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}
      >
        <div className="w-full h-full overflow-y-auto" style={{ paddingBottom: 78 }}>
          {content}
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center justify-around"
          style={{ height: 70, background: C.bgElevated, borderTop: `1px solid ${C.border}` }}
        >
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = screen === n.id;
            return (
              <button key={n.id} onClick={() => { if (n.id === 'home') goHome(); else { setScreen(n.id); setActiveCategory(null); } }} className="flex flex-col items-center gap-1">
                <Icon size={19} color={active ? C.amber : C.textFaint} fill={n.id === 'favorites' && active ? C.amber : 'none'} />
                <span style={{ fontFamily: BODY, fontSize: 9.5, color: active ? C.amber : C.textFaint, letterSpacing: 0.3 }}>{n.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
