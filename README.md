# IG Comment Bulk Cleaner (Sua Atividade)

[🇧🇷 Português](README.md) · [🇬🇧 English](README.en.md) · [🇷🇺 Русский](README.ru.md)

[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-2b6cb0?logo=tampermonkey)](https://www.tampermonkey.net/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Userscript para [Tampermonkey](https://www.tampermonkey.net/) / Violentmonkey que **marca comentários em lote** na página *Sua Atividade → Interações → Comentários* do Instagram e **pausa pra você excluir manualmente**. Não exclui nada automaticamente.

## O que faz

- Painel flutuante no canto inferior direito da página de comentários
- **Filtrar por @perfil** (opcional): só marca comentários daquele usuário
- **Qtd. no lote** (padrão 25) e **Delay (ms)** entre cliques (padrão 100 ms)
- Botão **Selecionar lote** marca as bolinhas `circle__outline` e rola a página para carregar mais se precisar
- Botão **Parar** interrompe a seleção a qualquer momento
- Ao terminar, o painel avisa: é só clicar em **Excluir** no próprio Instagram

## Instalação

**[👉 Instalar com 1 clique no Tampermonkey](https://raw.githubusercontent.com/xkhalahari/ig-comment-bulk-cleaner/main/ig-comment-bulk-cleaner.user.js)**

Ou manualmente: Tampermonkey → **Painel → Adicionar novo script** → cole o conteúdo de [`ig-comment-bulk-cleaner.user.js`](ig-comment-bulk-cleaner.user.js) → salvar (`Ctrl+S`).

## Uso

1. Acesse https://www.instagram.com/your_activity/interactions/comments/
2. (Opcional) Clique em **Selecionar** no Instagram para que as bolinhas de seleção apareçam
3. No painel, informe o `@perfil` (se quiser filtrar), a quantidade e o delay
4. Clique em **Selecionar lote** e aguarde a mensagem de lote pronto
5. Clique em **Excluir** no Instagram para confirmar a remoção manualmente

## Aviso

Use com moderação: seleções muito grandes ou sem delay podem disparar limitação temporária do Instagram.

## Licença

MIT — use e modifique à vontade.
