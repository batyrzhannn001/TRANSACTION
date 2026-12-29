// ============================================================================
// НАСТРОЙКИ ИИ ДЛЯ ХАКАТОНА (Trace Lite AI Assistant)
// ============================================================================
const AI_CONFIG = {
    API_KEY: "АЙПИ_КЛЮЧ", // <-- Вставь ключ из Google AI Studio
    MODEL: "gemini-3.5-flash",
    SYSTEM_PROMPT: `Ты — встроенный ИИ-аналитик по финансовому мониторингу, AML (противодействию отмыванию денег) и фрод-анализу в системе Trace Lite.
Твоя задача — отвечать на вопросы пользователя по загруженным транзакциям, выявленным рискам, графам связей, гео-аномалиям и правилам комплаенса.
Отвечай четко, профессионально, на русском языке (если не попросят иное). Используй списки и выделение жирным для удобства чтения. Если спрашивают про конкретные данные, опирайся на переданный контекст с сайта.`
};

(function () {
    let chatHistory = [];

    // 1. Функция сбора контекста со страницы и из localStorage сайта
    function getSiteContext() {
        let contextParts = [];
        try {
            // Пытаемся достать данные из localStorage (стандартно для таких SPA)
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                const val = localStorage.getItem(key);
                if (val && val.length < 15000) { // Берем данные в разумных пределах
                    contextParts.push(`Storage [${key}]: ${val}`);
                }
            }
        } catch (e) {
            console.warn("Не удалось прочитать localStorage:", e);
        }

        // Также берем видимый текст текущей открытой вкладки (KPI, таблицы, алерты)
        const mainContent = document.querySelector("main") || document.body;
        if (mainContent) {
            const visibleText = mainContent.innerText
                .replace(/\s+/g, " ")
                .trim()
                .slice(0, 6000); // Ограничиваем до 6000 символов, чтобы не перегружать запрос
            contextParts.push(`Текущий экран пользователя: ${visibleText}`);
        }

        return contextParts.join("\n\n");
    }

    // 2. Запрос к реальному API Gemini
    async function askRealAI(userMessage) {
        if (!AI_CONFIG.API_KEY || AI_CONFIG.API_KEY.includes("ВСТАВЬ_СЮДА")) {
            return "⚠️ **Ошибка:** Не установлен API-ключ. Открой файл `js/ai-assistant.js` и вставь ключ в `AI_CONFIG.API_KEY`.";
        }

        const siteData = getSiteContext();
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${AI_CONFIG.MODEL}:generateContent?key=${AI_CONFIG.API_KEY}`;

        // Формируем историю диалога с актуальным срезом данных сайта
        const promptWithContext = `КОНТЕКСТ ДАННЫХ С САЙТА:\n${siteData}\n\nВОПРОС ПОЛЬЗОВАТЕЛЯ:\n${userMessage}`;

        chatHistory.push({
            role: "user",
            parts: [{ text: promptWithContext }]
        });

        // Храним последние 10 сообщений для памяти диалога
        if (chatHistory.length > 10) {
            chatHistory = chatHistory.slice(chatHistory.length - 10);
        }

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    system_instruction: {
                        parts: [{ text: AI_CONFIG.SYSTEM_PROMPT }]
                    },
                    contents: chatHistory,
                    generationConfig: {
                        temperature: 0.4,
                        maxOutputTokens: 1500
                    }
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error?.message || "Ошибка API");
            }

            const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "Не удалось сформировать ответ.";

            // Сохраняем чистый ответ модели в историю (без дублирования огромного контекста)
            chatHistory[chatHistory.length - 1] = {
                role: "user",
                parts: [{ text: userMessage }]
            };
            chatHistory.push({
                role: "model",
                parts: [{ text: aiReply }]
            });

            return aiReply;
        } catch (error) {
            console.error("AI Error:", error);
            return `❌ **Ошибка соединения с ИИ:** ${error.message}`;
        }
    }

    // 3. Простое форматирование Markdown -> HTML для красивого вывода
    function formatMessage(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\*(.*?)\*/g, "<em>$1</em>")
            .replace(/`(.*?)`/g, "<code style='background:rgba(255,255,255,0.1);padding:2px 5px;border-radius:4px;'>$1</code>")
            .replace(/\n/g, "<br>");
    }

    // 4. Инициализация интерфейса чата (работает поверх любой верстки)
    function initAIAssistant() {
        // Удаляем старые контейнеры чата, если они были созданы в HTML
        const oldWidget = document.getElementById("ai-assistant-widget");
        if (oldWidget) oldWidget.remove();

        const container = document.createElement("div");
        container.id = "trace-ai-root";
        container.innerHTML = `
            <button id="trace-ai-toggle" title="Открыть ИИ-аналитика">
                🤖 <span>AI Аналитик</span>
            </button>
            <div id="trace-ai-window" class="hidden">
                <div class="trace-ai-header">
                    <div>
                        <strong>Trace Lite AI</strong>
                        <span class="trace-ai-badge">Online</span>
                    </div>
                    <button id="trace-ai-close">✕</button>
                </div>
                <div id="trace-ai-messages">
                    <div class="trace-ai-msg bot">
                        Привет! Я ИИ-аналитик Trace Lite. Я вижу данные на текущем экране и загруженные транзакции. Спроси меня о подозрительных переводах, правилах риска или попроси сделать сводку!
                    </div>
                </div>
                <div class="trace-ai-quick">
                    <button class="quick-q" data-q="Сделай краткую сводку по текущим рискам и транзакциям">📊 Сводка по данным</button>
                    <button class="quick-q" data-q="Какие схемы отмывания или аномалии здесь видны?">🔍 Найти аномалии</button>
                </div>
                <form id="trace-ai-form">
                    <input type="text" id="trace-ai-input" placeholder="Задайте любой вопрос..." autocomplete="off" required />
                    <button type="submit" id="trace-ai-send">➤</button>
                </form>
            </div>
        `;
        document.body.appendChild(container);

        const toggleBtn = document.getElementById("trace-ai-toggle");
        const closeBtn = document.getElementById("trace-ai-close");
        const chatWindow = document.getElementById("trace-ai-window");
        const form = document.getElementById("trace-ai-form");
        const input = document.getElementById("trace-ai-input");
        const messagesBox = document.getElementById("trace-ai-messages");

        toggleBtn.addEventListener("click", () => {
            chatWindow.classList.toggle("hidden");
            if (!chatWindow.classList.contains("hidden")) input.focus();
        });

        closeBtn.addEventListener("click", () => {
            chatWindow.classList.add("hidden");
        });

        // Быстрые кнопки-подсказки для демонстрации жюри
        document.querySelectorAll(".quick-q").forEach(btn => {
            btn.addEventListener("click", () => {
                input.value = btn.getAttribute("data-q");
                form.dispatchEvent(new Event("submit"));
            });
        });

        function appendMessage(htmlText, sender) {
            const msgDiv = document.createElement("div");
            msgDiv.className = `trace-ai-msg ${sender}`;
            msgDiv.innerHTML = htmlText;
            messagesBox.appendChild(msgDiv);
            messagesBox.scrollTop = messagesBox.scrollHeight;
            return msgDiv;
        }

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;

            appendMessage(formatMessage(text), "user");
            input.value = "";
            input.disabled = true;

            const loadingMsg = appendMessage("<em>Анализирую данные...</em>", "bot loading");

            const answer = await askRealAI(text);
            loadingMsg.remove();
            appendMessage(formatMessage(answer), "bot");

            input.disabled = false;
            input.focus();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAIAssistant);
    } else {
        initAIAssistant();
    }
})();