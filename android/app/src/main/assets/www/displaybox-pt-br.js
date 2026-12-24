// Text used only by the Windows DisplayBox build. API fields and persisted widget IDs stay unchanged.
(() => {
  'use strict';

  const rows = (text) => text.trim().split('\n').map((line) => line.trim().split('|'));
  const widgets = new Map(rows(`
clock|Relógio|Relógio grande com data, status do PC e condições do tempo opcionais.
analog|Relógio analógico|Mostrador clássico com opção de usar outro fuso horário.
worldclock|Relógios mundiais|Horários de vários fusos.
calendar|Calendário|Mostra o mês atual com o dia de hoje em destaque.
agenda|Agenda|Próximos eventos das agendas configuradas. Em tamanho pequeno, mostra o próximo evento.
progress|Progresso do tempo|Quanto já passou do dia, da semana, do mês e do ano.
countdown|Contagem regressiva|Dias e horas até uma data.
pomodoro|Pomodoro|Temporizador de foco com pausas curtas, longas ou uma sequência personalizada.
timer|Temporizador rápido|Tempos predefinidos para iniciar com um toque.
stopwatch|Cronômetro|Inicia, pausa e registra voltas. Continua contando após reiniciar.
weather|Tempo|Condições atuais no local configurado.
forecast|Previsão do tempo|Previsão por hora ou por dia.
sun|Sol e Lua|Nascer e pôr do sol, luz do dia restante, índice UV e fase da Lua.
air|Qualidade do ar|Índice europeu de qualidade do ar e poluentes no local configurado.
stat|Cartão de métrica|Um valor em tempo real com um minigráfico.
gauge|Medidor|Medidor circular para uma métrica.
chart|Gráfico|Histórico dos últimos 90 segundos.
meters|Memória e discos|Barras de uso de RAM, VRAM, discos e tempo de atividade.
gpu|Detalhes da GPU|Uso, VRAM, temperaturas, potência, frequências, ventoinha e driver da placa de vídeo.
topprocs|Processos mais pesados|Resumo dos aplicativos que mais consomem recursos.
processes|Processos|Mostra os processos mais pesados e permite encerrar instâncias.
media|Em reprodução|Faixa, capa, controles e volume da reprodução no PC.
volume|Volume|Controle de volume do PC com ajuste gradual e opção de silenciar.
shortcuts|Grade de atalhos|Botões para executar comandos no PC.
button|Botão grande|Um atalho em formato de botão grande.
docker|Docker|Status, CPU e memória dos contêineres Docker ou Podman. Inclui controles quando permitidos.
discord|Discord|Canal de voz e participantes, controles de áudio, canais disponíveis e notificações recentes.
apps|Todos os aplicativos|Lista pesquisável de aplicativos instalados no macOS.
obs|OBS Studio|Status e duração da transmissão e da gravação, com controles de cenas.
command|Comando|Executa um comando no computador em intervalos regulares e mostra o resultado.
html|HTML personalizado|HTML, CSS e JavaScript em ambiente isolado, com dados do PC por window.phonebox.
quotas|Limites de uso de IA|Limites dos serviços de IA com previsão de consumo.
codexbar|CodexBar|Limites de IA em tempo real, com alternância, número de cartões e intervalo configuráveis.
quotaring|Medidor de limite de IA|Medidor circular compacto com indicador do ritmo de consumo.
sessions|Sessões de IA|Status das sessões do Claude Code e Codex: trabalhando, aguardando ou inativas.
github|GitHub|Pedidos de revisão, pull requests com CI e notificações.
note|Anotação|Um lembrete em texto.
checklist|Lista de tarefas|Marque os itens concluídos. Pode reiniciar a cada dia.
counter|Contador|Conte cafés, exercícios, interrupções ou o que preferir.
breathe|Respiração|Exercício de respiração guiada.
quote|Citação|Exibe citações em sequência.
label|Título|Cabeçalho em texto.
battery|Bateria do celular|Nível, estado de carregamento e temperatura da bateria do celular.
pcswitch|Computadores|Computadores pareados com o celular por Wi-Fi.
batteries|Bateria dos dispositivos|Nível de bateria de fones, mouses, teclados e controles sem fio conectados ao PC.
ha|Home Assistant|Luzes, interruptores, sensores, fechaduras, persianas e cenas do Home Assistant.
push|Valor recebido|Exibe dados enviados ao serviço por POST /api/push/<key>.
inbox|Notificações|Mensagens recentes enviadas por POST /api/notify.
hackernews|Hacker News|Principais notícias, atualizadas a cada 15 minutos.
exchange|Cotações de moedas|Taxas de referência do BCE, variação diária e tendência de 30 dias.
crypto|Preços de criptomoedas|Preços, variação em 24 horas e tendência de sete dias do CoinGecko.
image|Imagem|Imagem ou captura de webcam de um endereço, com atualização opcional.
onair|No ar|Indica microfone, câmera, gravação, transmissão ou um valor recebido ativo.
wordclock|Relógio por extenso|Hora por extenso, arredondada para cinco minutos.
nextup|Próximo evento|Próximo compromisso com contagem regressiva ou tempo restante.
moon|Lua|Fase da Lua, fração iluminada e datas da próxima Lua cheia ou nova.
rules|Regras|Mostra quais automações estão ativas e permite pausá-las por uma hora.
chargecare|Cuidados com a bateria|Bateria do celular e faixa de carregamento configurada.
stack|Pilha de widgets|Alterna vários widgets no mesmo espaço.
audio-mixer|Mixer de aplicativos|Controles individuais de volume e mudo para aplicativos em execução.
app-volume|Volume do aplicativo|Controle de volume fixo para um aplicativo.
device-volume|Volume do dispositivo|Controle de volume independente para uma saída de áudio.
audio-balance|Balanço dos canais|Controles separados dos canais esquerdo e direito.
audio-meter|Níveis de áudio|Medidores em tempo real dos dispositivos de áudio.
panic-mute|Silenciar tudo|Silencia saídas de áudio e microfones do computador.
microphone|Microfone|Ganho, mudo e atividade do microfone em tempo real.
audio-inputs|Selecionar microfone|Escolha o dispositivo de entrada padrão.
audio-outputs|Selecionar saída de áudio|Alterne entre alto-falantes, fones ou saídas HDMI.
push-to-talk|Pressione para falar|Ativa o microfone enquanto o controle estiver pressionado.
audio-profiles|Perfis de áudio|Aplica perfis de áudio salvos no computador.
audio-ducking|Redução automática de volume|Abaixa o volume dos aplicativos enquanto o microfone está ativo.
media-sources|Fontes de mídia|Selecione o reprodutor controlado pelo painel.
media-remote|Controle de mídia|Controla um reprodutor específico.
media-seek|Posição da reprodução|Avança ou volta na sessão de mídia selecionada.
media-modes|Aleatório e repetição|Altera os modos aleatório e de repetição em reprodutores compatíveis.
media-sleep|Temporizador de reprodução|Reduz o volume nos últimos 30 segundos, pausa e restaura o volume.
brightness|Brilho do monitor|Controla o brilho de monitores compatíveis com DDC/CI.
power-plans|Planos de energia|Seleciona um plano de energia do computador.
desktops|Áreas de trabalho virtuais|Alterne entre áreas de trabalho virtuais.
system-keys|Bloqueio e monitores|Bloqueia o computador ou apaga os monitores.
power-controls|Controles de energia|Permite suspender, reiniciar ou desligar o computador quando autorizado.
pc-listen|Ouvir o áudio do PC|Reproduz o áudio do computador no celular quando autorizado.
app-dock|Barra de aplicativos|Abre aplicativos e projetos configurados.
hotkeys|Atalhos de teclado|Aciona combinações de teclas configuradas.
macro-pad|Painel de macros|Executa sequências de ações configuradas.
window-layouts|Layouts de janelas|Aplica posições de janela configuradas.
project-launcher|Abrir projetos|Abre projetos e pastas configurados.
snippets|Trechos de texto|Digita trechos de texto salvos no computador.
presentation|Controle de apresentações|Aciona os controles de apresentação configurados.
display-profiles|Perfis de monitores|Aplica configurações de resolução, taxa de atualização e posição dos monitores.
focus-profile|Perfis de foco|Executa as rotinas de trabalho e foco configuradas.
meeting-controls|Controles de reunião|Atalhos para microfone, câmera e compartilhamento.
discord-controls|Controles do Discord|Atalhos para silenciar o microfone ou o áudio do Discord.
meeting-profile|Perfis de reunião|Aplica as rotinas de reunião configuradas.
task-runner|Compilar e testar|Executa tarefas de compilação e testes e informa o resultado.
dev-servers|Servidores de desenvolvimento|Inicia e interrompe servidores configurados no computador.
services|Serviços do computador|Controla serviços configurados conforme as permissões do sistema.
workflow-runner|Fluxos do GitHub|Inicia fluxos configurados no GitHub Actions.
script-pad|Painel de scripts|Executa scripts e tarefas configurados no computador.
soundboard|Painel de sons|Reproduz sons locais no dispositivo selecionado.
radio|Rádio pela internet|Reproduz estações de rádio configuradas no computador.
playlists|Playlists|Inicia playlists configuradas no Spotify.
audio-routing|Roteamento de áudio|Define a saída de áudio por aplicativo.
external-mixer|Mixer externo|Aciona os controles configurados de um mixer virtual.
midi-pad|Painel MIDI|Envia mensagens configuradas para uma saída MIDI.
osc-pad|Painel OSC|Envia mensagens OSC configuradas.
meeting-status|Status da reunião|Indicadores de microfone, câmera e gravação em tempo real.
obs-mixer|Mixer do OBS|Controles de volume e mudo das entradas.
obs-scenes|Cenas do OBS|Alterne a cena do programa.
obs-sources|Fontes do OBS|Exibe ou oculta fontes da cena atual.
obs-recording|Gravação e transmissão no OBS|Controle de gravação, pausa, transmissão e tempo decorrido.
obs-replay|Buffer de replay do OBS|Inicia, interrompe ou salva o buffer de replay.
obs-transition|Transição do OBS|Seleciona a transição e sua duração.
obs-camera|Câmera virtual do OBS|Inicia ou interrompe a câmera virtual.
media-queue|Fila do Spotify|Consulte e reproduza faixas da fila do Spotify.
media-favorites|Favoritos do Spotify|Salva a faixa atual na biblioteca do Spotify.
meeting-timer|Cronômetro de reunião|Tempo decorrido da reunião com indicação de tempo excedido.
`).map(([id, name, desc]) => [id, { name, desc }]));

  const templates = new Map(rows(`
home|Home|Início|Relógio, previsão do tempo, mídia e métricas do PC.
ai|AI quotas|Limites de IA|Limites de uso do Claude e do Codex.
codexbar|CodexBar|CodexBar|Limites, horários de renovação e ritmo de consumo dos serviços de IA.
work|Sessions|Sessões|Sessões de IA e GitHub.
system|System|Sistema|Gráficos de CPU, GPU, memória e rede.
procs|Processes|Processos|Aplicativos mais pesados e controles de processos.
deck|Shortcuts|Atalhos|Botões de atalho no estilo Stream Deck.
music|Music|Música|Mídia em destaque, relógio e previsão do tempo.
clock|Clock|Relógio|Relógio em tela cheia e relógios mundiais.
focus|Focus|Foco|Pomodoro, anotação e relógio.
world|World|Mundo|Relógios mundiais, previsão do tempo e calendário.
dashboard|Dashboard|Painel|Medidores, relógio, mídia e atalhos.
devops|DevOps|DevOps|Comandos, sessões e GitHub.
feeds|Feeds|Atualizações|Valores e notificações recebidos por webhooks.
ambient|Ambient|Ambiente|Relógio analógico, Sol e Lua, qualidade do ar, citações e previsão semanal.
markets|Markets|Mercados|Câmbio, criptomoedas e Hacker News.
daily|Daily|Dia a dia|Lista de tarefas, progresso do tempo, temporizador, cronômetro e contador.
status|Status|Status|Limites de IA, bateria, processos, volume e sessões.
calm|Calm|Relaxamento|Exercício de respiração, relógio e citação.
nightstand|Nightstand|Relógio de cabeceira|Hora por extenso, Lua, previsão de amanhã e bateria.
planner|Planner|Planejamento|Próximo evento, calendário, agenda e lista de tarefas.
automation|Automation|Automação|Regras, status No ar, valores recebidos e notificações.
weekend|Weekend|Fim de semana|Previsão, música, Lua, horários mundiais e citação.
focuswork|Deep work|Trabalho focado|Temporizador de foco, agenda, sessões e limites de IA.
audio-deck|Audio deck|Painel de áudio|Controles de áudio configuráveis.
stream-deck|Streaming deck|Painel de transmissão|Controles de transmissão configuráveis.
meeting-deck|Meeting deck|Painel de reuniões|Controles de reunião configuráveis.
development-deck|Development deck|Painel de desenvolvimento|Controles de desenvolvimento configuráveis.
music-deck|Music deck|Painel de música|Controles de música configuráveis.
system-deck|Computer controls|Controles do computador|Painel com controles configuráveis do computador.
`).map(([id, original, title, desc]) => [id, { original, title, desc }]));

  const text = new Map(rows(String.raw`
AI & code|IA e código
Computer|Computador
Control Deck|Controles
Layout|Layout
Personal|Pessoal
Time|Horário
Weather & sky|Tempo e céu
Web & data|Web e dados
Status line (PC, battery, quotas)|Linha de status (PC, bateria e limites)
Current weather|Condições atuais do tempo
Date|Data
Second hand|Ponteiro dos segundos
Numbers (12 · 3 · 6 · 9)|Números (12 · 3 · 6 · 9)
Time zone (IANA name, empty = this phone)|Fuso horário (nome IANA, em branco = horário do dispositivo)
Label|Rótulo
Time zones (IANA names, one per line; 'Name=Zone' to rename)|Fusos horários (nomes IANA, um por linha; use Nome=Fuso para renomear)
Title|Título
Days ahead|Dias a exibir
Only these calendars (names, comma-separated; empty = all)|Somente estas agendas (nomes separados por vírgulas; em branco = todas)
Show the location|Mostrar o local
Date and time (YYYY-MM-DD HH:MM)|Data e hora (AAAA-MM-DD HH:MM)
Focus minutes|Minutos de foco
Break minutes|Minutos de pausa
Long break after every ... focus sessions (0 = never)|Pausa longa a cada número de sessões de foco (0 = nunca)
Long break minutes|Minutos de pausa longa
Own sequence instead, e.g. 25 focus, 5 break, 25 focus, 15 long|Sequência personalizada, por exemplo: 25 focus, 5 break, 25 focus, 15 long
Repeat the sequence (times, 0 = keep going)|Repetições da sequência (0 = sem limite)
Presets in minutes (one per line)|Tempos predefinidos em minutos (um por linha)
Colour|Cor
Range|Intervalo
Metric|Métrica
Series|Séries
Sort by|Ordenar por
Allow ending processes from the phone|Permitir encerrar processos pelo painel
Columns|Colunas
Shortcuts (none selected = all)|Atalhos (sem seleção = todos)
Shortcut|Atalho
Only containers whose name or Compose project contains|Somente contêineres cujo nome ou projeto Compose contém
Show stopped containers|Mostrar contêineres parados
Allow start / stop / restart from the phone|Permitir iniciar, parar e reiniciar pelo painel
Show the voice channels to join|Mostrar canais de voz disponíveis
Show recent notifications|Mostrar notificações recentes
Allow mute, deafen, leave and joining from the phone|Permitir silenciar, desativar o áudio, entrar e sair de canais pelo painel
Show the search box|Mostrar o campo de busca
Ask before opening (tap an app twice)|Pedir confirmação antes de abrir (dois toques)
Apps shown first (names, comma-separated), e.g. Safari, Terminal|Aplicativos exibidos primeiro (nomes separados por vírgulas)
Show the scene buttons|Mostrar os botões de cena
Allow recording, streaming and scene switching from the phone|Permitir gravar, transmitir e trocar de cena pelo painel
Command (runs on the computer)|Comando executado no computador
Command on Linux / macOS (empty = the same)|Comando no Linux ou macOS (em branco = mesmo comando)
Every (seconds)|Intervalo em segundos
HTML (with <style> and <script>; phonebox.on('state', fn) gets the data)|HTML (com <style> e <script>; phonebox.on('state', fn) recebe os dados)
No card background|Sem fundo no cartão
Providers|Serviços
Rotate providers automatically|Alternar serviços automaticamente
Cards at a time (0 = all)|Cartões por vez (0 = todos)
Rotate every (seconds)|Alternar a cada (segundos)
Include cost overview card|Incluir cartão de resumo de custos
Provider|Serviço
Limit|Limite
Text|Texto
Items (one per line)|Itens (um por linha)
Untick everything every day|Desmarcar todos os itens diariamente
Step|Incremento
Start from zero every day|Reiniciar a contagem diariamente
Pattern|Padrão
Change every (minutes)|Trocar a cada (minutos)
Your own quotes, one per line ('text — author'); empty = built-in|Citações próprias, uma por linha (texto — autor). Em branco = padrão
Title (empty = none)|Título (em branco = sem título)
Include the panel phone|Incluir o celular do painel
Low below (%)|Nível baixo abaixo de (%)
Entity ids (comma-separated), e.g. light.desk, sensor.office_temperature|IDs das entidades separados por vírgulas, como light.desk
Allow switching from the phone|Permitir alternar pelo painel
Key (POST /api/push/<key>)|Chave (POST /api/push/<key>)
Title (empty = from the data)|Título (em branco = usar o título dos dados)
Style|Estilo
Unit|Unidade
Gauge minimum|Mínimo do medidor
Gauge maximum|Máximo do medidor
Base currency|Moeda-base
Currencies (one per line)|Moedas (uma por linha)
Coins (CoinGecko ids, one per line)|Criptomoedas (IDs do CoinGecko, um por linha)
Currency|Moeda
Image address (https://…)|Endereço da imagem (https://…)
Reload every (minutes, 0 = never)|Recarregar a cada (minutos, 0 = nunca)
Fit|Ajuste
Caption|Legenda
Light up for|Acender quando
…or while this pushed value is on (empty = none)|…ou enquanto este valor recebido estiver ativo (em branco = nenhum)
Widgets in stack|Widgets na pilha
Rotation interval in seconds|Intervalo de alternância em segundos
Indicator dots|Pontos indicadores
Application (blank = all)|Aplicativo (em branco = todos)
Fader layout|Layout do controle deslizante
Device (blank = automatic)|Dispositivo (em branco = automático)
Windows audio role|Função de áudio do Windows
Ducked volume (% of original)|Volume reduzido (% do original)
Pinned player (blank = Media sources selection)|Reprodutor fixo (em branco = fonte de mídia selecionada)
Minutes|Minutos
Control IDs (blank = all matching controls)|IDs dos controles (em branco = todos os compatíveis)
View|Visualização
Allow OBS controls from the phone|Permitir controlar o OBS pelo painel
Overtime after minutes|Indicar excesso após (minutos)
Timer ID (shared across widgets)|ID do temporizador (compartilhado entre widgets)
Next 12 hours|Próximas 12 horas
Next 7 days|Próximos 7 dias
First (5-hour session / weekly)|Primeiro (sessão de 5 horas ou semanal)
Second (weekly)|Segundo (semanal)
Third (weekly · model)|Terceiro (semanal, por modelo)
Box 4-4-4-4|Quadrada 4-4-4-4
Relax 4-7-8|Relaxamento 4-7-8
Calm 5-5|Calma 5-5
Big value|Valor em destaque
Gauge|Medidor
List|Lista
Fill|Preencher
Whole image|Imagem inteira
Microphone, camera or OBS|Microfone, câmera ou OBS
Microphone|Microfone
Camera|Câmera
OBS recording or streaming|Gravação ou transmissão no OBS
Only the pushed value below|Somente o valor recebido abaixo
Horizontal|Horizontal
Vertical|Vertical
All roles|Todas as funções
Media|Mídia
Communications|Comunicações
Console|Console
Grid|Grade
Sliding cards|Cartões deslizantes
CPU load|Uso da CPU
GPU load|Uso da GPU
RAM used|RAM em uso
VRAM used|VRAM em uso
Network|Rede
GPU temperature|Temperatura da GPU
GPU hot spot|Ponto mais quente da GPU
GPU power|Potência da GPU
GPU clock|Frequência da GPU
CPU temperature|Temperatura da CPU
Main GPU|GPU principal
Second GPU (e.g. integrated)|Segunda GPU (por exemplo, integrada)
Third GPU|Terceira GPU
Processor|Processador
Graphics|Gráficos
Memory|Memória
Video memory|Memória de vídeo
NETWORK|REDE
MEMORY|MEMÓRIA
CPU TEMP|TEMP. CPU
GPU TEMP|TEMP. GPU
GPU POWER|POTÊNCIA GPU
GPU CLOCK|FREQUÊNCIA GPU
No GPU data|Sem dados da GPU
No power data|Sem dados de potência
No clock data|Sem dados de frequência
needs LibreHardwareMonitor|Requer LibreHardwareMonitor
Temperature|Temperatura
Active|Ativo
Clear|Limpar
Clear sky|Céu limpo
Mostly clear|Predominantemente claro
Feels like|Sensação de
Nothing playing|Nada em reprodução
Unknown track|Faixa desconhecida
7-day forecast|Previsão de 7 dias
Next hours|Próximas horas
Now|Agora
Press ▶ to resume|Pressione ▶ para continuar
LIVE|AO VIVO
Quota data arrives once the computer is connected.|Os limites são exibidos quando o computador se conecta.
Overview|Resumo
Estimated spend|Gasto estimado
Recorded tokens|Tokens registrados
Quota data is unavailable for the selected providers|Limites indisponíveis para os serviços selecionados
No quota providers enabled|Nenhum serviço de IA ativado
Latest local session|Sessão local mais recente
Session tokens|Tokens da sessão
Waiting for session data…|Aguardando dados da sessão…
Sessions|Sessões
Token totals are for this local session, not your account allowance.|O total de tokens se refere a esta sessão local.
No Claude Code / Codex sessions open|Nenhuma sessão do Claude Code ou Codex aberta
Waiting for GitHub data…|Aguardando dados do GitHub…
Review requests|Pedidos de revisão
My pull requests|Meus pull requests
Processes|Processos
unknown zone|fuso desconhecido
Week|Semana
refreshing ·|atualizando ·
Notifications|Notificações
Stopwatch|Cronômetro
Air quality|Qualidade do ar
Sun & moon|Sol e Lua
New moon|Lua nova
Waxing crescent|Lua crescente
First quarter|Quarto crescente
Waxing gibbous|Lua gibosa crescente
Full moon|Lua cheia
Waning gibbous|Lua gibosa minguante
Last quarter|Quarto minguante
Waning crescent|Lua minguante
Good|Boa
Fair|Razoável
Moderate|Moderada
Poor|Ruim
Very poor|Muito ruim
Extremely poor|Péssima
ECB ·|BCE ·
Crypto|Criptomoedas
No wireless devices report a battery level|Nenhum dispositivo sem fio informou o nível da bateria
Turn on OBS in Settings › General|Ative o OBS em Configurações › Geral
Scene|Cena
List entity ids in the widget settings, e.g. light.desk|Informe os IDs das entidades nas configurações do widget, por exemplo light.desk
No containers|Nenhum contêiner
Search apps|Buscar aplicativos
Tap again to open|Toque novamente para abrir
Loading…|Carregando…
The apps list is available on macOS for now|A lista de aplicativos está disponível no macOS
No apps found|Nenhum aplicativo encontrado
No events|Nenhum evento
· all day|· dia inteiro
all day|dia inteiro
Not detectable on this computer|Sem detecção neste computador
Off air|Fora do ar
PHONE|CELULAR
⚡ Charging|⚡ Carregando
On battery|Usando a bateria
Pair another computer over Wi-Fi to switch here|Pareie outro computador por Wi-Fi para alternar aqui
No computer paired over Wi-Fi|Nenhum computador pareado por Wi-Fi
USB cable connected: the panel uses that computer|Cabo USB conectado. O painel usa esse computador.
Top memory|Mais memória
Top CPU|Mais CPU
resets in|renova em
▶ Resume|▶ Retomar
⏸ Pause|⏸ Pausar
Add rules in Settings › Rules|Adicione regras em Configurações › Regras
· power off soon|· desligamento em breve
No second GPU|Sem segunda GPU
% load|% de uso
Hold to talk|Pressione para falar
Hold for 2 seconds|Pressione por dois segundos
Release to restore the microphone|Solte para restaurar o microfone
Power action scheduled|Ação de energia agendada
Enable power controls in desktop settings|Ative os controles de energia nas configurações
No microphone is available|Nenhum microfone disponível
Repeat:|Repetição:
Enable listening in desktop settings|Ative a escuta nas configurações
DDC/CI unavailable|DDC/CI indisponível
Recording|Gravação
Stream|Transmissão
Up|Ativo há
loss|perda
avg|média
Partly cloudy|Parcialmente nublado
Overcast|Encoberto
Fog|Neblina
Rime fog|Neblina com geada
Light drizzle|Garoa leve
Drizzle|Garoa
Heavy drizzle|Garoa forte
Freezing drizzle|Garoa congelante
Light rain|Chuva leve
Rain|Chuva
Heavy rain|Chuva forte
Freezing rain|Chuva congelante
Light snow|Neve leve
Snow|Neve
Heavy snow|Neve intensa
Snow grains|Grãos de neve
Light showers|Pancadas leves
Showers|Pancadas de chuva
Heavy showers|Pancadas fortes
Snow showers|Pancadas de neve
Heavy snow showers|Pancadas fortes de neve
Thunderstorm|Trovoadas
Thunderstorm, hail|Trovoadas e granizo
Severe hail|Granizo intenso
Language|Idioma
Unsaved changes|Alterações ainda não salvas
Add a rule|Adicionar regra
Pause all rules for 1 hour|Pausar todas as regras por uma hora
Page switches count down on the phone and wait while you use it (General › Page switching).|As mudanças automáticas de página aguardam o uso do painel conforme o tempo configurado em Geral.
Weather, night mode, display behaviour and the phone connection.|Configurações de tempo, modo noturno e comportamento do painel.
Display name|Nome de exibição
Search for a city|Buscar cidade
The phone asks Open-Meteo for this location only while a page has a widget that uses the weather (weather, forecast, sun & moon, a clock with its weather line, Custom HTML).|O DisplayBox consulta o Open-Meteo quando há um widget de previsão ou condições do tempo na página.
Calendars|Agendas
For the|Para o widget
widget and calendar rules. Paste an iCalendar (ICS) address: Google Calendar › Settings › your calendar ›|e as regras de agenda, cole um endereço iCalendar (ICS). No Google Calendar: Configurações › sua agenda ›
; Outlook › Settings › Calendar › Shared calendars ›|. No Outlook: Configurações › Calendário › Calendários compartilhados ›
(ICS link); iCloud › share as a public calendar (|. No iCloud, compartilhe como calendário público (
works). The addresses stay on this computer.|é aceito). Os endereços ficam no computador.
Secret address in iCal format|Endereço secreto em formato iCal
Publish a calendar|Publicar um calendário
＋ Add a calendar|＋ Adicionar agenda
Long-lived access tokens|Tokens de acesso de longa duração
widget. Create a token in Home Assistant › your profile › Security ›|, crie um token em Home Assistant › seu perfil › Segurança ›
. The token stays on this computer; the phone only sees the entities its widgets list. (Home Assistant can also push values and notifications to the panel, see Webhooks.)|. O token fica no computador. O Home Assistant também pode enviar valores e notificações por webhooks.
Long-lived access token|Token de acesso de longa duração
Address|Endereço
Test|Testar
Connect to OBS (for the|Conectar ao OBS (para o
widget, the On air widget and rules)|widget, para o status No ar e para as regras)
In OBS: Tools › WebSocket Server Settings ›|No OBS: Ferramentas › Configurações do servidor WebSocket ›
Enable WebSocket server|Ativar servidor WebSocket
; copy the password from|. Copie a senha em
Show Connect Info|Mostrar informações da conexão
Password|Senha
Night mode|Modo noturno
Dim the screen at night and show only the clock|Reduzir o brilho à noite e exibir apenas o relógio
From|Das
To|Até
Night brightness:|Brilho noturno:
Display|Tela
Theme|Tema
Default|Padrão
AMOLED black|Preto AMOLED
Midnight blue|Azul noturno
Warm|Quente
Graphite|Grafite
Accent colour|Cor de destaque
Tint the background with the album art|Colorir o fundo com a capa do álbum
Orientation|Orientação
Landscape|Horizontal
Portrait|Vertical
Follow the phone|Seguir o dispositivo
You design pages in landscape; in portrait the panel arranges the widgets by itself, top to bottom. Tablets use the same pages, just bigger.|Monte as páginas na horizontal. Na vertical, os widgets são reorganizados de cima para baixo.
Time format|Formato de hora
24-hour (14:05)|24 horas (14:05)
12-hour (2:05 PM)|12 horas (2:05 PM)
Show seconds on the clock|Mostrar os segundos no relógio
Vibrate when a session finishes or needs input|Vibrar ao finalizar uma sessão ou pedir uma resposta
The phone's volume keys switch pages|Usar as teclas de volume para mudar de página
Brightness follows the room (light sensor)|Ajustar o brilho à luz ambiente (sensor de luz)
Show the night screen whenever the room is dark|Mostrar a tela noturna quando o ambiente estiver escuro
A hand near the phone wakes the night screen|Reativar a tela noturna por aproximação
OLED burn-in protection|Proteção contra marcas na tela OLED
For OLED screens that show the same page for hours. The AMOLED black theme and the night screen help too.|Para telas OLED que exibem a mesma página por horas. O tema Preto AMOLED e o modo noturno também ajudam.
Page switching|Mudança de página
How rules, webhooks and the idle return change the page. Instead of jumping, the phone shows|Defina como as regras, os webhooks e a inatividade mudam a página. Uma troca pode exibir
“Claude needs me — switching to AI in 3…”|“Claude aguarda resposta. Mudando para IA em 3…”
with|com
Stay|Permanecer
and|e
Go now|Ir agora
, then fades over. It never pulls a page away while you are using the panel, and rules that fire one after another wait their turn instead of bouncing the screen back and forth.|. As regras aguardam o uso do painel e respeitam a ordem das trocas.
A touch brightens it again without pressing anything; so do a page switch, a notification and a permission prompt.|Um toque, troca de página ou notificação reativa o brilho.
Home page|Página inicial
Where the idle return and the Back key go.|Página aberta ao voltar ou após o período de inatividade.
Back home after (seconds without a touch, 0 = never)|Voltar ao início após (segundos de inatividade, 0 = nunca)
Each page can override this (page editor › Back home after).|Cada página pode definir seu próprio tempo no editor.
Countdown before switching (seconds, 0 = at once)|Contagem antes de mudar de página (segundos, 0 = imediato)
Don't interrupt for (seconds after I touch the panel)|Aguardar antes de interromper (segundos após um toque)
At least (seconds between two automatic switches)|Intervalo mínimo entre trocas automáticas (segundos)
A rule keeps its page at most (minutes, 0 = while it lasts)|Tempo máximo da página de uma regra (minutos, 0 = enquanto a regra estiver ativa)
After that the panel goes home when nobody touches it.|Após esse tempo, o painel volta ao início quando está inativo.
AI quotas & CodexBar|Limites de IA e CodexBar
Choose which AI coding services to track and show on the panel, and configure rotation.|Escolha os serviços de IA para acompanhar, exibir e alternar no painel.
Tracked AI services|Serviços de IA monitorados
Cards at a time|Cartões por vez
0 = show all|0 = mostrar todos
e.g. 5, 8, 15 seconds|Ex.: 5, 8 ou 15 segundos
Try it|Experimentar
Send a test notification|Enviar notificação de teste
Push a test value (key "demo")|Enviar um valor de teste (chave "demo")
Refresh the panel|Atualizar o painel
Reload the panel|Recarregar o painel
Examples|Exemplos
JSON payloads may carry|Os dados em JSON podem incluir
(a list) and|(uma lista) e
(seconds). Plain text or a number works too. Notifications take|(segundos). Texto simples ou um número também são aceitos. As notificações aceitam
(light up the night screen) and|(reativar a tela noturna) e
(switch to it).|(mudar para a página indicada).
Sans-serif|Sem serifa
Serif|Com serifa
active|ativos
columns|colunas
keys|atalhos
items|itens
key:|chave:
default|padrão
No countdown|Sem contagem regressiva
act when it lasts|agir após esta duração
s · then rest|s · depois, aguardar
min before it may act again|min antes de executar novamente
priority|prioridade
· countdown|· contagem regressiva
all day (or 09:00-18:00)|dia inteiro (ou 09:00-18:00)
GPU memory|Memória da GPU
Shared memory|Memória compartilhada
Fan|Ventoinha
Power|Potência
Clock speed|Frequência
Driver|Driver
Countdown|Contagem regressiva
Today|Hoje
Docker containers|Contêineres Docker
Free disk space|Espaço livre em disco
Room|Ambiente
Build|Compilação
Deploy|Publicação
Progress|Progresso
To do|A fazer
The best way out is always through.|A melhor saída é seguir em frente.
Simplicity is the ultimate sophistication.|A simplicidade é a sofisticação máxima.
Well begun is half done.|Começar bem já é metade do trabalho.
Premature optimization is the root of all evil.|A otimização prematura é a raiz de todo mal.
Talk is cheap. Show me the code.|Falar é fácil. Mostre o código.
First, solve the problem. Then, write the code.|Primeiro, resolva o problema. Depois, escreva o código.
Programs must be written for people to read.|Programas devem ser escritos para que pessoas possam lê-los.
Make it work, make it right, make it fast.|Faça funcionar, faça direito, faça rápido.
Deleted code is debugged code.|Código apagado é código depurado.
Waste no more time arguing what a good man should be. Be one.|Pare de discutir o que é ser uma boa pessoa. Seja uma.
What stands in the way becomes the way.|O que está no caminho se torna o caminho.
We suffer more often in imagination than in reality.|Sofremos mais na imaginação do que na realidade.
Luck is what happens when preparation meets opportunity.|Sorte é o que acontece quando a preparação encontra a oportunidade.
Do what you can, with what you have, where you are.|Faça o que puder, com o que tiver, onde estiver.
Nothing in life is to be feared, it is only to be understood.|Nada na vida deve ser temido, apenas compreendido.
Imagination is more important than knowledge.|A imaginação é mais importante que o conhecimento.
Knowledge is power.|Conhecimento é poder.
Measure twice, cut once.|Meça duas vezes, corte uma.
Rome wasn’t built in a day.|Roma não foi construída em um dia.
Drop by drop, a lake is formed.|De gota em gota se forma um lago.
Patience is bitter, but its fruit is sweet.|A paciência é amarga, mas seu fruto é doce.
A journey of a thousand miles begins with a single step.|Uma jornada de mil milhas começa com um único passo.
Proverb|Provérbio
Turkish proverb|Provérbio turco
Control is unavailable|Controle indisponível
The computer did not answer|O computador não respondeu
Audio is unavailable on this computer|O áudio está indisponível neste computador
Start the selected application and play audio|Abra o aplicativo selecionado e reproduza um áudio
No matching audio devices|Nenhum dispositivo de áudio compatível
Left channel|Canal esquerdo
Right channel|Canal direito
Start a media player on the computer|Abra um reprodutor de mídia no computador
No compatible devices found|Nenhum dispositivo compatível encontrado
No media player selected|Nenhum reprodutor selecionado
Playback position|Posição da reprodução
Previous track|Faixa anterior
Play or pause|Reproduzir ou pausar
Next track|Próxima faixa
Choose a source in Media sources|Escolha um reprodutor em Fontes de mídia
None|Nenhum
Assign controls in the computer’s Control Deck settings|Adicione controles nas configurações do computador
Previous stations|Estações anteriores
Next stations|Próximas estações
Assign radio streams in the computer’s Control Deck settings|Adicione estações de rádio nas configurações do computador
Configure Voicemeeter bindings in desktop settings|Configure os controles do Voicemeeter nas configurações
This WebView does not support live audio|Esta versão do WebView não é compatível com áudio ao vivo
Listening is unavailable|Escuta indisponível
Invalid audio stream|Transmissão de áudio inválida
Unsupported audio format|Formato de áudio incompatível
Mute audio + microphones|Silenciar áudio e microfones
← Desktop|← Área de trabalho
Desktop →|Área de trabalho →
Lock|Bloquear
Display off|Apagar monitores
Enable ducking|Ativar redução de volume
Save an audio profile in desktop settings|Salve um perfil de áudio nas configurações
Cancel timer|Cancelar temporizador
Integration refused this control|A integração recusou o comando
Connect this integration in desktop settings|Conecte esta integração nas configurações
Integration is unavailable|Integração indisponível
No OBS inputs found|Nenhuma entrada do OBS encontrada
No sources in the current scene|Nenhuma fonte na cena atual
Stop recording|Parar gravação
Start recording|Iniciar gravação
Stop stream|Parar transmissão
Start stream|Iniciar transmissão
Resume recording|Retomar gravação
Pause recording|Pausar gravação
Stop replay buffer|Parar buffer de replay
Start replay buffer|Iniciar buffer de replay
Save replay|Salvar replay
Transition duration|Duração da transição
Stop virtual camera|Desligar câmera virtual
Start virtual camera|Ligar câmera virtual
Save to library|Salvar na biblioteca
sleep|Suspender
restart|Reiniciar
shutdown|Desligar
Hold:|Pressione:
Current values|Valores atuais
From other machines|De outros computadores
Delete all|Excluir todos
Apply JSON|Aplicar JSON
Download settings|Baixar configurações
Load a settings file…|Carregar arquivo de configurações…
The settings file includes your shortcut commands, tokens and keys: keep it private.|O arquivo pode conter comandos de atalhos, tokens e chaves de acesso. Mantenha-o privado.
Cancel|Cancelar
Pick a preset…|Escolher uma predefinição…
File Explorer (args: folder)|Explorador de Arquivos (argumento: pasta)
Store app (shell:AppsFolder\AppID)|Aplicativo da Microsoft Store (shell:AppsFolder\AppID)
Windows Settings|Configurações do Windows
Screen snip|Captura de tela
Task Manager|Gerenciador de Tarefas
Built-in: toggle mute|Ação do sistema: alternar mudo
Built-in: turn monitors off|Ação do sistema: apagar monitores
Built-in: lock the PC|Ação do sistema: bloquear o PC
Command|Comando
pick a shortcut|escolha um atalho
all keys|todos os atalhos
no address|sem endereço
＋ New page|＋ Nova página
Save all pages to a file|Salvar todas as páginas em um arquivo
⭳ Export|⭳ Exportar
Load pages from a file|Carregar páginas de um arquivo
⭱ Import|⭱ Importar
The first page|A primeira página
No pages. Add one with "New page".|Nenhuma página. Use "Nova página" para adicionar uma.
Icon|Ícone
Page name|Nome da página
Show this page on the phone|Mostrar esta página no painel
At least one page must stay enabled|Mantenha pelo menos uma página ativada
Shown|Visível
Move earlier|Mover para antes
Move later|Mover para depois
Replace with template…|Substituir por um modelo…
Duplicate page|Duplicar página
Save this page to a file to share it or use it on another computer|Salvar a página em um arquivo para compartilhar ou usar em outro computador
Export page|Exportar página
The page the panel comes back to (idle return, Back key)|Página para a qual o painel volta ao ficar inativo ou ao pressionar Voltar
Save first so the page gets an id|Salve primeiro para gerar o ID da página
🏠 Home page|🏠 Página inicial
🏠 Make home page|🏠 Definir como página inicial
Return to the home page when nobody touched the panel for this long|Voltar à página inicial após este tempo de inatividade
Back home after|Voltar ao início após
1 hour|1 hora
never|nunca
Delete page|Excluir página
Page appearance|Aparência da página
Drag a widget to move it, drag its corner to resize. Widgets cannot overlap. Click one to edit its options.|Arraste o widget para movê-lo ou arraste seu canto para redimensioná-lo. Clique nele para editar as opções. Os widgets não podem se sobrepor.
Add a widget|Adicionar widget
Live preview of the panel|Prévia ao vivo do painel
Resize|Redimensionar
Other|Outros
No widget matches.|Nenhum widget encontrado.
No free space on this page — make room first|Não há espaço nesta página. Libere espaço primeiro.
Click a widget on the page to edit it, or add one from the list.|Clique em um widget na página para editá-lo ou adicione um pela lista.
That does not fit there|O widget não cabe nesse espaço
No free space for a copy|Sem espaço para uma cópia
Duplicate|Duplicar
Remove|Remover
Widget appearance|Aparência do widget
Column|Coluna
Row|Linha
Width|Largura
Height|Altura
A stack can contain up to 12 widgets|Uma pilha comporta até 12 widgets
Drag to reorder|Arraste para reordenar
Enabled (shown in rotation)|Ativado (aparece na alternância)
Disabled (hidden)|Desativado (oculto)
Click to edit settings|Clique para editar as configurações
Close settings|Fechar configurações
Open settings|Abrir configurações
Move up|Mover para cima
Move down|Mover para baixo
This widget has no additional settings.|Este widget não tem configurações adicionais.
Drag a widget here from the palette|Arraste um widget do catálogo para cá
Stack is empty. Drag a widget here from the palette|A pilha está vazia. Arraste um widget do catálogo para cá.
＋ Add|＋ Adicionar
Click a widget row to edit its settings. Drag rows or use the arrows to reorder.|Clique em um widget para editá-lo. Arraste as linhas ou use as setas para reordenar.
Keep at least one|Mantenha pelo menos um
(automatic / all)|(automático / todos)
Refresh|Atualizar
Runs with PowerShell on Windows. The phone never sees the command, only its output. Tap the widget on the phone to run it now.|Executa no PowerShell do Windows. O painel recebe apenas o resultado. Acione o widget para executar na hora.
On Linux (bash) and macOS (zsh) this one runs instead; empty = the command above.|Comando para Linux (bash) e macOS (zsh). Em branco, usa o comando acima.
(first shortcut)|(primeiro atalho)
New shortcuts get their id when you save.|O ID do atalho é gerado ao salvar.
Send data with POST /api/push/<key> — see the Webhooks section.|Envie os dados por POST /api/push/<key>. Veja a seção Webhooks.
New page|Nova página
Blank page|Página em branco
Start from an empty grid.|Começar com uma grade vazia.
Exported|Exportado
Exported — it includes command / custom HTML widgets: check them before sharing|Exportado. Revise widgets de comando e HTML antes de compartilhar.
No pages found in that file|Nenhuma página encontrada no arquivo
Command (Windows)|Comando (Windows)
Command (Linux / macOS)|Comando (Linux / macOS)
Name, e.g. Work|Nome, por exemplo Trabalho
Could not check|Não foi possível verificar
an AI session needs me|uma sessão de IA aguarda resposta
an AI session is working|uma sessão de IA está trabalhando
music or video plays|há música ou vídeo em reprodução
an app is running|um aplicativo está em execução
an app is in front|um aplicativo está em primeiro plano
the microphone is in use|o microfone está em uso
the camera is in use|a câmera está em uso
a calendar event is on|há um evento da agenda em andamento
OBS is recording or streaming|o OBS está gravando ou transmitindo
the CPU is busy|a CPU está ocupada
I am away from the PC|estou longe do PC
it is between|o horário está entre
a pushed value|um valor recebido
an AI quota is above|o uso de um serviço de IA está acima de
a GitHub review is requested|uma revisão foi solicitada no GitHub
CI fails on my pull request|a CI falha no meu pull request
a device battery is below|a bateria de um dispositivo está abaixo de
the network is slow|a rede está lenta
always (use the days and hours below)|sempre (use os dias e horários abaixo)
show the page|mostrar a página
show a notification|mostrar uma notificação
push a value|enviar um valor
run a shortcut|executar um atalho
➕ Empty rule|➕ Regra em branco
No rules yet — start from one of the examples above.|Nenhuma regra criada. Comece por um dos exemplos acima.
✳️ Claude needs me → AI page|✳️ Claude aguarda resposta → página de IA
🎵 Music plays → music page|🎵 Música em reprodução → página Música
🔴 On air while the mic is on|🔴 No ar enquanto o microfone está ativo
📆 In a meeting → on air|📆 Em reunião → No ar
🔥 CPU busy → notification|🔥 CPU ocupada → notificação
🌙 Away → ambient page|🌙 Ausente → página Ambiente
🕙 Evenings → calm page|🕙 À noite → página Relaxamento
🔔 Doorbell → notification|🔔 Campainha → notificação
🎯 Quota above 80 % → warning|🎯 Uso acima de 80% → aviso
👀 Review requested → work page|👀 Revisão solicitada → página Sessões
❌ CI failed → notification|❌ Falha da CI → notificação
🌅 Workday mornings → daily page|🌅 Manhãs de dias úteis → página Dia a dia
🔋 Mouse battery low|🔋 Bateria fraca no mouse
🌡️ Too warm (webhook value)|🌡️ Temperatura alta (valor de webhook)
Mo|Seg
Tu|Ter
We|Qua
Th|Qui
Fr|Sex
Sa|Sáb
Su|Dom
low|baixa
normal|normal
high|alta
is on|está ativo
is above|está acima de
is below|está abaixo de
is not|é diferente de
— pick a page —|— escolha uma página —
— pick a shortcut —|— escolha um atalho —
Only on these days|Somente nestes dias
Options|Opções
Only|Somente
Wait|Aguardar
Page|Página
Enabled|Ativado
Name (shown on notifications)|Nome exibido nas notificações
● active now|● ativa agora
Run the action once|Executar a ação uma vez
Done — look at the phone|Concluído. Veja o painel.
Could not run it|Não foi possível executar
Delete|Excluir
When|Quando
Then|Então
Only while it lasts (then go back to the previous page)|Enquanto a condição durar (depois, voltar à página anterior)
Only while it lasts (a toggle shortcut switches back off)|Enquanto a condição durar (depois, reverter o atalho)
Only while it lasts (then remove the value)|Enquanto a condição durar (depois, remover o valor)
Resume rules|Retomar regras
Save first, then test|Salve antes de testar
Could not switch|Não foi possível alternar
A number|Um número
A status with a subtitle|Um status com subtítulo
A list (style: list)|Uma lista (estilo: list)
Expires after 10 minutes|Expira após 10 minutos
Notification on the phone|Notificação no painel
Switch the phone to a page|Mudar a página do painel
Refresh everything now|Atualizar tudo agora
Click to copy|Clique para copiar
Copied|Copiado
Webhooks are available locally on this PC.|Os webhooks estão disponíveis localmente neste PC.
Nothing pushed yet.|Nenhum valor recebido.
New shortcut|Novo atalho
No shortcuts yet. Add one with "New shortcut".|Nenhum atalho. Use "Novo atalho" para adicionar um.
Edit shortcut|Editar atalho
← Earlier|← Anterior
Later →|Seguinte →
▶ Test|▶ Testar
Text shown on the key|Texto exibido no botão
Icon (emoji)|Ícone (emoji)
Run a program, file or address|Abrir um programa, arquivo ou endereço
Press keys|Pressionar teclas
Type text|Digitar texto
Run a macro (several steps)|Executar uma macro (várias etapas)
What it does|Ação do atalho
Program, address or built-in command. Anything the Windows Run dialog accepts works.|Programa, endereço ou ação do sistema. Aceita os mesmos comandos da janela Executar do Windows.
Program, address or built-in command.|Programa, endereço ou ação do sistema.
Arguments|Argumentos
Working folder|Pasta de trabalho
Keys|Teclas
Text to type|Texto para digitar
Typed into whatever window has the focus|O texto é digitado na janela em foco
Steps, one per line|Etapas, uma por linha
State from a pushed value (optional)|Estado a partir de um valor recebido (opcional)
Command to switch off (optional)|Comando para desativar (opcional)
empty = the same command|em branco = mesmo comando
Arguments to switch off|Argumentos para desativar
Control request failed|Falha ao executar o controle
Define bindings here, then add widgets to a page. Save applies changes. Executable paths and credentials stay on this computer.|Configure controles aqui e adicione os widgets às páginas. Salve para aplicar. Caminhos e credenciais ficam no computador.
Allow PC audio listening|Permitir ouvir o áudio do PC
Enable hold-to-confirm power controls|Ativar controles de energia com confirmação por pressão prolongada
Allow third-party radio logo lookup (Radio Browser / TuneIn)|Permitir busca de logotipos de rádio (Radio Browser e TuneIn)
Spotify connection|Conexão com o Spotify
Register the redirect address in your Spotify Developer app. A Client ID is sufficient; no client secret is used.|Cadastre o endereço de redirecionamento no aplicativo Spotify Developer. Use o ID do cliente.
Spotify Client ID|ID de cliente do Spotify
Spotify device ID (optional)|ID do dispositivo Spotify (opcional)
Connect Spotify|Conectar Spotify
Continue to Spotify sign-in|Continuar para entrar no Spotify
Check Spotify connection|Verificar conexão com Spotify
Connected|Conectado
Not connected|Desconectado
Disconnect Spotify|Desconectar Spotify
Disconnected|Desconectado
Optional audio integrations|Integrações de áudio opcionais
SoundVolumeView executable path|Caminho do executável SoundVolumeView
Installed Voicemeeter Remote DLL path (64-bit)|Caminho da DLL do Voicemeeter Remote instalada (64 bits)
Filter stations…|Filtrar estações…
Radio stations (enable & order)|Estações de rádio (ativar e ordenar)
Order and enablement apply to all Radio widgets using the configured stations below.|A ordem e a seleção valem para todos os widgets de rádio que usam as estações abaixo.
Control bindings|Configuração dos controles
No matching radio stations.|Nenhuma estação encontrada.
No radio stations configured yet.|Nenhuma estação configurada.
Clear search to drag|Limpe a busca para reordenar
Disabled|Desativado
Control kind|Tipo de controle
Select a kind.|Selecione um tipo.
Icon / logo URL (optional)|URL do ícone ou logotipo (opcional)
Control label|Rótulo do controle
Control ID|ID do controle
Kind|Tipo
Target|Destino
Argument|Argumento
Device / port / branch|Dispositivo, porta ou branch
Value|Valor
Show task output|Mostrar resultado da tarefa
Output unavailable|Resultado indisponível
Remove control|Remover controle
Add control|Adicionar controle
New control|Novo controle
Import & verify radio stations (radio-browser.info)|Importar e verificar estações (radio-browser.info)
Country|País
Load countries first…|Carregue os países primeiro…
Station count|Quantidade de estações
Load countries|Carregar países
— Select country —|— Selecione o país —
Could not load countries from radio-browser.info.|Não foi possível carregar os países do radio-browser.info.
Import stations|Importar estações
Select a country first|Selecione um país primeiro
Could not import stations from radio-browser.info.|Não foi possível importar estações do radio-browser.info.
Check configured streams|Verificar transmissões configuradas
No radio controls configured|Nenhum controle de rádio configurado
Stream check failed|Falha ao verificar a transmissão
Unknown|Desconhecido
Available shortcut IDs|IDs dos atalhos disponíveis
Create executable, text and macro shortcuts in Deck first.|Crie primeiro os atalhos de execução, texto e macro na área de atalhos.
Audio and routine profiles|Perfis de áudio e rotinas
Profile ID|ID do perfil
Profile label|Nome do perfil
Override output device ID|ID da saída de áudio para substituir
Override microphone device ID|ID do microfone para substituir
Captured audio levels|Níveis de áudio capturados
Muted|Silenciado
Profile action IDs|IDs das ações do perfil
Control IDs to run in order|IDs dos controles na ordem de execução
Remove profile|Remover perfil
Capture current audio profile|Capturar perfil de áudio atual
Add routine profile|Adicionar perfil de rotina
New routine|Nova rotina
List device, monitor and MIDI IDs|Listar IDs de dispositivos, monitores e MIDI
Hardware discovery is running; refresh shortly.|Detectando dispositivos. Atualize em alguns instantes.
Surface style|Estilo de superfície
Inherit / current look|Herdar aparência atual
Original appearance|Aparência original
Rounded cards|Cartões arredondados
Flat surfaces|Superfícies planas
Content only|Somente conteúdo
Seamless panel|Painel contínuo
Original font|Fonte original
Rounded|Arredondada
Condensed|Condensada
Monospace|Monoespaçada
Font|Fonte
Original widget font|Fonte original do widget
Automatic|Automático
Inherit|Herdar
Font size|Tamanho da fonte
Corner radius|Arredondamento dos cantos
Widget spacing|Espaçamento entre widgets
Widget inner padding|Margem interna do widget
Page edge padding|Margem da página
Widget border|Borda do widget
Widget shadow|Sombra do widget
Original widget default|Padrão original do widget
On|Ativado
Off|Desativado
Overrides the page and global appearance. Inherit restores the preset or parent value.|Substitui a aparência da página e a global. Herdar restaura o valor do modelo ou do nível acima.
Choose a preset, then adjust individual values. Safe areas and page navigation remain reserved.|Escolha um modelo e ajuste os valores. As áreas reservadas e a navegação continuam disponíveis.
Appearance preview page|Página de prévia da aparência
Live appearance preview|Prévia ao vivo da aparência
Global defaults → page overrides → widget overrides. Preview your unsaved changes, then Save to apply them to the phone.|As opções do widget têm prioridade sobre as da página e as globais. Confira na prévia e salve para aplicar ao painel.
Keep at least one AI service|Mantenha pelo menos um serviço de IA
Version|Versão
Settings file|Arquivo de configurações
Log|Registro
Save your changes first|Salve as alterações primeiro
Hello from the settings page 👋|Olá! Esta notificação veio da página de configurações 👋
Sent — look at the phone|Enviado. Confira no painel.
Pushed "demo"|Valor "demo" enviado
The panel refreshes|O painel será atualizado
The panel reloads|O painel será recarregado
Delete all pushed values?|Excluir todos os valores recebidos?
Only on the phone|Disponível no celular
No data|Sem dados
Waiting…|Aguardando…
Add a calendar in Settings › General|Adicione uma agenda em Configurações › Geral
Previous|Anterior
Play/Pause|Reproduzir ou pausar
Next|Próxima
Mute|Silenciar
Unmute|Ativar áudio
Pause|Pausar
Resume|Retomar
Start|Iniciar
Stop|Parar
Reset|Redefinir
Now playing|Em reprodução
Battery care|Cuidados com a bateria
`));

  function tr(value) {
    if (typeof value !== 'string') return value;
    const trimmed = value.trim();
    const localized = text.get(trimmed.replace(/\s+/g, ' '));
    return localized === undefined ? value : value.replace(trimmed, localized);
  }
  function localizeCatalog(catalog) {
    for (const widget of catalog.widgets) {
      Object.assign(widget, widgets.get(widget.type));
      widget.category = tr(widget.category);
      for (const option of widget.options ?? []) {
        option.label = tr(option.label);
        for (const choice of option.choices ?? []) {
          choice[1] = tr(choice[1]);
        }
      }
    }
    catalog.templates.forEach((template) => {
      const localized = templates.get(template.id);
      if (localized) { template.title = localized.title; template.desc = localized.desc; }
      for (const widget of template.widgets) {
        const options = widget.options;
        if (options?.title) options.title = tr(options.title);
        if (options?.text?.startsWith('Today:\n')) options.text = 'Hoje:' + options.text.slice(6);
      }
    });
    return catalog;
  }

  function localizePageTitles(pages) {
    if (!Array.isArray(pages)) return;
    for (const page of pages) {
      const localized = templates.get(page.id);
      if (localized && page.title === localized.original) page.title = localized.title;
    }
  }

  function localizeStatic(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.parentElement?.closest('script, style, code, textarea, [data-i18n]')) continue;
      const label = node.data.trim().replace(/\s+/g, ' ');
      const localized = tr(label);
      if (localized !== label) node.data = node.data.replace(node.data.trim(), localized);
    }
    for (const element of root.querySelectorAll('[title], [placeholder], [aria-label]')) {
      for (const attribute of ['title', 'placeholder', 'aria-label']) {
        const value = element.getAttribute(attribute);
        if (value && tr(value) !== value) element.setAttribute(attribute, tr(value));
      }
    }
  }

  const widgetName = (id, fallback) => widgets.get(id)?.name ?? fallback;
  window.DisplayBoxPortuguese = { tr, localizeCatalog, localizePageTitles, localizeStatic, widgetName };
})();
