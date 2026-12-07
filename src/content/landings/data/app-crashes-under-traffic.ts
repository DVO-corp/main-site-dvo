import type { LandingEntry } from "../types";
import { launchStack } from "./launch-offer";

export const landing: LandingEntry = {
  en: {
    seo: {
      title: "App crashing on Railway, Vercel or Render? We take it over | DVO Corp",
      description:
        "Your app got users and now it times out, restarts or the hosting bill has exploded. We find what is slowing it down, move it to our servers and keep it running for a flat price, quoted for your project before any work.",
      keywords: [
        "app crashes under traffic",
        "Railway bill too high",
        "Vercel bill too high",
        "move off Railway",
        "move off Vercel",
        "app keeps timing out",
        "Supabase too many connections",
      ],
    },
    name: "App falling over under traffic",
    h1: "Your app got users. Now it falls over.",
    lead: "It worked while ten people used it. Then it got shared, and now pages time out, the app restarts by itself and the hosting bill has a new digit. Paying the platform for more power hides the problem for a month. We find what is actually slow, fix it, move the app to our servers and keep it running for a price you know in advance.",
    when: [
      "Pages load for ten seconds or show an error when many people come at once",
      "The app restarts by itself and you find out from your users",
      "The bill from Railway, Vercel, Render or Supabase doubled and keeps going",
      "The database says there are too many connections",
      "You built it with AI, it earns money, and nobody knows how it works inside",
    ],
    included: [
      {
        title: "We find the real cause",
        text: "Usually it is not the size of the server. It is a few requests to the database that do too much work, or a page that loads everything at once. We show you which ones.",
      },
      {
        title: "We fix what is slow",
        text: "The heavy requests are corrected so the same app serves many times more people on the same machine.",
      },
      {
        title: "We move it to our servers",
        text: "With all the data, without your users noticing more than a few minutes of pause. The old version keeps working until the new one is checked.",
      },
      {
        title: "A bill that does not jump",
        text: "One monthly price agreed in advance, instead of paying per visitor. If the app needs more room, you hear the new price before it applies.",
      },
      {
        title: "We watch it for you",
        text: "Speed, errors and free space are on our screens. When something goes wrong at night, the alert comes to us.",
      },
      {
        title: "You keep building",
        text: "Your AI tool and your way of working stay the same. New versions go live by themselves.",
      },
    ],
    steps: [
      {
        title: "Tell us what happens",
        text: "One message: where the app runs now, what breaks and roughly how many people use it. A screenshot of the bill helps.",
      },
      {
        title: "We look inside",
        text: "With read access to the project we find what is slow and what it costs you now. You get it in plain words within a few working days.",
      },
      {
        title: "A price for your case",
        text: "Every app here is different, so there is no price list: you get one number for the fixes and the move, and one for each month after. You decide then.",
      },
      {
        title: "Fix, move, watch",
        text: "We do the work, switch the app over at a quiet hour and stay responsible for it.",
      },
    ],
    stack: [...launchStack, "Railway", "Vercel", "Render", "Supabase"],
    faq: [
      {
        q: "Why not just buy a bigger plan on my platform?",
        a: "Sometimes that is the right answer, and we will say so. But if one request reads the whole database every time a page opens, a bigger plan only moves the wall further away — and you pay for it every month. Fixing the request is paid once.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on what we find, so the price is individual. A small app that only needs a move starts from $49 and $9 a month; an app with real traffic and slow parts to fix costs more. You get the exact numbers before any work starts and nothing is charged for the first look.",
      },
      {
        q: "Will it be cheaper than what I pay now?",
        a: "We show you both numbers side by side before you decide: your current bill and ours. If moving does not save you money or trouble, we tell you to stay where you are.",
      },
      {
        q: "I did not write the code, the AI did. Can you still work with it?",
        a: "Yes. We read it the way it is. You do not need to explain how it works — only what it is supposed to do.",
      },
      {
        q: "What if it grows further?",
        a: "Then it moves to a bigger setup: several servers, releases without pauses, a database that scales. This is our main work for larger products, on AWS or on our own clusters.",
      },
    ],
    related: ["launch-ai-built-app", "high-load", "cloud-cost-optimization"],
  },
  uk: {
    seo: {
      title: "Застосунок падає на Railway, Vercel чи Render? Забираємо до себе | DVO Corp",
      description:
        "У застосунку з'явились користувачі, і тепер він відповідає з помилками, перезапускається, а рахунок за хостинг вибухнув. Знаходимо, що його гальмує, переносимо на наші сервери й тримаємо за фіксовану ціну, яку називаємо для вашого проєкту до початку робіт.",
      keywords: [
        "застосунок падає під навантаженням",
        "Railway дорого",
        "Vercel великий рахунок",
        "переїзд з Railway",
        "переїзд з Vercel",
        "сайт гальмує коли багато відвідувачів",
        "Supabase too many connections",
      ],
    },
    name: "Застосунок падає під трафіком",
    h1: "У застосунку з'явились користувачі. І він почав падати.",
    lead: "Доки ним користувались десятеро, він працював. Потім ним поділились — і тепер сторінки не відкриваються, застосунок сам перезапускається, а в рахунку за хостинг з'явилась нова цифра. Доплата платформі за потужність ховає проблему на місяць. Ми знаходимо, що насправді гальмує, виправляємо, переносимо застосунок на наші сервери й тримаємо його за ціну, яку ви знаєте наперед.",
    when: [
      "Сторінки вантажаться десять секунд або показують помилку, коли приходить багато людей одразу",
      "Застосунок сам перезапускається, а ви дізнаєтесь про це від користувачів",
      "Рахунок від Railway, Vercel, Render чи Supabase подвоївся й росте далі",
      "База каже, що забагато підключень",
      "Ви зробили його з AI, він заробляє, і ніхто не знає, як він влаштований усередині",
    ],
    included: [
      {
        title: "Знаходимо справжню причину",
        text: "Зазвичай річ не в розмірі сервера. Це кілька запитів до бази, які роблять забагато роботи, або сторінка, що вантажить усе одразу. Показуємо, які саме.",
      },
      {
        title: "Виправляємо те, що гальмує",
        text: "Важкі запити виправляємо так, щоб той самий застосунок обслуговував у рази більше людей на тій самій машині.",
      },
      {
        title: "Переносимо на наші сервери",
        text: "З усіма даними; користувачі помітять щонайбільше кілька хвилин паузи. Стара версія працює, доки нову не перевірено.",
      },
      {
        title: "Рахунок, який не стрибає",
        text: "Одна місячна ціна, погоджена наперед, замість оплати за кожного відвідувача. Якщо застосунку потрібно більше місця, нову ціну ви чуєте до того, як вона почне діяти.",
      },
      {
        title: "Стежимо замість вас",
        text: "Швидкість, помилки й вільне місце — на наших екранах. Коли вночі щось іде не так, сповіщення приходить нам.",
      },
      {
        title: "Ви й далі будуєте",
        text: "Ваш AI-інструмент і ваш спосіб роботи не змінюються. Нові версії самі виходять онлайн.",
      },
    ],
    steps: [
      {
        title: "Розкажіть, що відбувається",
        text: "Одне повідомлення: де зараз працює застосунок, що ламається і приблизно скільки людей ним користується. Скриншот рахунку допоможе.",
      },
      {
        title: "Дивимось усередину",
        text: "Маючи доступ на читання до проєкту, знаходимо, що гальмує і скільки це коштує вам зараз. Простими словами — за кілька робочих днів.",
      },
      {
        title: "Ціна для вашого випадку",
        text: "Тут кожен застосунок інший, тому прайсу немає: ви отримуєте одну суму за виправлення й переїзд і одну — за кожен місяць далі. Рішення за вами.",
      },
      {
        title: "Виправляємо, переносимо, стежимо",
        text: "Робимо роботу, перемикаємо застосунок у тиху годину й далі відповідаємо за нього.",
      },
    ],
    stack: [...launchStack, "Railway", "Vercel", "Render", "Supabase"],
    faq: [
      {
        q: "Чому просто не купити більший тариф на моїй платформі?",
        a: "Іноді це правильна відповідь, і ми так і скажемо. Але якщо один запит читає всю базу щоразу, коли відкривається сторінка, більший тариф лише відсуває стіну — і ви платите за це щомісяця. Виправлення запиту оплачується один раз.",
      },
      {
        q: "Скільки це коштує?",
        a: "Залежить від того, що ми знайдемо, тому ціна індивідуальна. Невеликий застосунок, якому потрібен лише переїзд, починається від $49 і $9 на місяць; застосунок зі справжнім трафіком і повільними місцями коштує більше. Точні суми ви отримуєте до початку робіт, а перший огляд безкоштовний.",
      },
      {
        q: "Чи буде це дешевше, ніж я плачу зараз?",
        a: "Перед рішенням показуємо обидві суми поруч: ваш теперішній рахунок і наш. Якщо переїзд не заощадить вам грошей чи клопоту, скажемо залишатись там, де ви є.",
      },
      {
        q: "Код писав не я, а AI. Ви зможете з ним працювати?",
        a: "Так. Читаємо його таким, який він є. Пояснювати, як він працює, не треба — лише що він має робити.",
      },
      {
        q: "А якщо він ростиме далі?",
        a: "Тоді він переїжджає на більшу схему: кілька серверів, релізи без пауз, база, що масштабується. Для більших продуктів це наша основна робота — на AWS або на власних кластерах.",
      },
    ],
    related: ["launch-ai-built-app", "high-load", "cloud-cost-optimization"],
  },
};
