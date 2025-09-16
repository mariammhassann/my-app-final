import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
   ar: {
  translation: {
    welcome: "مرحبًا في تطبيقي",
    home: "الرئيسية",
    posts: "المنشورات",
    about: "من نحن",
    contact: "اتصل بنا",
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    logout: "تسجيل الخروج",
    profile: "الملف الشخصي",
    settings: "الإعدادات",
    hello: "مرحبًا",
    email: "البريد الإلكتروني",
    contact: "اتصل",
    me: "بنا",
    contact_subtitle: "نود أن نسمع منك! لا تتردد في التواصل معنا لأي أسئلة أو تعليقات، أو فقط لتقول مرحبًا.",
    email: "البريد الإلكتروني",
    email_placeholder: "name@example.com",
    message: "الرسالة",
    message_placeholder: "اترك رسالتك هنا...",
    send_message: "إرسال الرسالة"
  }
},
en: {
  translation: {
    welcome: "Welcome to My React App",
    home: "Home",
    posts: "Posts",
    about: "About",
    contact: "Contact",
    login: "Login",
    register: "Register",
    logout: "Logout",
    profile: "Profile",
    settings: "Settings",
    hello: "Hello",
    contact_subtitle: "We'd love to hear from you! Feel free to reach out with any questions or feedback, or just to say hi.",
    email: "Email",
    
    email_placeholder: "name@example.com",
    message: "Message",
    message_placeholder: "Leave your message here...",
    send_message: "Send Message"
  }

    }
  },
  lng: "en", 
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
