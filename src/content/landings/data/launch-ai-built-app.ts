import type { LandingEntry } from "../types";
import { launchOffer, launchStack, launchSteps } from "./launch-offer";

export const landing: LandingEntry = {
  en: {
    seo: {
      title: "You build it with AI. We make it run — from $49 | DVO Corp",
      description:
        "Built a site, bot or app with Lovable, Bolt, Replit, Cursor or Claude and cannot get it online? Send the code. We launch it at your own address and keep it running. From $49 once and from $9 a month; unusual projects are priced individually before any work. No servers to learn.",
      keywords: [
        "launch AI-built app",
        "deploy vibe coded app",
        "host my AI app",
        "put my app online",
        "someone to deploy my app",
        "vibe coding hosting",
      ],
    },
    name: "Launch an AI-built app",
    h1: "You build it with AI. We make it run.",
    lead: "The AI wrote your app and it works on your screen. Getting it online for real people is a different job — one you do not have to learn. Send us the code: we put it on the internet at your own address, keep it up, and fix it when it stops. You never touch a server.",
    offer: launchOffer.en,
    when: [
      "The app works in the preview, and you have no idea how to make it a real site",
      "Every guide starts with words you have never heard",
      "You tried to put it online yourself and got a white screen",
      "Real people are about to use it and you are afraid it will break",
      "You want to keep building, not become a system administrator",
    ],
    included: [
      {
        title: "A real address",
        text: "yourname.com, with the padlock in the browser. If you do not have a domain yet, we tell you where to buy one and what to click.",
      },
      {
        title: "It stays online",
        text: "The app runs on our servers day and night. If it stops, we are the ones who get woken up.",
      },
      {
        title: "Your data is safe",
        text: "Everything your users enter is copied to a second place every night, so a mistake or a crash does not erase it.",
      },
      {
        title: "Changes go live by themselves",
        text: "Keep building with the same AI tool. When you save a new version, it appears on the site without you doing anything else.",
      },
      {
        title: "A check before people come",
        text: "AI tools often leave secret keys where anyone can read them, or store data where it disappears. We look for that and tell you in plain words.",
      },
      {
        title: "A person to write to",
        text: "Not a help centre. You write on Telegram or by email and an engineer answers.",
      },
    ],
    steps: launchSteps.en,
    stack: launchStack,
    faq: [
      {
        q: "I do not know anything about servers. Is that a problem?",
        a: "No, that is who this is for. You will not be asked to install anything, type commands or choose between technical options. You send the code and tell us the address you want.",
      },
      {
        q: "What exactly do I send you?",
        a: "A link to the project in the tool where you built it, or to its code on GitHub, or the downloaded files. If you are not sure how to get the code out of your tool, tell us which tool it is and we explain in two steps.",
      },
      {
        q: "Is $49 the final price?",
        a: "For a typical small app — yes. We look at every project before anything is paid and name the final price for it. If yours needs more than the typical case (several parts, existing data to move, a lot of visitors, something broken inside), the price is individual and you hear it, with the reason, before we start.",
      },
      {
        q: "Why is it so cheap?",
        a: "Because we already run servers for our own products, and a small app adds very little to them. The price fits a small app; when yours grows, we tell you the new price before anything changes.",
      },
      {
        q: "What if my app becomes popular?",
        a: "Then it needs more room, and sometimes fixes to the parts that slow it down. We do that too — it is our main work. You get a price before we start.",
      },
      {
        q: "Can I leave?",
        a: "Any month. You get your code, a copy of your data and a short note on how to run it elsewhere. Nothing is locked to us.",
      },
    ],
    related: ["app-crashes-under-traffic", "deploy-lovable-app", "replit-migration"],
  },
  uk: {
    seo: {
      title: "Ви будуєте з AI. Ми запускаємо — від $49 | DVO Corp",
      description:
        "Зробили сайт, бота чи застосунок у Lovable, Bolt, Replit, Cursor або Claude і не можете вивести його онлайн? Надішліть код. Запустимо на вашій адресі й стежитимемо, щоб працював. Від $49 разово і від $9 на місяць; нетипові проєкти оцінюємо індивідуально до початку робіт. Сервери вчити не треба.",
      keywords: [
        "запустити застосунок зроблений з AI",
        "вайбкодинг деплой",
        "хостинг для AI застосунку",
        "вивести застосунок онлайн",
        "хто задеплоїть мій застосунок",
        "хостинг для бота",
      ],
    },
    name: "Запуск AI-застосунку",
    h1: "Ви будуєте з AI. Ми робимо так, щоб це працювало.",
    lead: "AI написав ваш застосунок, і на вашому екрані він працює. Вивести його онлайн для справжніх людей — інша робота, і вчитись їй не обов'язково. Надішліть нам код: ми розмістимо його в інтернеті на вашій адресі, стежитимемо, щоб він працював, і полагодимо, коли зупиниться. Сервера ви не торкаєтесь узагалі.",
    offer: launchOffer.uk,
    when: [
      "У прев'ю застосунок працює, а як зробити з нього справжній сайт — незрозуміло",
      "Кожна інструкція починається зі слів, яких ви ніколи не чули",
      "Ви пробували викласти його самі й отримали білий екран",
      "Незабаром ним користуватимуться справжні люди, і страшно, що він зламається",
      "Хочеться далі будувати, а не ставати системним адміністратором",
    ],
    included: [
      {
        title: "Справжня адреса",
        text: "vashe-imya.com, із замочком у браузері. Якщо домену ще немає, підкажемо, де купити й що натиснути.",
      },
      {
        title: "Він залишається онлайн",
        text: "Застосунок працює на наших серверах удень і вночі. Якщо зупиниться — будять нас.",
      },
      {
        title: "Ваші дані в безпеці",
        text: "Усе, що вводять ваші користувачі, щоночі копіюється в друге місце, тож помилка чи збій цього не зітре.",
      },
      {
        title: "Зміни з'являються самі",
        text: "Будуйте далі тим самим AI-інструментом. Зберегли нову версію — вона з'являється на сайті, більше нічого робити не треба.",
      },
      {
        title: "Перевірка до приходу людей",
        text: "AI-інструменти часто залишають секретні ключі там, де їх прочитає будь-хто, або зберігають дані там, де вони зникають. Шукаємо це й пояснюємо простими словами.",
      },
      {
        title: "Людина, якій можна написати",
        text: "Не довідковий центр. Ви пишете в Telegram чи на пошту — відповідає інженер.",
      },
    ],
    steps: launchSteps.uk,
    stack: launchStack,
    faq: [
      {
        q: "Я нічого не знаю про сервери. Це проблема?",
        a: "Ні, саме для таких людей це й зроблено. Вас не попросять щось встановлювати, вводити команди чи обирати між технічними варіантами. Ви надсилаєте код і кажете, яку адресу хочете.",
      },
      {
        q: "Що саме вам надсилати?",
        a: "Посилання на проєкт в інструменті, де ви його будували, або на код у GitHub, або завантажені файли. Якщо не знаєте, як дістати код зі свого інструмента, скажіть, який це інструмент, — пояснимо у два кроки.",
      },
      {
        q: "Чи $49 — це остаточна ціна?",
        a: "Для типового невеликого застосунку — так. Кожен проєкт ми дивимось до будь-якої оплати й називаємо остаточну ціну саме для нього. Якщо вашому потрібно більше, ніж типовому (кілька частин, перенесення наявних даних, багато відвідувачів, щось зламане всередині), ціна індивідуальна, і ви чуєте її разом із поясненням до початку.",
      },
      {
        q: "Чому так дешево?",
        a: "Бо ми вже тримаємо сервери для власних продуктів, і невеликий застосунок додає до них зовсім трохи. Ціна розрахована на невеликий застосунок; коли ваш виросте, нову ціну назвемо до будь-яких змін.",
      },
      {
        q: "А якщо застосунок стане популярним?",
        a: "Тоді йому потрібно більше місця, а іноді й виправлення тих частин, що його гальмують. Це ми теж робимо — це наша основна робота. Ціну ви отримуєте до початку.",
      },
      {
        q: "Чи можна піти?",
        a: "Будь-якого місяця. Ви отримуєте код, копію даних і коротку інструкцію, як запустити деінде. До нас нічого не прив'язано.",
      },
    ],
    related: ["app-crashes-under-traffic", "deploy-lovable-app", "replit-migration"],
  },
};
