# IG Comment Bulk Cleaner (Ваша активность)

[🇧🇷 Português](README.md) · [🇬🇧 English](README.en.md) · [🇷🇺 Русский](README.ru.md)

[![Tampermonkey](https://img.shields.io/badge/Tampermonkey-userscript-2b6cb0?logo=tampermonkey)](https://www.tampermonkey.net/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Userscript для [Tampermonkey](https://www.tampermonkey.net/) / Violentmonkey: **массово отмечает галочки комментариев** на странице Instagram «Ваша активность → Взаимодействия → Комментарии» и **останавливается**, чтобы вы удалили их вручную. Ничего не удаляет автоматически.

## Возможности

- Плавающая панель в правом нижнем углу страницы комментариев
- **Фильтр по @username** (необязательно): отмечать только комментарии нужного аккаунта
- **Размер пачки** (по умолчанию 25) и **Задержка (мс)** между кликами (по умолчанию 100 мс)
- Кнопка **Выбрать пачку** нажимает на кружки `circle__outline` и при необходимости прокручивает страницу для подгрузки
- Кнопка **Стоп** останавливает выбор в любой момент
- По завершении панель предлагает нажать **Удалить** в самом Instagram

## Установка

**[👉 Установка в один клик через Tampermonkey](https://raw.githubusercontent.com/xkhalahari/ig-comment-bulk-cleaner/main/ig-comment-bulk-cleaner.user.js)**

Или вручную: Tampermonkey → **Панель управления → Создать новый скрипт** → вставьте [`ig-comment-bulk-cleaner.user.js`](ig-comment-bulk-cleaner.user.js) → сохраните (`Ctrl+S`).

## Использование

1. Откройте https://www.instagram.com/your_activity/interactions/comments/
2. (Необязательно) Нажмите **Выбрать** в Instagram, чтобы появились кружки выбора
3. В панели укажите фильтр `@username` (если нужно), размер пачки и задержку
4. Нажмите **Выбрать пачку** и дождитесь сообщения о готовности
5. Нажмите **Удалить** в Instagram, чтобы подтвердить удаление вручную

## Предупреждение

Не злоупотребляйте: слишком большие пачки без задержки могут вызвать временное ограничение Instagram.

## Лицензия

MIT — свободное использование и изменение.
