import type { LandingEntry } from "../types";
import { launchOffer, launchStack, launchSteps } from "./launch-offer";

export const landing: LandingEntry = {
  en: {
    seo: {
      title: "Put your Lovable app online for real — from $49 | DVO Corp",
      description:
        "Built an app in Lovable and want it on your own address, with your users' data backed up and someone watching it? Send the project. From $49 to launch, from $9 a month; unusual projects are priced individually first.",
      keywords: [
        "deploy Lovable app",
        "host Lovable app",
        "Lovable app custom domain",
        "Lovable app production",
        "Lovable app hosting help",
      ],
    },
    name: "Launch a Lovable app",
    h1: "You built it in Lovable. We make it run.",
    lead: "Lovable is where you build. A product also needs a home of its own: your address, your users' data copied somewhere safe, and a person who notices when it stops. Send us the project — you keep building in Lovable exactly as before, and we look after everything that happens after you press save.",
    offer: launchOffer.en,
    when: [
      "The app is ready and you want it on your own address, not a preview link",
      "People are signing up and nobody has ever checked that their data is backed up",
      "A client wants the app to run somewhere they can point to",
      "Something broke once and you could not find out why",
      "You want to keep building in Lovable and not think about the rest",
    ],
    included: [
      {
        title: "Your address",
        text: "The app opens at your own domain with the padlock, and pages do not break when someone reloads them.",
      },
      {
        title: "Lovable stays your editor",
        text: "Nothing changes in how you work. Each version you save in Lovable goes live on your address by itself.",
      },
      {
        title: "A copy of your users' data",
        text: "Most Lovable apps keep their data in Supabase. We leave it there and add a nightly copy that belongs to you.",
      },
      {
        title: "Keys in the right place",
        text: "We check that the key which gives full access to your data is not sitting in the page where any visitor can read it — a common mistake of AI-built apps.",
      },
      {
        title: "Someone is watching",
        text: "If the app stops opening, we get the alert and fix it. You hear about it from us, not from an angry user.",
      },
      {
        title: "A person to write to",
        text: "An engineer on Telegram or email, in plain words.",
      },
    ],
    steps: launchSteps.en,
    stack: [...launchStack, "Supabase", "React"],
    faq: [
      {
        q: "Can I keep editing the app in Lovable?",
        a: "Yes, and that is the point. You build there as before; each saved version is picked up and published on your address automatically.",
      },
      {
        q: "Do I have to leave Supabase?",
        a: "No. Your data stays where it is. What is usually missing is a copy you hold yourself, and we add it.",
      },
      {
        q: "Lovable already publishes my app. Why would I need this?",
        a: "You may not. It makes sense when the app is becoming a product: you want your own address and control, your users' data backed up, and someone responsible when it goes down at night.",
      },
      {
        q: "Is the price on this page what I will pay?",
        a: "For a typical Lovable app — a front end with Supabase behind it — yes. If the project has extra server code or data to move, we name an individual price, with the reason, before any work starts.",
      },
    ],
    related: ["launch-ai-built-app", "app-crashes-under-traffic", "bolt-app-hosting"],
  },
  uk: {
    seo: {
      title: "Застосунок із Lovable — онлайн по-справжньому, від $49 | DVO Corp",
      description:
        "Зробили застосунок у Lovable і хочете його на власній адресі, з бекапом даних користувачів і людиною, яка за ним стежить? Надішліть проєкт. Від $49 за запуск, від $9 на місяць; нетипові проєкти спершу оцінюємо індивідуально.",
      keywords: [
        "деплой Lovable",
        "хостинг застосунку Lovable",
        "Lovable власний домен",
        "запустити застосунок Lovable",
        "допомога з Lovable",
      ],
    },
    name: "Запуск застосунку з Lovable",
    h1: "Ви зробили це в Lovable. Ми зробимо так, щоб воно працювало.",
    lead: "Lovable — місце, де ви будуєте. Продукту ще потрібен власний дім: ваша адреса, копія даних користувачів у безпечному місці й людина, яка помітить, коли все зупинилось. Надішліть нам проєкт — ви будуєте в Lovable так само, як і раніше, а ми дбаємо про все, що відбувається після кнопки «зберегти».",
    offer: launchOffer.uk,
    when: [
      "Застосунок готовий, і потрібен він на власній адресі, а не за посиланням на прев'ю",
      "Люди реєструються, а ніхто жодного разу не перевіряв, чи є бекап їхніх даних",
      "Клієнт хоче, щоб застосунок працював там, на що можна показати",
      "Одного разу щось зламалось, і ви не змогли з'ясувати чому",
      "Хочеться далі будувати в Lovable і не думати про решту",
    ],
    included: [
      {
        title: "Ваша адреса",
        text: "Застосунок відкривається на вашому домені із замочком, і сторінки не ламаються, коли їх перезавантажують.",
      },
      {
        title: "Lovable залишається вашим редактором",
        text: "У тому, як ви працюєте, нічого не змінюється. Кожна версія, яку ви зберігаєте в Lovable, сама з'являється на вашій адресі.",
      },
      {
        title: "Копія даних користувачів",
        text: "Більшість застосунків із Lovable тримають дані в Supabase. Ми залишаємо їх там і додаємо нічну копію, яка належить вам.",
      },
      {
        title: "Ключі на своєму місці",
        text: "Перевіряємо, що ключ із повним доступом до ваших даних не лежить на сторінці, де його прочитає будь-який відвідувач, — типова помилка AI-застосунків.",
      },
      {
        title: "Хтось стежить",
        text: "Якщо застосунок перестає відкриватись, сповіщення отримуємо ми й лагодимо. Ви дізнаєтесь про це від нас, а не від розлюченого користувача.",
      },
      {
        title: "Людина, якій можна написати",
        text: "Інженер у Telegram чи на пошті, простими словами.",
      },
    ],
    steps: launchSteps.uk,
    stack: [...launchStack, "Supabase", "React"],
    faq: [
      {
        q: "Чи можна й далі редагувати застосунок у Lovable?",
        a: "Так, у цьому й суть. Ви будуєте там, як і раніше; кожна збережена версія сама підхоплюється й публікується на вашій адресі.",
      },
      {
        q: "Чи обов'язково йти із Supabase?",
        a: "Ні. Ваші дані залишаються там, де є. Зазвичай бракує копії, яка зберігається у вас, — її ми й додаємо.",
      },
      {
        q: "Lovable і так публікує мій застосунок. Навіщо мені це?",
        a: "Можливо, й не треба. Це має сенс, коли застосунок стає продуктом: потрібні власна адреса й контроль, бекап даних користувачів і хтось відповідальний, коли вночі все падає.",
      },
      {
        q: "Чи ціна на цій сторінці — це те, що я заплачу?",
        a: "Для типового застосунку з Lovable — фронтенд із Supabase позаду — так. Якщо в проєкті є додатковий серверний код або дані, які треба перенести, називаємо індивідуальну ціну з поясненням до початку робіт.",
      },
    ],
    related: ["launch-ai-built-app", "app-crashes-under-traffic", "bolt-app-hosting"],
  },
};
