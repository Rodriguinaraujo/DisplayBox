# DisplayBox

![DisplayBox](docs/displaybox/icon.png)

[English](README.md) · [Documentação original do PhoneBox](README.phonebox.md)

**Monitoramento do PC em uma mini tela USB de 3,5 polegadas.**

O DisplayBox é uma adaptação independente do [PhoneBox](https://github.com/ersinkoc/phonebox) para Windows. Aproveita os widgets e o editor visual do projeto original para exibir as informações do computador em uma mini tela USB, sem precisar de celular Android.

## Recursos
- Páginas e widgets personalizáveis para CPU, GPU, memória, discos e rede.
- Editor visual de layout e interface em português do Brasil.
- Aplicativo na bandeja, com opção de iniciar junto com o Windows.
- Orientações horizontal e vertical, ajuste de brilho e desligamento da tela USB.

## Requisitos
- Windows 10 (build 19041 ou superior) ou Windows 11, x64.
- Tela USB Turing de 3,5 polegadas, Rev. A, 480 × 320 (320 × 480 na vertical). Detecção automática voltada ao VID:PID 1A86:5722 e identificadores compatíveis. Outros modelos e revisões não têm compatibilidade confirmada.
- Microsoft Edge ou Google Chrome; driver serial USB compatível, se necessário.

A temperatura da CPU pode exigir um provedor de sensores, como o LibreHardwareMonitor. As leituras variam por computador.

## Instalação
Quando uma versão estiver disponível, baixe o instalador Windows x64 nas [Releases](https://github.com/Rodriguinaraujo/DisplayBox/releases) e confira a soma SHA-256 publicada. O instalador 1.5.0 não possui assinatura Authenticode; não desative proteções do Windows.

1. Conecte a tela USB compatível ao PC.
2. Instale o DisplayBox e abra pelo menu Iniciar.
3. No ícone da bandeja, escolha **Personalizar**. Se desejar, ative **Iniciar com o Windows na bandeja**.

As configurações ficam no perfil local do DisplayBox. Integrações opcionais herdadas podem acessar serviços externos se configuradas.

## Compilar
Instale o SDK .NET 10, Python com pip e Inno Setup 6. Na raiz do repositório, execute:

    powershell -NoProfile -File .\packaging\windows\Build-Installer.ps1 -IsccPath "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"

Ajuste o caminho do ISCC.exe conforme sua instalação. O script gera o instalador em dist/installer. O código, a documentação e os fluxos de publicação originais do PhoneBox foram preservados para referência; os fluxos arquivados e instaladores Android do PhoneBox não servem para publicar o DisplayBox.

## Créditos e licença
DisplayBox é mantido por **Rodrigo Araújo Rodrigues**, como adaptação independente do projeto **PhoneBox**, criado por **Ersin Koç** e colaboradores.

- Projeto original: https://github.com/ersinkoc/phonebox
- Base original: PhoneBox 0.13.0, commit 529c682617c9178c324d6c5b6087dc813123adc9.
- A licença MIT e o aviso original de direitos autorais estão preservados em [LICENSE](LICENSE). DisplayBox: [MIT](LICENSE-DISPLAYBOX).
- O histórico Git original foi mantido. Componentes de terceiros possuem licenças próprias; consulte [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Obrigado aos colaboradores do PhoneBox por tornarem esta adaptação possível. O DisplayBox não é uma versão oficial do PhoneBox e não implica afiliação ou endosso.
