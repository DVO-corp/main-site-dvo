import type { LandingEntry } from "../types";
import { launchOffer, launchStack, launchSteps } from "./launch-offer";

export const landing: LandingEntry = {
  en: {
    seo: {
      title: "Put your Bolt app online for real — from $49 | DVO Corp",
      description:
        "Built an app with Bolt and it shows a white screen once published, or you want it on your own address with backups? Send the project. From $49 to launch, from $9 a month; individual cases are priced before any work.",
      keywords: [
        "host Bolt app",
        "deploy Bolt.new app",
        "Bolt app white screen",
        "Bolt app production",
        "Bolt app custom domain",
      ],
    },
    name: "Launch a Bolt app",
    h1: "You built it with Bolt. We make it run.",
    lead: "Bolt makes the app in your browser in an evening. Then comes the part nobody warned you about: it opens as a white screen, the login sends people to the wrong page, emails do not arrive. Send us the project. We find what is missing, put the app online at your own address and keep it there.",
    offer: launchOffer.en,
    when: [
      "Published, and all you see is a white screen",
      "It works on your computer and not on the internet",
      "The login or the payment page leads back to the wrong address",
      "You are about to take real users or payments and want their data safe first",
      "You want to keep building in Bolt and hand the rest to someone",
    ],
    included: [
      {
        title: "It opens, for everyone",
        text: "We find why the published app does not start — usually settings that exist on your computer and not on the internet — and fix it.",
      },
      {
        title: "Your address",
        text: "Your own domain with the padlock, and login and payment pages that return people to the right place.",
      },
      {
        title: "Secrets out of sight",
        text: "Keys that Bolt left in the code where visitors can read them are moved to a safe place. You get a list of the ones to replace.",
      },
      {
        title: "Data that survives",
        text: "What your users enter is copied every night.",
      },
      {
        title: "Changes go live by themselves",
        text: "Keep building in Bolt. A new version appears on your address without extra steps.",
      },
      {
        title: "Someone is watching",
        text: "If it stops, the alert comes to us.",
      },
    ],
    steps: launchSteps.en,
    stack: [...launchStack, "Node.js", "Supabase"],
    faq: [
      {
        q: "Why does my Bolt app show a white screen after publishing?",
        a: "Most often because the published version cannot find settings it had while you were building — addresses and keys of the services it talks to. It is fixable in the configuration, without rewriting the app, and it is part of the launch.",
      },
      {
        q: "Can I keep building in Bolt?",
        a: "Yes. We set it up so that new versions reach your address automatically, and show you the one thing to do after each change.",
      },
      {
        q: "Is the price on this page final?",
        a: "For a typical Bolt project — one web app with one database — yes. A project with several separate parts, a mobile build or broken features gets an individual price, named before we start.",
      },
      {
        q: "What if something inside the app is broken?",
        a: "We tell you exactly what and where. Settings and configuration we fix as part of the launch. Changing what the app does is your work in Bolt — or we can quote it.",
      },
    ],
    related: ["launch-ai-built-app", "deploy-lovable-app", "app-crashes-under-traffic"],
  },
  uk: {
    seo: {
      title: "Застосунок із Bolt — онлайн по-справжньому, від $49 | DVO Corp",
      description:
        "Зробили застосунок у Bolt, а після публікації білий екран, або хочете його на власній адресі з бекапами? Надішліть проєкт. Від $49 за запуск, від $9 на місяць; індивідуальні випадки оцінюємо до початку робіт.",
      keywords: [
        "хостинг застосунку Bolt",
        "деплой Bolt.new",
        "Bolt білий екран",
        "запустити застосунок Bolt",
        "Bolt власний домен",
      ],
    },
    name: "Запуск застосунку з Bolt",
    h1: "Ви зробили це в Bolt. Ми зробимо так, щоб воно працювало.",
    lead: "Bolt збирає застосунок у браузері за вечір. А далі починається те, про що ніхто не попереджав: замість сайту білий екран, логін веде не на ту сторінку, листи не приходять. Надішліть нам проєкт. Ми знайдемо, чого бракує, виведемо застосунок онлайн на вашій адресі й триматимемо його там.",
    offer: launchOffer.uk,
    when: [
      "Опублікували — а бачите лише білий екран",
      "На вашому комп'ютері працює, в інтернеті — ні",
      "Логін або сторінка оплати повертає не на ту адресу",
      "Незабаром справжні користувачі чи оплати, і спершу хочеться убезпечити їхні дані",
      "Хочеться далі будувати в Bolt, а решту комусь віддати",
    ],
    included: [
      {
        title: "Він відкривається — у всіх",
        text: "Знаходимо, чому опублікований застосунок не стартує, — зазвичай це налаштування, які є на вашому комп'ютері й відсутні в інтернеті, — і виправляємо.",
      },
      {
        title: "Ваша адреса",
        text: "Власний домен із замочком, а сторінки логіну й оплати повертають людей туди, куди треба.",
      },
      {
        title: "Секрети — подалі від очей",
        text: "Ключі, які Bolt залишив у коді, де їх прочитає відвідувач, переносимо в безпечне місце. Ви отримуєте список тих, які треба замінити.",
      },
      {
        title: "Дані, які не зникнуть",
        text: "Те, що вводять ваші користувачі, копіюється щоночі.",
      },
      {
        title: "Зміни з'являються самі",
        text: "Будуйте далі в Bolt. Нова версія з'являється на вашій адресі без зайвих кроків.",
      },
      {
        title: "Хтось стежить",
        text: "Якщо все зупиниться, сповіщення прийде нам.",
      },
    ],
    steps: launchSteps.uk,
    stack: [...launchStack, "Node.js", "Supabase"],
    faq: [
      {
        q: "Чому застосунок із Bolt показує білий екран після публікації?",
        a: "Найчастіше тому, що опублікована версія не знаходить налаштувань, які мала під час розробки, — адрес і ключів сервісів, з якими вона спілкується. Це виправляється в конфігурації, без переписування застосунку, і входить у запуск.",
      },
      {
        q: "Чи можна й далі будувати в Bolt?",
        a: "Так. Налаштовуємо все так, щоб нові версії самі потрапляли на вашу адресу, і показуємо єдину дію, яку треба робити після кожної зміни.",
      },
      {
        q: "Чи ціна на цій сторінці остаточна?",
        a: "Для типового проєкту з Bolt — один вебзастосунок з однією базою — так. Проєкт із кількома окремими частинами, мобільною збіркою чи зламаними функціями отримує індивідуальну ціну, яку називаємо до початку.",
      },
      {
        q: "А якщо всередині застосунку щось зламано?",
        a: "Скажемо точно, що й де. Налаштування й конфігурацію виправляємо в межах запуску. Змінювати те, що робить застосунок, — ваша робота в Bolt, або ми оцінимо це окремо.",
      },
    ],
    related: ["launch-ai-built-app", "deploy-lovable-app", "app-crashes-under-traffic"],
  },
};
