import type { LandingEntry } from "../types";
import { launchOffer, launchStack, launchSteps } from "./launch-offer";

export const landing: LandingEntry = {
  en: {
    seo: {
      title: "Move your app off Replit — a flat price from $9 a month | DVO Corp",
      description:
        "Replit bill growing with every visitor? We move your app to our servers with all its data and keep it running for a flat monthly price. From $49 to move, from $9 a month; the final price is named before any work.",
      keywords: [
        "move off Replit",
        "Replit alternative hosting",
        "Replit too expensive",
        "migrate Replit app",
        "Replit app hosting",
      ],
    },
    name: "Move off Replit",
    h1: "Your Replit bill keeps growing. Ours does not.",
    lead: "Replit is a great place to build and an unpredictable place to pay for: the more people use your app, the bigger the bill. We move the app to our servers with everything in it — the code, the data, the secret keys — and keep it running for a price that is the same every month.",
    offer: launchOffer.en,
    when: [
      "The bill is higher every month and you cannot tell what next month will be",
      "The app falls asleep, restarts or gets slow when people actually use it",
      "You are afraid to touch anything in case it stops working",
      "A client wants the app to run somewhere more serious",
      "You want to keep building in Replit and only move what the public sees",
    ],
    included: [
      {
        title: "The whole app, moved",
        text: "Code, data and secret keys. We check that every record arrived before anything is switched.",
      },
      {
        title: "No surprise for your users",
        text: "The old address works until the new one is tested. The switch itself takes minutes, at a time you choose.",
      },
      {
        title: "One price every month",
        text: "It does not depend on how many people visited. If the app outgrows the plan, we tell you before the price changes.",
      },
      {
        title: "Your data copied every night",
        text: "So that a crash or a mistake does not erase what your users entered.",
      },
      {
        title: "Replit stays your editor",
        text: "Keep writing there if you like it. New versions go live on the new address by themselves.",
      },
      {
        title: "Someone is watching",
        text: "When the app stops opening, we get the alert and fix it.",
      },
    ],
    steps: launchSteps.en,
    stack: launchStack,
    faq: [
      {
        q: "Will my app work the same after the move?",
        a: "Yes — it is the same code. A few things exist only inside Replit: its login, its simple built-in database, its file storage. If your app uses them, they need replacing, and that is the usual reason for an individual price. We check first and tell you.",
      },
      {
        q: "Will my users notice?",
        a: "At most a few minutes of pause, at a time you pick. Everything is set up and tested next to the old version first.",
      },
      {
        q: "How much will I pay each month after the move?",
        a: "From $9 for a small app, the same every month. For a bigger one we name the price before the move, so you can compare it with your current Replit bill.",
      },
      {
        q: "Can I keep using Replit to write code?",
        a: "Yes. Only the part the public sees moves.",
      },
    ],
    related: ["launch-ai-built-app", "app-crashes-under-traffic", "deploy-lovable-app"],
  },
  uk: {
    seo: {
      title: "Переїзд із Replit — фіксована ціна від $9 на місяць | DVO Corp",
      description:
        "Рахунок Replit росте з кожним відвідувачем? Переносимо застосунок на наші сервери з усіма даними й тримаємо його за фіксовану місячну ціну. Від $49 за переїзд, від $9 на місяць; остаточну ціну називаємо до початку робіт.",
      keywords: [
        "переїзд з Replit",
        "альтернатива Replit хостинг",
        "Replit дорого",
        "перенести застосунок з Replit",
        "хостинг застосунку Replit",
      ],
    },
    name: "Переїзд із Replit",
    h1: "Ваш рахунок за Replit росте. Наш — ні.",
    lead: "Replit — чудове місце, щоб будувати, і непередбачуване, щоб платити: що більше людей користується застосунком, то більший рахунок. Ми переносимо застосунок на наші сервери з усім, що в ньому є, — кодом, даними, секретними ключами — і тримаємо його за ціну, однакову щомісяця.",
    offer: launchOffer.uk,
    when: [
      "Рахунок щомісяця більший, і яким він буде наступного — невідомо",
      "Застосунок засинає, перезапускається або гальмує, щойно ним справді користуються",
      "Страшно щось чіпати, бо раптом перестане працювати",
      "Клієнт хоче, щоб застосунок працював десь серйозніше",
      "Хочеться далі будувати в Replit і перенести лише те, що бачать люди",
    ],
    included: [
      {
        title: "Увесь застосунок, перенесений",
        text: "Код, дані й секретні ключі. Перш ніж щось перемикати, перевіряємо, що кожен запис доїхав.",
      },
      {
        title: "Без сюрпризів для користувачів",
        text: "Стара адреса працює, доки нову не перевірено. Саме перемикання — це хвилини, у час, який оберете ви.",
      },
      {
        title: "Одна ціна щомісяця",
        text: "Вона не залежить від кількості відвідувачів. Якщо застосунок переросте тариф, скажемо до зміни ціни.",
      },
      {
        title: "Дані копіюються щоночі",
        text: "Щоб збій чи помилка не стерли те, що ввели ваші користувачі.",
      },
      {
        title: "Replit залишається редактором",
        text: "Пишіть там і далі, якщо подобається. Нові версії самі з'являються на новій адресі.",
      },
      {
        title: "Хтось стежить",
        text: "Коли застосунок перестає відкриватись, сповіщення отримуємо ми й лагодимо.",
      },
    ],
    steps: launchSteps.uk,
    stack: launchStack,
    faq: [
      {
        q: "Чи працюватиме застосунок так само після переїзду?",
        a: "Так — це той самий код. Кілька речей існують лише всередині Replit: його логін, проста вбудована база, сховище файлів. Якщо застосунок ними користується, їх треба замінити, і це звична причина індивідуальної ціни. Спершу перевіряємо й кажемо вам.",
      },
      {
        q: "Чи помітять користувачі?",
        a: "Щонайбільше кілька хвилин паузи в час, який ви оберете. Спочатку все налаштовуємо й перевіряємо поруч зі старою версією.",
      },
      {
        q: "Скільки я платитиму щомісяця після переїзду?",
        a: "Від $9 за невеликий застосунок, однаково щомісяця. Для більшого ціну називаємо до переїзду, щоб ви могли порівняти її з теперішнім рахунком Replit.",
      },
      {
        q: "Чи можна й далі писати код у Replit?",
        a: "Так. Переїжджає лише те, що бачать люди.",
      },
    ],
    related: ["launch-ai-built-app", "app-crashes-under-traffic", "deploy-lovable-app"],
  },
};
