# Настройки Linux и Windows

Откройте **Settings** на боковой панели. Страницы настроек сгруппированы по категориям. Через **Search settings** можно найти нужный параметр по названию. Ниже используются английские названия элементов.

Текст соответствует выпуску `v2026.11.27-build.2` (см. [совместимость](/docs/compatibility#linux-and-windows)) и относится к Windows и Linux, если в разделе не указано иное. На снимках показана версия для Linux `v2026.10.6-build.1` с искусственными данными, без подключения к сети. Обмен сообщениями между разными клиентами и полное восстановление не проверялись.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Категории настроек предыдущего выпуска, включая оформление, общие настройки, уведомления, ключи и идентификацию, хранилище и дополнительные настройки." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Настройки предыдущего выпуска. В текущем выпуске категории называются Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced и Help &amp; about. Нажмите на изображение, чтобы увеличить его.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Аккаунт и устройства

- **Profile & devices** содержит **Edit profile** и **Linked devices**. См. [Ваш профиль](/docs/using/profiles/linux).
- В **Keys & identity** можно скопировать или показать открытый ключ через **Public key (npub)**.
- **Device vault** содержит **Change vault password**, а для аккаунтов с локальными ключами также **Export encrypted key (ncryptsec)**.
- В **Key packages** кнопки **Publish** и **Refresh** публикуют и обновляют ключи для приглашений, с помощью которых другие люди могут добавлять вас в чаты.
- В **Security actions** кнопка **Rotate key package now** делает текущий пакет недействительным и загружает новый. Это действие не создаёт резервную копию аккаунта. **Reveal secret key (nsec)** показывает секретный ключ локального аккаунта.

Секретные ключи удалённых подписывающих модулей здесь нельзя показать или экспортировать. Перед сменой паролей, связыванием устройств или удалением аккаунтов прочитайте [Резервное копирование и восстановление аккаунта](/docs/using/recovery/linux). Переключение аккаунтов, **Sign out** и **Sign out and wipe** доступны в профиле.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Оформление

- В **Theme** можно выбрать **System**, **Light**, **Dark** или **Browse themes**. Наведите указатель на тему для предварительного просмотра. Уберите его или нажмите Escape, чтобы вернуться к сохранённой теме.
- В **Text & size** находятся **Message text size** и **Interface zoom**.
- **Accent color**.
- В **Interface** находятся **Hand-drawn filter**, **Theme font**, **Emoji style** и **Scroll speed**.
- В **Layout** находятся **Center the conversation**, **Message line limit** и выбор формы аватаров. Значение **Never** оставляет сообщения развёрнутыми.
- В **Sharing** кнопка **Share this theme** отправляет пользовательскую тему в чат.
- В **Accessibility** находятся **Reduce motion** и **Increase contrast**.

## Уведомления

В **Desktop alerts** находятся **Desktop notifications**, **Desktop alert sound**, **Message previews** и **Send a test notification**. Звук, предпросмотр и тест доступны только при включённом **Desktop notifications**. В **In-app sounds** есть **Message tones**. См. [Уведомления](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Чаты

- **Customize composer** задаёт, какие кнопки быстрого доступа видны рядом с черновиком.
- В **Quick reactions** можно задать до 16 реакций в **One-tap reactions**.
- В **Custom emoji** можно управлять загруженными эмодзи и просматривать наборы через **Browse emoji sets**. При просмотре и импорте наборов приложение обращается к серверам изображений.
- **GM button** задаёт сообщение, которое отправляет кнопка GM.
- **Folders** позволяет организовать чаты и настроить правила их автоматического распределения по папкам. См. [Сообщения](/docs/using/messages/linux).

Enter отправляет сообщение, а Shift+Enter добавляет новую строку.

<a id="general--language"></a>
<a id="speech"></a>

## Язык и речь

- В **Language and formats** находятся **Interface language**, **Time format** и **Date format**. Интерфейс приложения доступен на английском, итальянском, немецком, японском и корейском.
- **Message translation** переводит полученные сообщения на вашем устройстве после загрузки примерно 2,5 ГБ. Включая **Enable local translation**, вы принимаете условия использования Gemma и правила о запрещённых способах использования. Функция доступна только в нативных сборках Linux, таких как AppImage и Flatpak. В Windows и портативных tar-архивах на странице отображается **Message translation is available in native Linux builds.**
- В **On this device** находятся **Speech to text** и **Read aloud**. При включении **Speech to text** появляется **Transcription model**, а при включении **Read aloud** — **Speech model**. Каждая функция работает на вашем устройстве после того, как вы загрузите на него её модель. См. [Фото, файлы и голосовые сообщения](/docs/using/media/linux).

<a id="storage"></a>

## Конфиденциальность и хранилище

- В **Disappearing messages** параметр **Default disappearing messages** задаёт таймер новых чатов, создаваемых в текущем аккаунте. Таймеры существующих чатов сохраняются.
- В **Usage reporting** переключатель **Share usage and diagnostics** по умолчанию выключен. См. [диагностику](/docs/settings/linux/diagnostics).
- В **Media cache** есть **Cached attachments** и кнопка **Clear cache**.
- В **Data folder** указан **Location**, рядом с которым есть **Copy** и **Open folder**. В Windows это `%LOCALAPPDATA%\whitenoise`.
- В **Encrypted backups** находятся **Back up local data**, **Import a backup** и **Last backup**.

> **Перед очисткой или импортом.** Очистка кеша удаляет локально кешированные вложения. Импорт резервной копии заменяет настройки, черновики, пользовательские эмодзи и темы этого устройства. Резервные копии не содержат ключей аккаунтов, состояния шифрования групп и истории сообщений. Храните отдельную резервную копию идентичности и сначала прочитайте [руководство по восстановлению](/docs/using/recovery/linux).

В Linux в папке данных находятся не все файлы приложения. Настройки могут храниться в отдельной папке конфигурации.

## Подключение

**Relay status** показывает состояние подключения. В **Published outbox relays** и **Published inbox relays** находятся опубликованные списки ваших реле, а в **Republish relay lists** их можно опубликовать повторно. **Event fetch relays** используются для открытия событий Nostr по ссылкам. Они не относятся к реле чатов. См. [Реле](/docs/settings/relays).

Здесь также находятся **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** и **Open git patches in**. См. [Управление конфиденциальностью](/docs/using/privacy/linux).

В **SOCKS5 proxy** включите **Use a SOCKS5 proxy**, введите числовой IP-адрес и порт, нажмите **Save** и перезапустите White Noise. **Use username and password** сохраняет учётные данные в хранилище. Имена реле разрешает прокси, но проверки серверов медиафайлов по-прежнему используют локальный DNS. Внешние браузеры и другие приложения не используют этот параметр. Проверка обновлений в Windows также его не использует. В Linux проверка обновлений AppImage отключена, пока настроен прокси.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Дополнительные настройки

- **Audit logs** записывает файлы журналов аудита групп на этом устройстве. По умолчанию запись выключена. См. [диагностику](/docs/settings/linux/diagnostics).
- В **Graphics** есть **Renderer**. Если окно отображается некорректно, попробуйте OpenGL или CPU, затем перезапустите White Noise.
- В **Startup** находятся **Launch at login**, **Start minimized to tray**, **Close to tray** и **Restore last selected chat on launch**. Запуск в свёрнутом виде вступит в силу при следующем запуске. Если включено **Close to tray**, после закрытия окна приложение продолжит работать в области уведомлений.
- **AI agents** предлагает инструкции для настройки коннекторов агентов. Проверьте инструкцию перед тем, как вставить её в агент, который вы запускаете и которому доверяете. Она содержит открытый npub активного аккаунта. Секретного ключа в ней нет, и White Noise не устанавливает коннектор за вас.
- В **Developer** переключатель **Developer mode** добавляет **Debug** и **KP inspector**. Для обычной переписки этот режим не нужен.

В Windows **Launch at login** добавляет запись `WhiteNoise` в автозагрузку вашей учётной записи. Если переместите портативную папку, выключите и снова включите параметр, чтобы запись указывала на новое расположение.

## Справка и сведения о приложении

- В **Support** кнопка **Reach out to support** открывает личный чат со службой поддержки White Noise. **Keyboard shortcuts** показывает сочетания клавиш.
- **Troubleshooting** содержит ссылки на решения распространённых проблем.
- Версия приложения и **Updates**. В Windows и AppImage в разделе **Updates** отображается состояние обновления и доступна кнопка **Check now**. В AppImage есть также **Automatically download updates**. В других пакетах Linux средств обновления нет. См. [Как обновлять White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date).
