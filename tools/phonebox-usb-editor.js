// Extend the agent's local editor with the page shown on the USB display.
(() => {
  const options = window.phoneboxUsbOptions;
  if (location.origin !== options.origin) return;

  function addStyle(css) {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);
  }

  if (location.pathname === '/panel/' && new URLSearchParams(location.search).has('preview')) {
    document.addEventListener('DOMContentLoaded', () => addStyle(options.panelStyle), { once: true });
    return;
  }
  if (window !== window.top || location.pathname !== '/') return;

  document.addEventListener('DOMContentLoaded', () => {
    document.title = 'DisplayBox · Editor da mini tela';
    document.querySelector('#hdr h1').textContent = 'DisplayBox';
    const lead = document.querySelector('#pages .lead');
    lead.removeAttribute('data-i18n');
    lead.textContent = 'Escolha uma página à esquerda. Arraste os widgets na grade ou adicione outros no catálogo. Use a prévia para conferir o painel e clique em Exibir na mini tela para salvar e aplicar.';

    const button = document.querySelector('#openPhone');
    button.removeAttribute('data-i18n');
    button.textContent = 'Exibir na mini tela';
    button.disabled = true;
    const status = document.createElement('span');
    status.className = 'pill';
    status.setAttribute('role', 'status');
    document.querySelector('#phone').after(status);

    const preview = document.querySelector('#previewBox');
    const { width, height } = options;
    addStyle(`
      #phone, #stageHint { display: none !important; }
      #canvas, #previewBox { aspect-ratio: ${width} / ${height}; }
      #pageEditor.live .phone { max-width: ${width + 38}px; }
      #previewBox { max-width: ${width}px; margin-inline: auto; }
      #previewBox iframe {
        width: ${width}px;
        height: ${height}px;
        transform: scale(var(--usb-preview-scale, 1)) !important;
      }
    `);
    new ResizeObserver(([entry]) => {
      preview.style.setProperty('--usb-preview-scale', entry.contentRect.width / width);
    }).observe(preview);

    let activePage;
    let saving = false;
    function updateStatus() {
      const visible = JSON.parse(saved || '{}').pages?.filter(page => page.enabled !== false) ?? [];
      const active = visible.find(page => page.id === activePage) ?? visible[0];
      status.textContent = active ? `Na mini tela: ${active.title}` : 'Nenhuma página ativa';
      button.disabled = saving || !curPage() || curPage().enabled === false;
    }

    const tabs = document.querySelector('#pageTabs');
    const observer = new MutationObserver(initialize);
    async function initialize() {
      if (!cfg) return;
      observer.disconnect();
      try {
        activePage = await window.phoneboxUsbPage();
        const index = cfg.pages.findIndex(page => page.id === activePage && page.enabled !== false);
        const selected = index >= 0 ? index : cfg.pages.findIndex(page => page.enabled !== false);
        tabs.querySelectorAll('.ptab')[selected]?.click();
        updateStatus();
        new MutationObserver(updateStatus).observe(tabs, { childList: true, subtree: true, attributes: true });
        lead.dataset.usbEditorReady = 'true';
      } catch (error) {
        toast(`Falha ao carregar a seleção da mini tela: ${error.message}`, true);
      }
    }
    if (cfg) initialize();
    else observer.observe(tabs, { childList: true });

    button.onclick = async () => {
      const index = selPage;
      saving = true;
      updateStatus();
      try {
        if (!document.querySelector('#save').disabled && !await save()) return;
        const selected = cfg.pages[index];
        if (!selected?.id || selected.enabled === false) {
          toast('Escolha uma página habilitada para a mini tela.', true);
          return;
        }
        await window.phoneboxUsbPage(selected.id);
        activePage = selected.id;
        toast(`Página selecionada: ${selected.title}`);
      } catch (error) {
        toast(`Falha ao selecionar a página: ${error.message}`, true);
      } finally {
        saving = false;
        updateStatus();
      }
    };
  }, { once: true });
})();
