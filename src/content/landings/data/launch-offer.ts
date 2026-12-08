import type { LandingLocale, LandingOffer } from "../types";

/**
 * The launch package for people who built an app with an AI tool and do not
 * want to learn servers. One place for the prices, the term, the steps and the
 * slogan: every landing of the package and the home page read from here.
 *
 * The copy is written for someone who does not know what Docker, Kubernetes or
 * SSH are: no tool names outside the "stack" chips.
 */
export const launchOffer: Record<LandingLocale, LandingOffer> = {
  en: {
    title: "Prices start here",
    plans: [
      {
        name: "Launch",
        from: "from",
        price: "$49",
        amount: 49,
        unit: "one-time",
        text: "You send the code. We put the app online at your own web address — within 5 working days.",
        points: [
          "Nothing to install and no server to rent",
          "Your own web address, with the padlock in the browser",
          "Passwords and secret keys taken out of the code and stored safely",
          "A check for the usual mistakes of AI-built apps before real users arrive",
          "You keep building with your AI tool — every change goes live by itself",
        ],
      },
      {
        name: "Hosting",
        from: "from",
        price: "$9",
        amount: 9,
        unit: "per month",
        text: "The app lives on our servers and we keep it running. You never log in to anything.",
        points: [
          "Online around the clock",
          "Your users' data is copied to a safe place every night",
          "When it goes down, the alert comes to us, not to you",
          "Security updates are our job",
          "Leave any month: you get your code, your data and a note on how to run it elsewhere",
        ],
      },
    ],
    note: "These are the prices for a typical small app: one site or bot with one database. We look at every project first and name the final price before any work starts — you decide then. Projects that need more are priced individually: several services, heavy traffic, moving existing data, fixes inside the app itself.",
    cta: "Send the project",
  },
  uk: {
    title: "Ціни починаються звідси",
    plans: [
      {
        name: "Запуск",
        from: "від",
        price: "$49",
        amount: 49,
        unit: "разово",
        text: "Ви надсилаєте код. Ми виводимо застосунок онлайн на вашій власній адресі — до 5 робочих днів.",
        points: [
          "Нічого не треба встановлювати й не треба орендувати сервер",
          "Ваша власна адреса сайту, із замочком у браузері",
          "Паролі й секретні ключі прибираємо з коду та зберігаємо безпечно",
          "Перевірка на типові помилки AI-застосунків до приходу справжніх користувачів",
          "Ви й далі будуєте зі своїм AI-інструментом — кожна зміна сама потрапляє на сайт",
        ],
      },
      {
        name: "Хостинг",
        from: "від",
        price: "$9",
        amount: 9,
        unit: "на місяць",
        text: "Застосунок живе на наших серверах, і ми стежимо, щоб він працював. Вам нікуди не треба заходити.",
        points: [
          "Онлайн цілодобово",
          "Дані ваших користувачів щоночі копіюються в безпечне місце",
          "Коли щось падає, сповіщення приходить нам, а не вам",
          "Оновлення безпеки — наша робота",
          "Піти можна будь-якого місяця: віддаємо код, дані й інструкцію, як запустити деінде",
        ],
      },
    ],
    note: "Це ціни для типового невеликого застосунку: один сайт або бот з однією базою. Кожен проєкт ми спершу дивимось і називаємо остаточну ціну до початку робіт — рішення за вами. Проєкти, яким потрібно більше, оцінюємо індивідуально: кілька сервісів, великий трафік, перенесення наявних даних, виправлення всередині самого застосунку.",
    cta: "Надіслати проєкт",
  },
};

type Step = { title: string; text: string };

/** The same four steps on every landing of the package. */
export const launchSteps: Record<LandingLocale, Step[]> = {
  en: [
    {
      title: "Send the project",
      text: "A link to the code, or the files themselves, and one sentence about what the app does. No call and no technical questions.",
    },
    {
      title: "We name the final price",
      text: "Within a working day you get the final price for your project: the one on this page for a typical app, or an individual one with the reason. Nothing is paid before this answer.",
    },
    {
      title: "We put it online",
      text: "We do everything. From you: the web address you want and, if you already own one, two lines to paste at your domain seller — we send them.",
    },
    {
      title: "You open it and check",
      text: "The app works at your address. From here you keep building, and we keep it running.",
    },
  ],
  uk: [
    {
      title: "Надсилаєте проєкт",
      text: "Посилання на код або самі файли й одне речення про те, що робить застосунок. Без дзвінків і технічних питань.",
    },
    {
      title: "Називаємо остаточну ціну",
      text: "Протягом робочого дня ви отримуєте остаточну ціну для свого проєкту: ту, що на цій сторінці, для типового застосунку або індивідуальну з поясненням. До цієї відповіді ви нічого не платите.",
    },
    {
      title: "Виводимо онлайн",
      text: "Усе робимо ми. Від вас — адреса, яку ви хочете, і, якщо домен уже є, два рядки, які треба вставити у продавця домену: ми їх надішлемо.",
    },
    {
      title: "Відкриваєте й перевіряєте",
      text: "Застосунок працює на вашій адресі. Далі ви будуєте, а ми стежимо, щоб він працював.",
    },
  ],
};

/** Shown as small chips at the bottom, for readers who do want the tool names. */
export const launchStack = [
  "Kubernetes",
  "Docker",
  "PostgreSQL",
  "GitHub Actions",
  "Grafana",
  "Cloudflare",
  "AWS",
  "Hetzner",
];

/** The band under the hero of the home page. */
export const aiPitch: Record<
  LandingLocale,
  { title: string; text: string; launch: string; rescue: string }
> = {
  en: {
    title: "You build. We run.",
    text: "You make the product — on your own, with a team or with an AI tool like Lovable, Bolt, Replit or Cursor. We put it online, keep it up and get the alert when it breaks, so you do not have to learn servers. From $49 to launch and from $9 a month for a small app; you get the final price before we start.",
    launch: "Launch my app",
    rescue: "My app is live and falling over",
  },
  uk: {
    title: "Ви створюєте. Ми запускаємо й підтримуємо.",
    text: "Ви робите продукт — самі, з командою чи з AI-інструментом на кшталт Lovable, Bolt, Replit або Cursor. Ми виводимо його онлайн, стежимо, щоб він працював, і першими дізнаємось, коли щось зламалось, — вчити сервери вам не доведеться. Від $49 за запуск і від $9 на місяць для невеликого застосунку; остаточну ціну називаємо до початку.",
    launch: "Запустити мій застосунок",
    rescue: "Мій застосунок працює і падає",
  },
};
