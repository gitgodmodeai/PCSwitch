'use strict';
// PCSwitch interface translations for sending messages to AI sessions from the phone (Claude Code and VS Code
// Copilot Chat), the VS Code Copilot sessions settings and the Session chat widget. See docs/DEVELOPMENT.md for the
// locale checks.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PCSwitchLocaleData = Object.assign(pbNightMerge(window.PCSwitchLocaleData || {}, {
  "en": {
    "strings": {
      "s.vscode.sendFromPhone": "Send messages from the phone into an idle VS Code Copilot Chat session (needs the PCSwitch send extension in VS Code; the message appears in the chat box and is submitted there)"
    }
  },
  "tr": {
    "strings": {
      "s.vscode.title": "VS Code Copilot oturumları",
      "s.vscode.hint": "Son VS Code Copilot Chat oturumlarını AI oturumları widget'ında gösterir (varsayılan olarak kapalı). Yalnızca her isteğin durumu ve model kimliği okunur; sohbet metni asla gösterilmez, saklanmaz veya gönderilmez. Proje adları, VS Code'un workspaceStorage klasöründeki klasör adından alınır.",
      "s.vscode.sessions": "VS Code Copilot oturumlarını göster",
      "s.vscode.shareConversation": "Konuşmayı telefonda göster (son istemlerini ve yanıtlarını görmek için bir VS Code Copilot oturumuna dokunun; bunlar yalnızca yerel bağlantı üzerinden telefonunuza gönderilir)",
      "s.vscode.sendFromPhone": "Telefondan boştaki bir VS Code Copilot Chat oturumuna mesaj gönder (VS Code'da PCSwitch gönderme uzantısı gerekir; mesaj sohbet kutusunda görünür ve orada gönderilir)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Konuşma kapalı. Ayarlar › VS Code Copilot oturumları › Konuşmayı telefonda göster bölümünden açın.",
      "s.claude.sendFromPhone": "Telefondan mesaj gönder (boştaki bir Claude Code oturumunun ayrıntılarına bir mesaj yazın; oturum kendi klasöründe devam eder ve yanıt onun dökümüne gider)"
    },
    "catalog": {
      "Session chat": "Oturum sohbeti",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "AI oturumları widget'ında seçilen (ya da en meşgul) AI oturumunun konuşması; adımlar ve Claude Code'a veya VS Code Copilot Chat'e mesaj göndermek için bir kutuyla."
    },
    "panel": {
      "Send": "Gönder",
      "That message is too long to send from the phone.": "Bu mesaj telefondan gönderilemeyecek kadar uzun.",
      "Sent. The answer appears in the conversation above.": "Gönderildi. Yanıt yukarıdaki konuşmada görünür.",
      "Could not send the message.": "Mesaj gönderilemedi.",
      "Session chat": "Oturum sohbeti",
      "No AI session is running.": "Çalışan bir AI oturumu yok.",
      "This session has no conversation on the phone.": "Bu oturumun telefonda konuşması yok.",
      "Message Copilot Chat": "Copilot Chat'e yazın",
      "Message to Copilot Chat": "Copilot Chat'e mesaj",
      "Message Claude": "Claude'a yazın",
      "Message to Claude": "Claude'a mesaj",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Konuşma kapalı. Ayarlar › VS Code Copilot oturumları › Konuşmayı telefonda göster bölümünden açın."
    }
  },
  "de": {
    "strings": {
      "s.vscode.title": "VS Code Copilot-Sitzungen",
      "s.vscode.hint": "Zeigt aktuelle VS Code Copilot Chat-Sitzungen im KI-Sitzungen-Widget an (standardmäßig aus). Gelesen werden nur der Status und die Modell-ID jeder Anfrage; Chattext wird nie angezeigt, gespeichert oder gesendet. Projektnamen verwenden den Ordnernamen aus dem workspaceStorage von VS Code.",
      "s.vscode.sessions": "VS Code Copilot-Sitzungen anzeigen",
      "s.vscode.shareConversation": "Unterhaltung auf dem Telefon anzeigen (tippe auf eine VS Code Copilot-Sitzung, um ihre letzten Prompts und Antworten zu sehen; sie werden nur über die lokale Verbindung an dein Telefon gesendet)",
      "s.vscode.sendFromPhone": "Nachrichten vom Telefon an eine untätige VS Code Copilot Chat-Sitzung senden (benötigt die PCSwitch-Sendeerweiterung in VS Code; die Nachricht erscheint im Chatfeld und wird dort abgeschickt)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Die Unterhaltung ist aus. Schalte sie unter Einstellungen › VS Code Copilot-Sitzungen › Unterhaltung auf dem Telefon anzeigen ein.",
      "s.claude.sendFromPhone": "Nachrichten vom Telefon senden (tippe eine Nachricht in die Details einer untätigen Claude Code-Sitzung; sie setzt diese Sitzung in ihrem eigenen Ordner fort, und die Antwort landet in ihrem Verlauf)"
    },
    "catalog": {
      "Session chat": "Sitzungs-Chat",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Die Unterhaltung der im KI-Sitzungen-Widget gewählten KI-Sitzung (oder der aktivsten), mit den Schritten und einem Feld, um Claude Code oder VS Code Copilot Chat eine Nachricht zu senden."
    },
    "panel": {
      "Send": "Senden",
      "That message is too long to send from the phone.": "Diese Nachricht ist zu lang, um sie vom Telefon zu senden.",
      "Sent. The answer appears in the conversation above.": "Gesendet. Die Antwort erscheint oben in der Unterhaltung.",
      "Could not send the message.": "Die Nachricht konnte nicht gesendet werden.",
      "Session chat": "Sitzungs-Chat",
      "No AI session is running.": "Es läuft keine KI-Sitzung.",
      "This session has no conversation on the phone.": "Diese Sitzung hat keine Unterhaltung auf dem Telefon.",
      "Message Copilot Chat": "Nachricht an Copilot Chat",
      "Message to Copilot Chat": "Nachricht an Copilot Chat",
      "Message Claude": "Nachricht an Claude",
      "Message to Claude": "Nachricht an Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Die Unterhaltung ist aus. Schalte sie unter Einstellungen › VS Code Copilot-Sitzungen › Unterhaltung auf dem Telefon anzeigen ein."
    }
  },
  "fr": {
    "strings": {
      "s.vscode.title": "Sessions VS Code Copilot",
      "s.vscode.hint": "Affiche les sessions récentes de VS Code Copilot Chat dans le widget Sessions d’IA (désactivé par défaut). Seuls l’état et l’identifiant du modèle de chaque requête sont lus ; le texte des conversations n’est jamais affiché, stocké ni envoyé. Les noms de projet reprennent le nom du dossier dans le workspaceStorage de VS Code.",
      "s.vscode.sessions": "Afficher les sessions VS Code Copilot",
      "s.vscode.shareConversation": "Afficher la conversation sur le téléphone (touchez une session VS Code Copilot pour voir ses invites et réponses récentes ; elles ne sont envoyées qu’à votre téléphone, par la liaison locale)",
      "s.vscode.sendFromPhone": "Envoyer des messages depuis le téléphone à une session VS Code Copilot Chat inactive (nécessite l’extension d’envoi PCSwitch dans VS Code ; le message apparaît dans la zone de discussion et y est envoyé)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "La conversation est désactivée. Activez-la dans Paramètres › Sessions VS Code Copilot › Afficher la conversation sur le téléphone.",
      "s.claude.sendFromPhone": "Envoyer des messages depuis le téléphone (saisissez un message dans les détails d’une session Claude Code inactive ; il poursuit cette session dans son propre dossier, et la réponse va dans sa transcription)"
    },
    "catalog": {
      "Session chat": "Discussion de session",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "La conversation de la session d’IA choisie dans le widget Sessions d’IA (ou de la plus active), avec les étapes et une zone pour envoyer un message à Claude Code ou à VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Envoyer",
      "That message is too long to send from the phone.": "Ce message est trop long pour être envoyé depuis le téléphone.",
      "Sent. The answer appears in the conversation above.": "Envoyé. La réponse apparaît dans la conversation ci-dessus.",
      "Could not send the message.": "Impossible d’envoyer le message.",
      "Session chat": "Discussion de session",
      "No AI session is running.": "Aucune session d’IA n’est en cours.",
      "This session has no conversation on the phone.": "Cette session n’a pas de conversation sur le téléphone.",
      "Message Copilot Chat": "Message à Copilot Chat",
      "Message to Copilot Chat": "Message à Copilot Chat",
      "Message Claude": "Message à Claude",
      "Message to Claude": "Message à Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "La conversation est désactivée. Activez-la dans Paramètres › Sessions VS Code Copilot › Afficher la conversation sur le téléphone."
    }
  },
  "es": {
    "strings": {
      "s.vscode.title": "Sesiones de VS Code Copilot",
      "s.vscode.hint": "Muestra las sesiones recientes de VS Code Copilot Chat en el widget de sesiones de IA (desactivado por defecto). Solo se leen el estado y el id del modelo de cada solicitud; el texto del chat nunca se muestra, guarda ni envía. Los nombres de proyecto usan el nombre de la carpeta del workspaceStorage de VS Code.",
      "s.vscode.sessions": "Mostrar sesiones de VS Code Copilot",
      "s.vscode.shareConversation": "Mostrar la conversación en el teléfono (toca una sesión de VS Code Copilot para ver sus indicaciones y respuestas recientes; solo se envían a tu teléfono por el enlace local)",
      "s.vscode.sendFromPhone": "Enviar mensajes desde el teléfono a una sesión inactiva de VS Code Copilot Chat (requiere la extensión de envío de PCSwitch en VS Code; el mensaje aparece en el cuadro del chat y se envía allí)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "La conversación está desactivada. Actívala en Ajustes › Sesiones de VS Code Copilot › Mostrar la conversación en el teléfono.",
      "s.claude.sendFromPhone": "Enviar mensajes desde el teléfono (escribe un mensaje en los detalles de una sesión inactiva de Claude Code; continúa esa sesión en su propia carpeta y la respuesta va a su transcripción)"
    },
    "catalog": {
      "Session chat": "Chat de la sesión",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "La conversación de la sesión de IA elegida en el widget de sesiones de IA (o de la más activa), con los pasos y un cuadro para enviar un mensaje a Claude Code o a VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Enviar",
      "That message is too long to send from the phone.": "Ese mensaje es demasiado largo para enviarlo desde el teléfono.",
      "Sent. The answer appears in the conversation above.": "Enviado. La respuesta aparece en la conversación de arriba.",
      "Could not send the message.": "No se pudo enviar el mensaje.",
      "Session chat": "Chat de la sesión",
      "No AI session is running.": "No hay ninguna sesión de IA en curso.",
      "This session has no conversation on the phone.": "Esta sesión no tiene conversación en el teléfono.",
      "Message Copilot Chat": "Mensaje para Copilot Chat",
      "Message to Copilot Chat": "Mensaje para Copilot Chat",
      "Message Claude": "Mensaje para Claude",
      "Message to Claude": "Mensaje para Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "La conversación está desactivada. Actívala en Ajustes › Sesiones de VS Code Copilot › Mostrar la conversación en el teléfono."
    }
  },
  "it": {
    "strings": {
      "s.vscode.title": "Sessioni di VS Code Copilot",
      "s.vscode.hint": "Mostra le sessioni recenti di VS Code Copilot Chat nel widget Sessioni IA (disattivato per impostazione predefinita). Vengono letti solo lo stato e l’id del modello di ogni richiesta; il testo della chat non viene mai mostrato, salvato o inviato. I nomi dei progetti usano il nome della cartella dal workspaceStorage di VS Code.",
      "s.vscode.sessions": "Mostra le sessioni di VS Code Copilot",
      "s.vscode.shareConversation": "Mostra la conversazione sul telefono (tocca una sessione di VS Code Copilot per vedere i prompt e le risposte recenti; vengono inviati solo al tuo telefono tramite il collegamento locale)",
      "s.vscode.sendFromPhone": "Invia messaggi dal telefono a una sessione inattiva di VS Code Copilot Chat (richiede l’estensione di invio di PCSwitch in VS Code; il messaggio compare nella casella della chat e viene inviato lì)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "La conversazione è disattivata. Attivala in Impostazioni › Sessioni di VS Code Copilot › Mostra la conversazione sul telefono.",
      "s.claude.sendFromPhone": "Invia messaggi dal telefono (scrivi un messaggio nei dettagli di una sessione inattiva di Claude Code; la sessione prosegue nella sua cartella e la risposta finisce nella sua trascrizione)"
    },
    "catalog": {
      "Session chat": "Chat della sessione",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "La conversazione della sessione IA scelta nel widget Sessioni IA (o della più attiva), con i passaggi e una casella per inviare un messaggio a Claude Code o a VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Invia",
      "That message is too long to send from the phone.": "Questo messaggio è troppo lungo per essere inviato dal telefono.",
      "Sent. The answer appears in the conversation above.": "Inviato. La risposta compare nella conversazione qui sopra.",
      "Could not send the message.": "Impossibile inviare il messaggio.",
      "Session chat": "Chat della sessione",
      "No AI session is running.": "Nessuna sessione IA in corso.",
      "This session has no conversation on the phone.": "Questa sessione non ha una conversazione sul telefono.",
      "Message Copilot Chat": "Messaggio a Copilot Chat",
      "Message to Copilot Chat": "Messaggio a Copilot Chat",
      "Message Claude": "Messaggio a Claude",
      "Message to Claude": "Messaggio a Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "La conversazione è disattivata. Attivala in Impostazioni › Sessioni di VS Code Copilot › Mostra la conversazione sul telefono."
    }
  },
  "pt": {
    "strings": {
      "s.vscode.title": "Sessões do VS Code Copilot",
      "s.vscode.hint": "Mostra as sessões recentes do VS Code Copilot Chat no widget de sessões de IA (desativado por predefinição). Só são lidos o estado e o id do modelo de cada pedido; o texto do chat nunca é mostrado, guardado nem enviado. Os nomes dos projetos usam o nome da pasta do workspaceStorage do VS Code.",
      "s.vscode.sessions": "Mostrar sessões do VS Code Copilot",
      "s.vscode.shareConversation": "Mostrar a conversa no telefone (toque numa sessão do VS Code Copilot para ver os pedidos e respostas recentes; são enviados só para o seu telefone pela ligação local)",
      "s.vscode.sendFromPhone": "Enviar mensagens do telefone para uma sessão inativa do VS Code Copilot Chat (requer a extensão de envio do PCSwitch no VS Code; a mensagem aparece na caixa do chat e é submetida aí)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "A conversa está desligada. Ative-a em Definições › Sessões do VS Code Copilot › Mostrar a conversa no telefone.",
      "s.claude.sendFromPhone": "Enviar mensagens do telefone (escreva uma mensagem nos detalhes de uma sessão inativa do Claude Code; ela continua essa sessão na própria pasta, e a resposta vai para a sua transcrição)"
    },
    "catalog": {
      "Session chat": "Chat da sessão",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "A conversa da sessão de IA escolhida no widget de sessões de IA (ou da mais ativa), com os passos e uma caixa para enviar uma mensagem ao Claude Code ou ao VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Enviar",
      "That message is too long to send from the phone.": "Essa mensagem é demasiado longa para enviar a partir do telefone.",
      "Sent. The answer appears in the conversation above.": "Enviada. A resposta aparece na conversa acima.",
      "Could not send the message.": "Não foi possível enviar a mensagem.",
      "Session chat": "Chat da sessão",
      "No AI session is running.": "Nenhuma sessão de IA está em curso.",
      "This session has no conversation on the phone.": "Esta sessão não tem conversa no telefone.",
      "Message Copilot Chat": "Mensagem para o Copilot Chat",
      "Message to Copilot Chat": "Mensagem para o Copilot Chat",
      "Message Claude": "Mensagem para o Claude",
      "Message to Claude": "Mensagem para o Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "A conversa está desligada. Ative-a em Definições › Sessões do VS Code Copilot › Mostrar a conversa no telefone."
    }
  },
  "pt-BR": {
    "strings": {
      "s.vscode.title": "Sessões do VS Code Copilot",
      "s.vscode.hint": "Mostra as sessões recentes do VS Code Copilot Chat no widget de sessões de IA (desativado por padrão). Só o estado e o id do modelo de cada solicitação são lidos; o texto do chat nunca é mostrado, armazenado nem enviado. Os nomes dos projetos usam o nome da pasta do workspaceStorage do VS Code.",
      "s.vscode.sessions": "Mostrar sessões do VS Code Copilot",
      "s.vscode.shareConversation": "Mostrar a conversa no celular (toque em uma sessão do VS Code Copilot para ver os prompts e respostas recentes; eles são enviados só para o seu celular pela conexão local)",
      "s.vscode.sendFromPhone": "Enviar mensagens do celular para uma sessão ociosa do VS Code Copilot Chat (requer a extensão de envio do PCSwitch no VS Code; a mensagem aparece na caixa do chat e é enviada lá)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "A conversa está desligada. Ative em Configurações › Sessões do VS Code Copilot › Mostrar a conversa no celular.",
      "s.claude.sendFromPhone": "Enviar mensagens do celular (digite uma mensagem nos detalhes de uma sessão ociosa do Claude Code; ela continua essa sessão na própria pasta, e a resposta vai para a transcrição dela)"
    },
    "catalog": {
      "Session chat": "Chat da sessão",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "A conversa da sessão de IA escolhida no widget de sessões de IA (ou da mais ativa), com as etapas e uma caixa para enviar uma mensagem ao Claude Code ou ao VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Enviar",
      "That message is too long to send from the phone.": "Essa mensagem é longa demais para enviar pelo celular.",
      "Sent. The answer appears in the conversation above.": "Enviada. A resposta aparece na conversa acima.",
      "Could not send the message.": "Não foi possível enviar a mensagem.",
      "Session chat": "Chat da sessão",
      "No AI session is running.": "Nenhuma sessão de IA está em andamento.",
      "This session has no conversation on the phone.": "Esta sessão não tem conversa no celular.",
      "Message Copilot Chat": "Mensagem para o Copilot Chat",
      "Message to Copilot Chat": "Mensagem para o Copilot Chat",
      "Message Claude": "Mensagem para o Claude",
      "Message to Claude": "Mensagem para o Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "A conversa está desligada. Ative em Configurações › Sessões do VS Code Copilot › Mostrar a conversa no celular."
    }
  },
  "ro": {
    "strings": {
      "s.vscode.title": "Sesiuni VS Code Copilot",
      "s.vscode.hint": "Afișează sesiunile recente VS Code Copilot Chat în widgetul Sesiuni AI (dezactivat implicit). Se citesc doar starea și id-ul modelului fiecărei cereri; textul conversației nu este niciodată afișat, stocat sau trimis. Numele proiectelor folosesc numele folderului din workspaceStorage al VS Code.",
      "s.vscode.sessions": "Afișează sesiunile VS Code Copilot",
      "s.vscode.shareConversation": "Afișează conversația pe telefon (atinge o sesiune VS Code Copilot ca să vezi solicitările și răspunsurile recente; acestea sunt trimise doar pe telefonul tău, prin legătura locală)",
      "s.vscode.sendFromPhone": "Trimite mesaje de pe telefon într-o sesiune VS Code Copilot Chat inactivă (necesită extensia de trimitere PCSwitch în VS Code; mesajul apare în caseta de chat și este trimis acolo)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Conversația este dezactivată. Activeaz-o în Setări › Sesiuni VS Code Copilot › Afișează conversația pe telefon.",
      "s.claude.sendFromPhone": "Trimite mesaje de pe telefon (scrie un mesaj în detaliile unei sesiuni Claude Code inactive; sesiunea continuă în propriul folder, iar răspunsul ajunge în transcrierea ei)"
    },
    "catalog": {
      "Session chat": "Chat sesiune",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Conversația sesiunii AI alese în widgetul Sesiuni AI (sau a celei mai active), cu pașii și o casetă pentru a trimite un mesaj către Claude Code sau VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Trimite",
      "That message is too long to send from the phone.": "Mesajul este prea lung pentru a fi trimis de pe telefon.",
      "Sent. The answer appears in the conversation above.": "Trimis. Răspunsul apare în conversația de mai sus.",
      "Could not send the message.": "Mesajul nu a putut fi trimis.",
      "Session chat": "Chat sesiune",
      "No AI session is running.": "Nu rulează nicio sesiune AI.",
      "This session has no conversation on the phone.": "Această sesiune nu are conversație pe telefon.",
      "Message Copilot Chat": "Mesaj către Copilot Chat",
      "Message to Copilot Chat": "Mesaj către Copilot Chat",
      "Message Claude": "Mesaj către Claude",
      "Message to Claude": "Mesaj către Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Conversația este dezactivată. Activeaz-o în Setări › Sesiuni VS Code Copilot › Afișează conversația pe telefon."
    }
  },
  "nl": {
    "strings": {
      "s.vscode.title": "VS Code Copilot-sessies",
      "s.vscode.hint": "Toont recente VS Code Copilot Chat-sessies in de widget AI-sessies (standaard uit). Alleen de status en het model-id van elk verzoek worden gelezen; chattekst wordt nooit getoond, opgeslagen of verzonden. Projectnamen gebruiken de mapnaam uit de workspaceStorage van VS Code.",
      "s.vscode.sessions": "VS Code Copilot-sessies tonen",
      "s.vscode.shareConversation": "Het gesprek op de telefoon tonen (tik op een VS Code Copilot-sessie om de recente prompts en antwoorden te zien; die gaan alleen via de lokale verbinding naar je telefoon)",
      "s.vscode.sendFromPhone": "Berichten vanaf de telefoon naar een inactieve VS Code Copilot Chat-sessie sturen (vereist de PCSwitch-verzendextensie in VS Code; het bericht verschijnt in het chatvak en wordt daar verstuurd)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Het gesprek staat uit. Zet het aan via Instellingen › VS Code Copilot-sessies › Het gesprek op de telefoon tonen.",
      "s.claude.sendFromPhone": "Berichten vanaf de telefoon sturen (typ een bericht in de details van een inactieve Claude Code-sessie; die sessie gaat verder in haar eigen map en het antwoord komt in haar transcript)"
    },
    "catalog": {
      "Session chat": "Sessiechat",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Het gesprek van de AI-sessie die in de widget AI-sessies is gekozen (of de drukste), met de stappen en een vak om een bericht naar Claude Code of VS Code Copilot Chat te sturen."
    },
    "panel": {
      "Send": "Versturen",
      "That message is too long to send from the phone.": "Dat bericht is te lang om vanaf de telefoon te versturen.",
      "Sent. The answer appears in the conversation above.": "Verstuurd. Het antwoord verschijnt hierboven in het gesprek.",
      "Could not send the message.": "Het bericht kon niet worden verstuurd.",
      "Session chat": "Sessiechat",
      "No AI session is running.": "Er draait geen AI-sessie.",
      "This session has no conversation on the phone.": "Deze sessie heeft geen gesprek op de telefoon.",
      "Message Copilot Chat": "Bericht aan Copilot Chat",
      "Message to Copilot Chat": "Bericht aan Copilot Chat",
      "Message Claude": "Bericht aan Claude",
      "Message to Claude": "Bericht aan Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Het gesprek staat uit. Zet het aan via Instellingen › VS Code Copilot-sessies › Het gesprek op de telefoon tonen."
    }
  },
  "pl": {
    "strings": {
      "s.vscode.title": "Sesje VS Code Copilot",
      "s.vscode.hint": "Pokazuje ostatnie sesje VS Code Copilot Chat w widżecie Sesje AI (domyślnie wyłączone). Odczytywany jest tylko stan i identyfikator modelu każdego żądania; tekst czatu nigdy nie jest pokazywany, zapisywany ani wysyłany. Nazwy projektów pochodzą z nazwy folderu w workspaceStorage VS Code.",
      "s.vscode.sessions": "Pokaż sesje VS Code Copilot",
      "s.vscode.shareConversation": "Pokaż konwersację na telefonie (stuknij sesję VS Code Copilot, aby zobaczyć jej ostatnie prompty i odpowiedzi; są wysyłane tylko na twój telefon przez połączenie lokalne)",
      "s.vscode.sendFromPhone": "Wysyłaj wiadomości z telefonu do bezczynnej sesji VS Code Copilot Chat (wymaga rozszerzenia wysyłania PCSwitch w VS Code; wiadomość pojawia się w polu czatu i jest tam wysyłana)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Konwersacja jest wyłączona. Włącz ją w Ustawienia › Sesje VS Code Copilot › Pokaż konwersację na telefonie.",
      "s.claude.sendFromPhone": "Wysyłaj wiadomości z telefonu (wpisz wiadomość w szczegółach bezczynnej sesji Claude Code; kontynuuje ona tę sesję w jej własnym folderze, a odpowiedź trafia do jej transkryptu)"
    },
    "catalog": {
      "Session chat": "Czat sesji",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Konwersacja sesji AI wybranej w widżecie Sesje AI (lub najbardziej zajętej), z krokami i polem do wysłania wiadomości do Claude Code lub VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Wyślij",
      "That message is too long to send from the phone.": "Ta wiadomość jest za długa, by wysłać ją z telefonu.",
      "Sent. The answer appears in the conversation above.": "Wysłano. Odpowiedź pojawi się w konwersacji powyżej.",
      "Could not send the message.": "Nie udało się wysłać wiadomości.",
      "Session chat": "Czat sesji",
      "No AI session is running.": "Żadna sesja AI nie działa.",
      "This session has no conversation on the phone.": "Ta sesja nie ma konwersacji na telefonie.",
      "Message Copilot Chat": "Wiadomość do Copilot Chat",
      "Message to Copilot Chat": "Wiadomość do Copilot Chat",
      "Message Claude": "Wiadomość do Claude",
      "Message to Claude": "Wiadomość do Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Konwersacja jest wyłączona. Włącz ją w Ustawienia › Sesje VS Code Copilot › Pokaż konwersację na telefonie."
    }
  },
  "ru": {
    "strings": {
      "s.vscode.title": "Сеансы VS Code Copilot",
      "s.vscode.hint": "Показывать последние сеансы VS Code Copilot Chat в виджете «Сеансы ИИ» (по умолчанию выключено). Читаются только состояние и id модели каждого запроса; текст чата никогда не показывается, не сохраняется и не отправляется. Имена проектов берутся из имени папки в workspaceStorage VS Code.",
      "s.vscode.sessions": "Показывать сеансы VS Code Copilot",
      "s.vscode.shareConversation": "Показывать переписку на телефоне (нажмите сеанс VS Code Copilot, чтобы увидеть последние запросы и ответы; они отправляются только на ваш телефон по локальному соединению)",
      "s.vscode.sendFromPhone": "Отправлять сообщения с телефона в простаивающий сеанс VS Code Copilot Chat (нужно расширение отправки PCSwitch в VS Code; сообщение появляется в поле чата и отправляется там)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Переписка выключена. Включите её в Настройки › Сеансы VS Code Copilot › Показывать переписку на телефоне.",
      "s.claude.sendFromPhone": "Отправлять сообщения с телефона (введите сообщение в сведениях простаивающего сеанса Claude Code; он продолжит этот сеанс в его папке, а ответ попадёт в его журнал)"
    },
    "catalog": {
      "Session chat": "Чат сеанса",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Переписка сеанса ИИ, выбранного в виджете «Сеансы ИИ» (или самого занятого), с шагами и полем для отправки сообщения в Claude Code или VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Отправить",
      "That message is too long to send from the phone.": "Это сообщение слишком длинное для отправки с телефона.",
      "Sent. The answer appears in the conversation above.": "Отправлено. Ответ появится в переписке выше.",
      "Could not send the message.": "Не удалось отправить сообщение.",
      "Session chat": "Чат сеанса",
      "No AI session is running.": "Нет запущенных сеансов ИИ.",
      "This session has no conversation on the phone.": "У этого сеанса нет переписки на телефоне.",
      "Message Copilot Chat": "Сообщение для Copilot Chat",
      "Message to Copilot Chat": "Сообщение для Copilot Chat",
      "Message Claude": "Сообщение для Claude",
      "Message to Claude": "Сообщение для Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Переписка выключена. Включите её в Настройки › Сеансы VS Code Copilot › Показывать переписку на телефоне."
    }
  },
  "el": {
    "strings": {
      "s.vscode.title": "Συνεδρίες VS Code Copilot",
      "s.vscode.hint": "Εμφανίζει τις πρόσφατες συνεδρίες VS Code Copilot Chat στο widget Συνεδρίες AI (ανενεργό από προεπιλογή). Διαβάζονται μόνο η κατάσταση και το id μοντέλου κάθε αιτήματος· το κείμενο της συνομιλίας δεν εμφανίζεται, δεν αποθηκεύεται και δεν στέλνεται ποτέ. Τα ονόματα έργων προέρχονται από το όνομα του φακέλου στο workspaceStorage του VS Code.",
      "s.vscode.sessions": "Εμφάνιση συνεδριών VS Code Copilot",
      "s.vscode.shareConversation": "Εμφάνιση της συνομιλίας στο τηλέφωνο (πάτα σε μια συνεδρία VS Code Copilot για να δεις τις πρόσφατες προτροπές και απαντήσεις της· στέλνονται μόνο στο τηλέφωνό σου μέσω της τοπικής σύνδεσης)",
      "s.vscode.sendFromPhone": "Αποστολή μηνυμάτων από το τηλέφωνο σε μια αδρανή συνεδρία VS Code Copilot Chat (χρειάζεται την επέκταση αποστολής PCSwitch στο VS Code· το μήνυμα εμφανίζεται στο πλαίσιο συνομιλίας και υποβάλλεται εκεί)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Η συνομιλία είναι απενεργοποιημένη. Ενεργοποίησέ την στις Ρυθμίσεις › Συνεδρίες VS Code Copilot › Εμφάνιση της συνομιλίας στο τηλέφωνο.",
      "s.claude.sendFromPhone": "Αποστολή μηνυμάτων από το τηλέφωνο (γράψε ένα μήνυμα στις λεπτομέρειες μιας αδρανούς συνεδρίας Claude Code· συνεχίζει αυτή τη συνεδρία στον δικό της φάκελο και η απάντηση πηγαίνει στο ιστορικό της)"
    },
    "catalog": {
      "Session chat": "Συνομιλία συνεδρίας",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Η συνομιλία της συνεδρίας AI που επιλέχθηκε στο widget Συνεδρίες AI (ή της πιο απασχολημένης), με τα βήματα και ένα πλαίσιο για αποστολή μηνύματος στο Claude Code ή στο VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Αποστολή",
      "That message is too long to send from the phone.": "Αυτό το μήνυμα είναι πολύ μεγάλο για αποστολή από το τηλέφωνο.",
      "Sent. The answer appears in the conversation above.": "Στάλθηκε. Η απάντηση εμφανίζεται στη συνομιλία παραπάνω.",
      "Could not send the message.": "Δεν ήταν δυνατή η αποστολή του μηνύματος.",
      "Session chat": "Συνομιλία συνεδρίας",
      "No AI session is running.": "Δεν εκτελείται καμία συνεδρία AI.",
      "This session has no conversation on the phone.": "Αυτή η συνεδρία δεν έχει συνομιλία στο τηλέφωνο.",
      "Message Copilot Chat": "Μήνυμα στο Copilot Chat",
      "Message to Copilot Chat": "Μήνυμα στο Copilot Chat",
      "Message Claude": "Μήνυμα στο Claude",
      "Message to Claude": "Μήνυμα στο Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Η συνομιλία είναι απενεργοποιημένη. Ενεργοποίησέ την στις Ρυθμίσεις › Συνεδρίες VS Code Copilot › Εμφάνιση της συνομιλίας στο τηλέφωνο."
    }
  },
  "vi": {
    "strings": {
      "s.vscode.title": "Phiên VS Code Copilot",
      "s.vscode.hint": "Hiện các phiên VS Code Copilot Chat gần đây trên widget Phiên AI (tắt theo mặc định). Chỉ đọc trạng thái và id mô hình của từng yêu cầu; nội dung trò chuyện không bao giờ được hiển thị, lưu hay gửi đi. Tên dự án lấy từ tên thư mục trong workspaceStorage của VS Code.",
      "s.vscode.sessions": "Hiện các phiên VS Code Copilot",
      "s.vscode.shareConversation": "Hiện cuộc trò chuyện trên điện thoại (chạm vào một phiên VS Code Copilot để xem các lời nhắc và câu trả lời gần đây; chúng chỉ được gửi đến điện thoại của bạn qua kết nối cục bộ)",
      "s.vscode.sendFromPhone": "Gửi tin nhắn từ điện thoại vào một phiên VS Code Copilot Chat đang rảnh (cần tiện ích gửi PCSwitch trong VS Code; tin nhắn hiện trong ô trò chuyện và được gửi ở đó)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Cuộc trò chuyện đang tắt. Bật nó trong Cài đặt › Phiên VS Code Copilot › Hiện cuộc trò chuyện trên điện thoại.",
      "s.claude.sendFromPhone": "Gửi tin nhắn từ điện thoại (nhập tin nhắn trong phần chi tiết của một phiên Claude Code đang rảnh; nó tiếp tục phiên đó trong thư mục riêng, và câu trả lời được ghi vào bản ghi của phiên)"
    },
    "catalog": {
      "Session chat": "Trò chuyện phiên",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Cuộc trò chuyện của phiên AI được chọn trong widget Phiên AI (hoặc phiên bận nhất), kèm các bước và một ô để gửi tin nhắn đến Claude Code hoặc VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Gửi",
      "That message is too long to send from the phone.": "Tin nhắn này quá dài để gửi từ điện thoại.",
      "Sent. The answer appears in the conversation above.": "Đã gửi. Câu trả lời sẽ hiện trong cuộc trò chuyện phía trên.",
      "Could not send the message.": "Không gửi được tin nhắn.",
      "Session chat": "Trò chuyện phiên",
      "No AI session is running.": "Không có phiên AI nào đang chạy.",
      "This session has no conversation on the phone.": "Phiên này không có cuộc trò chuyện trên điện thoại.",
      "Message Copilot Chat": "Nhắn cho Copilot Chat",
      "Message to Copilot Chat": "Tin nhắn gửi Copilot Chat",
      "Message Claude": "Nhắn cho Claude",
      "Message to Claude": "Tin nhắn gửi Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Cuộc trò chuyện đang tắt. Bật nó trong Cài đặt › Phiên VS Code Copilot › Hiện cuộc trò chuyện trên điện thoại."
    }
  },
  "zh": {
    "strings": {
      "s.vscode.title": "VS Code Copilot 会话",
      "s.vscode.hint": "在 AI 会话小部件上显示最近的 VS Code Copilot Chat 会话（默认关闭）。只读取每个请求的状态和模型 id；聊天内容从不显示、存储或发送。项目名称取自 VS Code 的 workspaceStorage 中的文件夹名。",
      "s.vscode.sessions": "显示 VS Code Copilot 会话",
      "s.vscode.shareConversation": "在手机上显示对话（点击 VS Code Copilot 会话可查看最近的提示和回复；这些内容只通过本地连接发送到你的手机）",
      "s.vscode.sendFromPhone": "从手机向空闲的 VS Code Copilot Chat 会话发送消息（需要在 VS Code 中安装 PCSwitch 发送扩展；消息会出现在聊天框中并在那里提交）",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "对话已关闭。请在“设置 › VS Code Copilot 会话 › 在手机上显示对话”中打开。",
      "s.claude.sendFromPhone": "从手机发送消息（在空闲的 Claude Code 会话详情中输入消息；该会话会在它自己的文件夹中继续，回复写入它的记录）"
    },
    "catalog": {
      "Session chat": "会话聊天",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "AI 会话小部件中选中的 AI 会话（或最忙的会话）的对话，包含步骤，以及一个向 Claude Code 或 VS Code Copilot Chat 发送消息的输入框。"
    },
    "panel": {
      "Send": "发送",
      "That message is too long to send from the phone.": "这条消息太长，无法从手机发送。",
      "Sent. The answer appears in the conversation above.": "已发送。回复会出现在上方的对话中。",
      "Could not send the message.": "无法发送消息。",
      "Session chat": "会话聊天",
      "No AI session is running.": "没有正在运行的 AI 会话。",
      "This session has no conversation on the phone.": "此会话在手机上没有对话。",
      "Message Copilot Chat": "给 Copilot Chat 发消息",
      "Message to Copilot Chat": "发给 Copilot Chat 的消息",
      "Message Claude": "给 Claude 发消息",
      "Message to Claude": "发给 Claude 的消息",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "对话已关闭。请在“设置 › VS Code Copilot 会话 › 在手机上显示对话”中打开。"
    }
  },
  "ja": {
    "strings": {
      "s.vscode.title": "VS Code Copilot セッション",
      "s.vscode.hint": "最近の VS Code Copilot Chat セッションを AI セッション ウィジェットに表示します（既定ではオフ）。読み取るのは各リクエストの状態とモデル id だけで、チャットの本文は表示・保存・送信されません。プロジェクト名には VS Code の workspaceStorage にあるフォルダー名を使います。",
      "s.vscode.sessions": "VS Code Copilot セッションを表示",
      "s.vscode.shareConversation": "電話で会話を表示（VS Code Copilot セッションをタップすると最近のプロンプトと返信が表示されます。これらはローカル接続を通じてあなたの電話にだけ送信されます）",
      "s.vscode.sendFromPhone": "電話から待機中の VS Code Copilot Chat セッションにメッセージを送信（VS Code に PCSwitch 送信拡張機能が必要です。メッセージはチャット欄に表示され、そこで送信されます）",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "会話はオフです。設定 › VS Code Copilot セッション › 電話で会話を表示 でオンにしてください。",
      "s.claude.sendFromPhone": "電話からメッセージを送信（待機中の Claude Code セッションの詳細でメッセージを入力すると、そのセッションが自身のフォルダーで続行され、返信はそのトランスクリプトに記録されます）"
    },
    "catalog": {
      "Session chat": "セッション チャット",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "AI セッション ウィジェットで選んだ AI セッション（または最も忙しいセッション）の会話。手順と、Claude Code または VS Code Copilot Chat にメッセージを送る入力欄付き。"
    },
    "panel": {
      "Send": "送信",
      "That message is too long to send from the phone.": "このメッセージは長すぎて電話から送信できません。",
      "Sent. The answer appears in the conversation above.": "送信しました。返信は上の会話に表示されます。",
      "Could not send the message.": "メッセージを送信できませんでした。",
      "Session chat": "セッション チャット",
      "No AI session is running.": "実行中の AI セッションはありません。",
      "This session has no conversation on the phone.": "このセッションには電話で見られる会話がありません。",
      "Message Copilot Chat": "Copilot Chat へのメッセージ",
      "Message to Copilot Chat": "Copilot Chat へのメッセージ",
      "Message Claude": "Claude へのメッセージ",
      "Message to Claude": "Claude へのメッセージ",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "会話はオフです。設定 › VS Code Copilot セッション › 電話で会話を表示 でオンにしてください。"
    }
  },
  "ko": {
    "strings": {
      "s.vscode.title": "VS Code Copilot 세션",
      "s.vscode.hint": "최근 VS Code Copilot Chat 세션을 AI 세션 위젯에 표시합니다(기본값은 꺼짐). 각 요청의 상태와 모델 id만 읽으며, 채팅 내용은 표시, 저장, 전송되지 않습니다. 프로젝트 이름은 VS Code의 workspaceStorage에 있는 폴더 이름을 사용합니다.",
      "s.vscode.sessions": "VS Code Copilot 세션 표시",
      "s.vscode.shareConversation": "휴대폰에서 대화 보기(VS Code Copilot 세션을 탭하면 최근 프롬프트와 답변을 볼 수 있으며, 이 내용은 로컬 연결을 통해 내 휴대폰으로만 전송됩니다)",
      "s.vscode.sendFromPhone": "휴대폰에서 유휴 상태의 VS Code Copilot Chat 세션으로 메시지 보내기(VS Code에 PCSwitch 전송 확장 프로그램이 필요하며, 메시지는 채팅 입력란에 나타나 그곳에서 제출됩니다)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "대화가 꺼져 있습니다. 설정 › VS Code Copilot 세션 › 휴대폰에서 대화 보기에서 켜세요.",
      "s.claude.sendFromPhone": "휴대폰에서 메시지 보내기(유휴 상태인 Claude Code 세션의 세부 정보에서 메시지를 입력하면 해당 세션이 자체 폴더에서 이어지고, 답변은 그 기록에 남습니다)"
    },
    "catalog": {
      "Session chat": "세션 채팅",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "AI 세션 위젯에서 선택한 AI 세션(또는 가장 바쁜 세션)의 대화로, 단계와 함께 Claude Code 또는 VS Code Copilot Chat에 메시지를 보낼 수 있는 입력란이 있습니다."
    },
    "panel": {
      "Send": "보내기",
      "That message is too long to send from the phone.": "메시지가 너무 길어 휴대폰에서 보낼 수 없습니다.",
      "Sent. The answer appears in the conversation above.": "보냈습니다. 답변은 위 대화에 표시됩니다.",
      "Could not send the message.": "메시지를 보낼 수 없습니다.",
      "Session chat": "세션 채팅",
      "No AI session is running.": "실행 중인 AI 세션이 없습니다.",
      "This session has no conversation on the phone.": "이 세션에는 휴대폰에서 볼 대화가 없습니다.",
      "Message Copilot Chat": "Copilot Chat에 메시지",
      "Message to Copilot Chat": "Copilot Chat에 보낼 메시지",
      "Message Claude": "Claude에게 메시지",
      "Message to Claude": "Claude에게 보낼 메시지",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "대화가 꺼져 있습니다. 설정 › VS Code Copilot 세션 › 휴대폰에서 대화 보기에서 켜세요."
    }
  },
  "id": {
    "strings": {
      "s.vscode.title": "Sesi VS Code Copilot",
      "s.vscode.hint": "Tampilkan sesi VS Code Copilot Chat terbaru di widget Sesi AI (nonaktif secara bawaan). Hanya status dan id model setiap permintaan yang dibaca; teks obrolan tidak pernah ditampilkan, disimpan, atau dikirim. Nama proyek memakai nama folder dari workspaceStorage VS Code.",
      "s.vscode.sessions": "Tampilkan sesi VS Code Copilot",
      "s.vscode.shareConversation": "Tampilkan percakapan di ponsel (ketuk sesi VS Code Copilot untuk melihat prompt dan balasan terbarunya; semua itu hanya dikirim ke ponsel Anda melalui koneksi lokal)",
      "s.vscode.sendFromPhone": "Kirim pesan dari ponsel ke sesi VS Code Copilot Chat yang sedang diam (memerlukan ekstensi kirim PCSwitch di VS Code; pesan muncul di kotak obrolan dan dikirim dari sana)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Percakapan dimatikan. Nyalakan di Pengaturan › Sesi VS Code Copilot › Tampilkan percakapan di ponsel.",
      "s.claude.sendFromPhone": "Kirim pesan dari ponsel (ketik pesan di detail sesi Claude Code yang sedang diam; pesan itu melanjutkan sesi tersebut di foldernya sendiri, dan balasannya masuk ke transkripnya)"
    },
    "catalog": {
      "Session chat": "Obrolan sesi",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Percakapan sesi AI yang dipilih di widget Sesi AI (atau yang paling sibuk), dengan langkah-langkahnya dan kotak untuk mengirim pesan ke Claude Code atau VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Kirim",
      "That message is too long to send from the phone.": "Pesan itu terlalu panjang untuk dikirim dari ponsel.",
      "Sent. The answer appears in the conversation above.": "Terkirim. Jawabannya muncul di percakapan di atas.",
      "Could not send the message.": "Pesan tidak dapat dikirim.",
      "Session chat": "Obrolan sesi",
      "No AI session is running.": "Tidak ada sesi AI yang berjalan.",
      "This session has no conversation on the phone.": "Sesi ini tidak memiliki percakapan di ponsel.",
      "Message Copilot Chat": "Pesan untuk Copilot Chat",
      "Message to Copilot Chat": "Pesan untuk Copilot Chat",
      "Message Claude": "Pesan untuk Claude",
      "Message to Claude": "Pesan untuk Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Percakapan dimatikan. Nyalakan di Pengaturan › Sesi VS Code Copilot › Tampilkan percakapan di ponsel."
    }
  },
  "th": {
    "strings": {
      "s.vscode.title": "เซสชัน VS Code Copilot",
      "s.vscode.hint": "แสดงเซสชัน VS Code Copilot Chat ล่าสุดบนวิดเจ็ตเซสชัน AI (ปิดอยู่โดยค่าเริ่มต้น) อ่านเฉพาะสถานะและ id ของโมเดลในแต่ละคำขอ ข้อความแชทจะไม่ถูกแสดง จัดเก็บ หรือส่งออกไปเลย ชื่อโปรเจกต์ใช้ชื่อโฟลเดอร์จาก workspaceStorage ของ VS Code",
      "s.vscode.sessions": "แสดงเซสชัน VS Code Copilot",
      "s.vscode.shareConversation": "แสดงการสนทนาบนโทรศัพท์ (แตะเซสชัน VS Code Copilot เพื่อดูพรอมต์และคำตอบล่าสุด ข้อมูลเหล่านี้จะส่งไปยังโทรศัพท์ของคุณผ่านการเชื่อมต่อภายในเครือข่ายเท่านั้น)",
      "s.vscode.sendFromPhone": "ส่งข้อความจากโทรศัพท์ไปยังเซสชัน VS Code Copilot Chat ที่ว่างอยู่ (ต้องมีส่วนขยายสำหรับส่งของ PCSwitch ใน VS Code ข้อความจะปรากฏในช่องแชทและถูกส่งจากที่นั่น)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "การสนทนาถูกปิดอยู่ เปิดได้ที่ การตั้งค่า › เซสชัน VS Code Copilot › แสดงการสนทนาบนโทรศัพท์",
      "s.claude.sendFromPhone": "ส่งข้อความจากโทรศัพท์ (พิมพ์ข้อความในรายละเอียดของเซสชัน Claude Code ที่ว่างอยู่ ระบบจะทำเซสชันนั้นต่อในโฟลเดอร์ของเซสชันเอง และคำตอบจะไปอยู่ในบันทึกการสนทนาของเซสชัน)"
    },
    "catalog": {
      "Session chat": "แชทเซสชัน",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "การสนทนาของเซสชัน AI ที่เลือกไว้ในวิดเจ็ตเซสชัน AI (หรือเซสชันที่ยุ่งที่สุด) พร้อมขั้นตอนและช่องสำหรับส่งข้อความถึง Claude Code หรือ VS Code Copilot Chat"
    },
    "panel": {
      "Send": "ส่ง",
      "That message is too long to send from the phone.": "ข้อความนี้ยาวเกินกว่าจะส่งจากโทรศัพท์ได้",
      "Sent. The answer appears in the conversation above.": "ส่งแล้ว คำตอบจะปรากฏในการสนทนาด้านบน",
      "Could not send the message.": "ส่งข้อความไม่ได้",
      "Session chat": "แชทเซสชัน",
      "No AI session is running.": "ไม่มีเซสชัน AI ที่กำลังทำงาน",
      "This session has no conversation on the phone.": "เซสชันนี้ไม่มีการสนทนาบนโทรศัพท์",
      "Message Copilot Chat": "ข้อความถึง Copilot Chat",
      "Message to Copilot Chat": "ข้อความถึง Copilot Chat",
      "Message Claude": "ข้อความถึง Claude",
      "Message to Claude": "ข้อความถึง Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "การสนทนาถูกปิดอยู่ เปิดได้ที่ การตั้งค่า › เซสชัน VS Code Copilot › แสดงการสนทนาบนโทรศัพท์"
    }
  },
  "uk": {
    "strings": {
      "s.vscode.title": "Сеанси VS Code Copilot",
      "s.vscode.hint": "Показувати останні сеанси VS Code Copilot Chat у віджеті «Сеанси ШІ» (типово вимкнено). Читаються лише стан та id моделі кожного запиту; текст чату ніколи не показується, не зберігається і не надсилається. Назви проєктів беруться з назви теки у workspaceStorage VS Code.",
      "s.vscode.sessions": "Показувати сеанси VS Code Copilot",
      "s.vscode.shareConversation": "Показувати розмову на телефоні (торкніться сеансу VS Code Copilot, щоб побачити останні запити й відповіді; вони надсилаються лише на ваш телефон через локальне з’єднання)",
      "s.vscode.sendFromPhone": "Надсилати повідомлення з телефона в неактивний сеанс VS Code Copilot Chat (потрібне розширення надсилання PCSwitch у VS Code; повідомлення з’являється в полі чату й надсилається там)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Розмову вимкнено. Увімкніть її в Налаштування › Сеанси VS Code Copilot › Показувати розмову на телефоні.",
      "s.claude.sendFromPhone": "Надсилати повідомлення з телефона (введіть повідомлення в деталях неактивного сеансу Claude Code; він продовжить цей сеанс у власній теці, а відповідь потрапить до його журналу)"
    },
    "catalog": {
      "Session chat": "Чат сеансу",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Розмова сеансу ШІ, вибраного у віджеті «Сеанси ШІ» (або найзайнятішого), з кроками та полем для надсилання повідомлення в Claude Code або VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Надіслати",
      "That message is too long to send from the phone.": "Це повідомлення задовге, щоб надіслати його з телефона.",
      "Sent. The answer appears in the conversation above.": "Надіслано. Відповідь з’явиться в розмові вище.",
      "Could not send the message.": "Не вдалося надіслати повідомлення.",
      "Session chat": "Чат сеансу",
      "No AI session is running.": "Немає запущених сеансів ШІ.",
      "This session has no conversation on the phone.": "Цей сеанс не має розмови на телефоні.",
      "Message Copilot Chat": "Повідомлення для Copilot Chat",
      "Message to Copilot Chat": "Повідомлення для Copilot Chat",
      "Message Claude": "Повідомлення для Claude",
      "Message to Claude": "Повідомлення для Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Розмову вимкнено. Увімкніть її в Налаштування › Сеанси VS Code Copilot › Показувати розмову на телефоні."
    }
  },
  "hi": {
    "strings": {
      "s.vscode.title": "VS Code Copilot सत्र",
      "s.vscode.hint": "AI सत्र विजेट पर हाल के VS Code Copilot Chat सत्र दिखाएँ (डिफ़ॉल्ट रूप से बंद)। हर अनुरोध की केवल स्थिति और मॉडल id पढ़ी जाती है; चैट का टेक्स्ट कभी दिखाया, सहेजा या भेजा नहीं जाता। प्रोजेक्ट के नाम VS Code के workspaceStorage के फ़ोल्डर नाम से लिए जाते हैं।",
      "s.vscode.sessions": "VS Code Copilot सत्र दिखाएँ",
      "s.vscode.shareConversation": "फ़ोन पर बातचीत दिखाएँ (हाल के प्रॉम्प्ट और जवाब देखने के लिए किसी VS Code Copilot सत्र पर टैप करें; ये केवल लोकल कनेक्शन से आपके फ़ोन पर भेजे जाते हैं)",
      "s.vscode.sendFromPhone": "फ़ोन से किसी निष्क्रिय VS Code Copilot Chat सत्र में संदेश भेजें (VS Code में PCSwitch का भेजने वाला एक्सटेंशन ज़रूरी है; संदेश चैट बॉक्स में दिखता है और वहीं से भेजा जाता है)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "बातचीत बंद है। इसे सेटिंग्स › VS Code Copilot सत्र › फ़ोन पर बातचीत दिखाएँ में चालू करें।",
      "s.claude.sendFromPhone": "फ़ोन से संदेश भेजें (किसी निष्क्रिय Claude Code सत्र के विवरण में संदेश लिखें; वह उस सत्र को उसके अपने फ़ोल्डर में आगे बढ़ाता है, और जवाब उसकी ट्रांसक्रिप्ट में जाता है)"
    },
    "catalog": {
      "Session chat": "सत्र चैट",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "AI सत्र विजेट में चुने गए AI सत्र (या सबसे व्यस्त सत्र) की बातचीत, चरणों के साथ और Claude Code या VS Code Copilot Chat को संदेश भेजने के लिए एक बॉक्स के साथ।"
    },
    "panel": {
      "Send": "भेजें",
      "That message is too long to send from the phone.": "यह संदेश फ़ोन से भेजने के लिए बहुत लंबा है।",
      "Sent. The answer appears in the conversation above.": "भेज दिया। जवाब ऊपर की बातचीत में दिखेगा।",
      "Could not send the message.": "संदेश नहीं भेजा जा सका।",
      "Session chat": "सत्र चैट",
      "No AI session is running.": "कोई AI सत्र नहीं चल रहा है।",
      "This session has no conversation on the phone.": "इस सत्र की फ़ोन पर कोई बातचीत नहीं है।",
      "Message Copilot Chat": "Copilot Chat को संदेश",
      "Message to Copilot Chat": "Copilot Chat को संदेश",
      "Message Claude": "Claude को संदेश",
      "Message to Claude": "Claude को संदेश",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "बातचीत बंद है। इसे सेटिंग्स › VS Code Copilot सत्र › फ़ोन पर बातचीत दिखाएँ में चालू करें।"
    }
  },
  "cs": {
    "strings": {
      "s.vscode.title": "Relace VS Code Copilot",
      "s.vscode.hint": "Zobrazuje nedávné relace VS Code Copilot Chat ve widgetu Relace AI (ve výchozím stavu vypnuto). Čte se jen stav a id modelu každého požadavku; text chatu se nikdy nezobrazuje, neukládá ani neodesílá. Názvy projektů vycházejí z názvu složky ve workspaceStorage VS Code.",
      "s.vscode.sessions": "Zobrazit relace VS Code Copilot",
      "s.vscode.shareConversation": "Zobrazit konverzaci na telefonu (klepnutím na relaci VS Code Copilot zobrazíte její nedávné výzvy a odpovědi; odesílají se jen do vašeho telefonu přes místní spojení)",
      "s.vscode.sendFromPhone": "Posílat zprávy z telefonu do nečinné relace VS Code Copilot Chat (vyžaduje odesílací rozšíření PCSwitch ve VS Code; zpráva se objeví v poli chatu a odešle se tam)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Konverzace je vypnutá. Zapněte ji v Nastavení › Relace VS Code Copilot › Zobrazit konverzaci na telefonu.",
      "s.claude.sendFromPhone": "Posílat zprávy z telefonu (napište zprávu do podrobností nečinné relace Claude Code; ta pak pokračuje ve své vlastní složce a odpověď se zapíše do jejího přepisu)"
    },
    "catalog": {
      "Session chat": "Chat relace",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "Konverzace relace AI vybrané ve widgetu Relace AI (nebo té nejvytíženější), s kroky a polem pro odeslání zprávy do Claude Code nebo VS Code Copilot Chat."
    },
    "panel": {
      "Send": "Odeslat",
      "That message is too long to send from the phone.": "Tato zpráva je příliš dlouhá na odeslání z telefonu.",
      "Sent. The answer appears in the conversation above.": "Odesláno. Odpověď se objeví v konverzaci výše.",
      "Could not send the message.": "Zprávu se nepodařilo odeslat.",
      "Session chat": "Chat relace",
      "No AI session is running.": "Neběží žádná relace AI.",
      "This session has no conversation on the phone.": "Tato relace nemá na telefonu žádnou konverzaci.",
      "Message Copilot Chat": "Zpráva pro Copilot Chat",
      "Message to Copilot Chat": "Zpráva pro Copilot Chat",
      "Message Claude": "Zpráva pro Claude",
      "Message to Claude": "Zpráva pro Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "Konverzace je vypnutá. Zapněte ji v Nastavení › Relace VS Code Copilot › Zobrazit konverzaci na telefonu."
    }
  },
  "ar": {
    "strings": {
      "s.vscode.title": "جلسات VS Code Copilot",
      "s.vscode.hint": "اعرض أحدث جلسات VS Code Copilot Chat في أداة جلسات الذكاء الاصطناعي (متوقفة افتراضيًا). تُقرأ حالة كل طلب ومعرّف نموذجه فقط؛ ولا يُعرض نص المحادثة أو يُخزَّن أو يُرسل أبدًا. تستخدم أسماء المشاريع اسم المجلد من workspaceStorage في VS Code.",
      "s.vscode.sessions": "اعرض جلسات VS Code Copilot",
      "s.vscode.shareConversation": "اعرض المحادثة على الهاتف (انقر على جلسة VS Code Copilot لرؤية أحدث الطلبات والردود؛ تُرسل إلى هاتفك فقط عبر الاتصال المحلي)",
      "s.vscode.sendFromPhone": "أرسل رسائل من الهاتف إلى جلسة VS Code Copilot Chat خاملة (يتطلب إضافة الإرسال من PCSwitch في VS Code؛ تظهر الرسالة في مربع المحادثة وتُرسل من هناك)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "المحادثة مغلقة. فعّلها في الإعدادات › جلسات VS Code Copilot › اعرض المحادثة على الهاتف.",
      "s.claude.sendFromPhone": "أرسل رسائل من الهاتف (اكتب رسالة في تفاصيل جلسة Claude Code خاملة؛ فتتابع تلك الجلسة في مجلدها الخاص، ويذهب الرد إلى سجلها)"
    },
    "catalog": {
      "Session chat": "محادثة الجلسة",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "محادثة جلسة الذكاء الاصطناعي المختارة في أداة جلسات الذكاء الاصطناعي (أو الأكثر انشغالًا)، مع الخطوات ومربع لإرسال رسالة إلى Claude Code أو VS Code Copilot Chat."
    },
    "panel": {
      "Send": "إرسال",
      "That message is too long to send from the phone.": "هذه الرسالة أطول من أن تُرسل من الهاتف.",
      "Sent. The answer appears in the conversation above.": "أُرسلت. يظهر الرد في المحادثة أعلاه.",
      "Could not send the message.": "تعذّر إرسال الرسالة.",
      "Session chat": "محادثة الجلسة",
      "No AI session is running.": "لا توجد جلسة ذكاء اصطناعي قيد التشغيل.",
      "This session has no conversation on the phone.": "لا توجد لهذه الجلسة محادثة على الهاتف.",
      "Message Copilot Chat": "رسالة إلى Copilot Chat",
      "Message to Copilot Chat": "رسالة إلى Copilot Chat",
      "Message Claude": "رسالة إلى Claude",
      "Message to Claude": "رسالة إلى Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "المحادثة مغلقة. فعّلها في الإعدادات › جلسات VS Code Copilot › اعرض المحادثة على الهاتف."
    }
  },
  "fa": {
    "strings": {
      "s.vscode.title": "نشست‌های VS Code Copilot",
      "s.vscode.hint": "نشست‌های اخیر VS Code Copilot Chat را در ابزارک نشست‌های هوش مصنوعی نشان می‌دهد (به‌صورت پیش‌فرض خاموش). فقط وضعیت و شناسه مدل هر درخواست خوانده می‌شود؛ متن گفتگو هرگز نمایش داده، ذخیره یا فرستاده نمی‌شود. نام پروژه‌ها از نام پوشه در workspaceStorage مربوط به VS Code گرفته می‌شود.",
      "s.vscode.sessions": "نمایش نشست‌های VS Code Copilot",
      "s.vscode.shareConversation": "نمایش گفتگو روی گوشی (روی یک نشست VS Code Copilot بزنید تا پرامپت‌ها و پاسخ‌های اخیرش را ببینید؛ این‌ها فقط از طریق اتصال محلی به گوشی شما فرستاده می‌شوند)",
      "s.vscode.sendFromPhone": "فرستادن پیام از گوشی به یک نشست بیکار VS Code Copilot Chat (به افزونه ارسال PCSwitch در VS Code نیاز دارد؛ پیام در کادر گفتگو ظاهر و همان‌جا فرستاده می‌شود)",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "گفتگو خاموش است. آن را در تنظیمات › نشست‌های VS Code Copilot › نمایش گفتگو روی گوشی روشن کنید.",
      "s.claude.sendFromPhone": "فرستادن پیام از گوشی (در جزئیات یک نشست بیکار Claude Code پیامی بنویسید؛ آن نشست در پوشه خودش ادامه پیدا می‌کند و پاسخ به رونوشت آن می‌رود)"
    },
    "catalog": {
      "Session chat": "گفتگوی نشست",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "گفتگوی نشست هوش مصنوعی که در ابزارک نشست‌های هوش مصنوعی انتخاب شده (یا پرکارترین نشست)، همراه با مراحل و کادری برای فرستادن پیام به Claude Code یا VS Code Copilot Chat."
    },
    "panel": {
      "Send": "فرستادن",
      "That message is too long to send from the phone.": "این پیام برای فرستادن از گوشی بیش از حد طولانی است.",
      "Sent. The answer appears in the conversation above.": "فرستاده شد. پاسخ در گفتگوی بالا نمایش داده می‌شود.",
      "Could not send the message.": "پیام فرستاده نشد.",
      "Session chat": "گفتگوی نشست",
      "No AI session is running.": "هیچ نشست هوش مصنوعی در حال اجرا نیست.",
      "This session has no conversation on the phone.": "این نشست گفتگویی روی گوشی ندارد.",
      "Message Copilot Chat": "پیام به Copilot Chat",
      "Message to Copilot Chat": "پیام به Copilot Chat",
      "Message Claude": "پیام به Claude",
      "Message to Claude": "پیام به Claude",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "گفتگو خاموش است. آن را در تنظیمات › نشست‌های VS Code Copilot › نمایش گفتگو روی گوشی روشن کنید."
    }
  },
  "zh-Hant": {
    "strings": {
      "s.vscode.title": "VS Code Copilot 工作階段",
      "s.vscode.hint": "在 AI 工作階段小工具上顯示最近的 VS Code Copilot Chat 工作階段（預設關閉）。只讀取每個請求的狀態和模型 id；聊天內容絕不會顯示、儲存或傳送。專案名稱取自 VS Code 的 workspaceStorage 中的資料夾名稱。",
      "s.vscode.sessions": "顯示 VS Code Copilot 工作階段",
      "s.vscode.shareConversation": "在手機上顯示對話（輕觸 VS Code Copilot 工作階段可查看最近的提示與回覆；這些內容只會透過本機連線傳送到你的手機）",
      "s.vscode.sendFromPhone": "從手機傳送訊息到閒置的 VS Code Copilot Chat 工作階段（需要在 VS Code 中安裝 PCSwitch 傳送擴充功能；訊息會出現在聊天框中並在那裡送出）",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "對話功能已關閉。請到「設定 › VS Code Copilot 工作階段 › 在手機上顯示對話」開啟。",
      "s.claude.sendFromPhone": "從手機傳送訊息（在閒置的 Claude Code 工作階段詳細資料中輸入訊息；該工作階段會在它自己的資料夾中繼續，回覆會寫入它的記錄）"
    },
    "catalog": {
      "Session chat": "工作階段聊天",
      "The conversation of the AI session picked in the AI sessions widget (or the busiest one), with the steps and a box to send a message to Claude Code or VS Code Copilot Chat.": "AI 工作階段小工具中選取的 AI 工作階段（或最忙碌的那個）的對話，包含步驟，以及一個傳送訊息給 Claude Code 或 VS Code Copilot Chat 的輸入框。"
    },
    "panel": {
      "Send": "傳送",
      "That message is too long to send from the phone.": "這則訊息太長，無法從手機傳送。",
      "Sent. The answer appears in the conversation above.": "已傳送。回覆會出現在上方的對話中。",
      "Could not send the message.": "無法傳送訊息。",
      "Session chat": "工作階段聊天",
      "No AI session is running.": "沒有正在執行的 AI 工作階段。",
      "This session has no conversation on the phone.": "此工作階段在手機上沒有對話。",
      "Message Copilot Chat": "傳訊息給 Copilot Chat",
      "Message to Copilot Chat": "給 Copilot Chat 的訊息",
      "Message Claude": "傳訊息給 Claude",
      "Message to Claude": "給 Claude 的訊息",
      "The conversation is off. Turn it on in Settings › VS Code Copilot sessions › Show the conversation on the phone.": "對話功能已關閉。請到「設定 › VS Code Copilot 工作階段 › 在手機上顯示對話」開啟。"
    }
  }
}));
